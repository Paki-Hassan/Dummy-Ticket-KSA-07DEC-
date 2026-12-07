'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Minus, Plus, User } from 'lucide-react';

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

export function formatPassengerSummary({ adults, children, infants }: PassengerCounts): string {
  const parts: string[] = [];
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
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const total = value.adults + value.children + value.infants;
  const atMax = total >= maxPassengers;

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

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
      label: 'Adults',
      sublabel: '>12 years',
      count: value.adults,
      canDec: value.adults > 1,
      canInc: !atMax,
      onDec: () => updateAdults(-1),
      onInc: () => updateAdults(1),
    },
    {
      key: 'children',
      label: 'Children',
      sublabel: '2-11 years',
      count: value.children,
      canDec: value.children > 0,
      canInc: !atMax,
      onDec: () => updateChildren(-1),
      onInc: () => updateChildren(1),
    },
    {
      key: 'infants',
      label: 'Infants',
      sublabel: '<2 years',
      count: value.infants,
      canDec: value.infants > 0,
      canInc: !atMax && value.infants < value.adults,
      onDec: () => updateInfants(-1),
      onInc: () => updateInfants(1),
    },
  ];

  return (
    <div ref={wrapperRef} className="relative space-y-1.5">
      <label
        htmlFor="passengers-selector"
        className="block text-sm font-display font-bold text-[#1D2766]"
      >
        Passengers
      </label>

      {open && (
        <div
          role="dialog"
          aria-label="Select passengers"
          className="absolute z-40 left-0 sm:w-[320px] w-full bottom-[calc(100%-1.5rem)] mb-2 bg-white rounded-2xl border border-[#1D2766]/80 shadow-[0_14px_34px_-10px_rgba(29,39,102,0.22)] divide-y divide-[#EEF2F6] overflow-hidden"
        >
          {rows.map((row) => (
            <div
              key={row.key}
              className="px-5 py-4 flex items-center justify-between gap-4"
            >
              <div className="leading-tight">
                <p className="font-display font-semibold text-[15px] text-[#1D2766]">
                  {row.label}
                </p>
                <p className="text-xs text-[#8A96B2] mt-0.5">{row.sublabel}</p>
              </div>

              <div className="flex items-center gap-3.5">
                <button
                  type="button"
                  aria-label={`Decrease ${row.label}`}
                  disabled={!row.canDec}
                  onClick={row.onDec}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                    row.canDec
                      ? 'bg-[#1D2766] hover:bg-[#141C4D] text-white cursor-pointer'
                      : 'bg-[#F1F3F7] text-[#9AA3B8] cursor-not-allowed'
                  }`}
                >
                  <Minus className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
                </button>

                <span className="w-4 text-center font-display font-semibold text-[15px] text-[#1D2766] tabular-nums">
                  {row.count}
                </span>

                <button
                  type="button"
                  aria-label={`Increase ${row.label}`}
                  disabled={!row.canInc}
                  onClick={row.onInc}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                    row.canInc
                      ? 'bg-[#1D2766] hover:bg-[#141C4D] text-white cursor-pointer'
                      : 'bg-[#F1F3F7] text-[#9AA3B8] cursor-not-allowed'
                  }`}
                >
                  <Plus className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        id="passengers-selector"
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((o) => !o)}
        className={`w-full min-h-[54px] px-4 py-3 rounded-2xl bg-white border-[1.5px] flex items-center justify-between gap-3 text-left transition-colors ${
          open
            ? 'border-[#1D2766] ring-2 ring-[#1D2766]/10'
            : 'border-[#B8E3DC] hover:border-[#1D2766]'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <User className="w-[18px] h-[18px] text-[#1D2766] shrink-0" aria-hidden="true" />
          <span className="text-[15px] font-medium text-[#1D2766] truncate">
            {formatPassengerSummary(value)}
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-[#1D2766] shrink-0 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <p className="text-xs text-[#6B7699]">
        Max {maxPassengers} passengers per booking.
      </p>
    </div>
  );
}
