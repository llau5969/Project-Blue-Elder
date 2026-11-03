import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/context/AppContext';
import { AGING_CONNECT, Lang, formatPhone, langLabels } from '@/lib/data';
import { BigButton, Card, IconName, SectionTitle, tap, useOpenLink } from '@/components/ui';

function Option({ selected, label, icon, onPress }: { selected: boolean; label: string; icon: IconName; onPress: () => void }) {
  const c = useColors();
  const { fs } = useApp();
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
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
      <Text style={[styles.optText, { color: selected ? c.primaryForeground : c.deep, fontSize: fs(19) }]}>{label}</Text>
    </Pressable>
  );
}

export default function Help() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { t, fs, lang, setLang, large, setLarge } = useApp();
  const open = useOpenLink();
  const bottom = Platform.OS === 'web' ? 34 : insets.bottom;
  const langs: Lang[] = ['zh-Hant', 'zh-Hans', 'en'];

  return (
    <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={{ padding: 18, gap: 18, paddingBottom: bottom + 28 }}>
      <Card>
        <SectionTitle icon="translate">{t('language')}</SectionTitle>
        <View style={{ gap: 10 }}>
          {langs.map((l) => (
            <Option key={l} selected={lang === l} icon="radiobox-blank" label={langLabels[l]} onPress={() => setLang(l)} />
          ))}
        </View>
      </Card>

      <Card>
        <SectionTitle icon="format-size">{t('textSize')}</SectionTitle>
        <View style={{ gap: 10 }}>
          <Option selected={!large} icon="radiobox-blank" label={`${t('standard')}  Aa`} onPress={() => setLarge(false)} />
          <Option selected={large} icon="radiobox-blank" label={`${t('larger')}  Aa+`} onPress={() => setLarge(true)} />
        </View>
      </Card>

      <Card>
        <SectionTitle icon="hand-heart-outline">{t('needHelp')}</SectionTitle>
        <Text style={[styles.p, { color: c.foreground, fontSize: fs(18), lineHeight: fs(28) }]}>{t('agingBody')}</Text>
        <BigButton
          icon="phone"
          label={`Aging Connect`}
          sub={formatPhone(AGING_CONNECT)}
          onPress={() => open(`tel:${AGING_CONNECT}`, formatPhone(AGING_CONNECT))}
          style={{ marginTop: 14 }}
        />
        <View style={[styles.warn, { backgroundColor: c.muted }]}>
          <MaterialCommunityIcons name="alert-circle-outline" size={24} color={c.destructive} />
          <Text style={{ flex: 1, color: c.deep, fontFamily: 'Inter_600SemiBold', fontSize: fs(17) }}>{t('emergency')}</Text>
        </View>
      </Card>

      <Card>
        <SectionTitle icon="shield-check-outline">{t('disclaimerTitle')}</SectionTitle>
        <Text style={[styles.p, { color: c.mutedForeground, fontSize: fs(17), lineHeight: fs(27) }]}>{t('disclaimer')}</Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  opt: { minHeight: 60, borderRadius: 18, borderWidth: 2, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16 },
  optText: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  p: { fontFamily: 'Inter_400Regular' },
  warn: { flexDirection: 'row', gap: 10, alignItems: 'center', padding: 14, borderRadius: 16, marginTop: 14 },
});
