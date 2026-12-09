'use client';

import {
  Building2,
  Calendar,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Star,
} from 'lucide-react';
import type { LiveHotelOffer } from '@/lib/gojinko';
import { useLanguage } from './LanguageProvider';

interface HotelOfferListProps {
  offers: LiveHotelOffer[];
  selectedOfferId: string | null;
  onSelect: (offerId: string) => void;
}

const MAX_VISIBLE_HOTELS = 3;

function formatHotelDate(isoDate: string, isArabic: boolean): string {
  const parsed = Date.parse(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed)) return isoDate;
  return new Intl.DateTimeFormat(isArabic ? 'ar-u-ca-gregory-nu-latn' : 'en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(parsed));
}

export function HotelOfferList({
  offers,
  selectedOfferId,
  onSelect,
}: HotelOfferListProps) {
  const { isArabic } = useLanguage();
  const visible = offers.slice(0, MAX_VISIBLE_HOTELS);

  return (
    <div className="space-y-3">
      {visible.map((hotel, index) => {
        const isSelected = hotel.id === selectedOfferId;
        return (
          <button
            key={hotel.id}
            type="button"
            onClick={() => onSelect(hotel.id)}
            aria-pressed={isSelected}
            className={`w-full text-start rounded-2xl border p-4 space-y-3 transition-all focus:outline-2 focus:outline-[#1D2766] ${
              isSelected
                ? 'bg-[#EAFBF8]/70 border-[#0F766E] ring-1 ring-[#0F766E]'
                : 'bg-white border-[#CBE7E2] hover:border-[#0F766E]/60'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#DCEEEB]/80">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-display font-bold text-[#4A5578]">
                  {isArabic
                    ? `الخيار ${index + 1} · ${hotel.nights} ${hotel.nights === 1 ? 'ليلة' : 'ليالٍ'}`
                    : `Option ${index + 1} · ${hotel.nights} ${hotel.nights === 1 ? 'Night' : 'Nights'}`}
                </span>
                {typeof hotel.rating === 'number' && hotel.rating > 0 && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FEF3C7]/70 border border-[#FDE68A] text-[10px] font-display font-bold text-[#92400E] tabular-nums">
                    <Star className="w-2.5 h-2.5 fill-current" aria-hidden="true" />
                    {hotel.rating.toFixed(1)}
                  </span>
                )}
              </div>

              <span
                className={`inline-flex items-center gap-1 text-[11px] font-display font-bold ${
                  isSelected ? 'text-[#0F766E]' : 'text-[#1D2766]'
                }`}
              >
                {isSelected ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isArabic ? 'تم الاختيار' : 'Selected'}</span>
                  </>
                ) : (
                  <span>{isArabic ? 'اختر الفندق' : 'Select hotel'}</span>
                )}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <p className="font-display font-bold text-sm sm:text-base text-[#1D2766] flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                  <span className="truncate">{hotel.hotelName}</span>
                </p>
                <p className="text-xs text-[#4A5578] flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{hotel.address}</span>
                </p>
              </div>

              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EEFBF0] border border-[#BBE5C0] text-[11px] font-semibold text-[#0F766E] shrink-0 self-start">
                <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                {hotel.cancellationPolicy}
              </span>
            </div>

            <div className="rounded-xl bg-[#F8FEFD] border border-[#DCEEEB] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#1D2766] tabular-nums">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Calendar className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                <span>
                  {isArabic ? 'الدخول:' : 'Check-in:'}{' '}
                  <strong>{formatHotelDate(hotel.checkInDate, isArabic)}</strong>
                </span>
                <span aria-hidden="true">→</span>
                <span>
                  {isArabic ? 'المغادرة:' : 'Check-out:'}{' '}
                  <strong>{formatHotelDate(hotel.checkOutDate, isArabic)}</strong>
                </span>
              </span>
              <span className="text-[11px] font-medium text-[#4A5578]">{hotel.roomType}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
