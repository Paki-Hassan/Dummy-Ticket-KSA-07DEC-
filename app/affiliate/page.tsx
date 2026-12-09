'use client';

import Link from 'next/link';
import { Award, DollarSign, Users } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';

export default function AffiliatePage() {
  const { isArabic } = useLanguage();

  return (
    <div className="bg-gradient-to-b from-[#EAFBF8] via-white to-white py-12 px-4 sm:px-6">
      <div className="max-w-[920px] mx-auto space-y-10">
        <div className="space-y-3">
          <p className="text-xs font-medium text-[#4A5578]">
            {isArabic ? 'برنامج الشركاء · dummyticketksa.com' : 'Partner Program · dummyticketksa.com'}
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1D2766] tracking-tight">
            {isArabic
              ? 'اربح مع برنامج التسويق بالعمولة من تذكرة وهمية السعودية'
              : 'Earn with the Dummy Ticket KSA Affiliate Program'}
          </h1>
          <p className="text-base text-[#4A5578] leading-relaxed">
            {isArabic
              ? 'هل تدير مكتب سفريات أو مكتب استشارات تأشيرات في السعودية أو مجتمع مسافرين أو مدونة سفر؟ أحل المسافرين إلى dummyticketksa.com واحصل على عمولة عن كل حجز مكتمل.'
              : 'Do you run a travel agency, visa consultancy in Saudi Arabia, expat community, or travel blog? Refer travelers to dummyticketksa.com and earn commission on every completed flight reservation.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: DollarSign,
              title: isArabic ? 'مشاركة أرباح 25%' : '25% Revenue Share',
              desc: isArabic
                ? 'احصل على عمولة عن كل حجز قياسي وممتد الصلاحية يتم عبر رابط الشريك الخاص بك.'
                : 'Earn on every standard and extended-validity reservation referred through your partner link.',
            },
            {
              icon: Users,
              title: isArabic ? 'مصمم لمكاتب التأشيرات' : 'Built for Visa Agencies',
              desc: isArabic
                ? 'مثالي لمستشاري تأشيرات شنغن وبريطانيا والخليج لمساعدة العملاء في تجهيز ملفات VFS وتأشير.'
                : 'Ideal for Schengen, UK, and GCC travel consultants helping clients prepare complete VFS & Tasheer files.',
            },
            {
              icon: Award,
              title: isArabic ? 'تتبع لمدة 30 يوماً' : '30-Day Attribution',
              desc: isArabic
                ? 'دفعات شهرية عبر تحويل بنكي بالريال السعودي بمجرد وصول رصيدك إلى 190 ر.س.'
                : 'Monthly payouts via SAR bank transfer once your partner balance reaches 190 SAR.',
            },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-3xl border border-[#CBE7E2] p-6 space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#D8F793] flex items-center justify-center text-[#1D2766]">
                <item.icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-display font-bold text-lg text-[#1D2766]">{item.title}</h2>
              <p className="text-sm text-[#4A5578] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-[#EAFBF8] rounded-3xl border border-[#CBE7E2] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-xl text-[#1D2766]">
              {isArabic ? 'مستعد لتصبح شريكاً؟' : 'Ready to become a partner?'}
            </h2>
            <p className="text-sm text-[#4A5578]">
              {isArabic
                ? 'راسل فريق الدعم باسم موقعك أو مكتبك لاستلام رمز الشريك الخاص بك.'
                : 'Message our desk with your website or agency name to receive your partner code.'}
            </p>
          </div>
          <Link
            href="/support"
            className="btn-sparkling-gold inline-flex items-center justify-center px-7 py-3.5 rounded-full font-display font-extrabold text-sm whitespace-nowrap"
          >
            {isArabic ? 'قدّم عبر مكتب الدعم' : 'Apply via Support Desk'}
          </Link>
        </div>
      </div>
    </div>
  );
}
