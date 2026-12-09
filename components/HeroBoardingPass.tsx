'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import heritageMosaic from '@/public/assets/saudi-heritage-mosaic.jpg';
import brandIcon from '@/public/assets/aistudio/image_f84049b3.png';
import { useLanguage } from './LanguageProvider';

export interface HeroBoardingPassProps {
  from: string;
  fromCity: string;
  to: string;
  toCity: string;
  airline: string;
}

const BARCODE_BARS = [
  { y: 0, h: 6 },
  { y: 9, h: 2.5 },
  { y: 14, h: 7 },
  { y: 24, h: 2.5 },
  { y: 29, h: 4 },
  { y: 36, h: 7.5 },
  { y: 46, h: 2.5 },
  { y: 51, h: 6 },
  { y: 60, h: 3 },
  { y: 66, h: 7 },
  { y: 76, h: 2.5 },
  { y: 81, h: 5 },
  { y: 89, h: 3 },
  { y: 95, h: 7.5 },
  { y: 105, h: 2.5 },
  { y: 110, h: 4.5 },
  { y: 117, h: 7 },
  { y: 127, h: 2.5 },
  { y: 132, h: 6 },
  { y: 141, h: 3 },
  { y: 147, h: 7 },
  { y: 157, h: 2.5 },
  { y: 162, h: 6.5 },
];

export function HeroBoardingPass({
  from,
  fromCity,
  to,
  toCity,
  airline,
}: HeroBoardingPassProps) {
  const { isArabic } = useLanguage();

  return (
    <motion.div
      dir="ltr"
      initial={{ opacity: 0.92, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="w-full max-w-[490px] drop-shadow-[0_14px_28px_rgba(11,78,58,0.16)]"
    >
      <div className="boarding-pass-notched relative w-full rounded-3xl overflow-hidden bg-[#F7F7F5]">
        {/* L-shaped Saudi heritage mosaic accent frame (left vertical + top-left edge) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 bottom-0 w-[50%] overflow-hidden"
        >
          <Image
            src={heritageMosaic}
            alt=""
            fill
            sizes="260px"
            className="object-cover object-left-top"
            referrerPolicy="no-referrer"
            priority
          />
          <div className="absolute inset-0 bg-black/5" />
        </div>

        {/* Seamless paper card surface revealing only the left (16px/18px) and top-left (9px/10px) mosaic band */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[9px] sm:top-[10px] left-[16px] sm:left-[18px] right-0 bottom-0 rounded-tl-[16px] bg-[#F7F7F5]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-[47%] right-0 h-[14px] rounded-bl-lg bg-[#F7F7F5]"
        />

        {/* Vertical perforated divider aligned with the 56% top/bottom notches */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[10px] bottom-[10px] left-[56%] -translate-x-1/2 border-l-[1.5px] border-dashed border-[#85ACA1]"
        />

        {/* Compact Ticket Content Grid matching previous boarding pass proportions */}
        <div className="relative z-10 grid grid-cols-[56%_44%] items-stretch">
          {/* Left Main Boarding Stub */}
          <div className="pl-7 sm:pl-9 pr-3 sm:pr-4 pt-5 sm:pt-6 pb-4 sm:pb-5 flex flex-col justify-between gap-4 sm:gap-5 min-w-0">
            {/* Top row: Brand emerald icon + airline code */}
            <div className="flex items-center justify-between gap-2 min-w-0">
              <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-[11px] sm:rounded-xl overflow-hidden bg-gradient-to-br from-[#185D45] via-[#124D38] to-[#0B3929] p-[2px] shadow-[0_4px_10px_-3px_rgba(7,58,42,0.35)] shrink-0 ring-1 ring-[#0A4735]/20">
                <div className="relative w-full h-full">
                  <Image
                    src={brandIcon}
                    alt="Dummy Ticket KSA"
                    fill
                    sizes="48px"
                    className="object-contain"
                    referrerPolicy="no-referrer"
                    priority
                  />
                </div>
              </div>

              <span
                dir={isArabic ? 'rtl' : 'ltr'}
                className="text-[10px] sm:text-xs font-medium text-[#0B4E3A] tracking-[-0.01em] tabular-nums text-right truncate"
              >
                {airline}
              </span>
            </div>

            {/* Origin Airport */}
            <div className="space-y-0.5 text-left">
              <p className="text-[11px] sm:text-xs font-medium text-[#15523E]">
                {isArabic ? 'من' : 'From'}
              </p>
              <p className="font-display font-extrabold text-[1.9rem] sm:text-[2.35rem] leading-none text-[#0B4E3A] tracking-tight tabular-nums">
                {from}
              </p>
              <p className="text-[11px] sm:text-xs font-medium text-[#15523E] pt-0.5 truncate">
                {fromCity}
              </p>
            </div>

            {/* Bottom verification label */}
            <p
              dir={isArabic ? 'rtl' : 'ltr'}
              className="boarding-pass-blink text-[9.5px] sm:text-[11px] font-semibold text-[#DC2626] tracking-[-0.015em] leading-tight whitespace-nowrap truncate"
            >
              {isArabic
                ? 'حجوزات موثقة للسفارات والطيران'
                : 'Embassy/Airline Verifiable Bookings'}
            </p>
          </div>

          {/* Right Destination Stub + Barcode + Single-line Arabic Gold Title */}
          <div className="pl-3.5 sm:pl-5 pr-3 sm:pr-4 pt-5 sm:pt-6 pb-4 sm:pb-5 flex flex-col justify-between gap-2.5 min-w-0">
            <div className="flex items-center justify-between gap-2 sm:gap-3 flex-1 min-w-0">
              {/* Destination Airport + Glowing LIVE: PNR */}
              <div className="flex flex-col justify-center space-y-0.5 min-w-0 text-left">
                <p className="text-[11px] sm:text-xs font-medium text-[#15523E]">
                  {isArabic ? 'إلى' : 'To'}
                </p>
                <p className="font-display font-extrabold text-[1.85rem] sm:text-[2.25rem] leading-none text-[#0B4E3A] tracking-tight tabular-nums">
                  {to}
                </p>
                <p className="text-[11px] sm:text-xs font-medium text-[#15523E] pt-0.5 truncate">
                  {toCity}
                </p>

                <div className="pt-2 sm:pt-2.5">
                  <span className="boarding-pass-pnr-glow inline-block rounded px-1 py-0.5 bg-[#3BF5B2]/15 font-mono text-[9.5px] sm:text-[10.5px] font-semibold tracking-wide text-[#24956E] whitespace-nowrap">
                    LIVE: PNR
                  </span>
                </div>
              </div>

              {/* Crisp Dark-Emerald Vertical Barcode */}
              <svg
                aria-hidden="true"
                className="h-[118px] sm:h-[138px] w-5 sm:w-6 text-[#0B4E3A] shrink-0"
                viewBox="0 0 32 170"
                fill="currentColor"
                preserveAspectRatio="none"
              >
                {BARCODE_BARS.map((bar) => (
                  <rect key={bar.y} x="2" y={bar.y} width="28" height={bar.h} rx="0.4" />
                ))}
              </svg>
            </div>

            {/* Single-line Arabic Gold Subtitle */}
            <div className="flex justify-center sm:justify-end pr-2 sm:pr-3 -mt-1.5 pb-0.5">
              <p
                dir="rtl"
                lang="ar"
                className="font-arabic font-bold text-[1.05rem] sm:text-[1.28rem] leading-[1.35] py-0.5 whitespace-nowrap bg-gradient-to-b from-[#C7A146] via-[#B48A2D] to-[#98711D] bg-clip-text text-transparent select-none"
              >
                تذكرة وهمية
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
