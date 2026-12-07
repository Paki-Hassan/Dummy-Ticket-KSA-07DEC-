import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateBookingPrice,
  validateBookingInput,
  generatePnrCode,
  buildFlightSegments,
  createReservationRecord,
  SAMPLE_RESERVATION,
  type BookingInput,
} from './booking';
import { searchAirports, findAirport } from './airports';

test('calculateBookingPrice computes base one-way and add-on totals accurately in USD and SAR', () => {
  const base = calculateBookingPrice({
    tripType: 'one-way',
    deliveryMode: 'instant',
    flexibleCorrection: false,
    extendedValidity: false,
  });
  assert.equal(base.totalUsd, 8);
  assert.equal(base.totalSar, 30);
  assert.equal(base.validityHours, 48);

  const upgraded = calculateBookingPrice({
    tripType: 'round-trip',
    deliveryMode: 'scheduled',
    flexibleCorrection: true,
    extendedValidity: true,
    passengersCount: 2,
  });
  // (8 + 3 + 4 + 6) * 2 = 42 USD -> 158 SAR
  assert.equal(upgraded.perPassengerUsd, 21);
  assert.equal(upgraded.totalUsd, 42);
  assert.equal(upgraded.totalSar, Math.round(42 * 3.75));
  assert.equal(upgraded.validityHours, 336);
});

test('validateBookingInput catches missing fields, identical airports, and invalid dates', () => {
  const refDate = new Date('2026-12-06T00:00:00Z');
  const badInput: BookingInput = {
    tripType: 'round-trip',
    origin: 'RUH',
    destination: 'RUH',
    departureDate: '2026-12-01',
    returnDate: '2026-11-30',
    passengerTitle: 'Mr',
    firstName: 'A',
    lastName: '',
    email: 'not-an-email',
    deliveryMode: 'scheduled',
    scheduledDate: '',
    flexibleCorrection: false,
    extendedValidity: false,
  };

  const errors = validateBookingInput(badInput, refDate);
  assert.ok(errors.destination);
  assert.ok(errors.departureDate);
  assert.ok(errors.returnDate);
  assert.ok(errors.firstName);
  assert.ok(errors.lastName);
  assert.ok(errors.email);
  assert.ok(errors.scheduledDate);
});

test('validateBookingInput accepts valid KSA to Schengen round-trip input', () => {
  const refDate = new Date('2026-12-06T00:00:00Z');
  const goodInput: BookingInput = {
    tripType: 'round-trip',
    origin: 'RUH',
    destination: 'CDG',
    departureDate: '2026-12-20',
    returnDate: '2027-01-04',
    passengerTitle: 'Ms',
    firstName: 'Noura',
    lastName: 'Alqahtani',
    email: 'noura@example.com',
    deliveryMode: 'instant',
    flexibleCorrection: true,
    extendedValidity: false,
  };

  const errors = validateBookingInput(goodInput, refDate);
  assert.deepEqual(errors, {});
});

test('generatePnrCode creates deterministic 6-character alphanumeric codes without ambiguous chars', () => {
  const pnrA = generatePnrCode('RUH-LHR-2027');
  const pnrB = generatePnrCode('RUH-LHR-2027');
  assert.equal(pnrA.length, 6);
  assert.equal(pnrA, pnrB);
  assert.match(pnrA, /^[A-HJ-NP-Z2-9]{6}$/);
});

test('buildFlightSegments generates outbound and return segments for round-trip', () => {
  const { segments, gdsSystem } = buildFlightSegments({
    tripType: 'round-trip',
    origin: 'JED',
    destination: 'LHR',
    departureDate: '2027-01-10',
    returnDate: '2027-01-24',
    passengerTitle: 'Mr',
    firstName: 'Fahad',
    lastName: 'Alharbi',
    email: 'fahad@example.com',
    deliveryMode: 'instant',
    flexibleCorrection: false,
    extendedValidity: false,
  });

  assert.equal(segments.length, 2);
  assert.equal(segments[0].originIata, 'JED');
  assert.equal(segments[0].destinationIata, 'LHR');
  assert.equal(segments[1].originIata, 'LHR');
  assert.equal(segments[1].destinationIata, 'JED');
  assert.equal(segments[0].airlineName, 'Saudia');
  assert.equal(gdsSystem, 'Amadeus GDS');
});

test('createReservationRecord formats names uppercase and computes validUntil accurately', () => {
  const rec = createReservationRecord(
    {
      tripType: 'one-way',
      origin: 'DMM',
      destination: 'DXB',
      departureDate: '2027-03-01',
      passengerTitle: 'Mr',
      firstName: 'salman',
      lastName: 'alotaibi',
      email: 'salman@example.com',
      deliveryMode: 'instant',
      flexibleCorrection: false,
      extendedValidity: true,
    },
    {
      pnrOverride: 'DMM92K',
      now: new Date('2026-12-06T12:00:00Z'),
    }
  );

  assert.equal(rec.pnr, 'DMM92K');
  assert.equal(rec.firstName, 'SALMAN');
  assert.equal(rec.lastName, 'ALOTAIBI');
  assert.equal(rec.totalUsd, 14);
  assert.equal(rec.validityHours, 336);
  assert.equal(SAMPLE_RESERVATION.pnr, 'K7M9QX');
});

test('airport directory finds Saudi hubs and filters search queries', () => {
  assert.equal(findAirport('ruh')?.city, 'Riyadh');
  const results = searchAirports('Jeddah');
  assert.equal(results.length, 1);
  assert.equal(results[0].iata, 'JED');
});
