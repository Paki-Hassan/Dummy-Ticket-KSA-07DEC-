'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { DEFAULT_LOCALE, isLocale, type Locale } from '@/lib/i18n';

interface LanguageContextValue {
  lang: Locale;
  isArabic: boolean;
  dir: 'ltr' | 'rtl';
  setLang: (next: Locale) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: DEFAULT_LOCALE,
  isArabic: false,
  dir: 'ltr',
  setLang: () => {},
  toggleLang: () => {},
});

const STORAGE_KEY = 'dtk_lang';
const COOKIE_NAME = 'dtk_lang';

const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', listener);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', listener);
    }
  };
}

function readClientLocale(fallback: Locale): Locale {
  if (typeof window === 'undefined') return fallback;
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (isLocale(urlLang)) return urlLang;

    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) return saved;
  } catch {
    // Ignore storage errors
  }
  return fallback;
}

function applyDocumentLocale(locale: Locale) {
  if (typeof document === 'undefined') return;
  const html = document.documentElement;
  html.lang = locale;
  html.dir = locale === 'ar' ? 'rtl' : 'ltr';
}

export function LanguageProvider({
  children,
  initialLang = DEFAULT_LOCALE,
}: {
  children: ReactNode;
  initialLang?: Locale;
}) {
  const lang = useSyncExternalStore(
    subscribe,
    () => readClientLocale(initialLang),
    () => initialLang
  );

  useEffect(() => {
    applyDocumentLocale(lang);
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get('lang');
      if (isLocale(urlLang)) {
        localStorage.setItem(STORAGE_KEY, urlLang);
        document.cookie = `${COOKIE_NAME}=${urlLang}; path=/; max-age=31536000; SameSite=Lax`;
      }
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  const setLang = useCallback((next: Locale) => {
    applyDocumentLocale(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
      document.cookie = `${COOKIE_NAME}=${next}; path=/; max-age=31536000; SameSite=Lax`;
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', next);
        window.history.replaceState({}, '', url.toString());
      }
    } catch {
      // Ignore storage errors
    }
    notifyListeners();
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'ar' ? 'en' : 'ar');
  }, [lang, setLang]);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        isArabic: lang === 'ar',
        dir: lang === 'ar' ? 'rtl' : 'ltr',
        setLang,
        toggleLang,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
