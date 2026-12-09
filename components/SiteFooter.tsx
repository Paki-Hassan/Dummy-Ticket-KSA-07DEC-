'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Globe, Mail, SlidersHorizontal } from 'lucide-react';
import { useLanguage } from './LanguageProvider';
import { useCookiePreferences } from './CookiePreferencesProvider';
import { KsaWordmark } from './KsaWordmark';

export function SiteFooter() {
  const { isArabic } = useLanguage();
  const { openCookieSettings } = useCookiePreferences();

  return (
    <footer className="bg-[#1D2766] text-white border-t border-[#2E3C73]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="lg:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-white font-display font-bold text-lg tracking-tight"
            >
              <span className="relative w-12 h-9 rounded-lg overflow-hidden border border-white/25 bg-[#1B4D3E] shrink-0">
                <Image
                  src="/assets/aistudio/image_f84049b3.png"
                  alt={isArabic ? 'شعار تذكرة وهمية السعودية' : 'Dummy Ticket KSA logo'}
                  fill
                  sizes="48px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </span>
              {isArabic ? (
                <span>تذكرة وهمية السعودية</span>
              ) : (
                <span className="inline-flex items-baseline gap-1.5">
                  <span>Dummy Ticket</span>
                  <KsaWordmark sizeClass="text-[22px] sm:text-[28px]" onDark />
                </span>
              )}
            </Link>
            <p className="text-sm text-[#B4F1E7] font-medium" dir="ltr">
              dummyticketksa.com © 2026
            </p>
            <p className="text-xs leading-relaxed text-white/75 max-w-md">
              {isArabic
                ? 'تلتزم منصة تذكرة وهمية السعودية بمعايير الطيران المدني الدولي الخاصة بأنظمة حجوزات GDS. جميع الحجوزات هي حجوزات مقاعد مؤقتة حقيقية برموز PNR قابلة للتحقق لدى شركات الطيران عبر شركاء سفر مرخصين.'
                : 'Dummy Ticket KSA upholds international civil aviation standards relating to GDS booking practices. All reservations are genuine temporary seat holds with verifiable airline PNR codes created through registered travel partners.'}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-[#B4F1E7]">
              <span className="inline-flex items-center gap-1.5" dir="ltr">
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                support@dummyticketksa.com
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                {isArabic ? 'السعودية والعالم (ر.س)' : 'KSA & Global (SAR)'}
              </span>
            </div>
          </div>

          <nav
            aria-label={isArabic ? 'روابط التذييل' : 'Footer Navigation'}
            className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm"
          >
            <div className="space-y-3">
              <p className="font-display font-bold text-white text-xs uppercase tracking-wider">
                {isArabic ? 'المساعدة' : 'Get help'}
              </p>
              <ul className="space-y-2.5 text-white/80">
                <li>
                  <Link href="/faq" className="hover:text-[#B4F1E7] transition-colors">
                    {isArabic ? 'الأسئلة الشائعة' : 'FAQs'}
                  </Link>
                </li>
                <li>
                  <Link href="/support" className="hover:text-[#B4F1E7] transition-colors">
                    {isArabic ? 'تواصل مع الدعم (24/7)' : 'Contact Support (24/7)'}
                  </Link>
                </li>
                <li>
                  <Link href="/verify" className="hover:text-[#B4F1E7] transition-colors">
                    {isArabic ? 'التحقق من رمز PNR' : 'Verify PNR Code'}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-display font-bold text-white text-xs uppercase tracking-wider">
                {isArabic ? 'أدلة السفر' : 'Travel guides'}
              </p>
              <ul className="space-y-2.5 text-white/80">
                <li>
                  <Link href="/visa-flight-reservation" className="hover:text-[#B4F1E7] transition-colors">
                    {isArabic ? 'حجز طيران للتأشيرة' : 'Visa flight reservation'}
                  </Link>
                </li>
                <li>
                  <Link href="/compare" className="hover:text-[#B4F1E7] transition-colors">
                    {isArabic ? 'مقارنة الخيارات' : 'Compare options'}
                  </Link>
                </li>
                <li>
                  <Link href="/order" className="hover:text-[#B4F1E7] transition-colors">
                    {isArabic ? 'احجز تذكرة الآن' : 'Book a reservation'}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-display font-bold text-white text-xs uppercase tracking-wider">
                {isArabic ? 'عن المنصة' : 'About'}
              </p>
              <ul className="space-y-2.5 text-white/80">
                <li>
                  <Link href="/about" className="hover:text-[#B4F1E7] transition-colors">
                    {isArabic ? 'من نحن' : 'Who we are'}
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="hover:text-[#B4F1E7] transition-colors">
                    {isArabic ? 'سياسة الخصوصية' : 'Privacy Policy'}
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-[#B4F1E7] transition-colors">
                    {isArabic ? 'الشروط والأحكام' : 'Terms & Conditions'}
                  </Link>
                </li>
                <li>
                  <Link href="/cookie-policy" className="hover:text-[#B4F1E7] transition-colors">
                    {isArabic ? 'سياسة ملفات تعريف الارتباط' : 'Cookie Policy'}
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={openCookieSettings}
                    className="inline-flex items-center gap-1.5 hover:text-[#B4F1E7] transition-colors cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isArabic ? 'إعدادات ملفات تعريف الارتباط' : 'Cookie Settings'}</span>
                  </button>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/65">
          <p>
            {isArabic
              ? 'حجوزات GDS فورية للمسافرين من الرياض وجدة والدمام وجميع أنحاء العالم.'
              : 'Instant GDS reservations for Riyadh, Jeddah, Dammam & international travelers.'}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={openCookieSettings}
              className="inline-flex items-center gap-1.5 text-white/80 hover:text-[#B4F1E7] underline underline-offset-4 transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3 h-3" aria-hidden="true" />
              <span>{isArabic ? 'إعدادات ملفات تعريف الارتباط' : 'Cookie Settings'}</span>
            </button>
            <span aria-hidden="true" className="text-white/30">·</span>
            <p className="tabular-nums">
              {isArabic ? 'تبدأ من 20-30 ريال سعودي' : 'Starting from 30 SAR'}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
