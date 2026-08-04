import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface CookieBannerProps {
  language: Language;
  onOpenCookies: () => void;
}

export default function CookieBanner({ language, onOpenCookies }: CookieBannerProps) {
  const t = (key: string) => translations[language]?.[key] || translations['es'][key] || key;

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem('cookie_consent');
      if (!consent) {
        // Show after a brief delay for smoother UX
        const timer = setTimeout(() => {
          setIsVisible(true);
        }, 1200);
        return () => clearTimeout(timer);
      }
    } catch (e) {
      console.warn('LocalStorage not available');
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem('cookie_consent', 'accepted');
    } catch (e) {}
    setIsVisible(false);
  };

  const handleReject = () => {
    try {
      localStorage.setItem('cookie_consent', 'essential');
    } catch (e) {}
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900 text-slate-300 p-4 border-t border-slate-800 shadow-2xl">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
        <p className="margin-0 text-xs sm:text-sm leading-relaxed">
          {t('cookieText')}{' '}
          <button
            onClick={onOpenCookies}
            className="text-blue-400 hover:text-blue-300 underline font-semibold focus:outline-none bg-transparent border-none cursor-pointer"
          >
            {t('cookieLink')}
          </button>
        </p>
        
        <div className="flex gap-2 w-full md:w-auto">
          <button
            onClick={handleReject}
            className="flex-1 md:flex-none px-4 py-2 rounded-lg border border-slate-700 bg-transparent text-slate-400 text-xs sm:text-sm font-semibold hover:bg-slate-800 hover:text-slate-200 transition cursor-pointer"
          >
            {t('cookieBtnEssential')}
          </button>
          <button
            onClick={handleAccept}
            className="flex-1 md:flex-none px-5 py-2 rounded-lg border-none bg-blue-600 text-white text-xs sm:text-sm font-bold hover:bg-blue-700 transition cursor-pointer"
          >
            {t('cookieBtnAccept')}
          </button>
        </div>
      </div>
    </div>
  );
}
