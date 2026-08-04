import React, { useState } from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface FAQProps {
  language: Language;
}

export default function FAQ({ language }: FAQProps) {
  const t = (key: string) => translations[language]?.[key] || translations['es'][key] || key;

  // Track expanded accordion indexes
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const faqItems = [
    { q: 'faqQ1', a: 'faqA1' },
    { q: 'faqQ2', a: 'faqA2' },
    { q: 'faqQ3', a: 'faqA3' },
    { q: 'faqQ4', a: 'faqA4' },
    { q: 'faqQ5', a: 'faqA5' }
  ];

  const handleToggle = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-blue-50/50 border-t border-blue-100/80 text-slate-900" id="faq-section">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-extrabold text-blue-900 uppercase tracking-widest mb-2">FAQ</p>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            {t('faqTitle')}
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {faqItems.map((item, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <div
                key={index}
                className="border border-blue-200/80 rounded-xl overflow-hidden bg-white shadow-md transition-all duration-200"
              >
                <button
                  onClick={() => handleToggle(index)}
                  className="w-full text-left p-4 sm:p-5 bg-transparent border-none cursor-pointer flex justify-between items-center font-extrabold text-sm sm:text-base text-slate-900 hover:text-blue-600 transition"
                >
                  <span>{t(item.q)}</span>
                  <svg
                    className={`flex-shrink-0 transition-transform duration-250 w-5 h-5 text-slate-500 ${
                      isExpanded ? 'transform rotate-180 text-blue-600' : ''
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                
                {isExpanded && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4 bg-slate-50/60 font-medium">
                    {t(item.a)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
