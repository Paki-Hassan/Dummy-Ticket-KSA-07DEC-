'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  Grip,
  Menu,
  X,
} from 'lucide-react';

interface VisaGridItem {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  badgeType: 'vfs' | 'uk' | 'usa' | 'tls' | 'bls' | 'bundle';
}

const VISA_GRID_ITEMS: ReadonlyArray<VisaGridItem> = [
  {
    id: 'vfs',
    title: 'VFS Global',
    subtitle: 'Schengen & Global',
    href: '/order?to=CDG&trip=round-trip',
    badgeType: 'vfs',
  },
  {
    id: 'uk',
    title: 'UK Visa',
    subtitle: 'Standard & Tourist',
    href: '/order?to=LHR&trip=round-trip',
    badgeType: 'uk',
  },
  {
    id: 'usa',
    title: 'USA Visa',
    subtitle: 'B1/B2 & DS-160',
    href: '/order?to=JFK&trip=round-trip',
    badgeType: 'usa',
  },
  {
    id: 'tls',
    title: 'TLScontact',
    subtitle: 'Germany',
    href: '/order?to=FRA&trip=round-trip',
    badgeType: 'tls',
  },
  {
    id: 'bls',
    title: 'BLS International',
    subtitle: 'Spain',
    href: '/order?to=MAD&trip=round-trip',
    badgeType: 'bls',
  },
  {
    id: 'bundle',
    title: 'Certified Docs Translation & Travel Insurance',
    subtitle: '',
    href: '/visa-flight-reservation',
    badgeType: 'bundle',
  },
];

function VisaServiceBadge({ type, compact = false }: { type: VisaGridItem['badgeType']; compact?: boolean }) {
  const sizeClass = compact ? 'w-11 h-11' : 'w-16 h-16';

  switch (type) {
    case 'vfs':
      return (
        <span
          className={`${sizeClass} rounded-full bg-white border-2 border-[#032D58] inline-flex items-center justify-center shadow-[0_2px_8px_rgba(3,45,88,0.1)]`}
        >
          <span
            className={`font-serif italic font-bold tracking-[-0.05em] leading-none text-[#032D58] pr-0.5 ${
              compact ? 'text-[18px]' : 'text-[27px]'
            }`}
          >
            vfs.
          </span>
        </span>
      );
    case 'uk':
      return (
        <span
          role="img"
          aria-label="United Kingdom flag"
          className={`${sizeClass} rounded-full overflow-hidden border border-[#0E2A47]/10 inline-flex items-center justify-center shadow-[0_2px_8px_rgba(14,42,71,0.08)]`}
        >
          <span className="fi fi-gb fis !w-full !h-full !bg-cover !bg-center block" />
        </span>
      );
    case 'usa':
      return (
        <span
          role="img"
          aria-label="United States flag"
          className={`${sizeClass} rounded-full overflow-hidden border border-[#0E2A47]/10 inline-flex items-center justify-center shadow-[0_2px_8px_rgba(14,42,71,0.08)]`}
        >
          <span className="fi fi-us fis !w-full !h-full !bg-cover !bg-center block" />
        </span>
      );
    case 'tls':
      return (
        <span
          className={`${sizeClass} rounded-full bg-white border-[1.5px] border-[#1F3A93] inline-flex flex-col items-center justify-center leading-none shadow-[0_2px_8px_rgba(31,58,147,0.1)]`}
        >
          <span
            className={`font-display font-extrabold tracking-tight text-[#1F3A93] leading-[0.88] ${
              compact ? 'text-[13px]' : 'text-[20px]'
            }`}
          >
            TLS
          </span>
          <span
            className={`font-sans font-normal tracking-[-0.01em] text-[#DE7332] leading-[0.95] ${
              compact ? 'text-[7.5px] mt-[1px]' : 'text-[10.5px] mt-[1.5px]'
            }`}
          >
            contact
          </span>
        </span>
      );
    case 'bls':
      return (
        <span
          className={`${sizeClass} rounded-full bg-white border-[1.5px] border-[#767676]/60 inline-flex flex-col items-center justify-center leading-none overflow-hidden shadow-[0_2px_8px_rgba(15,23,42,0.07)]`}
        >
          <span
            className={`relative font-display font-black tracking-[0.02em] text-[#767676] leading-[0.88] ${
              compact ? 'text-[13px]' : 'text-[21px]'
            }`}
          >
            BLS
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute left-[-10%] right-[-6%] bg-white -rotate-[13deg] ${
                compact ? 'bottom-[3px] h-[1.5px]' : 'bottom-[5px] h-[2.5px]'
              }`}
            />
          </span>
          <span
            className={`font-display font-semibold uppercase text-[#B09238] leading-none ${
              compact
                ? 'text-[4px] tracking-[0.02em] mt-[1.5px]'
                : 'text-[5.8px] tracking-[0.03em] mt-[2.5px]'
            }`}
          >
            INTERNATIONAL
          </span>
        </span>
      );
    case 'bundle':
      return (
        <span
          className={`relative ${sizeClass} inline-flex items-center justify-center`}
        >
          <Image
            src="/assets/certified-shield-logo.png"
            alt="Certified Docs Translation & Travel Insurance logo"
            fill
            sizes={compact ? '44px' : '64px'}
            referrerPolicy="no-referrer"
            className="object-contain drop-shadow-[0_2px_6px_rgba(10,30,58,0.14)]"
          />
        </span>
      );
  }
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [visaOpen, setVisaOpen] = useState(false);
  const [mobileVisaOpen, setMobileVisaOpen] = useState(false);
  const visaMenuRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (visaMenuRef.current && !visaMenuRef.current.contains(e.target as Node)) {
        setVisaOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setVisaOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const openVisaMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setVisaOpen(true);
  };

  const scheduleCloseVisaMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setVisaOpen(false), 160);
  };

  const isVisaActive = pathname.startsWith('/visa-flight-reservation');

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
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#1D2766]"
        >
          <Link
            href="/#how-it-works"
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#1D2766]/60 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D2766]"
          >
            How It Works
          </Link>

          <Link
            href="/verify"
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D2766] ${
              pathname.startsWith('/verify')
                ? 'border-[#1D2766] font-semibold'
                : 'border-transparent hover:border-[#1D2766]/60'
            }`}
          >
            Verify PNR
          </Link>

          {/* Visa Grid Popover Menu */}
          <div
            ref={visaMenuRef}
            className="relative"
            onMouseEnter={openVisaMenu}
            onMouseLeave={scheduleCloseVisaMenu}
          >
            <button
              type="button"
              aria-expanded={visaOpen}
              aria-haspopup="menu"
              onClick={() => setVisaOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-[1.5px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2766] ${
                visaOpen || isVisaActive
                  ? 'bg-[#CCF5EE] border-[#0F766E] font-semibold text-[#1D2766]'
                  : 'bg-[#C4F3EB]/70 border-[#7CD4C4] hover:border-[#0F766E] text-[#1D2766]'
              }`}
            >
              <Grip className="w-4 h-4 text-[#1D2766]" aria-hidden="true" />
              <span>Visa (Hotel + Ticket)</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#1D2766]/80 transition-transform duration-150 ${
                  visaOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {visaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  role="menu"
                  aria-label="Visa services (Hotel + Ticket)"
                  className="absolute right-0 mt-3 w-[470px] rounded-3xl bg-white border border-[#CBE7E2] shadow-[0_22px_50px_-14px_rgba(29,39,102,0.24)] overflow-hidden z-50"
                >
                  <div className="px-6 pt-4 pb-1 flex items-center justify-between border-b border-[#F1F5F9]">
                    <span className="font-display font-bold text-xs uppercase tracking-wider text-[#0F766E]">
                      Hotel + Ticket + Insurance
                    </span>
                    <Link
                      href="/visa-flight-reservation"
                      onClick={() => setVisaOpen(false)}
                      className="text-xs font-semibold text-[#1D2766] hover:text-[#0F766E] hover:underline"
                    >
                      Visa Guide
                    </Link>
                  </div>

                  <div className="p-6 grid grid-cols-3 gap-x-4 gap-y-6">
                    {VISA_GRID_ITEMS.map((item) => (
                      <Link
                        key={item.id}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setVisaOpen(false)}
                        className="group flex flex-col items-center text-center rounded-2xl p-2 -m-2 hover:bg-[#F2FCFA] transition-colors"
                      >
                        <div className="transition-transform duration-150 group-hover:scale-105">
                          <VisaServiceBadge type={item.badgeType} />
                        </div>
                        <p className="mt-3 font-display font-bold text-[13px] leading-tight text-[#0F172A] group-hover:text-[#1D2766]">
                          {item.title}
                        </p>
                        {item.subtitle && (
                          <p className="mt-1 text-[11px] leading-snug text-[#4A5578]">
                            {item.subtitle}
                          </p>
                        )}
                      </Link>
                    ))}
                  </div>

                  <div className="px-6 py-4 bg-[#C4EFE6]/70 border-t border-[#A9E4D8] flex justify-center">
                    <Link
                      href="/order"
                      onClick={() => setVisaOpen(false)}
                      className="btn-sparkling-gold inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-full font-display font-bold text-sm text-[#1D2766]"
                    >
                      <span>Get Your Visa Documents</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/support"
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D2766] ${
              pathname.startsWith('/support')
                ? 'border-[#1D2766] font-semibold'
                : 'border-transparent hover:border-[#1D2766]/60'
            }`}
          >
            Get Support
          </Link>
        </nav>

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

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#9BE5D9] bg-[#EAFBF8] px-4 py-4 flex flex-col gap-2"
        >
          <Link
            href="/#how-it-works"
            onClick={() => setMobileOpen(false)}
            className="px-3 py-2.5 rounded-lg text-sm font-semibold text-[#1D2766] hover:bg-[#D5F7F1] transition-colors"
          >
            How It Works
          </Link>
          <Link
            href="/verify"
            onClick={() => setMobileOpen(false)}
            className="px-3 py-2.5 rounded-lg text-sm font-semibold text-[#1D2766] hover:bg-[#D5F7F1] transition-colors"
          >
            Verify PNR
          </Link>

          <div className="rounded-2xl bg-white border border-[#CBE7E2] overflow-hidden">
            <button
              type="button"
              aria-expanded={mobileVisaOpen}
              onClick={() => setMobileVisaOpen((prev) => !prev)}
              className="w-full px-3.5 py-2.5 flex items-center justify-between text-sm font-semibold text-[#1D2766] hover:bg-[#F2FCFA] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <Grip className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                <span>Visa (Hotel + Ticket)</span>
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  mobileVisaOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {mobileVisaOpen && (
              <div className="border-t border-[#E6F4F1]">
                <div className="p-3.5 grid grid-cols-2 gap-3">
                  {VISA_GRID_ITEMS.map((item) => (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => {
                        setMobileOpen(false);
                        setMobileVisaOpen(false);
                      }}
                      className="flex flex-col items-center text-center p-2.5 rounded-xl bg-[#F8FEFD] border border-[#E2F3F0] hover:border-[#0F766E]/50 transition-colors"
                    >
                      <VisaServiceBadge type={item.badgeType} compact />
                      <p className="mt-2 font-display font-bold text-xs text-[#0F172A] leading-tight">
                        {item.title}
                      </p>
                      {item.subtitle && (
                        <p className="mt-0.5 text-[10px] text-[#4A5578] leading-snug">
                          {item.subtitle}
                        </p>
                      )}
                    </Link>
                  ))}
                </div>
                <div className="px-3.5 py-3 bg-[#C4EFE6]/70 border-t border-[#A9E4D8]">
                  <Link
                    href="/order"
                    onClick={() => {
                      setMobileOpen(false);
                      setMobileVisaOpen(false);
                    }}
                    className="btn-sparkling-gold w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full font-display font-bold text-xs text-[#1D2766]"
                  >
                    <span>Get Your Visa Documents</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/support"
            onClick={() => setMobileOpen(false)}
            className="px-3 py-2.5 rounded-lg text-sm font-semibold text-[#1D2766] hover:bg-[#D5F7F1] transition-colors"
          >
            Get Support
          </Link>
        </nav>
      )}
    </header>
  );
}
