import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import { ScrollTrigger } from '../lib/gsapSetup';

const LANGS = ['en', 'ar'];
const STORAGE_KEY = 'site-lang';

// Order: ?lang=ar in the link, then the visitor's last choice, then the phone/browser language.
function initialLang() {
  if (typeof window === 'undefined') return 'en';
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (LANGS.includes(fromUrl)) return fromUrl;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch {
    /* storage blocked */
  }
  return (navigator.language || '').toLowerCase().startsWith('ar') ? 'ar' : 'en';
}

// Fills {name} placeholders. Arrays (like the hero words) are returned as they are.
function format(value, vars) {
  if (typeof value !== 'string' || !vars) return value;
  return value.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
}

const LanguageContext = createContext({ lang: 'en', dir: 'ltr', t: (k) => k, toggleLang: () => {} });

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang);
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  // Before paint, so the page never flashes in the wrong direction.
  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  // The layout changes size when the language changes: re-measure scroll animations.
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => window.clearTimeout(id);
  }, [lang]);

  const t = useCallback((key, vars) => {
    const entry = TRANSLATIONS[key];
    if (!entry) {
      if (import.meta.env.DEV) console.warn(`Missing translation: ${key}`);
      return key;
    }
    return format(entry[lang] ?? entry.en, vars);
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLang((current) => {
      const next = current === 'ar' ? 'en' : 'ar';
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const value = useMemo(() => ({ lang, dir, t, toggleLang }), [lang, dir, t, toggleLang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
