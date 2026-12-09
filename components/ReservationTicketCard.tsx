'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Building2,
  Calendar,
  Check,
  Copy,
  Plane,
  Printer,
  ShieldCheck,
  Clock,
  ExternalLink,
} from 'lucide-react';
import type { ReservationRecord } from '@/lib/booking';
import { useLanguage } from './LanguageProvider';

interface ReservationTicketCardProps {
  reservation: ReservationRecord;
  showActions?: boolean;
}

export function ReservationTicketCard({
  reservation,
  showActions = true,
}: ReservationTicketCardProps) {
  const { isArabic } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyPnr = async () => {
    try {
      await navigator.clipboard.writeText(reservation.pnr);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const validUntilFormatted = new Date(reservation.validUntil).toLocaleString(
    isArabic ? 'ar-u-ca-gregory-nu-latn' : 'en-US',
    {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'UTC',
      hour12: false,
    }
  );

  return (
    <div className="print-ticket bg-white rounded-3xl border border-[#CBE7E2] overflow-hidden text-[#1D2766]">
      {/* Top Airline & PNR Header */}
      <div className="bg-[#EAFBF8] px-6 py-5 border-b border-[#CBE7E2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5578] font-medium">
            <span>
              {isArabic ? 'حجز طيران إلكتروني' : 'Electronic Flight Reservation'}
            </span>
            <span aria-hidden="true">·</span>
            <span dir="ltr">{reservation.gdsSystem}</span>
            <span aria-hidden="true">·</span>
            <span dir="ltr">dummyticketksa.com</span>
          </div>
          {reservation.passengers && reservation.passengers.length > 1 ? (
            <div className="space-y-1.5">
              <h3 className="font-display font-bold text-lg sm:text-xl text-[#1D2766]" dir="ltr">
                {reservation.passengerTitle}. {reservation.firstName} {reservation.lastName}{' '}
                <span className="text-xs font-semibold text-[#0F766E]">
                  (+{reservation.passengers.length - 1})
                </span>
              </h3>
              <div className="flex flex-wrap gap-1.5" dir="ltr">
                {reservation.passengers.map((p, idx) => (
                  <span
                    key={`${p.type}-${idx}`}
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white border border-[#CBE7E2] text-[11px] font-medium text-[#1D2766]"
                  >
                    <span>
                      {p.title}. {p.firstName} {p.lastName}
                    </span>
                    <span className="text-[#4A5578] uppercase text-[10px]">({p.type})</span>
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <h3 className="font-display font-bold text-xl text-[#1D2766]" dir="ltr">
              {reservation.passengerTitle}. {reservation.firstName} {reservation.lastName}
            </h3>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-white border border-[#B8E3DC] rounded-2xl px-4 py-2.5 flex items-center gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#4A5578] font-semibold">
                {isArabic ? 'رمز الحجز PNR' : 'Booking PNR'}
              </p>
              <p className="font-mono font-bold text-xl tracking-widest text-[#1D2766] tabular-nums" dir="ltr">
                {reservation.pnr}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyPnr}
              aria-label={isArabic ? `نسخ رمز ${reservation.pnr}` : `Copy PNR ${reservation.pnr}`}
              className="no-print w-9 h-9 rounded-xl bg-[#EAFBF8] hover:bg-[#D5F7F1] flex items-center justify-center text-[#1D2766] transition-colors"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Status & Validity Row */}
      <div className="px-6 py-3.5 bg-[#F6FCFB] border-b border-[#E2F3F0] flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 font-semibold text-[#0F766E]">
          <ShieldCheck className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
          <span>
            {isArabic
              ? `الحالة: ${reservation.status === 'SCHEDULED' ? 'مجدول للتفعيل' : 'حجز مؤكد (HK)'}`
              : `Status: ${reservation.status === 'SCHEDULED' ? 'Scheduled Activation' : 'Confirmed Hold (HK)'}`}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-[#4A5578] tabular-nums">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            {isArabic
              ? `صالح حتى ${validUntilFormatted} UTC (${reservation.validityHours} ساعة)`
              : `Valid until ${validUntilFormatted} UTC (${reservation.validityHours}h)`}
          </span>
          <span aria-hidden="true">·</span>
          <span dir="ltr">
            {isArabic ? `المرجع: ${reservation.bookingReference}` : `Ref: ${reservation.bookingReference}`}
          </span>
        </div>
      </div>

      {/* Flight Segments */}
      <div className="p-6 space-y-5">
        {reservation.segments.map((seg, idx) => (
          <div
            key={`${seg.flightNumber}-${idx}`}
            className="rounded-2xl border border-[#DCEEEB] bg-[#FAFEFD] p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-dashed border-[#CBE7E2] text-xs text-[#4A5578]">
              <div className="flex items-center gap-2 font-semibold text-[#1D2766]">
                <span className="font-mono bg-[#EAFBF8] px-2 py-0.5 rounded-md border border-[#CBE7E2]" dir="ltr">
                  {seg.flightNumber}
                </span>
                <span>{seg.airlineName}</span>
                <span aria-hidden="true">·</span>
                <span dir="ltr">{seg.aircraft}</span>
              </div>
              <div className="flex items-center gap-2 tabular-nums">
                <span dir="ltr">{seg.departureDate}</span>
                <span aria-hidden="true">·</span>
                <span>{seg.cabin}</span>
              </div>
            </div>

            <div dir="ltr" className="grid grid-cols-1 sm:grid-cols-3 items-center gap-4">
              <div>
                <p className="font-mono text-2xl font-bold text-[#1D2766] tabular-nums">
                  {seg.originIata}
                </p>
                <p className="text-sm font-medium text-[#1D2766]">{seg.originCity}</p>
                <p className="text-xs text-[#4A5578] tabular-nums mt-0.5">
                  {isArabic ? 'المغادرة' : 'Departs'} {seg.departureTime} · {seg.terminalDeparture}
                </p>
              </div>

              <div className="flex flex-col items-center justify-center text-center py-1">
                <span className="text-xs font-medium text-[#4A5578] tabular-nums mb-1.5">
                  {seg.duration} · {isArabic ? 'مباشر' : 'Non-stop'}
                </span>
                <div className="w-full flex items-center gap-2">
                  <div className="h-[1px] flex-1 bg-[#B8E3DC]" />
                  <Plane className="w-4 h-4 text-[#1D2766]" aria-hidden="true" />
                  <div className="h-[1px] flex-1 bg-[#B8E3DC]" />
                </div>
                <span className="text-[11px] text-[#4A5578] mt-1.5">
                  {seg.bookingClass}
                </span>
              </div>

              <div className="sm:text-right">
                <p className="font-mono text-2xl font-bold text-[#1D2766] tabular-nums">
                  {seg.destinationIata}
                </p>
                <p className="text-sm font-medium text-[#1D2766]">{seg.destinationCity}</p>
                <p className="text-xs text-[#4A5578] tabular-nums mt-0.5">
                  {isArabic ? 'الوصول' : 'Arrives'} {seg.arrivalTime} · {seg.terminalArrival}
                </p>
              </div>
            </div>
          </div>
        ))}

        {/* Hotel Reservation Voucher (when bundled) */}
        {reservation.hotelReservation && (
          <div className="rounded-2xl border border-[#B8E3DC] bg-[#F4FCFA] p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-dashed border-[#CBE7E2]">
              <div className="flex items-center gap-2 font-display font-bold text-sm text-[#1D2766]">
                <Building2 className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                <span>{isArabic ? 'قسيمة حجز الفندق' : 'Hotel Reservation Voucher'}</span>
              </div>
              <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-white border border-[#CBE7E2] text-[#1D2766]" dir="ltr">
                {reservation.hotelReservation.confirmationCode}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <p className="font-display font-bold text-base text-[#1D2766]">
                  {reservation.hotelReservation.hotelName}
                </p>
                <p className="text-xs text-[#4A5578]">
                  {reservation.hotelReservation.address} · {reservation.hotelReservation.roomType}
                </p>
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-[#EEFBF0] border border-[#BBE5C0] text-[#0F766E] self-start">
                {reservation.hotelReservation.cancellationPolicy}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#1D2766] tabular-nums pt-1">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Calendar className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                {isArabic ? 'تسجيل الدخول:' : 'Check-In:'}{' '}
                <strong dir="ltr">{reservation.hotelReservation.checkInDate}</strong>
              </span>
              <span aria-hidden="true">→</span>
              <span className="inline-flex items-center gap-1.5 font-semibold">
                {isArabic ? 'المغادرة:' : 'Check-Out:'}{' '}
                <strong dir="ltr">{reservation.hotelReservation.checkOutDate}</strong>
              </span>
              <span className="text-[#4A5578]">
                ({reservation.hotelReservation.nights}{' '}
                {isArabic
                  ? reservation.hotelReservation.nights === 1
                    ? 'ليلة'
                    : 'ليالٍ'
                  : reservation.hotelReservation.nights === 1
                    ? 'Night'
                    : 'Nights'}
                )
              </span>
            </div>
          </div>
        )}

        {/* Travel Insurance Policy Certificate (when bundled) */}
        {reservation.insuranceSelection && (
          <div className="rounded-2xl border border-[#B8E3DC] bg-[#F8FEFD] p-5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-dashed border-[#CBE7E2]">
              <div className="flex items-center gap-2 font-display font-bold text-sm text-[#1D2766]">
                <ShieldCheck className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                <span>{isArabic ? 'وثيقة تأمين السفر الطبي' : 'Travel Insurance Policy Certificate'}</span>
              </div>
              <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-white border border-[#CBE7E2] text-[#1D2766]" dir="ltr">
                {reservation.insuranceSelection.policyNumber}
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                <p className="font-display font-bold text-sm text-[#1D2766]">
                  {isArabic
                    ? reservation.insuranceSelection.planNameAr
                    : reservation.insuranceSelection.planName}
                </p>
                <p className="text-[#0F766E] font-semibold">
                  {isArabic
                    ? reservation.insuranceSelection.coverageAmountAr
                    : reservation.insuranceSelection.coverageAmount}
                </p>
              </div>
              <span className="text-[#4A5578] tabular-nums" dir="ltr">
                {reservation.insuranceSelection.startDate} → {reservation.insuranceSelection.endDate}
              </span>
            </div>
          </div>
        )}

        {/* Footer Barcode & Actions */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E2F3F0]">
          <div className="flex items-center gap-4">
            {/* Crisp SVG boarding barcode */}
            <svg
              aria-hidden="true"
              className="h-9 w-36 text-[#1D2766]"
              viewBox="0 0 144 36"
              fill="currentColor"
            >
              <rect x="0" y="2" width="3" height="32" />
              <rect x="6" y="2" width="1.5" height="32" />
              <rect x="10" y="2" width="4" height="32" />
              <rect x="17" y="2" width="2" height="32" />
              <rect x="22" y="2" width="1.5" height="32" />
              <rect x="27" y="2" width="3.5" height="32" />
              <rect x="33" y="2" width="2" height="32" />
              <rect x="38" y="2" width="4" height="32" />
              <rect x="45" y="2" width="1.5" height="32" />
              <rect x="50" y="2" width="3" height="32" />
              <rect x="56" y="2" width="2" height="32" />
              <rect x="62" y="2" width="4" height="32" />
              <rect x="69" y="2" width="1.5" height="32" />
              <rect x="74" y="2" width="3" height="32" />
              <rect x="80" y="2" width="2" height="32" />
              <rect x="85" y="2" width="4" height="32" />
              <rect x="92" y="2" width="1.5" height="32" />
              <rect x="97" y="2" width="3.5" height="32" />
              <rect x="104" y="2" width="2" height="32" />
              <rect x="109" y="2" width="3" height="32" />
              <rect x="115" y="2" width="1.5" height="32" />
              <rect x="120" y="2" width="4" height="32" />
              <rect x="127" y="2" width="2" height="32" />
              <rect x="132" y="2" width="3" height="32" />
              <rect x="138" y="2" width="4" height="32" />
            </svg>
            <div className="text-xs text-[#4A5578] tabular-nums">
              <p className="font-semibold text-[#1D2766]">
                {isArabic
                  ? `الإجمالي المدفوع: ${reservation.totalSar} ر.س`
                  : `Total Paid: ${reservation.totalSar} SAR`}
              </p>
              <p>
                {isArabic
                  ? `صادر لصالح ${reservation.email}`
                  : `Issued for ${reservation.email}`}
              </p>
            </div>
          </div>

          {showActions && (
            <div className="no-print flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#EAFBF8] hover:bg-[#D5F7F1] border border-[#B8E3DC] text-xs font-display font-bold text-[#1D2766] transition-colors whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                {isArabic ? 'طباعة / حفظ PDF' : 'Print / Save PDF'}
              </button>
              <Link
                href={`/verify?pnr=${encodeURIComponent(reservation.pnr)}&lastName=${encodeURIComponent(reservation.lastName)}`}
                className="btn-sparkling-gold inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-display font-bold whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                {isArabic ? 'التحقق من هذا الـ PNR' : 'Verify This PNR'}
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
