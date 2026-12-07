import { NextRequest, NextResponse } from 'next/server';
import { GojinkoApiError, searchGojinkoAvailability } from '@/lib/gojinko';
import type { TripType } from '@/lib/booking';

const IATA_REGEX = /^[A-Z]{3}$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      origin?: string;
      destination?: string;
      departureDate?: string;
      returnDate?: string;
      tripType?: TripType;
      maxStops?: number;
    };

    const origin = (body.origin ?? '').trim().toUpperCase();
    const destination = (body.destination ?? '').trim().toUpperCase();
    const departureDate = (body.departureDate ?? '').trim();
    const returnDate = body.returnDate?.trim();
    const tripType: TripType = body.tripType === 'round-trip' ? 'round-trip' : 'one-way';

    if (!IATA_REGEX.test(origin) || !IATA_REGEX.test(destination)) {
      return NextResponse.json(
        { error: 'Please select valid 3-letter departure and arrival airport codes.' },
        { status: 400 }
      );
    }
    if (origin === destination) {
      return NextResponse.json(
        { error: 'Arrival airport must be different from departure airport.' },
        { status: 400 }
      );
    }
    if (!DATE_REGEX.test(departureDate)) {
      return NextResponse.json(
        { error: 'Please select a valid departure date (YYYY-MM-DD).' },
        { status: 400 }
      );
    }
    if (tripType === 'round-trip' && (!returnDate || !DATE_REGEX.test(returnDate))) {
      return NextResponse.json(
        { error: 'Please select a valid return date for round-trip searches.' },
        { status: 400 }
      );
    }

    const result = await searchGojinkoAvailability({
      origin,
      destination,
      departureDate,
      returnDate: tripType === 'round-trip' ? returnDate : undefined,
      tripType,
      maxStops: typeof body.maxStops === 'number' ? body.maxStops : undefined,
    });

    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    if (err instanceof GojinkoApiError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json(
      { error: 'Unable to check airline availability right now.' },
      { status: 500 }
    );
  }
}
