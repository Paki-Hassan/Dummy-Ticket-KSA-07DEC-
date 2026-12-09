'use client';

import {
  CheckCircle2,
  Plane,
  PlaneLanding,
  PlaneTakeoff,
} from 'lucide-react';
import type { LiveFlightLeg, LiveFlightOffer } from '@/lib/gojinko';
import { AirlineLogo } from './AirlineLogo';
import { useLanguage } from './LanguageProvider';

interface FlightOfferListProps {
  offers: LiveFlightOffer[];
  selectedOfferId: string | null;
  onSelect: (offerId: string) => void;
  destination: string;
}

const MAX_VISIBLE_OPTIONS = 3;

function buildFallbackLeg(offer: LiveFlightOffer, destination: string): LiveFlightLeg {
  const destUpper = destination.toUpperCase();
  const outboundEndIdx = offer.segments.findIndex((s) => s.destinationIata === destUpper);
  const segs =
    outboundEndIdx >= 0 ? offer.segments.slice(0, outboundEndIdx + 1) : [offer.segments[0]];
  const first = segs[0];
  const last = segs[segs.length - 1];
  return {
    direction: 'outbound',
    originIata: first.originIata,
    originCity: first.originCity,
    destinationIata: last.destinationIata,
    destinationCity: last.destinationCity,
    departureDate: first.departureDate,
    departureTime: first.departureTime,
    arrivalDate: last.departureDate,
    arrivalTime: last.arrivalTime,
    dayOffset: 0,
    duration: offer.totalDuration,
    stops: Math.max(0, segs.length - 1),
    airlineCode: offer.airlineCode,
    airlineName: offer.airlineName,
    segments: segs,
    layovers: segs.slice(0, -1).map((s) => ({
      airportIata: s.destinationIata,
      airportCity: s.destinationCity,
      duration: '—',
    })),
  };
}

function formatShortDate(isoDate: string, isArabic: boolean): string {
  const parsed = Date.parse(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed)) return isoDate;
  return new Intl.DateTimeFormat(isArabic ? 'ar-u-ca-gregory-nu-latn' : 'en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(parsed));
}

function LegSummaryRow({
  leg,
  showDirectionBadge,
  isArabic,
}: {
  leg: LiveFlightLeg;
  showDirectionBadge: boolean;
  isArabic: boolean;
}) {
  const flightNums = leg.segments.map((s) => s.flightNumber).join(' · ');
  const stopLabel = isArabic
    ? leg.stops === 0
      ? 'مباشر'
      : leg.stops === 1
        ? `توقف واحد${leg.layovers[0] ? ` عبر ${leg.layovers[0].airportIata}` : ''}`
        : `${leg.stops} توقفات${
            leg.layovers.length > 0
              ? ` عبر ${leg.layovers.map((l) => l.airportIata).join(', ')}`
              : ''
          }`
    : leg.stops === 0
      ? 'Non-stop'
      : leg.stops === 1
        ? `1 stop${leg.layovers[0] ? ` via ${leg.layovers[0].airportIata}` : ''}`
        : `${leg.stops} stops${
            leg.layovers.length > 0
              ? ` via ${leg.layovers.map((l) => l.airportIata).join(', ')}`
              : ''
          }`;

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <AirlineLogo code={leg.airlineCode} name={leg.airlineName} size="md" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              {showDirectionBadge && (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#EAFBF8] border border-[#B8E3DC] text-[10px] font-display font-bold uppercase tracking-wide text-[#0F766E]">
                  {leg.direction === 'outbound' ? (
                    <PlaneTakeoff className="w-2.5 h-2.5" aria-hidden="true" />
                  ) : (
                    <PlaneLanding className="w-2.5 h-2.5" aria-hidden="true" />
                  )}
                  {leg.direction === 'outbound'
                    ? isArabic
                      ? 'الذهاب'
                      : 'Outbound'
                    : isArabic
                      ? 'العودة'
                      : 'Return'}
                </span>
              )}
              <span className="font-display font-bold text-xs sm:text-sm text-[#1D2766] truncate">
                {leg.airlineName}
              </span>
            </div>
            <p className="text-[11px] text-[#4A5578] flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
              <span className="font-mono" dir="ltr">
                {flightNums}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-display font-extrabold text-xs text-[#0B122C] tabular-nums">
                {formatShortDate(leg.departureDate, isArabic)}
              </span>
            </p>
          </div>
        </div>

        <span
          className={`text-[11px] font-semibold px-2 py-0.5 rounded-md tabular-nums ${
            leg.stops === 0
              ? 'bg-[#EEFBF0] text-[#0F766E] border border-[#BBE5C0]'
              : 'bg-[#FEF3C7]/70 text-[#92400E] border border-[#FDE68A]'
          }`}
        >
          {stopLabel}
        </span>
      </div>

      {/* Horizontal Time & Route Bar */}
      <div dir="ltr" className="grid grid-cols-[auto_1fr_auto] items-center gap-3 pt-0.5">
        <div className="text-left tabular-nums">
          <p className="font-display font-extrabold text-base sm:text-lg leading-tight text-[#1D2766]">
            {leg.departureTime}
          </p>
          <p className="text-[11px] font-mono font-bold text-[#3D496B]">
            {leg.originIata}
          </p>
        </div>

        <div className="flex flex-col items-center gap-1 px-1 min-w-[90px]">
          <span className="text-[11px] font-medium text-[#4A5578] tabular-nums">
            {leg.duration}
          </span>
          <div className="relative w-full flex items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1D2766] shrink-0" />
            <span className="h-[1.5px] flex-1 bg-[#B8E3DC]" />
            {leg.layovers.map((lay, i) => (
              <span
                key={`${lay.airportIata}-${i}`}
                title={`Transit in ${lay.airportCity} (${lay.airportIata}) · ${lay.duration}`}
                className="flex items-center flex-1"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#FEF3C7] border-2 border-[#D97706] shrink-0" />
                <span className="h-[1.5px] flex-1 bg-[#B8E3DC]" />
              </span>
            ))}
            <Plane className="w-3.5 h-3.5 text-[#0F766E] shrink-0 ml-0.5" aria-hidden="true" />
          </div>
          {leg.stops === 0 ? (
            <span className="text-[10px] font-medium text-[#0F766E]">
              {isArabic ? 'رحلة مباشرة' : 'Direct flight'}
            </span>
          ) : (
            <span className="text-[10px] font-medium text-[#92400E] text-center truncate max-w-full">
              {leg.layovers
                .map((l) =>
                  l.duration !== '—'
                    ? isArabic
                      ? `${l.duration} في ${l.airportCity} (${l.airportIata})`
                      : `${l.duration} in ${l.airportCity} (${l.airportIata})`
                    : isArabic
                      ? `ترانزيت في ${l.airportCity} (${l.airportIata})`
                      : `Transit in ${l.airportCity} (${l.airportIata})`
                )
                .join(' · ')}
            </span>
          )}
        </div>

        <div className="text-right tabular-nums">
          <p className="font-display font-extrabold text-base sm:text-lg leading-tight text-[#1D2766]">
            {leg.arrivalTime}
            {leg.dayOffset > 0 && (
              <sup className="ml-0.5 text-[10px] font-bold text-[#B45309]">
                +{leg.dayOffset}d
              </sup>
            )}
          </p>
          <p className="text-[11px] font-mono font-bold text-[#3D496B]">
            {leg.destinationIata}
          </p>
        </div>
      </div>
    </div>
  );
}

export function FlightOfferList({
  offers,
  selectedOfferId,
  onSelect,
  destination,
}: FlightOfferListProps) {
  const { isArabic } = useLanguage();
  const visibleOffers = offers.slice(0, MAX_VISIBLE_OPTIONS);

  return (
    <div className="space-y-3">
      {visibleOffers.map((offer, index) => {
        const isSelected = offer.id === selectedOfferId;
        const outbound = offer.outboundLeg ?? buildFallbackLeg(offer, destination);
        const inbound = offer.returnLeg;
        const isRoundTrip = Boolean(inbound);

        return (
          <button
            key={offer.id}
            type="button"
            onClick={() => onSelect(offer.id)}
            aria-pressed={isSelected}
            className={`w-full text-start rounded-2xl border p-4 space-y-3.5 transition-all focus:outline-2 focus:outline-[#1D2766] ${
              isSelected
                ? 'bg-[#EAFBF8]/70 border-[#0F766E] ring-1 ring-[#0F766E]'
                : 'bg-white border-[#CBE7E2] hover:border-[#0F766E]/60'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#DCEEEB]/80">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-display font-bold text-[#4A5578]">
                  {isArabic
                    ? `الخيار ${index + 1} · ${isRoundTrip ? 'ذهاب وعودة' : 'ذهاب فقط'}`
                    : `Option ${index + 1} · ${isRoundTrip ? 'Round-Trip' : 'One-Way'}`}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-[#F1F5F9] border border-[#CBD5E1] text-[10px] font-display font-bold text-[#1D2766]">
                  {isArabic ? 'الدرجة السياحية (Y)' : 'Economy (Y-Class)'}
                </span>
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
                  <span>{isArabic ? 'اختر الرحلة' : 'Select flight'}</span>
                )}
              </span>
            </div>

            <LegSummaryRow leg={outbound} showDirectionBadge={isRoundTrip} isArabic={isArabic} />

            {inbound && (
              <div className="pt-3 border-t border-dashed border-[#B8E3DC]">
                <LegSummaryRow leg={inbound} showDirectionBadge isArabic={isArabic} />
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
