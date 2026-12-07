import { NextRequest, NextResponse } from 'next/server';
import { addSupportTicket } from '@/lib/store';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      pnr?: string;
      topic?: string;
      message?: string;
    };

    if (!body.name?.trim() || !body.email?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: 'Please provide your name, email address, and message.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email.trim())) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const ticket = addSupportTicket({
      name: body.name.trim(),
      email: body.email.trim(),
      pnr: body.pnr?.trim().toUpperCase() || undefined,
      topic: body.topic?.trim() || 'General Inquiry',
      message: body.message.trim(),
    });

    return NextResponse.json({ ticket }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Unable to submit support inquiry.' },
      { status: 400 }
    );
  }
}
