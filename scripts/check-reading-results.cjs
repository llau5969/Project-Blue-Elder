// Offline tests using synthetic values only. This is not a clinical review.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const ts = require('typescript');
const file = path.resolve(__dirname, '../artifacts/blue-neighbor/lib/readingCheck.ts');
const compiled = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const moduleStub = { exports: {} };
vm.runInThisContext(`(function(module,exports){${compiled}\n})`, { filename: file })(moduleStub, moduleStub.exports);
const { checkBloodPressure: bp, checkBloodSugar: sugar } = moduleStub.exports;
let checks = 0;
function check(result, expected) {
  assert.equal(result.ok, true);
  assert.equal(result.detail, expected);
  assert.equal(result.showPraise, ['bp-normal', 'glucose-in-range'].includes(expected));
  checks++;
}
const pressure = (systolic, diastolic, warningSymptoms = false) => bp({ systolic: String(systolic), diastolic: String(diastolic), warningSymptoms });
const glucose = (value, unit = 'mg/dL', timing = 'before', warningSymptoms = false) => sugar({ value: String(value), unit, timing, warningSymptoms });
for (const [top, bottom, detail] of [
  [90, 60, 'bp-normal'], [119, 79, 'bp-normal'], [120, 79, 'bp-elevated'], [129, 79, 'bp-elevated'],
  [120, 80, 'bp-stage1'], [130, 79, 'bp-stage1'], [139, 89, 'bp-stage1'],
  [140, 79, 'bp-stage2'], [139, 90, 'bp-stage2'], [180, 120, 'bp-stage2'],
  [181, 80, 'bp-very-high'], [179, 121, 'bp-very-high'],
  [89, 60, 'bp-low'], [110, 59, 'bp-low'], [120, 50, 'bp-low'],
  [160, 50, 'bp-stage2'], [85, 80, 'bp-stage1'],
]) check(pressure(top, bottom), detail);
assert.equal(pressure(160, 50).lowComponent, true);
check(pressure('', '', true), 'warning-symptoms');
check(pressure(118, 76, true), 'warning-symptoms');
assert.equal(pressure(80, 120).error, 'order');
assert.equal(pressure(100, 100).error, 'order');
assert.equal(pressure('', 80).error, 'required');
for (const bad of ['0', '-1', '120.5', '12e1', '120abc', 'NaN', 'Infinity', '120/80']) assert.equal(pressure(bad, 60).error, 'number');
check(pressure('１２０', '７０'), 'bp-elevated');
for (const [value, timing, detail] of [
  [53.99, 'before', 'glucose-severe-low'], [54, 'before', 'glucose-low'],
  [69.99, 'after', 'glucose-low'], [70, 'before', 'glucose-below-reference'],
  [79.99, 'before', 'glucose-below-reference'], [80, 'before', 'glucose-in-range'],
  [130, 'before', 'glucose-in-range'], [130.01, 'before', 'glucose-high'],
  [70, 'after', 'glucose-in-range'], [179.99, 'after', 'glucose-in-range'],
  [180, 'after', 'glucose-high'], [299.99, 'after', 'glucose-high'],
  [300, 'before', 'glucose-very-high'],
]) check(glucose(value, 'mg/dL', timing), detail);
for (const [value, timing, detail] of [
  [2.99, 'before', 'glucose-severe-low'], [3, 'before', 'glucose-low'],
  [3.89, 'after', 'glucose-low'], [3.9, 'before', 'glucose-below-reference'],
  [4.39, 'before', 'glucose-below-reference'], [4.4, 'before', 'glucose-in-range'],
  [7.2, 'before', 'glucose-in-range'], [7.21, 'before', 'glucose-high'],
  [3.9, 'after', 'glucose-in-range'], [9.99, 'after', 'glucose-in-range'],
  [10, 'after', 'glucose-high'], [16.69, 'after', 'glucose-high'], [16.7, 'before', 'glucose-very-high'],
]) check(glucose(value, 'mmol/L', timing), detail);
check(glucose('6,2', 'mmol/L'), 'glucose-in-range');
check(glucose('６．２', 'mmol/L'), 'glucose-in-range');
check(glucose(50, 'mg/dL', null), 'glucose-severe-low');
check(glucose(65, 'mg/dL', null), 'glucose-low');
check(glucose(300, 'mg/dL', null), 'glucose-very-high');
check(glucose('', null, null, true), 'warning-symptoms');
check(glucose(100, 'mg/dL', 'before', true), 'warning-symptoms');
assert.equal(glucose(100, null).error, 'unit');
assert.equal(glucose(100, 'mg/dL', null).error, 'timing');
for (const bad of ['0', '-1', '100abc', '1e2', 'NaN', 'Infinity', '1,000', '1.2.3']) assert.equal(glucose(bad).error, 'number');
assert.equal(glucose('').error, 'required');
// Dense boundary grid: mixed components and symptoms must never produce praise.
for (let top = 60; top <= 250; top++) {
  for (let bottom = 30; bottom < top && bottom <= 150; bottom++) {
    const r = pressure(top, bottom);
    assert.ok(r.ok);
    const within = top >= 90 && top < 120 && bottom >= 60 && bottom < 80;
    assert.equal(r.showPraise, within, `${top}/${bottom}`);
    if (top > 180 || bottom > 120) assert.equal(r.band, 'very-high');
    const urgent = pressure(top, bottom, true);
    assert.equal(urgent.band, 'emergency');
    assert.equal(urgent.showPraise, false);
    checks++;
  }
}
console.log(`PASS: ${checks} boundary comparisons, mixed BP components, meal timing, decimal commas, units, urgent symptom overrides, validation, and praise only within reference.`);

// Exercise the real component's input/submit handlers with lightweight native
// frame and hook mocks. Classification and translated result copy remain real.
const { createRequire } = require('node:module');
const mobileRoot = path.resolve(__dirname, '../artifacts/blue-neighbor');
const mobileRequire = createRequire(path.join(mobileRoot, 'package.json'));
const React = mobileRequire('react');
function loadTs(relative, dependencies = {}) {
  const target = path.join(mobileRoot, relative);
  const code = ts.transpileModule(fs.readFileSync(target, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.React, esModuleInterop: true },
  }).outputText;
  const m = { exports: {} };
  vm.runInThisContext(`(function(require,module,exports){${code}\n})`, { filename: target })(
    (name) => {
      if (name in dependencies) return dependencies[name];
      throw new Error(`Unexpected component dependency: ${name}`);
    }, m, m.exports,
  );
  return m.exports;
}
const copy = loadTs('lib/readingCheckerCopy.ts');
function componentHarness(topic, lang) {
  const state = [];
  let cursor = 0;
  let sosRequests = 0;
  const useState = (initial) => {
    const i = cursor++;
    if (!(i in state)) state[i] = typeof initial === 'function' ? initial() : initial;
    return [state[i], (next) => { state[i] = typeof next === 'function' ? next(state[i]) : next; }];
  };
  const Checker = loadTs('components/ReadingChecker.tsx', {
    react: { __esModule: true, default: React, useState, useRef: (v) => useState({ current: v })[0], useEffect: () => {} },
    'react-native': {
      View: 'View', Text: 'Text', TextInput: 'TextInput', Pressable: 'Pressable',
      StyleSheet: { create: (v) => v }, AccessibilityInfo: { announceForAccessibility: () => {} },
    },
    '@expo/vector-icons': { MaterialCommunityIcons: 'Icon' },
    '@/hooks/useColors': { useColors: () => new Proxy({}, { get: () => '#000000' }) },
    '@/context/AppContext': { useApp: () => ({ fs: (v) => v, lang }) },
    '@/components/ui': { Card: 'Card', BigButton: 'BigButton', SectionTitle: 'SectionTitle', tap: () => {} },
    '@/lib/readingCheck': moduleStub.exports,
    '@/lib/readingCheckerCopy': copy,
    '@/lib/healthGuideCopy': { hg: (k) => k },
  }).default;
  let tree;
  function render() { cursor = 0; tree = Checker({ topic, onSos: () => { sosRequests++; } }); }
  function walk(node, match) {
    if (node == null || typeof node === 'boolean') return null;
    if (Array.isArray(node)) { for (const x of node) { const found = walk(x, match); if (found) return found; } return null; }
    if (typeof node !== 'object') return null;
    if (match(node)) return node;
    return walk(node.props?.children, match);
  }
  const find = (id) => walk(tree, (n) => n.props?.testID === id);
  function text(node) {
    if (node == null || typeof node === 'boolean') return '';
    if (Array.isArray(node)) return node.map(text).join(' ');
    if (typeof node !== 'object') return String(node);
    return text(node.props?.children);
  }
  render();
  return {
    find, text: (node = tree) => text(node),
    edit(id, value) { assert.ok(find(id), id); find(id).props.onChangeText(value); render(); },
    tap(id) { assert.ok(find(id), id); find(id).props.onPress(); render(); },
    get sosRequests() { return sosRequests; },
  };
}
for (const language of ['zh-Hant', 'zh-Hans', 'en', 'es', 'fr', 'it']) {
  const b = componentHarness('pressure', language);
  b.tap('rc-submit'); assert.ok(b.find('rc-error'));
  b.edit('rc-systolic', '118'); b.edit('rc-diastolic', '76'); b.tap('rc-submit');
  assert.ok(b.text(b.find('rc-result')).includes(copy.rc('praise', language)));
  b.edit('rc-systolic', '181'); assert.equal(b.find('rc-result'), null);
  b.tap('rc-submit'); assert.ok(b.find('rc-sos'));
  assert.ok(!b.text(b.find('rc-result')).includes(copy.rc('praise', language)));
  b.tap('rc-sos'); assert.equal(b.sosRequests, 1);
  b.tap('rc-clear'); assert.equal(b.find('rc-systolic').props.value, ''); assert.equal(b.find('rc-result'), null);
  b.tap('rc-symptoms'); b.tap('rc-submit');
  assert.ok(b.text(b.find('rc-result')).includes(copy.rcDetail('warning-symptoms', language)));

  const g = componentHarness('sugar', language);
  g.edit('rc-glucose', '100'); g.tap('rc-submit');
  assert.ok(g.text(g.find('rc-error')).includes(copy.rcError('unit', language)));
  g.tap('rc-unit-mg'); g.tap('rc-submit');
  assert.ok(g.text(g.find('rc-error')).includes(copy.rcError('timing', language)));
  g.tap('rc-before'); g.tap('rc-submit');
  assert.ok(g.text(g.find('rc-result')).includes(copy.rc('praise', language)));
  g.edit('rc-glucose', '75'); assert.equal(g.find('rc-result'), null);
  g.tap('rc-submit');
  assert.ok(g.text(g.find('rc-result')).includes(copy.rcDetail('glucose-below-reference', language)));
  assert.ok(!g.text(g.find('rc-result')).includes(copy.rcDetail('glucose-low', language)));
  g.edit('rc-glucose', '65'); g.tap('rc-submit');
  assert.ok(g.text(g.find('rc-result')).includes(copy.rcDetail('glucose-low', language)));
  g.tap('rc-unit-mmol'); assert.equal(g.find('rc-result'), null);
  g.edit('rc-glucose', '6,2'); g.tap('rc-submit');
  assert.ok(g.text(g.find('rc-result')).includes(copy.rc('praise', language)));
  g.tap('rc-after'); assert.equal(g.find('rc-result'), null);
  g.edit('rc-glucose', '10'); g.tap('rc-submit');
  assert.ok(g.text(g.find('rc-result')).includes(copy.rcDetail('glucose-high', language)));
  g.tap('rc-clear');
  assert.equal(g.find('rc-unit-mmol').props.accessibilityState.checked, false);
  assert.equal(g.find('rc-before').props.accessibilityState.checked, false);
  assert.equal(g.find('rc-result'), null);
}
console.log('PASS: real input/submit/clear handlers and translated result messages in six languages, explicit units/timing, stale-result clearing and manual emergency handoff.');
