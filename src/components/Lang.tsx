'use client';

import { createContext, useContext } from 'react';
import { useRouter } from 'next/navigation';
import type { Lang } from '@/lib/lang';

const LangContext = createContext<Lang>('id');

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

export function LangToggle({ className = '' }: { className?: string }) {
  const lang = useLang();
  const router = useRouter();
  const next: Lang = lang === 'id' ? 'en' : 'id';
  return (
    <button
      type="button"
      onClick={() => {
        document.cookie = `lang=${next}; path=/; max-age=31536000; samesite=lax`;
        router.refresh();
      }}
      aria-label={next === 'en' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
      className={`label-print inline-flex items-center gap-1 text-[13px] ${className}`}
    >
      <span className={lang === 'id' ? 'text-print' : 'text-muted'}>ID</span>
      <span className="text-rule-strong">/</span>
      <span className={lang === 'en' ? 'text-print' : 'text-muted'}>EN</span>
    </button>
  );
}
