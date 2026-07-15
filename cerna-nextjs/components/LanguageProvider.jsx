'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '@/lib/translations';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('fr');

  useEffect(() => {
    const saved = window.localStorage.getItem('cerna-lang');
    if (saved === 'fr' || saved === 'en') setLang(saved);
  }, []);

  function toggleLang(next) {
    setLang(next);
    window.localStorage.setItem('cerna-lang', next);
    document.documentElement.lang = next;
  }

  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang: toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
