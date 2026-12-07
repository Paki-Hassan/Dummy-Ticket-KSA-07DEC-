import { findAirport } from './airports';
import type { FlightSegment, TripType } from './booking';

export interface LiveFlightOffer {
  id: string;
  airlineName: string;
  airlineCode: string;
  stops: number;
  totalDuration: string;
  fareAmount?: string;
  fareCurrency?: string;
  segments: FlightSegment[];
  source: 'flight_search' | 'flight_schedule';
}

export interface AvailabilityQuery {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  tripType: TripType;
  maxStops?: number;
}

export interface AvailabilityResult {
  flights: LiveFlightOffer[];
  source: 'flight_search' | 'flight_schedule';
  environment: 'sandbox' | 'production';
}

const KNOWN_AIRLINES: Record<string, string> = {
  SV: 'Saudia',
  XY: 'flynas',
  F3: 'flyadeal',
  RX: 'Riyadh Air',
  EK: 'Emirates',
  EY: 'Etihad Airways',
  QR: 'Qatar Airways',
  GF: 'Gulf Air',
  KU: 'Kuwait Airways',
  WY: 'Oman Air',
  TK: 'Turkish Airlines',
  LH: 'Lufthansa',
  BA: 'British Airways',
  AF: 'Air France',
  KL: 'KLM',
  MS: 'EgyptAir',
  RJ: 'Royal Jordanian',
  ME: 'Middle East Airlines',
  PK: 'Pakistan International Airlines',
  AI: 'Air India',
  ZZ: 'Jinko Test Air',
};

type UnknownRecord = Record<string, unknown>;

function asRecord(val: unknown): UnknownRecord | null {
  return val && typeof val === 'object' && !Array.isArray(val) ? (val as UnknownRecord) : null;
}

function asArray(val: unknown): unknown[] {
  return Array.isArray(val) ? val : [];
}

function asString(val: unknown): string | undefined {
  if (typeof val === 'string' && val.trim().length > 0) return val.trim();
  if (typeof val === 'number' && Number.isFinite(val)) return String(val);
  return undefined;
}

function formatIsoDuration(raw?: string, fallbackMinutes?: number): string {
  if (raw) {
    const match = /^PT(?:(\d+)H)?(?:(\d+)M)?/i.exec(raw.trim());
    if (match) {
      const h = match[1] ? parseInt(match[1], 10) : 0;
      const m = match[2] ? parseInt(match[2], 10) : 0;
      if (h > 0 && m > 0) return `${h}h ${m}m`;
      if (h > 0) return `${h}h`;
      if (m > 0) return `${m}m`;
    }
    if (/^\d+h/i.test(raw.trim()) || /^\d+m/i.test(raw.trim())) {
      return raw.trim();
    }
  }
  if (typeof fallbackMinutes === 'number' && Number.isFinite(fallbackMinutes) && fallbackMinutes > 0) {
    const h = Math.floor(fallbackMinutes / 60);
    const m = Math.round(fallbackMinutes % 60);
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
  }
  return '—';
}

function extractDateAndTime(raw?: string, fallbackDate = ''): { date: string; time: string } {
  if (!raw) return { date: fallbackDate, time: '--:--' };
  const isoMatch = /^(\d{4}-\d{2}-\d{2})[T\s](\d{2}:\d{2})/.exec(raw);
  if (isoMatch) {
    return { date: isoMatch[1], time: isoMatch[2] };
  }
  const timeMatch = /(\d{2}:\d{2})/.exec(raw);
  return {
    date: /^\d{4}-\d{2}-\d{2}/.test(raw) ? raw.slice(0, 10) : fallbackDate,
    time: timeMatch ? timeMatch[1] : '--:--',
  };
}

function computeDiffDuration(depIso?: string, arrIso?: string): string {
  if (!depIso || !arrIso) return '—';
  const dep = Date.parse(depIso);
  const arr = Date.parse(arrIso);
  if (Number.isNaN(dep) || Number.isNaN(arr) || arr <= dep) return '—';
  const totalMin = Math.round((arr - dep) / 60000);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

function extractAirportIata(val: unknown, fallback: string): { iata: string; city: string; terminal?: string } {
  if (typeof val === 'string' && val.trim().length >= 3) {
    const code = val.trim().toUpperCase().slice(0, 3);
    const found = findAirport(code);
    return { iata: code, city: found?.city ?? code };
  }
  const rec = asRecord(val);
  if (rec) {
    const code = (
      asString(rec.iata_code) ??
      asString(rec.iata) ??
      asString(rec.code) ??
      asString(rec.airport_code) ??
      fallback
    )
      .toUpperCase()
      .slice(0, 3);
    const found = findAirport(code);
    const city =
      asString(rec.city_name) ??
      asString(rec.city) ??
      asString(asRecord(rec.city)?.name) ??
      found?.city ??
      code;
    const terminal = asString(rec.terminal);
    return { iata: code, city, terminal };
  }
  const found = findAirport(fallback);
  return { iata: fallback, city: found?.city ?? fallback };
}

function parseSegment(rawSeg: unknown, fallbackOrigin: string, fallbackDest: string, fallbackDate: string): FlightSegment | null {
  const seg = asRecord(rawSeg);
  if (!seg) return null;

  const carrierObj = asRecord(seg.marketing_carrier) ?? asRecord(seg.operating_carrier) ?? asRecord(seg.carrier) ?? asRecord(seg.airline);
  const carrierCode = (
    asString(carrierObj?.iata_code) ??
    asString(carrierObj?.code) ??
    (typeof seg.marketing_carrier === 'string' ? seg.marketing_carrier : undefined) ??
    asString(seg.carrier_code) ??
    asString(seg.airline_code) ??
    'SV'
  ).toUpperCase();

  const airlineName =
    asString(carrierObj?.name) ??
    asString(seg.airline_name) ??
    asString(seg.carrier_name) ??
    KNOWN_AIRLINES[carrierCode] ??
    carrierCode;

  const rawFlightNum =
    asString(seg.marketing_carrier_flight_number) ??
    asString(seg.flight_number) ??
    asString(seg.number) ??
    '';

  const flightNumber = rawFlightNum
    ? rawFlightNum.toUpperCase().startsWith(carrierCode)
      ? rawFlightNum.toUpperCase()
      : `${carrierCode}${rawFlightNum}`
    : `${carrierCode}---`;

  const originInfo = extractAirportIata(
    seg.origin ?? seg.departure_airport ?? seg.from ?? asRecord(seg.departure)?.airport,
    fallbackOrigin
  );
  const destInfo = extractAirportIata(
    seg.destination ?? seg.arrival_airport ?? seg.to ?? asRecord(seg.arrival)?.airport,
    fallbackDest
  );

  const depRaw =
    asString(seg.departing_at) ??
    asString(seg.departure_time) ??
    asString(seg.departure_at) ??
    asString(asRecord(seg.departure)?.at) ??
    asString(asRecord(seg.departure)?.time);
  const arrRaw =
    asString(seg.arriving_at) ??
    asString(seg.arrival_time) ??
    asString(seg.arrival_at) ??
    asString(asRecord(seg.arrival)?.at) ??
    asString(asRecord(seg.arrival)?.time);

  const dep = extractDateAndTime(depRaw, fallbackDate);
  const arr = extractDateAndTime(arrRaw, fallbackDate);

  const durationMinutes =
    typeof seg.duration_minutes === 'number'
      ? seg.duration_minutes
      : typeof seg.duration === 'number'
        ? seg.duration
        : undefined;
  const duration =
    formatIsoDuration(typeof seg.duration === 'string' ? seg.duration : undefined, durationMinutes) !== '—'
      ? formatIsoDuration(typeof seg.duration === 'string' ? seg.duration : undefined, durationMinutes)
      : computeDiffDuration(depRaw, arrRaw);

  const aircraftObj = asRecord(seg.aircraft);
  const aircraft =
    asString(aircraftObj?.name) ??
    asString(seg.aircraft_name) ??
    (typeof seg.aircraft === 'string' ? seg.aircraft : undefined) ??
    'Commercial Jet';

  const cabin =
    asString(seg.cabin_class_marketing_name) ??
    asString(seg.cabin_class) ??
    asString(seg.cabin) ??
    'Economy (Y)';

  const depTerminal =
    asString(seg.origin_terminal) ??
    asString(seg.departure_terminal) ??
    originInfo.terminal ??
    'Main Terminal';
  const arrTerminal =
    asString(seg.destination_terminal) ??
    asString(seg.arrival_terminal) ??
    destInfo.terminal ??
    'Main Terminal';

  return {
    airlineName,
    airlineCode: carrierCode,
    flightNumber,
    aircraft,
    originIata: originInfo.iata,
    originCity: originInfo.city,
    destinationIata: destInfo.iata,
    destinationCity: destInfo.city,
    departureDate: dep.date || fallbackDate,
    departureTime: dep.time,
    arrivalTime: arr.time,
    duration,
    cabin,
    bookingClass: 'Confirmed Hold (HK)',
    terminalDeparture: depTerminal.toLowerCase().includes('terminal') ? depTerminal : `Terminal ${depTerminal}`,
    terminalArrival: arrTerminal.toLowerCase().includes('terminal') ? arrTerminal : `Terminal ${arrTerminal}`,
  };
}

function normalizeGojinkoOffers(
  payload: unknown,
  query: AvailabilityQuery,
  source: 'flight_search' | 'flight_schedule'
): LiveFlightOffer[] {
  const root = asRecord(payload);
  const rawList =
    asArray(root?.offers).length > 0
      ? asArray(root?.offers)
      : asArray(root?.itineraries).length > 0
        ? asArray(root?.itineraries)
        : asArray(root?.flights).length > 0
          ? asArray(root?.flights)
          : asArray(root?.results).length > 0
            ? asArray(root?.results)
            : asArray(asRecord(root?.data)?.offers).length > 0
              ? asArray(asRecord(root?.data)?.offers)
              : asArray(asRecord(root?.data)?.flights).length > 0
                ? asArray(asRecord(root?.data)?.flights)
                : asArray(root?.data).length > 0
                  ? asArray(root?.data)
                  : asArray(root?.schedules).length > 0
                    ? asArray(root?.schedules)
                    : Array.isArray(payload)
                      ? payload
                      : [];

  const normalized: LiveFlightOffer[] = [];

  rawList.slice(0, 12).forEach((item, idx) => {
    const rec = asRecord(item);
    if (!rec) return;

    const slices = asArray(rec.slices).length > 0 ? asArray(rec.slices) : asArray(rec.legs);
    const segments: FlightSegment[] = [];
    let maxSliceStops = 0;
    let firstSliceDuration = '—';

    if (slices.length > 0) {
      slices.forEach((rawSlice, sIdx) => {
        const slice = asRecord(rawSlice);
        if (!slice) return;
        const sliceDate = sIdx === 0 ? query.departureDate : (query.returnDate ?? query.departureDate);
        const sliceOrigin = sIdx === 0 ? query.origin : query.destination;
        const sliceDest = sIdx === 0 ? query.destination : query.origin;

        const sliceSegs = asArray(slice.segments);
        if (sliceSegs.length > 0) {
          maxSliceStops = Math.max(maxSliceStops, sliceSegs.length - 1);
          sliceSegs.forEach((s) => {
            const parsed = parseSegment(s, sliceOrigin, sliceDest, sliceDate);
            if (parsed) segments.push(parsed);
          });
        } else {
          const parsed = parseSegment(slice, sliceOrigin, sliceDest, sliceDate);
          if (parsed) segments.push(parsed);
        }

        if (sIdx === 0) {
          const dMin =
            typeof slice.duration_minutes === 'number'
              ? slice.duration_minutes
              : typeof slice.duration === 'number'
                ? slice.duration
                : undefined;
          firstSliceDuration = formatIsoDuration(
            typeof slice.duration === 'string' ? slice.duration : undefined,
            dMin
          );
        }
      });
    } else if (asArray(rec.segments).length > 0) {
      const segs = asArray(rec.segments);
      maxSliceStops = Math.max(0, segs.length - 1);
      segs.forEach((s) => {
        const parsed = parseSegment(s, query.origin, query.destination, query.departureDate);
        if (parsed) segments.push(parsed);
      });
    } else {
      const parsed = parseSegment(rec, query.origin, query.destination, query.departureDate);
      if (parsed) segments.push(parsed);
    }

    if (segments.length === 0) return;

    const priceObj = asRecord(rec.price);
    const fareAmount =
      asString(rec.total_amount) ??
      asString(priceObj?.total) ??
      asString(priceObj?.amount) ??
      asString(rec.amount);
    const fareCurrency = (
      asString(rec.total_currency) ??
      asString(priceObj?.currency) ??
      asString(rec.currency) ??
      'USD'
    ).toUpperCase();

    const stopsField = typeof rec.stops === 'number' ? rec.stops : maxSliceStops;
    const ownerObj = asRecord(rec.owner);
    const airlineCode = (asString(ownerObj?.iata_code) ?? segments[0].airlineCode).toUpperCase();
    const airlineName =
      asString(ownerObj?.name) ?? KNOWN_AIRLINES[airlineCode] ?? segments[0].airlineName;

    normalized.push({
      id: asString(rec.id) ?? asString(rec.offer_id) ?? `jinko-${idx + 1}`,
      airlineName,
      airlineCode,
      stops: stopsField,
      totalDuration: firstSliceDuration !== '—' ? firstSliceDuration : segments[0].duration,
      fareAmount,
      fareCurrency: fareAmount ? fareCurrency : undefined,
      segments,
      source,
    });
  });

  return normalized;
}

export function resolveGojinkoConfig(): {
  apiKey: string | null;
  baseUrl: string;
  environment: 'sandbox' | 'production';
} {
  const apiKey =
    process.env.GOJINKO_API_KEY?.trim() ||
    process.env.JINKO_API_KEY?.trim() ||
    null;

  const isSandbox = apiKey?.startsWith('jnk_sandbox_') ?? false;
  const customBase = process.env.GOJINKO_BASE_URL?.trim().replace(/\/+$/, '');
  const baseUrl = customBase || (isSandbox ? 'https://api.sandbox.gojinko.com' : 'https://api.gojinko.com');
  const environment =
    baseUrl.includes('sandbox') || isSandbox ? 'sandbox' : 'production';

  return { apiKey, baseUrl, environment };
}

export async function searchGojinkoAvailability(
  query: AvailabilityQuery
): Promise<AvailabilityResult> {
  const { apiKey, baseUrl, environment } = resolveGojinkoConfig();
  if (!apiKey) {
    throw new GojinkoApiError(
      'GOJINKO_API_KEY is not configured in server environment variables.',
      503
    );
  }

  const body: Record<string, unknown> = {
    origin: query.origin.toUpperCase(),
    destination: query.destination.toUpperCase(),
    trip_type: query.tripType === 'round-trip' ? 'roundtrip' : 'oneway',
    departure_date: query.departureDate,
  };
  if (query.tripType === 'round-trip' && query.returnDate) {
    body.return_date = query.returnDate;
  }
  if (typeof query.maxStops === 'number' && query.maxStops >= 0) {
    body.max_stops = query.maxStops;
  }

  const headers = {
    'Content-Type': 'application/json',
    'X-API-Key': apiKey,
    Accept: 'application/json',
  };

  // Try live flight_search first, then fall back to flight_schedule if empty or unavailable
  const endpoints: Array<{ path: string; source: 'flight_search' | 'flight_schedule' }> = [
    { path: '/v1/flight_search', source: 'flight_search' },
    { path: '/v1/flight_schedule', source: 'flight_schedule' },
  ];

  let lastError: GojinkoApiError | null = null;

  for (const ep of endpoints) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 18000);
    try {
      const res = await fetch(`${baseUrl}${ep.path}`, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
        signal: controller.signal,
        cache: 'no-store',
      });

      const text = await res.text();
      let parsed: unknown = null;
      try {
        parsed = text ? JSON.parse(text) : null;
      } catch {
        parsed = null;
      }

      if (!res.ok) {
        const errRec = asRecord(parsed);
        const msg =
          asString(errRec?.message) ??
          asString(errRec?.error) ??
          asString(errRec?.detail) ??
          `Gojinko returned HTTP ${res.status}`;
        if (res.status === 401 || res.status === 403) {
          throw new GojinkoApiError(`Authentication failed with Gojinko: ${msg}`, res.status);
        }
        lastError = new GojinkoApiError(msg, res.status);
        continue;
      }

      const flights = normalizeGojinkoOffers(parsed, query, ep.source);
      if (flights.length > 0 || ep.source === 'flight_schedule') {
        return { flights, source: ep.source, environment };
      }
    } catch (err) {
      if (err instanceof GojinkoApiError) {
        if (err.status === 401 || err.status === 403) throw err;
        lastError = err;
      } else if (err instanceof Error && err.name === 'AbortError') {
        lastError = new GojinkoApiError('Gojinko flight availability request timed out.', 504);
      } else {
        lastError = new GojinkoApiError('Unable to reach Gojinko flight availability API.', 502);
      }
    } finally {
      clearTimeout(timeout);
    }
  }

  throw lastError ?? new GojinkoApiError('No flight availability data returned from Gojinko.', 502);
}

export class GojinkoApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'GojinkoApiError';
    this.status = status;
  }
}
