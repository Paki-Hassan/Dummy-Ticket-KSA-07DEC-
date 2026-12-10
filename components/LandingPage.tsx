'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  FileText,
  Headphones,
  ShieldCheck,
  Sparkles,
  Ticket,
  Timer,
  Wallet,
} from 'lucide-react';
import { getEmbassyQuotes, getPartnerAirlines } from '@/lib/content';
import { TestimonialsCarousel } from './TestimonialsCarousel';
import { FaqAccordion } from './FaqAccordion';
import { NewsletterForm } from './NewsletterForm';
import { SampleTicketModal } from './SampleTicketModal';
import { HeroBoardingPass } from './HeroBoardingPass';
import { useLanguage } from './LanguageProvider';
import { KsaWordmark } from './KsaWordmark';

const HERO_PRESETS = [
  {
    from: 'JED',
    fromCity: 'Jeddah',
    fromCityAr: 'جدة',
    to: 'CDG',
    toCity: 'Paris',
    toCityAr: 'باريس',
    airline: 'Saudia • SV 123',
    airlineAr: 'الخطوط السعودية • SV 123',
  },
  {
    from: 'RUH',
    fromCity: 'Riyadh',
    fromCityAr: 'الرياض',
    to: 'LHR',
    toCity: 'London',
    toCityAr: 'لندن',
    airline: 'Saudia • SV 119',
    airlineAr: 'الخطوط السعودية • SV 119',
  },
  {
    from: 'DMM',
    fromCity: 'Dammam',
    fromCityAr: 'الدمام',
    to: 'DXB',
    toCity: 'Dubai',
    toCityAr: 'دبي',
    airline: 'Emirates • EK 824',
    airlineAr: 'طيران الإمارات • EK 824',
  },
  {
    from: 'AUH',
    fromCity: 'Abu Dhabi',
    fromCityAr: 'أبوظبي',
    to: 'LHR',
    toCity: 'London',
    toCityAr: 'لندن',
    airline: 'Etihad • EY 19',
    airlineAr: 'الاتحاد للطيران • EY 19',
  },
];

export function LandingPage() {
  const { lang, isArabic } = useLanguage();
  const [sampleOpen, setSampleOpen] = useState(false);
  const [presetIdx, setPresetIdx] = useState(0);
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});
  const activePreset = HERO_PRESETS[presetIdx];
  const partnerAirlines = getPartnerAirlines(lang);
  const embassyQuotes = getEmbassyQuotes(lang);
  const ArrowIcon = isArabic ? ArrowLeft : ArrowRight;

  return (
    <div className="bg-white">
      {/* Top Mint Canvas + Hero Split Card */}
      <section className="bg-gradient-to-b from-[#B4F1E7] via-[#D8F8F3] to-[#FFFFFF] pt-8 pb-12 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto space-y-6">
          <div className="bg-[#EAFBF8] rounded-[2rem] border border-[#9FE4D9] p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy & Primary CTA */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-4">
                <h1 className="font-display font-extrabold text-[#1D2766] text-[clamp(2.1rem,4vw,3.35rem)] leading-[1.15] tracking-tight text-balance">
                  {isArabic
                    ? 'احصل على حجز طيران موثّق خلال دقائق'
                    : 'Get a verifiable flight booking in minutes'}
                </h1>
                <p className="text-base sm:text-lg text-[#3D496B] leading-relaxed max-w-lg">
                  {isArabic
                    ? 'التذكرة الوهمية هي حجز طيران حقيقي برمز PNR مباشر، وليست تذكرة مدفوعة بالكامل. استخدمها لطلبات التأشيرة، وإجراءات السفر في المطار، وإثبات رحلة العودة، وفحص الجوازات. تحقق منها على نظام GDS العالمي الذي تستخدمه شركات الطيران والسفارات. تبدأ من 20 ريالاً وتصل لبريدك أو عبر التحميل الفوري خلال دقائق.'
                    : 'A dummy ticket is a real flight reservation with a live PNR, not a purchased ticket. Use it for visa applications, airline check-in, proof of onward travel, and immigration checks. Verify it on the global GDS that airlines/embassies use. From SAR 20, delivered by email or download in minutes.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href={`/order?from=${activePreset.from}&to=${activePreset.to}`}
                  className="btn-sparkling-gold inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-display font-extrabold text-sm sm:text-base tracking-tight whitespace-nowrap"
                >
                  <span>{isArabic ? 'احجز الآن' : 'Book Now'}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </Link>

                <button
                  type="button"
                  onClick={() => setSampleOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white hover:bg-[#F7FEFC] text-[#1D2766] font-display font-bold text-sm border border-[#B8E3DC] transition-colors duration-150 whitespace-nowrap"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>{isArabic ? 'شاهد نموذج التذكرة' : 'See sample ticket'}</span>
                </button>
              </div>

              <p className="text-xs sm:text-sm text-[#4A5578] font-medium tabular-nums">
                {isArabic ? (
                  <>
                    الحجز يبدأ من <strong className="text-[#1D2766]">30 ريالاً فقط</strong> - شامل رمز PNR مباشر لدى شركة الطيران
                  </>
                ) : (
                  <>
                    Booking from <strong className="text-[#1D2766]">Just 30 SAR</strong> - Live Airline PNR included
                  </>
                )}
              </p>
            </div>

            {/* Right Boarding Pass Ticket Stub Preview */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-end gap-4">
              <HeroBoardingPass
                from={activePreset.from}
                fromCity={isArabic ? activePreset.fromCityAr : activePreset.fromCity}
                to={activePreset.to}
                toCity={isArabic ? activePreset.toCityAr : activePreset.toCity}
                airline={isArabic ? activePreset.airlineAr : activePreset.airline}
              />

              {/* Interactive route selector for boarding pass preview */}
              <div
                role="group"
                aria-label={isArabic ? 'معاينة مسارات نموذجية' : 'Preview sample routes'}
                dir="ltr"
                className="w-full max-w-[490px] grid grid-cols-4 gap-1.5"
              >
                {HERO_PRESETS.map((preset, idx) => {
                  const selected = idx === presetIdx;
                  return (
                    <button
                      key={`${preset.from}-${preset.to}`}
                      type="button"
                      onClick={() => setPresetIdx(idx)}
                      className={`px-1.5 sm:px-2.5 py-1.5 rounded-lg font-mono text-[10px] sm:text-[11px] font-semibold transition-colors whitespace-nowrap text-center ${
                        selected
                          ? 'bg-[#1D2766] text-white'
                          : 'bg-white/90 hover:bg-white text-[#1D2766] border border-[#B8E3DC]'
                      }`}
                    >
                      {preset.from} → {preset.to}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Trusted Reviews */}
      <section className="py-16 px-4 sm:px-6 bg-[#F6FCFB] border-y border-[#E2F3F0]">
        <div className="max-w-[1200px] mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#1D2766] tracking-tight text-balance">
              {isArabic ? 'مئات المسافرين السعداء' : 'Hundreds of happy travelers'}
            </h2>
            <p className="text-base text-[#4A5578]">
              {isArabic
                ? 'سافر بدون تعقيد. استكشف العالم بلا حدود :)'
                : 'Travel Without the Hassle. Explore Without Limits :)'}
            </p>
          </div>

          <TestimonialsCarousel />
        </div>
      </section>

      {/* Section: Embassy Guidelines */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#1D2766] tracking-tight text-balance">
              {isArabic
                ? 'مرونة أكبر أثناء استخراج تأشيرتك'
                : 'More flexibility while securing your visa'}
            </h2>
            <p className="text-base text-[#4A5578]">
              {isArabic
                ? 'تشجع معظم السفارات المسافرين على انتظار الموافقة على التأشيرة قبل شراء تذكرة طيران مدفوعة بالكامل.'
                : 'Most embassies encourage travelers to wait for visa approval before purchasing a full-priced plane ticket.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {embassyQuotes.map((item) => (
              <figure
                key={item.country}
                className="bg-[#F6FCFB] rounded-3xl border border-[#CBE7E2] p-7 flex flex-col justify-between gap-6"
              >
                <blockquote className="text-sm sm:text-base leading-relaxed text-[#1D2766] font-medium">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="flex items-center gap-3 pt-4 border-t border-[#DCEEEB]">
                  <span className="text-xl" aria-hidden="true">
                    {item.flag}
                  </span>
                  <div>
                    <p className="font-display font-bold text-sm text-[#1D2766]">
                      {item.country}
                    </p>
                    <p className="text-xs text-[#4A5578]">{item.sourceLabel}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Works with 20+ Airlines (Deep Navy Contrast Band) */}
      <section className="py-16 px-4 sm:px-6 bg-[#1D2766] text-white border-y border-[#2E3C73]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white tracking-tight text-balance">
              {isArabic
                ? 'يعمل مع أكثر من 20 شركة طيران كبرى'
                : 'Works with 20+ major airlines'}
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              {isArabic
                ? 'يُصدر كل حجز على ناقلات جوية دولية متكاملة الخدمات مع رمز GDS PNR حقيقي يمكنك التحقق منه قبل السفر أو تقديم ملف التأشيرة.'
                : 'Every reservation is issued on international full-service carriers with a real GDS PNR code that you can verify before traveling or submitting your visa file.'}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/order"
                className="btn-sparkling-gold inline-flex items-center justify-center px-7 py-3.5 rounded-full font-display font-extrabold text-sm"
              >
                {isArabic ? 'احجز الآن' : 'Book Now'}
              </Link>
              <button
                type="button"
                onClick={() => setSampleOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#EAFBF8] text-[#1D2766] font-display font-bold text-sm transition-colors"
              >
                {isArabic ? 'شاهد نموذج التذكرة' : 'See sample ticket'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4">
            {partnerAirlines.map((airline) => {
              const hasFailed = Boolean(failedLogos[airline.code]);
              return (
                <div
                  key={airline.code}
                  className="bg-[#273276] rounded-2xl border border-[#39468E] hover:border-[#7CD4C4]/70 hover:bg-[#2C3882] transition-colors duration-150 p-4 flex flex-col justify-between gap-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="relative w-[92px] h-10 rounded-xl overflow-hidden bg-white border border-white/90 shadow-xs flex items-center justify-center shrink-0">
                      {hasFailed ? (
                        <span className="font-mono font-extrabold text-xs text-[#1D2766] tracking-wider">
                          {airline.code}
                        </span>
                      ) : (
                        <Image
                          src={airline.logo}
                          alt={`${airline.name} official logo`}
                          fill
                          sizes="92px"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedLogos((prev) => ({ ...prev, [airline.code]: true }))
                          }
                          className="object-contain p-1"
                        />
                      )}
                    </div>
                    <span className="px-2 py-0.5 rounded-md border border-white/15 bg-[#1D2766]/65 font-mono text-[11px] font-bold tracking-wider text-[#B4F1E7] tabular-nums shrink-0">
                      {airline.code}
                    </span>
                  </div>
                  <div className="space-y-0.5">
                    <p className="font-display font-bold text-sm sm:text-[15px] text-white leading-snug">
                      {airline.name}
                    </p>
                    <p className="text-xs text-white/70">
                      {isArabic ? `المحطة: ${airline.hub}` : `Hub: ${airline.hub}`}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section: Ultimate Travel Service */}
      <section className="py-16 px-4 sm:px-6 bg-[#EAFBF8] border-y border-[#CBE7E2]">
        <div className="max-w-[1200px] mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#1D2766] tracking-tight text-balance">
              {isArabic
                ? 'خدمة السفر المثالية لمزيد من الحرية وراحة البال'
                : 'The ultimate travel service for more freedom & peace of mind'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: isArabic ? 'توتر أقل أثناء السفر' : 'Less stress while traveling',
                desc: isArabic
                  ? 'اصل إلى وجهتك بسلاسة دون القلق بشأن متطلبات تذكرة العودة عند إنهاء إجراءات الصعود.'
                  : 'Reach your destination smoothly without worrying about onward ticket check-in requirements.',
              },
              {
                title: isArabic ? 'فرصة أعلى لقبول التأشيرة' : 'Better chance of visa approval',
                desc: isArabic
                  ? 'قدّم حجز طيران حقيقياً يستطيع موظفو السفارة التحقق منه مباشرة عبر موقع شركة الطيران.'
                  : 'Submit a real flight reservation that embassy officers can verify directly on the airline portal.',
              },
              {
                title: isArabic ? 'وفّر أموالك للرحلة نفسها' : 'Spend less on tickets, more on adventure',
                desc: isArabic
                  ? 'استوفِ متطلبات التأشيرة والهجرة مقابل 30 ريالاً بدلاً من المخاطرة بمئات الريالات في تذكرة غير مستردة.'
                  : 'Meet visa & immigration rules for 30 SAR instead of risking hundreds on non-refundable airfare.',
              },
              {
                title: isArabic ? 'مرونة أكبر في خطط السفر' : 'More flexible travel plans',
                desc: isArabic
                  ? 'قرر متى وكيف تسافر وفق جدولك الخاص بدون أي رسوم تغيير من شركات الطيران.'
                  : 'Decide when and how you travel on your own schedule with zero airline change penalties.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-3xl border border-[#CBE7E2] p-6 space-y-2.5"
              >
                <CheckCircle2 className="w-5 h-5 text-[#0F766E]" aria-hidden="true" />
                <h3 className="font-display font-bold text-lg text-[#1D2766]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#4A5578]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: 4 More Reasons */}
      <section className="py-16 px-4 sm:px-6 bg-[#F6FCFB] border-b border-[#E2F3F0]">
        <div className="max-w-[1200px] mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#1D2766] tracking-tight text-balance">
              {isArabic ? (
                'أسباب إضافية ستجعل تذكرة وهمية السعودية خيارك المفضل'
              ) : (
                <>
                  More reasons you’ll love traveling with Dummy Ticket{' '}
                  <KsaWordmark sizeClass="text-[1.05em]" />
                </>
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                kicker: isArabic ? 'راحة بال' : 'Peace of mind',
                title: isArabic
                  ? 'صلاحية مضمونة 48 ساعة (أو 14 يوماً)'
                  : 'Guaranteed for 48 hours (or 14 days)',
                desc: isArabic
                  ? 'كل حجز قياسي يبقى نشطاً لمدة لا تقل عن 48 ساعة — أو اختر الصلاحية الممتدة لـ 14 يوماً لإجراءات السفارات الأطول.'
                  : 'Every standard reservation stays live for at least 48 hours—or choose 14-day extended validity for slower embassy reviews.',
                icon: ShieldCheck,
              },
              {
                kicker: isArabic ? 'بدون عناء' : 'No stress',
                title: isArabic ? 'إلغاء تلقائي بعد انتهاء المدة' : 'Automatically canceled',
                desc: isArabic
                  ? 'بمجرد انتهاء فترة الحجز، يُلغى المقعد المؤقت تلقائياً بدون نماذج إلغاء أو رسوم من شركات الطيران.'
                  : 'Once your reservation window ends, the temporary seat hold cancels automatically. Zero cancellation forms or airline fees.',
                icon: Sparkles,
              },
              {
                kicker: isArabic ? 'سافر بشروطك' : 'Travel on your terms',
                title: isArabic ? 'تفعيل فوري أو مجدول لاحقاً' : 'Activate now or later',
                desc: isArabic
                  ? 'سواء كنت تسافر اليوم أو لديك موعد سفارة الشهر القادم، جدوِل إصدار التذكرة في التاريخ الذي يناسبك.'
                  : 'Whether you fly today or have a visa appointment next month, schedule your ticket issuance for the exact date you need.',
                icon: CalendarClock,
              },
              {
                kicker: isArabic ? 'وفّر أموالك' : 'Save money',
                title: isArabic
                  ? 'أوفر بكثير من التذكرة الكاملة'
                  : 'Cheaper than a full-priced ticket',
                desc: isArabic
                  ? 'بدلاً من دفع المئات في تذاكر مستردة أو مهدرة، استوفِ متطلبات سفرك بسعر يبدأ من 20-30 ريالاً سعودياً.'
                  : 'Instead of paying hundreds for refundable or throwaway fares, meet your travel requirements starting at just 30 SAR.',
                icon: Wallet,
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-3xl border border-[#CBE7E2] p-7 flex items-start gap-5"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#EAFBF8] border border-[#CBE7E2] flex items-center justify-center text-[#1D2766] shrink-0">
                  <card.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#0F766E]">{card.kicker}</p>
                  <h3 className="font-display font-bold text-xl text-[#1D2766]">
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4A5578]">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/order"
              className="btn-sparkling-gold inline-flex items-center justify-center px-8 py-4 rounded-full font-display font-extrabold text-sm"
            >
              {isArabic ? 'احجز الآن' : 'Book Now'}
            </Link>
          </div>
        </div>
      </section>

      {/* Section: Need Help / Categorized FAQ */}
      <section id="faq" className="py-16 px-4 sm:px-6">
        <div className="max-w-[960px] mx-auto space-y-10">
          <div className="text-center space-y-2">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#1D2766] tracking-tight">
              {isArabic ? 'هل تحتاج مساعدة؟' : 'Need help?'}
            </h2>
            <p className="text-sm font-semibold text-[#0F766E]">
              {isArabic
                ? 'احصل على رد من فريق الدعم خلال 30 دقيقة في المتوسط'
                : 'Get support within 30 min, on average'}
            </p>
            <p className="text-base text-[#4A5578]">
              {isArabic
                ? 'تصفح الأسئلة الشائعة أدناه أو تواصل مع فريقنا للحصول على مساعدة سريعة وودودة.'
                : 'Check out our frequently asked questions below or reach out to our team for fast, friendly support.'}
            </p>
          </div>

          <FaqAccordion />

          <div className="text-center pt-2">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#EAFBF8] hover:bg-[#D5F7F1] border border-[#B8E3DC] font-display font-bold text-sm text-[#1D2766] transition-colors"
            >
              <span>{isArabic ? 'عرض جميع الأسئلة الشائعة' : 'See all FAQs'}</span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section: Bottom Conversion Banner & Newsletter */}
      <section className="pb-16 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto space-y-8">
          <div className="bg-[#B4F1E7] rounded-[2rem] border border-[#8CE2D5] px-6 py-12 sm:p-14 text-center space-y-5 text-[#1D2766]">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#1D2766] tracking-tight max-w-2xl mx-auto text-balance">
              {isArabic ? (
                'إجراءات السفر متعبة بما يكفي. اجعلها أسهل مع تذكرة وهمية السعودية!'
              ) : (
                <>
                  Traveling is hard enough. Make it easier with Dummy Ticket{' '}
                  <KsaWordmark sizeClass="text-[1.05em]" />!
                </>
              )}
            </h2>
            <p className="text-base text-[#3D496B] max-w-xl mx-auto">
              {isArabic
                ? 'احصل على راحة البال عبر حجز طيران موثق وقابل للتحقق خلال دقيقتين أو أقل.'
                : 'Get the peace of mind you need by booking your verifiable flight reservation in 2 minutes or less.'}
            </p>
            <div className="flex flex-col items-center gap-2.5 pt-2">
              <Link
                href="/order"
                className="btn-sparkling-gold inline-flex items-center justify-center px-9 py-4 rounded-full font-display font-extrabold text-base"
              >
                {isArabic ? 'احجز الآن' : 'Book Now'}
              </Link>
              <span className="text-xs font-medium text-[#3D496B] tabular-nums">
                {isArabic
                  ? 'الحجز يبدأ من 30 ريالاً فقط - شامل رمز PNR مباشر لدى شركة الطيران'
                  : 'Booking from Just 30 SAR - Live Airline PNR included'}
              </span>
            </div>
          </div>

          <NewsletterForm />
        </div>
      </section>

      {/* Section: Fast, Easy & Verifiable Features */}
      <section id="how-it-works" className="py-16 px-4 sm:px-6 border-t border-[#E2F3F0]">
        <div className="max-w-[1200px] mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#1D2766] tracking-tight text-balance">
              {isArabic
                ? 'حجوزات طيران سريعة، سهلة وقابلة للتحقق'
                : 'Flight reservations that are fast, easy & verifiable'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Timer,
                bg: 'bg-[#B4F1E7]',
                title: isArabic ? 'حجوزات خلال دقيقتين' : 'Reservations within 2 minutes',
                desc: isArabic
                  ? 'تصلك عبر البريد الإلكتروني خلال دقيقتين دون تأخير أو قلق عند اقتراب موعد رحلتك أو السفارة.'
                  : 'Arrives via email in 2 minutes. No delay or stress when your flight or embassy visit is around the corner.',
              },
              {
                icon: Ticket,
                bg: 'bg-[#FCE38A]',
                title: isArabic ? 'خطوات حجز بسيطة' : 'Simple booking process',
                desc: isArabic
                  ? 'أدخل تفاصيل المسار، اختر ذهاب فقط أو ذهاب وعودة، وأصدر حجزك في ثوانٍ معدودة.'
                  : 'Enter your route details, choose one-way or round-trip, and generate your flight reservation in just a few taps.',
              },
              {
                icon: ShieldCheck,
                bg: 'bg-[#D8F793]',
                title: isArabic ? 'حجوزات حقيقية ومضمونة' : 'Real reservations, guaranteed',
                desc: isArabic
                  ? 'تحقق من حجزك مباشرة عبر موقع شركة الطيران. وإذا واجهت أي مشكلة، يتدخل فريقنا لإصلاحها فوراً.'
                  : 'Verify your reservation directly on the airline’s website. If there is an issue, our desk fixes it ASAP.',
              },
              {
                icon: Headphones,
                bg: 'bg-[#EAFBF8]',
                title: isArabic ? 'دعم بشري على مدار الساعة' : '24/7 human support',
                desc: isArabic
                  ? 'احصل على دعم سريع عبر البريد الإلكتروني أو مكتب المساعدة من متخصصي سفر بمتوسط رد 30 دقيقة.'
                  : 'Get fast support via email or contact desk from real travel specialists within 30 minutes, on average.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-3xl border border-[#CBE7E2] p-6 space-y-4"
              >
                <div
                  className={`w-12 h-12 rounded-2xl ${item.bg} border border-[#CBE7E2] flex items-center justify-center text-[#1D2766]`}
                >
                  <item.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#1D2766] leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4A5578]">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/order"
              className="btn-sparkling-gold inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-display font-extrabold text-sm tracking-tight"
            >
              {isArabic ? 'احجز الآن' : 'Book Now'}
            </Link>
          </div>
        </div>
      </section>

      <SampleTicketModal open={sampleOpen} onClose={() => setSampleOpen(false)} />
    </div>
  );
}
