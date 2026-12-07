import { NextRequest, NextResponse } from 'next/server';
import { subscribeNewsletter } from '@/lib/store';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { email?: string };
    const email = body.email?.trim() ?? '';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const result = subscribeNewsletter(email);
    return NextResponse.json(result, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Unable to process newsletter subscription.' },
      { status: 400 }
    );
  }
}
