import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/context/AppContext';
import { useReminders } from '@/context/RemindersContext';
import { FKey, ft } from '@/lib/features';
import { Cuisine, cuisines, recipes } from '@/lib/recipes';
import { recipeImages } from '@/lib/recipeImages';
import { IconName, tap } from '@/components/ui';

export function DietToggles() {
  const c = useColors();
  const { fs, lang } = useApp();
  const f = (k: FKey) => ft(k, lang);
  const { prefs, setPrefs } = useReminders();
  const items: { key: 'bp' | 'dm' | 'kp'; label: FKey; icon: IconName; bg: string; activeBg: string; border: string; iconBg: string; iconFg: string }[] = [
    { key: 'bp', label: 'bpQ', icon: 'shaker-outline', bg: c.card, activeBg: c.tealSurface, border: c.teal, iconBg: c.tealIconBg, iconFg: c.tealIconFg },
    { key: 'dm', label: 'dmQ', icon: 'grain', bg: c.card, activeBg: c.coralSurface, border: c.coral, iconBg: c.coralIconBg, iconFg: c.coralIconFg },
    { key: 'kp', label: 'kpQ', icon: 'sprout-outline', bg: c.card, activeBg: c.providerIconBg, border: c.provider, iconBg: c.providerIconBg, iconFg: c.providerIconFg },
  ];
  return (
    <View style={{ gap: 8 }}>
      <Text style={[s.h2, { color: c.deep, fontSize: fs(17) }]}>{f('optionsTitle')}</Text>
      <View style={s.dietRow}>
        {items.map((it) => {
          const on = prefs[it.key];
          return (
            <Pressable
              key={it.key}
              testID={`toggle-${it.key}`}
              accessibilityRole="switch"
              accessibilityState={{ checked: on }}
              accessibilityLabel={f(it.label)}
              onPress={() => { tap(); setPrefs({ ...prefs, [it.key]: !on }); }}
              style={({ pressed }) => [
                s.dietCol,
                {
                  backgroundColor: on ? it.activeBg : it.bg,
                  borderColor: on ? it.border : c.border,
                  transform: [{ scale: pressed ? 0.97 : 1 }],
                },
              ]}
            >
              <View style={[s.dietIconWrap, { backgroundColor: on ? it.border : it.iconBg }]}>
                <MaterialCommunityIcons name={on ? 'check' : it.icon} size={20} color={on ? '#FFFFFF' : it.iconFg} />
              </View>
              <Text style={[s.dietText, { color: on ? it.iconFg : c.deep, fontSize: fs(13), lineHeight: fs(17) }]}>
                {f(it.label)}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <Text style={[s.small, { color: c.mutedForeground, fontSize: fs(13), lineHeight: fs(18) }]}>{f('optionsPrivacy')}</Text>
    </View>
  );
}

export default function Recipes() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { fs, lang, isSavedRecipe, toggleSavedRecipe } = useApp();
  const f = (k: FKey) => ft(k, lang);
  const [cuisine, setCuisine] = useState<Cuisine | 'all'>('all');
  const list = recipes.filter((r) => cuisine === 'all' || r.cuisine === cuisine);
  const bottom = Platform.OS === 'web' ? 34 : insets.bottom;

  return (
    <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={{ padding: 16, gap: 14, paddingBottom: bottom + 28 }}>
      <Text style={[s.small, { color: c.mutedForeground, fontSize: fs(15), lineHeight: fs(21) }]}>{f('recipeIntro')}</Text>

      <View style={{ gap: 7 }}>
        <Text style={[s.h2, { color: c.deep, fontSize: fs(17) }]}>{f('cuisine')}</Text>
        <View style={s.chips} accessibilityRole="radiogroup">
          {(['all', ...cuisines] as const).map((k) => {
            const sel = cuisine === k;
            const label = f(`cuisine_${k}` as FKey);
            return (
              <Pressable key={k} testID={`cuisine-${k}`} accessibilityRole="radio" accessibilityState={{ selected: sel, checked: sel }} accessibilityLabel={label}
                onPress={() => { tap(); setCuisine(k); }}
                style={[s.chip, { backgroundColor: sel ? c.coral : c.card, borderColor: sel ? c.coral : c.border }]}>
                {sel && <MaterialCommunityIcons name="check" size={16} color={c.coralForeground} />}
                <Text style={[s.chipText, { color: sel ? c.coralForeground : c.deep, fontSize: fs(14) }]}>{label}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <DietToggles />

      <View style={{ gap: 12 }}>
        {list.length === 0 && <Text style={[s.small, { color: c.mutedForeground, fontSize: fs(16) }]}>{f('noRecipes')}</Text>}
        {list.map((r) => {
          const saved = isSavedRecipe(r.id);
          return (
            <View key={r.id} style={[s.recipeCard, { backgroundColor: c.card, borderColor: c.coralBorder }]}>
              <Pressable
                testID={`recipe-${r.id}`}
                accessibilityRole="button"
                accessibilityLabel={r.name[lang]}
                onPress={() => { tap(); router.push({ pathname: '/recipe/[id]', params: { id: r.id } }); }}
                style={({ pressed }) => [s.recipeMain, { opacity: pressed ? 0.88 : 1 }]}
              >
                <Image source={recipeImages[r.id]} style={s.thumb} contentFit="cover" />
                <View style={{ flex: 1, flexShrink: 1, gap: 4 }}>
                  <Text style={[s.recipeName, { color: c.deep, fontSize: fs(18), lineHeight: fs(23) }]}>{r.name[lang]}</Text>
                  <Text style={[s.recipeMeta, { color: c.coral, fontSize: fs(14) }]}>
                    {`${f(`cuisine_${r.cuisine}` as FKey)} · ${r.servings} ${f('servings')} · ${r.minutes} ${f('minutes')}`}
                  </Text>
                </View>
              </Pressable>
              <Pressable
                testID={`recipe-save-${r.id}`}
                accessibilityRole="button"
                accessibilityLabel={saved ? f('unsaveRecipe') : f('saveRecipe')}
                accessibilityState={{ selected: saved }}
                onPress={() => { tap(); toggleSavedRecipe(r.id); }}
                style={({ pressed }) => [
                  s.bookmarkBtn,
                  {
                    backgroundColor: saved ? c.coral : c.coralSurface,
                    borderColor: c.coralBorder,
                    opacity: pressed ? 0.85 : 1,
                  },
                ]}
              >
                <MaterialCommunityIcons name={saved ? 'bookmark-check' : 'bookmark-plus-outline'} size={22} color={saved ? c.coralForeground : c.coral} />
              </Pressable>
            </View>
          );
        })}
      </View>

      <View style={[s.note, { backgroundColor: c.muted }]}>
        <MaterialCommunityIcons name="information-outline" size={20} color={c.primary} style={{ marginTop: 1 }} />
        <Text style={[s.small, { flex: 1, color: c.deep, fontSize: fs(13), lineHeight: fs(19) }]}>{f('recipeNote')}</Text>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  h2: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  small: { fontFamily: 'Inter_400Regular' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  chip: { minHeight: 38, borderWidth: 1.5, borderRadius: 19, paddingHorizontal: 12, paddingVertical: 6, flexDirection: 'row', alignItems: 'center', gap: 5, maxWidth: '100%' },
  chipText: { fontFamily: 'Inter_600SemiBold', fontWeight: '600', flexShrink: 1 },
  dietRow: { flexDirection: 'row', gap: 8 },
  dietCol: { flex: 1, borderWidth: 2, borderRadius: 16, paddingVertical: 10, paddingHorizontal: 6, alignItems: 'center', justifyContent: 'center', gap: 6, minHeight: 82 },
  dietIconWrap: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  dietText: { fontFamily: 'Inter_700Bold', fontWeight: '700', textAlign: 'center' },
  recipeCard: { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderRadius: 20, padding: 10, gap: 10 },
  recipeMain: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  thumb: { width: 74, height: 74, borderRadius: 14 },
  recipeName: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  recipeMeta: { fontFamily: 'Inter_600SemiBold' },
  bookmarkBtn: { width: 44, height: 44, borderRadius: 14, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  note: { flexDirection: 'row', gap: 8, padding: 12, borderRadius: 14, alignItems: 'flex-start' },
});
