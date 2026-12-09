'use client';

import { useState } from 'react';
import Image from 'next/image';

interface AirlineLogoProps {
  code: string;
  name: string;
  size?: 'sm' | 'md';
}

const LOCAL_OFFICIAL_AIRLINE_LOGOS: Record<string, string> = {
  SV: '/assets/airlines/saudia-official.png',
  QR: '/assets/airlines/qatar-official.png',
  EK: '/assets/airlines/emirates-official.png',
  RX: '/assets/airlines/riyadh-air-official.png',
  EY: '/assets/airlines/etihad-official.png',
  TK: '/assets/airlines/turkish-official.png',
};

export function AirlineLogo({ code, name, size = 'md' }: AirlineLogoProps) {
  const cleanCode = (code || '').trim().toUpperCase().slice(0, 3);
  const isValidCode = /^[A-Z0-9]{2,3}$/.test(cleanCode);
  const [fallbackStep, setFallbackStep] = useState<'primary' | 'secondary' | 'text'>('primary');

  const dims =
    size === 'sm'
      ? { box: 'w-20 h-8 rounded-lg', width: 80, height: 32, text: 'text-[11px]' }
      : { box: 'w-24 sm:w-[116px] h-10 sm:h-11 rounded-xl', width: 116, height: 44, text: 'text-xs' };

  const localLogo = LOCAL_OFFICIAL_AIRLINE_LOGOS[cleanCode];

  if (!isValidCode || fallbackStep === 'text') {
    return (
      <span
        aria-label={name}
        className={`${dims.box} shrink-0 bg-[#1D2766] text-white font-mono font-bold ${dims.text} inline-flex items-center justify-center border border-[#1D2766]/10`}
      >
        {cleanCode || 'FL'}
      </span>
    );
  }

  const imageSrc = localLogo
    ? localLogo
    : fallbackStep === 'primary'
      ? `https://pics.avs.io/300/120/${cleanCode}.png`
      : `https://pics.avs.io/200/200/${cleanCode}.png`;

  return (
    <span
      className={`${dims.box} shrink-0 bg-white border border-[#DCEEEB] inline-flex items-center justify-center overflow-hidden px-1.5 py-1 shadow-[0_1px_3px_rgba(29,39,102,0.06)]`}
    >
      <Image
        src={imageSrc}
        alt={`${name} official logo`}
        width={dims.width}
        height={dims.height}
        referrerPolicy="no-referrer"
        onError={() => {
          if (!localLogo && fallbackStep === 'primary') {
            setFallbackStep('secondary');
          } else {
            setFallbackStep('text');
          }
        }}
        className="w-full h-full object-contain"
      />
    </span>
  );
}
