import type { Lang } from '@/lib/data';

export const tutorialVideos: Record<Lang, number> = {
  'zh-Hant': require('@/assets/videos/tutorial-zh-Hant.mp4'),
  'zh-Hans': require('@/assets/videos/tutorial-zh-Hans.mp4'),
  en: require('@/assets/videos/tutorial-en.mp4'),
  es: require('@/assets/videos/tutorial-es.mp4'),
  fr: require('@/assets/videos/tutorial-fr.mp4'),
  it: require('@/assets/videos/tutorial-it.mp4'),
};
