'use client';

import { useLang } from './LangProvider';

export default function T({ zh, en }: { zh: string; en: string }) {
  const { lang } = useLang();
  return <>{lang === 'zh' ? zh : en}</>;
}
