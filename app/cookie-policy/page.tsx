'use client';

import Link from 'next/link';
import { SlidersHorizontal } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { useCookiePreferences } from '@/components/CookiePreferencesProvider';

export default function CookiePolicyPage() {
  const { isArabic } = useLanguage();
  const { openCookieSettings } = useCookiePreferences();

  return (
    <div className="bg-gradient-to-b from-[#EAFBF8] via-white to-white py-12 px-4 sm:px-6">
      <article className="max-w-[860px] mx-auto bg-white rounded-3xl border border-[#CBE7E2] p-7 sm:p-11 space-y-7 text-[#3D496B] text-sm leading-relaxed">
        <header className="space-y-2 border-b border-[#EBF7F5] pb-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-medium text-[#4A5578]">
              {isArabic ? 'Dummyticketksa.com · قانوني' : 'Dummyticketksa.com · Legal'}
            </p>
            <button
              type="button"
              onClick={openCookieSettings}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1D2766] bg-[#F8FCFB] px-4 py-1.5 text-xs font-display font-bold text-[#1D2766] hover:bg-[#EAFBF8] transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
              <span>
                {isArabic ? 'إعدادات ملفات تعريف الارتباط' : 'Cookie Settings'}
              </span>
            </button>
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1D2766] tracking-tight">
            {isArabic
              ? 'سياسة ملفات تعريف الارتباط — Dummyticketksa.com'
              : 'Cookie Policy — Dummyticketksa.com'}
          </h1>
          <p className="text-xs font-medium text-[#0F766E]">
            {isArabic ? 'آخر تحديث: ديسمبر 2026' : 'Last Updated: December 2026'}
          </p>
        </header>

        <p>
          {isArabic ? (
            <>
              توضح سياسة ملفات تعريف الارتباط هذه كيفية استخدام موقع Dummyticketksa.com
              (&quot;الموقع&quot; أو &quot;نحن&quot; أو &quot;لنا&quot;) لملفات تعريف الارتباط
              والتقنيات المشابهة عند زيارتك لموقعنا الإلكتروني. ويجب قراءتها جنباً إلى جنب مع{' '}
              <Link href="/privacy-policy" className="text-[#0F766E] font-medium hover:underline">
                سياسة الخصوصية
              </Link>{' '}
              و{' '}
              <Link href="/terms" className="text-[#0F766E] font-medium hover:underline">
                الشروط والأحكام
              </Link>
              .
            </>
          ) : (
            <>
              This Cookie Policy explains how Dummyticketksa.com (&quot;Website,&quot;
              &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) uses cookies and similar
              technologies when you visit our Website. It should be read alongside our{' '}
              <Link href="/privacy-policy" className="text-[#0F766E] font-medium hover:underline">
                Privacy Policy
              </Link>{' '}
              and{' '}
              <Link href="/terms" className="text-[#0F766E] font-medium hover:underline">
                Terms and Conditions
              </Link>
              .
            </>
          )}
        </p>

        {/* Section 1 */}
        <section className="space-y-2">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic
              ? '1. ما هي ملفات تعريف الارتباط (Cookies)؟'
              : '1. What Are Cookies?'}
          </h2>
          <p>
            {isArabic
              ? 'ملفات تعريف الارتباط هي ملفات نصية صغيرة تُخزن على متصفحك أو جهازك عند زيارة موقع إلكتروني. وتساعد الموقع على العمل بشكل صحيح، وإبقاء جلسة حجزك نشطة أثناء إتمام الدفع، وتذكر تفضيلاتك، وتحسين الأداء العام.'
              : 'Cookies are small text files stored on your browser or device when you visit a website. They help the website function properly, keep your booking session active during checkout, remember your preferences, and improve overall performance.'}
          </p>
        </section>

        {/* Section 2 */}
        <section className="space-y-3">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic
              ? '2. أنواع ملفات تعريف الارتباط التي نستخدمها'
              : '2. Types of Cookies We Use'}
          </h2>
          <ul className="list-disc ps-5 space-y-2">
            <li>
              <strong className="text-[#1D2766]">
                {isArabic
                  ? 'ملفات تعريف الارتباط الضرورية للغاية (الأساسية): '
                  : 'Strictly Necessary (Essential) Cookies: '}
              </strong>
              {isArabic
                ? 'هذه الملفات مطلوبة لتشغيل موقع Dummyticketksa.com ولا يمكن إيقاف تشغيلها. فهي تمكّن الميزات الأساسية مثل إرسال النماذج، وجلسات إتمام الطلب، وأمان بوابة الدفع، ومنع الاحتيال.'
                : 'These cookies are required for Dummyticketksa.com to operate and cannot be switched off. They enable core features such as form submission, checkout sessions, payment gateway security, and fraud prevention.'}
            </li>
            <li>
              <strong className="text-[#1D2766]">
                {isArabic
                  ? 'ملفات تعريف الارتباط الخاصة بالتفضيلات والوظائف: '
                  : 'Preference & Functional Cookies: '}
              </strong>
              {isArabic
                ? 'تتيح للموقع تذكر الخيارات التي تحددها — مثل عملة العرض المفضلة (مثل الريال السعودي SAR) أو اللغة — لتوفير تجربة أكثر سلاسة.'
                : 'These allow the Website to remember choices you make—such as your preferred display currency (e.g., SAR) or language—to provide a smoother experience.'}
            </li>
            <li>
              <strong className="text-[#1D2766]">
                {isArabic
                  ? 'ملفات تعريف الارتباط للتحليلات والأداء: '
                  : 'Analytics & Performance Cookies: '}
              </strong>
              {isArabic
                ? 'تجمع بيانات مجهولة الهوية ومجمّعة حول كيفية تنقل الزوار في موقعنا (مثل الصفحات التي تمت زيارتها وسرعات التحميل) حتى نتمكن من تحسين سهولة الاستخدام وإصلاح المشكلات التقنية.'
                : 'These collect anonymous, aggregated data about how visitors navigate our Website (such as pages visited and loading speeds) so we can improve usability and fix technical issues.'}
            </li>
            <li>
              <strong className="text-[#1D2766]">
                {isArabic
                  ? 'ملفات تعريف الارتباط الخاصة بالدفع والأمان للأطراف الثالثة: '
                  : 'Third-Party Payment & Security Cookies: '}
              </strong>
              {isArabic
                ? 'عندما تنتقل إلى الدفع، قد يضع معالجو الدفع المعتمدون من الأطراف الثالثة (بوابات البطاقات أو المحافظ الرقمية أو العملات الرقمية) ومزودو الأمان (مثل الحماية من البرامج الآلية) ملفات تعريف الارتباط الخاصة بهم للتحقق من المعاملات والحماية من أي نشاط غير مصرح به.'
                : 'When you proceed to payment, our authorized third-party payment processors (card, wallet, or cryptocurrency gateways) and security providers (such as anti-bot protection) may place their own cookies to verify transactions and protect against unauthorized activity.'}
            </li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="space-y-3">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic
              ? '3. كيفية إدارة ملفات تعريف الارتباط أو تعطيلها'
              : '3. How to Manage or Disable Cookies'}
          </h2>
          <p>
            {isArabic
              ? 'يمكنك التحكم في ملفات تعريف الارتباط أو تقييدها أو حذفها في أي وقت من خلال إعدادات متصفح الويب الخاص بك:'
              : 'You can control, restrict, or delete cookies at any time through your web browser settings:'}
          </p>
          <ul className="list-disc ps-5 space-y-1.5">
            <li>
              <strong className="text-[#1D2766]">Google Chrome: </strong>
              {isArabic
                ? 'الإعدادات > الخصوصية والأمان > ملفات تعريف الارتباط التابعة لأطراف ثالثة'
                : 'Settings > Privacy and security > Third-party cookies'}
            </li>
            <li>
              <strong className="text-[#1D2766]">Safari: </strong>
              {isArabic
                ? 'الإعدادات / التفضيلات > الخصوصية > إدارة بيانات المواقع'
                : 'Settings / Preferences > Privacy > Manage Website Data'}
            </li>
            <li>
              <strong className="text-[#1D2766]">Microsoft Edge: </strong>
              {isArabic
                ? 'الإعدادات > ملفات تعريف الارتباط وأذونات المواقع > إدارة ملفات تعريف الارتباط وحذفها'
                : 'Settings > Cookies and site permissions > Manage and delete cookies'}
            </li>
            <li>
              <strong className="text-[#1D2766]">Mozilla Firefox: </strong>
              {isArabic
                ? 'الإعدادات > الخصوصية والأمان > ملفات تعريف الارتباط وبيانات المواقع'
                : 'Settings > Privacy & Security > Cookies and Site Data'}
            </li>
          </ul>
          <p>
            {isArabic
              ? 'يرجى ملاحظة أن تعطيل ملفات تعريف الارتباط الضرورية للغاية قد يمنع نموذج الحجز أو صفحة إتمام الدفع من العمل بشكل صحيح.'
              : 'Please note that disabling Strictly Necessary Cookies may prevent the booking form or payment checkout from working properly.'}
          </p>
          <div className="pt-1">
            <button
              type="button"
              onClick={openCookieSettings}
              className="inline-flex items-center gap-2 rounded-full border border-[#1D2766] bg-[#F8FCFB] px-5 py-2 text-xs sm:text-sm font-display font-bold text-[#1D2766] hover:bg-[#EAFBF8] transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
              <span>
                {isArabic ? 'إعدادات ملفات تعريف الارتباط' : 'Cookie Settings'}
              </span>
            </button>
          </div>
        </section>

        {/* Section 4 */}
        <section className="space-y-2">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic
              ? '4. التحديثات على سياسة ملفات تعريف الارتباط هذه'
              : '4. Updates to This Cookie Policy'}
          </h2>
          <p>
            {isArabic
              ? 'قد نقوم بتحديث سياسة ملفات تعريف الارتباط هذه من وقت لآخر لتعكس التغييرات في التقنية أو مزودي خدمات الدفع أو المتطلبات القانونية. وسيتم نشر أي تحديثات على هذه الصفحة مع تعديل تاريخ "آخر تحديث".'
              : 'We may update this Cookie Policy from time to time to reflect changes in technology, payment providers, or legal requirements. Any updates will be posted on this page with a revised "Last Updated" date.'}
          </p>
        </section>

        {/* Section 5 */}
        <section className="space-y-2 border-t border-[#EBF7F5] pt-6">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic ? '5. تواصل معنا' : '5. Contact Us'}
          </h2>
          <p>
            {isArabic
              ? 'إذا كانت لديك أسئلة حول كيفية استخدامنا لملفات تعريف الارتباط، تواصل معنا عبر:'
              : 'If you have questions about how we use cookies, contact us at:'}
          </p>
          <ul className="space-y-1 text-[#1D2766] font-medium">
            <li>
              {isArabic ? 'الموقع الإلكتروني: ' : 'Website: '}
              <a
                href="https://dummyticketksa.com"
                className="text-[#0F766E] hover:underline"
                dir="ltr"
              >
                https://dummyticketksa.com
              </a>
            </li>
            <li>
              {isArabic ? 'البريد الإلكتروني لدعم العملاء: ' : 'Customer Support Email: '}
              <a
                href="mailto:support@dummyticketksa.com"
                className="text-[#0F766E] hover:underline"
                dir="ltr"
              >
                support@dummyticketksa.com
              </a>
            </li>
          </ul>
        </section>
      </article>
    </div>
  );
}
