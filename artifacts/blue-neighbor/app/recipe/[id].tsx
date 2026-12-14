import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/context/AppContext';
import { useReminders } from '@/context/RemindersContext';
import { FKey, ft } from '@/lib/features';
import { getRecipe, resolveLines, Shown } from '@/lib/recipes';
import { recipeImages } from '@/lib/recipeImages';
import { BigButton, Card, IconName, SectionTitle, useOpenLink } from '@/components/ui';
import { DietToggles } from '@/app/recipes';

export default function RecipeDetail() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { fs, lang, t, isSavedRecipe, toggleSavedRecipe } = useApp();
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
  const saved = isSavedRecipe(r.id);

  const tagStyle = (tag: Shown['tag']) =>
    tag === 'bp' ? { bg: c.teal, fg: c.tealForeground, surface: c.tealSurface, border: c.tealBorder, key: 'changedBp' as FKey }
    : tag === 'dm' ? { bg: c.coral, fg: c.coralForeground, surface: c.coralSurface, border: c.coralBorder, key: 'changedDm' as FKey }
    : tag === 'kp' ? { bg: c.provider, fg: c.providerForeground, surface: c.providerIconBg, border: c.provider, key: 'changedKp' as FKey }
    : null;

  const Tag = ({ l }: { l: Shown }) => {
    const st = tagStyle(l.tag);
    if (!st) return null;
    return (
      <View style={[s.tag, { backgroundColor: st.bg }]}>
        <Text style={[s.tagText, { color: st.fg, fontSize: fs(12) }]}>{f(st.key)}</Text>
      </View>
    );
  };

  return (
    <>
      <Stack.Screen options={{ title: r.name[lang] }} />
      <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={{ padding: 16, gap: 14, paddingBottom: bottom + 28 }}>
        <View style={[s.hero, { backgroundColor: c.deep }]}>
          <Image source={recipeImages[r.id]} style={s.heroImg} contentFit="cover" />
          <View style={s.heroBody}>
            <Text style={[s.h1, { color: c.primaryForeground, fontSize: fs(24) }]}>{r.name[lang]}</Text>
            <Text style={[s.p, { color: c.accent, fontSize: fs(16) }]}>{f(`cuisine_${r.cuisine}` as FKey)}</Text>
            <View style={s.facts}>
              <Fact icon="account-group" text={`${r.servings} ${f('servings')}`} />
              <Fact icon="clock-outline" text={`${r.minutes} ${f('minutes')}`} />
            </View>
            <Text style={[s.p, { color: c.secondary, fontSize: fs(14) }]}>{`${f('allergens')}: ${r.allergens ? r.allergens[lang] : f('noneListed')}`}</Text>
          </View>
        </View>

        <BigButton
          testID="recipe-save-toggle"
          variant={saved ? 'coral' : 'outline'}
          icon={saved ? 'bookmark-check' : 'bookmark-plus-outline'}
          label={saved ? f('unsaveRecipe') : f('saveRecipe')}
          sub={saved ? t('saved') : undefined}
          onPress={() => toggleSavedRecipe(r.id)}
        />

        <DietToggles />

        <Card>
          <SectionTitle icon="format-list-checks">{f('ingredients')}</SectionTitle>
          <View style={{ gap: 8, marginTop: 4 }}>
            {ing.map((l, i) => {
              const st = tagStyle(l.tag);
              return (
                <View key={i} testID={`ingredient-${i}`} style={[s.line, st && { backgroundColor: st.surface, borderColor: st.border }]}>
                  <MaterialCommunityIcons name="circle-small" size={26} color={st ? st.bg : c.primary} />
                  <View style={{ flex: 1, flexShrink: 1, gap: 4 }}>
                    <Tag l={l} />
                    <Text style={[s.p, { color: c.foreground, fontSize: fs(17), lineHeight: fs(25) }]}>{l.text}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </Card>

        <Card>
          <SectionTitle icon="chef-hat">{f('steps')}</SectionTitle>
          <View style={{ gap: 10, marginTop: 4 }}>
            {steps.map((l, i) => {
              const st = tagStyle(l.tag);
              return (
                <View key={i} testID={`step-${i}`} style={[s.line, st && { backgroundColor: st.surface, borderColor: st.border }]}>
                  <View style={[s.num, { backgroundColor: st ? st.bg : c.coral }]}>
                    <Text style={[s.numText, { color: '#FFFFFF', fontSize: fs(16) }]}>{i + 1}</Text>
                  </View>
                  <View style={{ flex: 1, flexShrink: 1, gap: 4 }}>
                    <Tag l={l} />
                    <Text style={[s.p, { color: c.foreground, fontSize: fs(17), lineHeight: fs(25) }]}>{l.text}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </Card>

        <View style={[s.note, { backgroundColor: c.muted }]}>
          <MaterialCommunityIcons name="information-outline" size={20} color={c.primary} style={{ marginTop: 1 }} />
          <View style={{ flex: 1, gap: 6 }}>
            <Text style={[s.p, { color: c.deep, fontSize: fs(13), lineHeight: fs(19) }]}>{f('recipeNote')}</Text>
            {prefs.bp && <Text style={[s.p, { color: c.deep, fontSize: fs(13), lineHeight: fs(19) }]}>{f('noSaltSub')}</Text>}
            {prefs.kp && <Text style={[s.p, { color: c.deep, fontSize: fs(13), lineHeight: fs(19) }]}>{f('kpNote')}</Text>}
          </View>
        </View>
        <SectionTitle icon="school-outline">{f('sources')}</SectionTitle>
        <BigButton testID="recipe-dash" variant="outline" icon="open-in-new" label={f('dashLink')} sub="nhlbi.nih.gov" onPress={() => open('https://www.nhlbi.nih.gov/health/dash-eating-plan')} />
        <BigButton testID="recipe-cdc" variant="outline" icon="open-in-new" label={f('cdcLink')} sub="cdc.gov" onPress={() => open('https://www.cdc.gov/diabetes/healthy-eating/diabetes-meal-planning.html')} />
        <BigButton testID="recipe-niddk" variant="outline" icon="open-in-new" label={f('niddkLink')} sub="niddk.nih.gov" onPress={() => open('https://www.niddk.nih.gov/health-information/kidney-disease/chronic-kidney-disease-ckd/eating-nutrition')} />
      </ScrollView>
    </>
  );
}

function Fact({ icon, text }: { icon: IconName; text: string }) {
  const c = useColors();
  const { fs } = useApp();
  return (
    <View style={[s.fact, { backgroundColor: c.coral }]}>
      <MaterialCommunityIcons name={icon} size={18} color={c.coralForeground} />
      <Text style={[s.numText, { color: c.coralForeground, fontSize: fs(14), flexShrink: 1 }]}>{text}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  hero: { borderRadius: 24, overflow: 'hidden' },
  heroImg: { width: '100%', height: 200 },
  heroBody: { padding: 16, gap: 6 },
  h1: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  p: { fontFamily: 'Inter_400Regular' },
  facts: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginVertical: 4 },
  fact: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
  line: { flexDirection: 'row', gap: 8, alignItems: 'flex-start', padding: 8, borderRadius: 14, borderWidth: 1.5, borderColor: 'transparent' },
  num: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  numText: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  tag: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  tagText: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  note: { flexDirection: 'row', gap: 8, padding: 12, borderRadius: 14, alignItems: 'flex-start' },
});
