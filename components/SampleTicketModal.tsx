'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { SAMPLE_RESERVATION } from '@/lib/booking';
import { ReservationTicketCard } from './ReservationTicketCard';
import { useLanguage } from './LanguageProvider';

interface SampleTicketModalProps {
  open: boolean;
  onClose: () => void;
}

export function SampleTicketModal({ open, onClose }: SampleTicketModalProps) {
  const { isArabic } = useLanguage();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sample-ticket-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1D2766]/60 backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-[#F6FCFB] rounded-3xl border border-[#CBE7E2] p-5 sm:p-7 space-y-5 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#4A5578]">
              {isArabic
                ? 'نموذج قسيمة حجز طيران · تذكرة وهمية السعودية'
                : 'Sample Flight Reservation Voucher · Dummy Ticket KSA'}
            </p>
            <h2
              id="sample-ticket-title"
              className="font-display font-bold text-xl sm:text-2xl text-[#1D2766]"
            >
              {isArabic
                ? 'هكذا يبدو خط سير رحلتك الموثق'
                : 'What your verified itinerary looks like'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isArabic ? 'إغلاق معاينة النموذج' : 'Close sample ticket preview'}
            className="w-10 h-10 rounded-full bg-white border border-[#CBE7E2] hover:bg-[#EAFBF8] flex items-center justify-center text-[#1D2766] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <ReservationTicketCard reservation={SAMPLE_RESERVATION} />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <p className="text-xs text-[#4A5578]">
            {isArabic ? (
              <>
                يمكنك تجربة التحقق من الرمز التجريبي{' '}
                <span className="font-mono font-bold text-[#1D2766]" dir="ltr">
                  K7M9QX
                </span>{' '}
                في صفحة التحقق من PNR.
              </>
            ) : (
              <>
                You can test verifying sample PNR{' '}
                <span className="font-mono font-bold text-[#1D2766]">K7M9QX</span> on our PNR Lookup page.
              </>
            )}
          </p>
          <Link
            href="/order"
            onClick={onClose}
            className="btn-sparkling-gold inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-display font-bold whitespace-nowrap"
          >
            {isArabic
              ? 'احجز تذكرتك الخاصة — 30 ر.س'
              : 'Book Your Own Reservation — 30 SAR'}
          </Link>
        </div>
      </div>
    </div>
  );
}
