'use client';

import Link from 'next/link';
import { FaqAccordion } from '@/components/FaqAccordion';
import { useLanguage } from '@/components/LanguageProvider';

export default function FaqPage() {
  const { isArabic } = useLanguage();

  return (
    <div className="bg-gradient-to-b from-[#EAFBF8] via-white to-white py-12 px-4 sm:px-6">
      <div className="max-w-[920px] mx-auto space-y-10">
        <div className="text-center space-y-3">
          <p className="text-xs font-medium text-[#4A5578]">
            {isArabic
              ? 'dummyticketksa.com · قاعدة المعرفة'
              : 'dummyticketksa.com · Knowledge Base'}
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1D2766] tracking-tight">
            {isArabic ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
          </h1>
          <p className="text-base text-[#4A5578] max-w-xl mx-auto">
            {isArabic
              ? 'كل ما تحتاج معرفته حول حجوزات الطيران القابلة للتحقق، وفحص رمز PNR، وتأشيرات شنغن والسفارات، ومدد الصلاحية.'
              : 'Everything you need to know about verifiable flight reservations, PNR checks, Schengen & embassy applications, and validity windows.'}
          </p>
        </div>

        <FaqAccordion showAllCategories={true} />

        <div className="bg-[#EAFBF8] rounded-3xl border border-[#CBE7E2] p-8 text-center space-y-4">
          <h2 className="font-display font-bold text-xl text-[#1D2766]">
            {isArabic ? 'هل لا يزال لديك سؤال؟' : 'Still have a question?'}
          </h2>
          <p className="text-sm text-[#4A5578]">
            {isArabic
              ? 'يرد فريق دعم السفر لدينا خلال 30 دقيقة، على مدار الساعة 24/7.'
              : 'Our travel support team answers within 30 minutes, 24/7.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/support"
              className="px-6 py-3 rounded-full bg-white hover:bg-[#F7FEFC] border border-[#B8E3DC] font-display font-bold text-sm text-[#1D2766] transition-colors"
            >
              {isArabic ? 'تواصل مع الدعم' : 'Contact Support'}
            </Link>
            <Link
              href="/order"
              className="btn-sparkling-gold inline-flex items-center justify-center px-6 py-3 rounded-full font-display font-bold text-sm"
            >
              {isArabic ? 'احجز الآن — 30 ر.س' : 'Book Now — 30 SAR'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
