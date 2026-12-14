import React from 'react';
import { Alert, Linking, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/context/AppContext';

export type IconName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];

export function tap() {
  if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
}

export function useOpenLink() {
  const { t } = useApp();
  return async (url: string, fallback?: string) => {
    tap();
    try {
      await Linking.openURL(url);
    } catch {
      const msg = `${t('linkErrorBody')}\n${fallback ?? url}`;
      if (Platform.OS === 'web') window.alert(`${t('linkError')}\n${msg}`);
      else Alert.alert(t('linkError'), msg, [{ text: t('ok') }]);
    }
  };
}

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger' | 'pantry' | 'provider' | 'teal' | 'coral' | 'plum' | 'indigo' | 'berry';
export function BigButton({
  icon,
  label,
  sub,
  onPress,
  variant = 'primary',
  testID,
  style,
}: {
  icon: IconName;
  label: string;
  sub?: string;
  onPress: () => void;
  variant?: ButtonVariant;
  testID?: string;
  style?: ViewStyle;
}) {
  const c = useColors();
  const { fs } = useApp();
  const semantic =
    variant === 'pantry' ? { bg: c.pantry, fg: c.pantryForeground, iconBg: c.pantryIconBg, icon: c.pantryIconFg }
    : variant === 'provider' ? { bg: c.provider, fg: c.providerForeground, iconBg: c.providerIconBg, icon: c.providerIconFg }
    : variant === 'teal' ? { bg: c.teal, fg: c.tealForeground, iconBg: c.tealIconBg, icon: c.tealIconFg }
    : variant === 'coral' ? { bg: c.coral, fg: c.coralForeground, iconBg: c.coralIconBg, icon: c.coralIconFg }
    : variant === 'plum' ? { bg: c.plum, fg: c.plumForeground, iconBg: c.plumIconBg, icon: c.plumIconFg }
    : variant === 'indigo' ? { bg: c.indigo, fg: c.indigoForeground, iconBg: c.indigoIconBg, icon: c.indigoIconFg }
    : variant === 'berry' ? { bg: c.berry, fg: c.berryForeground, iconBg: c.berryIconBg, icon: c.berryIconFg }
    : null;
  const bg = semantic ? semantic.bg : variant === 'primary' ? c.primary : variant === 'secondary' ? c.secondary : variant === 'danger' ? c.destructive : c.card;
  const fg = semantic ? semantic.fg : variant === 'primary' ? c.primaryForeground : variant === 'danger' ? c.destructiveForeground : c.secondaryForeground;
  const iconBg = semantic ? semantic.iconBg : variant === 'primary' ? c.primaryIconBg : variant === 'danger' ? c.destructiveSurface : variant === 'secondary' ? c.primary : c.secondary;
  const iconFg = semantic ? semantic.icon : variant === 'primary' ? c.primaryIconFg : variant === 'danger' ? c.destructive : variant === 'secondary' ? c.primaryForeground : c.primary;
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={sub ? `${label}, ${sub}` : label}
      onPress={() => {
        tap();
        onPress();
      }}
      style={({ pressed }) => [
        styles.btn,
        {
          backgroundColor: bg,
          borderColor: variant === 'outline' ? c.primary : bg,
          transform: [{ scale: pressed ? 0.98 : 1 }],
          opacity: pressed ? 0.9 : 1,
        },
        style,
      ]}
    >
      <View style={[styles.btnIcon, { backgroundColor: iconBg }]}>
        <MaterialCommunityIcons name={icon} size={26} color={iconFg} />
      </View>
      <View style={{ flex: 1, flexShrink: 1 }}>
        <Text style={[styles.btnLabel, { color: fg, fontSize: fs(19) }]}>{label}</Text>
        {sub ? <Text style={[styles.btnSub, { color: fg, fontSize: fs(16) }]}>{sub}</Text> : null}
      </View>
    </Pressable>
  );
}

export function SectionTitle({ icon, children }: { icon: IconName; children: string }) {
  const c = useColors();
  const { fs } = useApp();
  return (
    <View style={styles.secRow}>
      <MaterialCommunityIcons name={icon} size={24} color={c.primary} />
      <Text style={[styles.secText, { color: c.deep, fontSize: fs(21), flex: 1, flexShrink: 1 }]}>{children}</Text>
    </View>
  );
}

export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  const c = useColors();
  return (
    <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border, borderRadius: c.radius }, style]}>
      {children}
    </View>
  );
}

export function EmergencyModal({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const c = useColors();
  const { t, fs } = useApp();
  const open = useOpenLink();
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <View style={styles.backdrop}>
        <Pressable
          testID="sos-backdrop"
          accessibilityRole="button"
          accessibilityLabel={t('cancel')}
          onPress={onClose}
          style={StyleSheet.absoluteFill}
        />
        <View
          accessibilityViewIsModal
          style={[styles.sheet, { backgroundColor: c.card, borderColor: c.destructive }]}
        >
          <ScrollView contentContainerStyle={{ padding: 20, gap: 14 }}>
            <View style={styles.secRow}>
              <View style={[styles.btnIcon, { backgroundColor: c.destructive }]}>
                <MaterialCommunityIcons name="phone-alert" size={26} color={c.destructiveForeground} />
              </View>
              <Text accessibilityRole="header" style={[styles.btnLabel, { color: c.destructive, fontSize: fs(26), flex: 1 }]}>
                {t('sosTitle')}
              </Text>
            </View>
            <Text style={{ fontFamily: 'Inter_500Medium', color: c.foreground, fontSize: fs(18), lineHeight: fs(27) }}>{t('sosBody')}</Text>
            <View style={[styles.manual, { backgroundColor: c.muted, borderColor: c.border }]}>
              <MaterialCommunityIcons name="information-outline" size={22} color={c.primary} style={{ marginTop: 2 }} />
              <Text style={{ flex: 1, fontFamily: 'Inter_400Regular', color: c.deep, fontSize: fs(16), lineHeight: fs(24) }}>{t('sosManual')}</Text>
            </View>
            {Platform.OS === 'web' ? (
              <Text testID="sos-web-note" style={{ fontFamily: 'Inter_700Bold', color: c.deep, fontSize: fs(18), lineHeight: fs(26) }}>
                {t('sosWeb')}
              </Text>
            ) : null}
            <BigButton
              testID="sos-call-911"
              variant="danger"
              icon="phone"
              label={t('call911')}
              onPress={() => {
                onClose();
                open('tel:911', '9-1-1');
              }}
            />
            <BigButton testID="sos-cancel" variant="outline" icon="close" label={t('cancel')} onPress={onClose} />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(11,37,69,0.55)', justifyContent: 'center', padding: 16 },
  sheet: { borderWidth: 3, borderRadius: 28, maxHeight: '92%', width: '100%', maxWidth: 520, alignSelf: 'center', overflow: 'hidden' },
  manual: { flexDirection: 'row', gap: 10, padding: 14, borderRadius: 16, borderWidth: 1 },
  btn: {
    minHeight: 72,
    borderRadius: 20,
    borderWidth: 2,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  btnIcon: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  btnLabel: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  btnSub: { fontFamily: 'Inter_500Medium', marginTop: 2, opacity: 0.9 },
  secRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  secText: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  card: { borderWidth: 1.5, padding: 18 },
});
