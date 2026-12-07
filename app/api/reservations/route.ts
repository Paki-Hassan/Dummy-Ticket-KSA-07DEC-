import { NextRequest, NextResponse } from 'next/server';
import {
  createReservationRecord,
  validateBookingInput,
  type BookingInput,
} from '@/lib/booking';
import { lookupReservation, saveReservation } from '@/lib/store';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const pnr = searchParams.get('pnr') ?? '';
  const lastName = searchParams.get('lastName') ?? undefined;

  if (!pnr.trim()) {
    return NextResponse.json(
      { error: 'Please provide a 6-character PNR code.' },
      { status: 400 }
    );
  }

  const found = lookupReservation(pnr, lastName);
  if (!found) {
    return NextResponse.json(
      { error: 'No active reservation matched that PNR and last name.' },
      { status: 404 }
    );
  }

  return NextResponse.json({ reservation: found });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as BookingInput;
    const errors = validateBookingInput(body);

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { error: 'Please review the highlighted booking fields.', errors },
        { status: 400 }
      );
    }

    const record = createReservationRecord(body);
    saveReservation(record);

    return NextResponse.json({ reservation: record }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Unable to process reservation request.' },
      { status: 400 }
    );
  }
}
