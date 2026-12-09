'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FileText,
  Languages,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { VisaPageConfig } from '@/lib/visa-pages';
import {
  CERTIFIED_TRANSLATION_STANDARDS,
  ESSENTIAL_ARABIC_TO_ENGLISH_DOCS,
  INSURANCE_POLICY_RULES,
  REJECTION_REASONS,
  WHY_BOTH_REQUIRED,
} from '@/lib/certified-docs-content';
import { VisaServiceBadge } from './VisaServiceBadge';
import { useLanguage } from './LanguageProvider';

interface CertifiedDocsLandingProps {
  config: VisaPageConfig;
}

export function CertifiedDocsLanding({ config }: CertifiedDocsLandingProps) {
  const { isArabic } = useLanguage();
  const ArrowIcon = isArabic ? ArrowLeft : ArrowRight;

  const [selectedRuleId, setSelectedRuleId] = useState<'schengen' | 'us-canada' | 'uk' | 'gcc'>(
    'schengen'
  );
  const [selectedDocIds, setSelectedDocIds] = useState<string[]>([
    'family-card',
    'salary-letter',
    'bank-statement',
  ]);
  const [docCategoryFilter, setDocCategoryFilter] = useState<
    'all' | 'personal' | 'employment' | 'financial' | 'residency'
  >('all');

  const activeRule =
    INSURANCE_POLICY_RULES.find((r) => r.id === selectedRuleId) ?? INSURANCE_POLICY_RULES[0];

  const toggleDocChecklist = (id: string) => {
    setSelectedDocIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredDocs =
    docCategoryFilter === 'all'
      ? ESSENTIAL_ARABIC_TO_ENGLISH_DOCS
      : ESSENTIAL_ARABIC_TO_ENGLISH_DOCS.filter((d) => d.category === docCategoryFilter);

  return (
    <div className="bg-white">
      {/* Hero Banner — Travel Insurance & Certified Translation Only */}
      <section className="bg-gradient-to-b from-[#B4F1E7] via-[#DDF9F4] to-white pt-10 pb-12 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="bg-[#EAFBF8] rounded-[2rem] border border-[#9FE4D9] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-4">
                <VisaServiceBadge type={config.badgeType} size="lg" />
                <div className="space-y-1">
                  <p className="text-xs font-display font-bold uppercase tracking-wider text-[#0F766E]">
                    {isArabic
                      ? 'تأمين السفر الطبي + الترجمة المعتمدة من العربية للإنجليزية'
                      : 'Travel Insurance + Certified Arabic-to-English Translation'}
                  </p>
                  <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-[#1D2766] tracking-tight leading-tight">
                    {isArabic ? config.titleAr : config.title}
                  </h1>
                  <p className="text-sm sm:text-base font-display font-bold text-[#0F766E]">
                    {isArabic
                      ? 'دليل السفارات ومراكز التأشيرات — تغطية التأمين وترجمة المستندات المعتمدة'
                      : 'Official Embassy Standards Guide — Travel Insurance & Certified Document Translation'}
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#3D496B] leading-relaxed max-w-2xl">
                {isArabic ? config.heroDescriptionAr : config.heroDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#insurance-policy-guide"
                  className="btn-sparkling-gold inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-display font-extrabold text-sm tracking-tight"
                >
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {isArabic
                      ? 'قواعد التأمين حسب نوع التأشيرة'
                      : 'Insurance Rules by Visa Type'}
                  </span>
                </a>
                <a
                  href="#essential-translation-docs"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white hover:bg-[#F7FEFC] text-[#1D2766] font-display font-bold text-sm border border-[#B8E3DC] transition-colors"
                >
                  <Languages className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                  <span>
                    {isArabic
                      ? 'المستندات المطلوب ترجمتها للإنجليزية'
                      : 'Essential Docs to Translate (AR → EN)'}
                  </span>
                </a>
              </div>
            </div>

            {/* Right Column Card: ONLY Travel Insurance + Certified Translation */}
            <div className="lg:col-span-4 bg-white rounded-3xl border border-[#CBE7E2] p-5 sm:p-6 space-y-4">
              <p className="text-xs font-display font-bold uppercase tracking-wider text-[#0F766E]">
                {isArabic ? 'نطاق هذه الصفحة' : 'Covered Here'}
              </p>
              <ul className="space-y-4 text-sm text-[#1D2766]">
                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#EAFBF8] border border-[#CBE7E2] flex items-center justify-center text-[#0F766E] shrink-0">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display font-bold">
                      {isArabic ? 'تأمين السفر الطبي للسفارة' : 'Visa-Matched Travel Insurance'}
                    </p>
                    <p className="text-xs text-[#4A5578] leading-relaxed mt-0.5">
                      {isArabic
                        ? 'حدود التغطية المطلوبة لشنغن (30–50 ألف يورو)، أمريكا وكندا (100–250 ألف دولار)، وبريطانيا والخليج.'
                        : 'Embassy medical limits tailored to Schengen (€30k–€50k), US & Canada ($100k–$250k), UK & GCC.'}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#EAFBF8] border border-[#CBE7E2] flex items-center justify-center text-[#0F766E] shrink-0">
                    <Languages className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display font-bold">
                      {isArabic
                        ? 'الترجمة المعتمدة من العربية للإنجليزية'
                        : 'Certified Arabic → English Translation'}
                    </p>
                    <p className="text-xs text-[#4A5578] leading-relaxed mt-0.5">
                      {isArabic
                        ? 'معايير الختم المعتمد، أسباب الرفض عند إغفالها، وقائمة كاملة بالوثائق السعودية والمقيمين الأساسية.'
                        : 'Accreditation stamp rules, rejection pitfalls, and the essential Saudi/resident paperwork checklist.'}
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Why Both Travel Insurance & Certified Translation Are Essential */}
      <section className="py-10 px-4 sm:px-6 bg-white">
        <div className="max-w-[1200px] mx-auto space-y-6">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-display font-bold uppercase tracking-wider text-[#0F766E] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>
                {isArabic
                  ? 'الأهمية القنصلية المزدوجة'
                  : 'Why Embassies Require Both Together'}
              </span>
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1D2766]">
              {isArabic
                ? 'لماذا يحتاج ملف التأشيرة إلى تأمين سفر سارٍ وترجمة معتمدة معاً؟'
                : 'Why Both Travel Insurance & Certified Translation Are Needed'}
            </h2>
            <p className="text-sm text-[#4A5578] leading-relaxed">
              {isArabic
                ? 'تقوم القنصليات بتقييم طلبك من زاويتين متلازمتين: ملاءتك وأهليتك للسفر عبر وثائقك الرسمية المترجمة، وخلو إقامتك من أي مخاطرة طبية غير مغطاة عبر وثيقة تأمين مطابقة.'
                : 'Consular officers evaluate every visa application on two connected pillars: verifiable civil, financial, and job stability (proved through certified English translations) and zero healthcare liability (proved through an embassy-compliant insurance certificate).'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHY_BOTH_REQUIRED.map((card) => (
              <div
                key={card.id}
                className="bg-[#F8FEFD] rounded-3xl border border-[#CBE7E2] p-6 sm:p-7 space-y-4"
              >
                <span className="inline-block text-[11px] font-display font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-[#EAFBF8] text-[#0F766E] border border-[#B8E3DC]">
                  {isArabic ? card.badgeAr : card.badge}
                </span>
                <h3 className="font-display font-extrabold text-xl text-[#1D2766]">
                  {isArabic ? card.titleAr : card.title}
                </h3>
                <p className="text-sm text-[#3D496B] leading-relaxed">
                  {isArabic ? card.descriptionAr : card.description}
                </p>
                <ul className="space-y-2.5 pt-1">
                  {card.points.map((pt) => (
                    <li key={pt.en} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1D2766]">
                      <CheckCircle2
                        className="w-4 h-4 text-[#0F766E] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{isArabic ? pt.ar : pt.en}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Why Visas Get Rejected Without Proper Insurance or Certified Translation */}
      <section className="py-10 px-4 sm:px-6 bg-[#F6FCFB] border-y border-[#E2F3F0]">
        <div className="max-w-[1200px] mx-auto space-y-6">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-display font-bold uppercase tracking-wider text-[#B45309] flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4" aria-hidden="true" />
              <span>
                {isArabic ? 'أسباب الرفض الشائعة في السفارات' : 'Avoidable Consular Refusals'}
              </span>
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1D2766]">
              {isArabic
                ? 'كيف تؤدي أخطاء التأمين أو الترجمة إلى رفض التأشيرة؟'
                : 'Why Visas Can Be Rejected Without Both Done Properly'}
            </h2>
            <p className="text-sm text-[#4A5578] leading-relaxed">
              {isArabic
                ? 'حتى مع توفر رصيد بنكي قوي، ترفض مراكز VFS وTLScontact وBLS أو الضباط القنصليون الملفات التي تفتقر للتأمين الصحيح أو تحتوي على مستندات عربية غير مترجمة رسمياً.'
                : 'Even applicants with strong bank balances face VAC counter rejection or consular refusal when travel insurance limits fail or Arabic documents are submitted without accredited translation.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {REJECTION_REASONS.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-[#F3D8A8] p-5 space-y-2.5"
              >
                <div className="flex items-start gap-2.5">
                  <AlertTriangle
                    className="w-4 h-4 text-[#D97706] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="font-display font-bold text-sm text-[#1D2766] leading-snug">
                    {isArabic ? item.titleAr : item.title}
                  </h3>
                </div>
                <p className="text-xs font-medium text-[#92400E] bg-[#FEF3C7]/45 rounded-xl px-3 py-2">
                  <strong className="font-bold">
                    {isArabic ? 'الخطأ الشائع: ' : 'Common Mistake: '}
                  </strong>
                  {isArabic ? item.triggerAr : item.trigger}
                </p>
                <p className="text-xs text-[#4A5578] leading-relaxed">
                  <strong className="text-[#1D2766]">
                    {isArabic ? 'النتيجة القنصلية: ' : 'Consular Result: '}
                  </strong>
                  {isArabic ? item.impactAr : item.impact}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Why Following Coverage Policy by Visa Type & Embassy Requirement Matters */}
      <section id="insurance-policy-guide" className="py-12 px-4 sm:px-6 bg-white">
        <div className="max-w-[1200px] mx-auto space-y-6">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-display font-bold uppercase tracking-wider text-[#0F766E] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>
                {isArabic
                  ? 'سياسة تغطية التأمين حسب نوع التأشيرة'
                  : 'Policy Matching by Visa Type & Embassy'}
              </span>
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1D2766]">
              {isArabic
                ? 'أهمية الالتزام بحدود التغطية التأمينية لكل سفارة ونوع تأشيرة'
                : 'Why You Must Follow Insurance Policy Limits for Each Visa Type'}
            </h2>
            <p className="text-sm text-[#4A5578] leading-relaxed">
              {isArabic
                ? 'لا تكفي وثيقة تأمين عامة واحدة لجميع التأشيرات؛ فكل سفارة تحدد حداً أدنى للرعاية الطبية، وشروطاً خاصة لنسبة التحمل، والإخلاء الطبي، والمنطقة الجغرافية. اختر نوع التأشيرة أدناه لعرض المتطلبات الدقيقة:'
                : 'A generic low-limit travel policy does not satisfy every embassy. Each destination enforces strict rules on medical coverage ceilings, deductibles, repatriation, and territorial scope. Select a visa category below to inspect exact requirements:'}
            </p>
          </div>

          {/* Visa Type Selector Tabs */}
          <div
            role="tablist"
            aria-label={isArabic ? 'أنواع التأشيرات' : 'Visa insurance categories'}
            className="grid grid-cols-2 lg:grid-cols-4 gap-3"
          >
            {INSURANCE_POLICY_RULES.map((rule) => {
              const isSelected = rule.id === selectedRuleId;
              return (
                <button
                  key={rule.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedRuleId(rule.id)}
                  className={`text-start p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#EAFBF8] border-[#0F766E] ring-2 ring-[#0F766E]/20'
                      : 'bg-[#F8FEFD] border-[#CBE7E2] hover:border-[#0F766E]/60'
                  }`}
                >
                  <p className="font-display font-bold text-xs sm:text-sm text-[#1D2766] leading-snug">
                    {isArabic ? rule.visaLabelAr : rule.visaLabel}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold text-[#0F766E]">
                    {isArabic ? rule.minimumLimitAr : rule.minimumLimit}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Visa Type Policy Details */}
          <div className="bg-[#F6FCFB] rounded-3xl border border-[#CBE7E2] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display font-extrabold text-xl text-[#1D2766]">
                  {isArabic ? activeRule.visaLabelAr : activeRule.visaLabel}
                </h3>
                <span className="text-[11px] font-display font-bold px-3 py-1 rounded bg-[#EAFBF8] text-[#0F766E] border border-[#B8E3DC]">
                  {isArabic ? activeRule.mandatoryStatusAr : activeRule.mandatoryStatus}
                </span>
              </div>

              <p className="text-xs font-semibold text-[#4A5578]">
                {isArabic ? activeRule.embassyCentersAr : activeRule.embassyCenters}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-white rounded-2xl border border-[#DCEEEB] p-4">
                  <p className="text-[11px] font-display font-bold uppercase tracking-wider text-[#4A5578]">
                    {isArabic ? 'الحد الأدنى المقبول' : 'Embassy Minimum Limit'}
                  </p>
                  <p className="mt-1 font-display font-bold text-sm text-[#1D2766]">
                    {isArabic ? activeRule.minimumLimitAr : activeRule.minimumLimit}
                  </p>
                </div>
                <div className="bg-white rounded-2xl border border-[#0F766E]/40 p-4">
                  <p className="text-[11px] font-display font-bold uppercase tracking-wider text-[#0F766E]">
                    {isArabic ? 'التغطية القصوى الموصى بها' : 'Recommended Max Cover'}
                  </p>
                  <p className="mt-1 font-display font-bold text-sm text-[#1D2766]">
                    {isArabic ? activeRule.recommendedLimitAr : activeRule.recommendedLimit}
                  </p>
                </div>
              </div>

              <ul className="space-y-2.5 pt-1">
                {activeRule.keyPolicyRules.map((rule) => (
                  <li key={rule.en} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1D2766]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#0F766E] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{isArabic ? rule.ar : rule.en}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs text-[#3D496B] bg-white rounded-2xl border border-[#DCEEEB] p-4 leading-relaxed">
                <strong className="text-[#1D2766]">
                  {isArabic ? 'لماذا تهم هذه السياسة؟ ' : 'Why This Policy Matters: '}
                </strong>
                {isArabic ? activeRule.whyStrictAr : activeRule.whyStrict}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-display font-bold uppercase tracking-wider text-[#0F766E]">
                {isArabic ? 'الباقات المتوافقة مع هذا المسار' : 'Compliant Policy Benchmarks'}
              </p>
              {activeRule.matchedPlans.map((plan) => (
                <div
                  key={plan.id}
                  className={`bg-white rounded-2xl border p-4 space-y-2 ${
                    plan.isVisaMax ? 'border-[#0F766E] shadow-xs' : 'border-[#CBE7E2]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display font-bold text-sm text-[#1D2766]">
                        {isArabic ? plan.nameAr : plan.name}
                      </p>
                      <p className="text-xs font-semibold text-[#0F766E]">
                        {isArabic ? plan.coverageAmountAr : plan.coverageAmount}
                      </p>
                    </div>
                    {plan.badge && (
                      <span
                        className={`text-[10px] font-display font-bold px-2 py-0.5 rounded shrink-0 ${
                          plan.isVisaMax
                            ? 'bg-[#EAFBF8] text-[#0F766E] border border-[#9FE4D9]'
                            : 'bg-[#F8FEFD] text-[#4A5578] border border-[#DCEEEB]'
                        }`}
                      >
                        {isArabic ? plan.badgeAr : plan.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#4A5578] leading-relaxed">
                    {isArabic ? plan.summaryAr : plan.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Importance of Certified Translation (Arabic -> English) */}
      <section className="py-10 px-4 sm:px-6 bg-[#EAFBF8]/60 border-y border-[#DCEEEB]">
        <div className="max-w-[1200px] mx-auto space-y-6">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-display font-bold uppercase tracking-wider text-[#0F766E] flex items-center gap-1.5">
              <FileCheck2 className="w-4 h-4" aria-hidden="true" />
              <span>
                {isArabic
                  ? 'معايير الترجمة المعتمدة لدى السفارات'
                  : 'Certified Translation Standards (Arabic → English)'}
              </span>
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1D2766]">
              {isArabic
                ? 'ما الذي يجعل الترجمة من العربية للإنجليزية معتمدة ومقبولة قنصلياً؟'
                : 'What Makes an Arabic-to-English Translation Embassy-Certified'}
            </h2>
            <p className="text-sm text-[#4A5578] leading-relaxed">
              {isArabic
                ? 'ترفض السفارات ومراكز VFS وTLScontact وBLS الترجمات الحرفية غير المختومة؛ يجب أن تصدر الترجمة عن مكتب ترجمة معتمد تتوفر فيه الأركان الأربعة التالية:'
                : 'Embassies and VAC centers require formal certified translations rather than self-made drafts. Every translated document submitted in Saudi Arabia should carry these four mandatory elements:'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CERTIFIED_TRANSLATION_STANDARDS.map((std, index) => (
              <div
                key={std.title}
                className="bg-white rounded-2xl border border-[#CBE7E2] p-5 space-y-2"
              >
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#EAFBF8] border border-[#B8E3DC] font-display font-extrabold text-xs text-[#0F766E]">
                  0{index + 1}
                </span>
                <h3 className="font-display font-bold text-sm text-[#1D2766]">
                  {isArabic ? std.titleAr : std.title}
                </h3>
                <p className="text-xs text-[#4A5578] leading-relaxed">
                  {isArabic ? std.detailAr : std.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Essential Arabic Documents That Must Be Translated Into English */}
      <section id="essential-translation-docs" className="py-12 px-4 sm:px-6 bg-white">
        <div className="max-w-[1200px] mx-auto space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-display font-bold uppercase tracking-wider text-[#0F766E] flex items-center gap-1.5">
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>
                  {isArabic
                    ? 'قائمة الوثائق الأساسية للترجمة المعتمدة'
                    : 'Essential Documents Checklist (Arabic → English)'}
                </span>
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1D2766]">
                {isArabic
                  ? 'ما هي المستندات الأساسية المطلوب ترجمتها للتأشيرة؟'
                  : 'Essential Arabic Documents to Translate Into English'}
              </h2>
              <p className="text-sm text-[#4A5578] leading-relaxed">
                {isArabic
                  ? 'انقر على المستندات المتوفرة لديك لتحديد قائمة الترجمة المعتمدة التي يحتاجها ملفك قبل موعد السفارة.'
                  : 'Filter by document category or check the records you plan to submit so nothing critical goes untranslated before your VAC appointment.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', en: 'All Docs', ar: 'الكل' },
                  { id: 'personal', en: 'Family & Civil', ar: 'الأسرة والأحوال' },
                  { id: 'employment', en: 'Work & Business', ar: 'العمل والتجارة' },
                  { id: 'financial', en: 'Financial', ar: 'المالية' },
                  { id: 'residency', en: 'Housing & Iqama', ar: 'السكن والإقامة' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDocCategoryFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-display font-bold transition-colors cursor-pointer ${
                    docCategoryFilter === tab.id
                      ? 'bg-[#1D2766] text-white'
                      : 'bg-[#F8FEFD] text-[#1D2766] border border-[#CBE7E2] hover:border-[#0F766E]'
                  }`}
                >
                  {isArabic ? tab.ar : tab.en}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredDocs.map((doc) => {
              const checked = selectedDocIds.includes(doc.id);
              return (
                <div
                  key={doc.id}
                  onClick={() => toggleDocChecklist(doc.id)}
                  role="checkbox"
                  aria-checked={checked}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleDocChecklist(doc.id);
                    }
                  }}
                  className={`rounded-2xl border p-5 space-y-2.5 transition-all cursor-pointer ${
                    checked
                      ? 'bg-[#EAFBF8]/75 border-[#0F766E]'
                      : 'bg-[#F8FEFD] border-[#CBE7E2] hover:border-[#0F766E]/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <span
                        className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                          checked
                            ? 'bg-[#0F766E] border-[#0F766E] text-white'
                            : 'bg-white border-[#B8E3DC] text-transparent'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display font-bold text-sm sm:text-base text-[#1D2766]">
                          {isArabic ? doc.titleAr : doc.title}
                        </h3>
                        <p className="text-[11px] font-semibold text-[#0F766E]">
                          {doc.arabicName}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-display font-bold px-2.5 py-0.5 rounded shrink-0 ${
                        doc.priority === 'Essential'
                          ? 'bg-[#EAFBF8] text-[#0F766E] border border-[#B8E3DC]'
                          : 'bg-[#FEF3C7]/70 text-[#92400E] border border-[#FDE68A]'
                      }`}
                    >
                      {isArabic ? doc.priorityAr : doc.priority}
                    </span>
                  </div>

                  <p className="text-xs text-[#3D496B] leading-relaxed ps-7">
                    {isArabic ? doc.whyNeededAr : doc.whyNeeded}
                  </p>
                  <p className="text-[11px] text-[#0F766E] bg-white rounded-xl border border-[#DCEEEB] px-3 py-2 ms-7">
                    <strong>{isArabic ? 'ملاحظة الترجمة: ' : 'Translation Note: '}</strong>
                    {isArabic ? doc.translationTipAr : doc.translationTip}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Focused Summary & Support CTA (No flight / hotel products) */}
          <div className="bg-[#EAFBF8] rounded-3xl border border-[#9FE4D9] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <p className="text-xs font-display font-bold uppercase tracking-wider text-[#0F766E] flex items-center gap-1.5">
                <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                <span>
                  {isArabic
                    ? `تم تحديد ${selectedDocIds.length} مستندات للترجمة المعتمدة`
                    : `${selectedDocIds.length} Document(s) Checked for Certified Translation`}
                </span>
              </p>
              <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#1D2766]">
                {isArabic
                  ? 'هل تحتاج مساعدة في تجهيز تأمين السفر أو مراجعة ملف الترجمة؟'
                  : 'Need Help Matching Visa Travel Insurance & Certified Translation?'}
              </h3>
              <p className="text-xs sm:text-sm text-[#3D496B] max-w-2xl">
                {isArabic
                  ? 'تواصل مع فريق الدعم لمراجعة قائمة مستنداتك العربية وتحديد باقة التأمين الصحي المطابقة لمتطلبات السفارة قبل موعد التقديم.'
                  : 'Reach out to our visa documentation team to confirm which Arabic records require accredited English translation and verify the exact travel insurance limit for your embassy.'}
              </p>
            </div>

            <Link
              href="/support"
              className="btn-sparkling-gold inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-display font-extrabold text-sm tracking-tight shrink-0"
            >
              <span>
                {isArabic
                  ? 'استشر فريق التأمين والترجمة'
                  : 'Consult Translation & Insurance Support'}
              </span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
