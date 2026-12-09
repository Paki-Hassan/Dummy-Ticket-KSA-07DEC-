import type { Locale } from './i18n';

export type VisaBadgeType = 'vfs' | 'us-canada' | 'gcc' | 'tls' | 'bls' | 'bundle';

export type VisaSlug =
  | 'vfs-global'
  | 'us-canada'
  | 'gcc-visa'
  | 'tlscontact'
  | 'bls-international'
  | 'certified-docs-translation';

export interface VisaRequirementItem {
  title: string;
  titleAr: string;
  detail: string;
  detailAr: string;
  mandatory: boolean;
}

export interface VisaInsuranceTier {
  id: string;
  name: string;
  nameAr: string;
  coverageAmount: string;
  coverageAmountAr: string;
  badge?: string;
  badgeAr?: string;
  isVisaMax?: boolean;
  pricePerPassengerSar: number;
  summary: string;
  summaryAr: string;
}

export interface VisaPageConfig {
  slug: VisaSlug;
  badgeType: VisaBadgeType;
  title: string;
  titleAr: string;
  subtitle: string;
  subtitleAr: string;
  href: `/visa/${VisaSlug}`;
  defaultOrigin: string;
  defaultDestination: string;
  defaultHotelCity: string;
  defaultTripType: 'one-way' | 'round-trip';
  recommendedValidityDays: 2 | 7 | 14;
  officialPortalLabel: string;
  officialPortalLabelAr: string;
  processingSummary: string;
  processingSummaryAr: string;
  heroDescription: string;
  heroDescriptionAr: string;
  officialGuidanceTitle: string;
  officialGuidanceTitleAr: string;
  officialGuidanceBody: string;
  officialGuidanceBodyAr: string;
  officialGuidanceQuote: string;
  officialGuidanceQuoteAr: string;
  requirements: VisaRequirementItem[];
  insuranceRequirementNote: string;
  insuranceRequirementNoteAr: string;
  insuranceMaxBadge: string;
  insuranceMaxBadgeAr: string;
  insuranceOptions: VisaInsuranceTier[];
}

export const SHARED_INSURANCE_PLANS: Record<string, VisaInsuranceTier> = {
  'schengen-standard': {
    id: 'schengen-standard',
    name: 'Schengen Essential Coverage',
    nameAr: 'تغطية شنغن الأساسية',
    coverageAmount: '€30,000 Medical & Repatriation',
    coverageAmountAr: '30,000 يورو تغطية طبية وإعادة للجثمان',
    badge: 'Embassy Minimum',
    badgeAr: 'الحد الأدنى للسفارة',
    pricePerPassengerSar: 45,
    summary:
      'Satisfies mandatory €30,000 emergency medical & hospital repatriation threshold across all 29 Schengen member countries.',
    summaryAr:
      'يغطي الحد الإلزامي البالغ 30,000 يورو للطوارئ الطبية والإخلاء في جميع دول منطقة شنغن الـ 29.',
  },
  'schengen-max': {
    id: 'schengen-max',
    name: 'Schengen Maximum Protection',
    nameAr: 'تغطية شنغن القصوى الشاملة',
    coverageAmount: '€50,000 Zero-Deductible + Delay',
    coverageAmountAr: '50,000 يورو بدون تحمّل + تأخير الرحلات',
    badge: 'Max Needed for Visa',
    badgeAr: 'الحد الأقصى الموصى به للتأشيرة',
    isVisaMax: true,
    pricePerPassengerSar: 75,
    summary:
      'Maximum recommended Schengen policy covering €50,000 emergency medical, zero deductible, flight delay, and baggage loss.',
    summaryAr:
      'أعلى تغطية موصى بها لتأشيرة شنغن بقيمة 50,000 يورو بدون نسبة تحمل مع تعويض تأخير الرحلات والأمتعة.',
  },
  'north-america-standard': {
    id: 'north-america-standard',
    name: 'US & Canada Visitor Medical',
    nameAr: 'تأمين زوار أمريكا وكندا الطبي',
    coverageAmount: '$100,000 Emergency Medical',
    coverageAmountAr: '100,000 دولار تغطية طوارئ طبية',
    badge: 'Standard Visitor',
    badgeAr: 'تغطية الزيارة القياسية',
    pricePerPassengerSar: 85,
    summary:
      'Tailored for high US and Canadian hospital rates, covering emergency clinic care, ambulance, and trip interruption.',
    summaryAr:
      'مصمم لتكاليف الرعاية الصحية في أمريكا وكندا ويشمل الطوارئ الطبية والإسعاف وتعطل الرحلة.',
  },
  'north-america-max': {
    id: 'north-america-max',
    name: 'US & Canada Maximum Coverage',
    nameAr: 'التغطية القصوى لأمريكا وكندا',
    coverageAmount: '$250,000 Full Medical & Evacuation',
    coverageAmountAr: '250,000 دولار تغطية شاملة وإخلاء طبي',
    badge: 'Max Needed for Visa',
    badgeAr: 'الحد الأقصى الموصى به',
    isVisaMax: true,
    pricePerPassengerSar: 135,
    summary:
      'Maximum protection recommended for B1/B2 and Canada Visitor visas with $250,000 inpatient hospital and air evacuation cover.',
    summaryAr:
      'أعلى مستوى حماية موصى به لتأشيرات B1/B2 وكندا بتغطية تصل إلى 250,000 دولار للمستشفيات والإخلاء الجوي.',
  },
  'gcc-regional': {
    id: 'gcc-regional',
    name: 'GCC Regional Travel Shield',
    nameAr: 'درع السفر لدول مجلس التعاون',
    coverageAmount: '$50,000 Medical & Transit Care',
    coverageAmountAr: '50,000 دولار رعاية طبية وترانزيت',
    badge: 'eVisa & Transit Match',
    badgeAr: 'مناسب للفيزا الإلكترونية والترانزيت',
    pricePerPassengerSar: 35,
    summary:
      'Matches UAE, Qatar, Oman, and Bahrain eVisa & stopover medical requirements including outpatient emergencies and lost passport assistance.',
    summaryAr:
      'متوافق مع متطلبات التأشيرة الإلكترونية والترانزيت في الإمارات وقطر وعُمان والبحرين ويشمل الطوارئ وفقدان الجواز.',
  },
  'gcc-max': {
    id: 'gcc-max',
    name: 'GCC Maximum Executive Shield',
    nameAr: 'الحماية القصوى التنفيذية للخليج',
    coverageAmount: '$100,000 Multi-Entry + Flight Protection',
    coverageAmountAr: '100,000 دولار متعدد الدخول + حماية الرحلة',
    badge: 'Max Needed for Visa',
    badgeAr: 'الحد الأقصى الموصى به',
    isVisaMax: true,
    pricePerPassengerSar: 60,
    summary:
      'Highest GCC visitor coverage with $100,000 medical limit, urgent dental care, missed connection cover, and baggage delay benefits.',
    summaryAr:
      'أعلى تغطية لزوار دول الخليج بحد طبي 100,000 دولار مع تغطية فوات الرحلات المتصلة وتأخر الأمتعة.',
  },
  'global-max': {
    id: 'global-max',
    name: 'Worldwide Embassy Maximum Cover',
    nameAr: 'التغطية العالمية القصوى للسفارات',
    coverageAmount: '$150,000 Global Medical (€50k+ Compliant)',
    coverageAmountAr: '150,000 دولار تغطية عالمية (+50 ألف يورو)',
    badge: 'Max Worldwide Visa Cover',
    badgeAr: 'أعلى تغطية عالمية للسفارات',
    isVisaMax: true,
    pricePerPassengerSar: 95,
    summary:
      'Exceeds all Schengen (€30,000+), UK, GCC, and international embassy medical thresholds in one instant policy certificate.',
    summaryAr:
      'يتجاوز جميع اشتراطات سفارات شنغن وبريطانيا والخليج في شهادة تأمين واحدة تصدر مباشرة مع تواريخ سفرك.',
  },
};

export const VISA_PAGES: ReadonlyArray<VisaPageConfig> = [
  {
    slug: 'vfs-global',
    badgeType: 'vfs',
    title: 'VFS Global',
    titleAr: 'في إف إس جلوبال',
    subtitle: 'Schengen & Global',
    subtitleAr: 'شنغن وعالمي',
    href: '/visa/vfs-global',
    defaultOrigin: 'RUH',
    defaultDestination: 'CDG',
    defaultHotelCity: 'Paris',
    defaultTripType: 'round-trip',
    recommendedValidityDays: 14,
    officialPortalLabel: 'Adapted from VFS Global Schengen Checklists (Riyadh · Jeddah · Khobar)',
    officialPortalLabelAr: 'مستخلص ومحدّث وفق قوائم VFS Global المعتمدة (الرياض · جدة · الخبر)',
    processingSummary: 'Schengen & Partner Embassies · Biometric & Document Submission',
    processingSummaryAr: 'تأشيرات شنغن والسفارات الشريكة · التقديم والبيانات الحيوية',
    heroDescription:
      'Prepare a submission-ready VFS Global travel file from Saudi Arabia with a live GDS flight reservation, verifiable hotel booking matching your stay nights, and mandatory €30,000+ Schengen medical travel insurance.',
    heroDescriptionAr:
      'جهّز ملف تأشيرة VFS Global متكاملاً من السعودية مع حجز طيران GDS مباشر، وحجز فندق مطابق لليالي الإقامة، وتأمين سفر شنغن إلزامي بتغطية تبدأ من 30,000 يورو.',
    officialGuidanceTitle: 'VFS Global & Schengen Mission Filing Guidance',
    officialGuidanceTitleAr: 'إرشادات التقديم في مراكز VFS Global وبعثات شنغن',
    officialGuidanceBody:
      'Across Schengen application centers operated by VFS Global in Riyadh, Jeddah, and Al Khobar, visa officers verify that your round-trip flight itinerary, hotel accommodation dates, and travel medical policy match day-for-day. Consulates advise applicants to submit verifiable flight and hotel bookings rather than buying non-refundable full fares before a visa decision.',
    officialGuidanceBodyAr:
      'في مراكز VFS Global بالرياض وجدة والخبر، يتحقق موظفو القنصلية من تطابق تواريخ حجز الطيران ذهاباً وعودة مع تواريخ حجز الفندق ووثيقة التأمين الطبي يوماً بيوم. وتوصي البعثات القنصلية بتقديم حجوزات قابلة للتحقق وعدم شراء تذاكر غير مستردة قبل صدور التأشيرة.',
    officialGuidanceQuote:
      'Submit confirmed round-trip flight reservation and proof of accommodation for the entire Schengen stay. Full non-refundable ticket purchase is not required prior to visa approval.',
    officialGuidanceQuoteAr:
      'يُطلب تقديم حجز طيران مبدئي ذهاب وعودة وإثبات سكن لكامل مدة الإقامة في منطقة شنغن، ولا يُشترط شراء تذكرة نهائية غير مستردة قبل صدور القرار.',
    requirements: [
      {
        title: 'Verifiable Round-Trip Flight Reservation',
        titleAr: 'حجز طيران ذهاب وعودة قابل للتحقق',
        detail:
          'Active 6-character GDS PNR showing passport name, outbound leg from KSA, and return flight within the Schengen stay window.',
        detailAr:
          'رمز حجز GDS حقيقي مكون من 6 أحرف باسم الجواز يوضح رحلة الذهاب من المملكة والعودة خلال فترة التأشيرة.',
        mandatory: true,
      },
      {
        title: 'Hotel Booking Matching Every Night',
        titleAr: 'حجز فندقي يغطي جميع ليالي الإقامة',
        detail:
          'Confirmed hotel reservation dates aligned seamlessly from landing day to departure day with guest name(s) listed.',
        detailAr:
          'تأكيد حجز فندق متطابق من يوم الوصول حتى يوم المغادرة مع إدراج اسم المسافر.',
        mandatory: true,
      },
      {
        title: 'Schengen Travel Medical Insurance (€30,000+)',
        titleAr: 'تأمين سفر شنغن طبي (30,000 يورو فأكثر)',
        detail:
          'Zero-deductible certificate covering emergency illness, hospitalization, and medical repatriation across all Schengen states.',
        detailAr:
          'وثيقة تغطي الطوارئ الطبية والإخلاء الطبي بحد أدنى 30,000 يورو في جميع دول شنغن.',
        mandatory: true,
      },
      {
        title: 'Passport (Valid 6+ Months)',
        titleAr: 'جواز سفر ساري لأكثر من 6 أشهر',
        detail:
          'Original passport issued within the past 10 years containing at least two blank visa pages, plus copies of previous visas.',
        detailAr:
          'جواز سفر أصلي صادر خلال آخر 10 سنوات مع صفحتين فارغتين وصور التأشيرات السابقة.',
        mandatory: true,
      },
      {
        title: 'Saudi Residency / Iqama & Employment NOC',
        titleAr: 'الهوية / الإقامة وخطاب تعريف العمل',
        detail:
          'Absher National Address, Iqama copy + valid Exit/Re-Entry visa (for expatriates), and Chamber-attested salary letter.',
        detailAr:
          'العنوان الوطني، وصورة الإقامة وتأشيرة خروج وعودة (للمقيمين)، وخطاب تعريف بالراتب مصدق من الغرفة التجارية.',
        mandatory: true,
      },
      {
        title: '3–6 Month Bank Statement & Biometric Photo',
        titleAr: 'كشف حساب بنكي 3-6 أشهر وصورة شخصية',
        detail:
          'Stamped Saudi bank statement showing sufficient balance and recent salary credits, plus 35×45mm white-background photo.',
        detailAr:
          'كشف حساب بنكي مختوم لآخر 3-6 أشهر مع صورة بيومترية حديثة 35×45 ملم بخلفية بيضاء.',
        mandatory: true,
      },
    ],
    insuranceRequirementNote:
      'Schengen VFS submissions strictly require at least €30,000 medical coverage. Select the €50,000 Maximum Protection tier for broader zero-deductible embassy acceptance.',
    insuranceRequirementNoteAr:
      'تتطلب ملفات VFS شنغن تغطية طبية لا تقل عن 30,000 يورو. يمكنك اختيار باقة 50,000 يورو القصوى لقبول قنصلي شامل بدون نسبة تحمل.',
    insuranceMaxBadge: 'Max Needed for Schengen: €50,000 Medical',
    insuranceMaxBadgeAr: 'الحد الأقصى لشنغن: 50,000 يورو طبي',
    insuranceOptions: [
      SHARED_INSURANCE_PLANS['schengen-max'],
      SHARED_INSURANCE_PLANS['schengen-standard'],
      SHARED_INSURANCE_PLANS['global-max'],
    ],
  },
  {
    slug: 'us-canada',
    badgeType: 'us-canada',
    title: 'US & Canada',
    titleAr: 'أمريكا وكندا',
    subtitle: 'B1/B2 (DS160) & Visitor Visa',
    subtitleAr: 'B1/B2 (DS160) وتأشيرة الزيارة',
    href: '/visa/us-canada',
    defaultOrigin: 'RUH',
    defaultDestination: 'JFK',
    defaultHotelCity: 'New York',
    defaultTripType: 'round-trip',
    recommendedValidityDays: 14,
    officialPortalLabel: 'Adapted from US TravelDocs (DS-160) & IRCC Canada Visitor Guidance',
    officialPortalLabelAr: 'مستخلص من إرشادات السفارة الأمريكية (DS-160) والهجرة الكندية IRCC',
    processingSummary: 'B1/B2 Non-Immigrant Interview & Canada TRV Online Submission',
    processingSummaryAr: 'مقابلة B1/B2 الأمريكية وطلب تأشيرة الزيارة الكندية TRV',
    heroDescription:
      'Support your US DS-160 B1/B2 embassy interview or Canada Visitor Visa (IRCC) portal upload with clear travel itinerary dates, verifiable hotel plans in US/Canadian cities, and high-limit North America medical protection.',
    heroDescriptionAr:
      'ادعم مقابلة تأشيرة أمريكا B1/B2 (DS-160) أو بوابة تأشيرة الزيارة الكندية IRCC بخط سير رحلة واضح وحجز فندقي متطابق في المدن المستهدفة وتأمين طبي عالي التغطية لأمريكا الشمالية.',
    officialGuidanceTitle: 'US Mission KSA & IRCC Canada Official Planning Note',
    officialGuidanceTitleAr: 'توجيهات البعثة الأمريكية وهيئة الهجرة الكندية للمتقدمين',
    officialGuidanceBody:
      'Both U.S. Embassies/Consulates (Riyadh, Jeddah, Dhahran) and Immigration, Refugees and Citizenship Canada (IRCC) caution applicants against paying for non-refundable airline tickets or prepaid hotel stays prior to passport stamping. Presenting a verifiable tentative itinerary and hotel reservation accurately establishes your intended travel dates during interviews and DS-160 / IMM5257 review.',
    officialGuidanceBodyAr:
      'تنصح كل من السفارة الأمريكية في المملكة وهيئة الهجرة الكندية المتقدمين بعدم شراء تذاكر طيران مدفوعة بالكامل أو فنادق غير مستردة قبل صدور التأشيرة. ويساعد تقديم خط سير مبدئي قابل للتحقق على توثيق خطة السفر ومطابقة تواريخ نموذج DS-160 أو IMM5257 بدقة.',
    officialGuidanceQuote:
      'Do not make final travel plans or buy non-refundable plane tickets until you have received your passport back with your valid US B1/B2 or Canada Visitor visa.',
    officialGuidanceQuoteAr:
      'لا تقم بشراء تذاكر طيران غير قابلة للاسترداد أو ترتيبات نهائية قبل استلام جواز سفرك مختوماً بتأشيرة أمريكا أو كندا.',
    requirements: [
      {
        title: 'Tentative Round-Trip Flight Plan',
        titleAr: 'خطة رحلة طيران ذهاب وعودة مبدئية',
        detail:
          'Verifiable airline reservation dates matching your DS-160 intended arrival/stay fields or Canada IMM5257 Travel Details.',
        detailAr:
          'تواريخ حجز طيران قابلة للتحقق تتطابق مع حقول السفر في نموذج DS-160 أو استمارة كندا IMM5257.',
        mandatory: true,
      },
      {
        title: 'Intended Hotel / Stay Address Voucher',
        titleAr: 'حجز فندق أو عنوان الإقامة المبدئي',
        detail:
          'US/Canadian hotel booking showing street address, check-in/check-out dates, and reservation confirmation for DS-160 contact fields.',
        detailAr:
          'تفاصيل حجز فندقي بالولايات المتحدة أو كندا مع العنوان الكامل وتواريخ الدخول والمغادرة لإدراجها في الطلب.',
        mandatory: true,
      },
      {
        title: 'North America Medical Travel Insurance ($100k–$250k)',
        titleAr: 'تأمين سفر طبي لأمريكا الشمالية (100 – 250 ألف دولار)',
        detail:
          'Essential protection against high US & Canadian emergency hospitalization bills; included automatically when ticked.',
        detailAr:
          'تغطية ضرورية ضد التكاليف الطبية المرتفعة في مستشفيات أمريكا وكندا؛ تضاف تلقائياً عند تحديد الخيار.',
        mandatory: false,
      },
      {
        title: 'DS-160 Barcode Confirmation / IRCC Portal Forms',
        titleAr: 'صفحة تأكيد DS-160 أو نماذج بوابة IRCC',
        detail:
          'Printed DS-160 confirmation + appointment letter for US interviews, or signed IMM5257 & Family Information (IMM5645) for Canada.',
        detailAr:
          'صفحة تأكيد DS-160 وخطاب الموعد لأمريكا، أو نماذج IMM5257 ومعلومات العائلة لكندا.',
        mandatory: true,
      },
      {
        title: 'Proof of Saudi Employment, Business & Family Ties',
        titleAr: 'إثبات الارتباط الوظيفي والمالي في المملكة',
        detail:
          'Employer letter / Commercial Registration, recent bank statements, and property or family records demonstrating return intent.',
        detailAr:
          'خطاب تعريف من جهة العمل أو السجل التجاري وكشف حساب بنكي يثبت الروابط والعودة للمملكة.',
        mandatory: true,
      },
      {
        title: 'Passport & Biometrics Receipt',
        titleAr: 'جواز السفر وإيصال البصمة الحيوية',
        detail:
          'Valid passport covering at least 6 months beyond your planned departure, plus VAC / VFS biometrics appointment receipt for Canada.',
        detailAr:
          'جواز سفر ساري لمدة 6 أشهر على الأقل بعد العودة مع إيصال حجز موعد البصمة.',
        mandatory: true,
      },
    ],
    insuranceRequirementNote:
      'While US B1/B2 and Canada TRV do not mandate insurance at interview, consular guidance strongly advises high emergency cover ($100,000–$250,000) due to steep healthcare costs.',
    insuranceRequirementNoteAr:
      'توصي الجهات الطبية والقنصلية بشدة بتأمين صحي عالي الحد (100,000 إلى 250,000 دولار) نظراً لارتفاع تكاليف العلاج في أمريكا وكندا.',
    insuranceMaxBadge: 'Max Needed for US & Canada: $250,000 Medical',
    insuranceMaxBadgeAr: 'الحد الأقصى لأمريكا وكندا: 250,000 دولار',
    insuranceOptions: [
      SHARED_INSURANCE_PLANS['north-america-max'],
      SHARED_INSURANCE_PLANS['north-america-standard'],
      SHARED_INSURANCE_PLANS['global-max'],
    ],
  },
  {
    slug: 'gcc-visa',
    badgeType: 'gcc',
    title: 'GCC Visa',
    titleAr: 'تأشيرة الخليج',
    subtitle: 'eVisas / Transit',
    subtitleAr: 'تأشيرات إلكترونية / ترانزيت',
    href: '/visa/gcc-visa',
    defaultOrigin: 'JED',
    defaultDestination: 'DXB',
    defaultHotelCity: 'Dubai',
    defaultTripType: 'round-trip',
    recommendedValidityDays: 7,
    officialPortalLabel: 'Adapted from GCC Member eVisa & Airline Transit Entry Portals',
    officialPortalLabelAr: 'مستخلص من بوابات التأشيرة الإلكترونية والترانزيت بدول مجلس التعاون',
    processingSummary: 'GCC Resident eVisas, Hayya, UAE ICP/GDRFA, Oman ROP & Stopover Transit',
    processingSummaryAr: 'تأشيرات مقيمي الخليج الإلكترونية والعبور (الترانزيت) لدول التعاون',
    heroDescription:
      'Complete your GCC eVisa or 48h–96h airline transit file across UAE, Qatar, Oman, Bahrain, Kuwait, and Saudi stopovers with verified onward flights, matching hotel stay vouchers, and GCC medical protection.',
    heroDescriptionAr:
      'أكمل ملف التأشيرة الإلكترونية الخليجية أو تأشيرة الترانزيت (48–96 ساعة) للإمارات وقطر وعُمان والبحرين والكويت مع تذكرة عودة/مواصلة موثقة وحجز فندقي وتغطية طبية متوافقة.',
    officialGuidanceTitle: 'GCC Resident eVisa & Stopover Transit Requirements',
    officialGuidanceTitleAr: 'متطلبات التأشيرة الإلكترونية والترانزيت في دول مجلس التعاون',
    officialGuidanceBody:
      'Official GCC immigration portals (including UAE ICP, Qatar Hayya, Oman ROP, and Bahrain eVisa) require GCC residents and transit visitors to attach confirmed onward/return travel details and an active hotel booking matching your arrival and checkout dates. Keep your Saudi Iqama valid for at least 3 months and passport valid for 6 months prior to application.',
    officialGuidanceBodyAr:
      'تشترط بوابات الجوازات الخليجية الرسمية تقديم إثبات رحلة الذهاب والعودة أو مواصلة السفر بالإضافة إلى حجز فندقي مؤكد يطابق تاريخ الدخول والمغادرة، مع صلاحية الإقامة السعودية لـ 3 أشهر على الأقل والجواز لـ 6 أشهر.',
    officialGuidanceQuote:
      'Applicants for GCC Resident eVisas and 48h/96h transit permits must present valid passport, valid GCC residency, confirmed onward flight reservation, and hotel booking proof.',
    officialGuidanceQuoteAr:
      'يتعين على المتقدمين لتأشيرات المقيمين والترانزيت في دول التعاون إرفاق جواز سفر وإقامة سارية وحجز طيران مؤكد وإثبات حجز فندقي.',
    requirements: [
      {
        title: 'Confirmed Onward / Round-Trip Flight Reservation',
        titleAr: 'حجز طيران ذهاب وعودة أو مواصلة السفر',
        detail:
          'Mandatory for 48h/96h GCC transit visas and UAE/Qatar/Oman/Bahrain resident eVisa portal uploads.',
        detailAr:
          'إلزامي لتأشيرات الترانزيت (48/96 ساعة) وطلبات التأشيرات الإلكترونية في الإمارات وقطر وعُمان والبحرين.',
        mandatory: true,
      },
      {
        title: 'Verified Hotel Stay Voucher',
        titleAr: 'قسيمة حجز فندقي مؤكد',
        detail:
          'Full hotel dates with city, property address, and guest name matching your GCC port of entry and departure.',
        detailAr:
          'تواريخ فندقية كاملة باسم النزيل وعنوان الفندق متطابقة مع تاريخ الوصول والمغادرة.',
        mandatory: true,
      },
      {
        title: 'GCC Travel Medical Coverage ($50k–$100k)',
        titleAr: 'تأمين سفر طبي لدول الخليج (50 – 100 ألف دولار)',
        detail:
          'Covers mandatory visitor emergency healthcare for Qatar Hayya and regional GCC multi-entry trips.',
        detailAr:
          'يغطي اشتراطات التأمين الطبي الإلزامية للزوار في قطر ودول الخليج خلال مدة الإقامة.',
        mandatory: false,
      },
      {
        title: 'Saudi Iqama / GCC Residency (Valid 3+ Months)',
        titleAr: 'إقامة سعودية / خليجية سارية (3 أشهر فأكثر)',
        detail:
          'Clear digital scan of valid Iqama card and Absher print showing eligible profession and active status.',
        detailAr:
          'نسخة رقمية واضحة من الإقامة السارية مع برنت أبشر يوضح المهنة المعتمدة وصلاحية الإقامة.',
        mandatory: true,
      },
      {
        title: 'Passport (6+ Months) & Digital Photo',
        titleAr: 'جواز سفر ساري 6 أشهر وصورة شخصية رقمية',
        detail:
          'High-resolution bio-page scan and clean white-background photo ready for eVisa portal submission.',
        detailAr:
          'صورة واضحة لصفحة بيانات الجواز وصورة شخصية بخلفية بيضاء جاهزة للرفع الإلكتروني.',
        mandatory: true,
      },
      {
        title: 'Absher Exit & Re-Entry Visa',
        titleAr: 'تأشيرة خروج وعودة سارية من أبشر',
        detail:
          'Required by airline check-in and immigration counters upon exiting and re-entering Saudi Arabia.',
        detailAr:
          'مطلوبة عند كاونتر شركة الطيران والجوازات عند مغادرة المملكة والعودة إليها.',
        mandatory: true,
      },
    ],
    insuranceRequirementNote:
      'Qatar and several GCC eVisa categories check visitor health coverage matching arrival/departure dates. Select up to $100,000 Maximum Protection.',
    insuranceRequirementNoteAr:
      'تتحقق بعض بوابات التأشيرات الخليجية مثل قطر من توفر تأمين صحي طوال مدة الإقامة. يمكنك اختيار تغطية تصل إلى 100,000 دولار.',
    insuranceMaxBadge: 'Max Needed for GCC Visa: $100,000 Medical',
    insuranceMaxBadgeAr: 'الحد الأقصى للخليج: 100,000 دولار طبي',
    insuranceOptions: [
      SHARED_INSURANCE_PLANS['gcc-max'],
      SHARED_INSURANCE_PLANS['gcc-regional'],
      SHARED_INSURANCE_PLANS['global-max'],
    ],
  },
  {
    slug: 'tlscontact',
    badgeType: 'tls',
    title: 'TLScontact',
    titleAr: 'تي إل إس كونتاكت',
    subtitle: 'Germany',
    subtitleAr: 'ألمانيا',
    href: '/visa/tlscontact',
    defaultOrigin: 'RUH',
    defaultDestination: 'FRA',
    defaultHotelCity: 'Frankfurt',
    defaultTripType: 'round-trip',
    recommendedValidityDays: 14,
    officialPortalLabel: 'Adapted from TLScontact Germany & German Embassy Riyadh Guidelines',
    officialPortalLabelAr: 'مستخلص من إرشادات TLScontact ألمانيا والسفارة الألمانية بالرياض',
    processingSummary: 'Germany Schengen Appointments · VIDEX & Biometric Verification',
    processingSummaryAr: 'مواعيد تأشيرة ألمانيا عبر TLScontact · استمارة VIDEX والبصمة',
    heroDescription:
      'Prepare your TLScontact Germany Schengen package with a live GDS airline reservation, full German/Schengen hotel confirmation covering every night, and €30,000–€50,000 travel health insurance compliant with German Mission rules.',
    heroDescriptionAr:
      'جهّز ملف تأشيرة ألمانيا لدى TLScontact بحجز طيران GDS مباشر، وحجز فندق ألماني/شنغن يغطي جميع الليالي، وتأمين صحي بتغطية 30,000–50,000 يورو مطابق لاشتراطات السفارة الألمانية.',
    officialGuidanceTitle: 'German Embassy KSA & TLScontact Document Standard',
    officialGuidanceTitleAr: 'معايير السفارة الألمانية ومركز TLScontact في المملكة',
    officialGuidanceBody:
      'TLScontact Germany centers in Saudi Arabia review your VIDEX form alongside verifiable proof of flight routing and paid/confirmed hotel reservations covering 100% of your stay in Germany and neighboring Schengen countries. Travel medical insurance must explicitly state validity across the entire Schengen area with minimum €30,000 coverage and zero deductible.',
    officialGuidanceBodyAr:
      'يتحقق مركز TLScontact ألمانيا من مطابقة استمارة VIDEX مع خط سير رحلة طيران موثق وحجوزات فنادق تغطي كامل الليالي في ألمانيا ودول شنغن، كما يُشترط أن تنص وثيقة التأمين الطبي صراحةً على سريانها في كافة دول شنغن بتغطية لا تقل عن 30,000 يورو.',
    officialGuidanceQuote:
      'Please provide a flight reservation (round-trip) and hotel bookings for every night of stay. Do not purchase non-refundable airline tickets before the visa is granted.',
    officialGuidanceQuoteAr:
      'يرجى تقديم حجز طيران مبدئي ذهاب وعودة وحجوزات فندقية لكل ليلة إقامة، وتجنب شراء تذاكر غير مستردة قبل صدور التأشيرة.',
    requirements: [
      {
        title: 'Round-Trip GDS Flight Itinerary',
        titleAr: 'خط سير طيران ذهاب وعودة (GDS PNR)',
        detail:
          'Active PNR entering and exiting Frankfurt, Munich, Berlin, or Schengen first port of entry matching VIDEX dates.',
        detailAr:
          'حجز طيران نشط عبر فرانكفورت أو ميونخ أو برلين متطابق مع تواريخ الدخول والمغادرة في VIDEX.',
        mandatory: true,
      },
      {
        title: 'Hotel Reservation for All Nights in Germany',
        titleAr: 'حجز فندقي لكافة ليالي الإقامة في ألمانيا',
        detail:
          'Detailed property name, German street address, check-in & check-out dates matching every night of the itinerary.',
        detailAr:
          'تأكيد فندقي يظهر اسم الفندق وعنوانه في ألمانيا وتواريخ الدخول والمغادرة كاملة.',
        mandatory: true,
      },
      {
        title: 'Schengen Medical Insurance (€30,000 – €50,000)',
        titleAr: 'تأمين شنغن الطبي (30,000 – 50,000 يورو)',
        detail:
          'Must explicitly cover medical emergencies, hospitalization, and repatriation across all Schengen states with zero excess.',
        detailAr:
          'يغطي الطوارئ الطبية والإخلاء الطبي في جميع دول شنغن طوال مدة الرحلة.',
        mandatory: true,
      },
      {
        title: 'Signed VIDEX Application & Declaration',
        titleAr: 'استمارة VIDEX الموقعة وإقرار التأشيرة',
        detail:
          'Completed online VIDEX Schengen form printed with barcode pages and signed by the applicant (or parents for minors).',
        detailAr:
          'استمارة VIDEX مطبوعة مع صفحات الباركود وموقعة من المتقدم.',
        mandatory: true,
      },
      {
        title: 'Chamber-Attested Employment Letter & Bank Statement',
        titleAr: 'خطاب تعريف مصدق من الغرفة التجارية وكشف حساب',
        detail:
          'Recent 3-month original Saudi bank statement + employment certificate specifying salary, job title, and approved leave.',
        detailAr:
          'كشف حساب بنكي لآخر 3 أشهر مع خطاب تعريف عمل يذكر الراتب والمسمى الوظيفي وفترة الإجازة.',
        mandatory: true,
      },
      {
        title: 'Passport + Biometric Photo + Iqama (if expat)',
        titleAr: 'الجواز + الصورة البيومترية + الإقامة والخروج والعودة',
        detail:
          'Passport valid 3+ months past return date (2 blank pages) plus Iqama and valid Absher Exit/Re-Entry permit.',
        detailAr:
          'جواز سارٍ لمدة 3 أشهر بعد العودة على الأقل مع صورتين وتأشيرة خروج وعودة للمقيمين.',
        mandatory: true,
      },
    ],
    insuranceRequirementNote:
      'German Schengen visas require €30,000+ zero-deductible medical insurance. Select the €50,000 Maximum Protection option for complete coverage.',
    insuranceRequirementNoteAr:
      'تشترط سفارة ألمانيا تأميناً طبياً بقيمة 30,000 يورو فأكثر بدون نسبة تحمل. باقة 50,000 يورو تمنحك أعلى تغطية مطلوبة.',
    insuranceMaxBadge: 'Max Needed for Germany TLS: €50,000 Medical',
    insuranceMaxBadgeAr: 'الحد الأقصى لألمانيا: 50,000 يورو طبي',
    insuranceOptions: [
      SHARED_INSURANCE_PLANS['schengen-max'],
      SHARED_INSURANCE_PLANS['schengen-standard'],
      SHARED_INSURANCE_PLANS['global-max'],
    ],
  },
  {
    slug: 'bls-international',
    badgeType: 'bls',
    title: 'BLS International',
    titleAr: 'بي إل إس الدولية',
    subtitle: 'Spain',
    subtitleAr: 'إسبانيا',
    href: '/visa/bls-international',
    defaultOrigin: 'RUH',
    defaultDestination: 'MAD',
    defaultHotelCity: 'Madrid',
    defaultTripType: 'round-trip',
    recommendedValidityDays: 14,
    officialPortalLabel: 'Adapted from BLS International Spain Official Checklist (Riyadh & Jeddah)',
    officialPortalLabelAr: 'مستخلص من قائمة متطلبات BLS International إسبانيا (الرياض وجدة)',
    processingSummary: 'Spain Schengen Appointments · Tourism, Business & Family Visit',
    processingSummaryAr: 'مواعيد تأشيرة إسبانيا السياحية والتجارية والعائلية عبر BLS',
    heroDescription:
      'Assemble your BLS Spain visa application cleanly with a live verifiable GDS air itinerary to Madrid or Barcelona, confirmed hotel voucher dates for every night in Spain, and embassy-compliant Schengen medical coverage.',
    heroDescriptionAr:
      'أعدّ ملف تأشيرة إسبانيا لدى BLS باحترافية مع تذكرة طيران GDS قابلة للتحقق إلى مدريد أو برشلونة، وحجز فندقي يغطي كافة ليالي الإقامة، وتأمين طبي متوافق مع اشتراطات القنصلية الإسبانية.',
    officialGuidanceTitle: 'Embassy of Spain & BLS International Filing Standard',
    officialGuidanceTitleAr: 'ضوابط سفارة إسبانيا ومركز BLS International',
    officialGuidanceBody:
      'The Embassy of Spain in Riyadh and Consulate General in Jeddah process Schengen tourist and business filings exclusively through BLS International. Consular rules explicitly welcome two-way airline reservations and urge travelers not to purchase final non-refundable tickets prior to visa approval, provided flight, hotel, and insurance dates align completely.',
    officialGuidanceBodyAr:
      'تستقبل سفارة إسبانيا بالرياض والقنصلية بجدة طلبات شنغن حصرياً عبر BLS International، وتؤكد الإرشادات الرسمية قبول حجز الطيران المبدئي ذهاباً وإياباً وعدم الحاجة لشراء تذكرة نهائية غير مستردة قبل صدور التأشيرة مع تطابق التواريخ مع الفندق والتأمين.',
    officialGuidanceQuote:
      'Two Way Airline Ticket Reservation is acceptable. It is strongly recommended not to purchase the flight ticket before obtaining the visa.',
    officialGuidanceQuoteAr:
      'حجز تذكرة الطيران ذهاباً وإياباً مقبول تماماً، ويُنصح بشدة بعدم شراء التذكرة النهائية قبل الحصول على التأشيرة.',
    requirements: [
      {
        title: 'Two-Way Verifiable Flight Reservation',
        titleAr: 'حجز طيران ذهاب وعودة قابل للتحقق',
        detail:
          'Live PNR booking into Madrid (MAD), Barcelona (BCN), or Málaga showing exact entry/exit dates aligned with leave dates.',
        detailAr:
          'رمز PNR مباشر لوجهات مدريد أو برشلونة أو ملقا يطابق تواريخ الدخول والمغادرة وإجازة العمل.',
        mandatory: true,
      },
      {
        title: 'Spanish Hotel Booking Confirmation',
        titleAr: 'تأكيد حجز الفندق في إسبانيا',
        detail:
          'Hotel voucher displaying guest name(s), Spanish hotel address, phone number, check-in and check-out dates for all nights.',
        detailAr:
          'قسيمة حجز فندقي تتضمن اسم المسافر وعنوان الفندق وتواريخ الإقامة الكاملة في إسبانيا.',
        mandatory: true,
      },
      {
        title: 'Mandatory Schengen Travel Insurance (€30,000+)',
        titleAr: 'تأمين سفر شنغن إلزامي (30,000 يورو فأكثر)',
        detail:
          'Covers urgent medical/hospitalization expenses and repatriation across the Schengen territory with valid policy dates.',
        detailAr:
          'يغطي المصاريف الطبية الطارئة والإعادة للوطن في كامل منطقة شنغن خلال فترة الرحلة.',
        mandatory: true,
      },
      {
        title: 'Schengen Application Form & Recent Photos',
        titleAr: 'استمارة طلب شنغن وصور شخصية حديثة',
        detail:
          'Completed Schengen application signed by applicant with two recent 35×45mm white-background color photographs.',
        detailAr:
          'نموذج طلب شنغن مكتمل وموقع مع صورتين حديثتين بمقاس 35×45 ملم بخلفية بيضاء.',
        mandatory: true,
      },
      {
        title: 'Financial Means & Employer Chamber Letter',
        titleAr: 'إثبات الملاءة المالية وخطاب العمل المصدق',
        detail:
          '3–6 month original bank statement with stamp/QR code and Chamber of Commerce certified salary certificate.',
        detailAr:
          'كشف حساب بنكي لآخر 3-6 أشهر مختوم وخطاب تعريف عمل مصدق من الغرفة التجارية.',
        mandatory: true,
      },
      {
        title: 'Passport, Previous Visas & Iqama Copies',
        titleAr: 'الجواز والتأشيرات السابقة والإقامة للمقيمين',
        detail:
          'Valid passport + copies of biometric page, previous Schengen/US/UK visas, and Iqama + Exit/Re-Entry visa.',
        detailAr:
          'جواز السفر مع صور صفحة البيانات والتأشيرات السابقة والإقامة وتأشيرة خروج وعودة.',
        mandatory: true,
      },
    ],
    insuranceRequirementNote:
      'BLS Spain strictly enforces €30,000 minimum medical insurance without deductible. Choose the €50,000 Maximum Protection tier for stress-free approval.',
    insuranceRequirementNoteAr:
      'يشترط مركز BLS إسبانيا تأميناً طبياً لا يقل عن 30,000 يورو بدون نسبة تحمل. اختر باقة 50,000 يورو لتغطية قصوى شاملة.',
    insuranceMaxBadge: 'Max Needed for Spain BLS: €50,000 Medical',
    insuranceMaxBadgeAr: 'الحد الأقصى لإسبانيا: 50,000 يورو طبي',
    insuranceOptions: [
      SHARED_INSURANCE_PLANS['schengen-max'],
      SHARED_INSURANCE_PLANS['schengen-standard'],
      SHARED_INSURANCE_PLANS['global-max'],
    ],
  },
  {
    slug: 'certified-docs-translation',
    badgeType: 'bundle',
    title: 'Certified Docs Translation & Travel Insurance',
    titleAr: 'ترجمة مستندات معتمدة وتأمين سفر',
    subtitle: 'Embassy Bundle',
    subtitleAr: 'باقة السفارات المعتمدة',
    href: '/visa/certified-docs-translation',
    defaultOrigin: 'RUH',
    defaultDestination: 'CDG',
    defaultHotelCity: 'Paris',
    defaultTripType: 'round-trip',
    recommendedValidityDays: 14,
    officialPortalLabel: 'Adapted from Embassy Certified Translation & Travel Insurance Standards',
    officialPortalLabelAr: 'متوافق مع معايير الترجمة المعتمدة وتأمين السفر لدى السفارات والمراكز القنصلية',
    processingSummary: 'MOFA / Embassy-Stamped Translation + Travel Insurance + Ticket & Hotel Pack',
    processingSummaryAr: 'ترجمة معتمدة مختومة للسفارات + تأمين سفر + باقة الطيران والفندق',
    heroDescription:
      'Bundle your embassy-compliant travel documents in one checkout: verifiable flight itinerary, confirmed hotel dates, high-limit Schengen/worldwide travel insurance, and stamped translation guidance for Saudi & expatriate civil records.',
    heroDescriptionAr:
      'احصل على باقة مستندات التأشيرة المعتمدة في طلب واحد: حجز طيران موثق، وحجز فندقي بتواريخ كاملة، وتأمين سفر شامل لشنغن والعالم، وإرشادات الترجمة المعتمدة للمستندات الرسمية.',
    officialGuidanceTitle: 'Consular Translation & Travel Insurance Compliance Guide',
    officialGuidanceTitleAr: 'دليل الترجمة المعتمدة وتأمين السفر لدى القنصليات',
    officialGuidanceBody:
      'Most embassies in Riyadh and Jeddah (VFS Global, TLScontact, BLS International, and non-Arabic consulates) do not accept Arabic-only supporting documents without an official accredited translation stamp. Pair your translated employment letters, National Address, Family Card, and Chamber certificates with matching flight/hotel dates and a valid €30,000+ or $150,000 global medical policy.',
    officialGuidanceBodyAr:
      'تشترط معظم السفارات ومراكز التأشيرات في المملكة ترجمة المستندات العربية لدى مكتب ترجمة معتمد بختم رسمي قبل تقديمها، مع مطابقة تواريخ حجز الطيران والفندق لوثيقة تأمين طبي سارية تغطي 30,000 يورو فأكثر.',
    officialGuidanceQuote:
      'All supporting civil, employment, and bank documents not issued in the embassy’s official language must be accompanied by a certified translation, alongside valid travel medical coverage.',
    officialGuidanceQuoteAr:
      'يجب إرفاق ترجمة معتمدة لكافة الوثائق المدنية والوظيفية والمالية الصادرة بلغة غير لغة السفارة، مع وثيقة تأمين صحي سارية للسفر.',
    requirements: [
      {
        title: 'Accredited Arabic → English / European Translation',
        titleAr: 'ترجمة معتمدة من العربية إلى الإنجليزية أو لغة الوجهة',
        detail:
          'Covers Saudi Family Registry (Karat Al-Aila), National Address, Marriage/Birth certificates, and Commercial Registrations.',
        detailAr:
          'تشمل سجل الأسرة، العنوان الوطني، عقود الزواج، شهادات الميلاد، والسجلات التجارية بختم مكتب معتمد.',
        mandatory: true,
      },
      {
        title: 'Worldwide / Schengen Travel Medical Policy',
        titleAr: 'وثيقة تأمين طبي عالمي أو شنغن معتمدة',
        detail:
          'Instant certificate matching flight departure & return dates with €30,000–$150,000 coverage and zero deductible options.',
        detailAr:
          'شهادة فورية مطابقة لتواريخ الذهاب والعودة بتغطية من 30,000 يورو وحتى 150,000 دولار.',
        mandatory: true,
      },
      {
        title: 'Synchronized Flight Reservation (GDS PNR)',
        titleAr: 'حجز طيران متزامن برمز GDS PNR',
        detail:
          'Verifiable airline booking code calibrated identically to your travel insurance start date and hotel check-in.',
        detailAr:
          'رمز حجز طيران حقيقي متزامن بنفس يوم بداية التأمين الفعلي ودخول الفندق.',
        mandatory: true,
      },
      {
        title: 'Matching Hotel Stay Voucher',
        titleAr: 'قسيمة حجز فندق متطابقة التواريخ',
        detail:
          'Complete check-in/check-out hotel details covering all travel nights for embassy submission consistency.',
        detailAr:
          'تفاصيل دخول ومغادرة الفندق تغطي كامل ليالي الرحلة لتوحيد بيانات الملف.',
        mandatory: true,
      },
      {
        title: 'Bank Statement & Salary Verification',
        titleAr: 'كشف حساب بنكي وتعريف راتب مترجم/مصدق',
        detail:
          'Original 3–6 month bank statement with QR stamp and employer letter showing matching passport spelling.',
        detailAr:
          'كشف حساب بنكي لآخر 3-6 أشهر مع تعريف راتب يطابق هجاء الاسم في جواز السفر.',
        mandatory: true,
      },
      {
        title: 'Passport Copy & Clear Document Scans',
        titleAr: 'نسخة جواز السفر ومسح ضوئي واضح للمستندات',
        detail:
          'Use matching Latin spelling from your passport MRZ across translations, flight PNR, hotel voucher, and insurance.',
        detailAr:
          'تأكد من تطابق كتابة الاسم بالإنجليزية مع الجواز عبر الترجمة وتذكرة الطيران والفندق والتأمين.',
        mandatory: true,
      },
    ],
    insuranceRequirementNote:
      'Choose the Worldwide Maximum Cover ($150,000, exceeding €30,000/€50,000 Schengen rules) or standard €30k/€50k Schengen plans — ticked plans are bundled automatically.',
    insuranceRequirementNoteAr:
      'اختر التغطية العالمية القصوى (150,000 دولار المتوافقة مع شنغن والعالم) أو باقات شنغن 30/50 ألف يورو لإضافتها مباشرة في الباقة.',
    insuranceMaxBadge: 'Max Worldwide Visa Need: $150,000 (€50k+ Compliant)',
    insuranceMaxBadgeAr: 'الحد الأقصى العالمي للسفارات: 150,000 دولار',
    insuranceOptions: [
      SHARED_INSURANCE_PLANS['global-max'],
      SHARED_INSURANCE_PLANS['schengen-max'],
      SHARED_INSURANCE_PLANS['schengen-standard'],
    ],
  },
];

export function getVisaPageBySlug(slug: string): VisaPageConfig | undefined {
  return VISA_PAGES.find((item) => item.slug === slug);
}

export function getLocalizedVisaTitle(item: VisaPageConfig, lang: Locale): string {
  return lang === 'ar' ? item.titleAr : item.title;
}
