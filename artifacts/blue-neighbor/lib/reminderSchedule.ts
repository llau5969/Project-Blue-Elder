export type ReminderKind = 'meal' | 'resource' | 'medicine' | 'bp' | 'sugar';
export type ReminderRepeat = 'once' | 'daily' | 'twice_daily' | 'three_daily' | 'custom';
export const reminderKinds: ReminderKind[] = ['meal', 'resource', 'medicine', 'bp', 'sugar'];
export const reminderRepeats: ReminderRepeat[] = ['once', 'daily', 'twice_daily', 'three_daily', 'custom'];

export interface TimeSlot {
  hour: number;
  minute: number;
}

export interface Reminder {
  id: string;
  kind: ReminderKind;
  hour: number;
  minute: number;
  /** Additional daily times for twice_daily (1 item) or three_daily (2 items). */
  extraTimes?: TimeSlot[];
  repeat: ReminderRepeat;
  /** Optional custom frequency label when repeat === 'custom'. */
  customFreq?: string;
  /** Local calendar date, YYYY-MM-DD; only used for a one-time reminder. */
  date?: string;
  enabled: boolean;
  /** Legacy combined field for medicine reminders (preserved for backwards compatibility). */
  note?: string;
  /** Medicine name (separate field for medicine reminders). */
  medName?: string;
  /** Medicine instructions (separate field for medicine reminders). */
  medInstructions?: string;
  resourceId?: string;
  doneDate?: string;
  notifId?: string;
  notifIds?: string[];
  notifStatus?: 'scheduled' | 'none' | 'failed';
}

export type Draft = Pick<
  Reminder,
  'kind' | 'hour' | 'minute' | 'extraTimes' | 'repeat' | 'customFreq' | 'date' | 'note' | 'medName' | 'medInstructions' | 'resourceId'
>;

export function todayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export function validTime(h: number, m: number) {
  return Number.isInteger(h) && Number.isInteger(m) && h >= 0 && h <= 23 && m >= 0 && m <= 59;
}
export function expectedExtraCount(repeat: ReminderRepeat): number {
  if (repeat === 'twice_daily') return 1;
  if (repeat === 'three_daily') return 2;
  return 0;
}
export function reminderTimes(r: { hour: number; minute: number; repeat?: ReminderRepeat; extraTimes?: TimeSlot[] }): TimeSlot[] {
  const first: TimeSlot = { hour: r.hour, minute: r.minute };
  const extras = Array.isArray(r.extraTimes) ? r.extraTimes : [];
  const count = r.repeat ? expectedExtraCount(r.repeat) : extras.length;
  return [first, ...extras.slice(0, count)];
}
export function oneTimeDate(r: { date?: string; hour: number; minute: number }): Date | null {
  if (!r.date || !/^\d{4}-\d{2}-\d{2}$/.test(r.date) || !validTime(r.hour, r.minute)) return null;
  const [y, m, d] = r.date.split('-').map(Number);
  if (y < 1000) return null;
  const result = new Date(y, m - 1, d, r.hour, r.minute, 0, 0);
  // Reject impossible calendar dates and local times skipped by daylight saving.
  return result.getFullYear() === y && result.getMonth() === m - 1 && result.getDate() === d
    && result.getHours() === r.hour && result.getMinutes() === r.minute ? result : null;
}
export function validDraft(d: Draft, now = Date.now()) {
  if (!reminderKinds.includes(d.kind) || !validTime(d.hour, d.minute)) return false;
  if (!reminderRepeats.includes(d.repeat)) return false;
  if (d.kind === 'medicine') {
    const hasName = typeof d.medName === 'string' && d.medName.trim().length > 0;
    const hasLegacy = typeof d.note === 'string' && d.note.trim().length > 0;
    if (!hasName && !hasLegacy) return false;
  }
  if (d.kind === 'resource' && !(typeof d.resourceId === 'string' && d.resourceId)) return false;
  const extraNeed = expectedExtraCount(d.repeat);
  if (extraNeed > 0) {
    if (!Array.isArray(d.extraTimes) || d.extraTimes.length !== extraNeed) return false;
    if (!d.extraTimes.every((t) => t && validTime(t.hour, t.minute))) return false;
  }
  if (d.repeat === 'once') {
    return (oneTimeDate(d)?.getTime() ?? 0) > now;
  }
  return true;
}
export function reminderDone(r: Reminder, today: string) {
  return r.repeat === 'once' ? !!r.doneDate : r.doneDate === today;
}
export function normalizeReminder(value: unknown): Reminder | null {
  if (!value || typeof value !== 'object') return null;
  const r = value as Reminder;
  if (typeof r.id !== 'string' || !reminderKinds.includes(r.kind)
    || !validTime(r.hour, r.minute) || typeof r.enabled !== 'boolean') return null;
  for (const key of ['date', 'note', 'medName', 'medInstructions', 'customFreq', 'resourceId', 'doneDate', 'notifId'] as const) {
    if (r[key] !== undefined && typeof r[key] !== 'string') return null;
  }
  if (r.notifIds !== undefined) {
    if (!Array.isArray(r.notifIds) || !r.notifIds.every((x) => typeof x === 'string')) return null;
  }
  if (r.notifStatus !== undefined && !['scheduled', 'none', 'failed'].includes(r.notifStatus)) return null;
  // Existing saved reminders predate the repeat field; preserve their daily behavior.
  const repeat = r.repeat ?? 'daily';
  if (!reminderRepeats.includes(repeat)) return null;
  if (repeat === 'once' && !oneTimeDate(r)) return null;
  const extraNeed = expectedExtraCount(repeat);
  let extraTimes: TimeSlot[] | undefined;
  if (extraNeed > 0) {
    if (!Array.isArray(r.extraTimes) || r.extraTimes.length !== extraNeed) return null;
    if (!r.extraTimes.every((t) => t && typeof t === 'object' && validTime(t.hour, t.minute))) return null;
    extraTimes = r.extraTimes.map((t) => ({ hour: t.hour, minute: t.minute }));
  }
  return {
    ...r,
    repeat,
    date: repeat === 'once' ? r.date : undefined,
    extraTimes,
    customFreq: repeat === 'custom' ? r.customFreq : undefined,
  };
}
export type ScheduledPlan =
  | { type: 'daily'; hour: number; minute: number }
  | { type: 'once'; date: Date };

export function reminderPlans(r: Reminder, now = Date.now()): ScheduledPlan[] {
  if (!r.enabled) return [];
  if (r.repeat === 'once') {
    if (r.doneDate) return [];
    const date = oneTimeDate(r);
    return date && date.getTime() > now ? [{ type: 'once', date }] : [];
  }
  return reminderTimes(r).map((t) => ({ type: 'daily', hour: t.hour, minute: t.minute }));
}
export function reminderPlan(r: Reminder, now = Date.now()): ScheduledPlan | null {
  return reminderPlans(r, now)[0] ?? null;
}
