'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { useLanguage } from './LanguageProvider';

export interface CountryDialOption {
  iso: string;
  nameEn: string;
  nameAr: string;
  dialCode: string;
  placeholder?: string;
}

const COUNTRY_DIAL_CODES: ReadonlyArray<CountryDialOption> = [
  { iso: 'sa', nameEn: 'Saudi Arabia', nameAr: 'السعودية', dialCode: '+966', placeholder: '5X XXX XXXX' },
  { iso: 'ae', nameEn: 'United Arab Emirates', nameAr: 'الإمارات', dialCode: '+971', placeholder: '5X XXX XXXX' },
  { iso: 'kw', nameEn: 'Kuwait', nameAr: 'الكويت', dialCode: '+965', placeholder: 'XXXX XXXX' },
  { iso: 'qa', nameEn: 'Qatar', nameAr: 'قطر', dialCode: '+974', placeholder: 'XXXX XXXX' },
  { iso: 'bh', nameEn: 'Bahrain', nameAr: 'البحرين', dialCode: '+973', placeholder: 'XXXX XXXX' },
  { iso: 'om', nameEn: 'Oman', nameAr: 'عُمان', dialCode: '+968', placeholder: 'XXXX XXXX' },
  { iso: 'eg', nameEn: 'Egypt', nameAr: 'مصر', dialCode: '+20', placeholder: '1XX XXX XXXX' },
  { iso: 'jo', nameEn: 'Jordan', nameAr: 'الأردن', dialCode: '+962', placeholder: '7X XXX XXXX' },
  { iso: 'lb', nameEn: 'Lebanon', nameAr: 'لبنان', dialCode: '+961', placeholder: 'XX XXX XXX' },
  { iso: 'iq', nameEn: 'Iraq', nameAr: 'العراق', dialCode: '+964', placeholder: '7XX XXX XXXX' },
  { iso: 'ye', nameEn: 'Yemen', nameAr: 'اليمن', dialCode: '+967', placeholder: '7XX XXX XXX' },
  { iso: 'sy', nameEn: 'Syria', nameAr: 'سوريا', dialCode: '+963', placeholder: '9XX XXX XXX' },
  { iso: 'ps', nameEn: 'Palestine', nameAr: 'فلسطين', dialCode: '+970', placeholder: '5X XXX XXXX' },
  { iso: 'sd', nameEn: 'Sudan', nameAr: 'السودان', dialCode: '+249', placeholder: '9X XXX XXXX' },
  { iso: 'ma', nameEn: 'Morocco', nameAr: 'المغرب', dialCode: '+212', placeholder: '6XX XXX XXX' },
  { iso: 'tn', nameEn: 'Tunisia', nameAr: 'تونس', dialCode: '+216', placeholder: 'XX XXX XXX' },
  { iso: 'dz', nameEn: 'Algeria', nameAr: 'الجزائر', dialCode: '+213', placeholder: '5XX XX XX XX' },
  { iso: 'ly', nameEn: 'Libya', nameAr: 'ليبيا', dialCode: '+218', placeholder: '9X XXX XXXX' },
  { iso: 'pk', nameEn: 'Pakistan', nameAr: 'باكستان', dialCode: '+92', placeholder: '3XX XXX XXXX' },
  { iso: 'in', nameEn: 'India', nameAr: 'الهند', dialCode: '+91', placeholder: '9XXXX XXXXX' },
  { iso: 'bd', nameEn: 'Bangladesh', nameAr: 'بنغلاديش', dialCode: '+880', placeholder: '1XXX XXXXXX' },
  { iso: 'ph', nameEn: 'Philippines', nameAr: 'الفلبين', dialCode: '+63', placeholder: '9XX XXX XXXX' },
  { iso: 'id', nameEn: 'Indonesia', nameAr: 'إندونيسيا', dialCode: '+62', placeholder: '8XX XXXX XXXX' },
  { iso: 'my', nameEn: 'Malaysia', nameAr: 'ماليزيا', dialCode: '+60', placeholder: '1X XXXX XXXX' },
  { iso: 'tr', nameEn: 'Turkey', nameAr: 'تركيا', dialCode: '+90', placeholder: '5XX XXX XXXX' },
  { iso: 'gb', nameEn: 'United Kingdom', nameAr: 'المملكة المتحدة', dialCode: '+44', placeholder: '7XXX XXXXXX' },
  { iso: 'us', nameEn: 'United States', nameAr: 'الولايات المتحدة', dialCode: '+1', placeholder: 'XXX XXX XXXX' },
  { iso: 'ca', nameEn: 'Canada', nameAr: 'كندا', dialCode: '+1', placeholder: 'XXX XXX XXXX' },
  { iso: 'fr', nameEn: 'France', nameAr: 'فرنسا', dialCode: '+33', placeholder: '6 XX XX XX XX' },
  { iso: 'de', nameEn: 'Germany', nameAr: 'ألمانيا', dialCode: '+49', placeholder: '1XX XXXXXXXX' },
  { iso: 'es', nameEn: 'Spain', nameAr: 'إسبانيا', dialCode: '+34', placeholder: '6XX XXX XXX' },
  { iso: 'it', nameEn: 'Italy', nameAr: 'إيطاليا', dialCode: '+39', placeholder: '3XX XXX XXXX' },
  { iso: 'nl', nameEn: 'Netherlands', nameAr: 'هولندا', dialCode: '+31', placeholder: '6 XXXX XXXX' },
  { iso: 'be', nameEn: 'Belgium', nameAr: 'بلجيكا', dialCode: '+32', placeholder: '4XX XX XX XX' },
  { iso: 'ch', nameEn: 'Switzerland', nameAr: 'سويسرا', dialCode: '+41', placeholder: '7X XXX XX XX' },
  { iso: 'at', nameEn: 'Austria', nameAr: 'النمسا', dialCode: '+43', placeholder: '6XX XXXXXXX' },
  { iso: 'se', nameEn: 'Sweden', nameAr: 'السويد', dialCode: '+46', placeholder: '7X XXX XX XX' },
  { iso: 'no', nameEn: 'Norway', nameAr: 'النرويج', dialCode: '+47', placeholder: '4XX XX XXX' },
  { iso: 'dk', nameEn: 'Denmark', nameAr: 'الدنمارك', dialCode: '+45', placeholder: 'XX XX XX XX' },
  { iso: 'fi', nameEn: 'Finland', nameAr: 'فنلندا', dialCode: '+358', placeholder: '4X XXX XXXX' },
  { iso: 'ie', nameEn: 'Ireland', nameAr: 'أيرلندا', dialCode: '+353', placeholder: '8X XXX XXXX' },
  { iso: 'pt', nameEn: 'Portugal', nameAr: 'البرتغال', dialCode: '+351', placeholder: '9XX XXX XXX' },
  { iso: 'gr', nameEn: 'Greece', nameAr: 'اليونان', dialCode: '+30', placeholder: '69X XXX XXXX' },
  { iso: 'pl', nameEn: 'Poland', nameAr: 'بولندا', dialCode: '+48', placeholder: '5XX XXX XXX' },
  { iso: 'cz', nameEn: 'Czech Republic', nameAr: 'التشيك', dialCode: '+420', placeholder: '6XX XXX XXX' },
  { iso: 'hu', nameEn: 'Hungary', nameAr: 'المجر', dialCode: '+36', placeholder: '20 XXX XXXX' },
  { iso: 'ro', nameEn: 'Romania', nameAr: 'رومانيا', dialCode: '+40', placeholder: '7XX XXX XXX' },
  { iso: 'ru', nameEn: 'Russia', nameAr: 'روسيا', dialCode: '+7', placeholder: '9XX XXX XX XX' },
  { iso: 'ua', nameEn: 'Ukraine', nameAr: 'أوكرانيا', dialCode: '+380', placeholder: '50 XXX XX XX' },
  { iso: 'au', nameEn: 'Australia', nameAr: 'أستراليا', dialCode: '+61', placeholder: '4XX XXX XXX' },
  { iso: 'nz', nameEn: 'New Zealand', nameAr: 'نيوزيلندا', dialCode: '+64', placeholder: '2X XXX XXXX' },
  { iso: 'sg', nameEn: 'Singapore', nameAr: 'سنغافورة', dialCode: '+65', placeholder: '8XXX XXXX' },
  { iso: 'th', nameEn: 'Thailand', nameAr: 'تايلاند', dialCode: '+66', placeholder: '8X XXX XXXX' },
  { iso: 'vn', nameEn: 'Vietnam', nameAr: 'فيتنام', dialCode: '+84', placeholder: '9X XXX XXXX' },
  { iso: 'cn', nameEn: 'China', nameAr: 'الصين', dialCode: '+86', placeholder: '13X XXXX XXXX' },
  { iso: 'jp', nameEn: 'Japan', nameAr: 'اليابان', dialCode: '+81', placeholder: '90 XXXX XXXX' },
  { iso: 'kr', nameEn: 'South Korea', nameAr: 'كوريا الجنوبية', dialCode: '+82', placeholder: '10 XXXX XXXX' },
  { iso: 'lk', nameEn: 'Sri Lanka', nameAr: 'سريلانكا', dialCode: '+94', placeholder: '7X XXX XXXX' },
  { iso: 'np', nameEn: 'Nepal', nameAr: 'نيبال', dialCode: '+977', placeholder: '98X XXX XXXX' },
  { iso: 'az', nameEn: 'Azerbaijan', nameAr: 'أذربيجان', dialCode: '+994', placeholder: '50 XXX XX XX' },
  { iso: 'ge', nameEn: 'Georgia', nameAr: 'جورجيا', dialCode: '+995', placeholder: '5XX XX XX XX' },
  { iso: 'za', nameEn: 'South Africa', nameAr: 'جنوب أفريقيا', dialCode: '+27', placeholder: '8X XXX XXXX' },
  { iso: 'ng', nameEn: 'Nigeria', nameAr: 'نيجيريا', dialCode: '+234', placeholder: '80X XXX XXXX' },
  { iso: 'ke', nameEn: 'Kenya', nameAr: 'كينيا', dialCode: '+254', placeholder: '7XX XXX XXX' },
  { iso: 'et', nameEn: 'Ethiopia', nameAr: 'إثيوبيا', dialCode: '+251', placeholder: '9X XXX XXXX' },
  { iso: 'br', nameEn: 'Brazil', nameAr: 'البرازيل', dialCode: '+55', placeholder: '11 9XXXX XXXX' },
  { iso: 'mx', nameEn: 'Mexico', nameAr: 'المكسيك', dialCode: '+52', placeholder: '55 XXXX XXXX' },
  { iso: 'ar', nameEn: 'Argentina', nameAr: 'الأرجنتين', dialCode: '+54', placeholder: '9 11 XXXX XXXX' },
];

interface PhoneCountryInputProps {
  id: string;
  countryIso: string;
  onCountryChange: (country: CountryDialOption) => void;
  phoneNumber: string;
  onPhoneNumberChange: (val: string) => void;
}

export function getCountryByIso(iso: string): CountryDialOption {
  return (
    COUNTRY_DIAL_CODES.find((c) => c.iso === iso.toLowerCase()) ?? COUNTRY_DIAL_CODES[0]
  );
}

export function PhoneCountryInput({
  id,
  countryIso,
  onCountryChange,
  phoneNumber,
  onPhoneNumberChange,
}: PhoneCountryInputProps) {
  const { isArabic } = useLanguage();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selected = useMemo(() => getCountryByIso(countryIso), [countryIso]);

  const filteredCountries = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRY_DIAL_CODES;
    return COUNTRY_DIAL_CODES.filter(
      (c) =>
        c.nameEn.toLowerCase().includes(q) ||
        c.nameAr.includes(q) ||
        c.dialCode.includes(q) ||
        c.dialCode.replace('+', '').includes(q.replace('+', '')) ||
        c.iso.includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative" dir="ltr">
      <div className="flex items-stretch rounded-2xl bg-white border border-[#B8E3DC] focus-within:outline-2 focus-within:outline-[#1D2766] overflow-hidden">
        <button
          type="button"
          onClick={() => {
            setOpen((prev) => {
              const next = !prev;
              if (next) {
                setQuery('');
                setTimeout(() => searchInputRef.current?.focus(), 20);
              }
              return next;
            });
          }}
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-label={
            isArabic
              ? `رمز الدولة المختار: ${selected.nameAr} (${selected.dialCode})`
              : `Selected country code: ${selected.nameEn} (${selected.dialCode})`
          }
          className="inline-flex items-center gap-2 px-3.5 py-3.5 bg-[#F6FCFB] hover:bg-[#EAFBF8] border-r border-[#CBE7E2] text-sm font-mono font-bold text-[#1D2766] shrink-0 transition-colors cursor-pointer"
        >
          <span
            className={`fi fi-${selected.iso} rounded-[2px] shadow-[0_0_0_1px_rgba(0,0,0,0.08)]`}
            aria-hidden="true"
          />
          <span className="tabular-nums">{selected.dialCode}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-[#4A5578] transition-transform duration-150 ${
              open ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        <input
          id={id}
          type="tel"
          dir="ltr"
          value={phoneNumber}
          onChange={(e) => onPhoneNumberChange(e.target.value)}
          placeholder={selected.placeholder ?? '5X XXX XXXX'}
          className="w-full min-w-0 px-3.5 py-3.5 bg-white text-sm text-[#1D2766] placeholder:text-[#6B7699] focus:outline-none"
        />
      </div>

      {open && (
        <div
          role="listbox"
          aria-label={isArabic ? 'اختر الدولة ورمز الاتصال' : 'Select country calling code'}
          className="absolute left-0 right-0 sm:w-[320px] mt-2 rounded-2xl bg-white border border-[#CBE7E2] shadow-[0_18px_40px_-12px_rgba(29,39,102,0.22)] z-50 overflow-hidden"
        >
          <div className="p-2.5 border-b border-[#EBF7F5] bg-[#FAFEFD]">
            <div className="relative">
              <Search
                className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="text"
                dir={isArabic ? 'rtl' : 'ltr'}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isArabic ? 'ابحث عن الدولة أو الرمز...' : 'Search country or +code...'}
                className="w-full pl-8 pr-3 py-2 rounded-xl bg-white border border-[#DCEEEB] text-xs text-[#1D2766] placeholder:text-[#6B7699] focus:outline-none focus:border-[#0F766E]"
              />
            </div>
          </div>

          <div className="max-h-60 overflow-y-auto py-1 divide-y divide-[#F6FCFB]">
            {filteredCountries.length === 0 ? (
              <p className="px-4 py-3 text-xs text-[#64748B] text-center">
                {isArabic ? 'لم يتم العثور على دولة مطابقة' : 'No matching country found'}
              </p>
            ) : (
              filteredCountries.map((country) => {
                const isSelected = country.iso === selected.iso;
                return (
                  <button
                    key={country.iso}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onCountryChange(country);
                      setOpen(false);
                    }}
                    className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-left text-xs transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#EAFBF8] font-semibold text-[#1D2766]'
                        : 'text-[#1D2766] hover:bg-[#F4FBFA]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <span
                        className={`fi fi-${country.iso} rounded-[2px] shrink-0 shadow-[0_0_0_1px_rgba(0,0,0,0.08)]`}
                        aria-hidden="true"
                      />
                      <span className="truncate">
                        {isArabic ? country.nameAr : country.nameEn}
                      </span>
                    </span>
                    <span className="font-mono font-bold text-[#0F766E] tabular-nums shrink-0">
                      {country.dialCode}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
