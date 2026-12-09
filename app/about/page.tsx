'use client';

import Link from 'next/link';
import { Globe, PlaneTakeoff, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';

export default function AboutPage() {
  const { isArabic } = useLanguage();

  return (
    <div className="bg-gradient-to-b from-[#EAFBF8] via-white to-white py-12 px-4 sm:px-6">
      <div className="max-w-[920px] mx-auto space-y-10">
        <div className="space-y-3">
          <p className="text-xs font-medium text-[#4A5578]">
            {isArabic ? 'من نحن · dummyticketksa.com' : 'Who we are · dummyticketksa.com'}
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1D2766] tracking-tight">
            {isArabic
              ? 'مصمم للمسافرين المرنِين ومقدمي طلبات التأشيرة في السعودية وحول العالم'
              : 'Built for flexible travelers and visa applicants in Saudi Arabia & worldwide'}
          </h1>
          <p className="text-base text-[#4A5578] leading-relaxed">
            {isArabic
              ? 'تربط منصة تذكرة وهمية السعودية المسافرين المغادرين من الرياض وجدة والدمام ومطارات العالم مباشرة بمخزون أنظمة الحجز العالمية GDS عبر وكالات سفر مسجلة — لتسليم حجوزات طيران مؤقتة حقيقية برمز PNR مباشر في أقل من دقيقتين.'
              : 'Dummy Ticket KSA connects travelers departing from Riyadh, Jeddah, Dammam, and global airports directly to registered travel agency GDS inventory—delivering legitimate temporary flight reservations with live PNR codes in under two minutes.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: PlaneTakeoff,
              title: isArabic ? 'حجوزات GDS حقيقية' : 'Real GDS Bookings',
              desc: isArabic
                ? 'يتم إنشاء كل خط سير عبر أنظمة حجوزات Amadeus أو Sabre برمز سجل حجز أصلي لدى شركة الطيران.'
                : 'Every itinerary is generated via Amadeus or Sabre reservation systems with an authentic airline record locator.',
            },
            {
              icon: ShieldCheck,
              title: isArabic ? 'معايير الطيران الدولية' : 'Aviation Standards',
              desc: isArabic
                ? 'نلتزم بصرامة بإرشادات الحجز للطيران المدني الدولي ونُلغي تلقائياً الحجوزات المؤقتة غير المستخدمة.'
                : 'We strictly follow international civil aviation booking guidelines and automatically release unused temporary holds.',
            },
            {
              icon: Globe,
              title: isArabic ? 'مكتب سفر على مدار الساعة' : '24/7 Travel Desk',
              desc: isArabic
                ? 'يساعدك متخصصو سفر حقيقيون في تنسيق الأسماء ونصائح المسارات والترقية لتذاكر كاملة خلال 30 دقيقة.'
                : 'Real travel specialists assist with name formats, route advice, and full-ticket upgrades within 30 minutes.',
            },
          ].map((card) => (
            <div key={card.title} className="bg-white rounded-3xl border border-[#CBE7E2] p-6 space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#EAFBF8] flex items-center justify-center text-[#0F766E]">
                <card.icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-display font-bold text-lg text-[#1D2766]">{card.title}</h2>
              <p className="text-sm text-[#4A5578] leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/order"
            className="btn-sparkling-gold inline-flex items-center justify-center px-7 py-3.5 rounded-full font-display font-extrabold text-sm"
          >
            {isArabic ? 'احجز الآن' : 'Book Now'}
          </Link>
          <Link
            href="/support"
            className="px-7 py-3.5 rounded-full bg-white hover:bg-[#F7FEFC] border border-[#B8E3DC] font-display font-bold text-sm text-[#1D2766] transition-colors"
          >
            {isArabic ? 'تواصل مع الدعم' : 'Contact Support'}
          </Link>
        </div>
      </div>
    </div>
  );
}
