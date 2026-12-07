'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Check,
  Copy,
  Plane,
  Printer,
  ShieldCheck,
  Clock,
  ExternalLink,
} from 'lucide-react';
import type { ReservationRecord } from '@/lib/booking';

interface ReservationTicketCardProps {
  reservation: ReservationRecord;
  showActions?: boolean;
}

export function ReservationTicketCard({
  reservation,
  showActions = true,
}: ReservationTicketCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyPnr = async () => {
    try {
      await navigator.clipboard.writeText(reservation.pnr);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard unavailable
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const validUntilFormatted = new Date(reservation.validUntil).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
    hour12: false,
  });

  return (
    <div className="print-ticket bg-white rounded-3xl border border-[#CBE7E2] overflow-hidden text-[#1D2766]">
      {/* Top Airline & PNR Header */}
      <div className="bg-[#EAFBF8] px-6 py-5 border-b border-[#CBE7E2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-[#4A5578] font-medium">
            <span>Electronic Flight Reservation</span>
            <span aria-hidden="true">·</span>
            <span>{reservation.gdsSystem}</span>
            <span aria-hidden="true">·</span>
            <span>dummyticketksa.com</span>
          </div>
          <h3 className="font-display font-bold text-xl text-[#1D2766]">
            {reservation.passengerTitle}. {reservation.firstName} {reservation.lastName}
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-white border border-[#B8E3DC] rounded-2xl px-4 py-2.5 flex items-center gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#4A5578] font-semibold">
                Booking PNR
              </p>
              <p className="font-mono font-bold text-xl tracking-widest text-[#1D2766] tabular-nums">
                {reservation.pnr}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyPnr}
              aria-label={`Copy PNR ${reservation.pnr}`}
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
            Status: {reservation.status === 'SCHEDULED' ? 'Scheduled Activation' : 'Confirmed Hold (HK)'}
          </span>
        </div>
        <div className="flex items-center gap-3 text-[#4A5578] tabular-nums">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            Valid until {validUntilFormatted} UTC ({reservation.validityHours}h)
          </span>
          <span aria-hidden="true">·</span>
          <span>Ref: {reservation.bookingReference}</span>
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
                <span className="font-mono bg-[#EAFBF8] px-2 py-0.5 rounded-md border border-[#CBE7E2]">
                  {seg.flightNumber}
                </span>
                <span>{seg.airlineName}</span>
                <span aria-hidden="true">·</span>
                <span>{seg.aircraft}</span>
              </div>
              <div className="flex items-center gap-2 tabular-nums">
                <span>{seg.departureDate}</span>
                <span aria-hidden="true">·</span>
                <span>{seg.cabin}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-4">
              <div>
                <p className="font-mono text-2xl font-bold text-[#1D2766] tabular-nums">
                  {seg.originIata}
                </p>
                <p className="text-sm font-medium text-[#1D2766]">{seg.originCity}</p>
                <p className="text-xs text-[#4A5578] tabular-nums mt-0.5">
                  Departs {seg.departureTime} · {seg.terminalDeparture}
                </p>
              </div>

              <div className="flex flex-col items-center justify-center text-center py-1">
                <span className="text-xs font-medium text-[#4A5578] tabular-nums mb-1.5">
                  {seg.duration} · Non-stop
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
                  Arrives {seg.arrivalTime} · {seg.terminalArrival}
                </p>
              </div>
            </div>
          </div>
        ))}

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
                Total Paid: ${reservation.totalUsd} USD ({reservation.totalSar} SAR)
              </p>
              <p>Issued for {reservation.email}</p>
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
                Print / Save PDF
              </button>
              <Link
                href={`/verify?pnr=${encodeURIComponent(reservation.pnr)}&lastName=${encodeURIComponent(reservation.lastName)}`}
                className="btn-sparkling-gold inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-display font-bold whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                Verify This PNR
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
