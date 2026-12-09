'use client';

import { useState, useRef, useEffect, useMemo, type KeyboardEvent } from 'react';
import { PlaneLanding, PlaneTakeoff, X } from 'lucide-react';
import { findAirport, searchAirports, type Airport } from '@/lib/airports';
import { useLanguage } from './LanguageProvider';

interface AirportPickerProps {
  id: string;
  label: string;
  value: string;
  onChange: (iata: string) => void;
  error?: string;
  placeholder?: string;
}

function CountryFlag({ countryCode, country }: { countryCode: string; country: string }) {
  const code = countryCode.toLowerCase();
  return (
    <span
      role="img"
      aria-label={`${country} flag`}
      className={`fi fi-${code} inline-block !w-[30px] !h-[22px] rounded-[4px] overflow-hidden shrink-0 shadow-[0_0_0_1px_rgba(15,23,42,0.1)] bg-[#F1F5F9] !bg-cover !bg-center`}
    />
  );
}

function HighlightedCity({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) {
    return <span className="font-semibold">{text}</span>;
  }
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) {
    return <span className="font-semibold">{text}</span>;
  }
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + q.length);
  const after = text.slice(idx + q.length);
  return (
    <span className="font-normal">
      {before}
      <strong className="font-bold">{match}</strong>
      {after}
    </span>
  );
}

export function AirportPicker({
  id,
  label,
  value,
  onChange,
  error,
  placeholder,
}: AirportPickerProps) {
  const { lang, isArabic } = useLanguage();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const resolvedPlaceholder =
    placeholder ?? (isArabic ? 'المدينة، المطار أو الرمز' : 'City, airport or code');

  const selectedAirport: Airport | undefined = value
    ? findAirport(value, lang)
    : undefined;
  const isDestination =
    label.toLowerCase().includes('to') || id.toLowerCase().includes('destination');
  const Icon = isDestination ? PlaneLanding : PlaneTakeoff;

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const trimmedQuery = query.trim();
  const containsArabic = /[\u0600-\u06FF]/.test(trimmedQuery);
  const hasMinChars = containsArabic ? trimmedQuery.length >= 2 : trimmedQuery.length >= 3;
  const matches = useMemo(
    () => (hasMinChars ? searchAirports(trimmedQuery, 30, lang) : []),
    [hasMinChars, trimmedQuery, lang]
  );

  const selectAirport = (airport: Airport) => {
    onChange(airport.iata);
    setQuery('');
    setOpen(false);
    setActiveIndex(0);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!open && (e.key === 'ArrowDown' || e.key === 'Enter')) {
      setOpen(true);
      return;
    }
    if (!open) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (matches.length > 0 ? (prev + 1) % matches.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        matches.length > 0 ? (prev - 1 + matches.length) % matches.length : 0
      );
    } else if (e.key === 'Enter' && matches[activeIndex]) {
      e.preventDefault();
      selectAirport(matches[activeIndex]);
    } else if (e.key === 'Escape') {
      setOpen(false);
      setQuery('');
      inputRef.current?.blur();
    }
  };

  return (
    <div ref={wrapperRef} className="relative space-y-1.5">
      <label htmlFor={id} className="block text-sm font-display font-bold text-[#1D2766]">
        {label}
      </label>

      {/* Main searchable input */}
      <div
        onClick={() => {
          setOpen(true);
          setActiveIndex(0);
          setTimeout(() => inputRef.current?.focus(), 0);
        }}
        className={`w-full min-h-[54px] px-4 py-2.5 rounded-2xl bg-white border-[1.5px] flex items-center justify-between gap-3 cursor-text transition-colors ${
          error
            ? 'border-[#DC2626]'
            : open
            ? 'border-[#0F766E] ring-2 ring-[#0F766E]/15'
            : 'border-[#B8E3DC] hover:border-[#0F766E]'
        }`}
      >
        {!open && (
          <Icon className="w-[18px] h-[18px] text-[#1D2766] shrink-0" aria-hidden="true" />
        )}

        {open ? (
          <div className="flex-1 flex items-center gap-2 min-w-0">
            <input
              ref={inputRef}
              id={id}
              type="text"
              role="combobox"
              aria-expanded={open}
              aria-controls={`${id}-listbox`}
              aria-autocomplete="list"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder={resolvedPlaceholder}
              className="w-full bg-transparent text-[15px] text-[#1D2766] placeholder:text-[#94A3B8] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label={isArabic ? 'مسح البحث' : 'Clear search'}
                onClick={(e) => {
                  e.stopPropagation();
                  setQuery('');
                  setActiveIndex(0);
                  inputRef.current?.focus();
                }}
                className="p-0.5 rounded-full text-[#8A96B2] hover:text-[#1D2766] hover:bg-[#F1F5F9] transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        ) : (
          <button
            id={id}
            type="button"
            aria-expanded={open}
            aria-haspopup="listbox"
            onClick={(e) => {
              e.stopPropagation();
              setOpen(true);
              setQuery('');
              setActiveIndex(0);
              setTimeout(() => inputRef.current?.focus(), 0);
            }}
            className="flex-1 min-w-0 flex items-center justify-between gap-2.5 text-start focus:outline-none"
          >
            {selectedAirport ? (
              <>
                <div className="min-w-0 flex items-center gap-2.5">
                  <CountryFlag
                    countryCode={selectedAirport.countryCode}
                    country={selectedAirport.country}
                  />
                  <span className="text-[15px] font-semibold text-[#1D2766] truncate">
                    {selectedAirport.city}
                  </span>
                </div>
                <span className="font-display font-medium text-[15px] text-[#1D2766] tracking-wide shrink-0">
                  {selectedAirport.iata}
                </span>
              </>
            ) : (
              <span className="text-sm text-[#8A96B2] truncate">{resolvedPlaceholder}</span>
            )}
          </button>
        )}

        {open && (
          <Icon className="w-[18px] h-[18px] text-[#4A5578] shrink-0" aria-hidden="true" />
        )}
      </div>

      {open && (
        <div className="absolute z-40 start-0 end-0 mt-1.5 bg-white rounded-2xl border border-[#CBD5E1] shadow-[0_14px_34px_-10px_rgba(29,39,102,0.16)] overflow-hidden">
          {!hasMinChars ? (
            <div className="px-5 py-4 text-sm text-[#4A5578] leading-snug">
              {isArabic
                ? 'استمر في الكتابة — أدخل 3 أحرف على الأقل (أو حرفين بالعربية)'
                : 'Keep typing — at least 3 characters'}
            </div>
          ) : (
            <ul
              id={`${id}-listbox`}
              role="listbox"
              aria-label={isArabic ? `مدن ${label}` : `${label} cities`}
              className="max-h-72 overflow-y-auto divide-y divide-[#F1F5F9]"
            >
              {matches.length === 0 ? (
                <li className="px-4 py-5 text-xs text-[#6B7699] text-center">
                  {isArabic
                    ? `لم تطابق أي مدينة "${query}". جرّب اسم مدينة عالمية أو رمز IATA من 3 أحرف.`
                    : `No city matched "${query}". Try any world city or 3-letter IATA code.`}
                </li>
              ) : (
                matches.map((airport, idx) => {
                  const isSelected = airport.iata === value;
                  const isActive = idx === activeIndex;
                  return (
                    <li key={airport.iata}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          selectAirport(airport);
                        }}
                        className={`w-full px-4 py-3 text-start flex items-center justify-between gap-3 transition-colors ${
                          isActive || isSelected ? 'bg-[#F0FAF8]' : 'bg-white hover:bg-[#F7FCFB]'
                        }`}
                      >
                        <div className="min-w-0 flex items-center gap-3.5">
                          <CountryFlag
                            countryCode={airport.countryCode}
                            country={airport.country}
                          />
                          <div className="min-w-0 leading-tight">
                            <p className="text-[15px] text-[#1D2766] truncate">
                              <HighlightedCity text={airport.city} query={query} />
                            </p>
                            <p className="text-[13px] text-[#8A96B2] truncate mt-0.5">
                              {airport.country}
                            </p>
                          </div>
                        </div>
                        <span className="font-display font-medium text-[15px] text-[#1D2766] tracking-wide shrink-0 tabular-nums">
                          {airport.iata}
                        </span>
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          )}
        </div>
      )}

      {error && (
        <p role="alert" className="text-xs font-medium text-[#B91C1C]">
          {error}
        </p>
      )}
    </div>
  );
}
