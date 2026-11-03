import React, { useState } from 'react';
import { Alert, Linking, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { KeyboardAwareScrollViewCompat } from '@/components/KeyboardAwareScrollViewCompat';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/context/AppContext';
import { Draft, Reminder, ReminderKind, reminderKinds, useReminders, validTime, oneTimeDate, reminderDone, todayKey } from '@/context/RemindersContext';
import { resources } from '@/lib/data';
import { FKey, ft } from '@/lib/features';
import { hg } from '@/lib/healthGuideCopy';
import { BigButton, Card, IconName, SectionTitle, tap } from '@/components/ui';

const kindIcon: Record<ReminderKind, IconName> = { meal: 'silverware-fork-knife', resource: 'bookmark', medicine: 'pill', bp: 'heart-pulse', sugar: 'water-outline' };
const pad = (n: number) => String(n).padStart(2, '0');
const tomorrowKey = () => { const d = new Date(); d.setDate(d.getDate() + 1); return todayKey(d); };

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
    <KeyboardAwareScrollViewCompat style={{ backgroundColor: c.background }} contentContainerStyle={{ padding: 18, gap: 16, paddingBottom: bottom + 28 }} keyboardShouldPersistTaps="handled" bottomOffset={40}>
      <View style={[s.notice, { backgroundColor: c.secondary, borderColor: c.border }]}>
        <MaterialCommunityIcons name="shield-alert-outline" size={26} color={c.primary} />
        <Text style={[s.p, { color: c.deep, fontSize: fs(17), lineHeight: fs(26) }]}>{f('remIntro')}</Text>
      </View>

      <BigButton testID="reminders-health-guide" variant="secondary" icon="book-open-variant" label={hg('linkTitle', lang)} sub={hg('linkSub', lang)} onPress={() => router.push('/health-guide')} />

      <AlertsCard />

      {error && (
        <View testID="reminder-error" accessibilityRole="alert" accessibilityLiveRegion="assertive" style={[s.notice, { backgroundColor: c.card, borderColor: c.destructive }]}>
          <MaterialCommunityIcons name="alert-circle" size={26} color={c.destructive} />
          <Text style={[s.p, { color: c.destructive, fontSize: fs(17), lineHeight: fs(25), fontFamily: 'Inter_600SemiBold' }]}>{error}</Text>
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
            <BigButton testID="reminder-add" icon="plus" label={f('addReminder')} onPress={() => { setError(null); setEditing('new'); }} />
          )}

          {R.reminders.length === 0 && editing !== 'new' && (
            <View style={[s.empty, { borderColor: c.border }]}>
              <MaterialCommunityIcons name="bell-plus-outline" size={44} color={c.primary} />
              <Text style={[s.h, { color: c.deep, fontSize: fs(21) }]}>{f('emptyTitle')}</Text>
              <Text style={[s.p, { color: c.mutedForeground, fontSize: fs(17), textAlign: 'center', flex: 0 }]}>{f('emptyBody')}</Text>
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
      <Text style={[s.p, { color: c.mutedForeground, fontSize: fs(15), lineHeight: fs(22), textAlign: 'center' }]}>{f('privacyNote')}</Text>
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
        <MaterialCommunityIcons name="web" size={26} color={c.primaryForeground} />
        <Text style={[s.p, { color: c.primaryForeground, fontSize: fs(17), lineHeight: fs(26) }]}>{f('webBanner')}</Text>
      </View>
    );
  }
  const body = (t: string, color = c.foreground) => <Text style={[s.p, { color, fontSize: fs(17), lineHeight: fs(26), flex: 0 }]}>{t}</Text>;
  return (
    <Card>
      <SectionTitle icon="bell-ring-outline">{f('notifTitle')}</SectionTitle>
      <View style={{ gap: 12, marginTop: 6 }}>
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
  const repText = once ? `${f('onceOn')} ${r.date ?? ''}` : f('repeatDaily');
  const res = r.resourceId ? resources.find((x) => x.id === r.resourceId) : undefined;
  const detail = r.kind === 'medicine' ? r.note : res?.name[lang];
  const timeStr = `${pad(r.hour)}:${pad(r.minute)}`;
  return (
    <View testID={`reminder-${r.id}`} style={[s.card, { backgroundColor: c.card, borderColor: done ? c.sky : c.border, opacity: r.enabled ? 1 : 0.78 }]}>
      <View style={s.row}>
        <View style={[s.icon, { backgroundColor: r.enabled ? c.primary : c.muted }]}>
          <MaterialCommunityIcons name={kindIcon[r.kind]} size={30} color={r.enabled ? c.primaryForeground : c.mutedForeground} />
        </View>
        <View style={{ flex: 1, flexShrink: 1 }}>
          <Text accessibilityLabel={once ? `${f('onceOn')} ${r.date ?? ''}, ${timeStr}` : `${f('dailyAt')} ${timeStr}`} style={[s.time, { color: c.deep, fontSize: fs(30) }]}>{timeStr}</Text>
          <View testID={`reminder-repeat-${r.id}`} style={[s.pill, { backgroundColor: c.secondary, borderColor: c.border }]}>
            <MaterialCommunityIcons name={once ? 'calendar-check-outline' : 'repeat'} size={18} color={c.primary} />
            <Text style={[s.meta, { color: c.deep, fontSize: fs(15), marginTop: 0, flexShrink: 1 }]}>{repText}</Text>
          </View>
          <Text style={[s.h, { color: c.deep, fontSize: fs(19) }]}>{f(`kind_${r.kind}` as FKey)}</Text>
          {!!detail && <Text style={[s.p, { color: c.foreground, fontSize: fs(17), flex: 0 }]}>{detail}</Text>}
          <Text style={[s.meta, { color: r.enabled ? c.primary : c.mutedForeground, fontSize: fs(15) }]}>
            {r.enabled ? repText : f('paused')}
            {Platform.OS !== 'web' && R.optIn && !expired && !done ? ` · ${r.notifStatus === 'scheduled' ? f('notifScheduled') : r.notifStatus === 'failed' ? f('notifFailed') : f('notifNotSet')}` : ''}
          </Text>
        </View>
      </View>
      {res && (
        <BigButton testID={`reminder-open-${r.id}`} variant="secondary" icon="open-in-new"
          label={f('openSavedService')} sub={res.name[lang]}
          onPress={() => router.push({ pathname: '/resource/[id]', params: { id: res.id } })} />
      )}
      {done && (
        <View style={[s.doneBar, { backgroundColor: c.secondary }]}>
          <MaterialCommunityIcons name="check-circle" size={22} color={c.primary} />
          <Text style={[s.p, { color: c.deep, fontSize: fs(16), fontFamily: 'Inter_600SemiBold' }]}>{once ? f('onceDone') : f('doneToday')}</Text>
        </View>
      )}
      {expired && (
        <View testID={`reminder-expired-${r.id}`} accessibilityRole="alert" style={[s.doneBar, { backgroundColor: c.background, borderWidth: 2, borderColor: c.destructive }]}>
          <MaterialCommunityIcons name="clock-alert-outline" size={22} color={c.destructive} />
          <Text style={[s.p, { color: c.destructive, fontSize: fs(16), fontFamily: 'Inter_600SemiBold' }]}>{f('oncePassed')}</Text>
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

function Act({ icon, label, onPress, testID, primary, danger }: { icon: IconName; label: string; onPress: () => void; testID: string; primary?: boolean; danger?: boolean }) {
  const c = useColors();
  const { fs } = useApp();
  const fg = primary ? c.primaryForeground : danger ? c.destructive : c.primary;
  return (
    <Pressable testID={testID} accessibilityRole="button" accessibilityLabel={label} onPress={() => { tap(); onPress(); }}
      style={({ pressed }) => [s.act, { backgroundColor: primary ? c.primary : c.card, borderColor: danger ? c.destructive : c.primary, transform: [{ scale: pressed ? 0.97 : 1 }] }]}>
      <MaterialCommunityIcons name={icon} size={22} color={fg} />
      <Text style={[s.actText, { color: fg, fontSize: fs(16) }]}>{label}</Text>
    </Pressable>
  );
}

function ReminderForm({ initial, onSave, onCancel, onDelete }: { initial?: Reminder; onSave: (d: Draft) => void; onCancel: () => void; onDelete?: () => void }) {
  const c = useColors();
  const { fs, lang, saved } = useApp();
  const f = (k: FKey) => ft(k, lang);
  const [kind, setKind] = useState<ReminderKind>(initial?.kind ?? 'meal');
  const [hour, setHour] = useState(String(initial?.hour ?? 8));
  const [minute, setMinute] = useState(pad(initial?.minute ?? 0));
  const [note, setNote] = useState(initial?.note ?? '');
  const [resourceId, setResourceId] = useState<string | undefined>(initial?.resourceId);
  const [repeat, setRepeat] = useState<'once' | 'daily'>(initial?.repeat ?? 'daily');
  const [date, setDate] = useState(initial?.date ?? todayKey());
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const savedRes = resources.filter((r) => saved.includes(r.id));

  const h = /^\d{1,2}$/.test(hour.trim()) ? Number(hour) : NaN;
  const m = /^\d{1,2}$/.test(minute.trim()) ? Number(minute) : NaN;
  const shift = (delta: number) => {
    const base = validTime(h, m) ? h * 60 + m : 8 * 60;
    const t = (base + delta + 1440) % 1440;
    setHour(String(Math.floor(t / 60)));
    setMinute(pad(t % 60));
  };
  const submit = async () => {
    if (!validTime(h, m)) return setErr(f('timeInvalid'));
    if (repeat === 'once') {
      const when = /^\d{4}-\d{2}-\d{2}$/.test(date.trim()) ? oneTimeDate({ date: date.trim(), hour: h, minute: m }) : null;
      if (!when) return setErr(f('dateInvalid'));
      if (when.getTime() <= Date.now()) return setErr(f('datePast'));
    }
    if (kind === 'medicine' && !note.trim()) return setErr(f('medRequired'));
    if (kind === 'resource' && (!resourceId || !saved.includes(resourceId))) return setErr(f('resourceRequired'));
    setErr(null);
    setBusy(true);
    try {
      await onSave({ kind, hour: h, minute: m, note: kind === 'medicine' ? note.trim().slice(0, 160) : undefined, resourceId: kind === 'resource' ? resourceId : undefined, repeat, date: repeat === 'once' ? date.trim() : undefined });
    } finally {
      setBusy(false);
    }
  };
  const inputStyle = [s.input, { borderColor: c.primary, color: c.deep, backgroundColor: c.background, fontSize: fs(24) }];

  return (
    <Card style={{ gap: 14, borderColor: c.primary, borderWidth: 2 }}>
      <SectionTitle icon={initial ? 'pencil' : 'bell-plus'}>{initial ? f('editReminder') : f('addReminder')}</SectionTitle>
      <Text style={[s.label, { color: c.deep, fontSize: fs(18) }]}>{f('whatFor')}</Text>
      <View style={{ gap: 8 }} accessibilityRole="radiogroup">
        {reminderKinds.map((k) => {
          const sel = kind === k;
          return (
            <Pressable key={k} testID={`kind-${k}`} accessibilityRole="radio" accessibilityState={{ selected: sel, checked: sel }} accessibilityLabel={f(`kind_${k}` as FKey)}
              onPress={() => { tap(); setKind(k); }}
              style={[s.opt, { backgroundColor: sel ? c.primary : c.card, borderColor: sel ? c.primary : c.border }]}>
              <MaterialCommunityIcons name={kindIcon[k]} size={24} color={sel ? c.primaryForeground : c.primary} />
              <Text style={[s.optText, { color: sel ? c.primaryForeground : c.deep, fontSize: fs(18) }]}>{f(`kind_${k}` as FKey)}</Text>
            </Pressable>
          );
        })}
      </View>
      {(kind === 'bp' || kind === 'sugar') && (
        <BigButton testID={`kind-guide-${kind}`} variant="outline" icon="book-open-variant"
          label={hg(kind === 'bp' ? 'linkBp' : 'linkSugar', lang)} sub={hg('linkSub', lang)}
          onPress={() => router.push({ pathname: '/health-guide', params: { topic: kind === 'bp' ? 'pressure' : 'sugar' } })} />
      )}

      {kind === 'medicine' && (
        <View style={{ gap: 6 }}>
          <Text style={[s.label, { color: c.deep, fontSize: fs(18) }]}>{f('medName')}</Text>
          <TextInput testID="reminder-med-input" value={note} onChangeText={setNote} maxLength={160} multiline accessibilityLabel={f('medName')}
            style={[s.input, { borderColor: c.primary, color: c.deep, backgroundColor: c.background, fontSize: fs(18), minHeight: 64, textAlign: 'left' }]} />
          <Text style={[s.p, { color: c.mutedForeground, fontSize: fs(15), flex: 0 }]}>{f('medHint')}</Text>
        </View>
      )}

      {kind === 'resource' && (
        <View style={{ gap: 8 }}>
          <Text style={[s.label, { color: c.deep, fontSize: fs(18) }]}>{f('chooseResource')}</Text>
          {savedRes.length === 0 ? (
            <View style={[s.empty, { borderColor: c.border, padding: 16 }]}>
              <MaterialCommunityIcons name="bookmark-off-outline" size={36} color={c.primary} />
              <Text style={[s.h, { color: c.deep, fontSize: fs(18) }]}>{f('noSavedTitle')}</Text>
              <Text style={[s.p, { color: c.mutedForeground, fontSize: fs(16), textAlign: 'center', flex: 0 }]}>{f('noSavedBody')}</Text>
              <BigButton testID="reminder-go-home" variant="secondary" icon="home" label={f('goHome')} onPress={() => router.navigate('/')} style={{ alignSelf: 'stretch' }} />
            </View>
          ) : savedRes.map((r) => {
            const sel = resourceId === r.id;
            return (
              <Pressable key={r.id} testID={`reminder-res-${r.id}`} accessibilityRole="radio" accessibilityState={{ selected: sel, checked: sel }} accessibilityLabel={r.name[lang]}
                onPress={() => { tap(); setResourceId(r.id); }}
                style={[s.opt, { backgroundColor: sel ? c.primary : c.card, borderColor: sel ? c.primary : c.border }]}>
                <MaterialCommunityIcons name={sel ? 'radiobox-marked' : 'radiobox-blank'} size={24} color={sel ? c.primaryForeground : c.primary} />
                <Text style={[s.optText, { color: sel ? c.primaryForeground : c.deep, fontSize: fs(17) }]}>{r.name[lang]}</Text>
              </Pressable>
            );
          })}
        </View>
      )}

      <Text style={[s.label, { color: c.deep, fontSize: fs(18) }]}>{f('repeatLabel')}</Text>
      <View style={{ gap: 8 }} accessibilityRole="radiogroup">
        {(['once', 'daily'] as const).map((k) => {
          const sel = repeat === k;
          const label = k === 'once' ? f('repeatOnce') : f('repeatDaily');
          return (
            <Pressable key={k} testID={`repeat-${k}`} accessibilityRole="radio" accessibilityState={{ selected: sel, checked: sel }} accessibilityLabel={label}
              onPress={() => { tap(); setRepeat(k); setErr(null); }}
              style={[s.opt, { backgroundColor: sel ? c.primary : c.card, borderColor: sel ? c.primary : c.border }]}>
              <MaterialCommunityIcons name={sel ? 'radiobox-marked' : 'radiobox-blank'} size={24} color={sel ? c.primaryForeground : c.primary} />
              <Text style={[s.optText, { color: sel ? c.primaryForeground : c.deep, fontSize: fs(18) }]}>{label}</Text>
            </Pressable>
          );
        })}
      </View>

      {repeat === 'once' && (
        <View style={{ gap: 8 }}>
          <Text style={[s.label, { color: c.deep, fontSize: fs(18) }]}>{f('onceDate')}</Text>
          <View style={s.actions}>
            <Act testID="reminder-date-today" icon="calendar-today" label={f('today')} primary={date === todayKey()} onPress={() => { setDate(todayKey()); setErr(null); }} />
            <Act testID="reminder-date-tomorrow" icon="calendar-arrow-right" label={f('tomorrow')} primary={date === tomorrowKey()} onPress={() => { setDate(tomorrowKey()); setErr(null); }} />
          </View>
          <TextInput testID="reminder-date" value={date} onChangeText={(v) => setDate(v.replace(/[^\d-]/g, '').slice(0, 10))} maxLength={10} placeholder="YYYY-MM-DD"
            keyboardType={Platform.OS === 'ios' ? 'numbers-and-punctuation' : 'default'} autoCorrect={false} autoCapitalize="none"
            accessibilityLabel={`${f('onceDate')}. ${f('dateHint')}`} accessibilityHint={f('dateHint')} style={inputStyle} />
          <Text style={[s.p, { color: c.mutedForeground, fontSize: fs(15), flex: 0 }]}>{f('dateHint')}</Text>
        </View>
      )}

      <Text style={[s.label, { color: c.deep, fontSize: fs(18) }]}>{f('time')}</Text>
      <View style={s.timeRow}>
        <View style={{ flexGrow: 1, flexBasis: 110, gap: 4 }}>
          <Text style={[s.meta, { color: c.mutedForeground, fontSize: fs(15) }]}>{f('hour')}</Text>
          <TextInput testID="reminder-hour" value={hour} onChangeText={(v) => setHour(v.replace(/\D/g, '').slice(0, 2))} keyboardType="number-pad" maxLength={2} accessibilityLabel={f('hour')} style={inputStyle} />
        </View>
        <View style={{ flexGrow: 1, flexBasis: 110, gap: 4 }}>
          <Text style={[s.meta, { color: c.mutedForeground, fontSize: fs(15) }]}>{f('minute')}</Text>
          <TextInput testID="reminder-minute" value={minute} onChangeText={(v) => setMinute(v.replace(/\D/g, '').slice(0, 2))} keyboardType="number-pad" maxLength={2} accessibilityLabel={f('minute')} style={inputStyle} />
        </View>
      </View>
      <View style={s.actions}>
        <Act testID="reminder-earlier" icon="minus" label={`${f('earlier')} 15`} onPress={() => shift(-15)} />
        <Act testID="reminder-later" icon="plus" label={`${f('later')} 15`} onPress={() => shift(15)} />
      </View>

      {err && <Text testID="reminder-form-error" accessibilityRole="alert" style={[s.p, { color: c.destructive, fontSize: fs(17), fontFamily: 'Inter_600SemiBold', flex: 0 }]}>{err}</Text>}

      <BigButton testID="reminder-save" icon="content-save" label={busy ? f('loading') : f('saveReminder')} onPress={busy ? () => {} : submit} />
      <BigButton testID="reminder-cancel" variant="outline" icon="close" label={f('cancelEdit')} onPress={onCancel} />
      {onDelete && <BigButton testID="reminder-form-delete" variant="danger" icon="trash-can-outline" label={f('delete')} onPress={onDelete} />}
    </Card>
  );
}

const s = StyleSheet.create({
  notice: { flexDirection: 'row', gap: 12, padding: 16, borderRadius: 20, borderWidth: 1.5, alignItems: 'flex-start' },
  p: { fontFamily: 'Inter_400Regular', flex: 1, flexShrink: 1 },
  h: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  label: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', borderWidth: 1.5, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 6, marginVertical: 4, maxWidth: '100%' },
  meta: { fontFamily: 'Inter_600SemiBold', marginTop: 2 },
  time: { fontFamily: 'Inter_700Bold', fontWeight: '700', fontVariant: ['tabular-nums'] },
  skel: { height: 120, borderRadius: 22 },
  empty: { alignItems: 'center', gap: 8, padding: 26, borderRadius: 22, borderWidth: 2, borderStyle: 'dashed' },
  card: { borderWidth: 2, borderRadius: 24, padding: 16, gap: 14 },
  row: { flexDirection: 'row', gap: 14, alignItems: 'flex-start' },
  icon: { width: 58, height: 58, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  doneBar: { flexDirection: 'row', gap: 8, alignItems: 'center', padding: 12, borderRadius: 14 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  act: { flexGrow: 1, flexBasis: 130, minHeight: 54, borderWidth: 2, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  actText: { fontFamily: 'Inter_700Bold', fontWeight: '700', flexShrink: 1 },
  opt: { minHeight: 58, borderWidth: 2, borderRadius: 16, paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 12 },
  optText: { fontFamily: 'Inter_700Bold', fontWeight: '700', flex: 1, flexShrink: 1 },
  timeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  input: { borderWidth: 2, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10, fontFamily: 'Inter_700Bold', textAlign: 'center', minHeight: 58 },
});
