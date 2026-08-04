import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Language, PartnerProfile } from './types';
import { translations } from './translations';

// Import modular sub-components
import Navigation from './components/Navigation';
import Ticker from './components/Ticker';
import Anatomy from './components/Anatomy';
import Directory, { directoryData, regionToCountry } from './components/Directory';
import NetworkOverview from './components/NetworkOverview';
import Pricing from './components/Pricing';
import Justification from './components/Justification';
import RegisterForm from './components/RegisterForm';
import Dashboard from './components/Dashboard';
import CheckoutLanding from './components/CheckoutLanding';
import FAQ from './components/FAQ';
import CookieBanner from './components/CookieBanner';
import LegalModal, { LegalModalType } from './components/LegalModal';
import SEOAndGeoManager from './components/SEOAndGeoManager';
import Chatbot from './components/Chatbot';

export default function App() {
  // Global States
  const [language, setLanguage] = useState<Language>('fr');
  
  // Render dynamic SEO & GEO metadata manager
  const seoAndGeoNode = <SEOAndGeoManager language={language} />;

  const [profile, setProfile] = useState<PartnerProfile | null>(null);
  const [showDashboard, setShowDashboard] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [initialLoginMode, setInitialLoginMode] = useState(false);
  const [isPricingUnlocked, setIsPricingUnlocked] = useState(false);
  const [activeLegalModal, setActiveLegalModal] = useState<LegalModalType>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [techFilter, setTechFilter] = useState('all');

  const searchInputRef = useRef<HTMLInputElement>(null);

  // Helper to retrieve translations
  const t = (key: string) => translations[language]?.[key] || translations['es'][key] || key;

  // Flatten all partners globally
  const allPartners = useMemo(() => {
    return Object.entries(directoryData).flatMap(([tabId, region]) =>
      region.items.map(item => {
        const countryInfo = regionToCountry[tabId];
        return {
          ...item,
          regionId: tabId,
          regionName: region.header.split('—')[0].trim(),
          countryId: countryInfo ? countryInfo.id : '',
          countryNames: countryInfo ? countryInfo.names : []
        };
      })
    );
  }, []);

  // Compute partner counts for each technology based on the current searchQuery
  const techCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    const query = searchQuery.toLowerCase().trim();

    // Base filtered partners by text search query only
    const queryFilteredPartners = !query 
      ? allPartners 
      : allPartners.filter(partner => 
          partner.name.toLowerCase().includes(query) ||
          partner.city.toLowerCase().includes(query) ||
          partner.spec.toLowerCase().includes(query) ||
          partner.badge.toLowerCase().includes(query) ||
          partner.regionName.toLowerCase().includes(query) ||
          (partner.countryNames && partner.countryNames.some(name => name.includes(query))) ||
          (partner.countryId && partner.countryId.toLowerCase() === query)
        );

    // Count for 'all'
    counts['all'] = queryFilteredPartners.length;

    // List of tech ids to count
    const techs = [
      'GED', 'ECM', 'SAP', 'DocuWare', 'Sage', 'ELO', 'Doxis', 'OpenText', 
      'Alfresco', 'BPM', 'Workflows', 'Automation', 'Archivage', 'Open Source', 
      'IBM', 'ERP'
    ];

    techs.forEach(tech => {
      counts[tech] = queryFilteredPartners.filter(partner => 
        partner.badge.toLowerCase().includes(tech.toLowerCase()) ||
        partner.spec.toLowerCase().includes(tech.toLowerCase())
      ).length;
    });

    return counts;
  }, [searchQuery, allPartners]);

  // Load profile from localStorage on component mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('documatch_profile');
      if (saved) {
        const parsed = JSON.parse(saved) as PartnerProfile;
        setProfile(parsed);
        setIsPricingUnlocked(true);
        setShowDashboard(true);
        if (parsed.language) {
          setLanguage(parsed.language);
        }
      }
    } catch (e) {
      console.warn('LocalStorage is not accessible');
    }
  }, []);

  // Smooth scroll handler
  const handleScrollTo = (id: string) => {
    // If dashboard is active, toggle it off to view landing sections
    if (showDashboard) {
      setShowDashboard(false);
    }
    
    // Allow brief render timeout before attempting scroll
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const navbarOffset = 84; // Account for fixed top navigation header height
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - navbarOffset;

        window.scrollTo({
          top: Math.max(0, offsetPosition),
          behavior: 'smooth'
        });
      }
      
      // Auto-focus the search bar input field if 'buscar' is targeted
      if (id === 'buscar') {
        setTimeout(() => {
          if (searchInputRef.current) {
            searchInputRef.current.focus();
          }
        }, 500); // Wait for the smooth scroll transition to complete or start
      }
    }, 100);
  };

  // Profile lifecycle actions
  const handleRegisterSuccess = (newProfile: PartnerProfile) => {
    setProfile(newProfile);
    setIsPricingUnlocked(true);
    // Smoothly scroll to the unlocked pricing cards section
    setTimeout(() => {
      handleScrollTo('precios');
    }, 300);
  };

  const handleUpdateProfile = (updatedProfile: PartnerProfile) => {
    setProfile(updatedProfile);
    try {
      localStorage.setItem('documatch_profile', JSON.stringify(updatedProfile));
    } catch (e) {
      console.warn('Failed to update localStorage');
    }
  };

  const handleLogout = () => {
    setShowDashboard(false);
  };

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    if (profile) {
      handleUpdateProfile({ ...profile, language: lang });
    }
  };

  // Render Secure Checkout Page if active
  if (showCheckout) {
    return (
      <>
        {seoAndGeoNode}
        <CheckoutLanding
          language={language}
          profile={profile}
          onCancel={() => setShowCheckout(false)}
          onPaymentSuccess={(updatedProfile) => {
            handleUpdateProfile(updatedProfile);
            setShowDashboard(true);
            setShowCheckout(false);
          }}
        />
      </>
    );
  }

  // Render Dashboard View if logged in and chosen
  if (showDashboard && profile) {
    return (
      <>
        {seoAndGeoNode}
        <Dashboard
          profile={profile}
          language={language}
          onLanguageChange={handleLanguageChange}
          onUpdateProfile={handleUpdateProfile}
          onLogout={handleLogout}
          onStartCheckout={() => setShowCheckout(true)}
        />
        
        {/* GDPR Cookie Consent */}
        <CookieBanner
          language={language}
          onOpenCookies={() => setActiveLegalModal('cookies')}
        />

        {/* Legal Modal Viewports */}
        <LegalModal
          type={activeLegalModal}
          language={language}
          onClose={() => setActiveLegalModal(null)}
        />
      </>
    );
  }

  // Render Landing Page View
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased selection:bg-blue-600 selection:text-white" id="landing-hero">
      {seoAndGeoNode}
      
      {/* Navigation */}
      <Navigation
        language={language}
        onLanguageChange={handleLanguageChange}
        profile={profile}
        onProfileClick={() => setShowDashboard(true)}
        onScrollTo={handleScrollTo}
        onLoginClick={() => {
          setInitialLoginMode(true);
          handleScrollTo('contacto');
        }}
      />

      {/* Hero Section */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden bg-gradient-to-b from-blue-100/80 via-blue-50/40 to-slate-50 border-b border-blue-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          
          {/* Hero Brand Icon & Badge */}
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-3 bg-white border border-blue-200/80 rounded-2xl p-2 sm:p-2.5 sm:pr-5 shadow-lg backdrop-blur-xs">
              <img
                src="https://customer-assets.emergentagent.com/job_7fe777d6-9bad-4a97-9808-a97a60a006ea/artifacts/x40hmr43_nuevo%20logo%20documatch.jpg"
                alt="Documatch Logo"
                className="h-9 sm:h-10 w-auto object-contain flex-shrink-0"
                style={{ background: 'transparent' }}
                referrerPolicy="no-referrer"
              />
              <div className="text-left">
                <div className="inline-flex items-center gap-1.5">
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="text-xs font-extrabold text-blue-900 tracking-wide">
                    {t('heroBadge')}
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs font-bold text-slate-600 m-0 leading-tight">
                  Documatch.eu — {language === 'fr' ? "Réseau Européen d'Intégrateurs GED / ERP" : language === 'en' ? 'European ECM & ERP Integrator Network' : 'Red Europea de Integradores GED / ERP'}
                </p>
              </div>
            </div>
          </div>

          {/* Heading with dynamic language text */}
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            Documatch <span className="text-blue-600">{t('heroTitle')}</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed font-medium">
            {t('heroSubtitle')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => handleScrollTo('contacto')}
              className="px-8 py-4 rounded-xl bg-blue-600 text-white text-lg font-extrabold hover:bg-blue-700 transition shadow-lg shadow-blue-500/25 w-full sm:w-auto border-none cursor-pointer"
            >
              {t('heroCTA1')}
            </button>
            <button
              onClick={() => handleScrollTo('precios')}
              className="px-8 py-4 rounded-xl bg-white text-slate-800 border border-slate-300 text-lg font-extrabold hover:bg-slate-100 transition shadow-sm w-full sm:w-auto cursor-pointer"
            >
              {t('heroCTA2')}
            </button>
          </div>

        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-6 bg-white border-y border-blue-100 shadow-xs">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            
            <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-slate-800">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
              <span>{t('trustCountries')}</span>
            </div>

            <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-slate-800">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z"/>
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                <line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
              <span>{t('trustMatching')}</span>
            </div>

            <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-slate-800">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span>{t('trustFree')}</span>
            </div>

            <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-slate-800">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                <line x1="1" y1="10" x2="23" y2="10"/>
              </svg>
              <span>{t('trustNoCard')}</span>
            </div>

          </div>
        </div>
      </section>

      {/* Endless Sliding Logo Carousel */}
      <Ticker />

      {/* How It Works Proceso Section */}
      <section id="como-funciona" className="py-24 bg-blue-50/60 border-b border-blue-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-3">
              {t('howTitle')}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto font-medium">
              {t('howSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative bg-white border-2 border-blue-200 rounded-2xl p-8 shadow-lg">
              <div className="text-5xl font-black text-blue-200 mb-4">{t('howStep1Num')}</div>
              <h3 className="text-lg font-black text-blue-900 mb-2">{t('howStep1Title')}</h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">{t('howStep1Desc')}</p>
            </div>
            
            <div className="relative bg-white border-2 border-blue-200 rounded-2xl p-8 shadow-lg">
              <div className="text-5xl font-black text-blue-200 mb-4">{t('howStep2Num')}</div>
              <h3 className="text-lg font-black text-blue-900 mb-2">{t('howStep2Title')}</h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">{t('howStep2Desc')}</p>
            </div>

            <div className="relative bg-white border-2 border-blue-200 rounded-2xl p-8 shadow-lg">
              <div className="text-5xl font-black text-blue-200 mb-4">{t('howStep3Num')}</div>
              <h3 className="text-lg font-black text-blue-900 mb-2">{t('howStep3Title')}</h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">{t('howStep3Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Match Anatomy Diagram Section */}
      <Anatomy language={language} />

      {/* Network Map Overview Section */}
      <NetworkOverview 
        language={language}
        onFilterCountry={setSearchQuery}
        translations={translations[language]}
      />

      {/* Directory Section */}
      <Directory 
        language={language} 
        searchQuery={searchQuery}
        techFilter={techFilter}
        onClearFilters={() => {
          setSearchQuery('');
          setTechFilter('all');
        }}
      />

      {/* Pricing Section (Lockable) */}
      <Pricing
        language={language}
        isUnlocked={isPricingUnlocked}
        onScrollToForm={() => handleScrollTo('contacto')}
        onStartCheckout={() => {
          if (profile) {
            setShowCheckout(true);
          } else {
            setInitialLoginMode(true);
            handleScrollTo('contacto');
          }
        }}
      />

      {/* Quality Justification Section */}
      <Justification language={language} />

      {/* Registration Section */}
      <section id="contacto" className="py-20 bg-blue-50/70 border-t border-blue-100 scroll-mt-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <RegisterForm
            language={language}
            onSuccess={handleRegisterSuccess}
            onScrollToPricing={() => handleScrollTo('precios')}
            onSignInClick={() => setShowDashboard(true)}
            initialLoginMode={initialLoginMode}
          />
        </div>
      </section>

      {/* FAQ Section */}
      <FAQ language={language} />

      {/* Bottom CTA Block */}
      <section className="py-20 bg-gradient-to-b from-blue-100/60 to-blue-50/80 border-t border-blue-200 text-center text-slate-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-slate-900 mb-4">
            {language === 'fr' ? 'Prêt à rejoindre le réseau ?' : language === 'en' ? 'Ready to join the network?' : '¿Listo para unirte a la red?'}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mb-8 max-w-xl mx-auto leading-relaxed font-medium">
            {language === 'fr' 
              ? 'Inscrivez gratuitement votre entreprise et commencez à gagner en visibilité sur le marché européen GED, ERP et CRM.' 
              : language === 'en' 
              ? 'Register your company for free and start gaining visibility in the European ECM, ERP and CRM market.' 
              : 'Registra gratuitamente tu empresa y empieza a ganar visibilidad en el mercado europeo GED, ERP y CRM.'}
          </p>
          <button
            onClick={() => handleScrollTo('contacto')}
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-extrabold text-base transition shadow-lg shadow-blue-500/25 border-none cursor-pointer"
          >
            {language === 'fr' ? 'Créer mon profil gratuit →' : language === 'en' ? 'Create my free profile →' : 'Crear mi perfil gratuito →'}
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            
            {/* Column 1: Brand details */}
            <div className="md:col-span-1">
              <div 
                className="flex items-center gap-3 mb-4 cursor-pointer group"
                onClick={() => handleScrollTo('landing-hero')}
              >
                <img
                  src="https://customer-assets.emergentagent.com/job_7fe777d6-9bad-4a97-9808-a97a60a006ea/artifacts/x40hmr43_nuevo%20logo%20documatch.jpg"
                  alt="Documatch"
                  className="h-9 sm:h-10 w-auto object-contain flex-shrink-0 block transition-transform duration-200 group-hover:scale-105"
                  style={{ background: 'transparent' }}
                />
                <div className="flex flex-col justify-center">
                  <span className="font-extrabold text-lg text-white leading-none">
                    DOCUMATCH
                  </span>
                  <span className="text-[10px] font-semibold text-blue-400 tracking-wider uppercase block mt-0.5 whitespace-nowrap">
                    Partner Network
                  </span>
                </div>
              </div>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
                {t('footerDesc')}
              </p>
              <a
                href="https://www.linkedin.com/in/frederic-perrin-aab880217/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 hover:text-blue-300 text-decoration-none"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>

            {/* Column 2: Product Links */}
            <div>
              <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">
                {t('footerProduct')}
              </h4>
              <ul className="space-y-2 list-none p-0 m-0 text-xs sm:text-sm">
                <li>
                  <a href="https://documatch.eu" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition text-decoration-none">
                    {t('footerProductItem1')}
                  </a>
                </li>
                <li>
                  <button onClick={() => handleScrollTo('directorio')} className="text-slate-400 hover:text-white transition bg-transparent border-none cursor-pointer p-0 text-left text-xs sm:text-sm font-normal">
                    {t('footerProductItem2')}
                  </button>
                </li>
                <li>
                  <button onClick={() => handleScrollTo('precios')} className="text-slate-400 hover:text-white transition bg-transparent border-none cursor-pointer p-0 text-left text-xs sm:text-sm font-normal">
                    {t('footerProductItem3')}
                  </button>
                </li>
                <li>
                  <button onClick={() => handleScrollTo('contacto')} className="text-slate-400 hover:text-white transition bg-transparent border-none cursor-pointer p-0 text-left text-xs sm:text-sm font-normal">
                    {t('footerProductItem4')}
                  </button>
                </li>
                <li>
                  <a href="mailto:info@documatch.eu" className="text-slate-400 hover:text-white transition text-decoration-none">
                    {t('footerProductItem5')}
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Regulations Links */}
            <div>
              <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">
                {t('footerRegulations')}
              </h4>
              <ul className="space-y-2 list-none p-0 m-0 text-xs">
                <li>
                  <a href="https://taxation-customs.ec.europa.eu/vat-digital-age_en" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition text-decoration-none">
                    🇪🇺 VAT in the Digital Age (ViDA)
                  </a>
                </li>
                <li>
                  <a href="https://www.impots.gouv.fr/je-consulte-la-liste-des-plateformes-agreees" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition text-decoration-none">
                    🇫🇷 Facturation Électronique — DGFIP
                  </a>
                </li>
                <li>
                  <a href="https://www.boe.es/buscar/act.php?id=BOE-A-2022-14346" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition text-decoration-none">
                    🇪🇸 Ley Crea y Crece — BOE Oficial
                  </a>
                </li>
                <li>
                  <a href="https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108886/eInvoicing+in+Germany" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition text-decoration-none">
                    🇩🇪 E-Invoicing in Germany — Commission
                  </a>
                </li>
                <li>
                  <a href="https://business.gov.nl/regulations/e-invoicing-government-organisations/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition text-decoration-none">
                    🇳🇱 E-factureren — Nederland
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Legal policy triggers */}
            <div>
              <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">
                Legal
              </h4>
              <ul className="space-y-2 list-none p-0 m-0 text-xs">
                <li>
                  <button onClick={() => setActiveLegalModal('terminos')} className="text-slate-400 hover:text-white transition bg-transparent border-none cursor-pointer p-0 text-left font-normal text-xs">
                    {language === 'fr' ? 'Conditions d’utilisation' : language === 'en' ? 'Terms of use' : 'Términos de uso'}
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveLegalModal('privacidad')} className="text-slate-400 hover:text-white transition bg-transparent border-none cursor-pointer p-0 text-left font-normal text-xs">
                    {language === 'fr' ? 'Politique de confidentialité' : language === 'en' ? 'Privacy policy' : 'Política de privacidad'}
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveLegalModal('cookies')} className="text-slate-400 hover:text-white transition bg-transparent border-none cursor-pointer p-0 text-left font-normal text-xs">
                    Cookies
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveLegalModal('aviso')} className="text-slate-400 hover:text-white transition bg-transparent border-none cursor-pointer p-0 text-left font-normal text-xs">
                    {language === 'fr' ? 'Mentions légales' : language === 'en' ? 'Legal notice' : 'Aviso legal'}
                  </button>
                </li>
                <li className="text-slate-500 pt-2 font-mono">info@documatch.eu</li>
              </ul>
            </div>

          </div>
        </div>

        {/* Copyright strip */}
        <div className="border-t border-slate-800 py-6 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <p className="text-[11px] text-slate-600">
              &copy; 2025–2026 Documatch.eu — {language === 'fr' ? 'Tous droits réservés' : language === 'en' ? 'All rights reserved' : 'Todos los derechos reservados'}
            </p>
          </div>
        </div>
      </footer>

      {/* Cookie Consent Banner */}
      <CookieBanner
        language={language}
        onOpenCookies={() => setActiveLegalModal('cookies')}
      />

      {/* Legal modal popup viewports */}
      <LegalModal
        type={activeLegalModal}
        language={language}
        onClose={() => setActiveLegalModal(null)}
      />

      {/* Floating AI Chatbot Assistant */}
      <Chatbot language={language} />

    </div>
  );
}
