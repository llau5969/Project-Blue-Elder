import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, AppState, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Image } from 'expo-image';
import { Href, router, useFocusEffect } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AudioModule,
  AudioPlayer,
  RecordingPresets,
  createAudioPlayer,
  setAudioModeAsync,
  useAudioRecorder,
} from 'expo-audio';
import * as FileSystem from 'expo-file-system/legacy';
import { askBlueNeighbor, setBaseUrl, speakBlueNeighbor } from '@workspace/api-client-react';
import { getAssistantAction } from '@workspace/assistant-shared';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/context/AppContext';
import { at, AKey } from '@/lib/assistantCopy';
import { BigButton, EmergencyModal, IconName, tap, useOpenLink } from '@/components/ui';

setBaseUrl(`https://${process.env.EXPO_PUBLIC_DOMAIN}`);

const MAX_SECONDS = 20;
const MAX_CHARS = 1000;
const MAX_AUDIO_BYTES = 2_250_000;
const MAX_BASE64_LENGTH = 3_000_000;

type Phase = 'ready' | 'listening' | 'busy' | 'responded' | 'error';
type Reply = { heard: string; reply: string; navigateTo: string | null; actions: string[] };

function mimeFromUri(uri: string): string {
  const ext = uri.split('?')[0].split('.').pop()?.toLowerCase() ?? '';
  if (ext === 'm4a' || ext === 'mp4' || ext === 'aac') return 'audio/mp4';
  if (ext === 'webm') return 'audio/webm';
  if (ext === 'wav') return 'audio/wav';
  if (ext === '3gp') return 'audio/3gpp';
  if (ext === 'caf') return 'audio/x-caf';
  if (ext === 'ogg') return 'audio/ogg';
  return 'audio/mp4';
}

async function readRecording(uri: string): Promise<{ base64: string; mime: string }> {
  if (Platform.OS === 'web') {
    const blob = await (await fetch(uri)).blob();
    const dataUrl: string = await new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result));
      r.onerror = () => reject(r.error);
      r.readAsDataURL(blob);
    });
    const base64 = dataUrl.slice(dataUrl.indexOf(',') + 1);
    return { base64, mime: (blob.type || 'audio/webm').split(';')[0] };
  }
  const base64 = await FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.Base64 });
  return { base64, mime: mimeFromUri(uri) };
}

function deleteFile(uri: string | null | undefined) {
  if (!uri) return;
  if (Platform.OS === 'web') {
    if (uri.startsWith('blob:')) URL.revokeObjectURL(uri);
    return;
  }
  FileSystem.deleteAsync(uri, { idempotent: true }).catch(() => {});
}

export default function Assistant() {
  const c = useColors();
  const { fs, lang } = useApp();
  const insets = useSafeAreaInsets();
  const open = useOpenLink();
  const L = (k: AKey) => at(k, lang);

  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const askCtl = useRef<AbortController | null>(null);
  const speakCtl = useRef<AbortController | null>(null);
  const speechGen = useRef(0);
  const phaseRef = useRef<Phase>('ready');
  const navigated = useRef(false);

  const [phase, setPhase] = useState<Phase>('ready');
  const [notice, setNotice] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [result, setResult] = useState<Reply | null>(null);
  const [lastAsk, setLastAsk] = useState<{ text?: string } | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [audio, setAudio] = useState<'idle' | 'loading' | 'playing'>('idle');
  const [sosOpen, setSosOpen] = useState(false);
  phaseRef.current = phase;

  const gen = useRef(0);
  const lock = useRef(false);
  const recording = useRef(false);
  const preparing = useRef(false);
  const mounted = useRef(true);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const player = useRef<AudioPlayer | null>(null);
  const replyFile = useRef<string | null>(null);

  const clearTimer = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  };

  const stopPlayback = useCallback(() => {
    speechGen.current += 1;
    speakCtl.current?.abort();
    speakCtl.current = null;
    try {
      player.current?.pause();
      player.current?.remove();
    } catch {}
    player.current = null;
    deleteFile(replyFile.current);
    replyFile.current = null;
    if (mounted.current) setAudio('idle');
  }, []);

  const recorderRef = useRef(recorder);
  recorderRef.current = recorder;

  // Stops the mic and returns the file uri (or null). Never sends.
  const stopMic = useCallback(async (): Promise<string | null> => {
    clearTimer();
    if (!recording.current) return null;
    recording.current = false;
    try {
      await recorderRef.current.stop();
    } catch {}
    setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true }).catch(() => {});
    return recorderRef.current.uri ?? null;
  }, []);

  const cancelAll = useCallback(() => {
    gen.current += 1;
    lock.current = false;
    askCtl.current?.abort();
    askCtl.current = null;
    stopMic().then((uri) => deleteFile(uri)).catch(() => {});
    stopPlayback();
  }, [stopMic, stopPlayback]);

  useEffect(() => {
    mounted.current = true;
    const background = AppState.addEventListener('change', (state) => {
      if (state !== 'active') {
        cancelAll();
        setPhase((p) => p === 'busy' || p === 'listening' ? 'ready' : p);
      }
    });
    return () => {
      mounted.current = false;
      background.remove();
      cancelAll();
    };
  }, [cancelAll]);

  // Stop everything when the screen loses focus (e.g. another screen pushed).
  useFocusEffect(
    useCallback(() => {
      return () => {
        const p = phaseRef.current;
        cancelAll();
        if (!navigated.current && (p === 'busy' || p === 'listening')) {
          setPhase('ready');
          setElapsed(0);
        }
        navigated.current = false;
      };
    }, [cancelAll, stopPlayback]),
  );

  const handleReply = (res: Reply) => {
    setResult(res);
    setPhase('responded');
    if (res.navigateTo) {
      const action = getAssistantAction(res.navigateTo);
      if (action && action.kind === 'screen' && action.route) {
        navigated.current = true;
        router.push(action.route as Href);
      }
    }
  };

  const send = async (payload: { text?: string; audioBase64?: string; audioMime?: string }) => {
    const g = ++gen.current;
    setPhase('busy');
    setNotice(null);
    setResult(null);
    askCtl.current?.abort();
    const ctl = new AbortController();
    askCtl.current = ctl;
    try {
      const res = (await askBlueNeighbor({ language: lang, ...payload }, { signal: ctl.signal })) as Reply;
      if (g !== gen.current || !mounted.current) return;
      handleReply(res);
    } catch {
      if (g !== gen.current || !mounted.current) return;
      setPhase('error');
      setNotice(L('netError'));
    } finally {
      if (askCtl.current === ctl) askCtl.current = null;
      if (g === gen.current) lock.current = false;
    }
  };

  const sendText = () => {
    const q = text.trim().slice(0, MAX_CHARS);
    if (!q || lock.current || recording.current) return;
    lock.current = true;
    tap();
    stopPlayback();
    setLastAsk({ text: q });
    send({ text: q });
  };

  const startRecording = async () => {
    if (lock.current || recording.current || preparing.current) return;
    preparing.current = true;
    lock.current = true;
    tap();
    stopPlayback();
    setNotice(null);
    const g = ++gen.current;
    try {
      if (Platform.OS === 'web' && (typeof navigator === 'undefined' || !navigator.mediaDevices || typeof MediaRecorder === 'undefined')) {
        setPhase('error');
        setNotice(L('micUnsupported'));
        lock.current = false;
        return;
      }
      const perm = await AudioModule.requestRecordingPermissionsAsync();
      if (g !== gen.current || !mounted.current) return;
      if (!perm.granted) {
        setPhase('error');
        setNotice(L('micDenied'));
        lock.current = false;
        return;
      }
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      await recorderRef.current.prepareToRecordAsync();
      if (g !== gen.current || !mounted.current) {
        // A prepared web recorder already owns a microphone stream. Start and
        // immediately discard it so Expo's stop event releases all its tracks.
        recorderRef.current.record();
        recording.current = true;
        deleteFile(await stopMic());
        return;
      }
      recorderRef.current.record();
      recording.current = true;
      setElapsed(0);
      setPhase('listening');
      const started = Date.now();
      timer.current = setInterval(() => {
        const s = Math.floor((Date.now() - started) / 1000);
        setElapsed(Math.min(s, MAX_SECONDS));
        if (s >= MAX_SECONDS) stopAndSend();
      }, 250);
    } catch {
      recording.current = false;
      clearTimer();
      if (g !== gen.current || !mounted.current) return;
      setPhase('error');
      setNotice(L('micUnsupported'));
    } finally {
      preparing.current = false;
      if (!recording.current && g === gen.current) lock.current = false;
    }
  };

  const stopAndSendRef = useRef<() => void>(() => {});
  const stopAndSend = () => stopAndSendRef.current();
  stopAndSendRef.current = async () => {
    if (!recording.current) return;
    tap();
    const g = gen.current;
    const uri = await stopMic();
    if (g !== gen.current || !mounted.current) {
      deleteFile(uri);
      return;
    }
    if (!uri) {
      setPhase('error');
      setNotice(L('micUnsupported'));
      lock.current = false;
      return;
    }
    try {
      setPhase('busy');
      const { base64, mime } = await readRecording(uri);
      deleteFile(uri);
      if (g !== gen.current || !mounted.current) return;
      const padding = base64.endsWith('==') ? 2 : base64.endsWith('=') ? 1 : 0;
      const bytes = (base64.length * 3) / 4 - padding;
      if (bytes > MAX_AUDIO_BYTES || base64.length > MAX_BASE64_LENGTH) {
        setPhase('error');
        setNotice(L('tooLong'));
        lock.current = false;
        return;
      }
      setLastAsk({});
      await send({ audioBase64: base64, audioMime: mime });
    } catch {
      deleteFile(uri);
      if (g !== gen.current || !mounted.current) return;
      setPhase('error');
      setNotice(L('micUnsupported'));
      lock.current = false;
    }
  };

  const cancelRecording = () => {
    tap();
    cancelAll();
    setPhase(result ? 'responded' : 'ready');
    setElapsed(0);
  };

  const retry = () => {
    if (lastAsk?.text) {
      if (lock.current) return;
      lock.current = true;
      send({ text: lastAsk.text });
    } else {
      setPhase('ready');
      setNotice(null);
    }
  };

  const listen = async () => {
    if (!result?.reply) return;
    if (audio !== 'idle') {
      stopPlayback();
      return;
    }
    tap();
    stopPlayback();
    const sg = speechGen.current;
    const g = gen.current;
    const alive = () => sg === speechGen.current && g === gen.current && mounted.current && !recording.current;
    const ctl = new AbortController();
    speakCtl.current = ctl;
    setAudio('loading');
    setNotice(null);
    const fail = () => {
      if (sg !== speechGen.current) return;
      stopPlayback();
      if (mounted.current) setNotice(L('audioError'));
    };
    try {
      const res = (await speakBlueNeighbor({ language: lang, text: result.reply }, { signal: ctl.signal })) as {
        audioBase64: string;
        audioMime: string;
      };
      if (!alive()) return;
      let uri: string;
      if (Platform.OS === 'web') {
        uri = `data:${res.audioMime || 'audio/wav'};base64,${res.audioBase64}`;
      } else {
        uri = `${FileSystem.cacheDirectory}bn-reply-${Date.now()}.wav`;
        await FileSystem.writeAsStringAsync(uri, res.audioBase64, { encoding: FileSystem.EncodingType.Base64 });
        if (!alive()) {
          deleteFile(uri);
          return;
        }
        replyFile.current = uri;
      }
      await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true }).catch(() => {});
      if (!alive()) return;
      const p = createAudioPlayer({ uri });
      player.current = p;
      p.addListener('playbackStatusUpdate', (st) => {
        if (player.current !== p) return;
        const state = String(st.playbackState ?? '').toLowerCase();
        if (state === 'error' || state === 'failed') fail();
        else if (st.didJustFinish) stopPlayback();
      });
      // play() is typed void, but some web builds return a promise that may reject (autoplay/decoding).
      const maybe = (p.play as () => unknown)();
      if (maybe && typeof (maybe as Promise<void>).catch === 'function') (maybe as Promise<void>).catch(fail);
      setAudio('playing');
    } catch {
      fail();
    } finally {
      if (speakCtl.current === ctl) speakCtl.current = null;
    }
  };

  const statusIcon: Record<Phase, IconName> = {
    ready: 'check-circle-outline',
    listening: 'microphone',
    busy: 'dots-horizontal-circle-outline',
    responded: 'message-reply-text-outline',
    error: 'alert-circle-outline',
  };
  const isRec = phase === 'listening';
  const isBusy = phase === 'busy';
  const actions = (result?.actions ?? [])
    .map((id) => ({ id, a: getAssistantAction(id) }))
    .filter((x): x is { id: string; a: NonNullable<ReturnType<typeof getAssistantAction>> } => !!x.a);
  const bottom = Platform.OS === 'web' ? 34 : insets.bottom;

  const body = { fontFamily: 'Inter_500Medium', color: c.foreground, fontSize: fs(17), lineHeight: fs(26) } as const;

  return (
    <>
      <ScrollView
        testID="assistant-screen"
        style={{ backgroundColor: c.background }}
        contentContainerStyle={{ padding: 18, gap: 16, paddingBottom: bottom + 32 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.hello, { backgroundColor: c.deep }]}>
          <View style={styles.row}>
            <Image source={require('@/assets/images/icon.png')} style={styles.avatar} contentFit="cover" accessibilityIgnoresInvertColors />
            <Text accessibilityRole="header" style={[styles.h1, { color: c.primaryForeground, fontSize: fs(24), lineHeight: fs(31) }]}>
              {L('title')}
            </Text>
          </View>
          <Text style={{ fontFamily: 'Inter_500Medium', color: c.secondary, fontSize: fs(15), lineHeight: fs(21) }}>{L('intro')}</Text>
        </View>

        <View testID="assistant-privacy" style={[styles.note, { backgroundColor: c.secondary, borderColor: c.border, padding: 12 }]}>
          <MaterialCommunityIcons name="shield-lock-outline" size={20} color={c.primary} style={{ marginTop: 1 }} />
          <View style={{ flex: 1, gap: 5 }}>
            <Text style={{ fontFamily: 'Inter_600SemiBold', color: c.deep, fontSize: fs(14), lineHeight: fs(20) }}>{L('notClinician')}</Text>
            <Text style={{ fontFamily: 'Inter_400Regular', color: c.mutedForeground, fontSize: fs(13), lineHeight: fs(19) }}>{L('privacy')}</Text>
          </View>
        </View>

        <View
          testID="assistant-status"
          accessibilityLiveRegion="polite"
          accessibilityRole="text"
          style={[styles.status, { backgroundColor: phase === 'error' ? c.destructiveSurface : c.card, borderColor: phase === 'error' ? c.destructive : c.primary }]}
        >
          {isBusy ? (
            <ActivityIndicator color={c.primary} />
          ) : (
            <MaterialCommunityIcons name={statusIcon[phase]} size={26} color={phase === 'error' ? c.destructive : c.primary} />
          )}
          <Text style={[styles.statusText, { color: phase === 'error' ? c.destructive : c.deep, fontSize: fs(19) }]}>
            {L(phase)}
            {isRec ? `  ${elapsed} / ${MAX_SECONDS} ${L('seconds')}` : ''}
          </Text>
        </View>

        {notice ? (
          <View testID="assistant-notice" style={[styles.note, { backgroundColor: c.card, borderColor: c.destructive }]}>
            <MaterialCommunityIcons name="information-outline" size={24} color={c.destructive} />
            <View style={{ flex: 1, gap: 10 }}>
              <Text style={body}>{notice}</Text>
              {phase === 'error' ? (
                <Pressable testID="assistant-retry" accessibilityRole="button" onPress={retry} style={[styles.small, { borderColor: c.primary }]}>
                  <MaterialCommunityIcons name="refresh" size={22} color={c.primary} />
                  <Text style={[styles.smallText, { color: c.primary, fontSize: fs(17) }]}>{L('retry')}</Text>
                </Pressable>
              ) : null}
            </View>
          </View>
        ) : null}

        {isRec ? (
          <View style={{ gap: 12 }}>
            <View style={[styles.meter, { backgroundColor: c.secondary }]}>
              <View style={[styles.meterFill, { backgroundColor: c.primary, width: `${(elapsed / MAX_SECONDS) * 100}%` }]} />
            </View>
            <BigButton testID="assistant-stop-send" icon="send-circle" label={L('stopSend')} onPress={stopAndSend} />
            <BigButton testID="assistant-cancel" variant="outline" icon="close" label={L('cancel')} onPress={cancelRecording} />
          </View>
        ) : (
          <Pressable
            testID="assistant-speak"
            accessibilityRole="button"
            accessibilityLabel={`${L('tapToSpeak')}. ${L('speakHint')}`}
            accessibilityState={{ disabled: isBusy }}
            disabled={isBusy}
            onPress={startRecording}
            style={({ pressed }) => [
              styles.mic,
              { backgroundColor: c.primary, opacity: isBusy ? 0.5 : pressed ? 0.9 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] },
            ]}
          >
            <View style={[styles.micIcon, { backgroundColor: c.deep }]}>
              <MaterialCommunityIcons name="microphone" size={40} color={c.primaryForeground} />
            </View>
            <Text style={[styles.h1, { color: c.primaryForeground, fontSize: fs(24), textAlign: 'center' }]}>{L('tapToSpeak')}</Text>
            <Text style={{ fontFamily: 'Inter_500Medium', color: c.secondary, fontSize: fs(16), lineHeight: fs(23), textAlign: 'center' }}>
              {L('speakHint')}
            </Text>
          </Pressable>
        )}

        <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
          <Text nativeID="assistant-type-label" style={[styles.h2, { color: c.deep, fontSize: fs(20) }]}>{L('typeQuestion')}</Text>
          <TextInput
            testID="assistant-input"
            accessibilityLabel={L('typeQuestion')}
            accessibilityLabelledBy="assistant-type-label"
            value={text}
            onChangeText={(v) => setText(v.slice(0, MAX_CHARS))}
            maxLength={MAX_CHARS}
            multiline
            editable={!isRec}
            placeholder={L('typePlaceholder')}
            placeholderTextColor={c.mutedForeground}
            style={[styles.input, { borderColor: c.primary, color: c.foreground, backgroundColor: c.background, fontSize: fs(18), lineHeight: fs(26) }]}
          />
          <Text style={{ fontFamily: 'Inter_500Medium', color: c.mutedForeground, fontSize: fs(14), alignSelf: 'flex-end' }}>
            {`${text.length} / ${MAX_CHARS} ${L('chars')}`}
          </Text>
          <BigButton
            testID="assistant-send"
            icon="send"
            label={L('send')}
            onPress={sendText}
            style={{ opacity: !text.trim() || isBusy || isRec ? 0.5 : 1 }}
          />
        </View>

        <View testID="assistant-answer" style={[styles.card, { backgroundColor: c.card, borderColor: result ? c.primary : c.border }]}>
          {isBusy ? (
            <View style={{ gap: 10 }}>
              {[90, 100, 70].map((w) => (
                <View key={w} style={{ height: fs(16), width: `${w}%`, borderRadius: 8, backgroundColor: c.muted }} />
              ))}
            </View>
          ) : result ? (
            <View style={{ gap: 12 }}>
              {result.heard ? (
                <View style={{ gap: 4 }}>
                  <Text style={[styles.label, { color: c.mutedForeground, fontSize: fs(15) }]}>{L('youSaid')}</Text>
                  <Text testID="assistant-heard" style={[body, { color: c.mutedForeground }]}>{result.heard}</Text>
                </View>
              ) : null}
              <View style={styles.row}>
                <Image source={require('@/assets/images/icon.png')} style={styles.mini} contentFit="cover" />
                <Text style={[styles.label, { color: c.primary, fontSize: fs(15) }]}>{L('answer')}</Text>
              </View>
              <Text testID="assistant-reply" style={[body, { fontSize: fs(19), lineHeight: fs(29), color: c.deep }]}>{result.reply}</Text>
              <Pressable
                testID="assistant-listen"
                accessibilityRole="button"
                onPress={listen}
                style={({ pressed }) => [styles.small, { borderColor: c.primary, backgroundColor: pressed ? c.secondary : 'transparent' }]}
              >
                {audio === 'loading' ? (
                  <ActivityIndicator color={c.primary} />
                ) : (
                  <MaterialCommunityIcons name={audio === 'playing' ? 'stop-circle-outline' : 'volume-high'} size={24} color={c.primary} />
                )}
                <Text style={[styles.smallText, { color: c.primary, fontSize: fs(17) }]}>
                  {audio === 'idle' ? L('listen') : audio === 'loading' ? L('loadingAudio') : L('stopListen')}
                </Text>
              </Pressable>
            </View>
          ) : (
            <View style={[styles.row, { opacity: 0.8 }]}>
              <MaterialCommunityIcons name="message-text-outline" size={26} color={c.mutedForeground} />
              <Text style={[body, { color: c.mutedForeground, flex: 1 }]}>{L('empty')}</Text>
            </View>
          )}
        </View>

        {actions.length ? (
          <View style={{ gap: 12 }} testID="assistant-actions">
            {actions.map(({ id, a }) =>
              a.kind === 'screen' && a.route ? (
                <BigButton
                  key={id}
                  testID={`assistant-action-${id}`}
                  variant="secondary"
                  icon="arrow-right-circle"
                  label={a.labels[lang]}
                  sub={L('openScreen')}
                  onPress={() => router.push(a.route as Href)}
                />
              ) : a.kind === 'external' && a.url ? (
                <View key={id} style={{ gap: 6 }}>
                  <BigButton
                    testID={`assistant-action-${id}`}
                    variant="outline"
                    icon="open-in-new"
                    label={a.labels[lang]}
                    sub={L('outside')}
                    onPress={() => open(a.url as string)}
                  />
                  <Text style={{ fontFamily: 'Inter_400Regular', color: c.mutedForeground, fontSize: fs(15), lineHeight: fs(22), paddingHorizontal: 6 }}>
                    {L('outsideNote')}
                  </Text>
                </View>
              ) : a.kind === 'emergency' ? (
                <BigButton
                  key={id}
                  testID={`assistant-action-${id}`}
                  variant="danger"
                  icon="phone-alert"
                  label={a.labels[lang]}
                  onPress={() => setSosOpen(true)}
                />
              ) : null,
            )}
          </View>
        ) : null}

        <View testID="assistant-emergency" style={[styles.note, { backgroundColor: c.card, borderColor: c.destructive, borderWidth: 2 }]}>
          <MaterialCommunityIcons name="phone-alert" size={26} color={c.destructive} />
          <View style={{ flex: 1, gap: 10 }}>
            <Text style={[styles.h2, { color: c.destructive, fontSize: fs(20) }]}>{L('emergencyTitle')}</Text>
            <Text style={body}>{L('emergencyBody')}</Text>
            <BigButton testID="assistant-sos" variant="danger" icon="phone-alert" label={L('emergencyBtn')} onPress={() => setSosOpen(true)} />
          </View>
        </View>
      </ScrollView>
      <EmergencyModal visible={sosOpen} onClose={() => setSosOpen(false)} />
    </>
  );
}

const styles = StyleSheet.create({
  hello: { borderRadius: 26, padding: 18, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 56, height: 56, borderRadius: 16 },
  mini: { width: 30, height: 30, borderRadius: 9 },
  h1: { fontFamily: 'Inter_700Bold', fontWeight: '700', flexShrink: 1 },
  h2: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  label: { fontFamily: 'Inter_600SemiBold', letterSpacing: 0.4 },
  note: { flexDirection: 'row', gap: 12, padding: 16, borderRadius: 20, borderWidth: 1.5 },
  status: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 60, paddingHorizontal: 16, paddingVertical: 12, borderRadius: 18, borderWidth: 2 },
  statusText: { fontFamily: 'Inter_700Bold', fontWeight: '700', flex: 1, flexShrink: 1 },
  mic: { borderRadius: 28, paddingVertical: 24, paddingHorizontal: 18, alignItems: 'center', gap: 10, minHeight: 180 },
  micIcon: { width: 84, height: 84, borderRadius: 42, alignItems: 'center', justifyContent: 'center' },
  meter: { height: 14, borderRadius: 7, overflow: 'hidden' },
  meterFill: { height: 14, borderRadius: 7 },
  card: { borderWidth: 1.5, borderRadius: 22, padding: 16, gap: 12 },
  input: { minHeight: 120, borderWidth: 2, borderRadius: 16, padding: 14, fontFamily: 'Inter_500Medium', textAlignVertical: 'top' },
  small: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 52, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 16, borderWidth: 2, alignSelf: 'flex-start', flexWrap: 'wrap' },
  smallText: { fontFamily: 'Inter_700Bold', fontWeight: '700', flexShrink: 1 },
});
