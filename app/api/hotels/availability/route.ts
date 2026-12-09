import { NextRequest, NextResponse } from 'next/server';
import { GojinkoApiError, searchGojinkoHotels } from '@/lib/gojinko';

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      city?: string;
      checkInDate?: string;
      checkOutDate?: string;
      adults?: number;
      children?: number;
    };

    const city = (body.city ?? '').trim();
    const checkInDate = (body.checkInDate ?? '').trim();
    const checkOutDate = (body.checkOutDate ?? '').trim();

    if (city.length < 2) {
      return NextResponse.json(
        { error: 'Please enter a valid hotel city or destination.' },
        { status: 400 }
      );
    }
    if (!DATE_REGEX.test(checkInDate) || !DATE_REGEX.test(checkOutDate)) {
      return NextResponse.json(
        { error: 'Please select valid hotel check-in and check-out dates (YYYY-MM-DD).' },
        { status: 400 }
      );
    }
    if (checkOutDate <= checkInDate) {
      return NextResponse.json(
        { error: 'Hotel check-out date must be after the check-in date.' },
        { status: 400 }
      );
    }

    const result = await searchGojinkoHotels({
      city,
      checkInDate,
      checkOutDate,
      adults: typeof body.adults === 'number' ? body.adults : 1,
      children: typeof body.children === 'number' ? body.children : 0,
    });

    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    if (err instanceof GojinkoApiError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json(
      { error: 'Unable to check hotel availability right now.' },
      { status: 500 }
    );
  }
}
