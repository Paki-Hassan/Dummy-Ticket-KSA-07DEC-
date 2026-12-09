'use client';

import { useLanguage } from '@/components/LanguageProvider';

export default function PrivacyPolicyPage() {
  const { isArabic } = useLanguage();

  return (
    <div className="bg-gradient-to-b from-[#EAFBF8] via-white to-white py-12 px-4 sm:px-6">
      <article className="max-w-[820px] mx-auto bg-white rounded-3xl border border-[#CBE7E2] p-7 sm:p-10 space-y-6 text-[#3D496B]">
        <div className="space-y-2 border-b border-[#EBF7F5] pb-5">
          <p className="text-xs font-medium text-[#4A5578]">
            {isArabic ? 'dummyticketksa.com · قانوني' : 'dummyticketksa.com · Legal'}
          </p>
          <h1 className="font-display font-extrabold text-3xl text-[#1D2766]">
            {isArabic ? 'سياسة الخصوصية' : 'Privacy Policy'}
          </h1>
          <p className="text-xs text-[#4A5578]">
            {isArabic ? 'آخر تحديث: ديسمبر 2026' : 'Last updated: December 2026'}
          </p>
        </div>

        <section className="space-y-2 text-sm leading-relaxed">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic ? '1. المعلومات التي نجمعها' : '1. Information We Collect'}
          </h2>
          <p>
            {isArabic
              ? 'لإنشاء حجز الطيران عبر نظام GDS، تجمع منصة تذكرة وهمية السعودية فقط اسم المسافر، ومسار السفر، والتواريخ، والبريد الإلكتروني للاستلام، ورقم الواتساب الاختياري المدخل عند الدفع.'
              : 'To generate your GDS flight reservation, Dummy Ticket KSA collects only the passenger name, travel route, dates, delivery email address, and optional WhatsApp contact number entered during checkout.'}
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic ? '2. كيف نستخدم بياناتك' : '2. How We Use Your Data'}
          </h2>
          <p>
            {isArabic
              ? 'تُرسل بيانات المسافر حصرياً إلى أنظمة توزيع الطيران المعتمدة لإنشاء حجزك المؤقت وتسليم ملف خط السير PDF. لا نبيع أو نؤجر بيانات التواصل أبداً لأي جهات تسويقية خارجية.'
              : 'Passenger details are transmitted solely to authorized airline distribution systems to create your temporary flight hold and deliver your itinerary PDF. We never sell or rent traveler contact details to third-party marketers.'}
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic ? '3. الاحتفاظ بالبيانات والتواصل' : '3. Data Retention & Contact'}
          </h2>
          <p>
            {isArabic
              ? 'يتم الاحتفاظ بسجلات الحجز فقط بالقدر اللازم لدعم العملاء والتحقق من PNR والمتطلبات المحاسبية النظامية. يمكنك طلب الحذف في أي وقت عبر support@dummyticketksa.com.'
              : 'Reservation records are retained only as needed for customer support, PNR verification, and statutory accounting. You may request deletion anytime at support@dummyticketksa.com.'}
          </p>
        </section>
      </article>
    </div>
  );
}
