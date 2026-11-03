import React, { useCallback, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import ReadingChecker from '@/components/ReadingChecker';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/context/AppContext';
import { BigButton, Card, EmergencyModal, IconName, SectionTitle, tap, useOpenLink } from '@/components/ui';
import { mg } from '@/lib/measurementGuideCopy';
import { HG_SOURCES, HGKey, HV, hg, hgList } from '@/lib/healthGuideCopy';

type Topic = 'pressure' | 'sugar';

export default function HealthGuide() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { fs, lang } = useApp();
  const g = (k: HGKey) => hg(k, lang);
  const open = useOpenLink();
  const params = useLocalSearchParams<{ topic?: string }>();
  const topic: Topic = params.topic === 'sugar' ? 'sugar' : 'pressure';
  const [sosOpen, setSosOpen] = useState(false);
  const [rcReset, setRcReset] = useState(0);
  useFocusEffect(useCallback(() => () => setRcReset((n) => n + 1), []));
  const bottom = Platform.OS === 'web' ? 34 : insets.bottom;
  const body = { color: c.foreground, fontSize: fs(18), lineHeight: fs(28) };

  const P = ({ children, style }: { children: string; style?: object }) => <Text style={[s.p, body, style]}>{children}</Text>;
  const List = ({ k, icon = 'circle-small' as IconName, color = c.primary }: { k: HGKey; icon?: IconName; color?: string }) => (
    <View style={{ gap: 8, marginTop: 6 }}>
      {hgList(k, lang).map((x) => (
        <View key={x} style={s.li}>
          <MaterialCommunityIcons name={icon} size={24} color={color} style={{ marginTop: fs(2) }} />
          <Text style={[s.p, body, { flex: 1 }]}>{x}</Text>
        </View>
      ))}
    </View>
  );
  const Urgent = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <View style={[s.urgent, { borderColor: c.destructive, backgroundColor: c.destructiveSurface }]}>
      <View style={s.li}>
        <MaterialCommunityIcons name="alert-octagon" size={26} color={c.destructive} />
        <Text accessibilityRole="header" style={[s.h, { color: c.destructive, fontSize: fs(19), lineHeight: fs(26), flex: 1 }]}>{title}</Text>
      </View>
      {children}
    </View>
  );
  const sos = <BigButton testID="hg-sos" variant="danger" icon="phone-alert" label={g('call911')} sub={g('call911Sub')} onPress={() => setSosOpen(true)} />;

  const BpRow = ({ label, top, bot, conj, level }: { label: HGKey; top: string; bot: string; conj: 'and' | 'or'; level: number }) => (
    <View style={[s.range, { borderColor: c.border, backgroundColor: c.background }]} accessible
      accessibilityLabel={`${g(label)}. ${g('top')} ${top}, ${g(conj)} ${g('bottom')} ${bot} mm Hg`}>
      <View style={s.li}>
        <View style={[s.badge, { backgroundColor: level ? c.deep : c.primary }]}><Text style={[s.h, { color: c.primaryForeground, fontSize: fs(16) }]}>{level + 1}</Text></View>
        <Text style={[s.h, { color: c.deep, fontSize: fs(19), lineHeight: fs(26), flex: 1 }]}>{g(label)}</Text>
      </View>
      <Text style={[s.p, body]}>{g('top')}: <Text style={s.num}>{top}</Text></Text>
      <Text style={[s.h, { color: c.primary, fontSize: fs(15) }]}>{g(conj)}</Text>
      <Text style={[s.p, body]}>{g('bottom')}: <Text style={s.num}>{bot}</Text></Text>
    </View>
  );
  const ValRow = ({ label, value }: { label: string; value: string }) => (
    <View style={[s.range, { borderColor: c.border, backgroundColor: c.background }]} accessible accessibilityLabel={`${label}: ${value}`}>
      <Text style={[s.h, { color: c.deep, fontSize: fs(18), lineHeight: fs(25) }]}>{label}</Text>
      <Text style={[s.num, { color: c.foreground, fontSize: fs(20), lineHeight: fs(28) }]}>{value}</Text>
    </View>
  );
  const Src = ({ k, url }: { k: HGKey; url: string }) => (
    <BigButton testID={`hg-src-${k}`} variant="outline" icon="open-in-new" label={g(k)} sub={g('englishSite')} onPress={() => open(url)} />
  );
  const below = g('sgBelow');

  return (
    <>
      <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={{ padding: 18, gap: 18, paddingBottom: bottom + 28 }}>
        <View accessibilityRole="summary" style={[s.notice, { backgroundColor: c.secondary, borderColor: c.primary }]}>
          <MaterialCommunityIcons name="information-outline" size={26} color={c.primary} style={{ marginTop: 2 }} />
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={[s.h, { color: c.deep, fontSize: fs(18) }]}>{g('disclaimerTitle')}</Text>
            <Text style={[s.p, { color: c.deep, fontSize: fs(17), lineHeight: fs(26) }]}>{g('disclaimer')}</Text>
          </View>
        </View>

        <View accessibilityRole="radiogroup" accessibilityLabel={g('pickLabel')} style={s.tabs}>
          {(['pressure', 'sugar'] as const).map((k) => {
            const sel = topic === k;
            return (
              <Pressable key={k} testID={`hg-topic-${k}`} accessibilityRole="radio" accessibilityState={{ selected: sel, checked: sel }}
                onPress={() => { tap(); router.setParams({ topic: k }); }}
                style={({ pressed }) => [s.tab, { backgroundColor: sel ? c.primary : c.card, borderColor: c.primary, transform: [{ scale: pressed ? 0.98 : 1 }] }]}>
                <MaterialCommunityIcons name={sel ? 'radiobox-marked' : 'radiobox-blank'} size={24} color={sel ? c.primaryForeground : c.primary} />
                <MaterialCommunityIcons name={k === 'pressure' ? 'heart-pulse' : 'water-outline'} size={24} color={sel ? c.primaryForeground : c.primary} />
                <Text style={[s.h, { color: sel ? c.primaryForeground : c.deep, fontSize: fs(18), flexShrink: 1 }]}>{g(k === 'pressure' ? 'pickBp' : 'pickSugar')}</Text>
              </Pressable>
            );
          })}
        </View>

        <View style={[s.notice, { backgroundColor: c.card, borderColor: c.primary, flexDirection: 'column', alignItems: 'stretch' }]}>
          <SectionTitle icon="school-outline">{mg('entryTitle', lang)}</SectionTitle>
          <BigButton testID="hg-measure-guide" icon="gesture-tap" label={mg(topic === 'pressure' ? 'entryBp' : 'entrySugar', lang)}
            onPress={() => router.push({ pathname: '/measurement-guide', params: { topic, step: '1' } })} />
        </View>

        <ReadingChecker key={`${topic}-${rcReset}`} topic={topic} onSos={() => setSosOpen(true)} />

        {topic === 'pressure' ? (
          <>
            <Card>
              <SectionTitle icon="numeric">{g('bpIntroTitle')}</SectionTitle>
              <P>{g('bpIntro')}</P>
            </Card>
            <Card style={{ gap: 12 }}>
              <SectionTitle icon="format-list-numbered">{g('bpCatTitle')}</SectionTitle>
              <Text style={[s.h, { color: c.mutedForeground, fontSize: fs(15) }]}>mm Hg</Text>
              <BpRow level={0} label="bpNormal" top={`< ${HV.normTop}`} conj="and" bot={`< ${HV.normBot}`} />
              <BpRow level={1} label="bpElevated" top={HV.elevTop} conj="and" bot={`< ${HV.normBot}`} />
              <BpRow level={2} label="bpStage1" top={HV.s1Top} conj="or" bot={HV.s1Bot} />
              <BpRow level={3} label="bpStage2" top={`≥ ${HV.s2Top}`} conj="or" bot={`≥ ${HV.s2Bot}`} />
              <P>{g('bpHigherRule')}</P>
              <View style={[s.li, s.tip, { backgroundColor: c.secondary }]}>
                <MaterialCommunityIcons name="eye-off-outline" size={24} color={c.primary} />
                <Text style={[s.p, body, { flex: 1, fontFamily: 'Inter_600SemiBold', color: c.deep }]}>{g('bpNoSymptoms')}</Text>
              </View>
            </Card>
            <Urgent title={g('bpSevereTitle')}>
              <Text style={[s.h, { color: c.deep, fontSize: fs(18) }]}>{g('bpSevereNoSxTitle')}</Text>
              <P>{g('bpSevereNoSx')}</P>
              <Text style={[s.h, { color: c.destructive, fontSize: fs(18) }]}>{g('bpSevereSxTitle')}</Text>
              <P style={{ fontFamily: 'Inter_700Bold' }}>{g('bpSevereSx')}</P>
              <Text style={[s.h, { color: c.deep, fontSize: fs(17) }]}>{g('bpWarnTitle')}</Text>
              <List k="bpWarnList" icon="alert-circle-outline" color={c.destructive} />
              {sos}
            </Urgent>
            <View style={[s.notice, { backgroundColor: c.card, borderColor: c.destructive }]}>
              <MaterialCommunityIcons name="alert-circle" size={26} color={c.destructive} />
              <Text style={[s.p, body, { flex: 1, fontFamily: 'Inter_600SemiBold', color: c.deep }]}>{g('bpAlways')}</Text>
            </View>
            <Card>
              <SectionTitle icon="arrow-down-circle-outline">{g('bpLowTitle')}</SectionTitle>
              <P>{g('bpLowBody')}</P>
            </Card>
            <Card>
              <SectionTitle icon="seat-outline">{g('bpMeasureTitle')}</SectionTitle>
              <List k="bpMeasureList" icon="check-circle-outline" />
            </Card>
          </>
        ) : (
          <>
            <Card style={{ gap: 12 }}>
              <SectionTitle icon="target">{g('sgTitle')}</SectionTitle>
              <P>{g('sgNote')}</P>
              <ValRow label={g('sgBefore')} value={`${HV.preMg} mg/dL (${HV.preMm} mmol/L)`} />
              <ValRow label={g('sgAfter')} value={`${below} ${HV.postMg} mg/dL (${below} ${HV.postMm} mmol/L)`} />
            </Card>
            <Card style={{ gap: 12 }}>
              <SectionTitle icon="arrow-down-bold-circle-outline">{g('sgLowTitle')}</SectionTitle>
              <ValRow label={g('sgLowRow')} value={`${below} ${HV.lowMg} mg/dL (${below} ${HV.lowMm} mmol/L)`} />
              <ValRow label={g('sgSevereRow')} value={`${below} ${HV.sevMg} mg/dL (${below} ${HV.sevMm} mmol/L)`} />
              <Text style={[s.h, { color: c.deep, fontSize: fs(17) }]}>{g('sgLowSxTitle')}</Text>
              <List k="sgLowSx" />
              <P style={{ fontFamily: 'Inter_600SemiBold', color: c.deep }}>{g('sgLowSilent')}</P>
            </Card>
            <Card style={{ gap: 10 }}>
              <SectionTitle icon="cup-outline">{g('sg1515Title')}</SectionTitle>
              {hgList('sg1515Steps', lang).map((x, i) => (
                <View key={x} style={s.li}>
                  {i === 0 ? <MaterialCommunityIcons name="clipboard-text-outline" size={24} color={c.primary} /> :
                    <View style={[s.badge, { backgroundColor: c.primary }]}><Text style={[s.h, { color: c.primaryForeground, fontSize: fs(15) }]}>{i}</Text></View>}
                  <Text style={[s.p, body, { flex: 1 }, i === 0 && { fontFamily: 'Inter_600SemiBold', color: c.deep }]}>{x}</Text>
                </View>
              ))}
            </Card>
            <Urgent title={g('sgSevereRow')}>
              <P style={{ fontFamily: 'Inter_700Bold' }}>{g('sgNoMouth')}</P>
              <P>{g('sgSevere')}</P>
              {sos}
            </Urgent>
            <Card style={{ gap: 10 }}>
              <SectionTitle icon="arrow-up-bold-circle-outline">{g('sgHighTitle')}</SectionTitle>
              <List k="sgHighSx" />
              <P>{g('sgHighCare')}</P>
            </Card>
            <Urgent title={g('sgHighEmTitle')}>
              <List k="sgHighEmList" icon="alert-circle-outline" color={c.destructive} />
              <P style={{ fontFamily: 'Inter_600SemiBold' }}>{g('sgHighEmNote')}</P>
              {sos}
            </Urgent>
            <View style={[s.notice, { backgroundColor: c.secondary, borderColor: c.border }]}>
              <MaterialCommunityIcons name="pill" size={26} color={c.primary} />
              <Text style={[s.p, body, { flex: 1, fontFamily: 'Inter_600SemiBold', color: c.deep }]}>{g('sgNoMeds')}</Text>
            </View>
          </>
        )}

        <Card style={{ gap: 12 }}>
          <SectionTitle icon="book-open-variant">{g('sourcesTitle')}</SectionTitle>
          {topic === 'pressure' ? (
            <>
              <Src k="srcBpCat" url={HG_SOURCES.bpCategories} />
              <Src k="srcBp911" url={HG_SOURCES.bp911} />
              <Src k="srcBpLow" url={HG_SOURCES.bpLow} />
            </>
          ) : (
            <>
              <Src k="srcSgTreat" url={HG_SOURCES.sgTreatment} />
              <Src k="srcSgLow" url={HG_SOURCES.sgLow} />
              <Src k="srcSgLowTreat" url={HG_SOURCES.sgLowTreat} />
              <Src k="srcSgDka" url={HG_SOURCES.sgDka} />
            </>
          )}
          <Text style={[s.p, { color: c.mutedForeground, fontSize: fs(15), lineHeight: fs(22) }]}>{g('sourcesNote')}</Text>
        </Card>
      </ScrollView>
      <EmergencyModal visible={sosOpen} onClose={() => setSosOpen(false)} />
    </>
  );
}

const s = StyleSheet.create({
  p: { fontFamily: 'Inter_400Regular' },
  h: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  num: { fontFamily: 'Inter_700Bold', fontWeight: '700', fontVariant: ['tabular-nums'] },
  li: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  notice: { flexDirection: 'row', gap: 12, padding: 16, borderRadius: 20, borderWidth: 2, alignItems: 'flex-start' },
  tabs: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  tab: { flexGrow: 1, flexBasis: 150, minHeight: 60, borderWidth: 2, borderRadius: 18, paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 8 },
  range: { borderWidth: 1.5, borderRadius: 16, padding: 14, gap: 4 },
  badge: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  tip: { padding: 12, borderRadius: 14 },
  urgent: { borderWidth: 2.5, borderRadius: 22, padding: 16, gap: 10 },
});
