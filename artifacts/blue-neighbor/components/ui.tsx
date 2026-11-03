import React from 'react';
import { Alert, Linking, Platform, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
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

type Variant = 'primary' | 'secondary' | 'outline';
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
  variant?: Variant;
  testID?: string;
  style?: ViewStyle;
}) {
  const c = useColors();
  const { fs } = useApp();
  const bg = variant === 'primary' ? c.primary : variant === 'secondary' ? c.secondary : c.card;
  const fg = variant === 'primary' ? c.primaryForeground : c.secondaryForeground;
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
      <View style={[styles.btnIcon, { backgroundColor: variant === 'primary' ? c.deep : c.accent }]}>
        <MaterialCommunityIcons name={icon} size={26} color={variant === 'primary' ? c.primaryForeground : c.primary} />
      </View>
      <View style={{ flex: 1 }}>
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
      <Text style={[styles.secText, { color: c.deep, fontSize: fs(21) }]}>{children}</Text>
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

const styles = StyleSheet.create({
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
