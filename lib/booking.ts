import { findAirport } from './airports';
import { SHARED_INSURANCE_PLANS } from './visa-pages';

export type TripType = 'one-way' | 'round-trip';
export type DeliveryMode = 'instant' | 'scheduled';
export type PassengerTitle = 'Mr' | 'Ms' | 'Mrs' | 'Mstr' | 'Miss';
export type PassengerType = 'adult' | 'child' | 'infant';
export type TicketValidityDays = 2 | 7 | 14;
export type BookingTier = 'instant' | 'live-pnr' | 'scheduled';

export interface PassengerDetail {
  type: PassengerType;
  title: PassengerTitle;
  firstName: string;
  lastName: string;
}

export interface HotelReservationInput {
  hotelName?: string;
  city: string;
  address?: string;
  roomType?: string;
  checkInDate: string;
  checkOutDate: string;
  rating?: number;
  cancellationPolicy?: string;
}

export interface HotelReservationDetail {
  confirmationCode: string;
  hotelName: string;
  city: string;
  address: string;
  roomType: string;
  checkInDate: string;
  checkOutDate: string;
  nights: number;
  rating?: number;
  cancellationPolicy: string;
}

export interface InsuranceSelectionDetail {
  policyNumber: string;
  planId: string;
  planName: string;
  planNameAr: string;
  coverageAmount: string;
  coverageAmountAr: string;
  startDate: string;
  endDate: string;
  totalSar: number;
}

export interface BookingInput {
  tripType: TripType;
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  passengerTitle: PassengerTitle;
  firstName: string;
  lastName: string;
  passengers?: PassengerDetail[];
  email: string;
  phone?: string;
  deliveryMode: DeliveryMode;
  bookingTier?: BookingTier;
  scheduledDate?: string;
  flexibleCorrection: boolean;
  extendedValidity: boolean;
  validityDays?: TicketValidityDays;
  passengersCount?: number;
  adults?: number;
  childrenCount?: number;
  infants?: number;
  specialRequests?: string;
  selectedSegments?: FlightSegment[];
  visaSlug?: string;
  includeHotel?: boolean;
  hotelInput?: HotelReservationInput;
  includeInsurance?: boolean;
  insurancePlanId?: string;
}

export const MAX_PASSENGERS = 9;

export interface FlightSegment {
  airlineName: string;
  airlineCode: string;
  flightNumber: string;
  aircraft: string;
  originIata: string;
  originCity: string;
  destinationIata: string;
  destinationCity: string;
  departureDate: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  cabin: string;
  bookingClass: string;
  terminalDeparture: string;
  terminalArrival: string;
}

export interface ReservationRecord {
  pnr: string;
  bookingReference: string;
  status: 'CONFIRMED' | 'SCHEDULED';
  createdAt: string;
  validUntil: string;
  validityHours: number;
  tripType: TripType;
  passengerTitle: PassengerTitle;
  firstName: string;
  lastName: string;
  passengers?: PassengerDetail[];
  email: string;
  phone?: string;
  deliveryMode: DeliveryMode;
  scheduledDate?: string;
  flexibleCorrection: boolean;
  extendedValidity: boolean;
  specialRequests?: string;
  totalUsd: number;
  totalSar: number;
  segments: FlightSegment[];
  gdsSystem: 'Amadeus GDS' | 'Sabre GDS';
  visaSlug?: string;
  hotelReservation?: HotelReservationDetail;
  insuranceSelection?: InsuranceSelectionDetail;
}

export const PRICING_USD = {
  BASE_TICKET: 8,
  ROUND_TRIP_SURCHARGE: 0,
  SCHEDULED_DELIVERY: 3,
  FLEXIBLE_CORRECTION: 4,
  EXTENDED_VALIDITY_7_DAYS: 4,
  EXTENDED_VALIDITY_14_DAYS: 6,
} as const;

export const VALIDITY_TIERS_SAR: Record<TicketValidityDays, number> = {
  2: 30,
  7: 45,
  14: 53,
};

export const BOOKING_TIER_BASE_SAR: Record<BookingTier, number> = {
  instant: 20,
  'live-pnr': 30,
  scheduled: 31,
};

export const VALIDITY_SURCHARGE_SAR: Record<TicketValidityDays, number> = {
  2: 0,
  7: 10,
  14: 20,
};

export const FLEXIBLE_CORRECTION_SAR = 10;
export const HOTEL_RESERVATION_SAR = 25;

export function getTierValiditySar(
  tier: BookingTier,
  days: TicketValidityDays
): number {
  return BOOKING_TIER_BASE_SAR[tier] + VALIDITY_SURCHARGE_SAR[days];
}

export const USD_TO_SAR = 3.75;

export interface PriceBreakdown {
  baseUsd: number;
  scheduledUsd: number;
  flexibleUsd: number;
  extendedUsd: number;
  perPassengerUsd: number;
  passengersCount: number;
  hotelSar: number;
  insuranceSar: number;
  totalUsd: number;
  totalSar: number;
  validityHours: number;
}

export function calculateBookingPrice(input: {
  tripType: TripType;
  deliveryMode: DeliveryMode;
  bookingTier?: BookingTier;
  flexibleCorrection: boolean;
  extendedValidity: boolean;
  validityDays?: TicketValidityDays;
  passengersCount?: number;
  includeHotel?: boolean;
  includeInsurance?: boolean;
  insurancePlanId?: string;
}): PriceBreakdown {
  const count = Math.max(1, Math.min(MAX_PASSENGERS, input.passengersCount ?? 1));
  const resolvedDays: TicketValidityDays =
    input.validityDays ?? (input.extendedValidity ? 14 : 2);
  const validityHours = resolvedDays * 24;

  const hotelSar = input.includeHotel ? HOTEL_RESERVATION_SAR : 0;
  const plan = input.includeInsurance && input.insurancePlanId
    ? SHARED_INSURANCE_PLANS[input.insurancePlanId]
    : undefined;
  const insuranceSar = plan ? plan.pricePerPassengerSar * count : 0;

  if (input.bookingTier) {
    const tierBaseSar = BOOKING_TIER_BASE_SAR[input.bookingTier];
    const extendedSar = VALIDITY_SURCHARGE_SAR[resolvedDays];
    const flexibleSar = input.flexibleCorrection ? FLEXIBLE_CORRECTION_SAR : 0;
    const perPassengerSar = tierBaseSar + extendedSar + flexibleSar;
    const totalSar = perPassengerSar * count + hotelSar + insuranceSar;
    const baseUsd = Number((tierBaseSar / USD_TO_SAR).toFixed(2));
    const extendedUsd = Number((extendedSar / USD_TO_SAR).toFixed(2));
    const flexibleUsd = input.flexibleCorrection ? PRICING_USD.FLEXIBLE_CORRECTION : 0;
    const perPassengerUsd = Number((perPassengerSar / USD_TO_SAR).toFixed(2));
    const totalUsd = Number((totalSar / USD_TO_SAR).toFixed(2));

    return {
      baseUsd,
      scheduledUsd: 0,
      flexibleUsd,
      extendedUsd,
      perPassengerUsd,
      passengersCount: count,
      hotelSar,
      insuranceSar,
      totalUsd,
      totalSar,
      validityHours,
    };
  }

  const baseUsd = PRICING_USD.BASE_TICKET + (input.tripType === 'round-trip' ? PRICING_USD.ROUND_TRIP_SURCHARGE : 0);
  const scheduledUsd = input.deliveryMode === 'scheduled' ? PRICING_USD.SCHEDULED_DELIVERY : 0;
  const flexibleUsd = input.flexibleCorrection ? PRICING_USD.FLEXIBLE_CORRECTION : 0;
  const extendedUsd =
    resolvedDays === 14
      ? PRICING_USD.EXTENDED_VALIDITY_14_DAYS
      : resolvedDays === 7
        ? PRICING_USD.EXTENDED_VALIDITY_7_DAYS
        : 0;
  const perPassengerUsd = baseUsd + scheduledUsd + flexibleUsd + extendedUsd;
  const flightTotalUsd = perPassengerUsd * count;
  const extrasUsd = (hotelSar + insuranceSar) / USD_TO_SAR;
  const totalUsd = Number((flightTotalUsd + extrasUsd).toFixed(2));
  const totalSar = Math.round(flightTotalUsd * USD_TO_SAR) + hotelSar + insuranceSar;

  return {
    baseUsd,
    scheduledUsd,
    flexibleUsd,
    extendedUsd,
    perPassengerUsd,
    passengersCount: count,
    hotelSar,
    insuranceSar,
    totalUsd,
    totalSar,
    validityHours,
  };
}

export interface ValidationErrors {
  origin?: string;
  destination?: string;
  departureDate?: string;
  returnDate?: string;
  firstName?: string;
  lastName?: string;
  passengerErrors?: Array<{ firstName?: string; lastName?: string }>;
  email?: string;
  scheduledDate?: string;
  hotelCity?: string;
  hotelCheckInDate?: string;
  hotelCheckOutDate?: string;
}

export function validateBookingInput(
  input: BookingInput,
  referenceDate = new Date(),
  lang: 'en' | 'ar' = 'en'
): ValidationErrors {
  const errors: ValidationErrors = {};
  const todayStr = referenceDate.toISOString().slice(0, 10);
  const ar = lang === 'ar';

  if (!input.origin || !findAirport(input.origin)) {
    errors.origin = ar ? 'اختر مطار المغادرة الصحيح.' : 'Select a valid departure airport.';
  }
  if (!input.destination || !findAirport(input.destination)) {
    errors.destination = ar ? 'اختر مطار الوصول الصحيح.' : 'Select a valid arrival airport.';
  }
  if (input.origin && input.destination && input.origin.toUpperCase() === input.destination.toUpperCase()) {
    errors.destination = ar
      ? 'يجب أن يختلف مطار الوصول عن مطار المغادرة.'
      : 'Arrival airport must be different from departure airport.';
  }
  if (!input.departureDate) {
    errors.departureDate = ar ? 'اختر تاريخ المغادرة.' : 'Choose a departure date.';
  } else if (input.departureDate < todayStr) {
    errors.departureDate = ar
      ? 'لا يمكن أن يكون تاريخ المغادرة في الماضي.'
      : 'Departure date cannot be in the past.';
  }
  if (input.tripType === 'round-trip') {
    if (!input.returnDate) {
      errors.returnDate = ar
        ? 'اختر تاريخ العودة لرحلات الذهاب والعودة.'
        : 'Choose a return date for round-trip reservations.';
    } else if (input.departureDate && input.returnDate < input.departureDate) {
      errors.returnDate = ar
        ? 'يجب أن يكون تاريخ العودة في نفس يوم المغادرة أو بعده.'
        : 'Return date must be on or after the departure date.';
    }
  }
  if (input.deliveryMode === 'scheduled') {
    if (!input.scheduledDate) {
      errors.scheduledDate = ar
        ? 'حدد التاريخ المطلوب لاستلام التذكرة.'
        : 'Select when you want your ticket delivered.';
    } else if (input.scheduledDate < todayStr) {
      errors.scheduledDate = ar
        ? 'لا يمكن أن يكون تاريخ الاستلام المجدول في الماضي.'
        : 'Scheduled delivery date cannot be in the past.';
    }
  }

  if (Array.isArray(input.passengers) && input.passengers.length > 0) {
    let hasPassengerError = false;
    const perPassenger = input.passengers.map((p) => {
      const pErr: { firstName?: string; lastName?: string } = {};
      if (!p.firstName || p.firstName.trim().length < 2) {
        pErr.firstName = ar
          ? 'أدخل الاسم الأول للمسافر كما هو في جواز السفر.'
          : 'Enter passenger first name as shown on passport.';
        hasPassengerError = true;
      }
      if (!p.lastName || p.lastName.trim().length < 2) {
        pErr.lastName = ar
          ? 'أدخل اسم العائلة للمسافر كما هو في جواز السفر.'
          : 'Enter passenger last name as shown on passport.';
        hasPassengerError = true;
      }
      return pErr;
    });

    if (hasPassengerError) {
      errors.passengerErrors = perPassenger;
      if (perPassenger[0]?.firstName) errors.firstName = perPassenger[0].firstName;
      if (perPassenger[0]?.lastName) errors.lastName = perPassenger[0].lastName;
    }
  } else {
    if (!input.firstName.trim() || input.firstName.trim().length < 2) {
      errors.firstName = ar
        ? 'أدخل الاسم الأول للمسافر كما هو في جواز السفر.'
        : 'Enter passenger first name as shown on passport.';
    }
    if (!input.lastName.trim() || input.lastName.trim().length < 2) {
      errors.lastName = ar
        ? 'أدخل اسم العائلة للمسافر كما هو في جواز السفر.'
        : 'Enter passenger last name as shown on passport.';
    }
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email.trim() || !emailRegex.test(input.email.trim())) {
    errors.email = ar
      ? 'أدخل بريداً إلكترونياً صحيحاً لاستلام التذكرة فوراً.'
      : 'Enter a valid email address for instant ticket delivery.';
  }

  if (input.includeHotel) {
    const h = input.hotelInput;
    if (!h?.city || h.city.trim().length < 2) {
      errors.hotelCity = ar
        ? 'أدخل مدينة حجز الفندق.'
        : 'Enter the hotel city.';
    }
    if (!h?.checkInDate) {
      errors.hotelCheckInDate = ar
        ? 'اختر تاريخ تسجيل الدخول للفندق.'
        : 'Select hotel check-in date.';
    } else if (h.checkInDate < todayStr) {
      errors.hotelCheckInDate = ar
        ? 'لا يمكن أن يكون تاريخ الدخول في الماضي.'
        : 'Check-in date cannot be in the past.';
    }
    if (!h?.checkOutDate) {
      errors.hotelCheckOutDate = ar
        ? 'اختر تاريخ المغادرة من الفندق.'
        : 'Select hotel check-out date.';
    } else if (h.checkInDate && h.checkOutDate <= h.checkInDate) {
      errors.hotelCheckOutDate = ar
        ? 'يجب أن يكون تاريخ مغادرة الفندق بعد تاريخ الدخول.'
        : 'Hotel check-out date must be after check-in date.';
    }
  }

  return errors;
}

const PNR_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function generatePnrCode(seed?: string): string {
  if (seed) {
    let hash = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      hash ^= seed.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    let out = '';
    for (let i = 0; i < 6; i++) {
      hash = Math.imul(hash ^ (i + 13), 16777619);
      const idx = Math.abs(hash) % PNR_ALPHABET.length;
      out += PNR_ALPHABET[idx];
    }
    return out;
  }

  let code = '';
  for (let i = 0; i < 6; i++) {
    code += PNR_ALPHABET[Math.floor(Math.random() * PNR_ALPHABET.length)];
  }
  return code;
}

interface CarrierPreset {
  name: string;
  code: string;
  aircraft: string;
  gds: 'Amadeus GDS' | 'Sabre GDS';
}

const CARRIER_POOL: CarrierPreset[] = [
  { name: 'Saudia', code: 'SV', aircraft: 'Boeing 787-9 Dreamliner', gds: 'Amadeus GDS' },
  { name: 'Qatar Airways', code: 'QR', aircraft: 'Airbus A350-900', gds: 'Amadeus GDS' },
  { name: 'Emirates', code: 'EK', aircraft: 'Boeing 777-300ER', gds: 'Sabre GDS' },
  { name: 'Riyadh Air', code: 'RX', aircraft: 'Boeing 787-9 Dreamliner', gds: 'Amadeus GDS' },
  { name: 'Turkish Airlines', code: 'TK', aircraft: 'Airbus A330-300', gds: 'Amadeus GDS' },
  { name: 'Etihad Airways', code: 'EY', aircraft: 'Airbus A350-1000', gds: 'Amadeus GDS' },
];

export function selectCarrierForRoute(origin: string, destination: string): CarrierPreset {
  const o = origin.toUpperCase();
  const d = destination.toUpperCase();
  if (o === 'DXB' || d === 'DXB') return CARRIER_POOL[2];
  if (o === 'DOH' || d === 'DOH') return CARRIER_POOL[1];
  if (o === 'IST' || d === 'IST') return CARRIER_POOL[4];
  if (o === 'AUH' || d === 'AUH') return CARRIER_POOL[5];
  if (['RUH', 'JED', 'DMM', 'MED'].includes(o) || ['RUH', 'JED', 'DMM', 'MED'].includes(d)) {
    return CARRIER_POOL[0];
  }
  const sum = (o.charCodeAt(0) + d.charCodeAt(0) + d.charCodeAt(1)) % CARRIER_POOL.length;
  return CARRIER_POOL[sum];
}

export function buildFlightSegments(input: BookingInput): {
  segments: FlightSegment[];
  gdsSystem: 'Amadeus GDS' | 'Sabre GDS';
} {
  const originAirport = findAirport(input.origin) ?? {
    iata: input.origin.toUpperCase(),
    city: input.origin.toUpperCase(),
  };
  const destAirport = findAirport(input.destination) ?? {
    iata: input.destination.toUpperCase(),
    city: input.destination.toUpperCase(),
  };

  const carrier = selectCarrierForRoute(originAirport.iata, destAirport.iata);
  const flightBaseNum = 110 + ((originAirport.iata.charCodeAt(0) + destAirport.iata.charCodeAt(0)) % 780);

  const outbound: FlightSegment = {
    airlineName: carrier.name,
    airlineCode: carrier.code,
    flightNumber: `${carrier.code}${flightBaseNum}`,
    aircraft: carrier.aircraft,
    originIata: originAirport.iata,
    originCity: originAirport.city,
    destinationIata: destAirport.iata,
    destinationCity: destAirport.city,
    departureDate: input.departureDate,
    departureTime: '09:35',
    arrivalTime: '14:50',
    duration: '6h 15m',
    cabin: 'Economy (Y)',
    bookingClass: 'Confirmed Hold (HK)',
    terminalDeparture: 'Terminal 1',
    terminalArrival: 'Terminal 3',
  };

  const segments: FlightSegment[] = [outbound];

  if (input.tripType === 'round-trip' && input.returnDate) {
    segments.push({
      airlineName: carrier.name,
      airlineCode: carrier.code,
      flightNumber: `${carrier.code}${flightBaseNum + 1}`,
      aircraft: carrier.aircraft,
      originIata: destAirport.iata,
      originCity: destAirport.city,
      destinationIata: originAirport.iata,
      destinationCity: originAirport.city,
      departureDate: input.returnDate,
      departureTime: '16:20',
      arrivalTime: '23:10',
      duration: '5h 50m',
      cabin: 'Economy (Y)',
      bookingClass: 'Confirmed Hold (HK)',
      terminalDeparture: 'Terminal 3',
      terminalArrival: 'Terminal 1',
    });
  }

  return { segments, gdsSystem: carrier.gds };
}

export function createReservationRecord(
  input: BookingInput,
  options?: { pnrOverride?: string; now?: Date }
): ReservationRecord {
  const now = options?.now ?? new Date();
  const pricing = calculateBookingPrice(input);
  const built = buildFlightSegments(input);
  const segments =
    Array.isArray(input.selectedSegments) && input.selectedSegments.length > 0
      ? input.selectedSegments
      : built.segments;
  const gdsSystem = built.gdsSystem;
  const pnr = options?.pnrOverride ?? generatePnrCode();
  const validUntilDate = new Date(now.getTime() + pricing.validityHours * 60 * 60 * 1000);

  const normalizedPassengers: PassengerDetail[] | undefined =
    Array.isArray(input.passengers) && input.passengers.length > 0
      ? input.passengers.map((p) => ({
          type: p.type,
          title: p.title,
          firstName: p.firstName.trim().toUpperCase(),
          lastName: p.lastName.trim().toUpperCase(),
        }))
      : undefined;

  const leadPassenger = normalizedPassengers?.[0];

  let hotelReservation: HotelReservationDetail | undefined;
  if (input.includeHotel && input.hotelInput) {
    const cityClean = input.hotelInput.city.trim() || segments[0]?.destinationCity || 'Destination City';
    const checkIn = input.hotelInput.checkInDate || input.departureDate;
    const checkOut = input.hotelInput.checkOutDate || input.returnDate || input.departureDate;
    const startMs = Date.parse(`${checkIn}T00:00:00Z`);
    const endMs = Date.parse(`${checkOut}T00:00:00Z`);
    const nights =
      !Number.isNaN(startMs) && !Number.isNaN(endMs) && endMs > startMs
        ? Math.max(1, Math.round((endMs - startMs) / (24 * 60 * 60 * 1000)))
        : 1;

    hotelReservation = {
      confirmationCode: `HTL-${pnr}`,
      hotelName: input.hotelInput.hotelName?.trim() || `${cityClean} Central Grand Hotel`,
      city: cityClean,
      address: input.hotelInput.address?.trim() || `${cityClean} City Center District`,
      roomType: input.hotelInput.roomType?.trim() || 'Standard Double / Twin Room',
      checkInDate: checkIn,
      checkOutDate: checkOut,
      nights,
      rating: input.hotelInput.rating ?? 8.6,
      cancellationPolicy:
        input.hotelInput.cancellationPolicy?.trim() ||
        'Free Cancellation · Visa Hold Eligible',
    };
  }

  let insuranceSelection: InsuranceSelectionDetail | undefined;
  if (input.includeInsurance && input.insurancePlanId) {
    const plan = SHARED_INSURANCE_PLANS[input.insurancePlanId];
    if (plan) {
      insuranceSelection = {
        policyNumber: `INS-${pnr}`,
        planId: plan.id,
        planName: plan.name,
        planNameAr: plan.nameAr,
        coverageAmount: plan.coverageAmount,
        coverageAmountAr: plan.coverageAmountAr,
        startDate: input.departureDate,
        endDate: input.returnDate || input.hotelInput?.checkOutDate || input.departureDate,
        totalSar: pricing.insuranceSar,
      };
    }
  }

  return {
    pnr,
    bookingReference: `DTK-${pnr}-${now.getUTCFullYear().toString().slice(-2)}`,
    status: input.deliveryMode === 'scheduled' ? 'SCHEDULED' : 'CONFIRMED',
    createdAt: now.toISOString(),
    validUntil: validUntilDate.toISOString(),
    validityHours: pricing.validityHours,
    tripType: input.tripType,
    passengerTitle: leadPassenger?.title ?? input.passengerTitle,
    firstName: leadPassenger?.firstName ?? input.firstName.trim().toUpperCase(),
    lastName: leadPassenger?.lastName ?? input.lastName.trim().toUpperCase(),
    passengers: normalizedPassengers,
    email: input.email.trim(),
    phone: input.phone?.trim(),
    deliveryMode: input.deliveryMode,
    scheduledDate: input.scheduledDate,
    flexibleCorrection: input.flexibleCorrection,
    extendedValidity: input.extendedValidity,
    specialRequests: input.specialRequests?.trim() || undefined,
    totalUsd: pricing.totalUsd,
    totalSar: pricing.totalSar,
    segments,
    gdsSystem,
    visaSlug: input.visaSlug,
    hotelReservation,
    insuranceSelection,
  };
}

export const SAMPLE_RESERVATION: ReservationRecord = createReservationRecord(
  {
    tripType: 'round-trip',
    origin: 'RUH',
    destination: 'LHR',
    departureDate: '2027-02-14',
    returnDate: '2027-02-26',
    passengerTitle: 'Mr',
    firstName: 'Tariq',
    lastName: 'Almansoor',
    email: 'tariq.almansoor@dummyticketksa.com',
    deliveryMode: 'instant',
    flexibleCorrection: true,
    extendedValidity: false,
  },
  {
    pnrOverride: 'K7M9QX',
    now: new Date('2026-12-06T10:00:00Z'),
  }
);
