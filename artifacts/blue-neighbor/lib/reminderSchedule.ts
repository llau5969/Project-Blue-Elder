export type ReminderKind = 'meal' | 'resource' | 'medicine' | 'bp' | 'sugar';
export type ReminderRepeat = 'once' | 'daily';
export const reminderKinds: ReminderKind[] = ['meal', 'resource', 'medicine', 'bp', 'sugar'];
export interface Reminder {
  id: string;
  kind: ReminderKind;
  hour: number;
  minute: number;
  repeat: ReminderRepeat;
  /** Local calendar date, YYYY-MM-DD; only used for a one-time reminder. */
  date?: string;
  enabled: boolean;
  note?: string;
  resourceId?: string;
  doneDate?: string;
  notifId?: string;
  notifStatus?: 'scheduled' | 'none' | 'failed';
}
export type Draft = Pick<Reminder, 'kind' | 'hour' | 'minute' | 'repeat' | 'date' | 'note' | 'resourceId'>;

export function todayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export function validTime(h: number, m: number) {
  return Number.isInteger(h) && Number.isInteger(m) && h >= 0 && h <= 23 && m >= 0 && m <= 59;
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
  if (d.kind === 'medicine' && !(typeof d.note === 'string' && d.note.trim())) return false;
  if (d.kind === 'resource' && !(typeof d.resourceId === 'string' && d.resourceId)) return false;
  return d.repeat === 'daily' || (d.repeat === 'once' && (oneTimeDate(d)?.getTime() ?? 0) > now);
}
export function reminderDone(r: Reminder, today: string) {
  return r.repeat === 'once' ? !!r.doneDate : r.doneDate === today;
}
export function normalizeReminder(value: unknown): Reminder | null {
  if (!value || typeof value !== 'object') return null;
  const r = value as Reminder;
  if (typeof r.id !== 'string' || !reminderKinds.includes(r.kind)
    || !validTime(r.hour, r.minute) || typeof r.enabled !== 'boolean') return null;
  for (const key of ['date', 'note', 'resourceId', 'doneDate', 'notifId'] as const) {
    if (r[key] !== undefined && typeof r[key] !== 'string') return null;
  }
  if (r.notifStatus !== undefined && !['scheduled', 'none', 'failed'].includes(r.notifStatus)) return null;
  // Existing saved reminders predate the repeat field; preserve their daily behavior.
  const repeat = r.repeat ?? 'daily';
  if (repeat !== 'daily' && repeat !== 'once') return null;
  if (repeat === 'once' && !oneTimeDate(r)) return null;
  return { ...r, repeat, date: repeat === 'once' ? r.date : undefined };
}
export function reminderPlan(r: Reminder, now = Date.now()) {
  if (!r.enabled) return null;
  if (r.repeat === 'daily') return { type: 'daily' as const, hour: r.hour, minute: r.minute };
  if (r.doneDate) return null;
  const date = oneTimeDate(r);
  return date && date.getTime() > now ? { type: 'once' as const, date } : null;
}
