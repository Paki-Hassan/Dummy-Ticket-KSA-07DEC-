'use client';

import Image from 'next/image';
import type { VisaBadgeType } from '@/lib/visa-pages';

interface VisaServiceBadgeProps {
  type: VisaBadgeType;
  size?: 'sm' | 'md' | 'lg';
}

export function VisaServiceBadge({ type, size = 'md' }: VisaServiceBadgeProps) {
  const sizeClass =
    size === 'sm' ? 'w-11 h-11' : size === 'lg' ? 'w-20 h-20' : 'w-16 h-16';
  const compact = size === 'sm';
  const large = size === 'lg';

  switch (type) {
    case 'vfs':
      return (
        <span
          dir="ltr"
          className={`${sizeClass} rounded-full bg-white border-2 border-[#032D58] inline-flex items-center justify-center shadow-[0_2px_8px_rgba(3,45,88,0.1)] shrink-0`}
        >
          <span
            className={`font-serif italic font-bold tracking-[-0.05em] leading-none text-[#032D58] pr-0.5 ${
              compact ? 'text-[18px]' : large ? 'text-[34px]' : 'text-[27px]'
            }`}
          >
            vfs.
          </span>
        </span>
      );
    case 'us-canada':
      return (
        <span
          className={`relative ${sizeClass} rounded-full overflow-hidden inline-flex items-center justify-center shadow-[0_2px_8px_rgba(14,42,71,0.12)] shrink-0`}
        >
          <Image
            src="/assets/us-canada-logo.png"
            alt="US & Canada flag emblem"
            fill
            sizes={compact ? '44px' : large ? '80px' : '64px'}
            referrerPolicy="no-referrer"
            className="object-contain"
          />
        </span>
      );
    case 'gcc':
      return (
        <span
          className={`relative ${sizeClass} rounded-full bg-white overflow-hidden inline-flex items-center justify-center shadow-[0_2px_8px_rgba(14,42,71,0.12)] shrink-0`}
        >
          <Image
            src="/assets/aistudio/image_194d7bf6.png"
            alt="GCC member flags emblem"
            fill
            sizes={compact ? '44px' : large ? '80px' : '64px'}
            referrerPolicy="no-referrer"
            className="object-contain"
          />
        </span>
      );
    case 'tls':
      return (
        <span
          dir="ltr"
          className={`${sizeClass} rounded-full bg-white border-[1.5px] border-[#1F3A93] inline-flex flex-col items-center justify-center leading-none shadow-[0_2px_8px_rgba(31,58,147,0.1)] shrink-0`}
        >
          <span
            className={`font-display font-extrabold tracking-tight text-[#1F3A93] leading-[0.88] ${
              compact ? 'text-[13px]' : large ? 'text-[24px]' : 'text-[20px]'
            }`}
          >
            TLS
          </span>
          <span
            className={`font-sans font-normal tracking-[-0.01em] text-[#DE7332] leading-[0.95] ${
              compact
                ? 'text-[7.5px] mt-[1px]'
                : large
                  ? 'text-[12.5px] mt-[2px]'
                  : 'text-[10.5px] mt-[1.5px]'
            }`}
          >
            contact
          </span>
        </span>
      );
    case 'bls':
      return (
        <span
          dir="ltr"
          className={`${sizeClass} rounded-full bg-white border-[1.5px] border-[#767676]/60 inline-flex flex-col items-center justify-center leading-none overflow-hidden shadow-[0_2px_8px_rgba(15,23,42,0.07)] shrink-0`}
        >
          <span
            className={`relative font-display font-black tracking-[0.02em] text-[#767676] leading-[0.88] ${
              compact ? 'text-[13px]' : large ? 'text-[26px]' : 'text-[21px]'
            }`}
          >
            BLS
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute left-[-10%] right-[-6%] bg-white -rotate-[13deg] ${
                compact
                  ? 'bottom-[3px] h-[1.5px]'
                  : large
                    ? 'bottom-[6px] h-[3px]'
                    : 'bottom-[5px] h-[2.5px]'
              }`}
            />
          </span>
          <span
            className={`font-display font-semibold uppercase text-[#B09238] leading-none ${
              compact
                ? 'text-[4px] tracking-[0.02em] mt-[1.5px]'
                : large
                  ? 'text-[7px] tracking-[0.03em] mt-[3px]'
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
          className={`relative ${sizeClass} rounded-full overflow-hidden inline-flex items-center justify-center shadow-[0_2px_8px_rgba(10,30,58,0.12)] shrink-0`}
        >
          <Image
            src="/assets/certified-shield-logo.png"
            alt="Certified Docs Translation & Travel Insurance logo"
            fill
            sizes={compact ? '44px' : large ? '80px' : '64px'}
            referrerPolicy="no-referrer"
            className="object-contain"
          />
        </span>
      );
  }
}
