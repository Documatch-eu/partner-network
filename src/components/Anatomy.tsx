import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface AnatomyProps {
  language: Language;
}

export default function Anatomy({ language }: AnatomyProps) {
  const t = (key: string) => translations[language]?.[key] || translations['es'][key] || key;

  return (
    <section className="py-20 bg-blue-50/60 border-y border-blue-100/80" id="perfect-match-anatomy">
      <style>{`
        @keyframes dotTravel {
          0% {
            top: 0%;
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            top: 100%;
            opacity: 0;
          }
        }
        .dot-runner {
          position: absolute;
          left: -4px;
          top: 0;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #2563eb;
          box-shadow: 0 0 12px #2563eb;
          animation: dotTravel 2s ease-in-out infinite;
        }
      `}</style>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-3">
            {t('anatomyTitle')}
          </h2>
          <p className="text-slate-600 text-base max-w-xl mx-auto font-medium">
            {t('anatomySubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-7 gap-6 items-center bg-white p-6 sm:p-8 rounded-3xl shadow-xl border border-blue-200/80">
          
          {/* Left Panel: Input Analizador IA */}
          <div className="md:col-span-3 bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-extrabold tracking-wider text-blue-900 bg-blue-100 px-2.5 py-1 rounded-full uppercase border border-blue-200">
                {t('anatomyInputLabel')}
              </span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
            </div>
            
            <div className="space-y-4">
              <div>
                <p className="text-xs font-extrabold text-slate-500 uppercase mb-1">
                  {t('anatomyLocation')}
                </p>
                <p className="text-sm font-black text-slate-900">
                  {t('anatomyLocationValue')}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-xs font-extrabold text-slate-500 uppercase mb-1">
                    {t('anatomyVolumetrics')}
                  </p>
                  <p className="text-sm font-black text-slate-900">
                    {t('anatomyVolumetricsValue')}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-500 uppercase mb-1">
                    {t('anatomyPriority')}
                  </p>
                  <p className="text-sm font-extrabold text-red-700 bg-red-50 border border-red-200 px-2 py-0.5 rounded text-center inline-block">
                    {t('anatomyPriorityValue')}
                  </p>
                </div>
              </div>
              
              <div>
                <p className="text-xs font-extrabold text-slate-500 uppercase mb-1">
                  {t('anatomyCore')}
                </p>
                <span className="inline-flex items-center text-xs font-black bg-amber-50 text-amber-900 border border-amber-200 px-3 py-1 rounded-md">
                  {t('anatomyCoreValue')}
                </span>
              </div>
              
              <div>
                <p className="text-xs font-extrabold text-slate-500 uppercase mb-1">
                  {t('anatomyNeeds')}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  <span className="text-xs bg-white text-slate-800 border border-slate-200 px-2 py-1 rounded font-bold shadow-2xs">
                    {t('anatomyNeedsV1')}
                  </span>
                  <span className="text-xs bg-white text-slate-800 border border-slate-200 px-2 py-1 rounded font-bold shadow-2xs">
                    {t('anatomyNeedsV2')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Middle Connecting Indicator */}
          <div className="md:col-span-1 flex flex-col items-center justify-center py-4 md:py-0">
            <div className="relative flex items-center justify-center">
              <span className="absolute inline-flex h-12 w-12 rounded-full bg-blue-500/20 animate-ping"></span>
              <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20 relative z-10">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transform rotate-90 md:rotate-0">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </div>
            <div className="w-[4px] h-[52px] bg-gradient-to-b from-blue-600 to-blue-300 rounded-full mt-3 relative overflow-visible">
              <span className="dot-runner"></span>
            </div>
          </div>

          {/* Right Panel: Tu Perfil de Partner */}
          <div className="md:col-span-3 bg-blue-50/50 text-slate-800 p-6 rounded-2xl border border-blue-200/80">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-extrabold tracking-wider text-blue-900 bg-blue-100 px-2.5 py-1 rounded-full uppercase border border-blue-200">
                {t('anatomyOutputLabel')}
              </span>
              <span className="text-xs text-blue-700 font-mono font-bold">ID: #4920-EU</span>
            </div>
            
            <div className="space-y-4">
              <div>
                <p className="text-xs font-extrabold text-slate-500 uppercase mb-1">
                  {t('anatomyTech')}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  <span className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded font-bold">Zeendoc</span>
                  <span className="text-xs bg-blue-500 text-white px-2 py-0.5 rounded font-bold">DocuWare</span>
                  <span className="text-xs bg-indigo-600 text-white px-2 py-0.5 rounded font-bold">HubSpot CRM</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-xs font-extrabold text-slate-500 uppercase mb-1">
                    {t('anatomyTargetProject')}
                  </p>
                  <p className="text-sm font-black text-slate-900">
                    {t('anatomyTargetProjectValue')}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-500 uppercase mb-1">
                    {t('anatomyEcosystems')}
                  </p>
                  <p className="text-xs text-blue-900 font-bold">
                    {t('anatomyEcosystemsValue')}
                  </p>
                </div>
              </div>
              
              <div>
                <p className="text-xs font-extrabold text-slate-500 uppercase mb-1">
                  {t('anatomyVerticals')}
                </p>
                <div className="flex flex-wrap gap-1 mt-1">
                  <span className="text-[11px] bg-white text-slate-800 border border-slate-200 px-2 py-0.5 rounded font-bold shadow-2xs">
                    {t('anatomyVerticalsV1')}
                  </span>
                  <span className="text-[11px] bg-white text-slate-800 border border-slate-200 px-2 py-0.5 rounded font-bold shadow-2xs">
                    {t('anatomyVerticalsV2')}
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
