'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '/#how-it-works', label: 'How It Works' },
  { href: '/verify', label: 'Verify PNR' },
  { href: '/visa-flight-reservation', label: 'Visa Guide' },
  { href: '/support', label: 'Get Support' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#B4F1E7] border-b border-[#9BE5D9]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 md:gap-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[#1D2766] font-display font-bold text-base sm:text-lg tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D2766] rounded-md"
        >
          <span className="relative w-11 h-8 rounded-lg overflow-hidden border border-[#1D2766]/20 bg-[#1B4D3E] shrink-0">
            <Image
              src="/assets/aistudio/image_f84049b3.png"
              alt="Dummy Ticket KSA logo"
              fill
              sizes="44px"
              referrerPolicy="no-referrer"
              className="object-cover"
              priority
            />
          </span>
          <span>Dummy Ticket KSA</span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#1D2766]"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href !== '/#how-it-works' && pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D2766] ${
                  isActive
                    ? 'border-[#1D2766] font-semibold'
                    : 'border-transparent hover:border-[#1D2766]/60'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href="/order"
            className="btn-sparkling-gold inline-flex items-center justify-center px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-full font-display font-bold text-xs sm:text-sm tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2766]"
          >
            Book Now
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#1D2766] hover:bg-[#9FE7DC] transition-colors focus-visible:outline-2 focus-visible:outline-[#1D2766] shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#9BE5D9] bg-[#EAFBF8] px-4 py-4 flex flex-col gap-2"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-semibold text-[#1D2766] hover:bg-[#D5F7F1] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
