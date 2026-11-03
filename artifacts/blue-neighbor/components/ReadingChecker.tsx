import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/context/AppContext';
import { BigButton, Card, IconName, SectionTitle, tap } from '@/components/ui';
import { checkBloodPressure, checkBloodSugar, ReadingCheck, ReadingTopic } from '@/lib/readingCheck';
import { rc, rcBand, rcDetail, rcError, rcList } from '@/lib/readingCheckerCopy';
import { hg } from '@/lib/healthGuideCopy';

type Unit = 'mg/dL' | 'mmol/L';
type Timing = 'before' | 'after';

export default function ReadingChecker({ topic, onSos }: { topic: ReadingTopic; onSos: () => void }) {
  const c = useColors();
  const { fs, lang } = useApp();
  const [sys, setSys] = useState('');
  const [dia, setDia] = useState('');
  const [val, setVal] = useState('');
  const [unit, setUnit] = useState<Unit | null>(null);
  const [timing, setTiming] = useState<Timing | null>(null);
  const [sx, setSx] = useState(false);
  const [res, setRes] = useState<ReadingCheck | null>(null);
  const [summary, setSummary] = useState('');

  const edit = <T,>(set: (v: T) => void) => (v: T) => { set(v); setRes(null); };
  const body = { color: c.foreground, fontSize: fs(18), lineHeight: fs(27) };

  const submit = () => {
    const r = topic === 'pressure'
      ? checkBloodPressure({ systolic: sys, diastolic: dia, warningSymptoms: sx })
      : checkBloodSugar({ value: val, unit, timing, warningSymptoms: sx });
    const parts = topic === 'pressure'
      ? [`${sys.trim() || '—'}/${dia.trim() || '—'} mm Hg`]
      : [`${val.trim() || '—'} ${unit ?? ''}`.trim(), timing ? rc(timing, lang) : ''];
    if (sx) parts.push(rc('sxYes', lang));
    setSummary(parts.filter(Boolean).join(' · '));
    setRes(r);
  };
  const clear = () => { setSys(''); setDia(''); setVal(''); setUnit(null); setTiming(null); setSx(false); setRes(null); };

  const urgent = !!res && res.ok && (res.band === 'emergency' || res.band === 'urgent-low' || res.band === 'very-high');
  const lastAnnounced = useRef<ReadingCheck | null>(null);
  useEffect(() => {
    if (!res || lastAnnounced.current === res) return;
    lastAnnounced.current = res;
    const msg = res.ok ? `${rcBand(res.band, lang)}. ${rcDetail(res.detail, lang)}` : rcError(res.error, lang);
    AccessibilityInfo.announceForAccessibility(msg);
  }, [res, lang]);

  const Field = ({ id, label, hint, value, onChange, decimal }: { id: string; label: string; hint: string; value: string; onChange: (v: string) => void; decimal?: boolean }) => (
    <View style={{ gap: 6, flexGrow: 1, flexBasis: 200 }}>
      <Text nativeID={`${id}-l`} style={[s.h, { color: c.deep, fontSize: fs(18), lineHeight: fs(25) }]}>{label}</Text>
      <TextInput testID={id} value={value} onChangeText={onChange} keyboardType={decimal ? 'decimal-pad' : 'number-pad'} inputMode={decimal ? 'decimal' : 'numeric'}
        accessibilityLabel={label} accessibilityHint={hint} accessibilityLabelledBy={`${id}-l`} maxLength={6} returnKeyType="done"
        style={[s.input, { color: c.foreground, borderColor: c.primary, backgroundColor: c.card, fontSize: fs(26) }]} />
      <Text style={[s.p, { color: c.mutedForeground, fontSize: fs(15), lineHeight: fs(21) }]}>{hint}</Text>
    </View>
  );
  const Choice = ({ id, label, sel, onPress, icon }: { id: string; label: string; sel: boolean; onPress: () => void; icon: IconName }) => (
    <Pressable testID={id} accessibilityRole="radio" accessibilityState={{ checked: sel, selected: sel }} onPress={() => { tap(); onPress(); }}
      style={({ pressed }) => [s.choice, { flexGrow: 1, flexBasis: 150, backgroundColor: sel ? c.primary : c.card, borderColor: c.primary, transform: [{ scale: pressed ? 0.98 : 1 }] }]}>
      <MaterialCommunityIcons name={sel ? 'radiobox-marked' : 'radiobox-blank'} size={24} color={sel ? c.primaryForeground : c.primary} />
      <MaterialCommunityIcons name={icon} size={22} color={sel ? c.primaryForeground : c.primary} />
      <Text style={[s.h, { color: sel ? c.primaryForeground : c.deep, fontSize: fs(18), lineHeight: fs(24), flexShrink: 1 }]}>{label}</Text>
    </Pressable>
  );
  const Group = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <View style={{ gap: 8 }}>
      <Text style={[s.h, { color: c.deep, fontSize: fs(18), lineHeight: fs(25) }]}>{label}</Text>
      <View accessibilityRole="radiogroup" accessibilityLabel={label} style={s.wrap}>{children}</View>
    </View>
  );

  const tone = !res || !res.ok ? null
    : res.band === 'in-range' ? { fg: c.provider, bg: c.providerIconBg, icon: 'check-decagram' as IconName }
    : urgent ? { fg: c.destructive, bg: c.destructiveSurface, icon: 'alert-octagon' as IconName }
    : { fg: c.pantry, bg: c.pantryIconBg, icon: 'alert-circle-outline' as IconName };

  return (
    <Card style={{ gap: 16, borderColor: c.primary, borderWidth: 2 }}>
      <SectionTitle icon="calculator-variant-outline">{rc('title', lang)}</SectionTitle>
      <Text style={[s.p, body, { marginTop: -8 }]}>{rc('intro', lang)}</Text>

      {topic === 'pressure' ? (
        <>
          <View style={s.wrap}>
            {Field({ id: 'rc-systolic', label: rc('sys', lang), hint: rc('wholeNum', lang), value: sys, onChange: edit(setSys) })}
            {Field({ id: 'rc-diastolic', label: rc('dia', lang), hint: rc('wholeNum', lang), value: dia, onChange: edit(setDia) })}
          </View>
          <Text style={[s.p, { color: c.mutedForeground, fontSize: fs(16), lineHeight: fs(23) }]}>{rc('bpRef', lang)}</Text>
        </>
      ) : (
        <>
          <View style={[s.note, { backgroundColor: c.secondary }]}>
            <MaterialCommunityIcons name="information-outline" size={24} color={c.primary} />
            <Text style={[s.p, { flex: 1, color: c.deep, fontSize: fs(16), lineHeight: fs(24), fontFamily: 'Inter_600SemiBold' }]}>{rc('sugarRef', lang)}</Text>
          </View>
          <View style={s.wrap}>
            {Field({ id: 'rc-glucose', label: rc('glucose', lang), hint: rc('glucoseHint', lang), value: val, onChange: edit(setVal), decimal: true })}
          </View>
          {Group({ label: rc('unit', lang), children: (<>
            {Choice({ id: 'rc-unit-mg', label: 'mg/dL', sel: unit === 'mg/dL', onPress: () => edit(setUnit)('mg/dL'), icon: 'water-outline' })}
            {Choice({ id: 'rc-unit-mmol', label: 'mmol/L', sel: unit === 'mmol/L', onPress: () => edit(setUnit)('mmol/L'), icon: 'water-outline' })}
          </>) })}
          <View style={[s.note, { backgroundColor: c.muted }]}>
            <MaterialCommunityIcons name="gauge" size={24} color={c.primary} />
            <Text style={[s.p, { flex: 1, color: c.deep, fontSize: fs(16), lineHeight: fs(24) }]}>{rc('meterHiLo', lang)}</Text>
          </View>
          {Group({ label: rc('timing', lang), children: (<>
            {Choice({ id: 'rc-before', label: rc('before', lang), sel: timing === 'before', onPress: () => edit(setTiming)('before'), icon: 'silverware-fork-knife' })}
            {Choice({ id: 'rc-after', label: rc('after', lang), sel: timing === 'after', onPress: () => edit(setTiming)('after'), icon: 'timer-outline' })}
          </>) })}
        </>
      )}

      <View style={[s.sx, { borderColor: c.destructive, backgroundColor: c.destructiveSurface }]}>
        <View style={s.row}>
          <MaterialCommunityIcons name="alert-octagon" size={26} color={c.destructive} />
          <Text accessibilityRole="header" style={[s.h, { flex: 1, color: c.destructive, fontSize: fs(19), lineHeight: fs(26) }]}>{rc('sxTitle', lang)}</Text>
        </View>
        {rcList('sxList', lang).map((x) => (
          <View key={x} style={s.row}>
            <MaterialCommunityIcons name="alert-circle-outline" size={22} color={c.destructive} style={{ marginTop: 2 }} />
            <Text style={[s.p, body, { flex: 1 }]}>{x}</Text>
          </View>
        ))}
        <Text style={[s.h, { color: c.deep, fontSize: fs(17), lineHeight: fs(25) }]}>{rc('sxDont', lang)}</Text>
        <Pressable testID="rc-symptoms" accessibilityRole="checkbox" accessibilityState={{ checked: sx }} accessibilityLabel={rc('sxCheck', lang)}
          onPress={() => { tap(); edit(setSx)(!sx); }}
          style={({ pressed }) => [s.choice, { backgroundColor: sx ? c.destructive : c.card, borderColor: c.destructive, transform: [{ scale: pressed ? 0.98 : 1 }] }]}>
          <MaterialCommunityIcons name={sx ? 'checkbox-marked' : 'checkbox-blank-outline'} size={28} color={sx ? c.destructiveForeground : c.destructive} />
          <Text style={[s.h, { flex: 1, color: sx ? c.destructiveForeground : c.destructive, fontSize: fs(18), lineHeight: fs(25) }]}>{rc('sxCheck', lang)}</Text>
        </Pressable>
      </View>

      <View style={s.wrap}>
        <BigButton testID="rc-submit" icon="check-circle-outline" label={rc('submit', lang)} onPress={submit} style={{ flexGrow: 2, flexBasis: 220 }} />
        <BigButton testID="rc-clear" variant="outline" icon="eraser" label={rc('clear', lang)} onPress={clear} style={{ flexGrow: 1, flexBasis: 150 }} />
      </View>

      {res && !res.ok ? (
        <View testID="rc-error" accessibilityLiveRegion="polite" role="alert" style={[s.note, { backgroundColor: c.destructiveSurface, borderColor: c.destructive, borderWidth: 2 }]}>
          <MaterialCommunityIcons name="alert-circle" size={24} color={c.destructive} />
          <Text style={[s.h, { flex: 1, color: c.destructive, fontSize: fs(18), lineHeight: fs(26) }]}>{rcError(res.error, lang)}</Text>
        </View>
      ) : null}

      {res && res.ok && tone ? (
        <View testID="rc-result" accessibilityLiveRegion={urgent ? 'assertive' : 'polite'} role={urgent ? 'alert' : 'status'}
          style={[s.result, { borderColor: tone.fg, backgroundColor: tone.bg }]}>
          <View style={s.row}>
            <MaterialCommunityIcons name={tone.icon} size={34} color={tone.fg} />
            <Text testID="rc-result-band" accessibilityRole="header" style={[s.h, { flex: 1, color: tone.fg, fontSize: fs(24), lineHeight: fs(31) }]}>{res.detail === 'glucose-below-reference' ? rc('belowRefTitle', lang) : rcBand(res.band, lang)}</Text>
          </View>
          <Text style={[s.p, { color: c.mutedForeground, fontSize: fs(16), lineHeight: fs(23) }]}>
            {rc('youEntered', lang)}: <Text style={[s.num, { color: c.deep }]}>{summary}</Text>
          </Text>
          {res.showPraise ? (
            <Text style={[s.h, { color: c.provider, fontSize: fs(19), lineHeight: fs(27) }]}>{rc('praise', lang)}</Text>
          ) : !urgent && res.band !== 'emergency' ? (
            <Text style={[s.p, { color: c.deep, fontSize: fs(17), lineHeight: fs(25), fontFamily: 'Inter_600SemiBold' }]}>{rc('thanks', lang)}</Text>
          ) : null}
          <Text style={[s.p, body, urgent && { fontFamily: 'Inter_700Bold' }]}>{rcDetail(res.detail, lang)}</Text>
          {res.lowComponent && res.detail !== 'bp-low' ? (
            <Text style={[s.p, body, { fontFamily: 'Inter_600SemiBold', color: c.deep }]}>{rc('lowComp', lang)}</Text>
          ) : null}
          {urgent || res.detail === 'bp-low' || res.detail === 'glucose-low' ? (
            <BigButton testID="rc-sos" variant="danger" icon="phone-alert" label={hg('call911', lang)} sub={hg('call911Sub', lang)} onPress={onSos} />
          ) : null}
          <Text style={[s.p, { color: c.mutedForeground, fontSize: fs(15), lineHeight: fs(22) }]}>{rc('notDx', lang)}</Text>
        </View>
      ) : null}
    </Card>
  );
}

const s = StyleSheet.create({
  p: { fontFamily: 'Inter_400Regular' },
  h: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  num: { fontFamily: 'Inter_700Bold', fontWeight: '700', fontVariant: ['tabular-nums'] },
  row: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  input: { minHeight: 64, borderWidth: 2, borderRadius: 16, paddingHorizontal: 16, paddingVertical: 10, fontFamily: 'Inter_700Bold', fontVariant: ['tabular-nums'] },
  choice: { minHeight: 60, borderWidth: 2, borderRadius: 18, paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 8 },
  note: { flexDirection: 'row', gap: 10, padding: 14, borderRadius: 16, alignItems: 'flex-start' },
  sx: { borderWidth: 2.5, borderRadius: 20, padding: 14, gap: 8 },
  result: { borderWidth: 3, borderRadius: 22, padding: 16, gap: 10 },
});
