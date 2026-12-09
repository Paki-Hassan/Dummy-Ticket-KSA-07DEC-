'use client';

import { Star } from 'lucide-react';
import { getTestimonials } from '@/lib/content';
import { useLanguage } from './LanguageProvider';

export function TestimonialsCarousel() {
  const { lang, isArabic } = useLanguage();
  const items = getTestimonials(lang).slice(0, 4);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {items.map((t) => (
        <article
          key={t.id}
          className="bg-white rounded-3xl border border-[#CBE7E2] p-5 sm:p-6 flex flex-col justify-between gap-5"
        >
          <div className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                className="flex items-center gap-0.5 shrink-0"
                aria-label={isArabic ? '5 من 5 نجوم' : '5 out of 5 stars'}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="font-mono text-[11px] text-[#4A5578] tabular-nums leading-tight" dir="ltr">
                {t.route} · {t.verifiedUse}
              </span>
            </div>

            <h3 className="font-display font-bold text-base text-[#1D2766] leading-snug">
              {t.headline}
            </h3>
            <p className="text-sm leading-relaxed text-[#3D496B]">
              &ldquo;{t.quote}&rdquo;
            </p>
          </div>

          <div className="flex items-center gap-3 pt-3 border-t border-[#EBF7F5]">
            <div className="w-9 h-9 rounded-full bg-[#EAFBF8] border border-[#CBE7E2] flex items-center justify-center text-base shrink-0">
              {t.countryFlag}
            </div>
            <div>
              <p className="font-display font-bold text-sm text-[#1D2766]">{t.author}</p>
              <p className="text-xs text-[#4A5578]">
                {isArabic ? 'مسافر موثّق' : 'Verified traveler'}
              </p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
