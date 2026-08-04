import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface PricingProps {
  language: Language;
  isUnlocked: boolean;
  onScrollToForm: () => void;
  onStartCheckout?: () => void;
}

export default function Pricing({ language, isUnlocked, onScrollToForm, onStartCheckout }: PricingProps) {
  const t = (key: string) => translations[language]?.[key] || translations['es'][key] || key;

  return (
    <section id="precios" className="py-20 bg-blue-50/70 border-b border-blue-100/80 scroll-mt-24 text-slate-900">
      <style>{`
        .locked-card-wrapper {
          position: relative;
          overflow: hidden;
        }
        .locked-blur {
          filter: blur(7px);
          user-select: none;
          pointer-events: none;
        }
        .locked-overlay-box {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(255,255,255,0.7) 0%, rgba(241,245,249,0.95) 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 1.5rem;
          backdrop-filter: blur(3px);
          z-index: 10;
        }
        .lock-badge {
          width: 44px;
          height: 44px;
          border-radius: 999px;
          background: #3b82f6;
          border: 1px solid #60a5fa;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 0.75rem;
          box-shadow: 0 8px 20px -6px rgba(59,130,246,0.3);
        }
        .pricing-reveal {
          animation: unlockFadeIn 0.6s ease-out both;
        }
        @keyframes unlockFadeIn {
          0% {
            opacity: 0;
            transform: translateY(8px) scale(0.99);
            filter: blur(4px);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-4">
            {t('pricingTitle')}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto font-medium">
            {t('pricingSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          
          {/* Plan 1: Free (Nivel 1) */}
          <div className="border-2 border-emerald-500/60 rounded-2xl p-5 sm:p-8 bg-white shadow-xl relative flex flex-col justify-between">
            <div>
              <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] sm:text-xs font-bold px-2.5 sm:px-3 py-1 rounded-bl-lg rounded-tr-lg uppercase">
                {language === 'fr' ? 'Gratuit' : language === 'en' ? 'Free' : 'Gratis'}
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-2">{t('pricingLevel1')}</h3>
              <div className="text-3xl font-black mb-6 text-slate-900">
                {t('pricingFree')}
              </div>
              <ul className="space-y-3 text-slate-700 mb-8 text-sm font-medium">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span> {t('pricingLevel1Feature1')}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span> {t('pricingLevel1Feature2')}
                </li>
                <li className="flex items-start gap-2 text-slate-400">
                  <span className="text-red-500 font-bold">✕</span> {t('pricingLevel1Feature3')}
                </li>
              </ul>
            </div>
            
            <button
              onClick={onScrollToForm}
              className="w-full text-center py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-sm rounded-lg transition border border-slate-200 cursor-pointer"
            >
              {language === 'fr' ? "S'inscrire" : language === 'en' ? 'Register Now' : 'Registrarse'}
            </button>
          </div>

          {/* Plan 2: Premium (Nivel 2) */}
          <div className={`locked-card-wrapper border-2 border-blue-600 rounded-2xl p-5 sm:p-8 shadow-2xl bg-white md:-translate-y-4 flex flex-col justify-between ${isUnlocked ? 'pricing-reveal' : ''}`}>
            
            {/* Blurrable Content */}
            <div className={`flex flex-col justify-between h-full ${!isUnlocked ? 'locked-blur' : ''}`}>
              <div>
                <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] sm:text-xs font-bold px-2.5 sm:px-3 py-1 rounded-bl-lg rounded-tr-lg uppercase">
                  Premium
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-2">{t('pricingLevel2')}</h3>
                <div className="text-3xl font-black mb-6 text-blue-600">
                  {t('pricingLevel2Price')} <span className="text-lg text-slate-500 font-normal">{t('pricingLevel2Period')}</span>
                </div>
                <ul className="space-y-3 text-slate-700 mb-8 text-sm font-semibold">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600">⭐</span> {t('pricingLevel2Feature1')}
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600">⭐</span> {t('pricingLevel2Feature2')}
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600">⭐</span> {t('pricingLevel2Feature3')}
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600">⭐</span> {t('pricingLevel2Feature4')}
                  </li>
                </ul>
              </div>

              {isUnlocked ? (
                <button
                  onClick={() => {
                    if (onStartCheckout) {
                      onStartCheckout();
                    } else {
                      window.open("https://buy.stripe.com/TU_ENLACE_DE_STRIPE", "_blank");
                    }
                  }}
                  className="block w-full text-center py-3 bg-blue-600 hover:bg-blue-700 text-white font-black text-sm rounded-lg transition border-none cursor-pointer shadow-md shadow-blue-500/20"
                >
                  {language === 'fr' ? 'Activer Premium' : language === 'en' ? 'Activate Premium' : 'Activar Premium'}
                </button>
              ) : (
                <div className="h-10 bg-slate-100 rounded-lg"></div>
              )}
            </div>

            {/* Lock Overlay if locked */}
            {!isUnlocked && (
              <div className="locked-overlay-box">
                <div className="lock-badge">
                  <span className="text-white text-lg">🔒</span>
                </div>
                <p className="text-sm font-black text-slate-900 mb-1">
                  {t('pricingLevel2NoCommitment')}
                </p>
                <p className="text-xs text-slate-600 font-medium mb-4">
                  {t('pricingLevel2LockedDesc')}
                </p>
                <button
                  onClick={onScrollToForm}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black rounded-lg transition border-none cursor-pointer shadow-md shadow-blue-500/25"
                >
                  {t('pricingLevel2Unlock')}
                </button>
              </div>
            )}
          </div>

          {/* Plan 3: Pay per Lead (Nivel 3) */}
          <div className={`locked-card-wrapper border border-blue-200 rounded-2xl p-8 bg-white shadow-xl flex flex-col justify-between ${isUnlocked ? 'pricing-reveal' : ''}`}>
            
            {/* Blurrable Content */}
            <div className={`flex flex-col justify-between h-full ${!isUnlocked ? 'locked-blur' : ''}`}>
              <div>
                <h3 className="text-xl font-black text-slate-900 mb-2">{t('pricingLevel3')}</h3>
                <div className="text-md font-bold mb-4 text-blue-600">
                  {t('pricingLevel3Title')}
                </div>
                <p className="text-xs text-slate-600 mb-4 font-medium">
                  ✓ {t('pricingLevel3Feature1')}
                </p>
                <ul className="space-y-2.5 text-slate-700 mb-8 text-sm font-medium">
                  <li className="border-t border-slate-100 pt-2 flex justify-between font-semibold">
                    <span>Small / SMB</span>
                    <span className="font-extrabold text-blue-600">49 € – 99 €</span>
                  </li>
                  <li className="border-t border-slate-100 pt-2 flex justify-between font-semibold">
                    <span>Mid-Market</span>
                    <span className="font-extrabold text-blue-600">149 € – 249 €</span>
                  </li>
                  <li className="border-t border-slate-100 pt-2 flex justify-between font-semibold">
                    <span>Enterprise</span>
                    <span className="font-extrabold text-blue-600">499 € – 999 €</span>
                  </li>
                </ul>
              </div>

              {isUnlocked ? (
                <a
                  href="mailto:info@documatch.eu?subject=Activar%20pago%20por%20lead"
                  className="block w-full text-center py-3 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm rounded-lg transition"
                >
                  {language === 'fr' ? "Demander l'Accès" : language === 'en' ? 'Request Access' : 'Solicitar Acceso'}
                </a>
              ) : (
                <div className="h-10 bg-slate-100 rounded-lg"></div>
              )}
            </div>

            {/* Lock Overlay if locked */}
            {!isUnlocked && (
              <div className="locked-overlay-box">
                <div className="lock-badge">
                  <span className="text-white text-lg">🔒</span>
                </div>
                <p className="text-sm font-black text-slate-900 mb-1">
                  {t('pricingLevel3NoCommitment')}
                </p>
                <p className="text-xs text-slate-600 font-medium mb-4">
                  {t('pricingLevel3LockedDesc')}
                </p>
                <button
                  onClick={onScrollToForm}
                  className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-black rounded-lg transition"
                >
                  {t('pricingLevel2Unlock')}
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
