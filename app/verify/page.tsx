'use client';

import { Suspense, useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Search, ShieldCheck } from 'lucide-react';
import { SAMPLE_RESERVATION, type ReservationRecord } from '@/lib/booking';
import { ReservationTicketCard } from '@/components/ReservationTicketCard';

function VerifyLookupContent() {
  const searchParams = useSearchParams();
  const [pnr, setPnr] = useState(searchParams.get('pnr') ?? '');
  const [lastName, setLastName] = useState(searchParams.get('lastName') ?? '');
  const [result, setResult] = useState<ReservationRecord | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const performLookup = async (code: string, surname: string) => {
    setError('');
    setResult(null);
    const cleanPnr = code.trim().toUpperCase();
    if (!cleanPnr) {
      setError('Please enter a 6-character PNR code.');
      return;
    }

    setLoading(true);
    try {
      const qs = new URLSearchParams({ pnr: cleanPnr });
      if (surname.trim()) qs.set('lastName', surname.trim());
      const res = await fetch(`/api/reservations?${qs.toString()}`);
      if (res.ok) {
        const data = (await res.json()) as { reservation: ReservationRecord };
        setResult(data.reservation);
        setLoading(false);
        return;
      }

      // Check localStorage session bookings as backup
      try {
        const raw = localStorage.getItem('dtk_reservations');
        const list = raw ? (JSON.parse(raw) as ReservationRecord[]) : [];
        const localMatch = list.find((r) => {
          if (r.pnr.toUpperCase() !== cleanPnr) return false;
          if (surname.trim()) {
            return (
              r.lastName.replace(/\s+/g, '').toUpperCase() ===
              surname.trim().replace(/\s+/g, '').toUpperCase()
            );
          }
          return true;
        });
        if (localMatch) {
          setResult(localMatch);
          setLoading(false);
          return;
        }
      } catch {
        // ignore storage errors
      }

      setError('No active reservation matched that PNR and last name. Check spelling or try sample PNR K7M9QX.');
    } catch {
      setError('Unable to verify PNR right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const initialPnrParam = searchParams.get('pnr') ?? '';
  const initialLastParam = searchParams.get('lastName') ?? '';

  useEffect(() => {
    if (!initialPnrParam) return;
    let active = true;
    const cleanPnr = initialPnrParam.trim().toUpperCase();
    const qs = new URLSearchParams({ pnr: cleanPnr });
    if (initialLastParam.trim()) qs.set('lastName', initialLastParam.trim());

    fetch(`/api/reservations?${qs.toString()}`)
      .then(async (res) => {
        if (!active) return;
        if (res.ok) {
          const data = (await res.json()) as { reservation: ReservationRecord };
          setResult(data.reservation);
          setError('');
          return;
        }
        try {
          const raw = localStorage.getItem('dtk_reservations');
          const list = raw ? (JSON.parse(raw) as ReservationRecord[]) : [];
          const localMatch = list.find((r) => r.pnr.toUpperCase() === cleanPnr);
          if (localMatch) {
            setResult(localMatch);
            setError('');
            return;
          }
        } catch {
          // ignore
        }
        setError('No active reservation matched that PNR and last name.');
      })
      .catch(() => {
        if (active) setError('Unable to verify PNR right now.');
      });

    return () => {
      active = false;
    };
  }, [initialPnrParam, initialLastParam]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void performLookup(pnr, lastName);
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl border border-[#CBE7E2] p-6 sm:p-8 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
          <div className="sm:col-span-4 space-y-1.5">
            <label
              htmlFor="verify-pnr"
              className="block text-sm font-display font-bold text-[#1D2766]"
            >
              6-Character PNR Code
            </label>
            <input
              id="verify-pnr"
              type="text"
              maxLength={8}
              value={pnr}
              onChange={(e) => setPnr(e.target.value.toUpperCase())}
              placeholder="e.g. K7M9QX"
              className="w-full px-4 py-3.5 rounded-2xl bg-white border border-[#B8E3DC] font-mono font-bold text-sm uppercase tracking-wider text-[#1D2766] placeholder:text-[#6B7699] focus:outline-2 focus:outline-[#1D2766]"
            />
          </div>

          <div className="sm:col-span-5 space-y-1.5">
            <label
              htmlFor="verify-lastname"
              className="block text-sm font-display font-bold text-[#1D2766]"
            >
              Passenger Last Name <span className="font-normal text-[#4A5578]">(Optional)</span>
            </label>
            <input
              id="verify-lastname"
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="e.g. ALMANSOOR"
              className="w-full px-4 py-3.5 rounded-2xl bg-white border border-[#B8E3DC] text-sm text-[#1D2766] placeholder:text-[#6B7699] focus:outline-2 focus:outline-[#1D2766]"
            />
          </div>

          <div className="sm:col-span-3">
            <button
              type="submit"
              disabled={loading}
              className="btn-sparkling-gold w-full py-3.5 px-6 rounded-full disabled:opacity-60 font-display font-extrabold text-sm flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span>{loading ? 'Checking...' : 'Check PNR'}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[#4A5578]">
          <button
            type="button"
            onClick={() => {
              setPnr(SAMPLE_RESERVATION.pnr);
              setLastName(SAMPLE_RESERVATION.lastName);
              void performLookup(SAMPLE_RESERVATION.pnr, SAMPLE_RESERVATION.lastName);
            }}
            className="font-display font-bold text-[#1D2766] underline hover:no-underline"
          >
            Try sample PNR ({SAMPLE_RESERVATION.pnr})
          </button>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
            Tip: For multi-word surnames (e.g., Al Mansoor), enter without spaces (ALMANSOOR).
          </span>
        </div>

        {error && (
          <div
            role="alert"
            className="p-4 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] text-sm font-medium text-[#B91C1C]"
          >
            {error}
          </div>
        )}
      </form>

      {result && <ReservationTicketCard reservation={result} showActions={true} />}

      {!result && !error && (
        <div className="bg-[#EAFBF8] rounded-3xl border border-[#CBE7E2] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display font-bold text-lg text-[#1D2766]">
              Need a new flight reservation?
            </h2>
            <p className="text-sm text-[#4A5578]">
              Create a verified GDS reservation with an active PNR in less than 2 minutes.
            </p>
          </div>
          <Link
            href="/order"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#1D2766] hover:bg-[#141C4E] text-white font-display font-bold text-sm transition-colors whitespace-nowrap"
          >
            Book Reservation — 30 SAR
          </Link>
        </div>
      )}
    </div>
  );
}

export default function VerifyPage() {
  return (
    <div className="bg-gradient-to-b from-[#EAFBF8] via-white to-white py-12 px-4 sm:px-6">
      <div className="max-w-[960px] mx-auto space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-[#4A5578]">
            dummyticketksa.com · Live Reservation Lookup
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1D2766] tracking-tight">
            Verify your PNR reservation
          </h1>
          <p className="text-base text-[#4A5578]">
            Look up any Dummy Ticket KSA reservation code to inspect segment status, validity expiry, and download or print your itinerary.
          </p>
        </div>

        <Suspense fallback={<div className="p-8 text-sm text-[#4A5578]">Loading lookup tool...</div>}>
          <VerifyLookupContent />
        </Suspense>
      </div>
    </div>
  );
}
