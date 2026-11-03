import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Lang, StringKey, tr } from '@/lib/data';

interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  large: boolean;
  setLarge: (v: boolean) => void;
  saved: string[];
  toggleSaved: (id: string) => void;
  isSaved: (id: string) => boolean;
  t: (k: StringKey) => string;
  fs: (n: number) => number;
}

const AppContext = createContext<Ctx | null>(null);
const K = { lang: 'bn.lang', large: 'bn.large', saved: 'bn.saved' };

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangS] = useState<Lang>('zh-Hant');
  const [large, setLargeS] = useState<boolean>(false);
  const [saved, setSaved] = useState<string[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const [l, lg, s] = await Promise.all([
          AsyncStorage.getItem(K.lang),
          AsyncStorage.getItem(K.large),
          AsyncStorage.getItem(K.saved),
        ]);
        if (l === 'zh-Hant' || l === 'zh-Hans' || l === 'en' || l === 'es') setLangS(l);
        if (lg) setLargeS(lg === '1');
        if (s) setSaved(JSON.parse(s));
      } catch {}
    })();
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangS(l);
    AsyncStorage.setItem(K.lang, l).catch(() => {});
  }, []);
  const setLarge = useCallback((v: boolean) => {
    setLargeS(v);
    AsyncStorage.setItem(K.large, v ? '1' : '0').catch(() => {});
  }, []);
  const toggleSaved = useCallback((id: string) => {
    setSaved((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      AsyncStorage.setItem(K.saved, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      large,
      setLarge,
      saved,
      toggleSaved,
      isSaved: (id) => saved.includes(id),
      t: (k) => tr(k, lang),
      fs: (n) => Math.round(n * (large ? 1.22 : 1)),
    }),
    [lang, large, saved, setLang, setLarge, toggleSaved],
  );
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const c = useContext(AppContext);
  if (!c) throw new Error('useApp must be inside AppProvider');
  return c;
}
