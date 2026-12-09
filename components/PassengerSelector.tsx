'use client';

import { Minus, Plus } from 'lucide-react';
import { useLanguage } from './LanguageProvider';
import type { Locale } from '@/lib/i18n';

export interface PassengerCounts {
  adults: number;
  children: number;
  infants: number;
}

interface PassengerSelectorProps {
  value: PassengerCounts;
  onChange: (next: PassengerCounts) => void;
  maxPassengers?: number;
}

export function formatPassengerSummary(
  { adults, children, infants }: PassengerCounts,
  lang: Locale = 'en'
): string {
  const parts: string[] = [];
  if (lang === 'ar') {
    if (adults > 0) parts.push(`${adults} ${adults === 1 ? 'بالغ' : 'بالغين'}`);
    if (children > 0) parts.push(`${children} ${children === 1 ? 'طفل' : 'أطفال'}`);
    if (infants > 0) parts.push(`${infants} ${infants === 1 ? 'رضيع' : 'رضّع'}`);
    return parts.join('، ') || '1 بالغ';
  }
  if (adults > 0) parts.push(`${adults} ${adults === 1 ? 'Adult' : 'Adults'}`);
  if (children > 0) parts.push(`${children} ${children === 1 ? 'Child' : 'Children'}`);
  if (infants > 0) parts.push(`${infants} ${infants === 1 ? 'Infant' : 'Infants'}`);
  return parts.join(', ') || '1 Adult';
}

export function PassengerSelector({
  value,
  onChange,
  maxPassengers = 9,
}: PassengerSelectorProps) {
  const { isArabic } = useLanguage();
  const total = value.adults + value.children + value.infants;
  const atMax = total >= maxPassengers;

  const updateAdults = (delta: number) => {
    const nextAdults = Math.max(1, value.adults + delta);
    if (delta > 0 && total >= maxPassengers) return;
    const nextInfants = Math.min(value.infants, nextAdults);
    onChange({ ...value, adults: nextAdults, infants: nextInfants });
  };

  const updateChildren = (delta: number) => {
    const nextChildren = Math.max(0, value.children + delta);
    if (delta > 0 && total >= maxPassengers) return;
    onChange({ ...value, children: nextChildren });
  };

  const updateInfants = (delta: number) => {
    const nextInfants = Math.max(0, value.infants + delta);
    if (delta > 0 && (total >= maxPassengers || nextInfants > value.adults)) return;
    onChange({ ...value, infants: nextInfants });
  };

  const rows = [
    {
      key: 'adults',
      label: isArabic ? 'بالغون' : 'Adults',
      ageRange: '(12+)',
      count: value.adults,
      canDec: value.adults > 1,
      canInc: !atMax,
      onDec: () => updateAdults(-1),
      onInc: () => updateAdults(1),
    },
    {
      key: 'children',
      label: isArabic ? 'أطفال' : 'Children',
      ageRange: '(2 - 11)',
      count: value.children,
      canDec: value.children > 0,
      canInc: !atMax,
      onDec: () => updateChildren(-1),
      onInc: () => updateChildren(1),
    },
    {
      key: 'infants',
      label: isArabic ? 'رضّع' : 'Infants',
      ageRange: '(0 - 1)',
      count: value.infants,
      canDec: value.infants > 0,
      canInc: !atMax && value.infants < value.adults,
      onDec: () => updateInfants(-1),
      onInc: () => updateInfants(1),
    },
  ];

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-display font-bold text-[#1D2766] tabular-nums">
          {isArabic ? 'المسافرون' : 'Passengers'}{' '}
          <span className="text-[#0F766E] font-bold">({total})</span>
        </p>
        <span className="text-xs text-[#6B7699]">
          {isArabic ? `الحد الأقصى ${maxPassengers} لكل حجز` : `Max ${maxPassengers} per booking`}
        </span>
      </div>

      <div
        role="group"
        aria-label={isArabic ? 'المسافرون' : 'Passengers'}
        className="w-full bg-white rounded-2xl border border-[#DCEEEB] px-5 sm:px-6 divide-y divide-[#EEF2F6]"
      >
        {rows.map((row) => (
          <div
            key={row.key}
            className="py-4 flex items-center justify-between gap-4"
          >
            <p className="text-[15px] sm:text-base text-[#1D2766]">
              <span className="font-display font-semibold">{row.label}</span>{' '}
              <span className="text-sm font-normal text-[#64748B]" dir="ltr">
                {row.ageRange}
              </span>
            </p>

            <div className="flex items-center gap-4 sm:gap-5">
              <button
                type="button"
                aria-label={isArabic ? `تقليل ${row.label}` : `Decrease ${row.label}`}
                disabled={!row.canDec}
                onClick={row.onDec}
                className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                  row.canDec
                    ? 'border-[#CBD5E1] text-[#334155] hover:border-[#0F766E] hover:bg-[#F0FAF8] hover:text-[#0F766E] cursor-pointer'
                    : 'border-[#EEF2F6] text-[#CBD5E1] cursor-not-allowed'
                }`}
              >
                <Minus className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>

              <span className="w-5 text-center font-display font-bold text-[15px] sm:text-base text-[#0F172A] tabular-nums">
                {row.count}
              </span>

              <button
                type="button"
                aria-label={isArabic ? `زيادة ${row.label}` : `Increase ${row.label}`}
                disabled={!row.canInc}
                onClick={row.onInc}
                className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                  row.canInc
                    ? 'border-[#CBD5E1] text-[#334155] hover:border-[#0F766E] hover:bg-[#F0FAF8] hover:text-[#0F766E] cursor-pointer'
                    : 'border-[#EEF2F6] text-[#CBD5E1] cursor-not-allowed'
                }`}
              >
                <Plus className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
