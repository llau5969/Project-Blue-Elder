import { Platform } from 'react-native';

type N = typeof import('expo-notifications');
let cached: N | null | undefined;

/** Loads expo-notifications lazily; returns null on web or when the native module is unavailable (e.g. some Expo Go builds). */
export async function getNotifications(): Promise<N | null> {
  if (cached !== undefined) return cached;
  if (Platform.OS === 'web') return (cached = null);
  try {
    const mod: N = await import('expo-notifications');
    mod.setNotificationHandler({
      handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
    });
    if (Platform.OS === 'android') {
      await mod.setNotificationChannelAsync('reminders', { name: 'Reminders', importance: mod.AndroidImportance.DEFAULT });
    }
    cached = mod;
  } catch {
    cached = null;
  }
  return cached;
}

export type PermState = 'unsupported' | 'granted' | 'undetermined' | 'denied-ask' | 'denied-blocked';

export async function readPermission(): Promise<PermState> {
  const n = await getNotifications();
  if (!n) return 'unsupported';
  try {
    const p = await n.getPermissionsAsync();
    if (p.granted) return 'granted';
    if (p.status === 'undetermined') return 'undetermined';
    return p.canAskAgain ? 'denied-ask' : 'denied-blocked';
  } catch {
    return 'unsupported';
  }
}

export async function requestPermission(): Promise<PermState> {
  const n = await getNotifications();
  if (!n) return 'unsupported';
  try {
    const p = await n.requestPermissionsAsync();
    if (p.granted) return 'granted';
    return p.canAskAgain ? 'denied-ask' : 'denied-blocked';
  } catch {
    return 'unsupported';
  }
}

/** Schedules a daily local notification with generic content. Returns the identifier or null if not scheduled. */
export async function scheduleDaily(opts: { hour: number; minute: number; title: string; body: string; data: Record<string, string> }): Promise<string | null> {
  const n = await getNotifications();
  if (!n) return null;
  try {
    return await n.scheduleNotificationAsync({
      content: { title: opts.title, body: opts.body, data: opts.data },
      trigger: { type: n.SchedulableTriggerInputTypes.DAILY, hour: opts.hour, minute: opts.minute, channelId: 'reminders' },
    });
  } catch {
    return null;
  }
}

/** A DATE trigger fires once, never again on the following day. */
export async function scheduleOnce(opts: { date: Date; title: string; body: string; data: Record<string, string> }): Promise<string | null> {
  if (!Number.isFinite(opts.date.getTime()) || opts.date.getTime() <= Date.now()) return null;
  const n = await getNotifications();
  if (!n) return null;
  try {
    return await n.scheduleNotificationAsync({
      content: { title: opts.title, body: opts.body, data: opts.data },
      trigger: { type: n.SchedulableTriggerInputTypes.DATE, date: opts.date, channelId: 'reminders' },
    });
  } catch {
    return null;
  }
}

export async function cancelScheduled(id: string | undefined | null) {
  if (!id) return true;
  const n = await getNotifications();
  if (!n) return false;
  try {
    await n.cancelScheduledNotificationAsync(id);
    return true;
  } catch {
    return false;
  }
}
