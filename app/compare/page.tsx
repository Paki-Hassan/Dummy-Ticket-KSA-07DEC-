'use client';

import Link from 'next/link';
import { Check, Minus, X } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';

export default function ComparePage() {
  const { isArabic } = useLanguage();

  const rows = isArabic
    ? [
        {
          feature: 'التكلفة للرحلة',
          dtk: '20 - 30 ر.س',
          refundable: '2,800 – 6,750+ ر.س مقدماً',
          fakePdf: '19 – 38 ر.س',
        },
        {
          feature: 'رمز PNR قابل للتحقق على موقع الطيران',
          dtk: 'نعم (نظام Amadeus / Sabre GDS)',
          refundable: 'نعم',
          fakePdf: 'لا (مخاطرة الرفض)',
        },
        {
          feature: 'مقبول لدى السفارات وشركات الطيران',
          dtk: 'نعم',
          refundable: 'نعم',
          fakePdf: 'لا (قد يسبب رفض التأشيرة)',
        },
        {
          feature: 'انتهاء صلاحية تلقائي بدون رسوم إلغاء',
          dtk: 'نعم (48 ساعة أو 7 / 14 يوماً)',
          refundable: 'انتظار استرداد ورسوم يدوية',
          fakePdf: 'غير متاح',
        },
        {
          feature: 'سرعة التسليم',
          dtk: 'أقل من دقيقتين',
          refundable: '15–30 دقيقة',
          fakePdf: 'فوري',
        },
      ]
    : [
        {
          feature: 'Price per trip',
          dtk: '30 SAR',
          refundable: '2,800 – 6,750+ SAR upfront',
          fakePdf: '19 – 38 SAR',
        },
        {
          feature: 'Verifiable PNR on airline website',
          dtk: 'Yes (Amadeus / Sabre GDS)',
          refundable: 'Yes',
          fakePdf: 'No (Forfeit / Fraud risk)',
        },
        {
          feature: 'Accepted by embassies & airlines',
          dtk: 'Yes',
          refundable: 'Yes',
          fakePdf: 'No (Can cause visa refusal)',
        },
        {
          feature: 'Automatic expiration (no cancellation fee)',
          dtk: 'Yes (48h or 14 days)',
          refundable: 'Manual refund wait & fees',
          fakePdf: 'Not applicable',
        },
        {
          feature: 'Delivery speed',
          dtk: 'Under 2 minutes',
          refundable: '15–30 minutes',
          fakePdf: 'Instant',
        },
      ];

  return (
    <div className="bg-gradient-to-b from-[#EAFBF8] via-white to-white py-12 px-4 sm:px-6">
      <div className="max-w-[1000px] mx-auto space-y-10">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-medium text-[#4A5578]">
            {isArabic ? 'مقارنة · dummyticketksa.com' : 'Comparison · dummyticketksa.com'}
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1D2766] tracking-tight text-balance">
            {isArabic
              ? 'قارن خيارات حجوزات الطيران للتأشيرة والسفر'
              : 'Compare onward ticket & visa reservation options'}
          </h1>
          <p className="text-base text-[#4A5578]">
            {isArabic
              ? 'شاهد كيف يتفوق حجز الطيران المؤقت الحقيقي عبر نظام GDS من تذكرة وهمية السعودية مقارنة بشراء تذكرة مستردة باهظة أو استخدام ملفات PDF مزيفة.'
              : 'See how a genuine GDS temporary flight reservation from Dummy Ticket KSA compares against buying a refundable airfare or using risky fake PDF generators.'}
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-[#CBE7E2] overflow-x-auto">
          <table className="w-full text-start border-collapse min-w-[640px]">
            <thead>
              <tr className="bg-[#EAFBF8] border-b border-[#CBE7E2] text-xs font-display font-bold text-[#1D2766] uppercase tracking-wider">
                <th className="py-4 px-6">{isArabic ? 'الميزة' : 'Feature'}</th>
                <th className="py-4 px-6 bg-[#D5F7F1]">
                  {isArabic ? 'تذكرة وهمية السعودية' : 'Dummy Ticket KSA'}
                </th>
                <th className="py-4 px-6">
                  {isArabic ? 'تذكرة كاملة مستردة' : 'Full Refundable Ticket'}
                </th>
                <th className="py-4 px-6">
                  {isArabic ? 'نموذج PDF مزيف' : 'Fake PDF Template'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EBF7F5] text-sm">
              {rows.map((row) => (
                <tr key={row.feature}>
                  <td className="py-4 px-6 font-semibold text-[#1D2766]">{row.feature}</td>
                  <td className="py-4 px-6 bg-[#F6FCFB] font-semibold text-[#0F5132]">
                    <span className="inline-flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                      {row.dtk}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-[#4A5578]">
                    <span className="inline-flex items-center gap-2">
                      <Minus className="w-4 h-4 text-[#6B7699] shrink-0" aria-hidden="true" />
                      {row.refundable}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-[#B91C1C]">
                    <span className="inline-flex items-center gap-2">
                      <X className="w-4 h-4 shrink-0" aria-hidden="true" />
                      {row.fakePdf}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="text-center">
          <Link
            href="/order"
            className="btn-sparkling-gold inline-flex items-center justify-center px-8 py-4 rounded-full font-display font-extrabold text-sm"
          >
            {isArabic
              ? 'احجز تذكرة موثقة الآن — 30 ر.س'
              : 'Book Verified Reservation — 30 SAR'}
          </Link>
        </div>
      </div>
    </div>
  );
}
