import Image from 'next/image';
import Link from 'next/link';
import { Globe, Mail } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer className="bg-[#1D2766] text-white border-t border-[#2E3C73]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="lg:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-white font-display font-bold text-lg tracking-tight"
            >
              <span className="relative w-12 h-9 rounded-lg overflow-hidden border border-white/25 bg-[#1B4D3E] shrink-0">
                <Image
                  src="/assets/aistudio/image_f84049b3.png"
                  alt="Dummy Ticket KSA logo"
                  fill
                  sizes="48px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </span>
              <span>Dummy Ticket KSA</span>
            </Link>
            <p className="text-sm text-[#B4F1E7] font-medium">
              dummyticketksa.com © 2026
            </p>
            <p className="text-xs leading-relaxed text-white/75 max-w-md">
              Dummy Ticket KSA upholds international civil aviation standards relating to GDS booking practices. All reservations are genuine temporary seat holds with verifiable airline PNR codes created through registered travel partners.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-[#B4F1E7]">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                support@dummyticketksa.com
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                KSA &amp; Global (USD / SAR)
              </span>
            </div>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm"
          >
            <div className="space-y-3">
              <p className="font-display font-bold text-white text-xs uppercase tracking-wider">
                Get help
              </p>
              <ul className="space-y-2.5 text-white/80">
                <li>
                  <Link href="/faq" className="hover:text-[#B4F1E7] transition-colors">
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link href="/support" className="hover:text-[#B4F1E7] transition-colors">
                    Contact Support (24/7)
                  </Link>
                </li>
                <li>
                  <Link href="/verify" className="hover:text-[#B4F1E7] transition-colors">
                    Verify PNR Code
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-display font-bold text-white text-xs uppercase tracking-wider">
                Travel guides
              </p>
              <ul className="space-y-2.5 text-white/80">
                <li>
                  <Link href="/visa-flight-reservation" className="hover:text-[#B4F1E7] transition-colors">
                    Visa flight reservation
                  </Link>
                </li>
                <li>
                  <Link href="/compare" className="hover:text-[#B4F1E7] transition-colors">
                    Compare options
                  </Link>
                </li>
                <li>
                  <Link href="/order" className="hover:text-[#B4F1E7] transition-colors">
                    Book a reservation
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-display font-bold text-white text-xs uppercase tracking-wider">
                About
              </p>
              <ul className="space-y-2.5 text-white/80">
                <li>
                  <Link href="/about" className="hover:text-[#B4F1E7] transition-colors">
                    Who we are
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="hover:text-[#B4F1E7] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-[#B4F1E7] transition-colors">
                    Terms &amp; Conditions
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-display font-bold text-white text-xs uppercase tracking-wider">
                Partners
              </p>
              <ul className="space-y-2.5 text-white/80">
                <li>
                  <Link href="/affiliate" className="hover:text-[#B4F1E7] transition-colors">
                    Affiliates
                  </Link>
                </li>
                <li>
                  <Link href="/order?trip=round-trip" className="hover:text-[#B4F1E7] transition-colors">
                    Round-trip Holds
                  </Link>
                </li>
                <li>
                  <Link href="/order?extended=1" className="hover:text-[#B4F1E7] transition-colors">
                    14-Day Visa Holds
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/65">
          <p>Instant GDS reservations for Riyadh, Jeddah, Dammam &amp; international travelers.</p>
          <p className="tabular-nums">Starting from 30 SAR (8 USD)</p>
        </div>
      </div>
    </footer>
  );
}
