import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { isLang, isTextSize, Lang, scaleFor, StringKey, TextSize, tr } from '@/lib/data';

interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  textSize: TextSize;
  setTextSize: (s: TextSize) => void;
  saved: string[];
  toggleSaved: (id: string) => void;
  isSaved: (id: string) => boolean;
  savedRecipes: string[];
  toggleSavedRecipe: (id: string) => void;
  isSavedRecipe: (id: string) => boolean;
  t: (k: StringKey) => string;
  fs: (n: number) => number;
}

const AppContext = createContext<Ctx | null>(null);
const K = { lang: 'bn.lang', large: 'bn.large', textSize: 'bn.textSize', saved: 'bn.saved', savedRecipes: 'bn.savedRecipes' };

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangS] = useState<Lang>('zh-Hant');
  const [textSize, setTextSizeS] = useState<TextSize>('standard');
  const [saved, setSaved] = useState<string[]>([]);
  const [savedRecipes, setSavedRecipes] = useState<string[]>([]);
  // Track user interactions that happen before storage hydration completes,
  // so late-arriving stored values never overwrite fresh choices.
  const touched = useRef({ lang: false, textSize: false, saved: false, savedRecipes: false });
  const savedHydrated = useRef(false);
  const pendingSavedToggles = useRef<string[]>([]);
  const pendingRecipeToggles = useRef<string[]>([]);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const [l, ts, lg, s, sr] = await Promise.all([
          AsyncStorage.getItem(K.lang),
          AsyncStorage.getItem(K.textSize),
          AsyncStorage.getItem(K.large),
          AsyncStorage.getItem(K.saved),
          AsyncStorage.getItem(K.savedRecipes),
        ]);
        if (!alive) return;
        if (!touched.current.lang && isLang(l)) setLangS(l);
        if (!touched.current.textSize) {
          if (isTextSize(ts)) setTextSizeS(ts);
          else if (lg === '1') {
            setTextSizeS('large');
            AsyncStorage.setItem(K.textSize, 'large').catch(() => {});
          }
        }
        const parsed: unknown = s ? JSON.parse(s) : [];
        let restored = Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
        for (const id of pendingSavedToggles.current) {
          restored = restored.includes(id) ? restored.filter((x) => x !== id) : [...restored, id];
        }
        const hasPending = pendingSavedToggles.current.length > 0;
        pendingSavedToggles.current = [];

        const parsedR: unknown = sr ? JSON.parse(sr) : [];
        let restoredR = Array.isArray(parsedR) ? parsedR.filter((x): x is string => typeof x === 'string') : [];
        for (const id of pendingRecipeToggles.current) {
          restoredR = restoredR.includes(id) ? restoredR.filter((x) => x !== id) : [...restoredR, id];
        }
        const hasPendingR = pendingRecipeToggles.current.length > 0;
        pendingRecipeToggles.current = [];

        savedHydrated.current = true;
        setSaved(restored);
        setSavedRecipes(restoredR);
        if (hasPending) AsyncStorage.setItem(K.saved, JSON.stringify(restored)).catch(() => {});
        if (hasPendingR) AsyncStorage.setItem(K.savedRecipes, JSON.stringify(restoredR)).catch(() => {});
      } catch {}
    })();
    return () => {
      alive = false;
    };
  }, []);

  const setLang = useCallback((l: Lang) => {
    touched.current.lang = true;
    setLangS(l);
    AsyncStorage.setItem(K.lang, l).catch(() => {});
  }, []);
  const setTextSize = useCallback((s: TextSize) => {
    touched.current.textSize = true;
    setTextSizeS(s);
    AsyncStorage.setItem(K.textSize, s).catch(() => {});
    AsyncStorage.removeItem(K.large).catch(() => {});
  }, []);
  const toggleSaved = useCallback((id: string) => {
    touched.current.saved = true;
    const canPersist = savedHydrated.current;
    if (!canPersist) pendingSavedToggles.current.push(id);
    setSaved((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      if (canPersist) AsyncStorage.setItem(K.saved, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);
  const toggleSavedRecipe = useCallback((id: string) => {
    touched.current.savedRecipes = true;
    const canPersist = savedHydrated.current;
    if (!canPersist) pendingRecipeToggles.current.push(id);
    setSavedRecipes((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      if (canPersist) AsyncStorage.setItem(K.savedRecipes, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const value = useMemo<Ctx>(() => {
    const scale = scaleFor(textSize);
    return {
      lang,
      setLang,
      textSize,
      setTextSize,
      saved,
      toggleSaved,
      isSaved: (id) => saved.includes(id),
      savedRecipes,
      toggleSavedRecipe,
      isSavedRecipe: (id) => savedRecipes.includes(id),
      t: (k) => tr(k, lang),
      fs: (n) => Math.round(n * scale),
    };
  }, [lang, textSize, saved, savedRecipes, setLang, setTextSize, toggleSaved, toggleSavedRecipe]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const c = useContext(AppContext);
  if (!c) throw new Error('useApp must be inside AppProvider');
  return c;
}
