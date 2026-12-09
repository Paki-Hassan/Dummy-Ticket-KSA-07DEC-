import { findAirport } from './airports';
import type { FlightSegment, TripType } from './booking';

export interface LiveFlightLayover {
  airportIata: string;
  airportCity: string;
  duration: string;
  durationMinutes?: number;
}

export interface LiveFlightLeg {
  direction: 'outbound' | 'return';
  originIata: string;
  originCity: string;
  destinationIata: string;
  destinationCity: string;
  departureDate: string;
  departureTime: string;
  arrivalDate: string;
  arrivalTime: string;
  dayOffset: number;
  duration: string;
  durationMinutes?: number;
  stops: number;
  airlineCode: string;
  airlineName: string;
  segments: FlightSegment[];
  layovers: LiveFlightLayover[];
}

export interface LiveFlightOffer {
  id: string;
  airlineName: string;
  airlineCode: string;
  stops: number;
  totalDuration: string;
  fareAmount?: string;
  fareCurrency?: string;
  segments: FlightSegment[];
  outboundLeg?: LiveFlightLeg;
  returnLeg?: LiveFlightLeg;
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

function cleanCityName(raw: string): string {
  const stripped = raw.replace(/\s*\([^)]*\)\s*$/, '').trim();
  return stripped.length > 0 ? stripped : raw.trim();
}

function formatMinutes(minutes?: number): string {
  if (typeof minutes !== 'number' || !Number.isFinite(minutes) || minutes <= 0) return '—';
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  if (h > 0 && m > 0) return `${h}h ${m}m`;
  if (h > 0) return `${h}h`;
  return `${m}m`;
}

function parseDurationMinutes(raw?: string, fallbackMinutes?: number): number | undefined {
  if (typeof fallbackMinutes === 'number' && Number.isFinite(fallbackMinutes) && fallbackMinutes > 0) {
    return Math.round(fallbackMinutes);
  }
  if (!raw) return undefined;
  const iso = /^PT(?:(\d+)H)?(?:(\d+)M)?/i.exec(raw.trim());
  if (iso) {
    const h = iso[1] ? parseInt(iso[1], 10) : 0;
    const m = iso[2] ? parseInt(iso[2], 10) : 0;
    const total = h * 60 + m;
    return total > 0 ? total : undefined;
  }
  const hm = /^(?:(\d+)h)?\s*(?:(\d+)m)?$/i.exec(raw.trim());
  if (hm && (hm[1] || hm[2])) {
    const h = hm[1] ? parseInt(hm[1], 10) : 0;
    const m = hm[2] ? parseInt(hm[2], 10) : 0;
    const total = h * 60 + m;
    return total > 0 ? total : undefined;
  }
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
  return formatMinutes(fallbackMinutes);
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

function computeDayOffset(startDate?: string, endDate?: string): number {
  if (!startDate || !endDate || startDate === endDate) return 0;
  const startMs = Date.parse(`${startDate}T00:00:00Z`);
  const endMs = Date.parse(`${endDate}T00:00:00Z`);
  if (Number.isNaN(startMs) || Number.isNaN(endMs)) return 0;
  return Math.max(0, Math.round((endMs - startMs) / (24 * 60 * 60 * 1000)));
}

function computeDiffMinutes(startIso?: string, endIso?: string): number | undefined {
  if (!startIso || !endIso) return undefined;
  const start = Date.parse(startIso);
  const end = Date.parse(endIso);
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) return undefined;
  return Math.round((end - start) / 60000);
}

function computeDiffDuration(depIso?: string, arrIso?: string): string {
  return formatMinutes(computeDiffMinutes(depIso, arrIso));
}

function extractAirportIata(val: unknown, fallback: string): { iata: string; city: string; terminal?: string } {
  if (typeof val === 'string' && val.trim().length >= 3) {
    const code = val.trim().toUpperCase().slice(0, 3);
    const found = findAirport(code);
    return { iata: code, city: cleanCityName(found?.city ?? code) };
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
    const city = cleanCityName(
      asString(rec.city_name) ??
        asString(rec.city) ??
        asString(asRecord(rec.city)?.name) ??
        found?.city ??
        code
    );
    const terminal = asString(rec.terminal);
    return { iata: code, city, terminal };
  }
  const found = findAirport(fallback);
  return { iata: fallback, city: cleanCityName(found?.city ?? fallback) };
}

interface ParsedSegmentMeta {
  segment: FlightSegment;
  depRaw?: string;
  arrRaw?: string;
  arrivalDate: string;
  layoverMinutesAfter?: number;
  durationMinutes?: number;
}

function parseSegmentWithMeta(
  rawSeg: unknown,
  fallbackOrigin: string,
  fallbackDest: string,
  fallbackDate: string
): ParsedSegmentMeta | null {
  const seg = asRecord(rawSeg);
  if (!seg) return null;

  const carrierObj =
    asRecord(seg.marketing_carrier) ??
    asRecord(seg.operating_carrier) ??
    asRecord(seg.carrier) ??
    asRecord(seg.airline);
  const carrierCode = (
    (typeof seg.airline === 'string' ? asString(seg.airline) : undefined) ??
    asString(carrierObj?.iata_code) ??
    asString(carrierObj?.code) ??
    (typeof seg.marketing_carrier === 'string' ? asString(seg.marketing_carrier) : undefined) ??
    (typeof seg.operating_carrier === 'string' ? asString(seg.operating_carrier) : undefined) ??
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
  const arr = extractDateAndTime(arrRaw, dep.date || fallbackDate);

  const durationMinutesRaw =
    typeof seg.duration_minutes === 'number'
      ? seg.duration_minutes
      : typeof seg.duration === 'number'
        ? seg.duration
        : undefined;
  const durationMinutes =
    parseDurationMinutes(typeof seg.duration === 'string' ? seg.duration : undefined, durationMinutesRaw) ??
    computeDiffMinutes(depRaw, arrRaw);
  const duration =
    formatIsoDuration(typeof seg.duration === 'string' ? seg.duration : undefined, durationMinutesRaw) !== '—'
      ? formatIsoDuration(typeof seg.duration === 'string' ? seg.duration : undefined, durationMinutesRaw)
      : computeDiffDuration(depRaw, arrRaw);

  const layoverMinutesAfter =
    typeof seg.layover_minutes === 'number' && Number.isFinite(seg.layover_minutes) && seg.layover_minutes > 0
      ? Math.round(seg.layover_minutes)
      : undefined;

  const aircraftObj = asRecord(seg.aircraft);
  const aircraft =
    asString(aircraftObj?.name) ??
    asString(seg.aircraft_name) ??
    (typeof seg.aircraft === 'string' ? seg.aircraft : undefined) ??
    'Commercial Jet';

  const cabinRaw =
    asString(seg.cabin_class_marketing_name) ??
    asString(seg.cabin_class) ??
    asString(seg.cabin);
  const cabin =
    !cabinRaw || /^economy/i.test(cabinRaw) ? 'Economy (Y-Class)' : cabinRaw;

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
    segment: {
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
    },
    depRaw,
    arrRaw,
    arrivalDate: arr.date || dep.date || fallbackDate,
    layoverMinutesAfter,
    durationMinutes,
  };
}

function buildLegFromSlice(
  slice: UnknownRecord,
  direction: 'outbound' | 'return',
  fallbackOrigin: string,
  fallbackDest: string,
  fallbackDate: string,
  fareCabin?: string
): LiveFlightLeg | null {
  const sliceSegs = asArray(slice.segments);
  const parsedMetas: ParsedSegmentMeta[] = [];

  if (sliceSegs.length > 0) {
    sliceSegs.forEach((s) => {
      const parsed = parseSegmentWithMeta(s, fallbackOrigin, fallbackDest, fallbackDate);
      if (parsed) {
        if (fareCabin && !/^economy/i.test(fareCabin) && parsed.segment.cabin === 'Economy (Y-Class)') {
          parsed.segment.cabin = fareCabin;
        }
        parsedMetas.push(parsed);
      }
    });
  } else {
    const parsed = parseSegmentWithMeta(slice, fallbackOrigin, fallbackDest, fallbackDate);
    if (parsed) {
      if (fareCabin && !/^economy/i.test(fareCabin) && parsed.segment.cabin === 'Economy (Y-Class)') {
        parsed.segment.cabin = fareCabin;
      }
      parsedMetas.push(parsed);
    }
  }

  if (parsedMetas.length === 0) return null;

  const stopInfos = asArray(slice.stop_infos).map(asRecord);
  const layovers: LiveFlightLayover[] = [];

  for (let i = 0; i < parsedMetas.length - 1; i++) {
    const prev = parsedMetas[i];
    const next = parsedMetas[i + 1];
    const stopInfo = stopInfos[i];

    const layoverMins =
      prev.layoverMinutesAfter ??
      (typeof stopInfo?.duration_minutes === 'number' ? Math.round(stopInfo.duration_minutes) : undefined) ??
      (typeof stopInfo?.layover_minutes === 'number' ? Math.round(stopInfo.layover_minutes) : undefined) ??
      computeDiffMinutes(prev.arrRaw, next.depRaw);

    const airportIata = prev.segment.destinationIata;
    const airportCity = cleanCityName(
      asString(stopInfo?.city) ??
        asString(stopInfo?.city_name) ??
        prev.segment.destinationCity ??
        airportIata
    );

    layovers.push({
      airportIata,
      airportCity,
      duration: formatMinutes(layoverMins),
      durationMinutes: layoverMins,
    });
  }

  const first = parsedMetas[0];
  const last = parsedMetas[parsedMetas.length - 1];
  const sliceDep = extractDateAndTime(asString(slice.departure_datetime), first.segment.departureDate);
  const sliceArr = extractDateAndTime(asString(slice.arrival_datetime), last.arrivalDate);

  const dMinRaw =
    typeof slice.duration_minutes === 'number'
      ? slice.duration_minutes
      : typeof slice.duration === 'number'
        ? slice.duration
        : undefined;
  const durationMinutes =
    parseDurationMinutes(typeof slice.duration === 'string' ? slice.duration : undefined, dMinRaw) ??
    computeDiffMinutes(first.depRaw, last.arrRaw) ??
    first.durationMinutes;
  const duration =
    formatIsoDuration(typeof slice.duration === 'string' ? slice.duration : undefined, durationMinutes) !== '—'
      ? formatIsoDuration(typeof slice.duration === 'string' ? slice.duration : undefined, durationMinutes)
      : first.segment.duration;

  const stops =
    typeof slice.stops === 'number' ? slice.stops : Math.max(0, parsedMetas.length - 1);

  const airlineCode = (
    asString(slice.airline) ??
    first.segment.airlineCode
  ).toUpperCase();
  const airlineName =
    asString(slice.airline_name) ??
    KNOWN_AIRLINES[airlineCode] ??
    first.segment.airlineName;

  const departureDate = first.segment.departureDate || sliceDep.date || fallbackDate;
  const arrivalDate = last.arrivalDate || sliceArr.date || departureDate;

  return {
    direction,
    originIata: first.segment.originIata,
    originCity: cleanCityName(first.segment.originCity),
    destinationIata: last.segment.destinationIata,
    destinationCity: cleanCityName(last.segment.destinationCity),
    departureDate,
    departureTime: first.segment.departureTime !== '--:--' ? first.segment.departureTime : sliceDep.time,
    arrivalDate,
    arrivalTime: last.segment.arrivalTime !== '--:--' ? last.segment.arrivalTime : sliceArr.time,
    dayOffset: computeDayOffset(departureDate, arrivalDate),
    duration,
    durationMinutes,
    stops,
    airlineCode,
    airlineName,
    segments: parsedMetas.map((m) => m.segment),
    layovers,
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

  interface ScoredOffer {
    offer: LiveFlightOffer;
    sortStops: number;
    sortMinutes: number;
  }

  const seenSignatures = new Set<string>();
  const scored: ScoredOffer[] = [];

  rawList.slice(0, 200).forEach((item, idx) => {
    const rec = asRecord(item);
    if (!rec) return;

    const firstFare = asRecord(asArray(rec.fares)[0]);
    const fareCabinRaw = asString(firstFare?.cabin_class);
    const fareCabin = fareCabinRaw
      ? fareCabinRaw.charAt(0).toUpperCase() + fareCabinRaw.slice(1).toLowerCase()
      : undefined;

    const directionalSlices: UnknownRecord[] = [];
    const outboundRec = asRecord(rec.outbound);
    if (outboundRec) {
      directionalSlices.push(outboundRec);
      const inboundRec =
        asRecord(rec.inbound) ??
        asRecord(rec.return) ??
        asRecord(rec.return_leg) ??
        asRecord(rec.return_flight);
      if (inboundRec) directionalSlices.push(inboundRec);
      asArray(rec.additional_legs).forEach((leg) => {
        const legRec = asRecord(leg);
        if (legRec) directionalSlices.push(legRec);
      });
    } else if (asArray(rec.slices).length > 0) {
      asArray(rec.slices).forEach((s) => {
        const sRec = asRecord(s);
        if (sRec) directionalSlices.push(sRec);
      });
    } else if (asArray(rec.legs).length > 0) {
      asArray(rec.legs).forEach((s) => {
        const sRec = asRecord(s);
        if (sRec) directionalSlices.push(sRec);
      });
    }

    let outboundLeg: LiveFlightLeg | undefined;
    let returnLeg: LiveFlightLeg | undefined;
    const segments: FlightSegment[] = [];

    if (directionalSlices.length > 0) {
      const builtOut = buildLegFromSlice(
        directionalSlices[0],
        'outbound',
        query.origin,
        query.destination,
        query.departureDate,
        fareCabin
      );
      if (builtOut) {
        outboundLeg = builtOut;
        segments.push(...builtOut.segments);
      }
      if (directionalSlices.length > 1) {
        const builtRet = buildLegFromSlice(
          directionalSlices[1],
          'return',
          query.destination,
          query.origin,
          query.returnDate ?? query.departureDate,
          fareCabin
        );
        if (builtRet) {
          returnLeg = builtRet;
          segments.push(...builtRet.segments);
        }
      }
      for (let i = 2; i < directionalSlices.length; i++) {
        const extra = buildLegFromSlice(
          directionalSlices[i],
          'return',
          query.destination,
          query.origin,
          query.returnDate ?? query.departureDate,
          fareCabin
        );
        if (extra) segments.push(...extra.segments);
      }
    } else {
      const builtSingle = buildLegFromSlice(
        rec,
        'outbound',
        query.origin,
        query.destination,
        query.departureDate,
        fareCabin
      );
      if (builtSingle) {
        outboundLeg = builtSingle;
        segments.push(...builtSingle.segments);
      }
    }

    if (segments.length === 0) return;

    // Deduplicate identical itineraries (same flight numbers and departure times)
    const signature = segments
      .map((s) => `${s.flightNumber}@${s.departureDate}T${s.departureTime}`)
      .join('|');
    if (seenSignatures.has(signature)) return;
    seenSignatures.add(signature);

    const totalPriceObj = asRecord(firstFare?.total_price);
    const priceObj = asRecord(rec.price);
    const fareAmount =
      asString(totalPriceObj?.display) ??
      asString(rec.total_amount) ??
      asString(priceObj?.total) ??
      asString(priceObj?.amount) ??
      asString(rec.amount);
    const fareCurrency = (
      asString(totalPriceObj?.currency) ??
      asString(rec.total_currency) ??
      asString(priceObj?.currency) ??
      asString(rec.currency) ??
      'USD'
    ).toUpperCase();

    const maxStops = Math.max(
      outboundLeg?.stops ?? 0,
      returnLeg?.stops ?? 0
    );
    const ownerObj = asRecord(rec.owner);
    const airlineCode = (
      outboundLeg?.airlineCode ??
      asString(ownerObj?.iata_code) ??
      segments[0].airlineCode
    ).toUpperCase();
    const airlineName =
      outboundLeg?.airlineName ??
      asString(ownerObj?.name) ??
      KNOWN_AIRLINES[airlineCode] ??
      segments[0].airlineName;

    const totalMinutes =
      (outboundLeg?.durationMinutes ?? 0) + (returnLeg?.durationMinutes ?? 0) ||
      (typeof rec.total_duration_minutes === 'number' ? rec.total_duration_minutes : 99999);

    scored.push({
      offer: {
        id: asString(rec.offer_id) ?? asString(rec.id) ?? `jinko-${idx + 1}`,
        airlineName,
        airlineCode,
        stops: outboundLeg?.stops ?? maxStops,
        totalDuration: outboundLeg?.duration ?? segments[0].duration,
        fareAmount,
        fareCurrency: fareAmount ? fareCurrency : undefined,
        segments,
        outboundLeg,
        returnLeg,
        source,
      },
      sortStops: maxStops,
      sortMinutes: totalMinutes,
    });
  });

  // Sort by fewest stops first, then shortest total flight duration
  scored.sort((a, b) => {
    if (a.sortStops !== b.sortStops) return a.sortStops - b.sortStops;
    return a.sortMinutes - b.sortMinutes;
  });

  // Pick max 3 options, preferring Saudia (SV), Qatar Airways (QR), and Emirates (EK)
  // before filling remaining slots with other distinct airlines.
  const MAX_OPTIONS = 3;
  const PREFERRED_AIRLINES = ['SV', 'QR', 'EK'] as const;
  const ordered: LiveFlightOffer[] = [];
  const usedIds = new Set<string>();
  const seenAirlines = new Set<string>();

  for (const preferredCode of PREFERRED_AIRLINES) {
    if (ordered.length >= MAX_OPTIONS) break;
    const match = scored.find(
      (entry) => entry.offer.airlineCode === preferredCode && !usedIds.has(entry.offer.id)
    );
    if (match) {
      ordered.push(match.offer);
      usedIds.add(match.offer.id);
      seenAirlines.add(match.offer.airlineCode);
    }
  }

  for (const entry of scored) {
    if (ordered.length >= MAX_OPTIONS) break;
    if (!seenAirlines.has(entry.offer.airlineCode) && !usedIds.has(entry.offer.id)) {
      ordered.push(entry.offer);
      usedIds.add(entry.offer.id);
      seenAirlines.add(entry.offer.airlineCode);
    }
  }

  for (const entry of scored) {
    if (ordered.length >= MAX_OPTIONS) break;
    if (!usedIds.has(entry.offer.id)) {
      ordered.push(entry.offer);
      usedIds.add(entry.offer.id);
    }
  }

  return ordered;
}

function sanitizeApiKey(raw?: string): string | null {
  if (!raw) return null;
  let cleaned = raw
    .replace(/[\r\n\t]+/g, '')
    .trim()
    .replace(/^['"]|['"]$/g, '')
    .trim();
  cleaned = cleaned.replace(/^(?:x-api-key\s*:\s*|bearer\s+)/i, '').trim();
  return cleaned.length > 0 ? cleaned : null;
}

function normalizeBaseUrl(raw: string | undefined, isSandbox: boolean): string {
  const fallback = isSandbox ? 'https://api.sandbox.gojinko.com' : 'https://api.gojinko.com';
  if (!raw) return fallback;
  let cleaned = raw.replace(/[\r\n\t]+/g, '').trim().replace(/^['"]|['"]$/g, '').trim();
  if (!cleaned || /^jnk_/i.test(cleaned)) return fallback;
  if (!/^https?:\/\//i.test(cleaned)) {
    cleaned = `https://${cleaned}`;
  }
  try {
    const parsed = new URL(cleaned);
    if (!parsed.hostname.includes('.')) return fallback;
    return parsed.origin;
  } catch {
    return fallback;
  }
}

export function resolveGojinkoConfig(): {
  apiKey: string | null;
  baseUrl: string;
  environment: 'sandbox' | 'production';
} {
  const apiKey =
    sanitizeApiKey(process.env.GOJINKO_API_KEY) ||
    sanitizeApiKey(process.env.JINKO_API_KEY);

  const isSandbox = apiKey?.startsWith('jnk_sandbox_') ?? false;
  const baseUrl = normalizeBaseUrl(process.env.GOJINKO_BASE_URL, isSandbox);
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

  // Ensure API key contains only valid HTTP header ASCII characters
  if (/[^\x21-\x7E]/.test(apiKey)) {
    throw new GojinkoApiError(
      'GOJINKO_API_KEY contains invalid characters or spaces. Please re-paste only the key value in AI Studio Secrets.',
      400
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
    const timeout = setTimeout(() => controller.abort(), 20000);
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
        const nestedErr = asRecord(errRec?.error);
        const msg =
          asString(nestedErr?.message) ??
          asString(errRec?.message) ??
          asString(errRec?.error) ??
          asString(errRec?.detail) ??
          `Gojinko returned HTTP ${res.status}`;
        if (res.status === 401 || res.status === 403) {
          throw new GojinkoApiError(`Gojinko auth error: ${msg}`, res.status);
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
        lastError = new GojinkoApiError(
          'Unable to reach Gojinko flight availability API. Please try again.',
          502
        );
      }
    } finally {
      clearTimeout(timeout);
    }
  }

  throw lastError ?? new GojinkoApiError('No flight availability data returned from Gojinko.', 502);
}

export interface HotelSearchQuery {
  city: string;
  checkInDate: string;
  checkOutDate: string;
  adults?: number;
  children?: number;
}

export interface LiveHotelOffer {
  id: string;
  hotelName: string;
  city: string;
  address: string;
  roomType: string;
  checkInDate: string;
  checkOutDate: string;
  nights: number;
  rating?: number;
  reviewCount?: number;
  cancellationPolicy: string;
  fareAmount?: string;
  fareCurrency?: string;
}

export interface HotelAvailabilityResult {
  hotels: LiveHotelOffer[];
  environment: 'sandbox' | 'production';
}

function computeNightsCount(checkInDate: string, checkOutDate: string): number {
  const start = Date.parse(`${checkInDate}T00:00:00Z`);
  const end = Date.parse(`${checkOutDate}T00:00:00Z`);
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) return 1;
  return Math.max(1, Math.round((end - start) / (24 * 60 * 60 * 1000)));
}

function normalizeGojinkoHotels(
  payload: unknown,
  query: HotelSearchQuery
): LiveHotelOffer[] {
  const root = asRecord(payload);
  const rawList =
    asArray(root?.hotels).length > 0
      ? asArray(root?.hotels)
      : asArray(root?.results).length > 0
        ? asArray(root?.results)
        : asArray(root?.offers).length > 0
          ? asArray(root?.offers)
          : asArray(asRecord(root?.data)?.hotels).length > 0
            ? asArray(asRecord(root?.data)?.hotels)
            : asArray(asRecord(root?.data)?.results).length > 0
              ? asArray(asRecord(root?.data)?.results)
              : asArray(root?.data).length > 0
                ? asArray(root?.data)
                : Array.isArray(payload)
                  ? payload
                  : [];

  const nights = computeNightsCount(query.checkInDate, query.checkOutDate);
  const seenNames = new Set<string>();
  const hotels: LiveHotelOffer[] = [];

  for (let idx = 0; idx < rawList.length && hotels.length < 3; idx++) {
    const rec = asRecord(rawList[idx]);
    if (!rec) continue;

    const hotelObj = asRecord(rec.hotel) ?? rec;
    const hotelName =
      asString(hotelObj.name) ??
      asString(hotelObj.hotel_name) ??
      asString(rec.name) ??
      asString(rec.title);
    if (!hotelName) continue;

    const normalizedKey = hotelName.toLowerCase();
    if (seenNames.has(normalizedKey)) continue;
    seenNames.add(normalizedKey);

    const addressObj = asRecord(hotelObj.address) ?? asRecord(hotelObj.location);
    const street =
      asString(addressObj?.street) ??
      asString(addressObj?.line1) ??
      asString(addressObj?.address_line) ??
      asString(hotelObj.address_line);
    const areaCity =
      asString(addressObj?.city) ??
      asString(hotelObj.city) ??
      query.city;
    const countryName =
      asString(addressObj?.country) ?? asString(hotelObj.country);
    const address =
      typeof hotelObj.address === 'string' && hotelObj.address.trim()
        ? hotelObj.address.trim()
        : [street, areaCity, countryName].filter(Boolean).join(', ') || `${query.city} City Center`;

    const firstRoom = asRecord(asArray(rec.rooms)[0]) ?? asRecord(asArray(hotelObj.rooms)[0]);
    const firstOffer = asRecord(asArray(rec.offers)[0]);
    const firstRate = asRecord(asArray(firstOffer?.room_rates)[0]);

    const roomType =
      asString(firstRoom?.name) ??
      asString(firstRoom?.room_name) ??
      asString(firstRate?.room_name) ??
      asString(rec.room_type) ??
      'Standard Double / Twin Room';

    const cancellationPolicy =
      asString(firstOffer?.cancellation_policy) ??
      asString(firstRate?.cancellation_policy) ??
      asString(rec.cancellation_policy) ??
      'Free Cancellation (Visa Hold Eligible)';

    const rawRating =
      typeof hotelObj.rating === 'number'
        ? hotelObj.rating
        : typeof hotelObj.star_rating === 'number'
          ? hotelObj.star_rating
          : typeof rec.rating === 'number'
            ? rec.rating
            : undefined;
    const reviewCount =
      typeof hotelObj.review_count === 'number'
        ? hotelObj.review_count
        : typeof rec.review_count === 'number'
          ? rec.review_count
          : undefined;

    const priceObj =
      asRecord(firstOffer?.total_price) ??
      asRecord(firstOffer?.price) ??
      asRecord(rec.price);
    const fareAmount =
      asString(priceObj?.display) ??
      asString(priceObj?.amount) ??
      asString(priceObj?.total) ??
      asString(rec.total_price);
    const fareCurrency = (
      asString(priceObj?.currency) ??
      asString(rec.currency) ??
      'SAR'
    ).toUpperCase();

    hotels.push({
      id: asString(hotelObj.id) ?? asString(rec.hotel_id) ?? `hotel-${idx + 1}`,
      hotelName,
      city: areaCity || query.city,
      address,
      roomType,
      checkInDate: query.checkInDate,
      checkOutDate: query.checkOutDate,
      nights,
      rating: rawRating,
      reviewCount,
      cancellationPolicy,
      fareAmount,
      fareCurrency: fareAmount ? fareCurrency : undefined,
    });
  }

  return hotels;
}

export async function searchGojinkoHotels(
  query: HotelSearchQuery
): Promise<HotelAvailabilityResult> {
  const { apiKey, baseUrl, environment } = resolveGojinkoConfig();
  if (!apiKey) {
    throw new GojinkoApiError(
      'GOJINKO_API_KEY is not configured in server environment variables.',
      503
    );
  }
  if (/[^\x21-\x7E]/.test(apiKey)) {
    throw new GojinkoApiError(
      'GOJINKO_API_KEY contains invalid characters or spaces. Please re-paste only the key value in AI Studio Secrets.',
      400
    );
  }

  const occupancy: Record<string, unknown> = {
    adults: Math.max(1, query.adults ?? 1),
  };
  if (query.children && query.children > 0) {
    occupancy.children = query.children;
  }

  const body = {
    query: query.city.trim(),
    checkin: query.checkInDate,
    checkout: query.checkOutDate,
    occupancies: [occupancy],
    guest_nationality: 'SA',
    currency: 'SAR',
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);

  try {
    const res = await fetch(`${baseUrl}/v1/hotel_search`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': apiKey,
        Accept: 'application/json',
      },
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
      const nestedErr = asRecord(errRec?.error);
      const msg =
        asString(nestedErr?.message) ??
        asString(errRec?.message) ??
        asString(errRec?.error) ??
        asString(errRec?.detail) ??
        `Gojinko returned HTTP ${res.status}`;
      throw new GojinkoApiError(msg, res.status);
    }

    const hotels = normalizeGojinkoHotels(parsed, query);
    return { hotels, environment };
  } catch (err) {
    if (err instanceof GojinkoApiError) throw err;
    if (err instanceof Error && err.name === 'AbortError') {
      throw new GojinkoApiError('Gojinko hotel search request timed out.', 504);
    }
    throw new GojinkoApiError(
      'Unable to reach Gojinko hotel availability API. Please try again.',
      502
    );
  } finally {
    clearTimeout(timeout);
  }
}

export class GojinkoApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'GojinkoApiError';
    this.status = status;
  }
}
