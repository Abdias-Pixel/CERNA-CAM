'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '@/lib/i18n';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState('fr');
  const [ready, setReady] = useState(false);

  // Charge la langue enregistrée au premier rendu côté client uniquement,
  // pour éviter tout mismatch d'hydratation avec le rendu serveur.
  useEffect(() => {
    const stored = window.localStorage.getItem('cerna-lang');
    if (stored === 'fr' || stored === 'en') {
      setLangState(stored);
    }
    setReady(true);
  }, []);

  function setLang(next) {
    setLangState(next);
    window.localStorage.setItem('cerna-lang', next);
    document.documentElement.lang = next;
  }

  const value = {
    lang,
    setLang,
    toggle: () => setLang(lang === 'fr' ? 'en' : 'fr'),
    t: translations[lang],
  };

  // On affiche le contenu dès le premier rendu (en français par défaut) pour
  // éviter un flash vide ; la bascule vers la langue enregistrée se fait
  // silencieusement juste après l'hydratation.
  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage doit être utilisé à l\u2019intérieur de <LanguageProvider>');
  }
  return ctx;
}
