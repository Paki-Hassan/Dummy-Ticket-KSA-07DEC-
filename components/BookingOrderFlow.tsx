'use client';

import { useState, useMemo, useEffect, useRef, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeftRight,
  Building2,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  Lock,
  MessageSquareText,
  Plane,
  Search,
  ShieldCheck,
  User,
} from 'lucide-react';
import type { LiveFlightOffer, LiveHotelOffer } from '@/lib/gojinko';
import { findAirport } from '@/lib/airports';
import {
  BOOKING_TIER_BASE_SAR,
  FLEXIBLE_CORRECTION_SAR,
  HOTEL_RESERVATION_SAR,
  VALIDITY_SURCHARGE_SAR,
  buildFlightSegments,
  calculateBookingPrice,
  validateBookingInput,
  type BookingInput,
  type BookingTier,
  type PassengerDetail,
  type PassengerTitle,
  type PassengerType,
  type ReservationRecord,
  type TicketValidityDays,
  type TripType,
  type ValidationErrors,
} from '@/lib/booking';
import { SHARED_INSURANCE_PLANS, type VisaPageConfig } from '@/lib/visa-pages';
import { AirportPicker } from './AirportPicker';
import { AirlineLogo } from './AirlineLogo';
import { DatePicker } from './DatePicker';
import { DropdownSelect } from './DropdownSelect';
import { FlightOfferList } from './FlightOfferList';
import { HotelOfferList } from './HotelOfferList';
import {
  PassengerSelector,
  formatPassengerSummary,
  type PassengerCounts,
} from './PassengerSelector';
import { ReservationTicketCard } from './ReservationTicketCard';
import { PhoneCountryInput, getCountryByIso } from './PhoneCountryInput';
import { useLanguage } from './LanguageProvider';

interface BookingOrderFlowProps {
  initialOrigin?: string;
  initialDestination?: string;
  initialTripType?: TripType;
  initialExtended?: boolean;
  autoDetectOrigin?: boolean;
  packageMode?: boolean;
  visaConfig?: VisaPageConfig;
}

function addDaysIso(days: number): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function BookingOrderFlow({
  initialOrigin = 'JED',
  initialDestination = 'LHR',
  initialTripType = 'one-way',
  initialExtended = false,
  autoDetectOrigin = false,
  packageMode = false,
  visaConfig,
}: BookingOrderFlowProps) {
  const { lang, isArabic } = useLanguage();
  const [tripType, setTripType] = useState<TripType>(initialTripType);
  const [origin, setOrigin] = useState(initialOrigin);
  const [destination, setDestination] = useState(initialDestination);
  const userEditedOriginRef = useRef(false);
  const userEditedHotelCityRef = useRef(false);
  const userEditedHotelDatesRef = useRef(false);

  useEffect(() => {
    if (!autoDetectOrigin) return;
    let cancelled = false;
    fetch('/api/geo/airport', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { iata?: string } | null) => {
        if (cancelled || userEditedOriginRef.current) return;
        const detected = data?.iata?.trim().toUpperCase();
        if (detected && /^[A-Z]{3}$/.test(detected) && detected !== initialDestination.toUpperCase()) {
          setOrigin(detected);
        }
      })
      .catch(() => {
        // Keep JED fallback silently
      });
    return () => {
      cancelled = true;
    };
  }, [autoDetectOrigin, initialDestination]);

  const [departureDate, setDepartureDate] = useState(() => addDaysIso(14));
  const [returnDate, setReturnDate] = useState(() => addDaysIso(24));
  const [passengerCounts, setPassengerCounts] = useState<PassengerCounts>({
    adults: 1,
    children: 0,
    infants: 0,
  });
  const totalPassengers =
    passengerCounts.adults + passengerCounts.children + passengerCounts.infants;

  const [passengers, setPassengers] = useState<PassengerDetail[]>([
    { type: 'adult', title: 'Mr', firstName: '', lastName: '' },
  ]);
  const [email, setEmail] = useState('');
  const [phoneCountryIso, setPhoneCountryIso] = useState('sa');
  const [phone, setPhone] = useState('');

  const handlePassengerCountsChange = (nextCounts: PassengerCounts) => {
    setPassengerCounts(nextCounts);
    setPassengers((prev) => {
      const byType: Record<PassengerType, PassengerDetail[]> = {
        adult: prev.filter((p) => p.type === 'adult'),
        child: prev.filter((p) => p.type === 'child'),
        infant: prev.filter((p) => p.type === 'infant'),
      };

      const buildGroup = (
        type: PassengerType,
        count: number,
        defaultTitle: PassengerTitle
      ): PassengerDetail[] =>
        Array.from({ length: count }, (_, idx) => {
          const existing = byType[type][idx];
          return (
            existing ?? {
              type,
              title: defaultTitle,
              firstName: '',
              lastName: '',
            }
          );
        });

      return [
        ...buildGroup('adult', nextCounts.adults, 'Mr'),
        ...buildGroup('child', nextCounts.children, 'Mstr'),
        ...buildGroup('infant', nextCounts.infants, 'Mstr'),
      ];
    });
    setErrors((prev) => ({ ...prev, passengerErrors: undefined }));
  };

  const updatePassengerField = <K extends keyof PassengerDetail>(
    index: number,
    field: K,
    value: PassengerDetail[K]
  ) => {
    setPassengers((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    );
    if (field === 'firstName' || field === 'lastName') {
      const errorKey: 'firstName' | 'lastName' = field;
      setErrors((prev) => {
        if (!prev.passengerErrors?.[index]?.[errorKey]) return prev;
        const nextPassengerErrors = prev.passengerErrors.map((err, idx) =>
          idx === index ? { ...err, [errorKey]: undefined } : err
        );
        return { ...prev, passengerErrors: nextPassengerErrors };
      });
    }
  };

  const [deliveryOption, setDeliveryOption] = useState<BookingTier>('instant');
  const [scheduledDate, setScheduledDate] = useState(() => addDaysIso(3));
  const [flexibleCorrection, setFlexibleCorrection] = useState(false);
  const [specialRequests, setSpecialRequests] = useState('');
  const [validityDays, setValidityDays] = useState<TicketValidityDays>(
    initialExtended || visaConfig?.recommendedValidityDays === 14
      ? 14
      : visaConfig?.recommendedValidityDays ?? 2
  );

  // Hotel Reservation & Travel Insurance package state (active in packageMode)
  const initialDestCity =
    visaConfig?.defaultHotelCity || findAirport(initialDestination)?.city || 'Paris';
  const [includeHotel, setIncludeHotel] = useState<boolean>(packageMode);
  const [hotelCity, setHotelCity] = useState<string>(initialDestCity);
  const [hotelCheckInDate, setHotelCheckInDate] = useState<string>(() => addDaysIso(14));
  const [hotelCheckOutDate, setHotelCheckOutDate] = useState<string>(() => addDaysIso(24));
  const [searchingHotels, setSearchingHotels] = useState(false);
  const [hotelAvailabilityError, setHotelAvailabilityError] = useState('');
  const [liveHotels, setLiveHotels] = useState<LiveHotelOffer[]>([]);
  const [selectedHotelId, setSelectedHotelId] = useState<string | null>(null);
  const [hasSearchedHotels, setHasSearchedHotels] = useState(false);

  const defaultInsurancePlanId =
    visaConfig?.insuranceOptions?.[0]?.id ?? 'schengen-max';
  const [includeInsurance, setIncludeInsurance] = useState<boolean>(false);
  const [selectedInsurancePlanId, setSelectedInsurancePlanId] = useState<string>(
    defaultInsurancePlanId
  );

  const daysUntilFlight = useMemo(() => {
    if (!departureDate) return null;
    const todayIso = new Date().toISOString().slice(0, 10);
    const todayMs = Date.parse(`${todayIso}T00:00:00Z`);
    const depMs = Date.parse(`${departureDate}T00:00:00Z`);
    if (Number.isNaN(depMs) || Number.isNaN(todayMs)) return null;
    return Math.round((depMs - todayMs) / (24 * 60 * 60 * 1000));
  }, [departureDate]);

  const effectiveValidityDays: TicketValidityDays = useMemo(() => {
    if (daysUntilFlight === null) return validityDays;
    if (validityDays === 14 && daysUntilFlight < 14) {
      return daysUntilFlight >= 7 ? 7 : 2;
    }
    if (validityDays === 7 && daysUntilFlight < 7) {
      return 2;
    }
    return validityDays;
  }, [validityDays, daysUntilFlight]);

  const unavailableValidityTiers = useMemo(() => {
    if (daysUntilFlight === null || daysUntilFlight < 0) return [] as TicketValidityDays[];
    return ([7, 14] as TicketValidityDays[]).filter((d) => daysUntilFlight < d);
  }, [daysUntilFlight]);

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmed, setConfirmed] = useState<ReservationRecord | null>(null);

  const [searchingFlights, setSearchingFlights] = useState(false);
  const [availabilityError, setAvailabilityError] = useState('');
  const [liveFlights, setLiveFlights] = useState<LiveFlightOffer[]>([]);
  const [selectedOfferId, setSelectedOfferId] = useState<string | null>(null);
  const [hasSearchedFlights, setHasSearchedFlights] = useState(false);

  const selectedOffer = useMemo(
    () => liveFlights.find((f) => f.id === selectedOfferId) ?? null,
    [liveFlights, selectedOfferId]
  );

  const selectedHotel = useMemo(
    () => liveHotels.find((h) => h.id === selectedHotelId) ?? null,
    [liveHotels, selectedHotelId]
  );

  const hotelNights = useMemo(() => {
    const startMs = Date.parse(`${hotelCheckInDate}T00:00:00Z`);
    const endMs = Date.parse(`${hotelCheckOutDate}T00:00:00Z`);
    if (Number.isNaN(startMs) || Number.isNaN(endMs) || endMs <= startMs) return 1;
    return Math.max(1, Math.round((endMs - startMs) / (24 * 60 * 60 * 1000)));
  }, [hotelCheckInDate, hotelCheckOutDate]);

  const clearAvailabilitySelection = () => {
    setSelectedOfferId(null);
    setLiveFlights([]);
    setAvailabilityError('');
    setHasSearchedFlights(false);
  };

  const clearHotelSelection = () => {
    setSelectedHotelId(null);
    setLiveHotels([]);
    setHotelAvailabilityError('');
    setHasSearchedHotels(false);
  };

  const handleSearchLiveHotels = async () => {
    setHotelAvailabilityError('');
    if (!hotelCity.trim() || hotelCity.trim().length < 2) {
      setHotelAvailabilityError(
        isArabic ? 'أدخل مدينة الفندق أولاً.' : 'Enter the hotel destination city first.'
      );
      return;
    }
    if (!hotelCheckInDate || !hotelCheckOutDate || hotelCheckOutDate <= hotelCheckInDate) {
      setHotelAvailabilityError(
        isArabic
          ? 'تأكد من أن تاريخ المغادرة من الفندق بعد تاريخ تسجيل الدخول.'
          : 'Make sure hotel check-out date is after your check-in date.'
      );
      return;
    }

    setSearchingHotels(true);
    setHasSearchedHotels(true);
    try {
      const res = await fetch('/api/hotels/availability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          city: hotelCity.trim(),
          checkInDate: hotelCheckInDate,
          checkOutDate: hotelCheckOutDate,
          adults: passengerCounts.adults,
          children: passengerCounts.children,
        }),
      });

      const data = (await res.json()) as {
        hotels?: LiveHotelOffer[];
        error?: string;
      };

      if (!res.ok) {
        setLiveHotels([]);
        setSelectedHotelId(null);
        setHotelAvailabilityError(
          data.error ??
            (isArabic
              ? 'تعذر جلب الفنادق المتاحة مباشرة.'
              : 'Could not fetch live hotel availability.')
        );
        return;
      }

      const hotels = data.hotels ?? [];
      setLiveHotels(hotels);
      setSelectedHotelId(hotels[0]?.id ?? null);
    } catch {
      setLiveHotels([]);
      setSelectedHotelId(null);
      setHotelAvailabilityError(
        isArabic
          ? 'خطأ في الشبكة أثناء البحث عن الفنادق.'
          : 'Network error while checking live hotel availability.'
      );
    } finally {
      setSearchingHotels(false);
    }
  };

  const handleSearchLiveFlights = async () => {
    setAvailabilityError('');
    if (!origin || !destination || origin.toUpperCase() === destination.toUpperCase()) {
      setAvailabilityError(
        isArabic
          ? 'اختر مطارين مختلفين قبل التحقق من الرحلات المتاحة.'
          : 'Select two different airports before checking availability.'
      );
      return;
    }
    if (!departureDate) {
      setAvailabilityError(
        isArabic ? 'اختر تاريخ المغادرة أولاً.' : 'Select a departure date first.'
      );
      return;
    }
    if (tripType === 'round-trip' && (!returnDate || returnDate < departureDate)) {
      setAvailabilityError(
        isArabic
          ? 'اختر تاريخ العودة في نفس يوم المغادرة أو بعده.'
          : 'Select a return date on or after your departure date.'
      );
      return;
    }

    setSearchingFlights(true);
    setHasSearchedFlights(true);
    try {
      const res = await fetch('/api/flights/availability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          origin,
          destination,
          departureDate,
          returnDate: tripType === 'round-trip' ? returnDate : undefined,
          tripType,
        }),
      });

      const data = (await res.json()) as {
        flights?: LiveFlightOffer[];
        error?: string;
      };

      if (!res.ok) {
        setLiveFlights([]);
        setSelectedOfferId(null);
        setAvailabilityError(
          data.error ??
            (isArabic
              ? 'تعذر جلب رحلات الطيران المباشرة.'
              : 'Could not fetch live airline availability.')
        );
        return;
      }

      const offers = data.flights ?? [];
      setLiveFlights(offers);
      setSelectedOfferId(offers[0]?.id ?? null);
    } catch {
      setLiveFlights([]);
      setSelectedOfferId(null);
      setAvailabilityError(
        isArabic
          ? 'خطأ في الشبكة أثناء البحث عن الرحلات المتاحة.'
          : 'Network error while checking live airline availability.'
      );
    } finally {
      setSearchingFlights(false);
    }
  };

  const leadPassenger = passengers[0] ?? {
    type: 'adult' as const,
    title: 'Mr' as PassengerTitle,
    firstName: '',
    lastName: '',
  };

  const selectedPhoneCountry = useMemo(
    () => getCountryByIso(phoneCountryIso),
    [phoneCountryIso]
  );

  const selectedInsurancePlan = useMemo(() => {
    const options = visaConfig?.insuranceOptions ?? Object.values(SHARED_INSURANCE_PLANS);
    return (
      options.find((p) => p.id === selectedInsurancePlanId) ??
      SHARED_INSURANCE_PLANS[selectedInsurancePlanId] ??
      options[0]
    );
  }, [visaConfig, selectedInsurancePlanId]);

  const currentInput: BookingInput = useMemo(
    () => ({
      tripType,
      origin,
      destination,
      departureDate,
      returnDate: tripType === 'round-trip' ? returnDate : undefined,
      passengerTitle: leadPassenger.title,
      firstName: leadPassenger.firstName,
      lastName: leadPassenger.lastName,
      passengers,
      email,
      phone: phone.trim() ? `${selectedPhoneCountry.dialCode} ${phone.trim()}` : undefined,
      deliveryMode: deliveryOption === 'scheduled' ? 'scheduled' : 'instant',
      bookingTier: deliveryOption,
      scheduledDate: deliveryOption === 'scheduled' ? scheduledDate : undefined,
      flexibleCorrection,
      extendedValidity: effectiveValidityDays === 14,
      validityDays: effectiveValidityDays,
      passengersCount: totalPassengers,
      adults: passengerCounts.adults,
      childrenCount: passengerCounts.children,
      infants: passengerCounts.infants,
      specialRequests: specialRequests.trim() || undefined,
      selectedSegments: selectedOffer?.segments,
      visaSlug: visaConfig?.slug,
      includeHotel: packageMode && includeHotel,
      hotelInput:
        packageMode && includeHotel
          ? {
              hotelName: selectedHotel?.hotelName,
              city: hotelCity.trim() || initialDestCity,
              address: selectedHotel?.address,
              roomType: selectedHotel?.roomType,
              checkInDate: hotelCheckInDate,
              checkOutDate: hotelCheckOutDate,
              rating: selectedHotel?.rating,
              cancellationPolicy: selectedHotel?.cancellationPolicy,
            }
          : undefined,
      includeInsurance: packageMode && includeInsurance,
      insurancePlanId:
        packageMode && includeInsurance ? selectedInsurancePlan?.id : undefined,
    }),
    [
      tripType,
      origin,
      destination,
      departureDate,
      returnDate,
      leadPassenger.title,
      leadPassenger.firstName,
      leadPassenger.lastName,
      passengers,
      email,
      selectedPhoneCountry.dialCode,
      phone,
      deliveryOption,
      scheduledDate,
      flexibleCorrection,
      effectiveValidityDays,
      totalPassengers,
      passengerCounts,
      specialRequests,
      selectedOffer,
      visaConfig?.slug,
      packageMode,
      includeHotel,
      selectedHotel,
      hotelCity,
      initialDestCity,
      hotelCheckInDate,
      hotelCheckOutDate,
      includeInsurance,
      selectedInsurancePlan?.id,
    ]
  );

  const pricing = useMemo(() => calculateBookingPrice(currentInput), [currentInput]);

  const previewFlight = useMemo(() => {
    if (!origin || !destination || origin === destination) return null;
    const base = buildFlightSegments(currentInput);
    if (selectedOffer) {
      return {
        segments: selectedOffer.segments,
        gdsSystem: base.gdsSystem,
        isLive: true,
      };
    }
    return { ...base, isLive: false };
  }, [currentInput, origin, destination, selectedOffer]);

  const handleSwapAirports = () => {
    userEditedOriginRef.current = true;
    const prevOrigin = origin;
    setOrigin(destination);
    setDestination(prevOrigin);
    clearAvailabilitySelection();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const validation = validateBookingInput(currentInput, new Date(), lang);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    if (!agreedToTerms) {
      setSubmitError(
        isArabic
          ? 'يرجى تأكيد صحة البيانات والموافقة على الشروط والأحكام وسياسة الخصوصية.'
          : 'Please confirm your details and agree to the Terms & Conditions and Privacy Policy.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentInput),
      });

      const data = (await res.json()) as {
        reservation?: ReservationRecord;
        error?: string;
        errors?: ValidationErrors;
      };

      if (!res.ok || !data.reservation) {
        if (data.errors) setErrors(data.errors);
        setSubmitError(
          data.error ??
            (isArabic
              ? 'تعذر إنشاء الحجز. يرجى مراجعة البيانات المدخلة.'
              : 'Could not create reservation. Please check your details.')
        );
        setSubmitting(false);
        return;
      }

      try {
        const existingRaw = localStorage.getItem('dtk_reservations');
        const existing = existingRaw ? (JSON.parse(existingRaw) as ReservationRecord[]) : [];
        localStorage.setItem(
          'dtk_reservations',
          JSON.stringify([data.reservation, ...existing].slice(0, 20))
        );
      } catch {
        // Ignore storage errors
      }

      setConfirmed(data.reservation);
      setSubmitting(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setSubmitError(
        isArabic
          ? 'خطأ في الشبكة أثناء إنشاء الحجز. يرجى المحاولة مرة أخرى.'
          : 'Network error while creating reservation. Please try again.'
      );
      setSubmitting(false);
    }
  };

  const currencyLabel = isArabic ? 'ر.س' : 'SAR';

  if (confirmed) {
    return (
      <div className="space-y-8">
        <div className="bg-[#EEFBF0] rounded-3xl border border-[#BBE5C0] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white border border-[#BBE5C0] flex items-center justify-center text-[#0F766E] shrink-0">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#1D2766]">
                {isArabic ? (
                  <>
                    تم تأكيد الحجز — رمز PNR{' '}
                    <span className="font-mono" dir="ltr">
                      {confirmed.pnr}
                    </span>
                  </>
                ) : (
                  `Reservation Confirmed — PNR ${confirmed.pnr}`
                )}
              </h2>
              <p className="text-sm text-[#3D496B]">
                {isArabic ? (
                  <>
                    تم إنشاء خط سير رحلتك الموثق وإرساله إلى{' '}
                    <strong className="text-[#1D2766]" dir="ltr">
                      {confirmed.email}
                    </strong>
                    .
                  </>
                ) : (
                  <>
                    Your verifiable flight itinerary has been generated and dispatched to{' '}
                    <strong className="text-[#1D2766]">{confirmed.email}</strong>.
                  </>
                )}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmed(null);
              setPassengers((prev) =>
                prev.map((p) => ({ ...p, firstName: '', lastName: '' }))
              );
              setEmail('');
            }}
            className="no-print px-5 py-2.5 rounded-full bg-white hover:bg-[#F7FEFC] border border-[#BBE5C0] text-xs font-display font-bold text-[#1D2766] transition-colors whitespace-nowrap self-start sm:self-center"
          >
            {isArabic ? 'احجز تذكرة أخرى' : 'Book Another Ticket'}
          </button>
        </div>

        <ReservationTicketCard reservation={confirmed} />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Column: Booking Steps */}
      <div className="lg:col-span-8 space-y-6">
        {/* Step 1: Route & Dates */}
        <section className="bg-white rounded-3xl border border-[#CBE7E2] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EBF7F5] pb-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-[#EAFBF8] border border-[#B8E3DC] font-mono font-bold text-sm flex items-center justify-center text-[#1D2766]">
                01
              </span>
              <h2 className="font-display font-bold text-xl text-[#1D2766]">
                {isArabic ? 'مسار الرحلة والتواريخ' : 'Flight Route & Dates'}
              </h2>
            </div>

            <div
              role="group"
              aria-label={isArabic ? 'نوع الرحلة' : 'Trip Type'}
              className="flex items-center gap-1 p-1 bg-[#EAFBF8] border border-[#CBE7E2] rounded-xl"
            >
              {(['one-way', 'round-trip'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    setTripType(mode);
                    clearAvailabilitySelection();
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-display font-bold transition-colors whitespace-nowrap ${
                    tripType === mode
                      ? 'bg-[#1D2766] text-white'
                      : 'text-[#1D2766] hover:bg-[#D5F7F1]'
                  }`}
                >
                  {mode === 'one-way'
                    ? isArabic
                      ? 'ذهاب فقط'
                      : 'One-Way'
                    : isArabic
                      ? 'ذهاب وعودة'
                      : 'Round-Trip'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-end">
            <div className="md:col-span-5">
              <AirportPicker
                id="origin-airport"
                label={isArabic ? 'من' : 'From'}
                value={origin}
                onChange={(val) => {
                  userEditedOriginRef.current = true;
                  setOrigin(val);
                  clearAvailabilitySelection();
                }}
                error={errors.origin}
              />
            </div>

            <div className="md:col-span-1 flex justify-center pb-1">
              <button
                type="button"
                onClick={handleSwapAirports}
                aria-label={
                  isArabic ? 'تبديل مطار المغادرة والوصول' : 'Swap departure and arrival airports'
                }
                className="w-11 h-11 rounded-full bg-[#EAFBF8] hover:bg-[#D5F7F1] border border-[#B8E3DC] flex items-center justify-center text-[#1D2766] transition-colors"
              >
                <ArrowLeftRight className="w-4 h-4" />
              </button>
            </div>

            <div className="md:col-span-5">
              <AirportPicker
                id="destination-airport"
                label={isArabic ? 'إلى' : 'To'}
                value={destination}
                onChange={(val) => {
                  setDestination(val);
                  clearAvailabilitySelection();
                  if (!userEditedHotelCityRef.current) {
                    const matchedCity = findAirport(val)?.city;
                    if (matchedCity) {
                      setHotelCity(matchedCity);
                      clearHotelSelection();
                    }
                  }
                }}
                error={errors.destination}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DatePicker
              id="departure-date"
              label={isArabic ? 'تاريخ المغادرة' : 'Departure Date'}
              value={departureDate}
              minDate={addDaysIso(0)}
              onChange={(nextDate) => {
                setDepartureDate(nextDate);
                if (returnDate && returnDate < nextDate) {
                  setReturnDate(nextDate);
                }
                if (!userEditedHotelDatesRef.current) {
                  setHotelCheckInDate(nextDate);
                  if (hotelCheckOutDate <= nextDate) {
                    const d = new Date(`${nextDate}T00:00:00Z`);
                    d.setUTCDate(d.getUTCDate() + 5);
                    setHotelCheckOutDate(d.toISOString().slice(0, 10));
                  }
                  clearHotelSelection();
                }
                clearAvailabilitySelection();
              }}
              error={errors.departureDate}
            />

            {tripType === 'round-trip' && (
              <DatePicker
                id="return-date"
                label={isArabic ? 'تاريخ العودة' : 'Return Date'}
                value={returnDate}
                minDate={departureDate || addDaysIso(0)}
                onChange={(nextDate) => {
                  setReturnDate(nextDate);
                  if (!userEditedHotelDatesRef.current && nextDate > hotelCheckInDate) {
                    setHotelCheckOutDate(nextDate);
                    clearHotelSelection();
                  }
                  clearAvailabilitySelection();
                }}
                error={errors.returnDate}
              />
            )}
          </div>

          <PassengerSelector
            value={passengerCounts}
            onChange={handlePassengerCountsChange}
            maxPassengers={9}
          />

          {/* Live Airline Availability Search (Gojinko) */}
          <div className="space-y-3 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-display font-bold text-[#1D2766]">
                  {isArabic ? 'توفر الرحلات المباشر' : 'Live Airline Availability'}
                </p>
                <p className="text-[11px] text-[#4A5578]">
                  {isArabic
                    ? 'تحقق من الرحلات الحقيقية والجداول المتاحة لمسارك لاختيار شركة الطيران ورقم الرحلة.'
                    : 'Check real flights and schedules for your route to pick a specific airline & flight number.'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleSearchLiveFlights}
                disabled={searchingFlights}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1D2766] hover:bg-[#141C4D] disabled:opacity-60 text-white font-display font-bold text-xs transition-colors whitespace-nowrap"
              >
                {searchingFlights ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                    <span>{isArabic ? 'جاري التحقق...' : 'Checking availability...'}</span>
                  </>
                ) : (
                  <>
                    <Search className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isArabic ? 'تحقق من الرحلات المتاحة' : 'Check Available Flights'}</span>
                  </>
                )}
              </button>
            </div>

            {availabilityError && (
              <div
                role="alert"
                className="rounded-2xl bg-[#FEF2F2] border border-[#FECACA] px-4 py-3 text-xs font-medium text-[#991B1B]"
              >
                {availabilityError}
              </div>
            )}

            {hasSearchedFlights && !searchingFlights && !availabilityError && liveFlights.length === 0 && (
              <div className="rounded-2xl bg-[#F8FEFD] border border-[#DCEEEB] px-4 py-3 text-xs text-[#4A5578]">
                {isArabic
                  ? `لم يتم العثور على رحلات مباشرة لمسار ${origin} → ${destination} بتاريخ ${departureDate}. جرّب تاريخاً آخر أو تابع باستخدام الاختيار التلقائي أدناه.`
                  : `No live flights were returned for ${origin} → ${destination} on ${departureDate}. Try another date, or proceed with an auto-matched itinerary below.`}
              </div>
            )}

            {liveFlights.length > 0 && (
              <FlightOfferList
                offers={liveFlights}
                selectedOfferId={selectedOfferId}
                onSelect={setSelectedOfferId}
                destination={destination}
              />
            )}
          </div>

          {/* Matched Flight Itinerary Preview */}
          {previewFlight && (
            <div className="rounded-2xl bg-[#F8FEFD] border border-[#DCEEEB] p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#0F766E] flex items-center gap-1.5">
                  <Plane className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {previewFlight.isLive
                      ? isArabic
                        ? 'مسار الرحلة المباشر المختار'
                        : 'Selected live airline itinerary'
                      : isArabic
                        ? 'مسار GDS موثق مختار تلقائياً'
                        : 'Auto-selected verifiable GDS itinerary'}
                  </span>
                </p>
                {previewFlight.isLive && (
                  <button
                    type="button"
                    onClick={() => setSelectedOfferId(null)}
                    className="text-[11px] font-medium text-[#4A5578] hover:text-[#1D2766] underline"
                  >
                    {isArabic ? 'استخدام الاختيار التلقائي' : 'Use auto-match instead'}
                  </button>
                )}
              </div>
              <div className="space-y-2">
                {previewFlight.segments.map((seg, i) => (
                  <div
                    key={i}
                    className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#1D2766] tabular-nums"
                  >
                    <span className="inline-flex items-center gap-2 font-semibold">
                      <AirlineLogo code={seg.airlineCode} name={seg.airlineName} size="sm" />
                      <span>
                        <span className="font-mono" dir="ltr">
                          {seg.flightNumber}
                        </span>{' '}
                        · {seg.airlineName}
                      </span>
                    </span>
                    <span className="text-[#4A5578]" dir="ltr">
                      {seg.originIata} ({seg.departureTime}) → {seg.destinationIata} ({seg.arrivalTime}) · {seg.departureDate}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Step 2 (packageMode): Hotel Reservation with Gojinko Search & Optional Untick */}
        {packageMode && (
          <section className="bg-white rounded-3xl border border-[#CBE7E2] p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EBF7F5] pb-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-[#EAFBF8] border border-[#B8E3DC] font-mono font-bold text-sm flex items-center justify-center text-[#1D2766]">
                  02
                </span>
                <div>
                  <h2 className="font-display font-bold text-xl text-[#1D2766]">
                    {isArabic ? 'حجز الفندق الموثّق' : 'Hotel Reservation'}
                  </h2>
                  <p className="text-xs text-[#4A5578]">
                    {isArabic
                      ? 'قسيمة فندقية بتواريخ دخول ومغادرة كاملة متوافقة مع التأشيرة.'
                      : 'Confirmed hotel voucher with full check-in & check-out dates for visa submission.'}
                  </p>
                </div>
              </div>

              <label className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#EAFBF8] border border-[#B8E3DC] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeHotel}
                  onChange={(e) => setIncludeHotel(e.target.checked)}
                  className="w-4 h-4 accent-[#0F766E]"
                />
                <span className="text-xs font-display font-bold text-[#1D2766]">
                  {includeHotel
                    ? isArabic
                      ? `مشمول (+${HOTEL_RESERVATION_SAR} ر.س) · أزل التحديد للإلغاء`
                      : `Included (+${HOTEL_RESERVATION_SAR} SAR) · Untick to skip`
                    : isArabic
                      ? `إضافة حجز الفندق (+${HOTEL_RESERVATION_SAR} ر.س)`
                      : `Include Hotel Booking (+${HOTEL_RESERVATION_SAR} SAR)`}
                </span>
              </label>
            </div>

            {includeHotel ? (
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="hotel-city"
                      className="block text-sm font-display font-bold text-[#1D2766]"
                    >
                      {isArabic ? 'مدينة الإقامة / الوجهة' : 'Hotel City / Destination'}
                    </label>
                    <input
                      id="hotel-city"
                      type="text"
                      value={hotelCity}
                      onChange={(e) => {
                        userEditedHotelCityRef.current = true;
                        setHotelCity(e.target.value);
                        clearHotelSelection();
                      }}
                      placeholder={isArabic ? 'مثال: Paris' : 'e.g. Paris'}
                      className={`w-full px-4 py-3.5 rounded-2xl bg-white border text-sm text-[#1D2766] placeholder:text-[#6B7699] focus:outline-2 focus:outline-[#1D2766] ${
                        errors.hotelCity ? 'border-[#DC2626]' : 'border-[#B8E3DC]'
                      }`}
                    />
                    {errors.hotelCity && (
                      <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                        {errors.hotelCity}
                      </p>
                    )}
                  </div>

                  <DatePicker
                    id="hotel-checkin-date"
                    label={isArabic ? 'تاريخ الدخول (Check-in)' : 'Check-in Date'}
                    value={hotelCheckInDate}
                    minDate={addDaysIso(0)}
                    onChange={(nextDate) => {
                      userEditedHotelDatesRef.current = true;
                      setHotelCheckInDate(nextDate);
                      if (hotelCheckOutDate <= nextDate) {
                        const d = new Date(`${nextDate}T00:00:00Z`);
                        d.setUTCDate(d.getUTCDate() + 3);
                        setHotelCheckOutDate(d.toISOString().slice(0, 10));
                      }
                      clearHotelSelection();
                    }}
                    error={errors.hotelCheckInDate}
                  />

                  <DatePicker
                    id="hotel-checkout-date"
                    label={isArabic ? 'تاريخ المغادرة (Check-out)' : 'Check-out Date'}
                    value={hotelCheckOutDate}
                    minDate={hotelCheckInDate || addDaysIso(1)}
                    onChange={(nextDate) => {
                      userEditedHotelDatesRef.current = true;
                      setHotelCheckOutDate(nextDate);
                      clearHotelSelection();
                    }}
                    error={errors.hotelCheckOutDate}
                  />
                </div>

                {/* Live Hotel Availability Search (Gojinko /v1/hotel_search, max 3 options) */}
                <div className="space-y-3 pt-1">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-display font-bold text-[#1D2766]">
                        {isArabic ? 'البحث المباشر عن الفنادق المتاحة' : 'Live Hotel Availability'}
                      </p>
                      <p className="text-[11px] text-[#4A5578]">
                        {isArabic
                          ? 'ابحث عبر النظام عن الفنادق المتاحة بتواريخك الكاملة واختر من بين 3 خيارات.'
                          : 'Search real properties for your full check-in to check-out dates (up to 3 options shown).'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleSearchLiveHotels}
                      disabled={searchingHotels}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1D2766] hover:bg-[#141C4D] disabled:opacity-60 text-white font-display font-bold text-xs transition-colors whitespace-nowrap"
                    >
                      {searchingHotels ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                          <span>{isArabic ? 'جاري البحث...' : 'Checking hotels...'}</span>
                        </>
                      ) : (
                        <>
                          <Search className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{isArabic ? 'بحث عن الفنادق المتاحة' : 'Check Available Hotels'}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {hotelAvailabilityError && (
                    <div
                      role="alert"
                      className="rounded-2xl bg-[#FEF2F2] border border-[#FECACA] px-4 py-3 text-xs font-medium text-[#991B1B]"
                    >
                      {hotelAvailabilityError}
                    </div>
                  )}

                  {hasSearchedHotels && !searchingHotels && !hotelAvailabilityError && liveHotels.length === 0 && (
                    <div className="rounded-2xl bg-[#F8FEFD] border border-[#DCEEEB] px-4 py-3 text-xs text-[#4A5578]">
                      {isArabic
                        ? `لم يتم العثور على فنادق مباشرة في ${hotelCity} لهذه التواريخ. يمكنك المتابعة بالحجز الفندقي المختار تلقائياً أدناه.`
                        : `No live hotels were returned for ${hotelCity} on those dates. You can proceed with the auto-matched visa hotel booking below.`}
                    </div>
                  )}

                  {liveHotels.length > 0 && (
                    <HotelOfferList
                      offers={liveHotels}
                      selectedOfferId={selectedHotelId}
                      onSelect={setSelectedHotelId}
                    />
                  )}
                </div>

                {/* Hotel Reservation Full Dates Summary Card */}
                <div className="rounded-2xl bg-[#F8FEFD] border border-[#DCEEEB] p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#0F766E] flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {selectedHotel
                          ? isArabic
                            ? 'الفندق المختار مباشرة'
                            : 'Selected live hotel reservation'
                          : isArabic
                            ? 'حجز فندق موثق مختار تلقائياً'
                            : 'Auto-matched verifiable hotel reservation'}
                      </span>
                    </p>
                    {selectedHotel && (
                      <button
                        type="button"
                        onClick={() => setSelectedHotelId(null)}
                        className="text-[11px] font-medium text-[#4A5578] hover:text-[#1D2766] underline"
                      >
                        {isArabic ? 'استخدام الاختيار التلقائي' : 'Use auto-match instead'}
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#1D2766] tabular-nums">
                    <span className="font-semibold">
                      {selectedHotel
                        ? selectedHotel.hotelName
                        : `${hotelCity.trim() || initialDestCity} Central Grand Hotel`}
                    </span>
                    <span className="text-[#4A5578]" dir="ltr">
                      {hotelCheckInDate} → {hotelCheckOutDate} · {hotelNights}{' '}
                      {isArabic
                        ? hotelNights === 1
                          ? 'ليلة'
                          : 'ليالٍ'
                        : hotelNights === 1
                          ? 'Night'
                          : 'Nights'}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl bg-[#F8FEFD] border border-dashed border-[#B8E3DC] px-4 py-3 text-xs text-[#4A5578]">
                {isArabic
                  ? 'تم استبعاد حجز الفندق من الباقة — سيشمل طلبك تذكرة الطيران فقط. يمكنك إعادة التحديد في أي وقت.'
                  : 'Hotel booking is unticked and excluded from this order. Only your flight reservation will be issued unless re-checked above.'}
              </div>
            )}
          </section>
        )}

        {/* Step 3 (packageMode): Travel Insurance Coverage */}
        {packageMode && (
          <section className="bg-white rounded-3xl border border-[#CBE7E2] p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EBF7F5] pb-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-[#EAFBF8] border border-[#B8E3DC] font-mono font-bold text-sm flex items-center justify-center text-[#1D2766]">
                  03
                </span>
                <div>
                  <h2 className="font-display font-bold text-xl text-[#1D2766]">
                    {isArabic ? 'تأمين السفر الطبي للتأشيرة' : 'Travel Insurance Coverage'}
                  </h2>
                  <p className="text-xs text-[#4A5578]">
                    {visaConfig
                      ? isArabic
                        ? visaConfig.insuranceMaxBadgeAr
                        : visaConfig.insuranceMaxBadge
                      : isArabic
                        ? 'وثيقة تغطية طبية متوافقة مع اشتراطات السفارة'
                        : 'Embassy-compliant travel medical coverage'}
                  </p>
                </div>
              </div>

              <label className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#EAFBF8] border border-[#B8E3DC] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeInsurance}
                  onChange={(e) => setIncludeInsurance(e.target.checked)}
                  className="w-4 h-4 accent-[#0F766E]"
                />
                <span className="text-xs font-display font-bold text-[#1D2766]">
                  {includeInsurance
                    ? isArabic
                      ? 'مضاف إلى الباقة ✓'
                      : 'Included in Package ✓'
                    : isArabic
                      ? 'تفعيل وإضافة التأمين للباقة'
                      : 'Add Travel Insurance to Package'}
                </span>
              </label>
            </div>

            {visaConfig && (
              <div className="rounded-2xl bg-[#F4FCFA] border border-[#CBE7E2] px-4 py-3 text-xs text-[#3D496B] flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {isArabic
                    ? visaConfig.insuranceRequirementNoteAr
                    : visaConfig.insuranceRequirementNote}
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(visaConfig?.insuranceOptions ?? Object.values(SHARED_INSURANCE_PLANS).slice(0, 3)).map(
                (plan) => {
                  const isActivePlan =
                    includeInsurance && selectedInsurancePlanId === plan.id;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => {
                        if (isActivePlan) {
                          setIncludeInsurance(false);
                        } else {
                          setSelectedInsurancePlanId(plan.id);
                          setIncludeInsurance(true);
                        }
                      }}
                      className={`p-4 rounded-2xl border text-start transition-colors flex flex-col justify-between gap-3 cursor-pointer ${
                        isActivePlan
                          ? 'bg-[#EAFBF8] border-[#1D2766] ring-1 ring-[#1D2766]/10'
                          : 'bg-white border-[#CBE7E2] hover:bg-[#F8FEFD]'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className={`text-[10px] font-display font-bold uppercase tracking-wide px-2 py-0.5 rounded-md ${
                              plan.isVisaMax
                                ? 'bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]'
                                : 'bg-[#EAFBF8] text-[#0F766E] border border-[#B8E3DC]'
                            }`}
                          >
                            {isArabic ? plan.badgeAr || plan.badge : plan.badge}
                          </span>
                          <span className="font-mono text-xs font-bold text-[#1D2766] shrink-0 tabular-nums">
                            +{plan.pricePerPassengerSar} {currencyLabel}
                          </span>
                        </div>

                        <p className="font-display font-bold text-sm text-[#1D2766]">
                          {isArabic ? plan.nameAr : plan.name}
                        </p>
                        <p className="text-xs font-semibold text-[#0F766E]">
                          {isArabic ? plan.coverageAmountAr : plan.coverageAmount}
                        </p>
                        <p className="text-xs text-[#4A5578] leading-relaxed">
                          {isArabic ? plan.summaryAr : plan.summary}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-[#E6F4F1] flex items-center justify-between text-xs font-display font-bold">
                        <span className={isActivePlan ? 'text-[#0F766E]' : 'text-[#1D2766]'}>
                          {isActivePlan
                            ? isArabic
                              ? 'مشمول في الباقة ✓'
                              : 'Included in Package'
                            : isArabic
                              ? 'اختر لإضافته للباقة'
                              : 'Tick to include'}
                        </span>
                        <span
                          className={`w-4 h-4 rounded border flex items-center justify-center ${
                            isActivePlan
                              ? 'bg-[#0F766E] border-[#0F766E] text-white'
                              : 'border-[#94A3B8] bg-white'
                          }`}
                        >
                          {isActivePlan && <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />}
                        </span>
                      </div>
                    </button>
                  );
                }
              )}
            </div>
          </section>
        )}

        {/* Step 2 / 04: Passenger Details */}
        <section className="bg-white rounded-3xl border border-[#CBE7E2] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EBF7F5] pb-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-[#EAFBF8] border border-[#B8E3DC] font-mono font-bold text-sm flex items-center justify-center text-[#1D2766]">
                {packageMode ? '04' : '02'}
              </span>
              <h2 className="font-display font-bold text-xl text-[#1D2766]">
                {isArabic ? 'بيانات المسافرين' : 'Passenger Details'}
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#EAFBF8] border border-[#CBE7E2] text-xs font-display font-bold text-[#0F766E] tabular-nums">
              {formatPassengerSummary(passengerCounts, lang)}
            </span>
          </div>

          <div className="space-y-4">
            {(() => {
              const typeCounters: Record<PassengerType, number> = {
                adult: 0,
                child: 0,
                infant: 0,
              };

              return passengers.map((passenger, idx) => {
                typeCounters[passenger.type] += 1;
                const typeIndex = typeCounters[passenger.type];
                const pError = errors.passengerErrors?.[idx];
                const isMinor = passenger.type !== 'adult';

                const typeLabel =
                  passenger.type === 'adult'
                    ? isArabic
                      ? `البالغ ${typeIndex}`
                      : `Adult ${typeIndex}`
                    : passenger.type === 'child'
                      ? isArabic
                        ? `الطفل ${typeIndex}`
                        : `Child ${typeIndex}`
                      : isArabic
                        ? `الرضيع ${typeIndex}`
                        : `Infant ${typeIndex}`;

                const ageHint =
                  passenger.type === 'adult'
                    ? '(12+)'
                    : passenger.type === 'child'
                      ? '(2 - 11)'
                      : '(0 - 1)';

                const titleOptions: Array<{ value: PassengerTitle; label: string }> = isMinor
                  ? [
                      { value: 'Mstr', label: isArabic ? 'الطفل (Master)' : 'Master' },
                      { value: 'Miss', label: isArabic ? 'الطفلة (Miss)' : 'Miss' },
                    ]
                  : [
                      { value: 'Mr', label: isArabic ? 'السيد (Mr)' : 'Mr' },
                      { value: 'Ms', label: isArabic ? 'الآنسة (Ms)' : 'Ms' },
                      { value: 'Mrs', label: isArabic ? 'السيدة (Mrs)' : 'Mrs' },
                    ];

                return (
                  <div
                    key={`${passenger.type}-${typeIndex}`}
                    className={
                      passengers.length > 1
                        ? 'rounded-2xl bg-[#F8FEFD] border border-[#DCEEEB] p-4 sm:p-5 space-y-4'
                        : 'space-y-4'
                    }
                  >
                    {passengers.length > 1 && (
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs sm:text-sm font-display font-bold text-[#1D2766] flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-[#1D2766] text-white font-mono text-[11px] flex items-center justify-center">
                            {idx + 1}
                          </span>
                          <span>{typeLabel}</span>
                          <span className="text-xs font-normal text-[#4A5578]" dir="ltr">
                            {ageHint}
                          </span>
                        </p>
                        {idx === 0 && (
                          <span className="text-[11px] font-semibold text-[#0F766E]">
                            {isArabic ? 'المسافر الرئيسي' : 'Lead Passenger'}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                      <div className="sm:col-span-3">
                        <DropdownSelect<PassengerTitle>
                          id={`passenger-title-${idx}`}
                          label={isArabic ? 'اللقب' : 'Title'}
                          value={passenger.title}
                          onChange={(val) => updatePassengerField(idx, 'title', val)}
                          options={titleOptions}
                        />
                      </div>

                      <div className="sm:col-span-4 space-y-1.5">
                        <label
                          htmlFor={`first-name-${idx}`}
                          className="block text-sm font-display font-bold text-[#1D2766]"
                        >
                          {isArabic ? 'الاسم الأول (كما في الجواز)' : 'First Name (Passport)'}
                        </label>
                        <input
                          id={`first-name-${idx}`}
                          type="text"
                          dir="ltr"
                          value={passenger.firstName}
                          onChange={(e) => updatePassengerField(idx, 'firstName', e.target.value)}
                          placeholder={isArabic ? 'مثال: Tariq' : 'e.g. Tariq'}
                          className={`w-full px-4 py-3.5 rounded-2xl bg-white border text-sm text-[#1D2766] placeholder:text-[#6B7699] focus:outline-2 focus:outline-[#1D2766] ${
                            pError?.firstName ? 'border-[#DC2626]' : 'border-[#B8E3DC]'
                          }`}
                        />
                        {pError?.firstName && (
                          <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                            {pError.firstName}
                          </p>
                        )}
                      </div>

                      <div className="sm:col-span-5 space-y-1.5">
                        <label
                          htmlFor={`last-name-${idx}`}
                          className="block text-sm font-display font-bold text-[#1D2766]"
                        >
                          {isArabic ? 'اسم العائلة (كما في الجواز)' : 'Last Name (Passport)'}
                        </label>
                        <input
                          id={`last-name-${idx}`}
                          type="text"
                          dir="ltr"
                          value={passenger.lastName}
                          onChange={(e) => updatePassengerField(idx, 'lastName', e.target.value)}
                          placeholder={isArabic ? 'مثال: Almansoor' : 'e.g. Almansoor'}
                          className={`w-full px-4 py-3.5 rounded-2xl bg-white border text-sm text-[#1D2766] placeholder:text-[#6B7699] focus:outline-2 focus:outline-[#1D2766] ${
                            pError?.lastName ? 'border-[#DC2626]' : 'border-[#B8E3DC]'
                          }`}
                        />
                        {pError?.lastName && (
                          <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                            {pError.lastName}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              });
            })()}
          </div>

          {/* Contact & Delivery Details — Once only at the end of Passenger Details */}
          <div className="pt-5 border-t border-[#EBF7F5]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="passenger-email"
                  className="block text-sm font-display font-bold text-[#1D2766]"
                >
                  {isArabic ? 'البريد الإلكتروني للاستلام' : 'Delivery Email Address'}
                </label>
                <input
                  id="passenger-email"
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className={`w-full px-4 py-3.5 rounded-2xl bg-white border text-sm text-[#1D2766] placeholder:text-[#6B7699] focus:outline-2 focus:outline-[#1D2766] ${
                    errors.email ? 'border-[#DC2626]' : 'border-[#B8E3DC]'
                  }`}
                />
                {errors.email && (
                  <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="passenger-phone"
                  className="block text-sm font-display font-bold text-[#1D2766]"
                >
                  {isArabic ? 'واتساب / رقم الهاتف' : 'WhatsApp / Phone'}{' '}
                  <span className="font-normal text-[#4A5578]">
                    {isArabic ? '(اختياري)' : '(Optional)'}
                  </span>
                </label>
                <PhoneCountryInput
                  id="passenger-phone"
                  countryIso={phoneCountryIso}
                  onCountryChange={(country) => setPhoneCountryIso(country.iso)}
                  phoneNumber={phone}
                  onPhoneNumberChange={setPhone}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Step 3 / 05: Delivery & Flexibility Options */}
        <section className="bg-white rounded-3xl border border-[#CBE7E2] p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3 border-b border-[#EBF7F5] pb-4">
            <span className="w-8 h-8 rounded-full bg-[#EAFBF8] border border-[#B8E3DC] font-mono font-bold text-sm flex items-center justify-center text-[#1D2766]">
              {packageMode ? '05' : '03'}
            </span>
            <h2 className="font-display font-bold text-xl text-[#1D2766]">
              {isArabic ? 'خيارات التسليم والصلاحية' : 'Delivery & Validity Options'}
            </h2>
          </div>

          <div
            role="radiogroup"
            aria-label={isArabic ? 'خيار تسليم الحجز' : 'Booking delivery option'}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            <button
              type="button"
              role="radio"
              aria-checked={deliveryOption === 'instant'}
              onClick={() => setDeliveryOption('instant')}
              className={`p-4 rounded-2xl border text-start transition-colors space-y-1.5 cursor-pointer flex flex-col justify-between ${
                deliveryOption === 'instant'
                  ? 'bg-[#EAFBF8] border-[#1D2766] ring-1 ring-[#1D2766]/10'
                  : 'bg-white border-[#CBE7E2] hover:bg-[#F8FEFD]'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-display font-bold text-sm text-[#1D2766]">
                    {isArabic ? 'استلام فوري' : 'Receive Now'}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#1D2766] tabular-nums shrink-0">
                    {deliveryOption === 'instant' && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                    )}
                    20 {currencyLabel}
                  </span>
                </div>
                <p className="text-xs text-[#4A5578] leading-relaxed">
                  {isArabic
                    ? 'يصل خلال بضع دقائق. فعال ومباشر فوراً.'
                    : 'Delivered within a few minutes. Active immediately.'}
                </p>
              </div>
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={deliveryOption === 'live-pnr'}
              onClick={() => setDeliveryOption('live-pnr')}
              className={`p-4 rounded-2xl border text-start transition-colors space-y-1.5 cursor-pointer flex flex-col justify-between ${
                deliveryOption === 'live-pnr'
                  ? 'bg-[#EAFBF8] border-[#1D2766] ring-1 ring-[#1D2766]/10'
                  : 'bg-white border-[#CBE7E2] hover:bg-[#F8FEFD]'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-display font-bold text-sm text-[#1D2766]">
                    {isArabic ? 'حجز PNR مباشر' : 'Live PNR Booking'}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#1D2766] tabular-nums shrink-0">
                    {deliveryOption === 'live-pnr' && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                    )}
                    30 {currencyLabel}
                  </span>
                </div>
                <p className="text-xs text-[#4A5578] leading-relaxed">
                  {isArabic
                    ? 'قابل للاسترجاع والتحقق عبر موقع شركة الطيران. يصل خلال دقائق.'
                    : 'Retrievable on the airline website. Delivered within a few minutes.'}
                </p>
                <p className="text-[11px] font-medium text-[#0F766E] leading-snug pt-0.5">
                  {isArabic
                    ? 'قد نختار تلقائياً أفضل رحلة مناسبة لخط سيرك.'
                    : 'We might automatically select the best flight for your itinerary.'}
                </p>
              </div>
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={deliveryOption === 'scheduled'}
              onClick={() => setDeliveryOption('scheduled')}
              className={`p-4 rounded-2xl border text-start transition-colors space-y-1.5 cursor-pointer flex flex-col justify-between ${
                deliveryOption === 'scheduled'
                  ? 'bg-[#EAFBF8] border-[#1D2766] ring-1 ring-[#1D2766]/10'
                  : 'bg-white border-[#CBE7E2] hover:bg-[#F8FEFD]'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-display font-bold text-sm text-[#1D2766]">
                    {isArabic ? 'اشترِ الآن واستلم لاحقاً' : 'Buy Now, Receive Later'}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#1D2766] tabular-nums shrink-0">
                    {deliveryOption === 'scheduled' && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                    )}
                    31 {currencyLabel}
                  </span>
                </div>
                <p className="text-xs text-[#4A5578] leading-relaxed">
                  {isArabic
                    ? 'جدوِل تفعيل التذكرة في صباح يوم موعد السفارة بالضبط.'
                    : 'Schedule ticket activation on the exact morning of your visa appointment.'}
                </p>
              </div>
            </button>
          </div>

          {deliveryOption === 'scheduled' && (
            <div className="rounded-2xl bg-[#F8FEFD] border border-[#CBE7E2] p-4">
              <div className="max-w-xs">
                <DatePicker
                  id="scheduled-delivery-date"
                  label={isArabic ? 'تاريخ التسليم المجدول' : 'Scheduled Delivery Date'}
                  value={scheduledDate}
                  minDate={addDaysIso(0)}
                  maxDate={departureDate || undefined}
                  onChange={setScheduledDate}
                  error={errors.scheduledDate}
                  compact
                />
              </div>
            </div>
          )}

          {/* Choose Ticket Validity segmented selector */}
          <div className="space-y-2.5 pt-1">
            <div className="flex items-center gap-2 text-sm font-display font-bold text-[#1D2766]">
              <CalendarClock className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
              <span>{isArabic ? 'اختر مدة صلاحية التذكرة' : 'Choose Ticket Validity'}</span>
            </div>

            <div
              role="radiogroup"
              aria-label={isArabic ? 'اختر مدة صلاحية التذكرة' : 'Choose Ticket Validity'}
              className="grid grid-cols-1 sm:grid-cols-3 rounded-2xl border border-[#CBD5E1] overflow-hidden divide-y sm:divide-y-0 sm:divide-x sm:rtl:divide-x-reverse divide-[#E2E8F0] bg-white"
            >
              {([2, 7, 14] as const).map((days) => {
                const isDisabled =
                  daysUntilFlight !== null && daysUntilFlight >= 0 && days > 2 && daysUntilFlight < days;
                const isSelected = effectiveValidityDays === days;
                const surchargeSar = VALIDITY_SURCHARGE_SAR[days];

                return (
                  <button
                    key={days}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={isDisabled}
                    onClick={() => setValidityDays(days)}
                    className={`px-3.5 sm:px-4 py-4 flex items-center justify-between gap-2 text-start text-xs sm:text-[13px] transition-colors tabular-nums ${
                      isDisabled
                        ? 'bg-white text-[#94A3B8] cursor-not-allowed'
                        : isSelected
                          ? 'bg-[#B9E3E1] text-[#0F172A] font-semibold'
                          : 'bg-white text-[#1E293B] hover:bg-[#F4FBFA] cursor-pointer'
                    }`}
                  >
                    <span className="leading-snug">
                      {isArabic
                        ? `${days} ${days === 2 ? 'يوم' : days <= 10 ? 'أيام' : 'يوماً'} - ${surchargeSar === 0 ? 'مجاناً' : `+${surchargeSar} ر.س`}`
                        : `${days} Days - ${surchargeSar === 0 ? 'Free' : `+${surchargeSar} SAR`}`}
                    </span>
                    {isSelected && !isDisabled && (
                      <CheckCircle2
                        className="w-5 h-5 text-[#0F766E] shrink-0"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {unavailableValidityTiers.length > 0 && daysUntilFlight !== null && (
              <p className="flex items-start gap-1.5 text-xs text-[#B45309] leading-relaxed">
                <AlertTriangle
                  className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  {isArabic ? (
                    <>
                      {daysUntilFlight === 0
                        ? 'رحلتك اليوم'
                        : daysUntilFlight === 1
                          ? 'رحلتك خلال يوم واحد'
                          : `رحلتك خلال ${daysUntilFlight} أيام`}
                      ، لذا فإن{' '}
                      {unavailableValidityTiers.length === 2
                        ? 'خياري 7 أيام و 14 يوماً سيتجاوزان موعد رحلتك ولذلك هما غير متاحين.'
                        : `خيار ${unavailableValidityTiers[0]} يوماً سيتجاوز موعد رحلتك ولذلك هو غير متاح.`}
                    </>
                  ) : (
                    <>
                      {daysUntilFlight === 0
                        ? 'You fly today'
                        : daysUntilFlight === 1
                          ? 'You fly in 1 day'
                          : `You fly in ${daysUntilFlight} days`}
                      , so the{' '}
                      {unavailableValidityTiers.length === 2
                        ? '7 Days and 14 Days options would outlast your flight and are not available.'
                        : `${unavailableValidityTiers[0]} Days option would outlast your flight and is not available.`}
                    </>
                  )}
                </span>
              </p>
            )}
          </div>

          <div className="space-y-3 pt-1">
            <label className="flex items-start justify-between gap-4 p-4 rounded-2xl border border-[#CBE7E2] hover:bg-[#F8FEFD] cursor-pointer transition-colors">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={flexibleCorrection}
                  onChange={(e) => setFlexibleCorrection(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-[#1D2766]"
                />
                <div>
                  <p className="font-display font-bold text-sm text-[#1D2766]">
                    {isArabic ? 'حماية التعديل المرن' : 'Flexible Reservation Protection'}
                  </p>
                  <p className="text-xs text-[#4A5578]">
                    {isArabic
                      ? 'تشمل تعديلاً مجانياً واحداً على اسم المسافر أو تاريخ السفر أو الوجهة خلال مدة الصلاحية.'
                      : 'Includes 1 free correction to passenger name, travel date, or destination within validity.'}
                  </p>
                </div>
              </div>
              <span className="font-mono text-sm font-bold text-[#1D2766] shrink-0 tabular-nums">
                +{FLEXIBLE_CORRECTION_SAR} {currencyLabel}
              </span>
            </label>
          </div>

          {/* Special Requests (Optional) */}
          <div className="space-y-2 pt-1">
            <label
              htmlFor="special-requests"
              className="flex items-center gap-2 text-sm font-display font-bold text-[#1D2766]"
            >
              <MessageSquareText className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
              <span>
                {isArabic ? 'طلبات خاصة' : 'Special Requests'}{' '}
                <span className="font-normal text-[#64748B]">
                  {isArabic ? '(اختياري)' : '(Optional)'}
                </span>
              </span>
            </label>
            <textarea
              id="special-requests"
              rows={3}
              maxLength={500}
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              placeholder={
                isArabic
                  ? 'مثال: شركة الطيران المفضلة، مدينة الترانزيت، أو ملاحظات السفارة...'
                  : 'e.g. Preferred airline, transit city, meal or embassy notes...'
              }
              className="w-full px-4 py-3 rounded-2xl bg-white border border-[#CBD5E1] text-sm text-[#1D2766] placeholder:text-[#94A3B8] resize-y focus:outline-none focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/15 transition-colors"
            />
          </div>
        </section>
      </div>

      {/* Right Column: Sticky Order Summary */}
      <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-[#EAFBF8] rounded-3xl border border-[#9FE4D9] p-6 sm:p-7 space-y-6">
        <div className="flex items-center justify-between gap-2 border-b border-[#B8E3DC] pb-4">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic ? 'ملخص الطلب' : 'Order Summary'}
          </h2>
          <span className="px-2.5 py-1 rounded-md bg-[#1D2766] text-white text-xs font-mono font-bold">
            {currencyLabel}
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-[#CBE7E2] p-4 space-y-2.5 text-sm">
          <div className="flex items-center justify-between font-display font-bold text-[#1D2766]">
            <span className="font-mono" dir="ltr">
              {origin || '---'} → {destination || '---'}
            </span>
            <span className="text-xs font-medium text-[#4A5578]">
              {tripType === 'round-trip'
                ? isArabic
                  ? 'ذهاب وعودة'
                  : 'Round-Trip'
                : isArabic
                  ? 'ذهاب فقط'
                  : 'One-Way'}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#4A5578] tabular-nums">
            <User className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              {leadPassenger.firstName || leadPassenger.lastName
                ? `${leadPassenger.title}. ${leadPassenger.firstName} ${leadPassenger.lastName}`.trim() +
                  (totalPassengers > 1 ? ` · ${formatPassengerSummary(passengerCounts, lang)}` : '')
                : formatPassengerSummary(passengerCounts, lang)}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#4A5578] tabular-nums">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {isArabic
                ? `صالح لمدة ${
                    effectiveValidityDays === 14
                      ? '14 يوماً (336 ساعة)'
                      : effectiveValidityDays === 7
                        ? '7 أيام (168 ساعة)'
                        : 'يومان (48 ساعة)'
                  }`
                : `Valid for ${
                    effectiveValidityDays === 14
                      ? '14 days (336h)'
                      : effectiveValidityDays === 7
                        ? '7 days (168h)'
                        : '2 days (48h)'
                  }`}
            </span>
          </div>
          {packageMode && includeHotel && (
            <div className="flex items-center gap-2 text-xs text-[#0F766E] tabular-nums pt-0.5">
              <Building2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">
                {hotelCity.trim() || initialDestCity} ·{' '}
                <span dir="ltr">
                  {hotelCheckInDate} → {hotelCheckOutDate}
                </span>{' '}
                ({hotelNights}{' '}
                {isArabic
                  ? hotelNights === 1
                    ? 'ليلة'
                    : 'ليالٍ'
                  : hotelNights === 1
                    ? 'night'
                    : 'nights'}
                )
              </span>
            </div>
          )}
          {packageMode && includeInsurance && selectedInsurancePlan && (
            <div className="flex items-center gap-2 text-xs text-[#0F766E] pt-0.5">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">
                {isArabic
                  ? selectedInsurancePlan.coverageAmountAr
                  : selectedInsurancePlan.coverageAmount}
              </span>
            </div>
          )}
        </div>

        <div className="space-y-2.5 text-sm tabular-nums">
          <div className="flex items-center justify-between text-[#3D496B]">
            <span>
              {deliveryOption === 'live-pnr'
                ? isArabic
                  ? 'حجز PNR مباشر'
                  : 'Live PNR Booking'
                : deliveryOption === 'scheduled'
                  ? isArabic
                    ? 'اشترِ الآن واستلم لاحقاً'
                    : 'Buy Now, Receive Later'
                  : isArabic
                    ? 'استلام فوري'
                    : 'Receive Now'}
            </span>
            <span className="font-mono font-semibold text-[#1D2766]">
              {BOOKING_TIER_BASE_SAR[deliveryOption]} {currencyLabel}
            </span>
          </div>
          <div className="flex items-center justify-between text-[#3D496B]">
            <span>
              {isArabic
                ? `مدة صلاحية التذكرة (${effectiveValidityDays} ${effectiveValidityDays === 2 ? 'يوم' : effectiveValidityDays === 7 ? 'أيام' : 'يوماً'})`
                : `Ticket Validity (${effectiveValidityDays} Days)`}
            </span>
            <span className="font-mono font-semibold text-[#1D2766]">
              {VALIDITY_SURCHARGE_SAR[effectiveValidityDays] === 0
                ? isArabic
                  ? 'مجاناً'
                  : 'Free'
                : `+${VALIDITY_SURCHARGE_SAR[effectiveValidityDays]} ${currencyLabel}`}
            </span>
          </div>
          {pricing.flexibleUsd > 0 && (
            <div className="flex items-center justify-between text-[#3D496B]">
              <span>{isArabic ? 'التعديل المرن' : 'Flexible Correction'}</span>
              <span className="font-mono font-semibold text-[#1D2766]">
                {FLEXIBLE_CORRECTION_SAR} {currencyLabel}
              </span>
            </div>
          )}

          {pricing.passengersCount > 1 && (
            <div className="flex items-baseline justify-between gap-4 text-[#3D496B]">
              <div className="min-w-0">
                <span>{isArabic ? 'المسافرون' : 'Passengers'}</span>
                <span className="block text-[11px] text-[#4A5578]">
                  {formatPassengerSummary(passengerCounts, lang)}
                </span>
              </div>
              <span className="font-mono font-semibold text-[#1D2766] shrink-0">
                × {pricing.passengersCount}
              </span>
            </div>
          )}

          {pricing.hotelSar > 0 && (
            <div className="flex items-baseline justify-between gap-4 text-[#3D496B]">
              <div className="min-w-0">
                <span>{isArabic ? 'حجز الفندق' : 'Hotel Reservation'}</span>
                <span className="block text-[11px] text-[#4A5578]">
                  {hotelCity.trim() || initialDestCity} · {hotelNights}{' '}
                  {isArabic
                    ? hotelNights === 1
                      ? 'ليلة'
                      : 'ليالٍ'
                    : hotelNights === 1
                      ? 'Night'
                      : 'Nights'}
                </span>
              </div>
              <span className="font-mono font-semibold text-[#1D2766] shrink-0">
                +{pricing.hotelSar} {currencyLabel}
              </span>
            </div>
          )}

          {pricing.insuranceSar > 0 && selectedInsurancePlan && (
            <div className="flex items-baseline justify-between gap-4 text-[#3D496B]">
              <div className="min-w-0">
                <span>{isArabic ? 'تأمين السفر' : 'Travel Insurance'}</span>
                <span className="block text-[11px] text-[#4A5578]">
                  {isArabic
                    ? selectedInsurancePlan.nameAr
                    : selectedInsurancePlan.name}
                  {pricing.passengersCount > 1 ? ` × ${pricing.passengersCount}` : ''}
                </span>
              </div>
              <span className="font-mono font-semibold text-[#1D2766] shrink-0">
                +{pricing.insuranceSar} {currencyLabel}
              </span>
            </div>
          )}

          <div className="pt-3 border-t border-[#B8E3DC] flex items-baseline justify-between">
            <span className="font-display font-bold text-base text-[#1D2766]">
              {isArabic ? 'الإجمالي' : 'Total'}
            </span>
            <div className="text-end">
              <p className="font-mono font-extrabold text-2xl text-[#1D2766]">
                {pricing.totalSar} {currencyLabel}
              </p>
              <p className="inline-flex items-center justify-end gap-1.5 text-xs text-[#4A5578]">
                <Image
                  src="/assets/sar-symbol.png"
                  alt=""
                  width={14}
                  height={14}
                  referrerPolicy="no-referrer"
                  className="w-3.5 h-3.5 object-contain shrink-0"
                />
                <span>{isArabic ? 'ريال سعودي' : 'Saudi Riyals'}</span>
              </p>
            </div>
          </div>
        </div>

        {submitError && (
          <div
            role="alert"
            className="p-3.5 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] text-xs font-medium text-[#B91C1C]"
          >
            {submitError}
          </div>
        )}

        <label className="flex items-start gap-3 cursor-pointer select-none">
          <span className="relative mt-0.5 flex items-center justify-center shrink-0">
            <input
              type="checkbox"
              checked={agreedToTerms}
              onChange={(e) => {
                setAgreedToTerms(e.target.checked);
                if (
                  e.target.checked &&
                  (submitError.includes('Terms & Conditions') || submitError.includes('الشروط والأحكام'))
                ) {
                  setSubmitError('');
                }
              }}
              className="peer sr-only"
            />
            <span className="w-5 h-5 rounded-md border-2 border-[#B8C4D4] bg-white peer-checked:bg-[#0F766E] peer-checked:border-[#0F766E] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#1D2766] transition-colors flex items-center justify-center">
              {agreedToTerms && (
                <Check className="w-3.5 h-3.5 text-white stroke-[3]" aria-hidden="true" />
              )}
            </span>
          </span>
          <span className="text-xs sm:text-[13px] leading-relaxed text-[#3D496B]">
            {isArabic ? (
              <>
                أؤكد صحة جميع البيانات أعلاه وأوافق على{' '}
                <Link
                  href="/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#0F766E] hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  الشروط والأحكام
                </Link>{' '}
                و{' '}
                <Link
                  href="/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#0F766E] hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  سياسة الخصوصية
                </Link>
                .
              </>
            ) : (
              <>
                I confirm all details above are correct and I agree to the{' '}
                <Link
                  href="/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#0F766E] hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  Terms &amp; Conditions
                </Link>{' '}
                and{' '}
                <Link
                  href="/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#0F766E] hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  Privacy Policy
                </Link>
                .
              </>
            )}
          </span>
        </label>

        <button
          type="submit"
          disabled={submitting || !agreedToTerms}
          className="btn-sparkling-gold w-full py-4 px-6 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed font-display font-extrabold text-base flex items-center justify-center gap-2 transition-opacity"
        >
          <Lock className="w-4 h-4" aria-hidden="true" />
          <span>
            {submitting
              ? isArabic
                ? 'جاري إصدار الحجز...'
                : 'Issuing Reservation...'
              : isArabic
                ? `ادفع ${pricing.totalSar.toFixed(2)} ر.س`
                : `Pay SAR ${pricing.totalSar.toFixed(2)}`}
          </span>
        </button>
      </aside>
    </form>
  );
}
