import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AppState, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useApp } from '@/context/AppContext';
import { ft } from '@/lib/features';
import { cancelScheduled, getNotifications, PermState, readPermission, requestPermission, scheduleDaily, scheduleOnce } from '@/lib/notify';
import type { Prefs } from '@/lib/recipes';
import { Draft, Reminder, normalizeReminder, oneTimeDate, reminderPlans, todayKey, validDraft } from '@/lib/reminderSchedule';
export { reminderKinds, reminderRepeats, reminderTimes, todayKey, validTime, oneTimeDate, validDraft, reminderDone } from '@/lib/reminderSchedule';
export type { Draft, Reminder, ReminderKind, ReminderRepeat, TimeSlot } from '@/lib/reminderSchedule';

const KEY = 'bn.reminders.v1';
const NKEY = 'bn.notify.optin';

interface Ctx {
  status: 'loading' | 'ready' | 'error';
  reminders: Reminder[];
  reload: () => void;
  add: (d: Draft) => Promise<boolean>;
  update: (id: string, d: Draft) => Promise<boolean>;
  remove: (id: string) => Promise<boolean>;
  setEnabled: (id: string, on: boolean) => Promise<boolean>;
  setDone: (id: string, done: boolean) => Promise<boolean>;
  optIn: boolean;
  perm: PermState | null;
  enableAlerts: () => Promise<void>;
  disableAlerts: () => Promise<void>;
  today: string;
  now: number;
  prefs: Prefs;
  setPrefs: (p: Prefs) => void;
}
const C = createContext<Ctx | null>(null);

export function RemindersProvider({ children }: { children: React.ReactNode }) {
  const { lang } = useApp();
  const [status, setStatus] = useState<Ctx['status']>('loading');
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [optIn, setOptIn] = useState(false);
  const [perm, setPerm] = useState<PermState | null>(null);
  const [now, setNow] = useState(Date.now);
  const today = todayKey(new Date(now));
  const [prefs, setPrefs] = useState<Prefs>({ bp: false, dm: false, kp: false }); // session-only
  const ref = useRef<Reminder[]>([]);
  const optRef = useRef(false);
  const mutations = useRef<Promise<void>>(Promise.resolve());
  const exclusive = useCallback(<T,>(work: () => Promise<T>): Promise<T> => {
    const result = mutations.current.then(work, work);
    mutations.current = result.then(() => undefined, () => undefined);
    return result;
  }, []);
  const langRef = useRef(lang);
  langRef.current = lang;
  const [loadTick, setLoadTick] = useState(0);

  useEffect(() => {
    let alive = true;
    setStatus('loading');
    (async () => {
      try {
        const [raw, o] = await Promise.all([AsyncStorage.getItem(KEY), AsyncStorage.getItem(NKEY)]);
        const parsed: unknown = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(parsed)) throw new Error('bad');
        const normalized = parsed.map(normalizeReminder);
        if (normalized.some((r) => !r)) throw new Error('Invalid saved reminder');
        const list = normalized as Reminder[];
        if (!alive) return;
        ref.current = list;
        setReminders(list);
        optRef.current = o === '1';
        setOptIn(o === '1');
        setStatus('ready');
      } catch {
        if (alive) setStatus('error');
      }
    })();
    return () => {
      alive = false;
    };
  }, [loadTick]);

  // Read (never request) permission state once ready; refresh local date periodically.
  useEffect(() => {
    if (Platform.OS !== 'web') readPermission().then(setPerm).catch(() => setPerm('unsupported'));
    else setPerm('unsupported');
    const iv = setInterval(() => setNow(Date.now()), 60000);
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') setNow(Date.now());
    });
    return () => { clearInterval(iv); sub.remove(); };
  }, []);

  // Open reminders when a notification is tapped.
  useEffect(() => {
    let sub: { remove: () => void } | null = null;
    getNotifications().then((n) => {
      if (!n) return;
      try {
        sub = n.addNotificationResponseReceivedListener(() => router.push('/reminders'));
      } catch {}
    });
    return () => sub?.remove();
  }, []);

  const persist = useCallback(async (next: Reminder[]) => {
    if (status !== 'ready') return false;
    try {
      await AsyncStorage.setItem(KEY, JSON.stringify(next));
      ref.current = next;
      setReminders(next);
      return true;
    } catch {
      return false;
    }
  }, [status]);

  const cancelAllFor = useCallback(async (r: Reminder | undefined) => {
    if (!r) return true;
    const ids = new Set<string>();
    if (r.notifId) ids.add(r.notifId);
    if (r.notifIds) r.notifIds.forEach((id) => ids.add(id));
    for (const id of ids) {
      if (!(await cancelScheduled(id))) return false;
    }
    return true;
  }, []);

  const scheduleFor = useCallback(async (r: Reminder): Promise<Reminder> => {
    if (!(await cancelAllFor(r))) throw new Error('Could not cancel previous alert');
    const base: Reminder = { ...r, notifId: undefined, notifIds: undefined, notifStatus: 'none' };
    const plans = reminderPlans(r);
    if (!optRef.current || plans.length === 0) return base;
    if (await readPermission() !== 'granted') return { ...base, notifStatus: 'failed' };
    const data: Record<string, string> = { reminderId: r.id };
    if (r.resourceId) data.resourceId = r.resourceId;
    const content = {
      title: ft('notifContentTitle', langRef.current),
      body: ft('notifContentBody', langRef.current),
      data,
    };
    const ids: string[] = [];
    for (const plan of plans) {
      const id = plan.type === 'once'
        ? await scheduleOnce({ ...content, date: plan.date })
        : await scheduleDaily({ ...content, hour: plan.hour, minute: plan.minute });
      if (id) ids.push(id);
    }
    const ok = ids.length === plans.length;
    return { ...base, notifId: ids[0], notifIds: ids.length ? ids : undefined, notifStatus: ok ? 'scheduled' : 'failed' };
  }, [cancelAllFor]);

  const add = useCallback((d: Draft) => exclusive(async () => {
    if (!validDraft(d)) return false;
    let r: Reminder = { ...d, id: Date.now().toString() + Math.random().toString(36).slice(2, 9), enabled: true };
    r = await scheduleFor(r);
    const ok = await persist([...ref.current, r]);
    if (!ok) await cancelAllFor(r);
    return ok;
  }), [persist, scheduleFor, cancelAllFor, exclusive]);

  const replace = useCallback((id: string, fn: (r: Reminder) => Reminder) => exclusive(async () => {
    const old = ref.current.find((x) => x.id === id);
    if (!old) return false;
    let r: Reminder;
    try {
      r = await scheduleFor(fn(old));
    } catch {
      return false;
    }
    const ok = await persist(ref.current.map((x) => (x.id === id ? r : x)));
    if (!ok) {
      // Restore the previous schedule so the stored record still matches.
      await cancelAllFor(r);
      const back = await scheduleFor({ ...old, notifId: undefined, notifIds: undefined });
      if (back.notifId !== old.notifId) {
        ref.current = ref.current.map((x) => (x.id === id ? back : x));
        AsyncStorage.setItem(KEY, JSON.stringify(ref.current)).catch(() => {});
      }
    }
    return ok;
  }), [persist, scheduleFor, cancelAllFor, exclusive]);

  const update = useCallback((id: string, d: Draft) => replace(id, (r) => {
    if (!validDraft(d)) throw new Error('Invalid reminder schedule');
    const changed = r.repeat !== d.repeat || r.date !== d.date || r.hour !== d.hour || r.minute !== d.minute
      || JSON.stringify(r.extraTimes ?? []) !== JSON.stringify(d.extraTimes ?? []);
    return {
      ...r,
      ...d,
      date: d.repeat === 'once' ? d.date : undefined,
      extraTimes: d.extraTimes,
      customFreq: d.repeat === 'custom' ? d.customFreq : undefined,
      note: d.note,
      medName: d.medName,
      medInstructions: d.medInstructions,
      resourceId: d.resourceId,
      doneDate: changed ? undefined : r.doneDate,
    };
  }), [replace]);
  const setEnabled = useCallback((id: string, on: boolean) => replace(id, (r) => {
    if (on && r.repeat === 'once' && (r.doneDate || (oneTimeDate(r)?.getTime() ?? 0) <= Date.now())) {
      throw new Error('Edit this one-time reminder to choose a future time');
    }
    return { ...r, enabled: on };
  }), [replace]);
  const setDone = useCallback((id: string, done: boolean) => replace(id, (r) => ({
    ...r, doneDate: done ? todayKey() : undefined,
  })), [replace]);
  const remove = useCallback((id: string) => exclusive(async () => {
    const old = ref.current.find((x) => x.id === id);
    if (!(await cancelAllFor(old))) return false;
    const ok = await persist(ref.current.filter((x) => x.id !== id));
    if (!ok && old) {
      const restored = await scheduleFor({ ...old, notifId: undefined, notifIds: undefined });
      await persist(ref.current.map((r) => r.id === id ? restored : r));
    }
    return ok;
  }), [persist, scheduleFor, cancelAllFor, exclusive]);

  const rescheduleAll = useCallback(async () => {
    const next: Reminder[] = [];
    for (const r of ref.current) next.push(await scheduleFor(r));
    await persist(next);
  }, [persist, scheduleFor]);

  const enableAlerts = useCallback(() => exclusive(async () => {
    let p = await readPermission();
    if (p === 'undetermined' || p === 'denied-ask') p = await requestPermission();
    setPerm(p);
    if (p !== 'granted') return;
    try {
      await AsyncStorage.setItem(NKEY, '1');
    } catch {
      throw new Error('Could not save notification preference');
    }
    optRef.current = true;
    setOptIn(true);
    await rescheduleAll();
  }), [rescheduleAll, exclusive]);

  const disableAlerts = useCallback(() => exclusive(async () => {
    const n = await getNotifications();
    for (const r of ref.current) {
      if (!(await cancelAllFor(r))) throw new Error('Could not cancel phone alert');
    }
    await n?.cancelAllScheduledNotificationsAsync();
    await AsyncStorage.setItem(NKEY, '0');
    optRef.current = false;
    setOptIn(false);
    await persist(ref.current.map((r) => ({ ...r, notifId: undefined, notifIds: undefined, notifStatus: 'none' })));
  }), [persist, cancelAllFor, exclusive]);

  // Recheck after returning from system Settings. Never request permission here.
  useEffect(() => {
    if (status !== 'ready' || Platform.OS === 'web') return;
    let alive = true;
    const refresh = async () => {
      const p = await readPermission();
      if (!alive) return;
      setPerm(p);
      setNow(Date.now());
      if (p !== 'granted' && optRef.current) {
        await disableAlerts().catch(() => {
          // Keep records intact if the native scheduler cannot be reached.
          // The permission state still prevents any claim of successful delivery.
        });
      }
    };
    void refresh();
    const listener = AppState.addEventListener('change', (state) => {
      if (state === 'active') void refresh();
    });
    return () => { alive = false; listener.remove(); };
  }, [status, disableAlerts]);

  const value = useMemo<Ctx>(() => ({
    status, reminders, reload: () => setLoadTick((x) => x + 1), add, update, remove, setEnabled, setDone,
    optIn, perm, enableAlerts, disableAlerts, today, now, prefs, setPrefs,
  }), [status, reminders, add, update, remove, setEnabled, setDone, optIn, perm, enableAlerts, disableAlerts, today, now, prefs]);
  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useReminders() {
  const c = useContext(C);
  if (!c) throw new Error('useReminders must be inside RemindersProvider');
  return c;
}
