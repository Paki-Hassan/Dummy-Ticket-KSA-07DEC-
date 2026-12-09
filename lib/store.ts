import { SAMPLE_RESERVATION, type ReservationRecord } from './booking';

// In-memory reservation registry seeded with the deterministic sample reservation
const globalStore = globalThis as unknown as {
  __dtkReservations?: Map<string, ReservationRecord>;
  __dtkSupportTickets?: Array<{
    id: string;
    name: string;
    email: string;
    pnr?: string;
    topic: string;
    message: string;
    createdAt: string;
  }>;
  __dtkNewsletter?: Set<string>;
};

if (!globalStore.__dtkReservations) {
  globalStore.__dtkReservations = new Map<string, ReservationRecord>();
  globalStore.__dtkReservations.set(SAMPLE_RESERVATION.pnr, SAMPLE_RESERVATION);
}

if (!globalStore.__dtkSupportTickets) {
  globalStore.__dtkSupportTickets = [];
}

if (!globalStore.__dtkNewsletter) {
  globalStore.__dtkNewsletter = new Set<string>();
}

export function saveReservation(record: ReservationRecord): ReservationRecord {
  globalStore.__dtkReservations!.set(record.pnr.toUpperCase(), record);
  return record;
}

export function lookupReservation(pnr: string, lastName?: string): ReservationRecord | null {
  const normalizedPnr = pnr.trim().toUpperCase();
  const found = globalStore.__dtkReservations!.get(normalizedPnr);
  if (!found) return null;
  if (lastName && lastName.trim().length > 0) {
    const cleanInput = lastName.trim().replace(/\s+/g, '').toUpperCase();
    const cleanStored = found.lastName.replace(/\s+/g, '').toUpperCase();
    const matchesAnyPassenger =
      found.passengers?.some(
        (p) => p.lastName.replace(/\s+/g, '').toUpperCase() === cleanInput
      ) ?? false;
    if (cleanInput !== cleanStored && !matchesAnyPassenger) return null;
  }
  return found;
}

export function addSupportTicket(ticket: {
  name: string;
  email: string;
  pnr?: string;
  topic: string;
  message: string;
}) {
  const entry = {
    id: `SUP-${Math.floor(100000 + Math.random() * 900000)}`,
    ...ticket,
    createdAt: new Date().toISOString(),
  };
  globalStore.__dtkSupportTickets!.push(entry);
  return entry;
}

export function subscribeNewsletter(email: string): { subscribed: boolean; email: string } {
  const clean = email.trim().toLowerCase();
  globalStore.__dtkNewsletter!.add(clean);
  return { subscribed: true, email: clean };
}
