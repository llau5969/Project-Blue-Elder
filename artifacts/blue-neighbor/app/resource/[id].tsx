import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/context/AppContext';
import { formatPhone, resources } from '@/lib/data';
import { BigButton, Card, IconName, SectionTitle, useOpenLink } from '@/components/ui';

export default function ResourceDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { t, fs, lang, isSaved, toggleSaved } = useApp();
  const open = useOpenLink();
  const r = resources.find((x) => x.id === id);
  const bottom = Platform.OS === 'web' ? 34 : insets.bottom;

  if (!r) {
    return (
      <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={[styles.empty, { flexGrow: 1 }]}>
        <MaterialCommunityIcons name="map-marker-question" size={56} color={c.primary} />
        <Text style={[styles.h1, { color: c.deep, fontSize: fs(24), textAlign: 'center' }]}>{t('notFound')}</Text>
        <BigButton testID="not-found-home" icon="home" label={t('backHome')} onPress={() => router.replace('/')} />
      </ScrollView>
    );
  }
  const saved = isSaved(r.id);
  const body = { color: c.foreground, fontSize: fs(18), lineHeight: fs(28) };

  return (
    <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={{ padding: 18, gap: 18, paddingBottom: bottom + 28 }}>
      <View style={styles.head}>
        <View style={[styles.bigIcon, { backgroundColor: c.primary }]}>
          <MaterialCommunityIcons name={r.icon as IconName} size={40} color={c.primaryForeground} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.h1, { color: c.deep, fontSize: fs(26) }]}>{r.name[lang]}</Text>
          <Text style={[styles.prov, { color: c.mutedForeground, fontSize: fs(16) }]}>{r.provider[lang]}</Text>
        </View>
      </View>

      <BigButton
        testID="save-toggle"
        variant={saved ? 'secondary' : 'outline'}
        icon={saved ? 'bookmark-check' : 'bookmark-plus-outline'}
        label={saved ? t('unsave') : t('save')}
        sub={saved ? t('saved') : undefined}
        onPress={() => toggleSaved(r.id)}
      />

      <Card>
        <SectionTitle icon="information-outline">{t('about')}</SectionTitle>
        <Text style={[styles.p, { color: c.foreground, fontSize: fs(15), lineHeight: fs(22) }]}>{r.description[lang]}</Text>
      </Card>

      <Card>
        <SectionTitle icon="account-check-outline">{t('eligibility')}</SectionTitle>
        {r.eligibility[lang].map((e) => (
          <View key={e} style={styles.li}>
            <MaterialCommunityIcons name="check-circle" size={24} color={c.primary} style={{ marginTop: 2 }} />
            <Text style={[styles.p, body, { flex: 1 }]}>{e}</Text>
          </View>
        ))}
      </Card>

      <Card>
        <SectionTitle icon="shoe-print">{t('howTo')}</SectionTitle>
        {r.howTo[lang].map((e, i) => (
          <View key={e} style={styles.li}>
            <View style={[styles.stepDot, { backgroundColor: c.secondary }]}>
              <Text style={{ color: c.primary, fontFamily: 'Inter_700Bold', fontSize: fs(16) }}>{i + 1}</Text>
            </View>
            <Text style={[styles.p, body, { flex: 1 }]}>{e}</Text>
          </View>
        ))}
      </Card>

      <View style={{ gap: 12 }}>
        <BigButton testID="open-site" icon="web" label={t('openSite')} sub={t('englishSite')} onPress={() => open(r.url)} />
        {r.phone ? (
          <BigButton
            testID="call-phone"
            variant="secondary"
            icon="phone"
            label={`${t('call')} ${formatPhone(r.phone)}`}
            sub={r.phoneLabel?.[lang]}
            onPress={() => open(`tel:${r.phone}`, formatPhone(r.phone!))}
          />
        ) : null}
        {r.address ? (
          <BigButton
            testID="open-map"
            variant="secondary"
            icon="map-marker"
            label={t('map')}
            sub={r.address}
            onPress={() => {
              const q = encodeURIComponent(r.address!);
              const url = Platform.OS === 'ios' ? `https://maps.apple.com/?q=${q}` : `https://www.google.com/maps/search/?api=1&query=${q}`;
              open(url, r.address);
            }}
          />
        ) : null}
      </View>

      {r.extraLinks?.length ? (
        <View style={{ gap: 12 }}>
          <SectionTitle icon="link-variant">{t('related')}</SectionTitle>
          {r.extraLinks.map((l) => (
            <BigButton key={l.url} testID={`extra-link-${l.url}`} variant="outline" icon="open-in-new" label={l.label[lang]} onPress={() => open(l.url)} />
          ))}
        </View>
      ) : null}

      <View style={[styles.notice, { backgroundColor: c.muted, borderColor: c.border, padding: 12 }]}>
        <MaterialCommunityIcons name="shield-check-outline" size={20} color={c.primary} />
        <Text style={{ flex: 1, color: c.mutedForeground, fontSize: fs(13), lineHeight: fs(19), fontFamily: 'Inter_500Medium' }}>
          {t('confirmNote')}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  empty: { flex: 1, alignItems: 'stretch', justifyContent: 'center', padding: 24, gap: 18 },
  head: { flexDirection: 'row', gap: 16, alignItems: 'center' },
  bigIcon: { width: 76, height: 76, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  h1: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  prov: { fontFamily: 'Inter_500Medium', marginTop: 4 },
  p: { fontFamily: 'Inter_400Regular' },
  li: { flexDirection: 'row', gap: 12, marginTop: 8, alignItems: 'flex-start' },
  stepDot: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  notice: { flexDirection: 'row', gap: 12, padding: 16, borderRadius: 18, borderWidth: 1, alignItems: 'center' },
});
