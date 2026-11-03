import React, { useRef, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/context/AppContext';
import { BigButton, Card, EmergencyModal, SectionTitle, tap, useOpenLink } from '@/components/ui';
import MeasurementDiagram from '@/components/MeasurementDiagram';
import { M_STEPS, MG_SOURCES, MGKey, MTopic, mg, pick, stepOf } from '@/lib/measurementGuideCopy';

export default function MeasurementGuide() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { fs, lang } = useApp();
  const g = (k: MGKey) => mg(k, lang);
  const open = useOpenLink();
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const params = useLocalSearchParams<{ topic?: string; step?: string }>();
  const topic: MTopic = params.topic === 'sugar' ? 'sugar' : 'pressure';
  const steps = M_STEPS[topic];
  const parsed = parseInt(String(params.step ?? '1'), 10);
  const idx = Math.min(Math.max(Number.isFinite(parsed) ? parsed : 1, 1), steps.length) - 1;
  const step = steps[idx];
  const last = idx === steps.length - 1;
  const [sosOpen, setSosOpen] = useState(false);
  const bottom = Platform.OS === 'web' ? 34 : insets.bottom;
  const body = { color: c.foreground, fontSize: fs(18), lineHeight: fs(28) };

  const go = (t: MTopic, i: number) => {
    router.setParams({ topic: t, step: String(i + 1) });
    scroll.current?.scrollTo({ y: 0, animated: false });
  };

  return (
    <>
      <View style={{ flex: 1, backgroundColor: c.background }}>
        <ScrollView ref={scroll} style={{ flex: 1 }} contentContainerStyle={{ padding: 18, gap: 16, paddingBottom: 28 }}>
          <View accessibilityRole="summary" style={[s.notice, { backgroundColor: c.secondary, borderColor: c.primary }]}>
            <View style={s.li}>
              <MaterialCommunityIcons name="school-outline" size={26} color={c.primary} />
              <Text style={[s.h, { color: c.deep, fontSize: fs(18), lineHeight: fs(25), flex: 1 }]}>{g('bannerTitle')}</Text>
            </View>
            <Text style={[s.p, { color: c.deep, fontSize: fs(17), lineHeight: fs(26) }]}>{g('banner')}</Text>
            <View style={[s.li, { backgroundColor: c.destructiveSurface, padding: 12, borderRadius: 14 }]}>
              <MaterialCommunityIcons name="alert-octagon" size={24} color={c.destructive} />
              <Text style={[s.h, { color: c.destructive, fontSize: fs(16), lineHeight: fs(24), flex: 1 }]}>{g('bannerUrgent')}</Text>
            </View>
            <BigButton testID="mg-sos" variant="danger" icon="phone-alert" label={g('call911')} sub={g('call911Sub')} onPress={() => setSosOpen(true)} />
          </View>

          <View accessibilityRole="radiogroup" accessibilityLabel={g('pickLabel')} style={s.tabs}>
            {(['pressure', 'sugar'] as const).map((k) => {
              const sel = topic === k;
              return (
                <Pressable key={k} testID={`mg-topic-${k}`} accessibilityRole="radio" accessibilityState={{ selected: sel, checked: sel }}
                  onPress={() => { tap(); go(k, 0); }}
                  style={({ pressed }) => [s.tab, { backgroundColor: sel ? c.primary : c.card, borderColor: c.primary, transform: [{ scale: pressed ? 0.98 : 1 }] }]}>
                  <MaterialCommunityIcons name={k === 'pressure' ? 'heart-pulse' : 'water-outline'} size={24} color={sel ? c.primaryForeground : c.primary} />
                  <Text style={[s.h, { color: sel ? c.primaryForeground : c.deep, fontSize: fs(18), flexShrink: 1 }]}>{g(k === 'pressure' ? 'pickBp' : 'pickSugar')}</Text>
                </Pressable>
              );
            })}
          </View>

          <View style={{ gap: 8 }}>
            <Text testID="mg-progress" accessibilityLiveRegion="polite" style={[s.h, { color: c.primary, fontSize: fs(17) }]}>{stepOf(idx + 1, steps.length, lang)}</Text>
            <View style={s.dots}>
              {steps.map((st, i) => {
                const on = i === idx, done = i < idx;
                return (
                  <Pressable key={st.id} testID={`mg-dot-${i + 1}`} accessibilityRole="button" accessibilityLabel={stepOf(i + 1, steps.length, lang)}
                    accessibilityState={{ selected: on }} onPress={() => { tap(); go(topic, i); }} hitSlop={4}
                    style={[s.dot, { backgroundColor: on ? c.primary : done ? c.accent : c.card, borderColor: c.primary }]}>
                    {done ? <MaterialCommunityIcons name="check" size={20} color={c.deep} />
                      : <Text style={[s.h, { color: on ? c.primaryForeground : c.deep, fontSize: fs(16) }]}>{i + 1}</Text>}
                  </Pressable>
                );
              })}
            </View>
          </View>

          <Card style={{ gap: 14 }}>
            <View testID={`mg-step-${step.id}`} style={s.li}>
              <View style={[s.badge, { backgroundColor: c.primary }]}><Text style={[s.h, { color: c.primaryForeground, fontSize: fs(18) }]}>{idx + 1}</Text></View>
              <Text accessibilityRole="header" style={[s.h, { color: c.deep, fontSize: fs(22), lineHeight: fs(30), flex: 1 }]}>{pick(step.title, lang)}</Text>
            </View>
            <MeasurementDiagram testID={`mg-diagram-${step.id}`} kind={step.diagram} label={`${g('diagramLabel')}: ${pick(step.alt, lang)}`} />
            <Text style={[s.p, { color: c.mutedForeground, fontSize: fs(15), lineHeight: fs(22) }]}>{pick(step.alt, lang)}</Text>
            <View style={{ gap: 10 }}>
              {step.lines.map((l) => (
                <View key={l[2]} style={s.li}>
                  <MaterialCommunityIcons name="check-circle-outline" size={24} color={c.primary} style={{ marginTop: fs(2) }} />
                  <Text style={[s.p, body, { flex: 1 }]}>{pick(l, lang)}</Text>
                </View>
              ))}
            </View>
            {step.tip ? (
              <View style={[s.tip, { backgroundColor: step.urgent ? c.destructiveSurface : c.secondary, borderColor: step.urgent ? c.destructive : c.border }]}>
                <View style={s.li}>
                  <MaterialCommunityIcons name={step.urgent ? 'alert-octagon' : 'lightbulb-on-outline'} size={24} color={step.urgent ? c.destructive : c.primary} />
                  <Text style={[s.h, { color: step.urgent ? c.destructive : c.deep, fontSize: fs(16) }]}>{g(step.urgent ? 'important' : 'tip')}</Text>
                </View>
                <Text style={[s.p, body, { fontFamily: 'Inter_600SemiBold', color: c.deep }]}>{pick(step.tip, lang)}</Text>
                {step.urgent ? <BigButton testID="mg-step-sos" variant="danger" icon="phone-alert" label={g('call911')} sub={g('call911Sub')} onPress={() => setSosOpen(true)} /> : null}
              </View>
            ) : null}
          </Card>

          {last ? (
            <Card style={{ gap: 12 }}>
              <SectionTitle icon="flag-checkered">{g('doneTitle')}</SectionTitle>
              <Text style={[s.p, body]}>{g('doneBody')}</Text>
              <BigButton testID="mg-compare" icon="clipboard-edit-outline" label={g(topic === 'pressure' ? 'compareBp' : 'compareSugar')} sub={g('compareSub')}
                onPress={() => router.navigate({ pathname: '/health-guide', params: { topic } })} />
            </Card>
          ) : null}

          <Card style={{ gap: 12 }}>
            <SectionTitle icon="book-open-variant">{g('sourcesTitle')}</SectionTitle>
            {MG_SOURCES[topic].map((x) => (
              <BigButton key={x.k} testID={`mg-src-${x.k}`} variant="outline" icon="open-in-new" label={g(x.k)} sub={g('englishSite')} onPress={() => open(x.url)} />
            ))}
            <Text style={[s.p, { color: c.mutedForeground, fontSize: fs(15), lineHeight: fs(22) }]}>{g('sourcesNote')}</Text>
          </Card>
        </ScrollView>

        <View style={[s.footer, { backgroundColor: c.card, borderTopColor: c.border, paddingBottom: bottom + 10 }]}>
          <NavBtn testID="mg-prev" icon="chevron-left" label={g('prev')} disabled={idx === 0} onPress={() => go(topic, idx - 1)} />
          {last
            ? <NavBtn testID="mg-restart" icon="restart" label={g('restart')} primary onPress={() => go(topic, 0)} />
            : <NavBtn testID="mg-next" icon="chevron-right" label={g('next')} primary iconRight onPress={() => go(topic, idx + 1)} />}
        </View>
      </View>
      <EmergencyModal visible={sosOpen} onClose={() => setSosOpen(false)} />
    </>
  );
}

function NavBtn({ testID, icon, label, onPress, primary, disabled, iconRight }: {
  testID: string; icon: React.ComponentProps<typeof MaterialCommunityIcons>['name']; label: string; onPress: () => void; primary?: boolean; disabled?: boolean; iconRight?: boolean;
}) {
  const c = useColors();
  const { fs } = useApp();
  const fg = primary ? c.primaryForeground : c.primary;
  const ic = <MaterialCommunityIcons name={icon} size={28} color={fg} />;
  return (
    <Pressable testID={testID} accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled: !!disabled }} disabled={disabled}
      onPress={() => { tap(); onPress(); }}
      style={({ pressed }) => [s.nav, { backgroundColor: primary ? c.primary : c.card, borderColor: c.primary, opacity: disabled ? 0.4 : pressed ? 0.9 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }]}>
      {!iconRight && ic}
      <Text numberOfLines={2} style={[s.h, { color: fg, fontSize: fs(19), flexShrink: 1, textAlign: 'center' }]}>{label}</Text>
      {iconRight && ic}
    </Pressable>
  );
}

const s = StyleSheet.create({
  p: { fontFamily: 'Inter_400Regular' },
  h: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  li: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  notice: { gap: 12, padding: 16, borderRadius: 20, borderWidth: 2 },
  tabs: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  tab: { flexGrow: 1, flexBasis: 140, minHeight: 60, borderWidth: 2, borderRadius: 18, paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 8 },
  dots: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  dot: { width: 44, height: 44, borderRadius: 22, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  badge: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  tip: { padding: 14, borderRadius: 16, borderWidth: 1.5, gap: 8 },
  footer: { flexDirection: 'row', gap: 12, paddingHorizontal: 16, paddingTop: 10, borderTopWidth: 1.5 },
  nav: { flex: 1, minHeight: 60, borderRadius: 18, borderWidth: 2, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 8 },
});
