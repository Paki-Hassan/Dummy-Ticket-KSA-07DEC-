import type { Locale } from './i18n';

export interface Testimonial {
  id: string;
  headline: string;
  quote: string;
  author: string;
  countryFlag: string;
  route: string;
  verifiedUse: string;
}

export interface FaqCategory {
  id: 'about' | 'tickets' | 'issues';
  label: string;
  items: {
    question: string;
    answer: string;
  }[];
}

export interface PartnerAirline {
  name: string;
  code: string;
  hub: string;
  logo: string;
  zoomClass: string;
}

export const PARTNER_AIRLINES: PartnerAirline[] = [
  {
    name: 'Saudia',
    code: 'SV',
    hub: 'Riyadh & Jeddah',
    logo: '/assets/airlines/saudia.jpg',
    zoomClass: 'scale-[1.24]',
  },
  {
    name: 'Qatar Airways',
    code: 'QR',
    hub: 'Doha',
    logo: '/assets/airlines/qatar.jpg',
    zoomClass: 'scale-105',
  },
  {
    name: 'Emirates',
    code: 'EK',
    hub: 'Dubai',
    logo: '/assets/airlines/emirates.jpg',
    zoomClass: 'scale-[1.24]',
  },
  {
    name: 'Riyadh Air',
    code: 'RX',
    hub: 'Riyadh',
    logo: '/assets/airlines/riyadh-air.jpg',
    zoomClass: 'scale-[1.15]',
  },
  {
    name: 'Etihad Airways',
    code: 'EY',
    hub: 'Abu Dhabi',
    logo: '/assets/airlines/etihad.jpg',
    zoomClass: 'scale-[1.24]',
  },
  {
    name: 'Turkish Airlines',
    code: 'TK',
    hub: 'Istanbul',
    logo: '/assets/airlines/turkish.jpg',
    zoomClass: 'scale-[1.24]',
  },
];

export const PARTNER_AIRLINES_AR: PartnerAirline[] = [
  {
    name: 'الخطوط السعودية',
    code: 'SV',
    hub: 'الرياض وجدة',
    logo: '/assets/airlines/saudia.jpg',
    zoomClass: 'scale-[1.24]',
  },
  {
    name: 'الخطوط القطرية',
    code: 'QR',
    hub: 'الدوحة',
    logo: '/assets/airlines/qatar.jpg',
    zoomClass: 'scale-105',
  },
  {
    name: 'طيران الإمارات',
    code: 'EK',
    hub: 'دبي',
    logo: '/assets/airlines/emirates.jpg',
    zoomClass: 'scale-[1.24]',
  },
  {
    name: 'طيران الرياض',
    code: 'RX',
    hub: 'الرياض',
    logo: '/assets/airlines/riyadh-air.jpg',
    zoomClass: 'scale-[1.15]',
  },
  {
    name: 'الاتحاد للطيران',
    code: 'EY',
    hub: 'أبوظبي',
    logo: '/assets/airlines/etihad.jpg',
    zoomClass: 'scale-[1.24]',
  },
  {
    name: 'الخطوط التركية',
    code: 'TK',
    hub: 'إسطنبول',
    logo: '/assets/airlines/turkish.jpg',
    zoomClass: 'scale-[1.24]',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    headline: 'Received my tickets right after payment (less than a minute)',
    quote:
      'Verified on the Saudia website and everything matched my passport details. Reached out to support for a date adjustment and they updated it immediately.',
    author: 'R. Janelle',
    countryFlag: '🇸🇦',
    route: 'RUH → CDG',
    verifiedUse: 'Schengen Visa Application',
  },
  {
    id: 't2',
    headline: 'I was able to submit my visa application immediately',
    quote:
      'I needed flight confirmation for a Schengen embassy appointment in Riyadh at short notice without buying a non-refundable fare. Dummy Ticket KSA delivered a live PNR within two minutes.',
    author: 'Koos K.',
    countryFlag: '🇬🇧',
    route: 'JED → LHR',
    verifiedUse: 'UK Standard Visitor Visa',
  },
  {
    id: 't3',
    headline: 'Trouble free results across every border check',
    quote:
      'Used this service multiple times when flying out of Dammam and Jeddah with open return plans. Airline check-in staff checked the booking code directly and waved me through.',
    author: 'Robert F.',
    countryFlag: '🇩🇪',
    route: 'DMM → FRA',
    verifiedUse: 'Proof of Onward Travel',
  },
  {
    id: 't4',
    headline: 'Peace of mind every time I travel',
    quote:
      'The fact that they create a real GDS reservation with a verifiable airline PNR code instead of a fake template makes all the difference for embassy submissions.',
    author: 'Elena J.',
    countryFlag: '🇪🇸',
    route: 'RUH → MAD',
    verifiedUse: 'Embassy Appointment',
  },
];

export const TESTIMONIALS_AR: Testimonial[] = [
  {
    id: 't1',
    headline: 'استلمت التذكرة فور الدفع مباشرة (أقل من دقيقة)',
    quote:
      'تحققت من الحجز على موقع الخطوط السعودية وكانت جميع البيانات مطابقة لجواز السفر. تواصلت مع الدعم لتعديل التاريخ وتم التحديث فوراً.',
    author: 'ر. جانيل',
    countryFlag: '🇸🇦',
    route: 'RUH → CDG',
    verifiedUse: 'طلب تأشيرة شنغن',
  },
  {
    id: 't2',
    headline: 'تمكنت من تقديم ملف التأشيرة مباشرة دون تأخير',
    quote:
      'كنت بحاجة إلى تأكيد حجز طيران لموعد سفارة شنغن في الرياض بوقت قصير دون شراء تذكرة غير مستردة. وصلني رمز PNR حقيقي خلال دقيقتين.',
    author: 'كوس ك.',
    countryFlag: '🇬🇧',
    route: 'JED → LHR',
    verifiedUse: 'تأشيرة بريطانيا السياحية',
  },
  {
    id: 't3',
    headline: 'نتائج موثوقة في كل نقطة تفتيش بالمطار',
    quote:
      'استخدمت الخدمة عدة مرات عند السفر من الدمام وجدة بخطط عودة مفتوحة. تحقق موظفو المطار من رمز الحجز مباشرة وأتموا إجراءات السفر بسلاسة.',
    author: 'روبرت ف.',
    countryFlag: '🇩🇪',
    route: 'DMM → FRA',
    verifiedUse: 'إثبات تذكرة العودة',
  },
  {
    id: 't4',
    headline: 'راحة بال تامة في كل رحلة وموعد سفارة',
    quote:
      'إنشاء حجز GDS حقيقي برمز PNR قابل للتحقق لدى شركة الطيران بدلاً من نماذج PDF المزيفة يصنع الفارق الكامل عند التقديم للسفارات.',
    author: 'إلينا ج.',
    countryFlag: '🇪🇸',
    route: 'RUH → MAD',
    verifiedUse: 'موعد السفارة',
  },
];

export const EMBASSY_QUOTES = [
  {
    country: 'Embassy of Norway',
    flag: '🇳🇴',
    quote:
      'Confirmed booking of roundtrip air ticket, with fixed travel dates of maximum 90 days and correct number of entries. Do not buy the ticket until visa has been granted.',
    sourceLabel: 'Schengen Visa Checklist',
  },
  {
    country: 'Embassy of Spain',
    flag: '🇪🇸',
    quote:
      'Two Way Airline Ticket Reservation is acceptable. It is strongly recommended not to purchase the flight ticket before obtaining the visa.',
    sourceLabel: 'Consular Guidelines',
  },
  {
    country: 'Embassy of India',
    flag: '🇮🇳',
    quote:
      'Applicants should not purchase confirmed non-refundable air tickets before obtaining the visa.',
    sourceLabel: 'Visa Services FAQ',
  },
];

export const EMBASSY_QUOTES_AR = [
  {
    country: 'سفارة النرويج',
    flag: '🇳🇴',
    quote:
      'حجز مبدئي لتذكرة ذهاب وعودة بتواريخ محددة بحد أقصى 90 يوماً وعدد مرات الدخول الصحيح. لا تقم بشراء التذكرة الفعلية قبل صدور التأشيرة.',
    sourceLabel: 'قائمة متطلبات تأشيرة شنغن',
  },
  {
    country: 'سفارة إسبانيا',
    flag: '🇪🇸',
    quote:
      'حجز تذكرة الطيران ذهاباً وإياباً مقبول. ويُنصح بشدة بعدم شراء تذكرة الطيران المدفوعة قبل الحصول على التأشيرة.',
    sourceLabel: 'الإرشادات القنصلية',
  },
  {
    country: 'سفارة الهند',
    flag: '🇮🇳',
    quote:
      'ينبغي على المتقدمين عدم شراء تذاكر طيران مؤكدة غير قابلة للاسترداد قبل صدور التأشيرة.',
    sourceLabel: 'الأسئلة الشائعة لخدمات التأشيرات',
  },
];

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'about',
    label: 'About Dummy Ticket KSA',
    items: [
      {
        question: 'What is Dummy Ticket KSA (dummyticketksa.com)?',
        answer:
          'Dummy Ticket KSA is an automated flight reservation service built for travelers in Saudi Arabia and worldwide. Every reservation is booked through registered GDS travel partners and includes a real, verifiable 6-character PNR code.',
      },
      {
        question: 'Why use Dummy Ticket KSA?',
        answer:
          'You get instant email delivery in 2 minutes, genuine airline-verifiable PNR codes accepted for Schengen, UK, US, and GCC visa applications, transparent flat pricing starting at 30 SAR, and 24/7 human support.',
      },
      {
        question: 'How does the reservation process work?',
        answer:
          'Enter your route (one-way or round-trip), travel dates, and passport name. Complete the 30 SAR reservation fee, and receive your PDF flight itinerary and live PNR code by email and instant download in under 2 minutes.',
      },
      {
        question: 'May I use Dummy Ticket KSA for Schengen & embassy visa applications?',
        answer:
          'Yes. Most embassies explicitly advise applicants not to buy full-priced plane tickets before visa approval. Our verified GDS flight reservations include your full itinerary and PNR for VFS Global, Tasheer, and embassy reviews.',
      },
    ],
  },
  {
    id: 'tickets',
    label: 'Tickets & Reservations',
    items: [
      {
        question: 'How long is the flight reservation valid?',
        answer:
          'Standard reservations remain active for at least 48 hours from issuance. For longer visa review windows, you can choose our 14-Day Extended Validity option during checkout.',
      },
      {
        question: 'How can I verify my PNR code?',
        answer:
          'You can verify your PNR code directly on the operating airline’s "Manage My Booking" page using your 6-character PNR and last name, or check it on our built-in PNR Lookup tool.',
      },
      {
        question: 'What do I receive after booking?',
        answer:
          'You receive a downloadable flight itinerary voucher containing your confirmed flight segments, airline flight numbers, passenger name as on passport, and verifiable GDS PNR booking code.',
      },
      {
        question: 'Do I have to cancel the reservation manually?',
        answer:
          'No. Once the validity period expires, the temporary airline seat hold cancels automatically with zero cancellation fees or penalties.',
      },
      {
        question: 'When should I book if my visa appointment is next week?',
        answer:
          'Select our "Buy Now, Receive Later" option at checkout and pick your exact activation date so your 48-hour or 14-day validity aligns with your embassy appointment.',
      },
    ],
  },
  {
    id: 'issues',
    label: 'Issues with your order',
    items: [
      {
        question: 'I made a mistake with the passenger name or travel date. What should I do?',
        answer:
          'If you selected the Flexible Reservation add-on at checkout, you can request one free correction to your name, date, or route within your validity window via our 24/7 support desk.',
      },
      {
        question: 'I cannot find my reservation on the airline website. Why?',
        answer:
          'If your surname has multiple parts (e.g., Al Mansoor), enter it without spaces (ALMANSOOR) on the airline portal. Also verify the exact 6-character PNR. Reach out to support@dummyticketksa.com anytime for assistance within 30 minutes.',
      },
      {
        question: 'Can I upgrade my reservation to a full flown ticket?',
        answer:
          'Yes. Contact our travel desk before your reservation expires and we can quote the full airline fare to issue an e-ticket number on the held itinerary.',
      },
    ],
  },
];

export const FAQ_CATEGORIES_AR: FaqCategory[] = [
  {
    id: 'about',
    label: 'عن Dummy Ticket KSA',
    items: [
      {
        question: 'ما هي خدمة Dummy Ticket KSA (dummyticketksa.com)؟',
        answer:
          'هي خدمة مؤتمتة لحجوزات الطيران المبدئية مصممة للمسافرين في المملكة العربية السعودية وحول العالم. يتم إنشاء كل حجز عبر شركاء السفر المعتمدين في أنظمة GDS ويتضمن رمز حجز حقيقي (PNR) مكون من 6 أحرف قابل للتحقق.',
      },
      {
        question: 'لماذا تستخدم Dummy Ticket KSA؟',
        answer:
          'تحصل على تسليم فوري عبر البريد الإلكتروني خلال دقيقتين، ورمز PNR حقيقي قابل للتحقق لدى شركات الطيران ومقبول لتأشيرات شنغن وبريطانيا وأمريكا ودول الخليج، بأسعار واضحة تبدأ من 20-30 ريال سعودي ودعم بشري على مدار الساعة.',
      },
      {
        question: 'كيف تتم عملية الحجز؟',
        answer:
          'أدخل خط السير (ذهاب فقط أو ذهاب وعودة)، وتواريخ السفر، والاسم كما في جواز السفر. أتمم رسوم الحجز، وستستلم خط سير الرحلة بصيغة PDF ورمز PNR المباشر عبر البريد والتحميل الفوري في أقل من دقيقتين.',
      },
      {
        question: 'هل يمكنني استخدام الحجز لتأشيرات شنغن والسفارات؟',
        answer:
          'نعم. تنصح معظم السفارات المتقدمين صراحةً بعدم شراء تذاكر طيران مدفوعة بالكامل قبل الموافقة على التأشيرة. تشمل حجوزات GDS المعتمدة لدينا خط سير الرحلة الكامل ورمز PNR لمراكز VFS Global وتأشير والسفارات.',
      },
    ],
  },
  {
    id: 'tickets',
    label: 'التذاكر والحجوزات',
    items: [
      {
        question: 'كم مدة صلاحية حجز الطيران؟',
        answer:
          'تبقى الحجوزات القياسية نشطة لمدة لا تقل عن 48 ساعة من وقت الإصدار. ولإجراءات التأشيرات الأطول، يمكنك اختيار باقة الصلاحية الممتدة لمدة 7 أيام أو 14 يوماً أثناء الدفع.',
      },
      {
        question: 'كيف يمكنني التحقق من رمز PNR الخاص بي؟',
        answer:
          'يمكنك التحقق من رمز PNR مباشرة عبر صفحة "إدارة الحجز" في موقع شركة الطيران باستخدام الرمز المكون من 6 أحرف واسم العائلة، أو عبر أداة التحقق من PNR المدمجة في موقعنا.',
      },
      {
        question: 'ماذا أستلم بعد إتمام الحجز؟',
        answer:
          'تستلم قسيمة خط سير طيران قابلة للتحميل والطباعة تحتوي على مقاطع الرحلة المؤكدة، وأرقام الرحلات، واسم المسافر المطابق للجواز، ورمز حجز GDS PNR القابل للتحقق.',
      },
      {
        question: 'هل يجب عليّ إلغاء الحجز يدوياً؟',
        answer:
          'لا. بمجرد انتهاء مدة الصلاحية، يُلغى حجز المقعد المؤقت تلقائياً دون أي رسوم إلغاء أو غرامات.',
      },
      {
        question: 'متى أحجز إذا كان موعد التأشيرة الأسبوع القادم؟',
        answer:
          'اختر خيار "اشترِ الآن واستلم لاحقاً" وحدد تاريخ التفعيل الدقيق ليبدأ سريان صلاحية الحجز في صباح يوم موعدك بالسفارة.',
      },
    ],
  },
  {
    id: 'issues',
    label: 'مشاكل الطلب والتعديلات',
    items: [
      {
        question: 'أخطأت في اسم المسافر أو تاريخ السفر، ماذا أفعل؟',
        answer:
          'إذا اخترت إضافة التعديل المرن أثناء الدفع، يمكنك طلب تعديل مجاني واحد على الاسم أو التاريخ أو الوجهة خلال فترة الصلاحية عبر فريق الدعم على مدار الساعة.',
      },
      {
        question: 'لم أجد حجزي على موقع شركة الطيران، ما السبب؟',
        answer:
          'إذا كان اسم العائلة مركباً (مثل: Al Mansoor)، أدخله بدون مسافات (ALMANSOOR) في بوابة شركة الطيران، وتأكد من أحرف رمز PNR الستة. كما يمكنك مراسلة support@dummyticketksa.com للرد خلال 30 دقيقة.',
      },
      {
        question: 'هل يمكنني ترقية الحجز إلى تذكرة طيران فعلية مدفوعة؟',
        answer:
          'نعم. تواصل مع مكتب السفر لدينا قبل انتهاء صلاحية الحجز وسنزودك بسعر التذكرة الفعلي لإصدار رقم تذكرة إلكترونية على نفس خط السير.',
      },
    ],
  },
];

export function getPartnerAirlines(lang: Locale): PartnerAirline[] {
  return lang === 'ar' ? PARTNER_AIRLINES_AR : PARTNER_AIRLINES;
}

export function getTestimonials(lang: Locale): Testimonial[] {
  return lang === 'ar' ? TESTIMONIALS_AR : TESTIMONIALS;
}

export function getEmbassyQuotes(lang: Locale) {
  return lang === 'ar' ? EMBASSY_QUOTES_AR : EMBASSY_QUOTES;
}

export function getFaqCategories(lang: Locale): FaqCategory[] {
  return lang === 'ar' ? FAQ_CATEGORIES_AR : FAQ_CATEGORIES;
}
