import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/context/AppContext';
import { resources } from '@/lib/data';
import { BigButton, IconName } from '@/components/ui';

export default function Saved() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { t, fs, lang, saved, toggleSaved } = useApp();
  const items = resources.filter((r) => saved.includes(r.id));
  const bottom = Platform.OS === 'web' ? 34 : insets.bottom;

  if (!items.length) {
    return (
      <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={[styles.empty, { flexGrow: 1, paddingBottom: bottom + 24 }]}>
        <View style={[styles.emptyIcon, { backgroundColor: c.secondary }]}>
          <MaterialCommunityIcons name="bookmark-outline" size={52} color={c.primary} />
        </View>
        <Text style={[styles.title, { color: c.deep, fontSize: fs(24) }]}>{t('savedEmptyTitle')}</Text>
        <Text style={[styles.body, { color: c.mutedForeground, fontSize: fs(18), lineHeight: fs(27) }]}>{t('savedEmptyBody')}</Text>
        <BigButton testID="saved-empty-home" icon="home" label={t('backHome')} onPress={() => router.back()} style={{ alignSelf: 'stretch' }} />
      </ScrollView>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={{ padding: 18, gap: 14, paddingBottom: bottom + 28 }}>
      {items.map((r) => (
        <View key={r.id} style={[styles.item, { backgroundColor: c.card, borderColor: c.border }]}>
          <BigButton testID={`saved-open-${r.id}`} icon={r.icon as IconName} label={r.name[lang]} sub={r.summary[lang]} onPress={() => router.push(`/resource/${r.id}`)} />
          <BigButton testID={`saved-remove-${r.id}`} variant="secondary" icon="bookmark-remove-outline" label={t('unsave')} onPress={() => toggleSaved(r.id)} />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 14 },
  emptyIcon: { width: 104, height: 104, borderRadius: 52, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  title: { fontFamily: 'Inter_700Bold', fontWeight: '700', textAlign: 'center' },
  body: { fontFamily: 'Inter_400Regular', textAlign: 'center', marginBottom: 8 },
  item: { borderWidth: 1.5, borderRadius: 24, padding: 12, gap: 10 },
});
