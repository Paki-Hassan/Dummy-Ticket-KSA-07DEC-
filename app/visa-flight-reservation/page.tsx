'use client';

import Link from 'next/link';
import { CheckCircle2, FileText, Globe, ShieldCheck } from 'lucide-react';
import { VISA_PAGES } from '@/lib/visa-pages';
import { VisaServiceBadge } from '@/components/VisaServiceBadge';
import { getEmbassyQuotes } from '@/lib/content';
import { useLanguage } from '@/components/LanguageProvider';

export default function VisaGuidePage() {
  const { lang, isArabic } = useLanguage();
  const embassyQuotes = getEmbassyQuotes(lang);

  return (
    <div className="bg-gradient-to-b from-[#EAFBF8] via-white to-white py-12 px-4 sm:px-6">
      <div className="max-w-[1000px] mx-auto space-y-12">
        <div className="space-y-4 max-w-2xl">
          <p className="text-xs font-medium text-[#4A5578]">
            {isArabic ? 'دليل السفر · dummyticketksa.com' : 'Travel Guide · dummyticketksa.com'}
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1D2766] tracking-tight text-balance">
            {isArabic
              ? 'حجوزات الطيران لطلبات التأشيرة'
              : 'Flight reservations for visa applications'}
          </h1>
          <p className="text-base text-[#4A5578] leading-relaxed">
            {isArabic
              ? 'سواء كنت تتقدم بطلب تأشيرة شنغن في VFS Global بالرياض، أو تأشيرة زيارة بريطانية في جدة، أو متطلبات إثبات السفر، تطلب السفارات خط سير رحلة طيران قابل للتحقق — وليس تذكرة غير مستردة عالية المخاطرة.'
              : 'Whether you are applying for a Schengen visa at VFS Global in Riyadh, a UK Standard Visitor visa in Jeddah, or an onward entry requirement, embassies ask for a verifiable flight itinerary—not a risky non-refundable ticket.'}
          </p>
          <div className="pt-2">
            <Link
              href="/order?trip=round-trip&extended=1"
              className="btn-sparkling-gold inline-flex items-center justify-center px-7 py-3.5 rounded-full font-display font-extrabold text-sm"
            >
              {isArabic
                ? 'احجز تذكرة تأشيرة ذهاب وعودة'
                : 'Book Round-Trip Visa Reservation'}
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: FileText,
              title: isArabic ? 'خطوط سير ذهاب وعودة' : 'Round-Trip Itineraries',
              desc: isArabic
                ? 'تتوقع قنصليات شنغن وبريطانيا وأمريكا عادةً وجود رحلتي الذهاب والعودة متطابقتين مع تواريخ الفندق والإجازة.'
                : 'Schengen, UK, and US consulates normally expect both outbound and return flight legs matching your hotel & leave dates.',
            },
            {
              icon: ShieldCheck,
              title: isArabic ? 'رمز PNR مباشر على شركة الطيران' : 'Live Airline PNR',
              desc: isArabic
                ? 'يتحقق موظفو التأشيرات من رموز الحجز مباشرة عبر مواقع شركات الطيران أو أنظمة Amadeus/Sabre. لا تقدم أبداً نموذج PDF مزيفاً.'
                : 'Visa officers verify booking codes directly on carrier portals or Amadeus/Sabre. Never submit an edited PDF template.',
            },
            {
              icon: Globe,
              title: isArabic ? 'حجز ممتد لمدة 14 يوماً' : '14-Day Extended Hold',
              desc: isArabic
                ? 'اختر باقة الصلاحية الممتدة 14 يوماً أو "اشترِ الآن واستلم لاحقاً" ليظل حجزك نشطاً طوال فترة المراجعة.'
                : 'Choose our 14-day validity add-on or "Buy Now, Receive Later" so your reservation stays active through processing.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-3xl border border-[#CBE7E2] p-6 space-y-3"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#EAFBF8] border border-[#CBE7E2] flex items-center justify-center text-[#1D2766]">
                <item.icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-display font-bold text-lg text-[#1D2766]">{item.title}</h2>
              <p className="text-sm text-[#4A5578] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <section className="space-y-4">
          <h2 className="font-display font-bold text-xl text-[#1D2766]">
            {isArabic
              ? 'باقات التأشيرة المخصصة (فندق + تذكرة + تأمين)'
              : 'Dedicated Visa Package Guides (Ticket + Hotel + Insurance)'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {VISA_PAGES.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-white border border-[#CBE7E2] hover:border-[#0F766E] transition-colors"
              >
                <VisaServiceBadge type={item.badgeType} size="sm" />
                <div className="min-w-0">
                  <p className="font-display font-bold text-sm text-[#1D2766] truncate">
                    {isArabic ? item.titleAr : item.title}
                  </p>
                  {(isArabic ? item.subtitleAr : item.subtitle) && (
                    <p className="text-xs text-[#4A5578] truncate">
                      {isArabic ? item.subtitleAr : item.subtitle}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-[#F6FCFB] rounded-3xl border border-[#CBE7E2] p-7 sm:p-9 space-y-6">
          <h2 className="font-display font-bold text-2xl text-[#1D2766]">
            {isArabic ? 'توجيهات السفارات الرسمية' : 'Official Embassy Guidance'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {embassyQuotes.map((q) => (
              <div key={q.country} className="bg-white rounded-2xl border border-[#DCEEEB] p-5 space-y-3">
                <p className="text-sm text-[#1D2766] leading-relaxed">&ldquo;{q.quote}&rdquo;</p>
                <p className="text-xs font-display font-bold text-[#0F766E]">
                  {q.flag} {q.country}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-3xl border border-[#CBE7E2] p-7 sm:p-9 space-y-4">
          <h2 className="font-display font-bold text-xl text-[#1D2766]">
            {isArabic
              ? 'قائمة المراجعة قبل التقديم في VFS / تأشير'
              : 'Checklist before submitting at VFS / Tasheer'}
          </h2>
          <ul className="space-y-3 text-sm text-[#3D496B]">
            {(isArabic
              ? [
                  'تأكد من تطابق الاسم الأول واسم العائلة حرفياً مع المنطقة المقروءة آلياً في جواز السفر.',
                  'طابق تواريخ المغادرة والعودة مع حجز الفندق وفترة تغطية تأمين السفر.',
                  'استخدم خيار "اشترِ الآن واستلم لاحقاً" إذا كان موعد السفارة بعد أكثر من 48 ساعة.',
                  'تحقق من رمز PNR المكون من 6 أحرف في صفحة التحقق من PNR أو موقع شركة الطيران فور الإصدار.',
                ]
              : [
                  'Ensure First Name and Last Name match your passport machine-readable zone character for character.',
                  'Align departure and return dates with your hotel booking and travel insurance coverage.',
                  'Use "Buy Now, Receive Later" if your embassy appointment is more than 48 hours away.',
                  'Verify your 6-character PNR code on our Verify PNR page or the airline portal right after issuance.',
                ]
            ).map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0F766E] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
