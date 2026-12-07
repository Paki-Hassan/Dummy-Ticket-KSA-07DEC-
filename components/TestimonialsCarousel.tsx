'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/content';

export function TestimonialsCarousel() {
  const [startIdx, setStartIdx] = useState(0);

  const prev = () => {
    setStartIdx((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  };

  const next = () => {
    setStartIdx((i) => (i + 1) % TESTIMONIALS.length);
  };

  // Display 2 cards on desktop, rotating smoothly through all 4 reviews
  const visible = [
    TESTIMONIALS[startIdx % TESTIMONIALS.length],
    TESTIMONIALS[(startIdx + 1) % TESTIMONIALS.length],
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visible.map((t) => (
          <article
            key={t.id}
            className="bg-white rounded-3xl border border-[#CBE7E2] p-7 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="font-mono text-xs text-[#4A5578] tabular-nums">
                  {t.route} · {t.verifiedUse}
                </span>
              </div>

              <h3 className="font-display font-bold text-lg text-[#1D2766] leading-snug">
                {t.headline}
              </h3>
              <p className="text-sm leading-relaxed text-[#3D496B]">
                &ldquo;{t.quote}&rdquo;
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2 border-t border-[#EBF7F5]">
              <div className="w-9 h-9 rounded-full bg-[#EAFBF8] border border-[#CBE7E2] flex items-center justify-center text-base">
                {t.countryFlag}
              </div>
              <div>
                <p className="font-display font-bold text-sm text-[#1D2766]">{t.author}</p>
                <p className="text-xs text-[#4A5578]">Verified traveler</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous traveler reviews"
          className="w-11 h-11 rounded-full bg-white border border-[#CBE7E2] hover:bg-[#EAFBF8] flex items-center justify-center text-[#1D2766] transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="text-xs font-medium text-[#4A5578] tabular-nums px-2">
          {startIdx + 1} / {TESTIMONIALS.length}
        </span>
        <button
          type="button"
          onClick={next}
          aria-label="Next traveler reviews"
          className="w-11 h-11 rounded-full bg-white border border-[#CBE7E2] hover:bg-[#EAFBF8] flex items-center justify-center text-[#1D2766] transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
