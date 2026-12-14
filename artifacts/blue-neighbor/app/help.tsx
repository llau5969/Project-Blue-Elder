import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/context/AppContext';
import { AGING_CONNECT, formatPhone, langLabels, languages, textSizes } from '@/lib/data';
import { router } from 'expo-router';
import { ft } from '@/lib/features';
import { BigButton, Card, IconName, SectionTitle, tap, useOpenLink } from '@/components/ui';

function Option({ selected, label, icon, onPress, testID, labelSize = 19 }: { selected: boolean; label: string; icon: IconName; onPress: () => void; testID: string; labelSize?: number }) {
  const c = useColors();
  const { fs } = useApp();
  return (
    <Pressable
      testID={testID}
      accessibilityRole="radio"
      accessibilityLabel={label}
      accessibilityState={{ selected, checked: selected }}
      onPress={() => {
        tap();
        onPress();
      }}
      style={({ pressed }) => [
        styles.opt,
        {
          backgroundColor: selected ? c.primary : c.card,
          borderColor: selected ? c.primary : c.border,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
      ]}
    >
      <MaterialCommunityIcons name={selected ? 'radiobox-marked' : icon} size={26} color={selected ? c.primaryForeground : c.primary} />
      <Text style={[styles.optText, { color: selected ? c.primaryForeground : c.deep, fontSize: fs(labelSize) }]}>{label}</Text>
    </Pressable>
  );
}

export default function Help() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { t, fs, lang, setLang, textSize, setTextSize } = useApp();
  const open = useOpenLink();
  const bottom = Platform.OS === 'web' ? 34 : insets.bottom;

  return (
    <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={{ padding: 18, gap: 18, paddingBottom: bottom + 28 }}>
      <Card>
        <SectionTitle icon="translate">{t('language')}</SectionTitle>
        <View style={{ gap: 10 }}>
          {languages.map((l) => (
            <Option key={l} testID={`settings-language-${l}`} selected={lang === l} icon="radiobox-blank" label={langLabels[l]} onPress={() => setLang(l)} />
          ))}
        </View>
      </Card>

      <Card>
        <SectionTitle icon="format-size">{t('textSize')}</SectionTitle>
        <View style={{ gap: 10 }}>
          {textSizes.map((s) => (
            <Option
              key={s.id}
              testID={`text-size-${s.id}`}
              selected={textSize === s.id}
              icon="radiobox-blank"
              label={`${t(s.key)}  Aa`}
              onPress={() => setTextSize(s.id)}
            />
          ))}
        </View>
        <View testID="text-size-sample" accessibilityLiveRegion="polite" style={[styles.sample, { backgroundColor: c.secondary, borderColor: c.border }]}>
          <Text style={{ color: c.mutedForeground, fontFamily: 'Inter_600SemiBold', fontSize: fs(15) }}>{t('sizeSampleTitle')}</Text>
          <Text style={{ color: c.deep, fontFamily: 'Inter_500Medium', fontSize: fs(18), lineHeight: fs(27) }}>{t('sizeSample')}</Text>
        </View>
      </Card>

      <BigButton testID="help-replay-tutorial" variant="teal" icon="play-circle-outline" label={ft('replayTutorial', lang)} sub={ft('tutorialSub', lang)} onPress={() => router.push('/tutorial')} />

      <Card>
        <SectionTitle icon="hand-heart-outline">{t('needHelp')}</SectionTitle>
        <Text style={[styles.p, { color: c.foreground, fontSize: fs(15), lineHeight: fs(22) }]}>{t('agingBody')}</Text>
        <BigButton
          testID="help-call-aging"
          icon="phone"
          label={`Aging Connect`}
          sub={formatPhone(AGING_CONNECT)}
          onPress={() => open(`tel:${AGING_CONNECT}`, formatPhone(AGING_CONNECT))}
          style={{ marginTop: 12 }}
        />
        <View style={[styles.warn, { backgroundColor: c.muted }]}>
          <MaterialCommunityIcons name="alert-circle-outline" size={22} color={c.destructive} />
          <Text style={{ flex: 1, color: c.deep, fontFamily: 'Inter_600SemiBold', fontSize: fs(15) }}>{t('emergency')}</Text>
        </View>
      </Card>

      <Card>
        <SectionTitle icon="shield-check-outline">{t('disclaimerTitle')}</SectionTitle>
        <Text style={[styles.p, { color: c.mutedForeground, fontSize: fs(14), lineHeight: fs(20) }]}>{t('disclaimer')}</Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  opt: { minHeight: 60, paddingVertical: 12, borderRadius: 18, borderWidth: 2, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16 },
  optText: { fontFamily: 'Inter_700Bold', fontWeight: '700', flex: 1, flexShrink: 1 },
  sample: { marginTop: 14, padding: 16, borderRadius: 18, borderWidth: 1, gap: 6 },
  p: { fontFamily: 'Inter_400Regular' },
  warn: { flexDirection: 'row', gap: 10, alignItems: 'center', padding: 14, borderRadius: 16, marginTop: 14 },
});
