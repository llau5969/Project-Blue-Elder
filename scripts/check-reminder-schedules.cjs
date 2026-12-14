// Run: node scripts/check-reminder-schedules.cjs
// Date/migration tests and native scheduler contract tests; not a delivery test.
process.env.TZ = 'America/New_York';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const ts = require('typescript');
const root = path.resolve(__dirname, '../artifacts/blue-neighbor');
function load(file, requireModule = require) {
  const full = path.join(root, file);
  const source = ts.transpileModule(fs.readFileSync(full, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const module = { exports: {} };
  vm.runInThisContext(`(function(require,module,exports){${source}\n})`, { filename: full })(requireModule, module, module.exports);
  return module.exports;
}
const { normalizeReminder, oneTimeDate, validDraft, reminderDone, reminderPlan, reminderPlans, reminderKinds, todayKey } = load('lib/reminderSchedule.ts');
const base = { id: 'fixture', kind: 'meal', hour: 9, minute: 30, enabled: true, note: 'Original note', notifId: 'existing-notification' };
const now = new Date(2026, 10, 3, 8).getTime();
const date = '2026-11-03';
assert.equal(normalizeReminder(base).repeat, 'daily');
assert.equal(normalizeReminder(base).notifId, base.notifId);
assert.equal(normalizeReminder(base).note, base.note);
assert.equal(normalizeReminder({ ...base, repeat: 'weekly' }), null);
assert.equal(normalizeReminder({ ...base, repeat: 'once' }), null);
assert.equal(normalizeReminder({ ...base, repeat: 'once', date: '2026-02-30' }), null);
assert.equal(oneTimeDate({ date: '2026-02-30', hour: 9, minute: 0 }), null);
assert.equal(oneTimeDate({ date: '2027-03-14', hour: 2, minute: 30 }), null);
assert.equal(oneTimeDate({ date: '2028-02-29', hour: 9, minute: 0 }).getDate(), 29);
assert.equal(todayKey(oneTimeDate({ date, hour: 9, minute: 30 })), date);
for (const kind of reminderKinds) {
  const draft = { ...base, kind, note: 'Synthetic reminder', resourceId: 'fixture-resource', repeat: 'once', date };
  assert.equal(validDraft(draft, now), true);
  assert.equal(validDraft({ ...draft, date: '2026-11-02' }, now), false);
  assert.equal(validDraft({ ...draft, date: '2026-02-30' }, now), false);
  assert.equal(validDraft({ ...draft, repeat: 'daily', date: undefined }, now), true);
  assert.equal(validDraft({ ...draft, hour: 25 }, now), false);
  assert.equal(reminderPlan(draft, now).type, 'once');
}
const once = { ...base, repeat: 'once', date };
assert.equal(reminderPlan(once, now).date.getTime(), oneTimeDate(once).getTime());
assert.equal(reminderPlan(once, new Date(2026, 10, 4).getTime()), null);
assert.equal(reminderPlan({ ...once, enabled: false }, now), null);
assert.equal(reminderPlan({ ...once, doneDate: date }, now), null);
assert.equal(reminderDone({ ...once, doneDate: date }, '2026-11-04'), true);
const daily = { ...base, repeat: 'daily', doneDate: date };
assert.equal(reminderDone(daily, date), true);
assert.equal(reminderDone(daily, '2026-11-04'), false);
assert.equal(reminderPlan(daily, now).type, 'daily');
assert.equal(reminderPlan({ ...once, doneDate: undefined }, now).type, 'once');
const twiceMed = {
  id: 'med-twice',
  kind: 'medicine',
  medName: 'Metformin',
  medInstructions: '1 tablet with food',
  hour: 8,
  minute: 0,
  extraTimes: [{ hour: 20, minute: 0 }],
  repeat: 'twice_daily',
  enabled: true,
};
assert.equal(validDraft(twiceMed, now), true);
assert.equal(validDraft({ ...twiceMed, extraTimes: undefined }, now), false);
assert.equal(validDraft({ ...twiceMed, medName: '', note: '' }, now), false);
assert.equal(reminderPlans(twiceMed, now).length, 2);
assert.equal(normalizeReminder(twiceMed).extraTimes.length, 1);
const customMed = { ...twiceMed, repeat: 'custom', extraTimes: undefined, customFreq: 'Mon & Thu' };
assert.equal(validDraft(customMed, now), true);
assert.equal(reminderPlans(customMed, now).length, 1);
console.log('PASS: legacy migration, all task kinds, multi-time frequencies, separate medicine fields, local dates, future validation, DST, completion and expiration.');

async function checkNativeTriggers() {
  const calls = [];
  const cancelled = [];
  const api = {
    SchedulableTriggerInputTypes: { DATE: 'date', DAILY: 'daily' },
    setNotificationHandler() {},
    scheduleNotificationAsync: async (request) => { calls.push(request); return `notice-${calls.length}`; },
    cancelScheduledNotificationAsync: async (id) => { cancelled.push(id); },
  };
  const notifications = load('lib/notify.ts', (name) => {
    if (name === 'react-native') return { Platform: { OS: 'ios' } };
    if (name === 'expo-notifications') return api;
    return require(name);
  });
  const content = { title: 'Reminder', body: 'Open the app', data: { reminderId: 'fixture' } };
  const future = new Date(2099, 0, 2, 9, 30);
  assert.equal(await notifications.scheduleOnce({ ...content, date: future }), 'notice-1');
  assert.equal(calls[0].trigger.type, 'date');
  assert.equal(calls[0].trigger.date.getTime(), future.getTime());
  assert.notEqual(calls[0].trigger.repeats, true);
  assert.equal(await notifications.scheduleOnce({ ...content, date: new Date(2000, 0, 1) }), null);
  assert.equal(calls.length, 1);
  assert.equal(await notifications.scheduleDaily({ ...content, hour: 9, minute: 30 }), 'notice-2');
  assert.equal(calls[1].trigger.type, 'daily');
  assert.equal(await notifications.cancelScheduled('notice-1'), true);
  assert.deepEqual(cancelled, ['notice-1']);
  api.cancelScheduledNotificationAsync = async () => { throw new Error('Unavailable'); };
  assert.equal(await notifications.cancelScheduled('notice-2'), false);
  const web = load('lib/notify.ts', (name) => {
    if (name === 'react-native') return { Platform: { OS: 'web' } };
    throw new Error('Web must not load native notifications');
  });
  assert.equal(await web.scheduleOnce({ ...content, date: future }), null);
  console.log('PASS: one-shot DATE and recurring DAILY native triggers, cancellation errors, and honest web fallback (mocked, not real-device delivery).');
}
checkNativeTriggers().catch((error) => { console.error(error); process.exitCode = 1; });
