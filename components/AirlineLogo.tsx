'use client';

import { useState } from 'react';
import Image from 'next/image';

interface AirlineLogoProps {
  code: string;
  name: string;
  size?: 'sm' | 'md';
}

export function AirlineLogo({ code, name, size = 'md' }: AirlineLogoProps) {
  const [failed, setFailed] = useState(false);
  const cleanCode = (code || '').trim().toUpperCase().slice(0, 3);
  const isValidCode = /^[A-Z0-9]{2,3}$/.test(cleanCode);

  const dims =
    size === 'sm'
      ? { box: 'w-7 h-7 rounded-lg', px: 22, text: 'text-[10px]' }
      : { box: 'w-10 h-10 rounded-xl', px: 32, text: 'text-xs' };

  if (!isValidCode || failed) {
    return (
      <span
        aria-label={name}
        className={`${dims.box} shrink-0 bg-[#1D2766] text-white font-mono font-bold ${dims.text} inline-flex items-center justify-center border border-[#1D2766]/10`}
      >
        {cleanCode || 'FL'}
      </span>
    );
  }

  return (
    <span
      className={`${dims.box} shrink-0 bg-white border border-[#DCEEEB] inline-flex items-center justify-center overflow-hidden p-1 shadow-[0_1px_2px_rgba(29,39,102,0.05)]`}
    >
      <Image
        src={`https://pics.avs.io/96/96/${cleanCode}.png`}
        alt={`${name} logo`}
        width={dims.px}
        height={dims.px}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-contain"
      />
    </span>
  );
}
