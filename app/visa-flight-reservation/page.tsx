import Link from 'next/link';
import { CheckCircle2, FileText, Globe, ShieldCheck } from 'lucide-react';
import { EMBASSY_QUOTES } from '@/lib/content';

export default function VisaGuidePage() {
  return (
    <div className="bg-gradient-to-b from-[#EAFBF8] via-white to-white py-12 px-4 sm:px-6">
      <div className="max-w-[1000px] mx-auto space-y-12">
        <div className="space-y-4 max-w-2xl">
          <p className="text-xs font-medium text-[#4A5578]">
            Travel Guide · dummyticketksa.com
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1D2766] tracking-tight text-balance">
            Flight reservations for visa applications
          </h1>
          <p className="text-base text-[#4A5578] leading-relaxed">
            Whether you are applying for a Schengen visa at VFS Global in Riyadh, a UK Standard Visitor visa in Jeddah, or an onward entry requirement, embassies ask for a verifiable flight itinerary—not a risky non-refundable ticket.
          </p>
          <div className="pt-2">
            <Link
              href="/order?trip=round-trip&extended=1"
              className="btn-sparkling-gold inline-flex items-center justify-center px-7 py-3.5 rounded-full font-display font-extrabold text-sm"
            >
              Book Round-Trip Visa Reservation
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: FileText,
              title: 'Round-Trip Itineraries',
              desc: 'Schengen, UK, and US consulates normally expect both outbound and return flight legs matching your hotel & leave dates.',
            },
            {
              icon: ShieldCheck,
              title: 'Live Airline PNR',
              desc: 'Visa officers verify booking codes directly on carrier portals or Amadeus/Sabre. Never submit an edited PDF template.',
            },
            {
              icon: Globe,
              title: '14-Day Extended Hold',
              desc: 'Choose our 14-day validity add-on or "Buy Now, Receive Later" so your reservation stays active through processing.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-3xl border border-[#CBE7E2] p-6 space-y-3"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#EAFBF8] border border-[#CBE7E2] flex items-center justify-center text-[#1D2766]">
                <item.icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-display font-bold text-lg text-[#1D2766]">{item.title}</h2>
              <p className="text-sm text-[#4A5578] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <section className="bg-[#F6FCFB] rounded-3xl border border-[#CBE7E2] p-7 sm:p-9 space-y-6">
          <h2 className="font-display font-bold text-2xl text-[#1D2766]">
            Official Embassy Guidance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EMBASSY_QUOTES.map((q) => (
              <div key={q.country} className="bg-white rounded-2xl border border-[#DCEEEB] p-5 space-y-3">
                <p className="text-sm text-[#1D2766] leading-relaxed">&ldquo;{q.quote}&rdquo;</p>
                <p className="text-xs font-display font-bold text-[#0F766E]">
                  {q.flag} {q.country}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-3xl border border-[#CBE7E2] p-7 sm:p-9 space-y-4">
          <h2 className="font-display font-bold text-xl text-[#1D2766]">
            Checklist before submitting at VFS / Tasheer
          </h2>
          <ul className="space-y-3 text-sm text-[#3D496B]">
            {[
              'Ensure First Name and Last Name match your passport machine-readable zone character for character.',
              'Align departure and return dates with your hotel booking and travel insurance coverage.',
              'Use "Buy Now, Receive Later" if your embassy appointment is more than 48 hours away.',
              'Verify your 6-character PNR code on our Verify PNR page or the airline portal right after issuance.',
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0F766E] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
