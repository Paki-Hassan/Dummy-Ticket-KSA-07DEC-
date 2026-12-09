'use client';

import {
  ArrowDown,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Plane,
  ShieldCheck,
} from 'lucide-react';
import type { VisaPageConfig } from '@/lib/visa-pages';
import { VisaServiceBadge } from './VisaServiceBadge';
import { BookingOrderFlow } from './BookingOrderFlow';
import { CertifiedDocsLanding } from './CertifiedDocsLanding';
import { useLanguage } from './LanguageProvider';

interface VisaLandingTemplateProps {
  config: VisaPageConfig;
}

export function VisaLandingTemplate({ config }: VisaLandingTemplateProps) {
  const { isArabic } = useLanguage();

  if (config.slug === 'certified-docs-translation') {
    return <CertifiedDocsLanding config={config} />;
  }

  return (
    <div className="bg-white">
      {/* Hero Banner Section — Identical Template Layout Across All Visa Pages */}
      <section className="bg-gradient-to-b from-[#B4F1E7] via-[#DDF9F4] to-white pt-10 pb-12 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="bg-[#EAFBF8] rounded-[2rem] border border-[#9FE4D9] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-4">
                <VisaServiceBadge type={config.badgeType} size="lg" />
                <div className="space-y-1">
                  <p className="text-xs font-display font-bold uppercase tracking-wider text-[#0F766E]">
                    {isArabic ? 'حجز تذكرة + فندق + تأمين سفر' : 'Ticket + Hotel + Travel Insurance'}
                  </p>
                  <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-[#1D2766] tracking-tight leading-tight">
                    {isArabic ? config.titleAr : config.title}
                  </h1>
                  {(isArabic ? config.subtitleAr : config.subtitle) && (
                    <p className="text-sm sm:text-base font-display font-bold text-[#0F766E]">
                      {isArabic ? config.subtitleAr : config.subtitle}
                    </p>
                  )}
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#3D496B] leading-relaxed max-w-2xl">
                {isArabic ? config.heroDescriptionAr : config.heroDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#visa-package-booking"
                  className="btn-sparkling-gold inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-display font-extrabold text-sm tracking-tight"
                >
                  <span>
                    {isArabic
                      ? 'ابدأ حجز باقة التأشيرة الآن'
                      : 'Start Visa Package Booking'}
                  </span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#visa-requirements"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white hover:bg-[#F7FEFC] text-[#1D2766] font-display font-bold text-sm border border-[#B8E3DC] transition-colors"
                >
                  <ClipboardCheck className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                  <span>
                    {isArabic ? 'متطلبات مستندات التأشيرة' : 'Required Visa Documents'}
                  </span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white rounded-3xl border border-[#CBE7E2] p-5 sm:p-6 space-y-4">
              <p className="text-xs font-display font-bold uppercase tracking-wider text-[#0F766E]">
                {isArabic ? 'تشمل هذه الباقة' : 'Package Services'}
              </p>
              <ul className="space-y-3 text-sm text-[#1D2766]">
                <li className="flex items-start gap-2.5">
                  <Plane className="w-4 h-4 text-[#0F766E] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="font-display">
                      {isArabic ? 'حجز طيران موثق (GDS PNR)' : 'Verifiable Flight Reservation'}
                    </strong>
                    <span className="block text-xs text-[#4A5578]">
                      {isArabic ? 'من 20–30 ر.س · تسليم خلال دقائق' : 'From 20–30 SAR · Instant PNR code'}
                    </span>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Building2 className="w-4 h-4 text-[#0F766E] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="font-display">
                      {isArabic ? 'حجز فندق بتواريخ كاملة' : 'Confirmed Hotel Dates'}
                    </strong>
                    <span className="block text-xs text-[#4A5578]">
                      {isArabic
                        ? '+25 ر.س · قابل لإلغاء التحديد إذا لم تحتاجه'
                        : '+25 SAR · Can untick if not needed'}
                    </span>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#0F766E] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="font-display">
                      {isArabic ? 'تأمين سفر طبي للسفارة' : 'Visa Travel Insurance'}
                    </strong>
                    <span className="block text-xs text-[#4A5578]">
                      {isArabic ? config.insuranceMaxBadgeAr : config.insuranceMaxBadge}
                    </span>
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Official Adapted Portal Guidance */}
      <section className="py-10 px-4 sm:px-6 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="bg-[#F6FCFB] rounded-3xl border border-[#CBE7E2] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2.5">
              <p className="text-xs font-display font-bold text-[#0F766E]">
                {isArabic ? config.officialPortalLabelAr : config.officialPortalLabel}
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#1D2766]">
                {isArabic ? config.officialGuidanceTitleAr : config.officialGuidanceTitle}
              </h2>
              <p className="text-sm text-[#3D496B] leading-relaxed">
                {isArabic ? config.officialGuidanceBodyAr : config.officialGuidanceBody}
              </p>
            </div>
            <blockquote className="lg:col-span-5 bg-white rounded-2xl border border-[#DCEEEB] p-5 space-y-2">
              <p className="text-xs sm:text-sm italic text-[#1D2766] leading-relaxed font-medium">
                &ldquo;{isArabic ? config.officialGuidanceQuoteAr : config.officialGuidanceQuote}&rdquo;
              </p>
              <p className="text-[11px] font-semibold text-[#0F766E]">
                {isArabic ? config.processingSummaryAr : config.processingSummary}
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Visa Document Requirements Checklist */}
      <section id="visa-requirements" className="py-8 px-4 sm:px-6 bg-white">
        <div className="max-w-[1200px] mx-auto space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-display font-bold uppercase tracking-wider text-[#0F766E] flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                <span>{isArabic ? 'قائمة فحص المستندات' : 'Document Checklist'}</span>
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1D2766]">
                {isArabic
                  ? `متطلبات مستندات ${config.titleAr}`
                  : `${config.title} Visa Document Requirements`}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {config.requirements.map((req) => (
              <div
                key={req.title}
                className="bg-[#F8FEFD] rounded-2xl border border-[#CBE7E2] p-5 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-[#0F766E] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="font-display font-bold text-sm text-[#1D2766] leading-snug">
                      {isArabic ? req.titleAr : req.title}
                    </h3>
                  </div>
                  <span
                    className={`text-[10px] font-display font-bold px-2 py-0.5 rounded shrink-0 ${
                      req.mandatory
                        ? 'bg-[#EAFBF8] text-[#0F766E] border border-[#B8E3DC]'
                        : 'bg-[#FEF3C7]/70 text-[#92400E] border border-[#FDE68A]'
                    }`}
                  >
                    {req.mandatory
                      ? isArabic
                        ? 'مطلوب'
                        : 'Required'
                      : isArabic
                        ? 'موصى به'
                        : 'Recommended'}
                  </span>
                </div>
                <p className="text-xs text-[#4A5578] leading-relaxed ps-6">
                  {isArabic ? req.detailAr : req.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Booking Package Form (Flight + Hotel + Travel Insurance) */}
      <section
        id="visa-package-booking"
        className="py-12 px-4 sm:px-6 bg-gradient-to-b from-[#EAFBF8]/60 via-white to-white border-t border-[#E2F3F0] mt-6"
      >
        <div className="max-w-[1200px] mx-auto space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-display font-bold uppercase tracking-wider text-[#0F766E]">
              {isArabic
                ? 'نموذج حجز الباقة الكاملة'
                : 'Complete Visa Package Reservation'}
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1D2766] tracking-tight">
              {isArabic
                ? `اطلب تذكرة الطيران والفندق والتأمين لـ ${config.titleAr}`
                : `Book Flight Ticket, Hotel & Travel Insurance for ${config.title}`}
            </h2>
          </div>

          <BookingOrderFlow
            initialOrigin={config.defaultOrigin}
            initialDestination={config.defaultDestination}
            initialTripType={config.defaultTripType}
            initialExtended={config.recommendedValidityDays === 14}
            autoDetectOrigin
            packageMode
            visaConfig={config}
          />
        </div>
      </section>
    </div>
  );
}
