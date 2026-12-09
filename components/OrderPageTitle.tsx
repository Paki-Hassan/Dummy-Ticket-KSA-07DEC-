'use client';

import { useLanguage } from '@/components/LanguageProvider';

export function OrderPageTitle() {
  const { isArabic } = useLanguage();
  return (
    <div className="max-w-2xl">
      <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1D2766] tracking-tight text-balance">
        {isArabic
          ? 'احجز تذكرة طيران مؤكدة وقابلة للتحقق'
          : 'Book your verifiable flight reservation'}
      </h1>
    </div>
  );
}
