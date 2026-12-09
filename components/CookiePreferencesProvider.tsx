'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import { useLanguage } from './LanguageProvider';

export interface CookiePreferences {
  essential: true;
  preferences: boolean;
  analytics: boolean;
}

const DEFAULT_PREFERENCES: CookiePreferences = {
  essential: true,
  preferences: true,
  analytics: true,
};

const STORAGE_KEY = 'dtk_cookie_prefs';

interface CookiePreferencesContextValue {
  isOpen: boolean;
  preferences: CookiePreferences;
  openCookieSettings: () => void;
  closeCookieSettings: () => void;
}

const CookiePreferencesContext = createContext<CookiePreferencesContextValue>({
  isOpen: false,
  preferences: DEFAULT_PREFERENCES,
  openCookieSettings: () => {},
  closeCookieSettings: () => {},
});

function readSavedPreferences(): CookiePreferences {
  if (typeof window === 'undefined') return DEFAULT_PREFERENCES;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
    return {
      essential: true,
      preferences: typeof parsed.preferences === 'boolean' ? parsed.preferences : true,
      analytics: typeof parsed.analytics === 'boolean' ? parsed.analytics : true,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

function persistPreferences(prefs: CookiePreferences) {
  try {
    const serialized = JSON.stringify(prefs);
    localStorage.setItem(STORAGE_KEY, serialized);
    document.cookie = `${STORAGE_KEY}=${encodeURIComponent(serialized)}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // Ignore storage errors
  }
}

export function CookiePreferencesProvider({ children }: { children: ReactNode }) {
  const { isArabic } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [savedPrefs, setSavedPrefs] = useState<CookiePreferences>(DEFAULT_PREFERENCES);
  const [draftPrefs, setDraftPrefs] = useState<CookiePreferences>(DEFAULT_PREFERENCES);

  const openCookieSettings = useCallback(() => {
    const current = readSavedPreferences();
    setSavedPrefs(current);
    setDraftPrefs(current);
    setIsOpen(true);
  }, []);

  const closeCookieSettings = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const applyAndClose = (next: CookiePreferences) => {
    setSavedPrefs(next);
    setDraftPrefs(next);
    persistPreferences(next);
    setIsOpen(false);
  };

  const handleSavePreferences = () => {
    applyAndClose(draftPrefs);
  };

  const handleEssentialOnly = () => {
    applyAndClose({ essential: true, preferences: false, analytics: false });
  };

  const handleAcceptAll = () => {
    applyAndClose({ essential: true, preferences: true, analytics: true });
  };

  return (
    <CookiePreferencesContext.Provider
      value={{
        isOpen,
        preferences: savedPrefs,
        openCookieSettings,
        closeCookieSettings,
      }}
    >
      {children}

      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center no-print"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-preferences-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeCookieSettings}
              className="fixed inset-0 bg-[#1D2766]/35 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="relative z-10 w-full bg-white rounded-t-3xl border-t border-[#CBE7E2] shadow-[0_-18px_50px_-12px_rgba(29,39,102,0.22)]"
            >
              <div className="max-w-[1080px] mx-auto px-5 sm:px-8 py-6 sm:py-7 space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <h2
                      id="cookie-preferences-title"
                      className="font-display font-extrabold text-xl sm:text-2xl text-[#1D2766] tracking-tight"
                    >
                      {isArabic
                        ? 'إدارة تفضيلات ملفات تعريف الارتباط'
                        : 'Manage cookie preferences'}
                    </h2>
                    <Link
                      href="/cookie-policy"
                      onClick={closeCookieSettings}
                      className="inline-block text-sm font-medium text-[#0F766E] underline underline-offset-4 hover:text-[#1D2766] transition-colors"
                    >
                      {isArabic ? 'قراءة سياسة ملفات تعريف الارتباط' : 'Read our Cookie Policy'}
                    </Link>
                  </div>

                  <button
                    type="button"
                    onClick={closeCookieSettings}
                    aria-label={isArabic ? 'إغلاق إعدادات ملفات تعريف الارتباط' : 'Close cookie preferences'}
                    className="w-9 h-9 rounded-full border border-[#DCE8EE] flex items-center justify-center text-[#4A5578] hover:text-[#1D2766] hover:bg-[#F3F8F7] transition-colors shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Toggle cards */}
                <div className="space-y-3">
                  {/* Essential */}
                  <div className="rounded-xl border border-[#DCE8EE] bg-[#F8FCFB] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4">
                    <div className="space-y-0.5">
                      <p className="font-display font-bold text-sm sm:text-[15px] text-[#1D2766]">
                        {isArabic ? 'الأساسية وأمان الدفع' : 'Essential & checkout security'}
                      </p>
                      <p className="text-xs sm:text-[13px] text-[#4A5578] leading-relaxed">
                        {isArabic
                          ? 'تُشغّل جلسات الحجز، وخطوات إتمام طلب PNR، وأمان بوابة الدفع، ومنع الاحتيال. تبقى مفعّلة دائماً.'
                          : 'Supports active booking sessions, PNR checkout steps, payment gateway security, and fraud protection. Required for the site to work.'}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs sm:text-sm font-bold text-[#1D2766] whitespace-nowrap">
                      {isArabic ? 'مفعّلة دائماً' : 'Always active'}
                    </span>
                  </div>

                  {/* Preferences */}
                  <label className="rounded-xl border border-[#DCE8EE] bg-white hover:border-[#B5DAD4] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 cursor-pointer transition-colors">
                    <div className="space-y-0.5">
                      <p className="font-display font-bold text-sm sm:text-[15px] text-[#1D2766]">
                        {isArabic ? 'التفضيلات وتجربة العرض' : 'Display & currency preferences'}
                      </p>
                      <p className="text-xs sm:text-[13px] text-[#4A5578] leading-relaxed">
                        {isArabic
                          ? 'تحفظ لغة الواجهة المختارة (العربية أو الإنجليزية) وعملة العرض المفضلة مثل الريال السعودي لزياراتك القادمة.'
                          : 'Remembers your selected interface language (English or Arabic) and display currency such as SAR across visits.'}
                      </p>
                    </div>
                    <div className="shrink-0">
                      <input
                        type="checkbox"
                        checked={draftPrefs.preferences}
                        onChange={(e) =>
                          setDraftPrefs((prev) => ({
                            ...prev,
                            preferences: e.target.checked,
                          }))
                        }
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`w-6 h-6 rounded-md flex items-center justify-center border transition-colors ${
                          draftPrefs.preferences
                            ? 'bg-[#1D2766] border-[#1D2766] text-white'
                            : 'bg-white border-[#94A3B8] text-transparent'
                        }`}
                      >
                        <Check className="w-4 h-4 stroke-[2.75]" />
                      </span>
                    </div>
                  </label>

                  {/* Analytics */}
                  <label className="rounded-xl border border-[#DCE8EE] bg-white hover:border-[#B5DAD4] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 cursor-pointer transition-colors">
                    <div className="space-y-0.5">
                      <p className="font-display font-bold text-sm sm:text-[15px] text-[#1D2766]">
                        {isArabic ? 'الأداء والتشخيص' : 'Site performance & diagnostics'}
                      </p>
                      <p className="text-xs sm:text-[13px] text-[#4A5578] leading-relaxed">
                        {isArabic
                          ? 'تقيس سرعة تحميل الصفحات وتدفق الحجز بشكل مجمّع ومجهول الهوية لمساعدتنا على حل الأعطال التقنية بسرعة.'
                          : 'Measures anonymous page loading speeds and booking flow stability so we can detect glitches and keep searches fast.'}
                      </p>
                    </div>
                    <div className="shrink-0">
                      <input
                        type="checkbox"
                        checked={draftPrefs.analytics}
                        onChange={(e) =>
                          setDraftPrefs((prev) => ({
                            ...prev,
                            analytics: e.target.checked,
                          }))
                        }
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`w-6 h-6 rounded-md flex items-center justify-center border transition-colors ${
                          draftPrefs.analytics
                            ? 'bg-[#1D2766] border-[#1D2766] text-white'
                            : 'bg-white border-[#94A3B8] text-transparent'
                        }`}
                      >
                        <Check className="w-4 h-4 stroke-[2.75]" />
                      </span>
                    </div>
                  </label>
                </div>

                {/* Action buttons */}
                <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleSavePreferences}
                    className="rounded-full border border-[#1D2766] bg-white text-[#1D2766] px-6 py-2.5 text-sm font-display font-bold hover:bg-[#F3F6FA] transition-colors"
                  >
                    {isArabic ? 'حفظ التفضيلات' : 'Save preferences'}
                  </button>

                  <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
                    <button
                      type="button"
                      onClick={handleEssentialOnly}
                      className="flex-1 sm:flex-initial rounded-full bg-[#1D2766]/90 text-white px-6 py-2.5 text-sm font-display font-bold hover:bg-[#1D2766] transition-colors"
                    >
                      {isArabic ? 'الأساسية فقط' : 'Essential only'}
                    </button>
                    <button
                      type="button"
                      onClick={handleAcceptAll}
                      className="flex-1 sm:flex-initial rounded-full bg-[#1D2766] text-white px-6 py-2.5 text-sm font-display font-bold hover:bg-[#2E3C73] transition-colors"
                    >
                      {isArabic ? 'قبول الكل' : 'Accept all'}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </CookiePreferencesContext.Provider>
  );
}

export function useCookiePreferences(): CookiePreferencesContextValue {
  return useContext(CookiePreferencesContext);
}
