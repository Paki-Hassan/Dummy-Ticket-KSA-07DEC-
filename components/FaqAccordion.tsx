'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { getFaqCategories, type FaqCategory } from '@/lib/content';
import { useLanguage } from './LanguageProvider';

interface FaqAccordionProps {
  showAllCategories?: boolean;
}

export function FaqAccordion({ showAllCategories = false }: FaqAccordionProps) {
  const { lang, isArabic } = useLanguage();
  const [activeCat, setActiveCat] = useState<FaqCategory['id']>('about');
  const [openKey, setOpenKey] = useState<string>('about-0');

  const categories = getFaqCategories(lang);
  const categoriesToRender = showAllCategories
    ? categories
    : categories.filter((c) => c.id === activeCat);

  return (
    <div className="space-y-6">
      {!showAllCategories && (
        <div
          role="tablist"
          aria-label={isArabic ? 'فئات الأسئلة الشائعة' : 'FAQ Categories'}
          className="flex flex-wrap items-center justify-center gap-2 p-1.5 bg-[#EAFBF8] border border-[#CBE7E2] rounded-2xl max-w-2xl mx-auto"
        >
          {categories.map((category) => {
            const active = category.id === activeCat;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCat(category.id);
                  setOpenKey(`${category.id}-0`);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-display font-bold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1D2766] text-white'
                    : 'text-[#1D2766] hover:bg-[#D5F7F1]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      )}

      <div className="space-y-8">
        {categoriesToRender.map((category) => (
          <div key={category.id} className="space-y-3">
            {showAllCategories && (
              <h3 className="font-display font-bold text-xl text-[#1D2766] pt-2">
                {category.label}
              </h3>
            )}
            {category.items.map((item, idx) => {
              const key = `${category.id}-${idx}`;
              const isOpen = openKey === key;
              return (
                <div
                  key={key}
                  className="bg-white rounded-2xl border border-[#CBE7E2] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenKey(isOpen ? '' : key)}
                    className="w-full px-6 py-4.5 text-start flex items-center justify-between gap-4 hover:bg-[#F7FEFC] transition-colors"
                  >
                    <span className="font-display font-bold text-base text-[#1D2766]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#1D2766] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm leading-relaxed text-[#3D496B] border-t border-[#EBF7F5]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
