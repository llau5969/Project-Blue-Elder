import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEvent } from 'expo';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/context/AppContext';
import { FKey, ft } from '@/lib/features';
import { tutorialVideos } from '@/lib/tutorialVideos';
import { BigButton, Card, IconName, SectionTitle } from '@/components/ui';

const scenes: { k: FKey; icon: IconName }[] = [
  { k: 'scene1', icon: 'translate' },
  { k: 'scene2', icon: 'map-search-outline' },
  { k: 'scene3', icon: 'bell-ring-outline' },
  { k: 'scene4', icon: 'chef-hat' },
  { k: 'scene5', icon: 'phone-alert' },
  { k: 'scene6', icon: 'format-size' },
];

export default function Tutorial() {
  const { lang } = useApp();
  // Remount the player when language changes so the matching captioned video loads.
  return <TutorialInner key={lang} />;
}

function TutorialInner() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { fs, lang } = useApp();
  const f = (k: FKey) => ft(k, lang);
  const player = useVideoPlayer(tutorialVideos[lang], (p) => {
    p.loop = false;
    p.muted = true;
  });
  const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });
  const { status } = useEvent(player, 'statusChange', { status: player.status });
  const bottom = Platform.OS === 'web' ? 34 : insets.bottom;

  const replay = () => {
    try {
      player.currentTime = 0;
      player.play();
    } catch {}
  };

  return (
    <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={{ padding: 18, gap: 16, paddingBottom: bottom + 28 }}>
      <View style={[s.label, { backgroundColor: c.deep }]}>
        <MaterialCommunityIcons name="volume-off" size={24} color={c.accent} />
        <Text style={[s.p, { color: c.primaryForeground, fontSize: fs(17), lineHeight: fs(25) }]}>{f('silentLabel')}</Text>
      </View>
      <View style={[s.frame, { backgroundColor: c.deep, borderColor: c.primary }]}>
        <VideoView testID="tutorial-video" player={player} nativeControls contentFit="contain" style={s.video}
          accessibilityLabel={f('videoA11y')} allowsPictureInPicture={false} />
      </View>
      {status === 'error' && (
        <Text accessibilityRole="alert" style={[s.p, { color: c.destructive, fontSize: fs(17), fontFamily: 'Inter_600SemiBold' }]}>{f('videoError')}</Text>
      )}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        <BigButton testID="tutorial-play" icon={isPlaying ? 'pause' : 'play'} label={isPlaying ? f('pauseVideo') : f('play')}
          onPress={() => (isPlaying ? player.pause() : player.play())} style={{ flexGrow: 1, flexBasis: 160 }} />
        <BigButton testID="tutorial-replay" variant="outline" icon="replay" label={f('replay')} onPress={replay} style={{ flexGrow: 1, flexBasis: 160 }} />
      </View>
      <Card>
        <SectionTitle icon="text-box-outline">{f('transcript')}</SectionTitle>
        <View style={{ gap: 12, marginTop: 8 }}>
          {scenes.map((sc, i) => (
            <View key={sc.k} testID={`transcript-${i + 1}`} style={s.row}>
              <View style={[s.badge, { backgroundColor: c.primary }]}>
                <MaterialCommunityIcons name={sc.icon} size={22} color={c.primaryForeground} />
              </View>
              <View style={{ flex: 1, flexShrink: 1 }}>
                <Text style={[s.time, { color: c.mutedForeground, fontSize: fs(14) }]}>{`0:${String(i * 4).padStart(2, '0')}–0:${String(i * 4 + 4).padStart(2, '0')}`}</Text>
                <Text style={[s.p, { color: c.foreground, fontSize: fs(18), lineHeight: fs(27) }]}>{f(sc.k)}</Text>
              </View>
            </View>
          ))}
        </View>
      </Card>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  label: { flexDirection: 'row', gap: 10, padding: 14, borderRadius: 18, alignItems: 'center' },
  p: { fontFamily: 'Inter_400Regular', flexShrink: 1 },
  frame: { borderRadius: 24, borderWidth: 2, overflow: 'hidden', alignItems: 'center' },
  video: { width: '100%', aspectRatio: 2 / 3, maxHeight: 520 },
  row: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  badge: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  time: { fontFamily: 'Inter_600SemiBold', letterSpacing: 0.5 },
});
