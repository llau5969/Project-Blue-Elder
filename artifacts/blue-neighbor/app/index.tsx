import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/context/AppContext';
import { AGING_CONNECT, CategoryId, FOOD_FINDER_URL, categories, formatPhone, resources, langLabels, languages } from '@/lib/data';
import { ft } from '@/lib/features';
import { at } from '@/lib/assistantCopy';
import { BigButton, ButtonVariant, EmergencyModal, IconName, tap, useOpenLink } from '@/components/ui';

export default function Home() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { t, fs, lang, setLang, saved, savedRecipes } = useApp();
  const open = useOpenLink();
  const top = Platform.OS === 'web' ? 67 : insets.top;
  const bottom = Platform.OS === 'web' ? 34 : insets.bottom;
  const [sosOpen, setSosOpen] = useState(false);
  const totalSaved = saved.length + savedRecipes.length;
  const catStyle: Record<CategoryId, { variant: ButtonVariant; surface: string; border: string; iconBg: string; iconFg: string; step: string }> = {
    transport: { variant: 'teal', surface: c.tealSurface, border: c.tealBorder, iconBg: c.tealIconBg, iconFg: c.tealIconFg, step: c.teal },
    meals: { variant: 'berry', surface: c.berrySurface, border: c.berryBorder, iconBg: c.berryIconBg, iconFg: c.berryIconFg, step: c.berry },
    bilingual: { variant: 'indigo', surface: c.indigoSurface, border: c.indigoBorder, iconBg: c.indigoIconBg, iconFg: c.indigoIconFg, step: c.indigo },
  };

  return (
    <>
    <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={{ paddingBottom: bottom + 28 }}>
      <View style={[styles.hero, { backgroundColor: c.deep, paddingTop: top + 18 }]}>
        <View style={styles.brandRow}>
          <Image source={require('@/assets/images/icon.png')} style={styles.logo} contentFit="cover" />
          <View style={{ flex: 1, flexShrink: 1 }}>
            <Text style={[styles.brand, { color: c.primaryForeground, fontSize: fs(34), lineHeight: fs(42) }]}>蓝邻 · 藍鄰</Text>
            <Text style={[styles.brandEn, { color: c.accent, fontSize: fs(22), lineHeight: fs(28) }]}>Blue Neighbor</Text>
          </View>
        </View>
        <View accessibilityLabel="Language / Idioma / Langue / Lingua / 語言" style={{ marginTop: 16, gap: 8 }}>
          <Text style={{ color: c.primaryForeground, fontSize: fs(16), fontFamily: 'Inter_600SemiBold' }}>
            語言 · Language · Idioma · Langue · Lingua
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {languages.map((language) => (
              <Pressable
                key={language}
                testID={`language-${language}`}
                accessibilityRole="radio"
                accessibilityLabel={langLabels[language]}
                accessibilityState={{ selected: lang === language }}
                onPress={() => { tap(); setLang(language); }}
                style={({ pressed }) => ({
                  minHeight: 46, paddingHorizontal: 12, paddingVertical: 8,
                  borderRadius: 14, borderWidth: 2,
                  borderColor: lang === language ? c.primaryForeground : c.secondary,
                  backgroundColor: lang === language ? c.primaryForeground : c.deep,
                  flexDirection: 'row', alignItems: 'center', gap: 6,
                  opacity: pressed ? 0.8 : 1,
                })}
              >
                {lang === language && <MaterialCommunityIcons name="check" size={18} color={c.deep} />}
                <Text style={{ flexShrink: 1, color: lang === language ? c.deep : c.primaryForeground, fontSize: fs(16), fontFamily: 'Inter_600SemiBold' }}>
                  {langLabels[language]}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
        <Text style={[styles.greet, { color: c.primaryForeground, fontSize: fs(26), marginTop: fs(24) }]}>{t('greeting')}</Text>
        <Text style={[styles.tag, { color: c.secondary, fontSize: fs(18), lineHeight: fs(27) }]}>{t('tagline')}</Text>
        <View style={styles.quickRow}>
          <QuickChip testID="chip-saved" icon="bookmark" iconColor={c.coral} label={`${t('saved')}${totalSaved ? ` (${totalSaved})` : ''}`} onPress={() => router.push('/saved')} />
          <QuickChip testID="chip-help" icon="account-cog" iconColor={c.teal} label={t('help')} onPress={() => router.push('/help')} />
        </View>
      </View>

      <View style={styles.body}>
        <BigButton
          testID="home-assistant"
          icon="microphone-message"
          label={at('homeLabel', lang)}
          sub={at('homeSub', lang)}
          onPress={() => router.push('/assistant')}
        />
        <Text style={[styles.choose, { color: c.deep, fontSize: fs(22) }]}>{t('quickHelp')}</Text>
        <View style={{ gap: 12 }}>
          <BigButton
            testID="home-sos"
            variant="danger"
            icon="phone-alert"
            label={t('sos')}
            sub={t('sosSub')}
            onPress={() => setSosOpen(true)}
          />
          <BigButton
            testID="home-food-pantry"
            variant="pantry"
            icon="map-search-outline"
            label={t('foodPantry')}
            sub={t('foodPantrySub')}
            onPress={() => open(FOOD_FINDER_URL)}
          />
          <BigButton
            testID="home-healthcare"
            variant="provider"
            icon="stethoscope"
            label={t('healthcare')}
            sub={t('healthcareSub')}
            onPress={() => router.push('/healthcare')}
          />
        </View>
        <Text style={[styles.choose, { color: c.deep, fontSize: fs(22) }]}>{ft('myTools', lang)}</Text>
        <View style={{ gap: 12 }}>
          <BigButton testID="home-reminders" variant="teal" icon="bell-ring-outline" label={ft('reminders', lang)} sub={ft('remindersSub', lang)} onPress={() => router.push('/reminders')} />
          <BigButton testID="home-recipes" variant="coral" icon="chef-hat" label={ft('recipes', lang)} sub={ft('recipesSub', lang)} onPress={() => router.push('/recipes')} />
        </View>
        <Text style={[styles.choose, { color: c.deep, fontSize: fs(22) }]}>{t('chooseService')}</Text>
        {categories.map((cat, i) => {
          const items = resources.filter((r) => r.category === cat.id);
          const theme = catStyle[cat.id];
          return (
            <View key={cat.id} style={[styles.cat, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <View style={styles.catHead}>
                <View style={[styles.num, { backgroundColor: theme.iconBg, borderWidth: 1.5, borderColor: theme.border }]}>
                  <MaterialCommunityIcons name={cat.icon as IconName} size={34} color={theme.iconFg} />
                </View>
                <View style={{ flex: 1, flexShrink: 1 }}>
                  <Text style={[styles.step, { color: theme.step, fontSize: fs(14) }]}>{`0${i + 1}`}</Text>
                  <Text style={[styles.catTitle, { color: c.deep, fontSize: fs(22) }]}>{cat.title[lang]}</Text>
                  <Text style={[styles.catSub, { color: c.mutedForeground, fontSize: fs(15) }]}>{cat.sub[lang]}</Text>
                </View>
              </View>
              <View style={{ gap: 10 }}>
                {items.map((r) => (
                  <BigButton
                    key={r.id}
                    testID={`res-${r.id}`}
                    variant={theme.variant}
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
          testID="home-call-aging"
          variant="outline"
          icon="phone"
          label={t('callAging')}
          sub={formatPhone(AGING_CONNECT)}
          onPress={() => open(`tel:${AGING_CONNECT}`, formatPhone(AGING_CONNECT))}
        />
        <Text style={[styles.note, { color: c.mutedForeground, fontSize: fs(14), lineHeight: fs(20) }]}>
          {t('confirmNote')} {t('englishSite')}
        </Text>
        <Text testID="home-credit" style={[styles.credit, { color: c.credit, fontSize: fs(13), lineHeight: fs(19) }]}>
          built by Lorie Lau, Haishan Tan, Annie Zou
        </Text>
      </View>
    </ScrollView>
    <EmergencyModal visible={sosOpen} onClose={() => setSosOpen(false)} />
    </>
  );
}

function QuickChip({ icon, iconColor, label, onPress, testID }: { icon: IconName; iconColor?: string; label: string; onPress: () => void; testID: string }) {
  const c = useColors();
  const { fs } = useApp();
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={() => {
        tap();
        onPress();
      }}
      style={({ pressed }) => [styles.chip, { backgroundColor: c.secondary, transform: [{ scale: pressed ? 0.97 : 1 }] }]}
    >
      <MaterialCommunityIcons name={icon} size={22} color={iconColor ?? c.primary} />
      <Text style={[styles.chipText, { color: c.deep, fontSize: fs(17) }]} >{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  hero: { paddingHorizontal: 20, paddingBottom: 26, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 22 },
  logo: { width: 72, height: 72, borderRadius: 18 },
  brand: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  brandEn: { fontFamily: 'Inter_500Medium' },
  greet: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  tag: { fontFamily: 'Inter_400Regular', marginTop: 6 },
  quickRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 20 },
  chip: { flexGrow: 1, flexBasis: 150, minHeight: 56, paddingVertical: 10, borderRadius: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 10 },
  chipText: { fontFamily: 'Inter_700Bold', fontWeight: '700', flexShrink: 1 },
  body: { padding: 18, gap: 18 },
  choose: { fontFamily: 'Inter_700Bold', fontWeight: '700', marginTop: 4 },
  cat: { borderWidth: 1.5, borderRadius: 24, padding: 16, gap: 14 },
  catHead: { flexDirection: 'row', gap: 14, alignItems: 'center' },
  num: { width: 64, height: 64, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  step: { fontFamily: 'Inter_600SemiBold', letterSpacing: 1 },
  catTitle: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  catSub: { fontFamily: 'Inter_500Medium', marginTop: 2 },
  credit: { fontFamily: 'Inter_500Medium', textAlign: 'center', paddingHorizontal: 8, marginTop: -6 },
  note: { fontFamily: 'Inter_400Regular', textAlign: 'center', paddingHorizontal: 8 },
});
