import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/context/AppContext';
import { useReminders } from '@/context/RemindersContext';
import { FKey, ft } from '@/lib/features';
import { Cuisine, cuisines, recipes } from '@/lib/recipes';
import { BigButton, IconName, tap } from '@/components/ui';

export function DietToggles() {
  const c = useColors();
  const { fs, lang } = useApp();
  const f = (k: FKey) => ft(k, lang);
  const { prefs, setPrefs } = useReminders();
  const row = (key: 'bp' | 'dm', q: FKey, tag: FKey, icon: IconName) => (
    <Pressable testID={`toggle-${key}`} accessibilityRole="switch" accessibilityState={{ checked: prefs[key] }} accessibilityLabel={f(q)}
      onPress={() => { tap(); setPrefs({ ...prefs, [key]: !prefs[key] }); }}
      style={[s.toggle, { backgroundColor: prefs[key] ? c.secondary : c.card, borderColor: prefs[key] ? c.primary : c.border }]}>
      <MaterialCommunityIcons name={icon} size={26} color={c.primary} />
      <View style={{ flex: 1, flexShrink: 1, gap: 2 }}>
        <Text style={[s.tag, { color: c.primary, fontSize: fs(14) }]}>{f(tag)}</Text>
        <Text style={[s.q, { color: c.deep, fontSize: fs(17), lineHeight: fs(25) }]}>{f(q)}</Text>
      </View>
      <Switch value={prefs[key]} onValueChange={(v) => setPrefs({ ...prefs, [key]: v })} trackColor={{ true: c.primary, false: c.border }} thumbColor={c.card} importantForAccessibility="no" accessibilityElementsHidden />
    </Pressable>
  );
  return (
    <View style={{ gap: 10 }}>
      <Text style={[s.h2, { color: c.deep, fontSize: fs(19) }]}>{f('optionsTitle')}</Text>
      {row('bp', 'bpQ', 'changedBp', 'shaker-outline')}
      {row('dm', 'dmQ', 'changedDm', 'grain')}
      <Text style={[s.small, { color: c.mutedForeground, fontSize: fs(15), lineHeight: fs(22) }]}>{f('optionsPrivacy')}</Text>
    </View>
  );
}

export default function Recipes() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { fs, lang } = useApp();
  const f = (k: FKey) => ft(k, lang);
  const [cuisine, setCuisine] = useState<Cuisine | 'all'>('all');
  const list = recipes.filter((r) => cuisine === 'all' || r.cuisine === cuisine);
  const bottom = Platform.OS === 'web' ? 34 : insets.bottom;

  return (
    <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={{ padding: 18, gap: 18, paddingBottom: bottom + 28 }}>
      <Text style={[s.small, { color: c.foreground, fontSize: fs(18), lineHeight: fs(27) }]}>{f('recipeIntro')}</Text>
      <View style={{ gap: 10 }}>
        <Text style={[s.h2, { color: c.deep, fontSize: fs(19) }]}>{f('cuisine')}</Text>
        <View style={s.chips} accessibilityRole="radiogroup">
          {(['all', ...cuisines] as const).map((k) => {
            const sel = cuisine === k;
            const label = f(`cuisine_${k}` as FKey);
            return (
              <Pressable key={k} testID={`cuisine-${k}`} accessibilityRole="radio" accessibilityState={{ selected: sel, checked: sel }} accessibilityLabel={label}
                onPress={() => { tap(); setCuisine(k); }}
                style={[s.chip, { backgroundColor: sel ? c.deep : c.card, borderColor: sel ? c.deep : c.border }]}>
                {sel && <MaterialCommunityIcons name="check" size={20} color={c.primaryForeground} />}
                <Text style={[s.chipText, { color: sel ? c.primaryForeground : c.deep, fontSize: fs(17) }]}>{label}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>
      <DietToggles />
      <View style={{ gap: 12 }}>
        {list.length === 0 && <Text style={[s.small, { color: c.mutedForeground, fontSize: fs(17) }]}>{f('noRecipes')}</Text>}
        {list.map((r) => (
          <BigButton key={r.id} testID={`recipe-${r.id}`} variant="secondary" icon={r.icon as IconName} label={r.name[lang]}
            sub={`${f(`cuisine_${r.cuisine}` as FKey)} · ${r.servings} ${f('servings')} · ${r.minutes} ${f('minutes')}`}
            onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: r.id } })} />
        ))}
      </View>
      <View style={[s.note, { backgroundColor: c.muted }]}>
        <MaterialCommunityIcons name="information-outline" size={24} color={c.primary} />
        <Text style={[s.small, { flex: 1, color: c.deep, fontSize: fs(16), lineHeight: fs(24) }]}>{f('recipeNote')}</Text>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  h2: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  small: { fontFamily: 'Inter_400Regular' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: { minHeight: 52, borderWidth: 2, borderRadius: 26, paddingHorizontal: 16, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 6, maxWidth: '100%' },
  chipText: { fontFamily: 'Inter_700Bold', fontWeight: '700', flexShrink: 1 },
  toggle: { flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 2, borderRadius: 20, padding: 14, minHeight: 64 },
  tag: { fontFamily: 'Inter_700Bold', letterSpacing: 0.5, textTransform: 'uppercase' },
  q: { fontFamily: 'Inter_500Medium' },
  note: { flexDirection: 'row', gap: 10, padding: 14, borderRadius: 18, alignItems: 'flex-start' },
});
