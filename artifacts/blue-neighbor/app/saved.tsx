import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/context/AppContext';
import { resources } from '@/lib/data';
import { FKey, ft } from '@/lib/features';
import { recipes } from '@/lib/recipes';
import { recipeImages } from '@/lib/recipeImages';
import { BigButton, IconName, tap } from '@/components/ui';

type SavedCat = 'services' | 'recipes' | null;

export default function Saved() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { t, fs, lang, saved, toggleSaved, savedRecipes, toggleSavedRecipe } = useApp();
  const f = (k: FKey) => ft(k, lang);
  const serviceItems = resources.filter((r) => saved.includes(r.id));
  const recipeItems = recipes.filter((r) => savedRecipes.includes(r.id));
  const [category, setCategory] = useState<SavedCat>(null);
  const bottom = Platform.OS === 'web' ? 34 : insets.bottom;

  if (category === null) {
    return (
      <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={{ padding: 18, gap: 14, paddingBottom: bottom + 28 }}>
        <Text style={[styles.catPrompt, { color: c.deep, fontSize: fs(20) }]}>{f('savedChooseCat')}</Text>

        <Pressable
          testID="saved-cat-services"
          accessibilityRole="button"
          accessibilityLabel={`${f('savedServicesCat')} (${serviceItems.length})`}
          onPress={() => { tap(); setCategory('services'); }}
          style={({ pressed }) => [
            styles.catCard,
            { backgroundColor: c.tealSurface, borderColor: c.tealBorder, transform: [{ scale: pressed ? 0.98 : 1 }] },
          ]}
        >
          <View style={[styles.catIcon, { backgroundColor: c.teal }]}>
            <MaterialCommunityIcons name="storefront-outline" size={32} color={c.tealForeground} />
          </View>
          <View style={{ flex: 1, flexShrink: 1 }}>
            <Text style={[styles.catTitle, { color: c.deep, fontSize: fs(20) }]}>{f('savedServicesCat')}</Text>
            <Text style={[styles.catCount, { color: c.teal, fontSize: fs(15) }]}>
              {`${serviceItems.length} ${t('saved')}`}
            </Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={28} color={c.teal} />
        </Pressable>

        <Pressable
          testID="saved-cat-recipes"
          accessibilityRole="button"
          accessibilityLabel={`${f('savedRecipesCat')} (${recipeItems.length})`}
          onPress={() => { tap(); setCategory('recipes'); }}
          style={({ pressed }) => [
            styles.catCard,
            { backgroundColor: c.coralSurface, borderColor: c.coralBorder, transform: [{ scale: pressed ? 0.98 : 1 }] },
          ]}
        >
          <View style={[styles.catIcon, { backgroundColor: c.coral }]}>
            <MaterialCommunityIcons name="chef-hat" size={32} color={c.coralForeground} />
          </View>
          <View style={{ flex: 1, flexShrink: 1 }}>
            <Text style={[styles.catTitle, { color: c.deep, fontSize: fs(20) }]}>{f('savedRecipesCat')}</Text>
            <Text style={[styles.catCount, { color: c.coral, fontSize: fs(15) }]}>
              {`${recipeItems.length} ${t('saved')}`}
            </Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={28} color={c.coral} />
        </Pressable>
      </ScrollView>
    );
  }

  const isServices = category === 'services';

  return (
    <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={{ padding: 18, gap: 14, paddingBottom: bottom + 28 }}>
      <View style={styles.tabBar}>
        <Pressable
          testID="saved-tab-services"
          accessibilityRole="tab"
          accessibilityState={{ selected: isServices }}
          onPress={() => { tap(); setCategory('services'); }}
          style={[styles.tab, { backgroundColor: isServices ? c.teal : c.card, borderColor: c.teal }]}
        >
          <MaterialCommunityIcons name="storefront-outline" size={20} color={isServices ? c.tealForeground : c.teal} />
          <Text style={[styles.tabText, { color: isServices ? c.tealForeground : c.deep, fontSize: fs(15) }]}>
            {`${f('savedServicesCat')} (${serviceItems.length})`}
          </Text>
        </Pressable>
        <Pressable
          testID="saved-tab-recipes"
          accessibilityRole="tab"
          accessibilityState={{ selected: !isServices }}
          onPress={() => { tap(); setCategory('recipes'); }}
          style={[styles.tab, { backgroundColor: !isServices ? c.coral : c.card, borderColor: c.coral }]}
        >
          <MaterialCommunityIcons name="chef-hat" size={20} color={!isServices ? c.coralForeground : c.coral} />
          <Text style={[styles.tabText, { color: !isServices ? c.coralForeground : c.deep, fontSize: fs(15) }]}>
            {`${f('savedRecipesCat')} (${recipeItems.length})`}
          </Text>
        </Pressable>
      </View>

      {isServices ? (
        serviceItems.length === 0 ? (
          <View style={styles.empty}>
            <View style={[styles.emptyIcon, { backgroundColor: c.tealSurface }]}>
              <MaterialCommunityIcons name="bookmark-outline" size={44} color={c.teal} />
            </View>
            <Text style={[styles.title, { color: c.deep, fontSize: fs(22) }]}>{t('savedEmptyTitle')}</Text>
            <Text style={[styles.body, { color: c.mutedForeground, fontSize: fs(15), lineHeight: fs(22) }]}>{t('savedEmptyBody')}</Text>
            <BigButton testID="saved-empty-home" variant="teal" icon="home" label={f('browseServices')} onPress={() => router.navigate('/')} style={{ alignSelf: 'stretch' }} />
          </View>
        ) : (
          serviceItems.map((r) => (
            <View key={r.id} style={[styles.item, { backgroundColor: c.card, borderColor: c.tealBorder }]}>
              <BigButton testID={`saved-open-${r.id}`} variant="teal" icon={r.icon as IconName} label={r.name[lang]} sub={r.summary[lang]} onPress={() => router.push(`/resource/${r.id}`)} />
              <BigButton testID={`saved-remove-${r.id}`} variant="outline" icon="bookmark-remove-outline" label={t('unsave')} onPress={() => toggleSaved(r.id)} />
            </View>
          ))
        )
      ) : recipeItems.length === 0 ? (
        <View style={styles.empty}>
          <View style={[styles.emptyIcon, { backgroundColor: c.coralSurface }]}>
            <MaterialCommunityIcons name="chef-hat" size={44} color={c.coral} />
          </View>
          <Text style={[styles.title, { color: c.deep, fontSize: fs(22) }]}>{f('noSavedRecipesTitle')}</Text>
          <Text style={[styles.body, { color: c.mutedForeground, fontSize: fs(15), lineHeight: fs(22) }]}>{f('noSavedRecipesBody')}</Text>
          <BigButton testID="saved-browse-recipes" variant="coral" icon="chef-hat" label={f('browseRecipes')} onPress={() => router.push('/recipes')} style={{ alignSelf: 'stretch' }} />
        </View>
      ) : (
        recipeItems.map((r) => (
          <View key={r.id} style={[styles.item, { backgroundColor: c.card, borderColor: c.coralBorder }]}>
            <Pressable
              testID={`saved-recipe-open-${r.id}`}
              accessibilityRole="button"
              accessibilityLabel={r.name[lang]}
              onPress={() => { tap(); router.push({ pathname: '/recipe/[id]', params: { id: r.id } }); }}
              style={({ pressed }) => [styles.recipeRow, { opacity: pressed ? 0.88 : 1 }]}
            >
              <Image source={recipeImages[r.id]} style={styles.thumb} contentFit="cover" />
              <View style={{ flex: 1, flexShrink: 1, gap: 4 }}>
                <Text style={[styles.catTitle, { color: c.deep, fontSize: fs(18) }]}>{r.name[lang]}</Text>
                <Text style={[styles.catCount, { color: c.coral, fontSize: fs(14) }]}>
                  {`${f(`cuisine_${r.cuisine}` as FKey)} · ${r.servings} ${f('servings')} · ${r.minutes} ${f('minutes')}`}
                </Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={24} color={c.coral} />
            </Pressable>
            <BigButton testID={`saved-recipe-remove-${r.id}`} variant="outline" icon="bookmark-remove-outline" label={f('unsaveRecipe')} onPress={() => toggleSavedRecipe(r.id)} />
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  catPrompt: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  catCard: { flexDirection: 'row', alignItems: 'center', gap: 14, borderWidth: 2, borderRadius: 22, padding: 16, minHeight: 92 },
  catIcon: { width: 58, height: 58, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  catTitle: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  catCount: { fontFamily: 'Inter_600SemiBold', marginTop: 2 },
  tabBar: { flexDirection: 'row', gap: 10 },
  tab: { flex: 1, minHeight: 48, borderWidth: 2, borderRadius: 16, paddingHorizontal: 10, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  tabText: { fontFamily: 'Inter_700Bold', fontWeight: '700', flexShrink: 1 },
  empty: { alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  emptyIcon: { width: 88, height: 88, borderRadius: 44, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  title: { fontFamily: 'Inter_700Bold', fontWeight: '700', textAlign: 'center' },
  body: { fontFamily: 'Inter_400Regular', textAlign: 'center', marginBottom: 6 },
  item: { borderWidth: 1.5, borderRadius: 22, padding: 12, gap: 10 },
  recipeRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  thumb: { width: 68, height: 68, borderRadius: 14 },
});
