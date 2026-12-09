'use client';

import { useLanguage } from '@/components/LanguageProvider';

export default function TermsPage() {
  const { isArabic } = useLanguage();

  return (
    <div className="bg-gradient-to-b from-[#EAFBF8] via-white to-white py-12 px-4 sm:px-6">
      <article className="max-w-[820px] mx-auto bg-white rounded-3xl border border-[#CBE7E2] p-7 sm:p-10 space-y-6 text-[#3D496B]">
        <div className="space-y-2 border-b border-[#EBF7F5] pb-5">
          <p className="text-xs font-medium text-[#4A5578]">
            {isArabic ? 'dummyticketksa.com · قانوني' : 'dummyticketksa.com · Legal'}
          </p>
          <h1 className="font-display font-extrabold text-3xl text-[#1D2766]">
            {isArabic ? 'الشروط والأحكام' : 'Terms & Conditions'}
          </h1>
          <p className="text-xs text-[#4A5578]">
            {isArabic ? 'آخر تحديث: ديسمبر 2026' : 'Last updated: December 2026'}
          </p>
        </div>

        <section className="space-y-2 text-sm leading-relaxed">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic ? '1. طبيعة الخدمة' : '1. Service Nature'}
          </h2>
          <p>
            {isArabic
              ? 'توفر منصة تذكرة وهمية السعودية حجوزات مقاعد طيران مؤقتة وقابلة للتحقق (حجوزات برموز PNR) لطلبات التأشيرة وإثبات تذكرة العودة. تغطي رسوم الحجز خدمة الحجز المؤقت ولا تمثل تذكرة إلكترونية مدفوعة للصعود للطائرة ما لم تتم ترقيتها إلى سعر التذكرة الكامل.'
              : 'Dummy Ticket KSA provides temporary, verifiable airline seat reservations (flight holds with PNR codes) for visa applications and onward travel proof. A reservation fee covers the temporary hold service and does not constitute a paid, ticketed e-ticket for boarding unless upgraded to a full airline fare.'}
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic ? '2. الصلاحية والإلغاء التلقائي' : '2. Validity & Automatic Cancellation'}
          </h2>
          <p>
            {isArabic
              ? 'تظل الحجوزات القياسية نشطة لمدة لا تقل عن 48 ساعة (أو 7 / 14 يوماً عند اختيار الصلاحية الممتدة)، وبعدها تُلغى تلقائياً دون أي التزامات إضافية.'
              : 'Standard reservations remain active for at least 48 hours (or 14 days when Extended Validity is selected), after which they automatically cancel without further obligation.'}
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic ? '3. التعديلات والاسترداد' : '3. Corrections & Refunds'}
          </h2>
          <p>
            {isArabic
              ? 'نظراً لإصدار حجوزات GDS فور إتمام الطلب، فإن الحجوزات المكتملة غير قابلة للاسترداد. يمكن للمسافرين الذين اختاروا حماية التعديل المرن طلب تعديل مجاني واحد خلال مدة الصلاحية عبر التواصل مع support@dummyticketksa.com.'
              : 'Because GDS reservations are issued immediately upon order, completed bookings are non-refundable. Travelers who select Flexible Reservation Protection may request one free correction within their validity period by contacting support@dummyticketksa.com.'}
          </p>
        </section>
      </article>
    </div>
  );
}
