import type { Lang } from '@/lib/data';

// Native builds use the MP4-only companion module. On web choose a codec the
// current browser supports; some preview Chromium builds cannot decode H.264.
const mp4: Record<Lang, number> = {
  'zh-Hant': require('@/assets/videos/tutorial-zh-Hant.mp4'),
  'zh-Hans': require('@/assets/videos/tutorial-zh-Hans.mp4'),
  en: require('@/assets/videos/tutorial-en.mp4'),
  es: require('@/assets/videos/tutorial-es.mp4'),
  fr: require('@/assets/videos/tutorial-fr.mp4'),
  it: require('@/assets/videos/tutorial-it.mp4'),
};
const webm: Record<Lang, number> = {
  'zh-Hant': require('@/assets/videos/tutorial-zh-Hant.webm'),
  'zh-Hans': require('@/assets/videos/tutorial-zh-Hans.webm'),
  en: require('@/assets/videos/tutorial-en.webm'),
  es: require('@/assets/videos/tutorial-es.webm'),
  fr: require('@/assets/videos/tutorial-fr.webm'),
  it: require('@/assets/videos/tutorial-it.webm'),
};
const supportsMp4 = typeof document !== 'undefined'
  && !!document.createElement('video').canPlayType('video/mp4; codecs="avc1.42E01E"');
export const tutorialVideos = supportsMp4 ? mp4 : webm;
