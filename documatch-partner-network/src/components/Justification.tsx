import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface JustificationProps {
  language: Language;
}

export default function Justification({ language }: JustificationProps) {
  const t = (key: string) => translations[language]?.[key] || translations['es'][key] || key;

  return (
    <section className="py-16 bg-blue-50/60 border-b border-blue-100/80 text-slate-900" id="value-justification">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-extrabold text-blue-900 uppercase tracking-widest mb-2">
            {t('justTitle')}
          </p>
          <h2 className="text-2xl font-black text-slate-900 leading-snug">
            {t('justSubtitle')}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Feature 1 */}
          <div className="bg-white rounded-2xl p-6 border border-blue-200/80 flex flex-col justify-between shadow-md">
            <div>
              <div className="mb-4">
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="36" height="36" rx="10" fill="#dbeafe"/>
                  <path d="M18 8C13.03 8 9 12.03 9 17c0 2.83 1.3 5.35 3.33 7.02V27h11.34v-2.98A9.01 9.01 0 0 0 27 17c0-4.97-4.03-9-9-9Z" stroke="#2563eb" strokeWidth="1.5" strokeLinejoin="round"/>
                  <path d="M15 17h.01M21 17h.01" stroke="#2563eb" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M15.5 21.5s.83 1.5 2.5 1.5 2.5-1.5 2.5-1.5" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M13 11.5l1.5 1.5M23 11.5l-1.5 1.5M18 8V6" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <h3 className="font-extrabold text-slate-900 mb-2 text-sm">
                {t('justFeature1Title')}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed italic font-medium">
                {t('justFeature1Desc')}
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="bg-white rounded-2xl p-6 border border-blue-200/80 flex flex-col justify-between shadow-md">
            <div>
              <div className="mb-4">
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="36" height="36" rx="10" fill="#dcfce7"/>
                  <path d="M25 13a7 7 0 1 1-14 0" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M18 10v6l3.5 2" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M11 20l2.5 2.5L16 20" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M25 20l-2.5 2.5L20 20" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M13.5 22.5C14.8 25 16.3 26 18 26s3.2-1 4.5-3.5" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <h3 className="font-extrabold text-slate-900 mb-2 text-sm">
                {t('justFeature2Title')}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed italic font-medium">
                {t('justFeature2Desc')}
              </p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="bg-white rounded-2xl p-6 border border-blue-200/80 flex flex-col justify-between shadow-md">
            <div>
              <div className="mb-4">
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="36" height="36" rx="10" fill="#ffedd5"/>
                  <circle cx="18" cy="18" r="8" stroke="#ea580c" strokeWidth="1.5"/>
                  <circle cx="18" cy="18" r="4" stroke="#ea580c" strokeWidth="1.5"/>
                  <circle cx="18" cy="18" r="1.5" fill="#ea580c"/>
                  <path d="M18 10V8M18 28v-2M10 18H8M28 18h-2" stroke="#ea580c" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <h3 className="font-extrabold text-slate-900 mb-2 text-sm">
                {t('justFeature3Title')}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed italic font-medium">
                {t('justFeature3Desc')}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
