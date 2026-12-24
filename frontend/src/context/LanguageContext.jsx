import { createContext, useContext, useEffect, useState } from 'react';
import { SUPPORTED_LANGUAGES } from '../data/navigation';
import { TRANSLATIONS } from '../data/translations';

const LanguageContext = createContext(null);
const STORAGE_KEY = 'zha_language_code';

export function LanguageProvider({ children }) {
  const [languageCode, setLanguageCodeState] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && TRANSLATIONS[saved]) return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'en';
  });

  const currentLanguage =
    SUPPORTED_LANGUAGES.find((lang) => lang.code === languageCode) || SUPPORTED_LANGUAGES[0];

  const dictionary = TRANSLATIONS[currentLanguage.code] || TRANSLATIONS.en;

  const setLanguageCode = (code) => {
    if (!TRANSLATIONS[code]) return;
    setLanguageCodeState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // Ignore storage access errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = currentLanguage.code;
    document.documentElement.dir = currentLanguage.dir;
  }, [currentLanguage]);

  const t = (path) => {
    const parts = path.split('.');
    let value = dictionary;
    for (const part of parts) {
      value = value?.[part];
    }
    if (typeof value === 'string') return value;

    let fallback = TRANSLATIONS.en;
    for (const part of parts) {
      fallback = fallback?.[part];
    }
    return typeof fallback === 'string' ? fallback : path;
  };

  return (
    <LanguageContext.Provider
      value={{
        languageCode: currentLanguage.code,
        setLanguageCode,
        currentLanguage,
        supportedLanguages: SUPPORTED_LANGUAGES,
        translationStatus: dictionary.publicationStatus,
        statusNote: dictionary.statusNote,
        isRtl: currentLanguage.dir === 'rtl',
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
