import React, { useState } from 'react';
import { Alert, Linking, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { KeyboardAwareScrollViewCompat } from '@/components/KeyboardAwareScrollViewCompat';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/context/AppContext';
import {
  Draft,
  Reminder,
  ReminderKind,
  ReminderRepeat,
  reminderKinds,
  reminderRepeats,
  reminderTimes,
  useReminders,
  validTime,
  oneTimeDate,
  reminderDone,
  todayKey,
} from '@/context/RemindersContext';
import { resources } from '@/lib/data';
import { FKey, ft } from '@/lib/features';
import { hg } from '@/lib/healthGuideCopy';
import { BigButton, Card, IconName, SectionTitle, tap } from '@/components/ui';

const kindIcon: Record<ReminderKind, IconName> = {
  meal: 'silverware-fork-knife',
  resource: 'bookmark',
  medicine: 'pill',
  bp: 'heart-pulse',
  sugar: 'water-outline',
};
const pad = (n: number) => String(n).padStart(2, '0');
const tomorrowKey = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return todayKey(d);
};

function repeatLabelFor(repeat: ReminderRepeat, f: (k: FKey) => string, date?: string, customFreq?: string) {
  if (repeat === 'once') return `${f('onceOn')} ${date ?? ''}`;
  if (repeat === 'twice_daily') return f('repeatTwice');
  if (repeat === 'three_daily') return f('repeatThree');
  if (repeat === 'custom') return customFreq?.trim() || f('repeatCustom');
  return f('repeatDaily');
}

function kindPalette(k: ReminderKind, c: ReturnType<typeof useColors>) {
  switch (k) {
    case 'meal': return { bg: c.coral, iconBg: c.coralIconBg, iconFg: c.coralIconFg, border: c.coralBorder };
    case 'resource': return { bg: c.indigo, iconBg: c.indigoIconBg, iconFg: c.indigoIconFg, border: c.indigoBorder };
    case 'medicine': return { bg: c.teal, iconBg: c.tealIconBg, iconFg: c.tealIconFg, border: c.tealBorder };
    case 'bp': return { bg: c.berry, iconBg: c.berryIconBg, iconFg: c.berryIconFg, border: c.berryBorder };
    case 'sugar': return { bg: c.plum, iconBg: c.plumIconBg, iconFg: c.plumIconFg, border: c.plumBorder };
  }
}

export default function Reminders() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { fs, lang } = useApp();
  const f = (k: FKey) => ft(k, lang);
  const R = useReminders();
  const [editing, setEditing] = useState<string | 'new' | null>(null);
  const [error, setError] = useState<string | null>(null);
  const bottom = Platform.OS === 'web' ? 34 : insets.bottom;

  const run = async (p: Promise<boolean>) => {
    const ok = await p.catch(() => false);
    setError(ok ? null : f('saveFailed'));
    return ok;
  };
  const confirmDelete = (r: Reminder) => {
    const go = () => run(R.remove(r.id)).then((ok) => ok && editing === r.id && setEditing(null));
    if (Platform.OS === 'web') {
      if (window.confirm(f('deleteConfirm'))) go();
    } else Alert.alert(f('deleteConfirm'), '', [{ text: f('keep'), style: 'cancel' }, { text: f('delete'), style: 'destructive', onPress: go }]);
  };

  return (
    <KeyboardAwareScrollViewCompat style={{ backgroundColor: c.background }} contentContainerStyle={{ padding: 16, gap: 14, paddingBottom: bottom + 28 }} keyboardShouldPersistTaps="handled" bottomOffset={40}>
      <View style={[s.notice, { backgroundColor: c.tealSurface, borderColor: c.tealBorder }]}>
        <MaterialCommunityIcons name="shield-alert-outline" size={20} color={c.teal} style={{ marginTop: 1 }} />
        <Text style={[s.p, { color: c.deep, fontSize: fs(14), lineHeight: fs(20) }]}>{f('remIntro')}</Text>
      </View>

      <BigButton testID="reminders-health-guide" variant="plum" icon="book-open-variant" label={hg('linkTitle', lang)} sub={hg('linkSub', lang)} onPress={() => router.push('/health-guide')} />

      <AlertsCard />

      {error && (
        <View testID="reminder-error" accessibilityRole="alert" accessibilityLiveRegion="assertive" style={[s.notice, { backgroundColor: c.card, borderColor: c.destructive }]}>
          <MaterialCommunityIcons name="alert-circle" size={22} color={c.destructive} />
          <Text style={[s.p, { color: c.destructive, fontSize: fs(15), lineHeight: fs(22), fontFamily: 'Inter_600SemiBold' }]}>{error}</Text>
        </View>
      )}

      {R.status === 'loading' && (
        <View style={{ gap: 12 }} accessibilityLabel={f('loading')}>
          {[0, 1].map((i) => <View key={i} style={[s.skel, { backgroundColor: c.muted }]} />)}
        </View>
      )}

      {R.status === 'error' && (
        <Card>
          <SectionTitle icon="database-alert-outline">{f('loadFailed')}</SectionTitle>
          <BigButton testID="reminders-retry" icon="refresh" label={f('retry')} onPress={R.reload} style={{ marginTop: 12 }} />
        </Card>
      )}

      {R.status === 'ready' && (
        <>
          {editing === 'new' ? (
            <ReminderForm onCancel={() => setEditing(null)} onSave={(d) => run(R.add(d)).then((ok) => ok && setEditing(null))} />
          ) : (
            <BigButton testID="reminder-add" variant="teal" icon="plus" label={f('addReminder')} onPress={() => { setError(null); setEditing('new'); }} />
          )}

          {R.reminders.length === 0 && editing !== 'new' && (
            <View style={[s.empty, { borderColor: c.border }]}>
              <MaterialCommunityIcons name="bell-plus-outline" size={40} color={c.teal} />
              <Text style={[s.h, { color: c.deep, fontSize: fs(20) }]}>{f('emptyTitle')}</Text>
              <Text style={[s.p, { color: c.mutedForeground, fontSize: fs(15), textAlign: 'center', flex: 0 }]}>{f('emptyBody')}</Text>
            </View>
          )}

          {[...R.reminders].sort((a, b) => a.hour * 60 + a.minute - (b.hour * 60 + b.minute)).map((r) =>
            editing === r.id ? (
              <ReminderForm key={r.id} initial={r} onCancel={() => setEditing(null)} onSave={(d) => run(R.update(r.id, d)).then((ok) => ok && setEditing(null))} onDelete={() => confirmDelete(r)} />
            ) : (
              <ReminderCard key={r.id} r={r}
                onEdit={() => { setError(null); setEditing(r.id); }}
                onToggle={() => {
                  if (!r.enabled && r.repeat === 'once' && (reminderDone(r, R.today) || (oneTimeDate({ date: r.date ?? '', hour: r.hour, minute: r.minute })?.getTime() ?? 0) <= R.now)) { setError(f('onceResumeBlocked')); return; }
                  run(R.setEnabled(r.id, !r.enabled));
                }}
                onDone={(d) => run(R.setDone(r.id, d))}
                onDelete={() => confirmDelete(r)} />
            ),
          )}
        </>
      )}
      <Text style={[s.p, { color: c.mutedForeground, fontSize: fs(13), lineHeight: fs(19), textAlign: 'center' }]}>{f('privacyNote')}</Text>
    </KeyboardAwareScrollViewCompat>
  );
}

function AlertsCard() {
  const c = useColors();
  const { fs, lang } = useApp();
  const f = (k: FKey) => ft(k, lang);
  const R = useReminders();
  const [busy, setBusy] = useState(false);
  const [alertError, setAlertError] = useState(false);
  const wrap = (fn: () => Promise<void>) => async () => {
    if (busy) return;
    setBusy(true);
    setAlertError(false);
    try { await fn(); } catch { setAlertError(true); } finally { setBusy(false); }
  };
  if (Platform.OS === 'web') {
    return (
      <View testID="web-reminder-banner" accessibilityRole="alert" style={[s.notice, { backgroundColor: c.deep, borderColor: c.deep }]}>
        <MaterialCommunityIcons name="web" size={20} color={c.primaryForeground} style={{ marginTop: 1 }} />
        <Text style={[s.p, { color: c.primaryForeground, fontSize: fs(14), lineHeight: fs(20) }]}>{f('webBanner')}</Text>
      </View>
    );
  }
  const body = (t: string, color = c.foreground) => <Text style={[s.p, { color, fontSize: fs(15), lineHeight: fs(22), flex: 0 }]}>{t}</Text>;
  return (
    <Card>
      <SectionTitle icon="bell-ring-outline">{f('notifTitle')}</SectionTitle>
      <View style={{ gap: 10, marginTop: 4 }}>
        {alertError && body(f('saveFailed'), c.destructive)}
        {R.perm === 'unsupported' ? body(f('notifUnsupported'), c.mutedForeground) : R.optIn && R.perm === 'granted' ? (
          <>
            {body(f('notifOn'))}
            <BigButton testID="notif-disable" variant="outline" icon="bell-off-outline" label={f('disableNotif')} onPress={wrap(R.disableAlerts)} />
          </>
        ) : (
          <>
            {body(f('notifOffBody'), c.mutedForeground)}
            {R.perm === 'denied-blocked' ? (
              <>
                {body(f('notifDenied'), c.destructive)}
                <BigButton testID="notif-settings" variant="secondary" icon="cog-outline" label={f('openSettings')} onPress={() => Linking.openSettings().catch(() => {})} />
              </>
            ) : (
              <BigButton testID="notif-enable" icon="bell-ring-outline" label={busy ? f('loading') : f('enableNotif')} onPress={busy ? () => {} : wrap(R.enableAlerts)} />
            )}
            {R.perm === 'denied-ask' && body(f('notifDenied'), c.destructive)}
          </>
        )}
      </View>
    </Card>
  );
}

function ReminderCard({ r, onEdit, onToggle, onDone, onDelete }: { r: Reminder; onEdit: () => void; onToggle: () => void; onDone: (d: boolean) => void; onDelete: () => void }) {
  const c = useColors();
  const { fs, lang } = useApp();
  const f = (k: FKey) => ft(k, lang);
  const R = useReminders();
  const done = reminderDone(r, R.today);
  const once = r.repeat === 'once';
  const expired = once && !done && (oneTimeDate({ date: r.date ?? '', hour: r.hour, minute: r.minute })?.getTime() ?? 0) <= R.now;
  const repText = repeatLabelFor(r.repeat, f, r.date, r.customFreq);
  const res = r.resourceId ? resources.find((x) => x.id === r.resourceId) : undefined;
  const medTitle = r.kind === 'medicine' ? (r.medName?.trim() || r.note?.trim()) : undefined;
  const medInst = r.kind === 'medicine' ? r.medInstructions?.trim() : undefined;
  const times = reminderTimes(r).map((t) => `${pad(t.hour)}:${pad(t.minute)}`);
  const timeStr = times.join(' · ');
  const pal = kindPalette(r.kind, c);
  return (
    <View testID={`reminder-${r.id}`} style={[s.card, { backgroundColor: c.card, borderColor: done ? c.sky : pal.border, opacity: r.enabled ? 1 : 0.78 }]}>
      <View style={s.row}>
        <View style={[s.icon, { backgroundColor: r.enabled ? pal.iconBg : c.muted }]}>
          <MaterialCommunityIcons name={kindIcon[r.kind]} size={28} color={r.enabled ? pal.iconFg : c.mutedForeground} />
        </View>
        <View style={{ flex: 1, flexShrink: 1 }}>
          <Text accessibilityLabel={`${repText}, ${timeStr}`} style={[s.time, { color: c.deep, fontSize: fs(times.length > 1 ? 22 : 26) }]}>{timeStr}</Text>
          <View testID={`reminder-repeat-${r.id}`} style={[s.pill, { backgroundColor: pal.iconBg, borderColor: pal.border }]}>
            <MaterialCommunityIcons name={once ? 'calendar-check-outline' : 'repeat'} size={15} color={pal.iconFg} />
            <Text style={[s.meta, { color: pal.iconFg, fontSize: fs(13), marginTop: 0, flexShrink: 1 }]}>{repText}</Text>
          </View>
          <Text style={[s.h, { color: c.deep, fontSize: fs(18) }]}>{medTitle || f(`kind_${r.kind}` as FKey)}</Text>
          {r.kind === 'medicine' && !!medInst && <Text style={[s.p, { color: c.foreground, fontSize: fs(15), flex: 0 }]}>{medInst}</Text>}
          {r.kind === 'resource' && !!res && <Text style={[s.p, { color: c.foreground, fontSize: fs(15), flex: 0 }]}>{res.name[lang]}</Text>}
          <Text style={[s.meta, { color: r.enabled ? pal.bg : c.mutedForeground, fontSize: fs(13) }]}>
            {r.enabled ? repText : f('paused')}
            {Platform.OS !== 'web' && R.optIn && !expired && !done ? ` · ${r.notifStatus === 'scheduled' ? f('notifScheduled') : r.notifStatus === 'failed' ? f('notifFailed') : f('notifNotSet')}` : ''}
          </Text>
        </View>
      </View>
      {res && (
        <BigButton testID={`reminder-open-${r.id}`} variant="indigo" icon="open-in-new"
          label={f('openSavedService')} sub={res.name[lang]}
          onPress={() => router.push({ pathname: '/resource/[id]', params: { id: res.id } })} />
      )}
      {done && (
        <View style={[s.doneBar, { backgroundColor: c.secondary }]}>
          <MaterialCommunityIcons name="check-circle" size={20} color={c.primary} />
          <Text style={[s.p, { color: c.deep, fontSize: fs(14), fontFamily: 'Inter_600SemiBold' }]}>{once ? f('onceDone') : f('doneToday')}</Text>
        </View>
      )}
      {expired && (
        <View testID={`reminder-expired-${r.id}`} accessibilityRole="alert" style={[s.doneBar, { backgroundColor: c.background, borderWidth: 1.5, borderColor: c.destructive }]}>
          <MaterialCommunityIcons name="clock-alert-outline" size={20} color={c.destructive} />
          <Text style={[s.p, { color: c.destructive, fontSize: fs(14), fontFamily: 'Inter_600SemiBold' }]}>{f('oncePassed')}</Text>
        </View>
      )}
      <View style={s.actions}>
        <Act testID={`reminder-done-${r.id}`} icon={done ? 'undo' : 'check-bold'} label={done ? f('undoDone') : once ? f('markDoneOnce') : f('markDone')} onPress={() => onDone(!done)} primary={!done} />
        <Act testID={`reminder-toggle-${r.id}`} icon={r.enabled ? 'pause' : 'play'} label={r.enabled ? f('pause') : f('resume')} onPress={onToggle} />
        <Act testID={`reminder-edit-${r.id}`} icon="pencil" label={f('edit')} onPress={onEdit} />
        <Act testID={`reminder-delete-${r.id}`} icon="trash-can-outline" label={f('delete')} onPress={onDelete} danger />
      </View>
    </View>
  );
}

function Act({ icon, label, onPress, testID, primary, danger, compact }: { icon: IconName; label: string; onPress: () => void; testID: string; primary?: boolean; danger?: boolean; compact?: boolean }) {
  const c = useColors();
  const { fs } = useApp();
  const fg = primary ? c.primaryForeground : danger ? c.destructive : c.primary;
  return (
    <Pressable testID={testID} accessibilityRole="button" accessibilityLabel={label} onPress={() => { tap(); onPress(); }}
      style={({ pressed }) => [
        compact ? s.actCompact : s.act,
        { backgroundColor: primary ? c.primary : c.card, borderColor: danger ? c.destructive : c.primary, transform: [{ scale: pressed ? 0.97 : 1 }] },
      ]}>
      <MaterialCommunityIcons name={icon} size={compact ? 17 : 20} color={fg} />
      <Text style={[s.actText, { color: fg, fontSize: fs(compact ? 14 : 15) }]}>{label}</Text>
    </Pressable>
  );
}

type SlotText = { hour: string; minute: string };
const DEFAULT_SLOTS: SlotText[] = [
  { hour: '8', minute: '00' },
  { hour: '20', minute: '00' },
  { hour: '13', minute: '00' },
];

function initialSlots(initial?: Reminder): SlotText[] {
  if (!initial) return [{ hour: '8', minute: '00' }];
  return reminderTimes(initial).map((t) => ({ hour: String(t.hour), minute: pad(t.minute) }));
}

function slotCountFor(r: ReminderRepeat): number {
  if (r === 'twice_daily') return 2;
  if (r === 'three_daily') return 3;
  return 1;
}

function ReminderForm({ initial, onSave, onCancel, onDelete }: { initial?: Reminder; onSave: (d: Draft) => void; onCancel: () => void; onDelete?: () => void }) {
  const c = useColors();
  const { fs, lang, saved } = useApp();
  const f = (k: FKey) => ft(k, lang);
  const [kind, setKind] = useState<ReminderKind>(initial?.kind ?? 'meal');
  const [repeat, setRepeat] = useState<ReminderRepeat>(initial?.repeat ?? 'daily');
  const [slots, setSlots] = useState<SlotText[]>(() => initialSlots(initial));
  const [customFreq, setCustomFreq] = useState(initial?.customFreq ?? '');
  const [medName, setMedName] = useState(initial?.medName ?? initial?.note ?? '');
  const [medInstructions, setMedInstructions] = useState(initial?.medInstructions ?? '');
  const [resourceId, setResourceId] = useState<string | undefined>(initial?.resourceId);
  const [date, setDate] = useState(initial?.date ?? todayKey());
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const savedRes = resources.filter((r) => saved.includes(r.id));

  const changeRepeat = (next: ReminderRepeat) => {
    setRepeat(next);
    setErr(null);
    const need = slotCountFor(next);
    setSlots((prev) => {
      if (prev.length === need) return prev;
      if (prev.length > need) return prev.slice(0, need);
      const added = [...prev];
      const defaults = next === 'three_daily'
        ? [{ hour: '8', minute: '00' }, { hour: '13', minute: '00' }, { hour: '20', minute: '00' }]
        : DEFAULT_SLOTS;
      while (added.length < need) added.push(defaults[added.length] ?? { hour: '12', minute: '00' });
      return added;
    });
  };

  const updateSlot = (index: number, patch: Partial<SlotText>) => {
    setSlots((prev) => prev.map((sl, i) => (i === index ? { ...sl, ...patch } : sl)));
  };

  const shiftSlot = (index: number, delta: number) => {
    setSlots((prev) => prev.map((sl, i) => {
      if (i !== index) return sl;
      const h = /^\d{1,2}$/.test(sl.hour.trim()) ? Number(sl.hour) : NaN;
      const m = /^\d{1,2}$/.test(sl.minute.trim()) ? Number(sl.minute) : NaN;
      const base = validTime(h, m) ? h * 60 + m : 8 * 60;
      const t = (base + delta + 1440) % 1440;
      return { hour: String(Math.floor(t / 60)), minute: pad(t % 60) };
    }));
  };

  const submit = async () => {
    const parsed = slots.map((sl) => ({
      hour: /^\d{1,2}$/.test(sl.hour.trim()) ? Number(sl.hour) : NaN,
      minute: /^\d{1,2}$/.test(sl.minute.trim()) ? Number(sl.minute) : NaN,
    }));
    if (!parsed.every((t) => validTime(t.hour, t.minute))) return setErr(f('timeInvalid'));
    if (repeat === 'once') {
      const when = /^\d{4}-\d{2}-\d{2}$/.test(date.trim()) ? oneTimeDate({ date: date.trim(), hour: parsed[0].hour, minute: parsed[0].minute }) : null;
      if (!when) return setErr(f('dateInvalid'));
      if (when.getTime() <= Date.now()) return setErr(f('datePast'));
    }
    if (kind === 'medicine' && !medName.trim()) return setErr(f('medRequired'));
    if (kind === 'resource' && (!resourceId || !saved.includes(resourceId))) return setErr(f('resourceRequired'));
    setErr(null);
    setBusy(true);
    try {
      const cleanName = kind === 'medicine' ? medName.trim().slice(0, 80) : undefined;
      const cleanInst = kind === 'medicine' && medInstructions.trim() ? medInstructions.trim().slice(0, 120) : undefined;
      const combinedNote = cleanName ? (cleanInst ? `${cleanName} — ${cleanInst}` : cleanName) : undefined;
      await onSave({
        kind,
        hour: parsed[0].hour,
        minute: parsed[0].minute,
        extraTimes: parsed.length > 1 ? parsed.slice(1) : undefined,
        repeat,
        customFreq: repeat === 'custom' && customFreq.trim() ? customFreq.trim().slice(0, 60) : undefined,
        date: repeat === 'once' ? date.trim() : undefined,
        note: combinedNote,
        medName: cleanName,
        medInstructions: cleanInst,
        resourceId: kind === 'resource' ? resourceId : undefined,
      });
    } finally {
      setBusy(false);
    }
  };

  const freqOptions: { id: ReminderRepeat; label: string }[] = [
    { id: 'once', label: f('repeatOnce') },
    { id: 'daily', label: f('repeatDaily') },
    { id: 'twice_daily', label: f('repeatTwice') },
    { id: 'three_daily', label: f('repeatThree') },
    { id: 'custom', label: f('repeatCustom') },
  ];

  return (
    <Card style={{ gap: 12, borderColor: c.teal, borderWidth: 2 }}>
      <SectionTitle icon={initial ? 'pencil' : 'bell-plus'}>{initial ? f('editReminder') : f('addReminder')}</SectionTitle>
      <Text style={[s.label, { color: c.deep, fontSize: fs(16) }]}>{f('whatFor')}</Text>
      <View style={s.chipWrap} accessibilityRole="radiogroup">
        {reminderKinds.map((k) => {
          const sel = kind === k;
          const pal = kindPalette(k, c);
          return (
            <Pressable key={k} testID={`kind-${k}`} accessibilityRole="radio" accessibilityState={{ selected: sel, checked: sel }} accessibilityLabel={f(`kind_${k}` as FKey)}
              onPress={() => { tap(); setKind(k); }}
              style={[s.kindChip, { backgroundColor: sel ? pal.bg : c.card, borderColor: sel ? pal.bg : pal.border }]}>
              <MaterialCommunityIcons name={kindIcon[k]} size={18} color={sel ? '#FFFFFF' : pal.iconFg} />
              <Text style={[s.chipText, { color: sel ? '#FFFFFF' : c.deep, fontSize: fs(14) }]}>{f(`kind_${k}` as FKey)}</Text>
            </Pressable>
          );
        })}
      </View>

      {(kind === 'bp' || kind === 'sugar') && (
        <BigButton testID={`kind-guide-${kind}`} variant="plum" icon="book-open-variant"
          label={hg(kind === 'bp' ? 'linkBp' : 'linkSugar', lang)} sub={hg('linkSub', lang)}
          onPress={() => router.push({ pathname: '/health-guide', params: { topic: kind === 'bp' ? 'pressure' : 'sugar' } })} />
      )}

      {kind === 'medicine' && (
        <View style={{ gap: 8 }}>
          <View style={{ gap: 4 }}>
            <Text style={[s.label, { color: c.deep, fontSize: fs(15) }]}>{f('medNameOnly')}</Text>
            <TextInput
              testID="reminder-med-name"
              value={medName}
              onChangeText={setMedName}
              maxLength={80}
              placeholder={f('medNamePlaceholder')}
              placeholderTextColor={c.mutedForeground}
              accessibilityLabel={f('medNameOnly')}
              style={[s.textInput, { borderColor: c.teal, color: c.deep, backgroundColor: c.background, fontSize: fs(16) }]}
            />
          </View>
          <View style={{ gap: 4 }}>
            <Text style={[s.label, { color: c.deep, fontSize: fs(15) }]}>{f('medInstructions')}</Text>
            <TextInput
              testID="reminder-med-instructions"
              value={medInstructions}
              onChangeText={setMedInstructions}
              maxLength={120}
              placeholder={f('medInstructionsPlaceholder')}
              placeholderTextColor={c.mutedForeground}
              accessibilityLabel={f('medInstructions')}
              style={[s.textInput, { borderColor: c.border, color: c.deep, backgroundColor: c.background, fontSize: fs(15) }]}
            />
          </View>
          <Text style={[s.p, { color: c.mutedForeground, fontSize: fs(13), lineHeight: fs(18), flex: 0 }]}>{f('medHint')}</Text>
        </View>
      )}

      {kind === 'resource' && (
        <View style={{ gap: 8 }}>
          <Text style={[s.label, { color: c.deep, fontSize: fs(16) }]}>{f('chooseResource')}</Text>
          {savedRes.length === 0 ? (
            <View style={[s.empty, { borderColor: c.border, padding: 14 }]}>
              <MaterialCommunityIcons name="bookmark-off-outline" size={32} color={c.primary} />
              <Text style={[s.h, { color: c.deep, fontSize: fs(16) }]}>{f('noSavedTitle')}</Text>
              <Text style={[s.p, { color: c.mutedForeground, fontSize: fs(14), textAlign: 'center', flex: 0 }]}>{f('noSavedBody')}</Text>
              <BigButton testID="reminder-go-home" variant="secondary" icon="home" label={f('goHome')} onPress={() => router.navigate('/')} style={{ alignSelf: 'stretch' }} />
            </View>
          ) : savedRes.map((r) => {
            const sel = resourceId === r.id;
            return (
              <Pressable key={r.id} testID={`reminder-res-${r.id}`} accessibilityRole="radio" accessibilityState={{ selected: sel, checked: sel }} accessibilityLabel={r.name[lang]}
                onPress={() => { tap(); setResourceId(r.id); }}
                style={[s.optCompact, { backgroundColor: sel ? c.indigo : c.card, borderColor: sel ? c.indigo : c.border }]}>
                <MaterialCommunityIcons name={sel ? 'radiobox-marked' : 'radiobox-blank'} size={20} color={sel ? c.indigoForeground : c.indigo} />
                <Text style={[s.chipText, { color: sel ? c.indigoForeground : c.deep, fontSize: fs(15), flex: 1 }]}>{r.name[lang]}</Text>
              </Pressable>
            );
          })}
        </View>
      )}

      <Text style={[s.label, { color: c.deep, fontSize: fs(16) }]}>{f('repeatLabel')}</Text>
      <View style={s.chipWrap} accessibilityRole="radiogroup">
        {freqOptions.filter((o) => reminderRepeats.includes(o.id)).map((opt) => {
          const sel = repeat === opt.id;
          return (
            <Pressable key={opt.id} testID={`repeat-${opt.id}`} accessibilityRole="radio" accessibilityState={{ selected: sel, checked: sel }} accessibilityLabel={opt.label}
              onPress={() => { tap(); changeRepeat(opt.id); }}
              style={[s.freqChip, { backgroundColor: sel ? c.teal : c.card, borderColor: sel ? c.teal : c.border }]}>
              {sel && <MaterialCommunityIcons name="check" size={16} color={c.tealForeground} />}
              <Text style={[s.chipText, { color: sel ? c.tealForeground : c.deep, fontSize: fs(14) }]}>{opt.label}</Text>
            </Pressable>
          );
        })}
      </View>

      {repeat === 'custom' && (
        <View style={{ gap: 4 }}>
          <Text style={[s.label, { color: c.deep, fontSize: fs(14) }]}>{f('customFreqLabel')}</Text>
          <TextInput
            testID="reminder-custom-freq"
            value={customFreq}
            onChangeText={setCustomFreq}
            maxLength={60}
            placeholder={f('customFreqPlaceholder')}
            placeholderTextColor={c.mutedForeground}
            accessibilityLabel={f('customFreqLabel')}
            style={[s.textInput, { borderColor: c.border, color: c.deep, backgroundColor: c.background, fontSize: fs(15) }]}
          />
        </View>
      )}

      {repeat === 'once' && (
        <View style={{ gap: 6 }}>
          <Text style={[s.label, { color: c.deep, fontSize: fs(15) }]}>{f('onceDate')}</Text>
          <View style={s.actions}>
            <Act compact testID="reminder-date-today" icon="calendar-today" label={f('today')} primary={date === todayKey()} onPress={() => { setDate(todayKey()); setErr(null); }} />
            <Act compact testID="reminder-date-tomorrow" icon="calendar-arrow-right" label={f('tomorrow')} primary={date === tomorrowKey()} onPress={() => { setDate(tomorrowKey()); setErr(null); }} />
          </View>
          <TextInput testID="reminder-date" value={date} onChangeText={(v) => setDate(v.replace(/[^\d-]/g, '').slice(0, 10))} maxLength={10} placeholder="YYYY-MM-DD"
            keyboardType={Platform.OS === 'ios' ? 'numbers-and-punctuation' : 'default'} autoCorrect={false} autoCapitalize="none"
            accessibilityLabel={`${f('onceDate')}. ${f('dateHint')}`} accessibilityHint={f('dateHint')}
            style={[s.timeInput, { borderColor: c.teal, color: c.deep, backgroundColor: c.background, fontSize: fs(16), textAlign: 'left' }]} />
          <Text style={[s.p, { color: c.mutedForeground, fontSize: fs(13), flex: 0 }]}>{f('dateHint')}</Text>
        </View>
      )}

      <Text style={[s.label, { color: c.deep, fontSize: fs(15) }]}>{f('time')}</Text>
      <View style={{ gap: 8 }}>
        {slots.map((sl, index) => (
          <View key={index} style={[s.slotBox, { backgroundColor: c.background, borderColor: c.border }]}>
            {slots.length > 1 && (
              <Text style={[s.meta, { color: c.teal, fontSize: fs(13), marginTop: 0 }]}>{`${f('doseTime')} ${index + 1}`}</Text>
            )}
            <View style={s.slotRow}>
              <TextInput
                testID={index === 0 ? 'reminder-hour' : `reminder-hour-${index}`}
                value={sl.hour}
                onChangeText={(v) => updateSlot(index, { hour: v.replace(/\D/g, '').slice(0, 2) })}
                keyboardType="number-pad"
                maxLength={2}
                accessibilityLabel={f('hour')}
                style={[s.timeInput, { borderColor: c.teal, color: c.deep, backgroundColor: c.card, fontSize: fs(18), width: 58 }]}
              />
              <Text style={[s.colon, { color: c.deep, fontSize: fs(18) }]}>:</Text>
              <TextInput
                testID={index === 0 ? 'reminder-minute' : `reminder-minute-${index}`}
                value={sl.minute}
                onChangeText={(v) => updateSlot(index, { minute: v.replace(/\D/g, '').slice(0, 2) })}
                keyboardType="number-pad"
                maxLength={2}
                accessibilityLabel={f('minute')}
                style={[s.timeInput, { borderColor: c.teal, color: c.deep, backgroundColor: c.card, fontSize: fs(18), width: 58 }]}
              />
              <Pressable
                testID={index === 0 ? 'reminder-earlier' : `reminder-earlier-${index}`}
                accessibilityRole="button"
                accessibilityLabel={`${f('earlier')} 15`}
                onPress={() => { tap(); shiftSlot(index, -15); }}
                style={[s.stepBtn, { borderColor: c.teal, backgroundColor: c.card }]}
              >
                <Text style={[s.chipText, { color: c.teal, fontSize: fs(13) }]}>-15m</Text>
              </Pressable>
              <Pressable
                testID={index === 0 ? 'reminder-later' : `reminder-later-${index}`}
                accessibilityRole="button"
                accessibilityLabel={`${f('later')} 15`}
                onPress={() => { tap(); shiftSlot(index, 15); }}
                style={[s.stepBtn, { borderColor: c.teal, backgroundColor: c.card }]}
              >
                <Text style={[s.chipText, { color: c.teal, fontSize: fs(13) }]}>+15m</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </View>

      {err && <Text testID="reminder-form-error" accessibilityRole="alert" style={[s.p, { color: c.destructive, fontSize: fs(15), fontFamily: 'Inter_600SemiBold', flex: 0 }]}>{err}</Text>}

      <BigButton testID="reminder-save" variant="teal" icon="content-save" label={busy ? f('loading') : f('saveReminder')} onPress={busy ? () => {} : submit} />
      <BigButton testID="reminder-cancel" variant="outline" icon="close" label={f('cancelEdit')} onPress={onCancel} />
      {onDelete && <BigButton testID="reminder-form-delete" variant="danger" icon="trash-can-outline" label={f('delete')} onPress={onDelete} />}
    </Card>
  );
}

const s = StyleSheet.create({
  notice: { flexDirection: 'row', gap: 10, padding: 12, borderRadius: 16, borderWidth: 1.5, alignItems: 'flex-start' },
  p: { fontFamily: 'Inter_400Regular', flex: 1, flexShrink: 1 },
  h: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  label: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 5, alignSelf: 'flex-start', borderWidth: 1, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 4, marginVertical: 4, maxWidth: '100%' },
  meta: { fontFamily: 'Inter_600SemiBold', marginTop: 2 },
  time: { fontFamily: 'Inter_700Bold', fontWeight: '700', fontVariant: ['tabular-nums'] },
  skel: { height: 110, borderRadius: 20 },
  empty: { alignItems: 'center', gap: 8, padding: 22, borderRadius: 20, borderWidth: 2, borderStyle: 'dashed' },
  card: { borderWidth: 2, borderRadius: 22, padding: 14, gap: 12 },
  row: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  icon: { width: 52, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  doneBar: { flexDirection: 'row', gap: 8, alignItems: 'center', padding: 10, borderRadius: 12 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  act: { flexGrow: 1, flexBasis: 120, minHeight: 46, borderWidth: 1.5, borderRadius: 14, paddingHorizontal: 10, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  actCompact: { flexGrow: 1, flexBasis: 100, minHeight: 38, borderWidth: 1.5, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 6, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5 },
  actText: { fontFamily: 'Inter_700Bold', fontWeight: '700', flexShrink: 1 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  kindChip: { minHeight: 40, borderWidth: 1.5, borderRadius: 14, paddingHorizontal: 11, paddingVertical: 7, flexDirection: 'row', alignItems: 'center', gap: 6 },
  freqChip: { minHeight: 38, borderWidth: 1.5, borderRadius: 14, paddingHorizontal: 11, paddingVertical: 6, flexDirection: 'row', alignItems: 'center', gap: 5 },
  optCompact: { minHeight: 44, borderWidth: 1.5, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', gap: 8 },
  chipText: { fontFamily: 'Inter_600SemiBold', fontWeight: '600', flexShrink: 1 },
  textInput: { borderWidth: 1.5, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 9, fontFamily: 'Inter_500Medium', minHeight: 42 },
  slotBox: { borderWidth: 1, borderRadius: 14, padding: 10, gap: 6 },
  slotRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6 },
  timeInput: { borderWidth: 1.5, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 6, fontFamily: 'Inter_700Bold', textAlign: 'center', minHeight: 40 },
  colon: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  stepBtn: { minHeight: 38, paddingHorizontal: 10, borderRadius: 10, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
});
