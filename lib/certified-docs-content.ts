import type { VisaInsuranceTier } from './visa-pages';
import { SHARED_INSURANCE_PLANS } from './visa-pages';

export interface WhyNeededCard {
  id: string;
  badge: string;
  badgeAr: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  points: { en: string; ar: string }[];
}

export interface RejectionRiskItem {
  title: string;
  titleAr: string;
  trigger: string;
  triggerAr: string;
  impact: string;
  impactAr: string;
}

export interface VisaInsurancePolicyRule {
  id: 'schengen' | 'us-canada' | 'uk' | 'gcc';
  visaLabel: string;
  visaLabelAr: string;
  embassyCenters: string;
  embassyCentersAr: string;
  mandatoryStatus: string;
  mandatoryStatusAr: string;
  minimumLimit: string;
  minimumLimitAr: string;
  recommendedLimit: string;
  recommendedLimitAr: string;
  keyPolicyRules: { en: string; ar: string }[];
  whyStrict: string;
  whyStrictAr: string;
  matchedPlans: VisaInsuranceTier[];
}

export interface EssentialTranslationDoc {
  id: string;
  category: 'personal' | 'employment' | 'financial' | 'residency';
  title: string;
  titleAr: string;
  arabicName: string;
  priority: 'Essential' | 'Case-Dependent';
  priorityAr: 'أساسي' | 'حسب الحالة';
  whyNeeded: string;
  whyNeededAr: string;
  translationTip: string;
  translationTipAr: string;
}

export const WHY_BOTH_REQUIRED: WhyNeededCard[] = [
  {
    id: 'insurance',
    badge: 'Pillar 01 · Medical & Financial Shield',
    badgeAr: 'الركيزة 01 · الحماية الطبية والمالية',
    title: 'Why Visa Travel Insurance Is Needed',
    titleAr: 'لماذا يُعد تأمين السفر ضرورياً للتأشيرة؟',
    description:
      'Embassies require formal proof that any sudden illness, accident, hospitalization, or medical repatriation during your trip will be covered in full without placing an unpaid financial burden on the host country’s healthcare system.',
    descriptionAr:
      'تشترط السفارات إثباتاً رسمياً بأن أي حالة طبية طارئة أو حادث أو تنويم بالمستشفى أو إعادة للوطن خلال رحلتك ستُغطى بالكامل دون تحميل النظام الصحي للدولة المضيفة أي أعباء.',
    points: [
      {
        en: 'Legal admissibility criterion (mandatory under EU Schengen Visa Code Article 15).',
        ar: 'شرط قبول قانوني إلزامي بموجب المادة 15 من قانون تأشيرات شنغن الأوروبي.',
      },
      {
        en: 'Covers emergency hospitalization, ambulance evacuation, and repatriation of remains.',
        ar: 'يغطي التنويم الطارئ والإسعاف والإخلاء الطبي وإعادة الجثمان لا قدر الله.',
      },
      {
        en: 'Protects travelers from catastrophic out-of-pocket medical bills in Europe, US, Canada & UK.',
        ar: 'يحمي المسافر من الفواتير الطبية الباهظة في أوروبا وأمريكا وكندا وبريطانيا.',
      },
    ],
  },
  {
    id: 'translation',
    badge: 'Pillar 02 · Consular Document Clarity',
    badgeAr: 'الركيزة 02 · وضوح المستندات القنصلية',
    title: 'Why Certified Arabic → English Translation Is Needed',
    titleAr: 'لماذا تُشترط الترجمة المعتمدة من العربية إلى الإنجليزية؟',
    description:
      'Consular officers review hundreds of files daily and assess financial stability, employment continuity, and family ties based solely on readable official documents. Arabic-only paperwork cannot be evaluated without accredited certification.',
    descriptionAr:
      'يراجع موظفو القنصليات مئات الملفات يومياً ويقيمون الملاءة المالية والاستقرار الوظيفي والروابط العائلية من خلال المستندات المقروءة رسمياً؛ ولا يمكن قبول الوثائق العربية فقط دون ترجمة معتمدة ومختومة.',
    points: [
      {
        en: 'Mandatory across VFS Global, TLScontact, BLS International, UKVI, IRCC & US consulates.',
        ar: 'إلزامية لدى مراكز VFS وTLScontact وBLS وسفارات بريطانيا وكندا وأمريكا.',
      },
      {
        en: 'Proves authentic ties to Saudi Arabia (family, job, housing, and ongoing income).',
        ar: 'تثبت ارتباطك القوي بالمملكة (الأسرة، الوظيفة، السكن، والدخل المستمر).',
      },
      {
        en: 'Office stamp + translator declaration verify the document was not altered or mistranslated.',
        ar: 'ختم مكتب الترجمة وإقرار المترجم يثبتان دقة وموثوقية الوثيقة دون تلاعب.',
      },
    ],
  },
];

export const REJECTION_REASONS: RejectionRiskItem[] = [
  {
    title: 'Missing or Under-Limit Travel Insurance (€30k Rule)',
    titleAr: 'نقص تغطية التأمين عن الحد الإلزامي (قاعدة 30,000 يورو)',
    trigger: 'Policy under €30,000, missing repatriation clause, or high excess/deductible.',
    triggerAr: 'وثيقة بأقل من 30,000 يورو أو خالية من الإعادة للوطن أو تتضمن نسبة تحمل مرتفعة.',
    impact:
      'VAC counters (VFS / TLS / BLS) flag the file incomplete or the embassy refuses under Schengen Visa Code Art. 15.',
    impactAr:
      'يرفض موظف الكاونتر استلام الملف أو ترفض السفارة التأشيرة استناداً لعدم استيفاء شرط التأمين الإلزامي.',
  },
  {
    title: 'Insurance Dates or Territory Do Not Match Trip',
    titleAr: 'عدم تطابق تواريخ التأمين أو النطاق الجغرافي مع الرحلة',
    trigger: 'Policy starts a day late, expires before return, or excludes a transited member state.',
    triggerAr: 'بدء التغطية بعد موعد السفر أو انتهاؤها قبل العودة أو استثناء دولة الوجهة.',
    impact:
      'Triggers immediate consular hold or refusal because days of travel remain uninsured.',
    impactAr:
      'يؤدي لتعليق المعاملة أو رفضها لوجود أيام إقامة غير مشمولة بالتغطية الصحية.',
  },
  {
    title: 'Arabic Documents Submitted Without Translation',
    titleAr: 'تقديم مستندات عربية دون ترجمة معتمدة',
    trigger: 'Uploading Arabic Family Registry, lease contracts, or Arabic bank/HR letters directly.',
    triggerAr: 'رفع سجل الأسرة أو عقد الإيجار أو خطابات العمل أو كشف الحساب باللغة العربية فقط.',
    impact:
      'Officers disregard unread Arabic evidence—causing refusal due to "insufficient proof of ties or financial means."',
    impactAr:
      'يتجاهل المقيّم القنصلي الوثائق غير المترجمة مما يؤدي للرفض بدعوى ضعف إثبات الروابط أو الملاءة.',
  },
  {
    title: 'Self-Translated or Unstamped Translations',
    titleAr: 'الترجمة الشخصية أو غير المختومة من مكتب معتمد',
    trigger: 'Using AI/Google Translate printouts or an unaccredited template lacking stamp & contact details.',
    triggerAr: 'الاعتماد على ترجمة آلية أو طباعة عادية دون ختم مكتب ترجمة معتمد وتاريخ وتوقيع.',
    impact:
      'Deemed uncertified under embassy standards, raising authenticity flags and risking visa refusal.',
    impactAr:
      'تُرفض لعدم اعتمادها رسمياً وقد تثير شكوكاً حول مصداقية الملف القنصلي.',
  },
  {
    title: 'Name Spelling Mismatch Across Translation & Policy',
    titleAr: 'اختلاف هجاء الاسم الإنجليزي بين الترجمة والتأمين والجواز',
    trigger: 'Translator spells an Arabic name differently from the passport MRZ or insurance certificate.',
    triggerAr: 'كتابة الاسم بالإنجليزية في الترجمة أو التأمين بشكل مختلف عن جواز السفر.',
    impact:
      'Creates identity ambiguity across financial, family, and medical policy records during verification.',
    impactAr:
      'يسبب تضارباً في التحقق من هوية مقدم الطلب بين الوثائق المالية والطبية.',
  },
];

export const INSURANCE_POLICY_RULES: VisaInsurancePolicyRule[] = [
  {
    id: 'schengen',
    visaLabel: 'Schengen Visas (VFS / TLScontact / BLS)',
    visaLabelAr: 'تأشيرات شنغن (VFS / TLScontact / BLS)',
    embassyCenters: 'France, Germany, Spain, Italy, Switzerland, Greece & 29 EU States',
    embassyCentersAr: 'فرنسا، ألمانيا، إسبانيا، إيطاليا، سويسرا، اليونان و29 دولة أوروبية',
    mandatoryStatus: 'Strictly Mandatory by EU Law',
    mandatoryStatusAr: 'إلزامي بموجب القانون الأوروبي',
    minimumLimit: '€30,000 (~125,000 SAR) Medical & Repatriation',
    minimumLimitAr: '30,000 يورو (حوالي 125 ألف ر.س) تغطية طبية وإعادة للوطن',
    recommendedLimit: '€50,000 Zero-Deductible + Delay (Max Visa Protection)',
    recommendedLimitAr: '50,000 يورو بدون نسبة تحمل + تأخير الرحلات (الحد الأقصى)',
    keyPolicyRules: [
      {
        en: 'Must explicitly display validity for "All Schengen States" or "Worldwide".',
        ar: 'يجب أن تنص الوثيقة صراحة على التغطية في "جميع دول شنغن" أو "العالم".',
      },
      {
        en: 'Zero or minimal deductible — high co-pay policies are frequently rejected by German/Spanish consulates.',
        ar: 'بدون نسبة تحمل (Zero Deductible)؛ ترفض ألمانيا وإسبانيا الوثائق ذات التحمل المرتفع.',
      },
      {
        en: 'Must explicitly include emergency medical care, hospital stays, and repatriation of remains.',
        ar: 'يجب أن تشمل الرعاية الطبية الطارئة والتنويم وإعادة الجثمان.',
      },
      {
        en: 'Coverage must span the entire duration of intended stay (entry date through return arrival).',
        ar: 'تغطية كامل مدة السفر من تاريخ الدخول وحتى تاريخ العودة بالكامل.',
      },
    ],
    whyStrict:
      'Following the exact €30k–€50k Schengen wording avoids instant Article 15 admissibility rejections at VFS, TLScontact, and BLS counters—especially for Germany and Spain.',
    whyStrictAr:
      'الالتزام بصيغة شنغن الدقيقة (30-50 ألف يورو) يمنع الرفض الفوري عند تسليم الملف في مراكز التأشيرات وخاصة سفارتي ألمانيا وإسبانيا.',
    matchedPlans: [
      SHARED_INSURANCE_PLANS['schengen-max'],
      SHARED_INSURANCE_PLANS['schengen-standard'],
    ],
  },
  {
    id: 'us-canada',
    visaLabel: 'US & Canada (B1/B2 DS-160 & Visitor Visa)',
    visaLabelAr: 'أمريكا وكندا (تأشيرة B1/B2 وزيارة كندا)',
    embassyCenters: 'US Embassies / Consulates & IRCC Canada (VFS)',
    embassyCentersAr: 'السفارات الأمريكية وبوابة IRCC كندا عبر VFS',
    mandatoryStatus: 'Strongly Recommended for Financial Admissibility',
    mandatoryStatusAr: 'موصى به بشدة لإثبات الملاءة وعدم التحميل على الدولة',
    minimumLimit: '$100,000 Emergency Medical',
    minimumLimitAr: '100,000 دولار تغطية طبية طارئة',
    recommendedLimit: '$250,000 Full Medical & Air Evacuation',
    recommendedLimitAr: '250,000 دولار رعاية شاملة وإخلاء جوي',
    keyPolicyRules: [
      {
        en: 'North American hospital ER visits frequently exceed $15,000–$100,000 within days.',
        ar: 'تتجاوز فواتير الطوارئ والتنويم في مستشفيات أمريكا وكندا 15–100 ألف دولار خلال أيام.',
      },
      {
        en: 'High medical limits reinforce INA 214(b) & IRCC proof that you are self-funded and temporary.',
        ar: 'الحدود الطبية المرتفعة تدعم إثبات قدرتك المالية الذاتية وعودتك المؤقتة.',
      },
      {
        en: 'Must cover inpatient hospitalization, prescription emergency meds, and medical evacuation.',
        ar: 'تغطية التنويم والأدوية الإسعافية والإخلاء الطبي عند الضرورة.',
      },
    ],
    whyStrict:
      'A low €30k European plan is inadequate for US/Canadian hospital billing and fails to reassure border/consular officers during medical or financial checks.',
    whyStrictAr:
      'وثيقة شنغن بحد 30 ألف يورو لا تكفي لتكاليف المستشفيات الأمريكية والكندية، لذا يجب اختيار خطة بحد 100 إلى 250 ألف دولار.',
    matchedPlans: [
      SHARED_INSURANCE_PLANS['north-america-max'],
      SHARED_INSURANCE_PLANS['north-america-standard'],
    ],
  },
  {
    id: 'uk',
    visaLabel: 'United Kingdom & Global Worldwide Visas',
    visaLabelAr: 'بريطانيا والتأشيرات العالمية',
    embassyCenters: 'UKVI / VFS Global & Worldwide Embassies',
    embassyCentersAr: 'مركز تأشيرات بريطانيا والسفارات العالمية',
    mandatoryStatus: 'Highly Recommended / Required by Worldwide Missions',
    mandatoryStatusAr: 'موصى به بشدة ومطلوب في معظم البعثات العالمية',
    minimumLimit: '$100,000 Medical & Repatriation',
    minimumLimitAr: '100,000 دولار تغطية طبية وإعادة للوطن',
    recommendedLimit: '$150,000 Worldwide Maximum Cover',
    recommendedLimitAr: '150,000 دولار تغطية عالمية قصوى',
    keyPolicyRules: [
      {
        en: 'UK visitor visa holders have no free NHS access for non-emergency/inpatient follow-ups (billed at 150%).',
        ar: 'لا يحق لحامل تأشيرة الزيارة العلاج المجاني الشامل في بريطانيا ويُفوتر بنسبة 150% على المستشفيات.',
      },
      {
        en: 'A worldwide $150,000 policy satisfies both UK travel protection and Schengen multi-stop trips.',
        ar: 'التغطية العالمية بقيمة 150,000 دولار تفي بمتطلبات بريطانيا وأوروبا معاً في وثيقة واحدة.',
      },
    ],
    whyStrict:
      'Unpaid NHS visitor bills can trigger automatic UK re-entry bans on future visa applications; proper policy limits protect your long-term immigration record.',
    whyStrictAr:
      'ترك أي فاتورة علاجية غير مسددة في بريطانيا قد يسبب منع دخول مستقبلي، لذا تحمي الوثيقة سجلك القنصلي وميزانيتك.',
    matchedPlans: [SHARED_INSURANCE_PLANS['global-max']],
  },
  {
    id: 'gcc',
    visaLabel: 'GCC eVisas & Regional Transit',
    visaLabelAr: 'التأشيرات الإلكترونية والترانزيت بدول الخليج',
    embassyCenters: 'UAE, Qatar (Hayya), Oman, Bahrain & KSA Stopover',
    embassyCentersAr: 'الإمارات، قطر، عُمان، البحرين وتأشيرات التوقف الإقليمية',
    mandatoryStatus: 'Mandatory on Specific eVisa / Resident Portals',
    mandatoryStatusAr: 'مطلوب لبعض بوابات الفيزا الإلكترونية والمقيمين',
    minimumLimit: '$50,000 Regional Medical & Transit',
    minimumLimitAr: '50,000 دولار رعاية طبية وترانزيت إقليمي',
    recommendedLimit: '$100,000 Multi-Entry Executive Shield',
    recommendedLimitAr: '100,000 دولار تغطية تنفيذية متعددة الدخول',
    keyPolicyRules: [
      {
        en: 'Several GCC eVisa portals verify active health insurance covering the host Gulf state.',
        ar: 'تشترط عدة بوابات تأشيرة إلكترونية خليجية وجود تأمين صحي سارٍ يغطي الدولة المضيفة.',
      },
      {
        en: 'Multi-entry executive plans protect frequent regional trips, flight misconnections, and lost documents.',
        ar: 'الباقات متعددة الدخول تغطي الرحلات المتكررة وفوات رحلات الترانزيت وفقدان الوثائق.',
      },
    ],
    whyStrict:
      'Matching your GCC stopover or eVisa insurance threshold prevents last-minute portal declines or boarding delays for KSA residents traveling regionally.',
    whyStrictAr:
      'مطابقة اشتراطات التأمين في بوابات التأشيرات الخليجية تمنع رفض الطلب الإلكتروني أو التأخير في المطار.',
    matchedPlans: [
      SHARED_INSURANCE_PLANS['gcc-max'],
      SHARED_INSURANCE_PLANS['gcc-regional'],
    ],
  },
];

export const CERTIFIED_TRANSLATION_STANDARDS: {
  title: string;
  titleAr: string;
  detail: string;
  detailAr: string;
}[] = [
  {
    title: 'Accredited Office Stamp & License Reference',
    titleAr: 'ختم مكتب ترجمة معتمد ورقم الترخيص',
    detail:
      'Every translated page must carry an official Saudi licensed translation center stamp, commercial/license reference, and contact phone/address.',
    detailAr:
      'يجب أن تحمل كل صفحة مترجمة ختم مكتب ترجمة معتمد في المملكة مع بيانات التواصل والترخيص الرسمي.',
  },
  {
    title: 'Formal Translator Certification Statement',
    titleAr: 'إقرار المترجم الرسمي بدقة الترجمة',
    detail:
      'Embassies require a signed statement confirming the English text is a complete, faithful translation of the original Arabic document, plus the date.',
    detailAr:
      'تتطلب القنصليات نصاً موقّعاً ومؤرخاً يفيد بأن النسخة الإنجليزية ترجمة كاملة وأمينة للأصل العربي.',
  },
  {
    title: 'Exact Passport Spelling Match (MRZ Rule)',
    titleAr: 'تطابق الهجاء الإنجليزي مع جواز السفر تماماً',
    detail:
      'Names of applicants, spouses, parents, and sponsors must match the English spelling inside the passport machine-readable zone—never phonetic guesswork.',
    detailAr:
      'يجب كتابة أسماء المسافرين والزوجة والأبناء والكفيل بنفس الهجاء الوارد في جواز السفر حرفياً دون اجتهاد.',
  },
  {
    title: 'Chamber / MOFA Attestation When Requested',
    titleAr: 'تصديق الغرفة التجارية أو الخارجية عند اللزوم',
    detail:
      'Commercial registrations, salary letters, and long-term/family reunion civil certificates may require Chamber of Commerce or MOFA attestation prior to translation.',
    detailAr:
      'بعض خطابات العمل والسجلات وعقود الأسرة لتأشيرات الإقامة أو الزيارة الطويلة تتطلب تصديق الغرفة التجارية أو الخارجية قبل الترجمة.',
  },
];

export const ESSENTIAL_ARABIC_TO_ENGLISH_DOCS: EssentialTranslationDoc[] = [
  {
    id: 'family-card',
    category: 'personal',
    title: 'Saudi Family Registry (Karat Al-Aila)',
    titleAr: 'سجل الأسرة السعودي (كرت العائلة)',
    arabicName: 'سجل الأسرة / كرت العائلة',
    priority: 'Essential',
    priorityAr: 'أساسي',
    whyNeeded:
      'One of the strongest documents proving family ties and legal dependents in Saudi Arabia for both individual and family visa filings.',
    whyNeededAr:
      'يُعد من أقوى مستندات إثبات الروابط الأسرية والتابعين في المملكة سواء في الطلبات الفردية أو العائلية.',
    translationTip:
      'Ensure every family member’s English spelling matches their passport identically.',
    translationTipAr:
      'تأكد من تطابق أسماء جميع أفراد الأسرة بالإنجليزية مع جوازات سفرهم.',
  },
  {
    id: 'salary-letter',
    category: 'employment',
    title: 'Employer Introduction & Salary Certificate',
    titleAr: 'خطاب تعريف بالراتب والعمل',
    arabicName: 'خطاب تعريف بالراتب وموافقة الإجازة',
    priority: 'Essential',
    priorityAr: 'أساسي',
    whyNeeded:
      'If your HR department issues your employment & approved leave letter in Arabic only, embassies require an accredited English translation alongside the stamped original.',
    whyNeededAr:
      'إذا صدر تعريف العمل والراتب والموافقة على الإجازة باللغة العربية فقط، يجب ترجمته للإنجليزية بختم معتمد وإرفاقه مع الأصل المصدق.',
    translationTip:
      'Must preserve Chamber of Commerce attestation stamp, job title, monthly salary (SAR), hire date, and travel leave dates.',
    translationTipAr:
      'يجب تضمين تصديق الغرفة التجارية، المسمى الوظيفي، الراتب، تاريخ التعيين، وتواريخ الإجازة المعتمدة.',
  },
  {
    id: 'bank-statement',
    category: 'financial',
    title: 'Arabic Bank Statements & Financial Certificates',
    titleAr: 'كشوف الحسابات البنكية الصادرة بالعربية',
    arabicName: 'كشف حساب بنكي لآخر 3–6 أشهر',
    priority: 'Essential',
    priorityAr: 'أساسي',
    whyNeeded:
      'While many Saudi banks now print bilingual statements, older statements, cooperative account summaries, or Arabic transaction descriptions must be translated.',
    whyNeededAr:
      'عند صدور كشف الحساب أو الإشعارات البنكية باللغة العربية فقط، لا يقبلها موظفو التأشيرات بدون ترجمة إنجليزية معتمدة.',
    translationTip:
      'Keep account holder name, IBAN, currency (SAR), opening/closing balances, and official bank QR/stamp aligned.',
    translationTipAr:
      'احرص على وضوح الاسم، الآيبان، العملة، الرصيد الختامي، وختم البنك أو رمز QR.',
  },
  {
    id: 'marriage-birth',
    category: 'personal',
    title: 'Marriage Contract & Birth Certificates',
    titleAr: 'عقد الزواج وشهادات الميلاد',
    arabicName: 'عقد النكاح / شهادة الميلاد',
    priority: 'Essential',
    priorityAr: 'أساسي',
    whyNeeded:
      'Required whenever traveling with a spouse, registering a dependent financial sponsor, or submitting minor child applications (with parental consent).',
    whyNeededAr:
      'إلزامية عند السفر مع الزوج أو الزوجة أو الأطفال، أو عند إثبات صلة القرابة للكفالة المالية.',
    translationTip:
      'Include full names of both parents, civil ID/Iqama numbers, and certificate registration numbers.',
    translationTipAr:
      'أدرج الأسماء الكاملة للوالدين وأرقام الهوية الوطنية أو الإقامة ورقم القيد.',
  },
  {
    id: 'national-address-lease',
    category: 'residency',
    title: 'National Address, Ejar Lease or Property Deed',
    titleAr: 'العنوان الوطني، عقد إيجار، أو صك الملكية العقاري',
    arabicName: 'العنوان الوطني / عقد إيجار موحد / صك عقاري',
    priority: 'Essential',
    priorityAr: 'أساسي',
    whyNeeded:
      'Demonstrates permanent residential stability and real-estate ties inside Saudi Arabia, strengthening return intent for Schengen, UK, and US visas.',
    whyNeededAr:
      'يثبت الاستقرار السكني وملكية الأصول داخل المملكة مما يعزز قناعة القنصلية بعودتك بعد السفر.',
    translationTip:
      'Translate Spl/National Address city, district, building number, and Ejar contract validity dates clearly.',
    translationTipAr:
      'ترجم بيانات المدينة والحي ورقم المبنى وتواريخ سريان عقد إيجار أو رقم الصك بوضوح.',
  },
  {
    id: 'iqama-exit',
    category: 'residency',
    title: 'Iqama, Exit/Re-Entry Visa & Absher/Muqeem',
    titleAr: 'الإقامة وتأشيرة الخروج والعودة وبيانات أبشر/مقيم',
    arabicName: 'صورة الإقامة وتأشيرة خروج وعودة / تقرير مقيم',
    priority: 'Essential',
    priorityAr: 'أساسي',
    whyNeeded:
      'Non-Saudi residents must submit readable English proof of valid KSA residency and Exit/Re-Entry permission extending beyond return travel.',
    whyNeededAr:
      'يجب على المقيمين تقديم إثبات إنجليزي مقروء لسريان الإقامة وتأشيرة الخروج والعودة لما بعد تاريخ العودة.',
    translationTip:
      'Always translate Hijri validity dates alongside Gregorian equivalents clearly.',
    translationTipAr:
      'احرص على توضيح التواريخ الهجرية وما يقابلها بالميلادي في الترجمة المعتمدة.',
  },
  {
    id: 'commercial-reg',
    category: 'employment',
    title: 'Commercial Registration (CR) & Business License',
    titleAr: 'السجل التجاري وتراخيص الأعمال التجارية',
    arabicName: 'السجل التجاري وشهادة الغرفة / الزكاة',
    priority: 'Case-Dependent',
    priorityAr: 'حسب الحالة',
    whyNeeded:
      'Mandatory for company owners, partners, doctors, and self-employed applicants instead of an employee salary certificate.',
    whyNeededAr:
      'أساسية لأصحاب الشركات والمؤسسات والشركاء والمهن الحرة بدلاً من خطاب تعريف الراتب.',
    translationTip:
      'Translate CR ownership share percentage, activity scope, issue/expiry dates, and company bank letter.',
    translationTipAr:
      'ترجم نسبة الملكية والنشاط التجاري وتاريخ السريان وأرفق خطاب البنك للشركة.',
  },
  {
    id: 'student-gosi-sponsor',
    category: 'employment',
    title: 'Student Enrollment, GOSI & Financial Sponsor Letters',
    titleAr: 'تعريف الطالب، شهادة التأمينات (GOSI)، وخطاب الكفالة المالية',
    arabicName: 'تعريف طالب / مشهد تأمينات / إقرار كفالة',
    priority: 'Case-Dependent',
    priorityAr: 'حسب الحالة',
    whyNeeded:
      'Proves ongoing academic enrollment for university/school travelers, employment tenure via GOSI, or formal sponsorship for family members.',
    whyNeededAr:
      'يثبت استمرارية الدراسة للطلاب، أو مدة الخدمة عبر التأمينات الاجتماعية، أو التكفل المالي للأفراد المعالين.',
    translationTip:
      'GOSI wage certificates printed via Qiwa/GOSI in English can pair with translated Arabic sponsor declarations.',
    translationTipAr:
      'تُرفق شهادة التأمينات مع ترجمة معتمدة لإقرارات الكفالة أو خطابات المدارس والجامعات العربية.',
  },
];
