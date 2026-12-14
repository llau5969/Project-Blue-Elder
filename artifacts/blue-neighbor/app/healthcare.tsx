import React, { useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { hg } from '@/lib/healthGuideCopy';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/context/AppContext';
import { EXPRESSCARE_URL, HH_APPOINTMENTS, HH_APPOINTMENTS_DISPLAY, HH_GET_CARE_URL } from '@/lib/data';
import { BigButton, Card, EmergencyModal, SectionTitle, useOpenLink } from '@/components/ui';

export default function Healthcare() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { t, fs, lang } = useApp();
  const open = useOpenLink();
  const [sosOpen, setSosOpen] = useState(false);
  const bottom = Platform.OS === 'web' ? 34 : insets.bottom;
  const body = { color: c.foreground, fontSize: fs(15), lineHeight: fs(22) };

  return (
    <>
      <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={{ padding: 16, gap: 14, paddingBottom: bottom + 28 }}>
        <View style={[styles.warn, { backgroundColor: c.card, borderColor: c.destructive, padding: 12 }]}>
          <MaterialCommunityIcons name="alert-circle" size={22} color={c.destructive} style={{ marginTop: 1 }} />
          <Text style={[styles.p, { flex: 1, color: c.deep, fontFamily: 'Inter_600SemiBold', fontSize: fs(15), lineHeight: fs(21) }]}>
            {t('hcEmergency')}
          </Text>
        </View>
        <BigButton testID="hc-sos" variant="danger" icon="phone-alert" label={t('sos')} sub={t('sosSub')} onPress={() => setSosOpen(true)} />

        <Text style={[styles.p, { color: c.mutedForeground, fontSize: fs(14), lineHeight: fs(20) }]}>{t('hcIntro')}</Text>

        <BigButton testID="hc-health-guide" variant="plum" icon="book-open-variant" label={hg('linkTitle', lang)} sub={hg('linkSub', lang)} onPress={() => router.push('/health-guide')} />

        <Card>
          <SectionTitle icon="calendar-clock">{t('hcApptTitle')}</SectionTitle>
          <Text style={[styles.p, body]}>{t('hcApptBody')}</Text>
          <View style={{ gap: 12, marginTop: 14 }}>
            <BigButton
              testID="hc-call-appointments"
              icon="phone"
              label={t('hcApptLabel')}
              sub={`${HH_APPOINTMENTS_DISPLAY} (1-844-NYC-4NYC)`}
              onPress={() => open(`tel:${HH_APPOINTMENTS}`, HH_APPOINTMENTS_DISPLAY)}
            />
            <BigButton
              testID="hc-get-care"
              variant="outline"
              icon="web"
              label={t('hcSite')}
              sub={t('englishSite')}
              onPress={() => open(HH_GET_CARE_URL)}
            />
          </View>
        </Card>

        <Card>
          <SectionTitle icon="video-outline">{t('hcVideoTitle')}</SectionTitle>
          <Text style={[styles.p, body]}>{t('hcVideoBody')}</Text>
          {t('hcVideoNotes')
            .split('|')
            .map((n) => (
              <View key={n} style={styles.li}>
                <MaterialCommunityIcons name="information-outline" size={24} color={c.primary} style={{ marginTop: 2 }} />
                <Text style={[styles.p, body, { flex: 1 }]}>{n}</Text>
              </View>
            ))}
          <BigButton
            testID="hc-expresscare"
            icon="video"
            label={t('hcVideoLabel')}
            sub={t('hcVideoSub')}
            onPress={() => open(EXPRESSCARE_URL)}
            style={{ marginTop: 14 }}
          />
        </Card>

        <Text style={[styles.p, { color: c.mutedForeground, fontSize: fs(15), lineHeight: fs(22), textAlign: 'center' }]}>
          {t('disclaimer')}
        </Text>
      </ScrollView>
      <EmergencyModal visible={sosOpen} onClose={() => setSosOpen(false)} />
    </>
  );
}

const styles = StyleSheet.create({
  p: { fontFamily: 'Inter_400Regular' },
  li: { flexDirection: 'row', gap: 12, marginTop: 10, alignItems: 'flex-start' },
  warn: { flexDirection: 'row', gap: 12, padding: 16, borderRadius: 18, borderWidth: 2, alignItems: 'flex-start' },
});
