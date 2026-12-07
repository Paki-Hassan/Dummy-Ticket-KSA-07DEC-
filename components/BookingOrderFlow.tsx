'use client';

import { useState, useMemo, type FormEvent } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeftRight,
  Calendar,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  Lock,
  MessageSquareText,
  Plane,
  Search,
  User,
} from 'lucide-react';
import type { LiveFlightOffer } from '@/lib/gojinko';
import {
  BOOKING_TIER_BASE_SAR,
  FLEXIBLE_CORRECTION_SAR,
  VALIDITY_SURCHARGE_SAR,
  buildFlightSegments,
  calculateBookingPrice,
  validateBookingInput,
  type BookingInput,
  type BookingTier,
  type PassengerTitle,
  type ReservationRecord,
  type TicketValidityDays,
  type TripType,
  type ValidationErrors,
} from '@/lib/booking';
import { AirportPicker } from './AirportPicker';
import { AirlineLogo } from './AirlineLogo';
import { FlightOfferList } from './FlightOfferList';
import {
  PassengerSelector,
  formatPassengerSummary,
  type PassengerCounts,
} from './PassengerSelector';
import { ReservationTicketCard } from './ReservationTicketCard';

interface BookingOrderFlowProps {
  initialOrigin?: string;
  initialDestination?: string;
  initialTripType?: TripType;
  initialExtended?: boolean;
}

function addDaysIso(days: number): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function BookingOrderFlow({
  initialOrigin = 'RUH',
  initialDestination = 'LHR',
  initialTripType = 'one-way',
  initialExtended = false,
}: BookingOrderFlowProps) {
  const [tripType, setTripType] = useState<TripType>(initialTripType);
  const [origin, setOrigin] = useState(initialOrigin);
  const [destination, setDestination] = useState(initialDestination);
  const [departureDate, setDepartureDate] = useState(() => addDaysIso(14));
  const [returnDate, setReturnDate] = useState(() => addDaysIso(24));
  const [passengerCounts, setPassengerCounts] = useState<PassengerCounts>({
    adults: 1,
    children: 0,
    infants: 0,
  });
  const totalPassengers =
    passengerCounts.adults + passengerCounts.children + passengerCounts.infants;

  const [passengerTitle, setPassengerTitle] = useState<PassengerTitle>('Mr');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [deliveryOption, setDeliveryOption] = useState<BookingTier>('instant');
  const [scheduledDate, setScheduledDate] = useState(() => addDaysIso(3));
  const [flexibleCorrection, setFlexibleCorrection] = useState(false);
  const [specialRequests, setSpecialRequests] = useState('');
  const [validityDays, setValidityDays] = useState<TicketValidityDays>(
    initialExtended ? 14 : 2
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

  const clearAvailabilitySelection = () => {
    setSelectedOfferId(null);
    setLiveFlights([]);
    setAvailabilityError('');
    setHasSearchedFlights(false);
  };

  const handleSearchLiveFlights = async () => {
    setAvailabilityError('');
    if (!origin || !destination || origin.toUpperCase() === destination.toUpperCase()) {
      setAvailabilityError('Select two different airports before checking availability.');
      return;
    }
    if (!departureDate) {
      setAvailabilityError('Select a departure date first.');
      return;
    }
    if (tripType === 'round-trip' && (!returnDate || returnDate < departureDate)) {
      setAvailabilityError('Select a return date on or after your departure date.');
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
        setAvailabilityError(data.error ?? 'Could not fetch live airline availability.');
        return;
      }

      const offers = data.flights ?? [];
      setLiveFlights(offers);
      setSelectedOfferId(offers[0]?.id ?? null);
    } catch {
      setLiveFlights([]);
      setSelectedOfferId(null);
      setAvailabilityError('Network error while checking live airline availability.');
    } finally {
      setSearchingFlights(false);
    }
  };

  const currentInput: BookingInput = useMemo(
    () => ({
      tripType,
      origin,
      destination,
      departureDate,
      returnDate: tripType === 'round-trip' ? returnDate : undefined,
      passengerTitle,
      firstName,
      lastName,
      email,
      phone,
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
    }),
    [
      tripType,
      origin,
      destination,
      departureDate,
      returnDate,
      passengerTitle,
      firstName,
      lastName,
      email,
      phone,
      deliveryOption,
      scheduledDate,
      flexibleCorrection,
      effectiveValidityDays,
      totalPassengers,
      passengerCounts,
      specialRequests,
      selectedOffer,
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
    const prevOrigin = origin;
    setOrigin(destination);
    setDestination(prevOrigin);
    clearAvailabilitySelection();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const validation = validateBookingInput(currentInput);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    if (!agreedToTerms) {
      setSubmitError('Please confirm your details and agree to the Terms & Conditions and Privacy Policy.');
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
        setSubmitError(data.error ?? 'Could not create reservation. Please check your details.');
        setSubmitting(false);
        return;
      }

      // Persist in localStorage so /verify always finds bookings made in this browser session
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
      setSubmitError('Network error while creating reservation. Please try again.');
      setSubmitting(false);
    }
  };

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
                Reservation Confirmed — PNR {confirmed.pnr}
              </h2>
              <p className="text-sm text-[#3D496B]">
                Your verifiable flight itinerary has been generated and dispatched to{' '}
                <strong className="text-[#1D2766]">{confirmed.email}</strong>.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmed(null);
              setFirstName('');
              setLastName('');
              setEmail('');
            }}
            className="no-print px-5 py-2.5 rounded-full bg-white hover:bg-[#F7FEFC] border border-[#BBE5C0] text-xs font-display font-bold text-[#1D2766] transition-colors whitespace-nowrap self-start sm:self-center"
          >
            Book Another Ticket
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
                Flight Route &amp; Dates
              </h2>
            </div>

            <div
              role="group"
              aria-label="Trip Type"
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
                  {mode === 'one-way' ? 'One-Way' : 'Round-Trip'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-end">
            <div className="md:col-span-5">
              <AirportPicker
                id="origin-airport"
                label="From"
                value={origin}
                onChange={(val) => {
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
                aria-label="Swap departure and arrival airports"
                className="w-11 h-11 rounded-full bg-[#EAFBF8] hover:bg-[#D5F7F1] border border-[#B8E3DC] flex items-center justify-center text-[#1D2766] transition-colors"
              >
                <ArrowLeftRight className="w-4 h-4" />
              </button>
            </div>

            <div className="md:col-span-5">
              <AirportPicker
                id="destination-airport"
                label="To"
                value={destination}
                onChange={(val) => {
                  setDestination(val);
                  clearAvailabilitySelection();
                }}
                error={errors.destination}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="departure-date"
                className="block text-sm font-display font-bold text-[#1D2766]"
              >
                Departure Date
              </label>
              <div className="relative">
                <Calendar
                  className="w-4 h-4 text-[#4A5578] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="departure-date"
                  type="date"
                  value={departureDate}
                  onChange={(e) => {
                    setDepartureDate(e.target.value);
                    clearAvailabilitySelection();
                  }}
                  className={`w-full pl-10 pr-4 py-3.5 rounded-2xl bg-white border text-sm text-[#1D2766] tabular-nums focus:outline-2 focus:outline-[#1D2766] ${
                    errors.departureDate ? 'border-[#DC2626]' : 'border-[#B8E3DC]'
                  }`}
                />
              </div>
              {errors.departureDate && (
                <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                  {errors.departureDate}
                </p>
              )}
            </div>

            {tripType === 'round-trip' && (
              <div className="space-y-1.5">
                <label
                  htmlFor="return-date"
                  className="block text-sm font-display font-bold text-[#1D2766]"
                >
                  Return Date
                </label>
                <div className="relative">
                  <Calendar
                    className="w-4 h-4 text-[#4A5578] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="return-date"
                    type="date"
                    value={returnDate}
                    onChange={(e) => {
                      setReturnDate(e.target.value);
                      clearAvailabilitySelection();
                    }}
                    className={`w-full pl-10 pr-4 py-3.5 rounded-2xl bg-white border text-sm text-[#1D2766] tabular-nums focus:outline-2 focus:outline-[#1D2766] ${
                      errors.returnDate ? 'border-[#DC2626]' : 'border-[#B8E3DC]'
                    }`}
                  />
                </div>
                {errors.returnDate && (
                  <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                    {errors.returnDate}
                  </p>
                )}
              </div>
            )}
          </div>

          <PassengerSelector
            value={passengerCounts}
            onChange={setPassengerCounts}
            maxPassengers={9}
          />

          {/* Live Airline Availability Search (Gojinko) */}
          <div className="space-y-3 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-display font-bold text-[#1D2766]">
                  Live Airline Availability
                </p>
                <p className="text-[11px] text-[#4A5578]">
                  Check real flights and schedules for your route to pick a specific airline &amp; flight number.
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
                    <span>Checking availability...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Check Available Flights</span>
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
                No live flights were returned for {origin} → {destination} on {departureDate}. Try another date, or proceed with an auto-matched itinerary below.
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
                      ? 'Selected live airline itinerary'
                      : 'Auto-selected verifiable GDS itinerary'}
                  </span>
                </p>
                {previewFlight.isLive && (
                  <button
                    type="button"
                    onClick={() => setSelectedOfferId(null)}
                    className="text-[11px] font-medium text-[#4A5578] hover:text-[#1D2766] underline"
                  >
                    Use auto-match instead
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
                        <span className="font-mono">{seg.flightNumber}</span> · {seg.airlineName}
                      </span>
                    </span>
                    <span className="text-[#4A5578]">
                      {seg.originIata} ({seg.departureTime}) → {seg.destinationIata} ({seg.arrivalTime}) · {seg.departureDate}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Step 2: Passenger Details */}
        <section className="bg-white rounded-3xl border border-[#CBE7E2] p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3 border-b border-[#EBF7F5] pb-4">
            <span className="w-8 h-8 rounded-full bg-[#EAFBF8] border border-[#B8E3DC] font-mono font-bold text-sm flex items-center justify-center text-[#1D2766]">
              02
            </span>
            <h2 className="font-display font-bold text-xl text-[#1D2766]">
              Passenger Details
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-3 space-y-1.5">
              <label
                htmlFor="passenger-title"
                className="block text-sm font-display font-bold text-[#1D2766]"
              >
                Title
              </label>
              <select
                id="passenger-title"
                value={passengerTitle}
                onChange={(e) => setPassengerTitle(e.target.value as PassengerTitle)}
                className="w-full px-3.5 py-3.5 rounded-2xl bg-white border border-[#B8E3DC] text-sm text-[#1D2766] focus:outline-2 focus:outline-[#1D2766]"
              >
                <option value="Mr">Mr</option>
                <option value="Ms">Ms</option>
                <option value="Mrs">Mrs</option>
              </select>
            </div>

            <div className="sm:col-span-4 space-y-1.5">
              <label
                htmlFor="first-name"
                className="block text-sm font-display font-bold text-[#1D2766]"
              >
                First Name (Passport)
              </label>
              <input
                id="first-name"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="e.g. Tariq"
                className={`w-full px-4 py-3.5 rounded-2xl bg-white border text-sm text-[#1D2766] placeholder:text-[#6B7699] focus:outline-2 focus:outline-[#1D2766] ${
                  errors.firstName ? 'border-[#DC2626]' : 'border-[#B8E3DC]'
                }`}
              />
              {errors.firstName && (
                <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                  {errors.firstName}
                </p>
              )}
            </div>

            <div className="sm:col-span-5 space-y-1.5">
              <label
                htmlFor="last-name"
                className="block text-sm font-display font-bold text-[#1D2766]"
              >
                Last Name (Passport)
              </label>
              <input
                id="last-name"
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="e.g. Almansoor"
                className={`w-full px-4 py-3.5 rounded-2xl bg-white border text-sm text-[#1D2766] placeholder:text-[#6B7699] focus:outline-2 focus:outline-[#1D2766] ${
                  errors.lastName ? 'border-[#DC2626]' : 'border-[#B8E3DC]'
                }`}
              />
              {errors.lastName && (
                <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                  {errors.lastName}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="passenger-email"
                className="block text-sm font-display font-bold text-[#1D2766]"
              >
                Delivery Email Address
              </label>
              <input
                id="passenger-email"
                type="email"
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
                WhatsApp / Phone <span className="font-normal text-[#4A5578]">(Optional)</span>
              </label>
              <input
                id="passenger-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+966 5X XXX XXXX"
                className="w-full px-4 py-3.5 rounded-2xl bg-white border border-[#B8E3DC] text-sm text-[#1D2766] placeholder:text-[#6B7699] focus:outline-2 focus:outline-[#1D2766]"
              />
            </div>
          </div>
        </section>

        {/* Step 3: Delivery & Flexibility Options */}
        <section className="bg-white rounded-3xl border border-[#CBE7E2] p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3 border-b border-[#EBF7F5] pb-4">
            <span className="w-8 h-8 rounded-full bg-[#EAFBF8] border border-[#B8E3DC] font-mono font-bold text-sm flex items-center justify-center text-[#1D2766]">
              03
            </span>
            <h2 className="font-display font-bold text-xl text-[#1D2766]">
              Delivery &amp; Validity Options
            </h2>
          </div>

          <div
            role="radiogroup"
            aria-label="Booking delivery option"
            className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            <button
              type="button"
              role="radio"
              aria-checked={deliveryOption === 'instant'}
              onClick={() => setDeliveryOption('instant')}
              className={`p-4 rounded-2xl border text-left transition-colors space-y-1.5 cursor-pointer flex flex-col justify-between ${
                deliveryOption === 'instant'
                  ? 'bg-[#EAFBF8] border-[#1D2766] ring-1 ring-[#1D2766]/10'
                  : 'bg-white border-[#CBE7E2] hover:bg-[#F8FEFD]'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-display font-bold text-sm text-[#1D2766]">
                    Receive Now
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#1D2766] tabular-nums shrink-0">
                    {deliveryOption === 'instant' && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                    )}
                    20 SAR
                  </span>
                </div>
                <p className="text-xs text-[#4A5578] leading-relaxed">
                  Delivered within a few minutes. Active immediately.
                </p>
              </div>
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={deliveryOption === 'live-pnr'}
              onClick={() => setDeliveryOption('live-pnr')}
              className={`p-4 rounded-2xl border text-left transition-colors space-y-1.5 cursor-pointer flex flex-col justify-between ${
                deliveryOption === 'live-pnr'
                  ? 'bg-[#EAFBF8] border-[#1D2766] ring-1 ring-[#1D2766]/10'
                  : 'bg-white border-[#CBE7E2] hover:bg-[#F8FEFD]'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-display font-bold text-sm text-[#1D2766]">
                    Live PNR Booking
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#1D2766] tabular-nums shrink-0">
                    {deliveryOption === 'live-pnr' && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                    )}
                    30 SAR
                  </span>
                </div>
                <p className="text-xs text-[#4A5578] leading-relaxed">
                  Retrievable on the airline website. Delivered within a few minutes.
                </p>
                <p className="text-[11px] font-medium text-[#0F766E] leading-snug pt-0.5">
                  We might automatically select the best flight for your itinerary.
                </p>
              </div>
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={deliveryOption === 'scheduled'}
              onClick={() => setDeliveryOption('scheduled')}
              className={`p-4 rounded-2xl border text-left transition-colors space-y-1.5 cursor-pointer flex flex-col justify-between ${
                deliveryOption === 'scheduled'
                  ? 'bg-[#EAFBF8] border-[#1D2766] ring-1 ring-[#1D2766]/10'
                  : 'bg-white border-[#CBE7E2] hover:bg-[#F8FEFD]'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-display font-bold text-sm text-[#1D2766]">
                    Buy Now, Receive Later
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#1D2766] tabular-nums shrink-0">
                    {deliveryOption === 'scheduled' && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                    )}
                    31 SAR
                  </span>
                </div>
                <p className="text-xs text-[#4A5578] leading-relaxed">
                  Schedule ticket activation on the exact morning of your visa appointment.
                </p>
              </div>
            </button>
          </div>

          {deliveryOption === 'scheduled' && (
            <div className="rounded-2xl bg-[#F8FEFD] border border-[#CBE7E2] p-4 space-y-1.5">
              <label
                htmlFor="scheduled-delivery-date"
                className="block text-xs font-display font-bold text-[#1D2766]"
              >
                Scheduled Delivery Date
              </label>
              <div className="relative max-w-xs">
                <Calendar
                  className="w-4 h-4 text-[#4A5578] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="scheduled-delivery-date"
                  type="date"
                  value={scheduledDate}
                  max={departureDate || undefined}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border text-sm text-[#1D2766] tabular-nums focus:outline-2 focus:outline-[#1D2766] ${
                    errors.scheduledDate ? 'border-[#DC2626]' : 'border-[#B8E3DC]'
                  }`}
                />
              </div>
              {errors.scheduledDate && (
                <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                  {errors.scheduledDate}
                </p>
              )}
            </div>
          )}

          {/* Choose Ticket Validity segmented selector */}
          <div className="space-y-2.5 pt-1">
            <div className="flex items-center gap-2 text-sm font-display font-bold text-[#1D2766]">
              <CalendarClock className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
              <span>Choose Ticket Validity</span>
            </div>

            <div
              role="radiogroup"
              aria-label="Choose Ticket Validity"
              className="grid grid-cols-1 sm:grid-cols-3 rounded-2xl border border-[#CBD5E1] overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0] bg-white"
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
                    className={`px-3.5 sm:px-4 py-4 flex items-center justify-between gap-2 text-left text-xs sm:text-[13px] transition-colors tabular-nums ${
                      isDisabled
                        ? 'bg-white text-[#94A3B8] cursor-not-allowed'
                        : isSelected
                          ? 'bg-[#B9E3E1] text-[#0F172A] font-semibold'
                          : 'bg-white text-[#1E293B] hover:bg-[#F4FBFA] cursor-pointer'
                    }`}
                  >
                    <span className="leading-snug">
                      {days} Days - {surchargeSar === 0 ? 'Free' : `+${surchargeSar} SAR`}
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
                  {daysUntilFlight === 0
                    ? 'You fly today'
                    : daysUntilFlight === 1
                      ? 'You fly in 1 day'
                      : `You fly in ${daysUntilFlight} days`}
                  , so the{' '}
                  {unavailableValidityTiers.length === 2
                    ? '7 Days and 14 Days options would outlast your flight and are not available.'
                    : `${unavailableValidityTiers[0]} Days option would outlast your flight and is not available.`}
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
                    Flexible Reservation Protection
                  </p>
                  <p className="text-xs text-[#4A5578]">
                    Includes 1 free correction to passenger name, travel date, or destination within validity.
                  </p>
                </div>
              </div>
              <span className="font-mono text-sm font-bold text-[#1D2766] shrink-0 tabular-nums">
                +{FLEXIBLE_CORRECTION_SAR} SAR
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
                Special Requests{' '}
                <span className="font-normal text-[#64748B]">(Optional)</span>
              </span>
            </label>
            <textarea
              id="special-requests"
              rows={3}
              maxLength={500}
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              placeholder="e.g. Preferred airline, transit city, meal or embassy notes..."
              className="w-full px-4 py-3 rounded-2xl bg-white border border-[#CBD5E1] text-sm text-[#1D2766] placeholder:text-[#94A3B8] resize-y focus:outline-none focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/15 transition-colors"
            />
          </div>
        </section>
      </div>

      {/* Right Column: Sticky Order Summary */}
      <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-[#EAFBF8] rounded-3xl border border-[#9FE4D9] p-6 sm:p-7 space-y-6">
        <div className="flex items-center justify-between gap-2 border-b border-[#B8E3DC] pb-4">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">Order Summary</h2>
          <span className="px-2.5 py-1 rounded-md bg-[#1D2766] text-white text-xs font-mono font-bold">
            SAR
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-[#CBE7E2] p-4 space-y-2.5 text-sm">
          <div className="flex items-center justify-between font-display font-bold text-[#1D2766]">
            <span className="font-mono">
              {origin || '---'} → {destination || '---'}
            </span>
            <span className="text-xs font-medium text-[#4A5578]">
              {tripType === 'round-trip' ? 'Round-Trip' : 'One-Way'}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#4A5578] tabular-nums">
            <User className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {firstName || lastName
                ? `${passengerTitle}. ${firstName} ${lastName}`.trim() +
                  (totalPassengers > 1 ? ` · ${formatPassengerSummary(passengerCounts)}` : '')
                : formatPassengerSummary(passengerCounts)}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#4A5578] tabular-nums">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              Valid for{' '}
              {effectiveValidityDays === 14
                ? '14 days (336h)'
                : effectiveValidityDays === 7
                  ? '7 days (168h)'
                  : '2 days (48h)'}
            </span>
          </div>
        </div>

        <div className="space-y-2.5 text-sm tabular-nums">
          <div className="flex items-center justify-between text-[#3D496B]">
            <span>
              {deliveryOption === 'live-pnr'
                ? 'Live PNR Booking'
                : deliveryOption === 'scheduled'
                  ? 'Buy Now, Receive Later'
                  : 'Receive Now'}
            </span>
            <span className="font-mono font-semibold text-[#1D2766]">
              {BOOKING_TIER_BASE_SAR[deliveryOption]} SAR
            </span>
          </div>
          <div className="flex items-center justify-between text-[#3D496B]">
            <span>Ticket Validity ({effectiveValidityDays} Days)</span>
            <span className="font-mono font-semibold text-[#1D2766]">
              {VALIDITY_SURCHARGE_SAR[effectiveValidityDays] === 0
                ? 'Free'
                : `+${VALIDITY_SURCHARGE_SAR[effectiveValidityDays]} SAR`}
            </span>
          </div>
          {pricing.flexibleUsd > 0 && (
            <div className="flex items-center justify-between text-[#3D496B]">
              <span>Flexible Correction</span>
              <span className="font-mono font-semibold text-[#1D2766]">
                {FLEXIBLE_CORRECTION_SAR} SAR
              </span>
            </div>
          )}

          {pricing.passengersCount > 1 && (
            <div className="flex items-center justify-between text-[#3D496B]">
              <span>Passengers</span>
              <span className="font-mono font-semibold text-[#1D2766]">
                × {pricing.passengersCount} ({formatPassengerSummary(passengerCounts)})
              </span>
            </div>
          )}

          <div className="pt-3 border-t border-[#B8E3DC] flex items-baseline justify-between">
            <span className="font-display font-bold text-base text-[#1D2766]">Total</span>
            <div className="text-right">
              <p className="font-mono font-extrabold text-2xl text-[#1D2766]">
                {pricing.totalSar} SAR
              </p>
              <p className="text-xs text-[#4A5578]">Saudi Riyals (VAT incl.)</p>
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
                if (e.target.checked && submitError.includes('Terms & Conditions')) {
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
              ? 'Issuing Reservation...'
              : `Pay SAR ${pricing.totalSar.toFixed(2)}`}
          </span>
        </button>
      </aside>
    </form>
  );
}
