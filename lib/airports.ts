import rawIataData from './iata-data.json';
import type { Locale } from './i18n';

export interface Airport {
  iata: string;
  city: string;
  country: string;
  countryCode: string;
  rank: number;
}

type RawIataTuple = [string, string, string, number];

const SPECIAL_COUNTRY_NAMES: Record<string, string> = {
  XK: 'Kosovo',
  AN: 'Netherlands Antilles',
  UK: 'United Kingdom',
  TW: 'Taiwan',
  PS: 'Palestine',
  HK: 'Hong Kong',
  MO: 'Macau',
  AE: 'United Arab Emirates',
  US: 'United States',
  GB: 'United Kingdom',
  KR: 'South Korea',
  KP: 'North Korea',
  TR: 'Turkey',
  CZ: 'Czech Republic',
  RU: 'Russia',
  VN: 'Vietnam',
};

const SPECIAL_COUNTRY_NAMES_AR: Record<string, string> = {
  XK: 'كوسوفو',
  AN: 'جزر الأنتيل الهولندية',
  UK: 'المملكة المتحدة',
  TW: 'تايوان',
  PS: 'فلسطين',
  HK: 'هونغ كونغ',
  MO: 'ماكاو',
  AE: 'الإمارات العربية المتحدة',
  US: 'الولايات المتحدة',
  GB: 'المملكة المتحدة',
  KR: 'كوريا الجنوبية',
  KP: 'كوريا الشمالية',
  TR: 'تركيا',
  CZ: 'التشيك',
  RU: 'روسيا',
  VN: 'فيتنام',
  SA: 'المملكة العربية السعودية',
};

const ARABIC_CITY_NAMES: Record<string, string> = {
  RUH: 'الرياض',
  JED: 'جدة',
  DMM: 'الدمام',
  MED: 'المدينة المنورة',
  AHB: 'أبها',
  TIF: 'الطائف',
  GIZ: 'جازان',
  TUU: 'تبوك',
  ULH: 'العلا',
  DXB: 'دبي',
  AUH: 'أبوظبي',
  SHJ: 'الشارقة',
  DOH: 'الدوحة',
  KWI: 'الكويت',
  BAH: 'البحرين',
  MCT: 'مسقط',
  CAI: 'القاهرة',
  HRG: 'الغردقة',
  SSH: 'شرم الشيخ',
  AMM: 'عمّان',
  BEY: 'بيروت',
  CMN: 'الدار البيضاء',
  RAK: 'مراكش',
  TUN: 'تونس',
  ALG: 'الجزائر',
  LHR: 'لندن',
  LGW: 'لندن',
  MAN: 'مانشستر',
  CDG: 'باريس',
  ORY: 'باريس',
  NCE: 'نيس',
  FRA: 'فرانكفورت',
  MUC: 'ميونخ',
  BER: 'برلين',
  MAD: 'مدريد',
  BCN: 'برشلونة',
  AMS: 'أمستردام',
  FCO: 'روما',
  MXP: 'ميلانو',
  ZRH: 'زيورخ',
  GVA: 'جنيف',
  VIE: 'فيينا',
  IST: 'إسطنبول',
  SAW: 'إسطنبول',
  ATH: 'أثينا',
  JFK: 'نيويورك',
  EWR: 'نيويورك',
  LAX: 'لوس أنجلوس',
  ORD: 'شيكاغو',
  IAD: 'واشنطن',
  YYZ: 'تورونتو',
  BKK: 'بانكوك',
  SIN: 'سنغافورة',
  KUL: 'كوالالمبور',
  CGK: 'جاكرتا',
  MNL: 'مانيلا',
  DEL: 'نيودلهي',
  BOM: 'مومباي',
  ISB: 'إسلام آباد',
  LHE: 'لاهور',
  KHI: 'كراتشي',
  DAC: 'دكا',
  CMB: 'كولومبو',
  MLE: 'ماليه',
  NRT: 'طوكيو',
  ICN: 'سيول',
  SYD: 'سيدني',
};

const regionDisplayNamesEn =
  typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function'
    ? new Intl.DisplayNames(['en'], { type: 'region' })
    : null;

const regionDisplayNamesAr =
  typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function'
    ? new Intl.DisplayNames(['ar'], { type: 'region' })
    : null;

const countryNameCacheEn = new Map<string, string>();
const countryNameCacheAr = new Map<string, string>();

export function getCountryName(countryCode: string, lang: Locale = 'en'): string {
  const cc = countryCode.toUpperCase();
  if (lang === 'ar') {
    const cached = countryNameCacheAr.get(cc);
    if (cached) return cached;
    let resolved = SPECIAL_COUNTRY_NAMES_AR[cc];
    if (!resolved && regionDisplayNamesAr) {
      try {
        resolved = regionDisplayNamesAr.of(cc) || cc;
      } catch {
        resolved = cc;
      }
    }
    const finalName = resolved || getCountryName(cc, 'en');
    countryNameCacheAr.set(cc, finalName);
    return finalName;
  }

  const cached = countryNameCacheEn.get(cc);
  if (cached) return cached;

  let resolved = SPECIAL_COUNTRY_NAMES[cc];
  if (!resolved && regionDisplayNamesEn) {
    try {
      resolved = regionDisplayNamesEn.of(cc) || cc;
    } catch {
      resolved = cc;
    }
  }
  const finalName = resolved || cc;
  countryNameCacheEn.set(cc, finalName);
  return finalName;
}

export function getLocalizedCityName(airport: Airport, lang: Locale = 'en'): string {
  if (lang === 'ar') {
    return ARABIC_CITY_NAMES[airport.iata] ?? airport.city;
  }
  return airport.city;
}

export function getLocalizedAirport(airport: Airport, lang: Locale = 'en'): Airport {
  if (lang !== 'ar') return airport;
  return {
    ...airport,
    city: ARABIC_CITY_NAMES[airport.iata] ?? airport.city,
    country: getCountryName(airport.countryCode, 'ar'),
  };
}

export const AIRPORTS: Airport[] = (rawIataData as RawIataTuple[]).map(
  ([iata, city, countryCode, rank]) => ({
    iata,
    city,
    countryCode,
    country: getCountryName(countryCode, 'en'),
    rank,
  })
);

const AIRPORT_BY_IATA = new Map<string, Airport>();
for (const airport of AIRPORTS) {
  AIRPORT_BY_IATA.set(airport.iata, airport);
}

// Curated default suggestions shown before the user types
const DEFAULT_SUGGESTION_CODES = [
  'JED',
  'RUH',
  'DMM',
  'MED',
  'DXB',
  'AUH',
  'DOH',
  'LHR',
  'CDG',
  'IST',
  'CAI',
  'JFK',
  'FRA',
  'AMS',
  'BKK',
  'SIN',
  'KUL',
  'DEL',
  'BOM',
  'ISB',
  'LHE',
  'KHI',
  'MNL',
  'YYZ',
];

const DEFAULT_AIRPORTS: Airport[] = DEFAULT_SUGGESTION_CODES.map((code) =>
  AIRPORT_BY_IATA.get(code)
).filter((a): a is Airport => Boolean(a));

export function findAirport(iata: string, lang: Locale = 'en'): Airport | undefined {
  if (!iata) return undefined;
  const found = AIRPORT_BY_IATA.get(iata.trim().toUpperCase());
  if (!found) return undefined;
  return getLocalizedAirport(found, lang);
}

export function searchAirports(query: string, limit = 25, lang: Locale = 'en'): Airport[] {
  const q = query.trim().toLowerCase();
  if (!q) {
    return DEFAULT_AIRPORTS.slice(0, limit).map((a) => getLocalizedAirport(a, lang));
  }

  const exactIata: Airport[] = [];
  const iataPrefix: Airport[] = [];
  const cityPrefix: Airport[] = [];
  const cityWordPrefix: Airport[] = [];
  const otherMatches: Airport[] = [];

  for (let i = 0; i < AIRPORTS.length; i++) {
    const a = AIRPORTS[i];
    const iataLower = a.iata.toLowerCase();
    const cityLower = a.city.toLowerCase();
    const countryLower = a.country.toLowerCase();
    const cityAr = (ARABIC_CITY_NAMES[a.iata] ?? '').toLowerCase();
    const countryAr = getCountryName(a.countryCode, 'ar').toLowerCase();

    if (iataLower === q) {
      exactIata.push(a);
    } else if (iataLower.startsWith(q)) {
      iataPrefix.push(a);
    } else if (cityLower.startsWith(q) || (cityAr && cityAr.startsWith(q))) {
      cityPrefix.push(a);
    } else if (
      cityLower.includes(` ${q}`) ||
      (cityAr && cityAr.includes(` ${q}`))
    ) {
      cityWordPrefix.push(a);
    } else if (
      cityLower.includes(q) ||
      (cityAr && cityAr.includes(q)) ||
      countryLower.startsWith(q) ||
      countryAr.startsWith(q) ||
      (q.length >= 2 && (countryLower.includes(q) || countryAr.includes(q))) ||
      iataLower.includes(q)
    ) {
      otherMatches.push(a);
    }
  }

  const byRank = (a: Airport, b: Airport) =>
    a.rank - b.rank || a.city.localeCompare(b.city) || a.iata.localeCompare(b.iata);

  iataPrefix.sort(byRank);
  cityPrefix.sort(byRank);
  cityWordPrefix.sort(byRank);
  otherMatches.sort(byRank);

  return [
    ...exactIata,
    ...iataPrefix,
    ...cityPrefix,
    ...cityWordPrefix,
    ...otherMatches,
  ]
    .slice(0, limit)
    .map((a) => getLocalizedAirport(a, lang));
}
