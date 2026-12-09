'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from './LanguageProvider';

interface DatePickerProps {
  id: string;
  label: string;
  value: string; // YYYY-MM-DD
  onChange: (isoDate: string) => void;
  minDate?: string; // YYYY-MM-DD
  maxDate?: string; // YYYY-MM-DD
  error?: string;
  placeholder?: string;
  compact?: boolean;
}

const WEEKDAYS_EN = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as const;
const WEEKDAYS_AR = ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'] as const;

function parseIsoParts(iso?: string): { year: number; month: number; day: number } | null {
  if (!iso) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return null;
  const year = parseInt(match[1], 10);
  const month = parseInt(match[2], 10) - 1;
  const day = parseInt(match[3], 10);
  if (month < 0 || month > 11 || day < 1 || day > 31) return null;
  return { year, month, day };
}

function toIsoDate(year: number, month: number, day: number): string {
  const mm = String(month + 1).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${year}-${mm}-${dd}`;
}

function getTodayIso(): string {
  const now = new Date();
  return toIsoDate(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
}

function formatDisplayDate(iso: string, isArabic: boolean): { main: string; weekday: string } | null {
  const parts = parseIsoParts(iso);
  if (!parts) return null;
  const dt = new Date(Date.UTC(parts.year, parts.month, parts.day));
  const locale = isArabic ? 'ar-u-ca-gregory-nu-latn' : 'en-US';
  const main = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
  const weekday = new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    timeZone: 'UTC',
  }).format(dt);
  return { main, weekday };
}

function formatMonthTitle(year: number, month: number, isArabic: boolean): string {
  const dt = new Date(Date.UTC(year, month, 1));
  const locale = isArabic ? 'ar-u-ca-gregory-nu-latn' : 'en-US';
  return new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
}

export function DatePicker({
  id,
  label,
  value,
  onChange,
  minDate,
  maxDate,
  error,
  placeholder,
  compact = false,
}: DatePickerProps) {
  const { isArabic } = useLanguage();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const resolvedPlaceholder = placeholder ?? (isArabic ? 'اختر التاريخ' : 'Select date');
  const todayIso = useMemo(() => getTodayIso(), []);

  const [viewMonth, setViewMonth] = useState<{ year: number; month: number }>(() => {
    const parsed = parseIsoParts(value) ?? parseIsoParts(minDate) ?? parseIsoParts(todayIso);
    return parsed
      ? { year: parsed.year, month: parsed.month }
      : { year: new Date().getUTCFullYear(), month: new Date().getUTCMonth() };
  });

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleToggle = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        const anchor = parseIsoParts(value) ?? parseIsoParts(minDate) ?? parseIsoParts(todayIso);
        if (anchor) {
          setViewMonth({ year: anchor.year, month: anchor.month });
        }
      }
      return next;
    });
  };

  const shiftMonth = (delta: number) => {
    setViewMonth((prev) => {
      const dt = new Date(Date.UTC(prev.year, prev.month + delta, 1));
      return { year: dt.getUTCFullYear(), month: dt.getUTCMonth() };
    });
  };

  const daysGrid = useMemo(() => {
    const firstWeekday = new Date(Date.UTC(viewMonth.year, viewMonth.month, 1)).getUTCDay();
    const totalDays = new Date(Date.UTC(viewMonth.year, viewMonth.month + 1, 0)).getUTCDate();
    const cells: Array<{ iso: string; day: number } | null> = [];
    for (let i = 0; i < firstWeekday; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= totalDays; d++) {
      cells.push({ iso: toIsoDate(viewMonth.year, viewMonth.month, d), day: d });
    }
    return cells;
  }, [viewMonth.year, viewMonth.month]);

  const canGoPrev = useMemo(() => {
    if (!minDate) return true;
    const minParts = parseIsoParts(minDate);
    if (!minParts) return true;
    return (
      viewMonth.year > minParts.year ||
      (viewMonth.year === minParts.year && viewMonth.month > minParts.month)
    );
  }, [minDate, viewMonth.year, viewMonth.month]);

  const canGoNext = useMemo(() => {
    if (!maxDate) return true;
    const maxParts = parseIsoParts(maxDate);
    if (!maxParts) return true;
    return (
      viewMonth.year < maxParts.year ||
      (viewMonth.year === maxParts.year && viewMonth.month < maxParts.month)
    );
  }, [maxDate, viewMonth.year, viewMonth.month]);

  const formatted = value ? formatDisplayDate(value, isArabic) : null;
  const weekdays = isArabic ? WEEKDAYS_AR : WEEKDAYS_EN;
  const PrevIcon = isArabic ? ChevronRight : ChevronLeft;
  const NextIcon = isArabic ? ChevronLeft : ChevronRight;

  return (
    <div ref={wrapperRef} className="relative space-y-1.5">
      <label
        htmlFor={id}
        className={`block font-display font-bold text-[#1D2766] ${
          compact ? 'text-xs' : 'text-sm'
        }`}
      >
        {label}
      </label>

      <button
        id={id}
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={handleToggle}
        className={`w-full ${
          compact ? 'min-h-[46px] py-2.5' : 'min-h-[54px] py-2.5'
        } px-4 rounded-2xl bg-white border-[1.5px] flex items-center justify-between gap-3 text-start transition-colors cursor-pointer focus:outline-none ${
          error
            ? 'border-[#DC2626]'
            : open
            ? 'border-[#0F766E] ring-2 ring-[#0F766E]/15'
            : 'border-[#B8E3DC] hover:border-[#0F766E]'
        }`}
      >
        <span className="inline-flex items-center gap-2.5 min-w-0">
          {!open && (
            <Calendar className="w-[18px] h-[18px] text-[#1D2766] shrink-0" aria-hidden="true" />
          )}
          {formatted ? (
            <span className="text-[15px] font-semibold text-[#1D2766] tabular-nums truncate">
              {formatted.main}
            </span>
          ) : (
            <span className="text-sm text-[#94A3B8] truncate">{resolvedPlaceholder}</span>
          )}
        </span>

        {open ? (
          <Calendar className="w-[18px] h-[18px] text-[#0F766E] shrink-0" aria-hidden="true" />
        ) : formatted ? (
          <span className="font-display font-medium text-xs uppercase tracking-wide text-[#64748B] shrink-0">
            {formatted.weekday}
          </span>
        ) : null}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={isArabic ? `اختر ${label}` : `Choose ${label}`}
          className="absolute z-40 start-0 mt-1.5 w-full min-w-[280px] max-w-[330px] bg-white rounded-2xl border border-[#CBD5E1] shadow-[0_14px_34px_-10px_rgba(29,39,102,0.16)] overflow-hidden p-4 space-y-3"
        >
          {/* Month Header */}
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#F1F5F9]">
            <button
              type="button"
              disabled={!canGoPrev}
              onClick={() => shiftMonth(-1)}
              aria-label={isArabic ? 'الشهر السابق' : 'Previous month'}
              className="w-8 h-8 rounded-xl inline-flex items-center justify-center text-[#1D2766] hover:bg-[#F0FAF8] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <PrevIcon className="w-4 h-4" />
            </button>
            <span className="font-display font-bold text-sm text-[#1D2766]">
              {formatMonthTitle(viewMonth.year, viewMonth.month, isArabic)}
            </span>
            <button
              type="button"
              disabled={!canGoNext}
              onClick={() => shiftMonth(1)}
              aria-label={isArabic ? 'الشهر التالي' : 'Next month'}
              className="w-8 h-8 rounded-xl inline-flex items-center justify-center text-[#1D2766] hover:bg-[#F0FAF8] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <NextIcon className="w-4 h-4" />
            </button>
          </div>

          {/* Weekday Labels */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {weekdays.map((wd) => (
              <span
                key={wd}
                className="text-[11px] font-display font-semibold text-[#8A96B2] py-1"
              >
                {wd}
              </span>
            ))}
          </div>

          {/* Day Cells */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {daysGrid.map((cell, idx) => {
              if (!cell) {
                return <span key={`empty-${idx}`} className="h-9" />;
              }
              const isSelected = cell.iso === value;
              const isToday = cell.iso === todayIso;
              const isDisabled =
                (minDate ? cell.iso < minDate : false) ||
                (maxDate ? cell.iso > maxDate : false);

              return (
                <button
                  key={cell.iso}
                  type="button"
                  disabled={isDisabled}
                  aria-pressed={isSelected}
                  onClick={() => {
                    onChange(cell.iso);
                    setOpen(false);
                  }}
                  className={`h-9 w-full rounded-xl text-[13px] tabular-nums transition-colors ${
                    isDisabled
                      ? 'text-[#CBD5E1] cursor-not-allowed'
                      : isSelected
                      ? 'bg-[#0F766E] text-white font-bold shadow-[0_2px_6px_rgba(15,118,110,0.3)]'
                      : isToday
                      ? 'bg-[#EAFBF8] text-[#0F766E] font-bold border border-[#9FE4D9] hover:bg-[#D5F7F1]'
                      : 'text-[#1D2766] font-medium hover:bg-[#F0FAF8] cursor-pointer'
                  }`}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>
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
