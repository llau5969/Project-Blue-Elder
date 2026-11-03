import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/context/AppContext';
import { AGING_CONNECT, categories, formatPhone, resources, langLabels, languages } from '@/lib/data';
import { BigButton, IconName, tap, useOpenLink } from '@/components/ui';

export default function Home() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { t, fs, lang, setLang, saved } = useApp();
  const open = useOpenLink();
  const top = Platform.OS === 'web' ? 67 : insets.top;
  const bottom = Platform.OS === 'web' ? 34 : insets.bottom;

  return (
    <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={{ paddingBottom: bottom + 28 }}>
      <View style={[styles.hero, { backgroundColor: c.deep, paddingTop: top + 18 }]}>
        <View style={styles.brandRow}>
          <Image source={require('@/assets/images/icon.png')} style={styles.logo} contentFit="cover" />
          <View>
            <Text style={[styles.brand, { color: c.primaryForeground, fontSize: fs(24) }]}>蓝邻 · 藍鄰</Text>
            <Text style={[styles.brandEn, { color: c.accent, fontSize: fs(16) }]}>Blue Neighbor</Text>
          </View>
        </View>
        <View accessibilityLabel="Language / Idioma / 語言" style={{ marginTop: 18, gap: 10 }}>
          <Text style={{ color: c.primaryForeground, fontSize: fs(18), fontFamily: 'Inter_600SemiBold' }}>
            語言 · Language · Idioma
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {languages.map((language) => (
              <Pressable
                key={language}
                testID={`language-${language}`}
                accessibilityRole="radio"
                accessibilityLabel={langLabels[language]}
                accessibilityState={{ selected: lang === language }}
                onPress={() => { tap(); setLang(language); }}
                style={({ pressed }) => ({
                  minHeight: 52, paddingHorizontal: 16, paddingVertical: 12,
                  borderRadius: 16, borderWidth: 2,
                  borderColor: lang === language ? c.primaryForeground : c.secondary,
                  backgroundColor: lang === language ? c.primaryForeground : c.deep,
                  flexDirection: 'row', alignItems: 'center', gap: 8,
                  opacity: pressed ? 0.8 : 1,
                })}
              >
                {lang === language && <MaterialCommunityIcons name="check" size={22} color={c.deep} />}
                <Text style={{ color: lang === language ? c.deep : c.primaryForeground, fontSize: fs(18), fontFamily: 'Inter_600SemiBold' }}>
                  {langLabels[language]}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
        <Text style={[styles.greet, { color: c.primaryForeground, fontSize: fs(30) }]}>{t('greeting')}</Text>
        <Text style={[styles.tag, { color: c.secondary, fontSize: fs(18), lineHeight: fs(27) }]}>{t('tagline')}</Text>
        <View style={styles.quickRow}>
          <QuickChip icon="bookmark" label={`${t('saved')}${saved.length ? ` (${saved.length})` : ''}`} onPress={() => router.push('/saved')} />
          <QuickChip icon="account-cog" label={t('help')} onPress={() => router.push('/help')} />
        </View>
      </View>

      <View style={styles.body}>
        <Text style={[styles.choose, { color: c.deep, fontSize: fs(22) }]}>{t('chooseService')}</Text>
        {categories.map((cat, i) => {
          const items = resources.filter((r) => r.category === cat.id);
          return (
            <View key={cat.id} style={[styles.cat, { backgroundColor: c.card, borderColor: c.border }]}>
              <View style={styles.catHead}>
                <View style={[styles.num, { backgroundColor: c.primary }]}>
                  <MaterialCommunityIcons name={cat.icon as IconName} size={34} color={c.primaryForeground} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.step, { color: c.mutedForeground, fontSize: fs(15) }]}>{`0${i + 1}`}</Text>
                  <Text style={[styles.catTitle, { color: c.deep, fontSize: fs(22) }]}>{cat.title[lang]}</Text>
                  <Text style={[styles.catSub, { color: c.mutedForeground, fontSize: fs(16) }]}>{cat.sub[lang]}</Text>
                </View>
              </View>
              <View style={{ gap: 10 }}>
                {items.map((r) => (
                  <BigButton
                    key={r.id}
                    testID={`res-${r.id}`}
                    icon={r.icon as IconName}
                    label={r.name[lang]}
                    sub={r.summary[lang]}
                    onPress={() => router.push(`/resource/${r.id}`)}
                  />
                ))}
              </View>
            </View>
          );
        })}

        <BigButton
          variant="outline"
          icon="phone"
          label={t('callAging')}
          sub={formatPhone(AGING_CONNECT)}
          onPress={() => open(`tel:${AGING_CONNECT}`, formatPhone(AGING_CONNECT))}
        />
        <Text style={[styles.note, { color: c.mutedForeground, fontSize: fs(15), lineHeight: fs(22) }]}>
          {t('confirmNote')} {t('englishSite')}
        </Text>
      </View>
    </ScrollView>
  );
}

function QuickChip({ icon, label, onPress }: { icon: IconName; label: string; onPress: () => void }) {
  const c = useColors();
  const { fs } = useApp();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        tap();
        onPress();
      }}
      style={({ pressed }) => [styles.chip, { backgroundColor: c.secondary, transform: [{ scale: pressed ? 0.97 : 1 }] }]}
    >
      <MaterialCommunityIcons name={icon} size={22} color={c.primary} />
      <Text style={[styles.chipText, { color: c.deep, fontSize: fs(17) }]} numberOfLines={1}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  hero: { paddingHorizontal: 20, paddingBottom: 26, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 22 },
  logo: { width: 52, height: 52, borderRadius: 14 },
  brand: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  brandEn: { fontFamily: 'Inter_500Medium' },
  greet: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  tag: { fontFamily: 'Inter_400Regular', marginTop: 6 },
  quickRow: { flexDirection: 'row', gap: 10, marginTop: 20 },
  chip: { flex: 1, minHeight: 56, borderRadius: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 10 },
  chipText: { fontFamily: 'Inter_700Bold', fontWeight: '700', flexShrink: 1 },
  body: { padding: 18, gap: 18 },
  choose: { fontFamily: 'Inter_700Bold', fontWeight: '700', marginTop: 4 },
  cat: { borderWidth: 1.5, borderRadius: 24, padding: 16, gap: 14 },
  catHead: { flexDirection: 'row', gap: 14, alignItems: 'center' },
  num: { width: 64, height: 64, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  step: { fontFamily: 'Inter_600SemiBold', letterSpacing: 1 },
  catTitle: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  catSub: { fontFamily: 'Inter_500Medium', marginTop: 2 },
  note: { fontFamily: 'Inter_400Regular', textAlign: 'center', paddingHorizontal: 8 },
});
