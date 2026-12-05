'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type Lang = 'zh' | 'en';

type LangContextValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: (zh: string, en: string) => string;
};

const LangContext = createContext<LangContextValue | null>(null);
const STORAGE_KEY = 'cici.lang';

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('zh');

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'zh' || saved === 'en') setLangState(saved);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
  };

  const value: LangContextValue = {
    lang,
    setLang,
    toggle: () => setLang(lang === 'zh' ? 'en' : 'zh'),
    t: (zh, en) => (lang === 'zh' ? zh : en),
  };

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang 必须在 LangProvider 内使用');
  return ctx;
}
