import { NextRequest, NextResponse } from 'next/server';
import { findAirport } from '@/lib/airports';

const DEFAULT_IATA = 'JED';

const CITY_TO_IATA: Record<string, string> = {
  jeddah: 'JED',
  mecca: 'JED',
  makkah: 'JED',
  taif: 'JED',
  riyadh: 'RUH',
  dammam: 'DMM',
  khobar: 'DMM',
  dhahran: 'DMM',
  jubail: 'DMM',
  medina: 'MED',
  madinah: 'MED',
  abha: 'AHB',
  tabuk: 'TUU',
  qassim: 'ELQ',
  buraidah: 'ELQ',
  dubai: 'DXB',
  sharjah: 'SHJ',
  'abu dhabi': 'AUH',
  doha: 'DOH',
  manama: 'BAH',
  'kuwait city': 'KWI',
  kuwait: 'KWI',
  muscat: 'MCT',
  cairo: 'CAI',
  alexandria: 'HBE',
  amman: 'AMM',
  beirut: 'BEY',
  istanbul: 'IST',
  ankara: 'ESB',
  london: 'LHR',
  manchester: 'MAN',
  birmingham: 'BHX',
  paris: 'CDG',
  lyon: 'LYS',
  frankfurt: 'FRA',
  munich: 'MUC',
  berlin: 'BER',
  amsterdam: 'AMS',
  madrid: 'MAD',
  barcelona: 'BCN',
  rome: 'FCO',
  milan: 'MXP',
  zurich: 'ZRH',
  vienna: 'VIE',
  athens: 'ATH',
  karachi: 'KHI',
  lahore: 'LHE',
  islamabad: 'ISB',
  rawalpindi: 'ISB',
  peshawar: 'PEW',
  multan: 'MUX',
  mumbai: 'BOM',
  delhi: 'DEL',
  'new delhi': 'DEL',
  bengaluru: 'BLR',
  bangalore: 'BLR',
  hyderabad: 'HYD',
  chennai: 'MAA',
  kochi: 'COK',
  dhaka: 'DAC',
  colombo: 'CMB',
  kathmandu: 'KTM',
  manila: 'MNL',
  jakarta: 'CGK',
  'kuala lumpur': 'KUL',
  singapore: 'SIN',
  bangkok: 'BKK',
  tokyo: 'HND',
  seoul: 'ICN',
  'new york': 'JFK',
  'los angeles': 'LAX',
  chicago: 'ORD',
  washington: 'IAD',
  miami: 'MIA',
  houston: 'IAH',
  dallas: 'DFW',
  toronto: 'YYZ',
  vancouver: 'YVR',
  sydney: 'SYD',
  melbourne: 'MEL',
  casablanca: 'CMN',
  tunis: 'TUN',
  algiers: 'ALG',
  lagos: 'LOS',
  nairobi: 'NBO',
  johannesburg: 'JNB',
  'addis ababa': 'ADD',
};

const COUNTRY_TO_IATA: Record<string, string> = {
  SA: 'JED',
  AE: 'DXB',
  QA: 'DOH',
  BH: 'BAH',
  KW: 'KWI',
  OM: 'MCT',
  EG: 'CAI',
  JO: 'AMM',
  LB: 'BEY',
  IQ: 'BGW',
  TR: 'IST',
  GB: 'LHR',
  FR: 'CDG',
  DE: 'FRA',
  NL: 'AMS',
  ES: 'MAD',
  IT: 'FCO',
  CH: 'ZRH',
  AT: 'VIE',
  BE: 'BRU',
  GR: 'ATH',
  PK: 'KHI',
  IN: 'DEL',
  BD: 'DAC',
  LK: 'CMB',
  NP: 'KTM',
  PH: 'MNL',
  ID: 'CGK',
  MY: 'KUL',
  SG: 'SIN',
  TH: 'BKK',
  JP: 'HND',
  KR: 'ICN',
  CN: 'PEK',
  US: 'JFK',
  CA: 'YYZ',
  AU: 'SYD',
  MA: 'CMN',
  TN: 'TUN',
  DZ: 'ALG',
  NG: 'LOS',
  KE: 'NBO',
  ZA: 'JNB',
  ET: 'ADD',
};

function isPrivateIp(ip: string): boolean {
  const clean = ip.trim().replace(/^::ffff:/, '');
  if (!clean || clean === '::1' || clean === '127.0.0.1' || clean === 'localhost') return true;
  if (clean.startsWith('10.') || clean.startsWith('192.168.') || clean.startsWith('169.254.')) return true;
  if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(clean)) return true;
  if (clean.startsWith('fc') || clean.startsWith('fd') || clean.startsWith('fe80:')) return true;
  return false;
}

function resolveAirportFromLocation(city?: string | null, countryCode?: string | null): string | null {
  if (city) {
    const normalizedCity = city.trim().toLowerCase();
    const mapped = CITY_TO_IATA[normalizedCity];
    if (mapped && findAirport(mapped)) return mapped;
  }
  if (countryCode) {
    const code = countryCode.trim().toUpperCase();
    const mapped = COUNTRY_TO_IATA[code];
    if (mapped && findAirport(mapped)) return mapped;
  }
  return null;
}

export async function GET(req: NextRequest) {
  try {
    // 1. Check proxy/CDN geolocation headers first (zero latency)
    const headerCity =
      req.headers.get('x-vercel-ip-city') ??
      req.headers.get('x-appengine-city') ??
      req.headers.get('cf-ipcity');
    const headerCountry =
      req.headers.get('cf-ipcountry') ??
      req.headers.get('x-vercel-ip-country') ??
      req.headers.get('x-appengine-country') ??
      req.headers.get('x-country-code');

    const decodedCity = headerCity ? decodeURIComponent(headerCity) : null;
    const fromHeaders = resolveAirportFromLocation(decodedCity, headerCountry);
    if (fromHeaders) {
      return NextResponse.json({ iata: fromHeaders, source: 'header' }, { status: 200 });
    }

    // 2. Fallback to lightweight IP geolocation for public client IPs
    const forwarded = req.headers.get('x-forwarded-for');
    const clientIp =
      forwarded?.split(',')[0]?.trim() ??
      req.headers.get('x-real-ip')?.trim() ??
      '';

    if (clientIp && !isPrivateIp(clientIp) && /^[0-9a-fA-F.:]+$/.test(clientIp)) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 1800);
      try {
        const res = await fetch(`https://ipwho.is/${encodeURIComponent(clientIp)}?fields=success,city,country_code`, {
          signal: controller.signal,
          cache: 'no-store',
        });
        if (res.ok) {
          const data = (await res.json()) as {
            success?: boolean;
            city?: string;
            country_code?: string;
          };
          if (data.success) {
            const mapped = resolveAirportFromLocation(data.city, data.country_code);
            if (mapped) {
              return NextResponse.json({ iata: mapped, source: 'ip' }, { status: 200 });
            }
          }
        }
      } catch {
        // Ignore network/timeout failures and fall back to JED
      } finally {
        clearTimeout(timeout);
      }
    }

    return NextResponse.json({ iata: DEFAULT_IATA, source: 'default' }, { status: 200 });
  } catch {
    return NextResponse.json({ iata: DEFAULT_IATA, source: 'default' }, { status: 200 });
  }
}
