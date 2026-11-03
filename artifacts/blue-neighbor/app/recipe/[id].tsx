import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/context/AppContext';
import { useReminders } from '@/context/RemindersContext';
import { FKey, ft } from '@/lib/features';
import { getRecipe, resolveLines, Shown } from '@/lib/recipes';
import { BigButton, Card, IconName, SectionTitle, useOpenLink } from '@/components/ui';
import { DietToggles } from '@/app/recipes';

export default function RecipeDetail() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { fs, lang } = useApp();
  const f = (k: FKey) => ft(k, lang);
  const { prefs } = useReminders();
  const open = useOpenLink();
  const { id } = useLocalSearchParams<{ id: string }>();
  const r = getRecipe(typeof id === 'string' ? id : undefined);
  const bottom = Platform.OS === 'web' ? 34 : insets.bottom;

  if (!r) {
    return (
      <View style={{ flex: 1, backgroundColor: c.background, padding: 24, gap: 16, justifyContent: 'center' }}>
        <MaterialCommunityIcons name="book-off-outline" size={48} color={c.primary} style={{ alignSelf: 'center' }} />
        <Text style={[s.h1, { color: c.deep, fontSize: fs(22), textAlign: 'center' }]}>{f('recipeNotFound')}</Text>
        <BigButton testID="recipe-back" icon="arrow-left" label={f('backRecipes')} onPress={() => router.replace('/recipes')} />
      </View>
    );
  }
  const ing = resolveLines(r.ingredients, prefs, lang);
  const steps = resolveLines(r.steps, prefs, lang);

  const Tag = ({ l }: { l: Shown }) => l.tag ? (
    <View style={[s.tag, { backgroundColor: c.deep }]}>
      <Text style={[s.tagText, { color: c.primaryForeground, fontSize: fs(13) }]}>{f(l.tag === 'bp' ? 'changedBp' : 'changedDm')}</Text>
    </View>
  ) : null;

  return (
    <>
      <Stack.Screen options={{ title: r.name[lang] }} />
      <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={{ padding: 18, gap: 16, paddingBottom: bottom + 28 }}>
        <View style={[s.hero, { backgroundColor: c.deep }]}>
          <MaterialCommunityIcons name={r.icon as IconName} size={40} color={c.accent} />
          <Text style={[s.h1, { color: c.primaryForeground, fontSize: fs(26) }]}>{r.name[lang]}</Text>
          <Text style={[s.p, { color: c.secondary, fontSize: fs(17) }]}>{f(`cuisine_${r.cuisine}` as FKey)}</Text>
          <View style={s.facts}>
            <Fact icon="account-group" text={`${r.servings} ${f('servings')}`} />
            <Fact icon="clock-outline" text={`${r.minutes} ${f('minutes')}`} />
          </View>
          <Text style={[s.p, { color: c.primaryForeground, fontSize: fs(16) }]}>{`${f('allergens')}: ${r.allergens ? r.allergens[lang] : f('noneListed')}`}</Text>
        </View>

        <DietToggles />

        <Card>
          <SectionTitle icon="format-list-checks">{f('ingredients')}</SectionTitle>
          <View style={{ gap: 10, marginTop: 6 }}>
            {ing.map((l, i) => (
              <View key={i} testID={`ingredient-${i}`} style={[s.line, l.tag && { backgroundColor: c.secondary, borderColor: c.primary }]}>
                <MaterialCommunityIcons name="circle-small" size={26} color={c.primary} />
                <View style={{ flex: 1, flexShrink: 1, gap: 4 }}>
                  <Tag l={l} />
                  <Text style={[s.p, { color: c.foreground, fontSize: fs(18), lineHeight: fs(27) }]}>{l.text}</Text>
                </View>
              </View>
            ))}
          </View>
        </Card>

        <Card>
          <SectionTitle icon="chef-hat">{f('steps')}</SectionTitle>
          <View style={{ gap: 12, marginTop: 6 }}>
            {steps.map((l, i) => (
              <View key={i} testID={`step-${i}`} style={[s.line, l.tag && { backgroundColor: c.secondary, borderColor: c.primary }]}>
                <View style={[s.num, { backgroundColor: c.primary }]}>
                  <Text style={[s.numText, { color: c.primaryForeground, fontSize: fs(17) }]}>{i + 1}</Text>
                </View>
                <View style={{ flex: 1, flexShrink: 1, gap: 4 }}>
                  <Tag l={l} />
                  <Text style={[s.p, { color: c.foreground, fontSize: fs(18), lineHeight: fs(27) }]}>{l.text}</Text>
                </View>
              </View>
            ))}
          </View>
        </Card>

        <View style={[s.note, { backgroundColor: c.muted }]}>
          <MaterialCommunityIcons name="information-outline" size={24} color={c.primary} />
          <View style={{ flex: 1, gap: 8 }}>
            <Text style={[s.p, { color: c.deep, fontSize: fs(16), lineHeight: fs(24) }]}>{f('recipeNote')}</Text>
            {prefs.bp && <Text style={[s.p, { color: c.deep, fontSize: fs(16), lineHeight: fs(24) }]}>{f('noSaltSub')}</Text>}
          </View>
        </View>
        <SectionTitle icon="school-outline">{f('sources')}</SectionTitle>
        <BigButton testID="recipe-dash" variant="outline" icon="open-in-new" label={f('dashLink')} sub="nhlbi.nih.gov" onPress={() => open('https://www.nhlbi.nih.gov/health/dash-eating-plan')} />
        <BigButton testID="recipe-cdc" variant="outline" icon="open-in-new" label={f('cdcLink')} sub="cdc.gov" onPress={() => open('https://www.cdc.gov/diabetes/healthy-eating/diabetes-meal-planning.html')} />
      </ScrollView>
    </>
  );
}

function Fact({ icon, text }: { icon: IconName; text: string }) {
  const c = useColors();
  const { fs } = useApp();
  return (
    <View style={[s.fact, { backgroundColor: c.primary }]}>
      <MaterialCommunityIcons name={icon} size={20} color={c.primaryForeground} />
      <Text style={[s.numText, { color: c.primaryForeground, fontSize: fs(16), flexShrink: 1 }]}>{text}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  hero: { borderRadius: 28, padding: 20, gap: 8 },
  h1: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  p: { fontFamily: 'Inter_400Regular' },
  facts: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginVertical: 4 },
  fact: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 14 },
  line: { flexDirection: 'row', gap: 8, alignItems: 'flex-start', padding: 8, borderRadius: 14, borderWidth: 1.5, borderColor: 'transparent' },
  num: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  numText: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  tag: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10 },
  tagText: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  note: { flexDirection: 'row', gap: 10, padding: 14, borderRadius: 18, alignItems: 'flex-start' },
});
