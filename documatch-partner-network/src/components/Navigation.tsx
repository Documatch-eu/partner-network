import React, { useState } from 'react';
import { Language, PartnerProfile } from '../types';
import { translations } from '../translations';

interface NavigationProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  profile: PartnerProfile | null;
  onProfileClick: () => void;
  onScrollTo: (id: string) => void;
  onLoginClick?: () => void;
}

export default function Navigation({
  language,
  onLanguageChange,
  profile,
  onProfileClick,
  onScrollTo,
  onLoginClick
}: NavigationProps) {
  const t = (key: string) => translations[language]?.[key] || translations['es'][key] || key;

  // Mobile menu open state
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangMobileOpen, setIsLangMobileOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleLangMobile = () => setIsLangMobileOpen(!isLangMobileOpen);

  const flagSVGs = {
    es: <svg className="w-4 h-3" viewBox="0 0 18 13"><rect width="18" height="13" fill="#c60b1e"/><rect y="3.25" width="18" height="6.5" fill="#ffc400"/></svg>,
    fr: <svg className="w-4 h-3" viewBox="0 0 18 13"><rect width="6" height="13" fill="#002395"/><rect x="6" width="6" height="13" fill="#fff"/><rect x="12" width="6" height="13" fill="#ed2939"/></svg>,
    en: <svg className="w-4 h-3" viewBox="0 0 18 13"><rect width="18" height="13" fill="#012169"/><path d="M0 0l18 13M18 0L0 13" stroke="#fff" strokeWidth="2.6"/><path d="M0 0l18 13M18 0L0 13" stroke="#c8102e" strokeWidth="1.7"/><path d="M9 0v13M0 6.5h18" stroke="#fff" strokeWidth="4.3"/><path d="M9 0v13M0 6.5h18" stroke="#c8102e" strokeWidth="2.6"/></svg>
  };

  const handleNavClick = (id: string) => {
    setIsMenuOpen(false);
    onScrollTo(id);
  };

  return (
    <nav className="fixed w-full z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800/90 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Brand Logo & Name */}
          <div
            onClick={() => handleNavClick('landing-hero')}
            className="flex-shrink-0 flex items-center gap-3 cursor-pointer select-none group"
            data-testid="logo"
          >
            <img
              src="https://customer-assets.emergentagent.com/job_7fe777d6-9bad-4a97-9808-a97a60a006ea/artifacts/x40hmr43_nuevo%20logo%20documatch.jpg"
              alt="Documatch"
              className="h-9 sm:h-10 md:h-11 w-auto object-contain flex-shrink-0 block transition-transform duration-200 group-hover:scale-105"
              style={{ background: 'transparent' }}
              data-testid="header-logo-img"
            />
            <div className="flex flex-col justify-center">
              <span className="text-sm md:text-base font-bold tracking-tight leading-none text-white">
                DOCUMATCH
              </span>
              <span className="text-[9px] sm:text-[10px] md:text-[11px] font-semibold text-blue-400 tracking-wider uppercase mt-0.5 whitespace-nowrap">
                PARTNER NETWORK
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-5 text-sm font-semibold">
            <button
              onClick={() => handleNavClick('como-funciona')}
              className="text-slate-300 hover:text-white transition bg-transparent border-none cursor-pointer font-semibold text-sm px-3 py-1.5 rounded-lg hover:bg-slate-800"
            >
              {t('navHow')}
            </button>
            <button
              onClick={() => handleNavClick('directorio')}
              className="text-slate-300 hover:text-white transition bg-transparent border-none cursor-pointer font-semibold text-sm px-3 py-1.5 rounded-lg hover:bg-slate-800"
            >
              {t('navDir')}
            </button>
            <button
              onClick={() => handleNavClick('precios')}
              className="text-slate-300 hover:text-white transition bg-transparent border-none cursor-pointer font-semibold text-sm px-3 py-1.5 rounded-lg hover:bg-slate-800"
            >
              {t('navPricing')}
            </button>
          </div>

          {/* Right Area: Languages switcher + Action CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Desktop Flag Switchers */}
            <div className="hidden md:flex gap-1 bg-slate-800/90 border border-slate-700 rounded-lg p-1">
              {(['es', 'fr', 'en'] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => onLanguageChange(l)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition cursor-pointer border-none ${
                    language === l
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-400 bg-transparent hover:text-white'
                  }`}
                >
                  {flagSVGs[l]}
                  <span>{l.toUpperCase()}</span>
                </button>
              ))}
            </div>

            {/* Mobile Dropdown flag switcher */}
            <div className="relative md:hidden">
              <button
                onClick={toggleLangMobile}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 text-slate-200 border border-slate-700 rounded-lg font-bold text-xs cursor-pointer focus:outline-none"
              >
                {flagSVGs[language]}
                <span>{language.toUpperCase()}</span>
                <svg className="w-3 h-3 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              
              {isLangMobileOpen && (
                <div className="absolute right-0 top-full mt-1.5 bg-slate-800 border border-slate-700 rounded-lg shadow-xl overflow-hidden min-w-[90px] z-50">
                  {(['es', 'fr', 'en'] as const).map((l) => (
                    <button
                      key={l}
                      onClick={() => {
                        onLanguageChange(l);
                        setIsLangMobileOpen(false);
                      }}
                      className="flex items-center gap-2 w-full px-3 py-2 text-left border-none bg-transparent hover:bg-slate-700 text-xs font-bold text-slate-200 cursor-pointer"
                    >
                      {flagSVGs[l]} {l.toUpperCase()}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Acceso Partners (Login) button */}
            {!profile && (
              <button
                onClick={() => {
                  if (onLoginClick) {
                    onLoginClick();
                  } else {
                    handleNavClick('contacto');
                  }
                }}
                className="hidden md:inline-flex text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-3 py-2 rounded-lg transition bg-transparent border-none cursor-pointer font-bold text-sm mr-1"
              >
                {language === 'fr' ? 'Accès Partenaires' : language === 'en' ? 'Partner Login' : 'Acceso Partners'}
              </button>
            )}

            {/* CTA action button */}
            <button
              onClick={() => {
                if (profile) {
                  onProfileClick();
                } else {
                  handleNavClick('contacto');
                }
              }}
              className="hidden md:inline-flex px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition shadow-md shadow-blue-500/20 border-none cursor-pointer"
            >
              {profile ? profile.empresa || t('navProfile') : t('navCTA')}
            </button>

            {/* Hamburger Button */}
            <button
              onClick={toggleMenu}
              className="flex md:hidden flex-col justify-center items-center w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 cursor-pointer gap-1"
              aria-label="Toggle Menu"
            >
              <span className={`block w-5 h-[2px] bg-slate-800 rounded-full transition-transform duration-250 ${isMenuOpen ? 'transform rotate-45 translate-y-[6px]' : ''}`}></span>
              <span className={`block w-5 h-[2px] bg-slate-800 rounded-full transition-opacity duration-250 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block w-5 h-[2px] bg-slate-800 rounded-full transition-transform duration-250 ${isMenuOpen ? 'transform -rotate-45 -translate-y-[6px]' : ''}`}></span>
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-xl absolute top-full left-0 right-0 z-40 transition-all duration-300">
          <div className="p-5 flex flex-col gap-1">
            <button
              onClick={() => handleNavClick('como-funciona')}
              className="w-full text-left py-3.5 px-4 rounded-lg font-bold text-sm text-slate-700 hover:bg-slate-100 transition border-none bg-transparent cursor-pointer"
            >
              {t('navHow')}
            </button>
            <button
              onClick={() => handleNavClick('directorio')}
              className="w-full text-left py-3.5 px-4 rounded-lg font-bold text-sm text-slate-700 hover:bg-slate-100 transition border-none bg-transparent cursor-pointer"
            >
              {t('navDir')}
            </button>
            <button
              onClick={() => handleNavClick('precios')}
              className="w-full text-left py-3.5 px-4 rounded-lg font-bold text-sm text-slate-700 hover:bg-slate-100 transition border-none bg-transparent cursor-pointer"
            >
              {t('navPricing')}
            </button>
            <button
              onClick={() => {
                setIsMenuOpen(false);
                if (profile) {
                  onProfileClick();
                } else {
                  handleNavClick('contacto');
                }
              }}
              className="w-full text-center py-3.5 px-4 mt-2 rounded-lg font-extrabold text-sm text-white bg-blue-600 hover:bg-blue-500 transition border-none cursor-pointer"
            >
              {profile ? profile.empresa || t('navProfile') : t('navCTA')}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
