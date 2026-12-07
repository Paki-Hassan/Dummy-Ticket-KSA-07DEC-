import rawIataData from './iata-data.json';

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

const regionDisplayNames =
  typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function'
    ? new Intl.DisplayNames(['en'], { type: 'region' })
    : null;

const countryNameCache = new Map<string, string>();

export function getCountryName(countryCode: string): string {
  const cc = countryCode.toUpperCase();
  const cached = countryNameCache.get(cc);
  if (cached) return cached;

  let resolved = SPECIAL_COUNTRY_NAMES[cc];
  if (!resolved && regionDisplayNames) {
    try {
      resolved = regionDisplayNames.of(cc) || cc;
    } catch {
      resolved = cc;
    }
  }
  const finalName = resolved || cc;
  countryNameCache.set(cc, finalName);
  return finalName;
}

export const AIRPORTS: Airport[] = (rawIataData as RawIataTuple[]).map(
  ([iata, city, countryCode, rank]) => ({
    iata,
    city,
    countryCode,
    country: getCountryName(countryCode),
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

export function findAirport(iata: string): Airport | undefined {
  if (!iata) return undefined;
  return AIRPORT_BY_IATA.get(iata.trim().toUpperCase());
}

export function searchAirports(query: string, limit = 25): Airport[] {
  const q = query.trim().toLowerCase();
  if (!q) return DEFAULT_AIRPORTS.slice(0, limit);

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

    if (iataLower === q) {
      exactIata.push(a);
    } else if (iataLower.startsWith(q)) {
      iataPrefix.push(a);
    } else if (cityLower.startsWith(q)) {
      cityPrefix.push(a);
    } else if (cityLower.includes(` ${q}`)) {
      cityWordPrefix.push(a);
    } else if (
      cityLower.includes(q) ||
      countryLower.startsWith(q) ||
      (q.length >= 2 && countryLower.includes(q)) ||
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
  ].slice(0, limit);
}
