import React, { useState } from 'react';
import { Language, PartnerProfile } from '../types';
import { translations } from '../translations';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, X, Check, ChevronLeft, ChevronRight, Info } from 'lucide-react';

const toastMessages = {
  es: {
    title: '¡Registro completado!',
    body: 'Tu perfil de colaborador ha sido creado. Los precios ahora están desbloqueados.'
  },
  fr: {
    title: 'Inscription complétée !',
    body: 'Votre profil partenaire a été créé. Les tarifs sont désormais débloqués.'
  },
  en: {
    title: 'Registration complete!',
    body: 'Your partner profile has been created. Pricing is now unlocked.'
  }
};

interface RegisterFormProps {
  language: Language;
  onSuccess: (profile: PartnerProfile) => void;
  onScrollToPricing: () => void;
  onSignInClick: () => void;
  initialLoginMode?: boolean;
}

export default function RegisterForm({
  language,
  onSuccess,
  onScrollToPricing,
  onSignInClick,
  initialLoginMode = false
}: RegisterFormProps) {
  const t = (key: string) => translations[language]?.[key] || translations['es'][key] || key;

  // Form states
  const [empresa, setEmpresa] = useState('');
  const [web, setWeb] = useState('');
  const [contacto, setContacto] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [paises, setPaises] = useState('');
  const [ciudad, setCiudad] = useState('');
  const [equipo, setEquipo] = useState('');
  const [soluciones, setSoluciones] = useState('');
  const [erps, setErps] = useState('');
  const [sectores, setSectores] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [plan, setPlan] = useState('Nivel 1 - Gratuit');

  // Error highlighting state
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Login specific states
  const [isLoginMode, setIsLoginMode] = useState(initialLoginMode);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  React.useEffect(() => {
    if (initialLoginMode) {
      setIsLoginMode(true);
    }
  }, [initialLoginMode]);

  // Formspree ID from original source
  const FORMSPREE_ID = 'xnjkzbaa';

  // Multi-step state management
  const [currentStep, setCurrentStep] = useState(1);
  const [errorMessage, setErrorMessage] = useState('');

  const stepsConfig = [
    {
      id: 1,
      title: { es: 'Empresa', fr: 'Entreprise', en: 'Company' },
      desc: { es: 'Datos básicos', fr: 'Données de base', en: 'Basic details' }
    },
    {
      id: 2,
      title: { es: 'Cobertura', fr: 'Couverture', en: 'Coverage' },
      desc: { es: 'Zonas y equipo', fr: 'Zones et équipe', en: 'Area & team' }
    },
    {
      id: 3,
      title: { es: 'Especialidad', fr: 'Spécialité', en: 'Expertise' },
      desc: { es: 'Ecosistemas', fr: 'Écosystèmes', en: 'Solutions & ERP' }
    },
    {
      id: 4,
      title: { es: 'Suscripción', fr: 'Abonnement', en: 'Subscription' },
      desc: { es: 'Seleccionar plan', fr: 'Choisir le plan', en: 'Select plan' }
    }
  ];

  const validateStep = (step: number) => {
    const newErrors: Record<string, boolean> = {};
    let hasError = false;
    let errorMsg = '';

    if (step === 1) {
      if (!empresa.trim()) { newErrors.empresa = true; hasError = true; }
      if (!contacto.trim()) { newErrors.contacto = true; hasError = true; }
      if (!email.trim() || !email.includes('@')) { newErrors.email = true; hasError = true; }
      if (!password.trim() || password.length < 4) { newErrors.password = true; hasError = true; }
      
      if (hasError) {
        errorMsg = language === 'fr' 
          ? 'Veuillez remplir correctement les champs obligatoires (et un mot de passe de min. 4 caractères).' 
          : language === 'en' 
          ? 'Please fill in all required fields correctly (and a password of at least 4 characters).' 
          : 'Por favor, completa correctamente los campos obligatorios (y una contraseña de al menos 4 caracteres).';
      }
    } else if (step === 2) {
      if (!paises.trim()) { newErrors.paises = true; hasError = true; }
      if (!equipo.trim()) { newErrors.equipo = true; hasError = true; }
      
      if (hasError) {
        errorMsg = language === 'fr'
          ? 'Veuillez renseigner les pays de couverture et la taille de l\'équipe.'
          : language === 'en'
          ? 'Please specify coverage countries and team size.'
          : 'Por favor, introduce los países de cobertura y el tamaño del equipo.';
      }
    } else if (step === 3) {
      if (!soluciones.trim()) { newErrors.soluciones = true; hasError = true; }
      
      if (hasError) {
        errorMsg = language === 'fr'
          ? 'Veuillez préciser au moins une solution de gestion documentaire (GED).'
          : language === 'en'
          ? 'Please specify at least one document management solution (GED).'
          : 'Por favor, especifica al menos una solución de gestión documental (GED).';
      }
    }

    if (hasError) {
      setErrors(newErrors);
      setErrorMessage(errorMsg);
      return false;
    }
    
    setErrors({});
    setErrorMessage('');
    return true;
  };

  const handleStepClick = (stepId: number) => {
    if (stepId < currentStep) {
      setCurrentStep(stepId);
    } else if (stepId > currentStep) {
      let valid = true;
      for (let s = currentStep; s < stepId; s++) {
        if (!validateStep(s)) {
          valid = false;
          break;
        }
      }
      if (valid) {
        setCurrentStep(stepId);
      }
    }
  };

  const getRequiredFieldsLeft = () => {
    let count = 0;
    if (!empresa.trim()) count++;
    if (!contacto.trim()) count++;
    if (!email.trim() || !email.includes('@')) count++;
    if (!password.trim() || password.length < 4) count++;
    if (!paises.trim()) count++;
    if (!equipo.trim()) count++;
    if (!soluciones.trim()) count++;
    return count;
  };

  const handleLogin = () => {
    if (!loginEmail.trim()) {
      alert(language === 'fr' ? 'Veuillez saisir votre e-mail.' : language === 'en' ? 'Please enter your email.' : 'Por favor, introduce tu email.');
      return;
    }

    // Attempt to match saved localStorage profile
    try {
      const saved = localStorage.getItem('documatch_profile');
      if (saved) {
        const parsed = JSON.parse(saved) as PartnerProfile;
        if (parsed.email.toLowerCase().trim() === loginEmail.toLowerCase().trim()) {
          onSuccess(parsed);
          return;
        }
      }
    } catch (e) {
      console.warn(e);
    }

    // Check predefined profiles
    const emailLower = loginEmail.toLowerCase().trim();
    let selectedProfile: PartnerProfile | null = null;

    if (emailLower === 'info@synapture.com') {
      selectedProfile = {
        empresa: 'Synapture',
        contacto: 'Pierre Dupont',
        email: 'info@synapture.com',
        web: 'https://synapture.com',
        paises: 'France, Belgique',
        ciudad: 'Paris',
        equipo: '25 personnes',
        soluciones: 'Zeendoc, DocuWare, Esker',
        erps: 'SAP, Sage 100',
        sectores: 'Grandes comptes, Retail',
        descripcion: 'Intégrateur de solutions de dématérialisation et de GED entreprise.',
        plan: 'Nivel 1 - Gratuit',
        language: language,
        submitted_at: new Date().toISOString()
      };
    } else if (emailLower === 'contact@altexence.com') {
      selectedProfile = {
        empresa: 'Altexence',
        contacto: 'Marc Altex',
        email: 'contact@altexence.com',
        web: 'https://altexence.com',
        paises: 'France, Suisse',
        ciudad: 'Lyon',
        equipo: '12 personnes',
        soluciones: 'DocuWare, Zeendoc',
        erps: 'Sage, Microsoft Dynamics',
        sectores: 'Industrie, Construction',
        descripcion: 'Expert DocuWare et solutions collaboratives de gestion documentaire.',
        plan: 'Nivel 2 - Premium',
        language: language,
        submitted_at: new Date().toISOString()
      };
    } else if (emailLower === 'info@xelians.fr') {
      selectedProfile = {
        empresa: 'Xelians',
        contacto: 'Jean Xelians',
        email: 'info@xelians.fr',
        web: 'https://xelians.fr',
        paises: 'France',
        ciudad: 'Paris',
        equipo: '150 personnes',
        soluciones: 'Xelians GED, DocuWare',
        erps: 'Sage, SAP',
        sectores: 'Industrie, Services, Santé',
        descripcion: 'Leader de la numérisation et de l\'archivage physique et électronique.',
        plan: 'Nivel 3 - PLQ',
        language: language,
        submitted_at: new Date().toISOString()
      };
    }

    if (selectedProfile) {
      localStorage.setItem('documatch_profile', JSON.stringify(selectedProfile));
      onSuccess(selectedProfile);
      return;
    }

    // Default auto-generated profile so any login succeeds instantly!
    const fallbackProfile: PartnerProfile = {
      empresa: loginEmail.toLowerCase().includes('frq') ? '' : loginEmail.split('@')[0].toUpperCase() + ' S.A.',
      contacto: '',
      email: loginEmail,
      paises: language === 'fr' ? 'France' : language === 'en' ? 'United Kingdom' : 'España',
      ciudad: language === 'fr' ? 'Paris' : language === 'en' ? 'London' : 'Madrid',
      equipo: '10-50 personas',
      soluciones: 'DocuWare, Zeendoc',
      erps: 'Sage, Microsoft Dynamics',
      sectores: 'Servicios Profesionales',
      descripcion: 'Perfil de colaborador de confianza en Documatch.',
      plan: 'Nivel 1 - Gratuit',
      language: language,
      submitted_at: new Date().toISOString()
    };
    localStorage.setItem('documatch_profile', JSON.stringify(fallbackProfile));
    onSuccess(fallbackProfile);
  };

  const handleRegister = async () => {
    if (!validateStep(1)) {
      setCurrentStep(1);
      return;
    }
    if (!validateStep(2)) {
      setCurrentStep(2);
      return;
    }
    if (!validateStep(3)) {
      setCurrentStep(3);
      return;
    }

    // Build the payload
    const profileData: PartnerProfile = {
      empresa,
      web,
      contacto,
      email,
      paises,
      ciudad,
      equipo,
      soluciones,
      erps,
      sectores,
      descripcion,
      plan,
      language,
      submitted_at: new Date().toISOString()
    };

    // Save locally
    try {
      localStorage.setItem('documatch_profile', JSON.stringify(profileData));
    } catch (e) {
      console.warn('LocalStorage not writable', e);
    }

    // Mark as submitted locally to change view
    setIsSubmitted(true);
    setShowToast(true);
    onSuccess(profileData);

    // Auto-dismiss toast after 6 seconds
    setTimeout(() => {
      setShowToast(false);
    }, 6000);

    // Formspree asynchronous post
    try {
      await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...profileData,
          _subject: '🆕 Nuevo registro - Documatch Partner Network',
          _replyto: email
        })
      });
    } catch (err) {
      console.warn('Formspree dispatch failed asynchronously', err);
    }
  };

  const getPlaceholder = (fieldId: string) => {
    const placeholders: Record<Language, Record<string, string>> = {
      es: {
        empresa: 'Ej. Integradora XYZ S.L.',
        web: 'https://www.miempresa.es',
        contacto: 'Juan García',
        email: 'contacto@empresa.es',
        paises: 'Francia, España, Bélgica...',
        ciudad: 'Madrid, Barcelona...',
        equipo: '15 personas',
        soluciones: 'Zeendoc, DocuWare, Sage...',
        erps: 'Sage, SAP, Microsoft Dynamics...',
        sectores: 'Industria, Construcción, BTP...',
        descripcion: 'Breve descripción de la empresa y sus servicios...'
      },
      fr: {
        empresa: 'Ex. Intégrateur XYZ SAS',
        web: 'https://www.monentreprise.fr',
        contacto: 'Marie Dupont',
        email: 'contact@entreprise.fr',
        paises: 'France, Belgique, Suisse...',
        ciudad: 'Lyon, Paris, Bordeaux...',
        equipo: '15 personnes',
        soluciones: 'Zeendoc, DocuWare, Esker...',
        erps: 'Sage, SAP, Microsoft Dynamics...',
        sectores: 'Industrie, BTP, Services...',
        descripcion: 'Brève description de votre entreprise et de vos services...'
      },
      en: {
        empresa: 'Ex. Integrator XYZ Ltd.',
        web: 'https://www.mycompany.de',
        contacto: 'Hans Müller',
        email: 'contact@company.de',
        paises: 'Germany, Netherlands, Belgium...',
        ciudad: 'Berlin, Amsterdam, Düsseldorf...',
        equipo: '15 people',
        soluciones: 'DocuWare, ELO, d.velop...',
        erps: 'SAP, Microsoft Dynamics, Sage...',
        sectores: 'Manufacturing, Construction, Retail...',
        descripcion: 'Brief description of your company and services...'
      }
    };
    return placeholders[language]?.[fieldId] || placeholders['es']?.[fieldId] || '';
  };

  const currentToastMessage = toastMessages[language] || toastMessages['es'];

  return (
    <>
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="fixed bottom-6 right-6 z-50 bg-white rounded-2xl shadow-2xl border-l-4 border-l-emerald-500 border border-slate-100 p-4 max-w-sm flex items-start gap-3.5"
            id="registration-toast"
          >
            <div className="flex-shrink-0 bg-emerald-50 rounded-full p-2 text-emerald-600">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0 pr-2">
              <h4 className="text-sm font-bold text-slate-900 leading-tight">
                {currentToastMessage.title}
              </h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                {currentToastMessage.body}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowToast(false)}
              className="flex-shrink-0 text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-50 transition cursor-pointer border-none bg-transparent"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {isSubmitted ? (
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-blue-100 text-center relative overflow-hidden">
          {/* Animated checkmark circle background burst */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-b from-emerald-50/10 to-transparent pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          />

          {/* SVG animated checkmark replacing static emoji */}
          <div className="flex justify-center mb-4">
            <motion.svg
              width="84"
              height="84"
              viewBox="0 0 84 84"
              initial="hidden"
              animate="visible"
            >
              {/* Outer Ring pulse */}
              <motion.circle
                cx="42"
                cy="42"
                r="40"
                fill="none"
                stroke="#10B981"
                strokeWidth="2"
                strokeDasharray="5,5"
                initial={{ rotate: 0, opacity: 0.5 }}
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
              />
              {/* Main Ring */}
              <motion.circle
                cx="42"
                cy="42"
                r="34"
                fill="none"
                stroke="#10B981"
                strokeWidth="4"
                initial={{ pathLength: 0, opacity: 0, scale: 0.8 }}
                animate={{ 
                  pathLength: 1, 
                  opacity: 1, 
                  scale: 1,
                  transition: { duration: 0.6, ease: "easeOut" } 
                }}
              />
              {/* Colored fill-in */}
              <motion.circle
                cx="42"
                cy="42"
                r="32"
                fill="#ECFDF5"
                initial={{ opacity: 0 }}
                animate={{ 
                  opacity: 1,
                  transition: { delay: 0.3, duration: 0.4 } 
                }}
              />
              {/* Inner Checkmark */}
              <motion.path
                d="M28 42L37 51L56 32"
                fill="none"
                stroke="#10B981"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ 
                  pathLength: 1,
                  transition: { delay: 0.5, duration: 0.4, ease: "easeInOut" } 
                }}
              />
            </motion.svg>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mb-3 relative">
            {t('successTitle')}
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed mb-8 max-w-md mx-auto relative">
            {t('successBody')}
          </p>
          <div className="flex flex-col gap-3 max-w-xs mx-auto relative">
            <button
              onClick={onSignInClick}
              className="w-full text-center bg-slate-900 hover:bg-slate-800 text-white py-3 px-4 rounded-lg font-bold text-sm transition shadow-md cursor-pointer border-none"
            >
              {t('successBtnDashboard')}
            </button>
            <button
              onClick={onScrollToPricing}
              className="w-full text-center bg-blue-50 hover:bg-blue-100 text-blue-600 py-2.5 px-4 rounded-lg font-bold text-sm border-2 border-blue-200 transition cursor-pointer"
            >
              {t('successBtnPlans')}
            </button>
          </div>
        </div>
      ) : isLoginMode ? (
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-12 border border-blue-100">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              {language === 'fr' ? 'Connexion Partenaire' : language === 'en' ? 'Partner Login' : 'Acceso de Partner'}
            </h2>
            <p className="text-slate-500 text-sm">
              {language === 'fr' 
                ? 'Accédez à votre tableau de bord personnalisable et gérez vos plans.' 
                : language === 'en' 
                ? 'Access your customizable dashboard and manage your plans.' 
                : 'Accede a tu panel de control personalizable y gestiona tus planes.'}
            </p>
          </div>

          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                {t('formLabelEmail')} <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white text-sm"
                placeholder="ejemplo@empresa.com"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                {t('formLabelPassword')} <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white text-sm"
                placeholder="••••••••"
              />
            </div>

            <button
              type="button"
              onClick={handleLogin}
              className="w-full py-4 px-4 bg-slate-900 text-white rounded-lg font-bold text-lg hover:bg-slate-800 transition tracking-wide shadow-md cursor-pointer border-none"
            >
              {t('formFooterSignIn')}
            </button>

            {/* Quick Demo Accounts Selection */}
            <div className="mt-6 pt-6 border-t border-slate-100">
              <p className="text-xs font-bold text-slate-500 mb-3 uppercase tracking-wider text-center">
                {language === 'fr' ? "Comptes d'essai rapide (Démo) :" : language === 'en' ? 'Quick Test Accounts (Demo):' : 'Acceso de demostración rápido:'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setLoginEmail('info@synapture.com');
                    setLoginPassword('password123');
                  }}
                  className="px-3 py-2 text-left bg-slate-50 hover:bg-blue-50 hover:text-blue-700 transition border border-slate-200 rounded-lg text-xs font-medium flex flex-col cursor-pointer"
                >
                  <span className="font-bold text-slate-800 text-xs">Synapture (Gratuito)</span>
                  <span className="text-[10px] text-slate-400">info@synapture.com</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLoginEmail('contact@altexence.com');
                    setLoginPassword('password123');
                  }}
                  className="px-3 py-2 text-left bg-slate-50 hover:bg-blue-50 hover:text-blue-700 transition border border-slate-200 rounded-lg text-xs font-medium flex flex-col cursor-pointer"
                >
                  <span className="font-bold text-slate-800 text-xs">Altexence (Premium)</span>
                  <span className="text-[10px] text-slate-400">contact@altexence.com</span>
                </button>
              </div>
            </div>

            <p className="text-center text-xs text-slate-500 mt-6 pt-4 border-t border-slate-100">
              {language === 'fr' ? "Vous n'avez pas de compte ?" : language === 'en' ? "Don't have an account?" : '¿No tienes cuenta todavía?'}{' '}
              <button
                type="button"
                onClick={() => setIsLoginMode(false)}
                className="text-blue-600 hover:text-blue-500 font-bold focus:outline-none bg-transparent border-none cursor-pointer"
              >
                {language === 'fr' ? "S'inscrire gratuitement" : language === 'en' ? 'Register for free' : 'Regístrate gratis'}
              </button>
            </p>
          </form>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-12 border border-blue-100">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          {t('formTitle')}
        </h2>
        <p className="text-slate-500 text-sm">
          {t('formSubtitle')}
        </p>
      </div>

      {/* Registration Progress Indicator */}
      <div className="mb-8 bg-slate-50/50 border border-slate-100 p-4 rounded-2xl">
        <div className="relative flex items-center justify-between w-full px-2 sm:px-6">
          {/* Connecting Line Track */}
          <div className="absolute top-5 left-8 right-8 h-0.5 bg-slate-200 -translate-y-1/2 z-0" />
          
          {/* Active Progress Line */}
          <div 
            className="absolute top-5 left-8 h-0.5 bg-blue-600 -translate-y-1/2 transition-all duration-500 ease-out z-0" 
            style={{ 
              width: `calc(${((currentStep - 1) / (stepsConfig.length - 1)) * 100}% - 1rem)` 
            }}
          />

          {stepsConfig.map((step) => {
            const isCompleted = step.id < currentStep;
            const isActive = step.id === currentStep;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => handleStepClick(step.id)}
                className="relative flex flex-col items-center z-10 focus:outline-none group cursor-pointer"
              >
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 border-2 ${
                    isCompleted 
                      ? 'bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-500/10' 
                      : isActive 
                      ? 'bg-blue-600 border-blue-600 text-white ring-4 ring-blue-100' 
                      : 'bg-white border-slate-200 text-slate-400 group-hover:border-slate-300'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5 stroke-[2.5]" />
                  ) : (
                    <span>{step.id}</span>
                  )}
                </div>
                
                {/* Step Labels */}
                <span 
                  className={`text-xs font-bold mt-2 transition-colors duration-300 hidden sm:block ${
                    isActive || isCompleted ? 'text-slate-900 font-bold' : 'text-slate-400'
                  }`}
                >
                  {step.title[language] || step.title['es']}
                </span>
                <span className="text-[10px] text-slate-400 hidden md:block">
                  {step.desc[language] || step.desc['es']}
                </span>
              </button>
            );
          })}
        </div>

        {/* Small screen mobile step label */}
        <div className="text-center mt-3 sm:hidden">
          <p className="text-xs font-bold text-slate-800">
            {stepsConfig[currentStep - 1].title[language] || stepsConfig[currentStep - 1].title['es']}
          </p>
          <p className="text-[10px] text-slate-400">
            {stepsConfig[currentStep - 1].desc[language] || stepsConfig[currentStep - 1].desc['es']}
          </p>
        </div>

        {/* Dual progress details */}
        <div className="mt-5 pt-3 border-t border-slate-200/60 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-24 bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-blue-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${(currentStep / stepsConfig.length) * 100}%` }}
              />
            </div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              {currentStep * 25}% {language === 'fr' ? 'complété' : language === 'en' ? 'completed' : 'completado'}
            </span>
          </div>

          <div className="text-slate-500 text-[11px] font-medium">
            {getRequiredFieldsLeft() > 0 ? (
              <span className="bg-amber-50 text-amber-700 px-2.5 py-1 rounded-full font-semibold border border-amber-100 flex items-center gap-1">
                <Info className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                {language === 'fr' 
                  ? `Encore ${getRequiredFieldsLeft()} champ${getRequiredFieldsLeft() > 1 ? 's' : ''} obligatoire${getRequiredFieldsLeft() > 1 ? 's' : ''} à remplir` 
                  : language === 'en' 
                  ? `${getRequiredFieldsLeft()} required field${getRequiredFieldsLeft() > 1 ? 's' : ''} left` 
                  : `Faltan ${getRequiredFieldsLeft()} campo${getRequiredFieldsLeft() > 1 ? 's' : ''} obligatorio${getRequiredFieldsLeft() > 1 ? 's' : ''} por rellenar`}
              </span>
            ) : (
              <span className="bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full font-semibold border border-emerald-100 flex items-center gap-1 animate-pulse">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                {language === 'fr' ? 'Tous les champs obligatoires sont remplis !' : language === 'en' ? 'All required fields completed!' : '¡Todos los campos obligatorios completados!'}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Inline validation errors banner */}
      {errorMessage && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3.5 mb-6 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs flex items-center gap-2.5 shadow-sm"
        >
          <Info className="w-4 h-4 flex-shrink-0 text-red-500" />
          <span className="font-semibold">{errorMessage}</span>
        </motion.div>
      )}

      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <AnimatePresence mode="wait">
          {currentStep === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              {/* Row 1: Company + Web */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    {t('formLabelCompany')} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={empresa}
                    onChange={(e) => {
                      setEmpresa(e.target.value);
                      setErrors({ ...errors, empresa: false });
                    }}
                    className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white text-sm transition ${
                      errors.empresa ? 'border-red-500 bg-red-50/20' : 'border-slate-200'
                    }`}
                    placeholder={getPlaceholder('empresa')}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    {t('formLabelWeb')}
                  </label>
                  <input
                    type="url"
                    value={web}
                    onChange={(e) => setWeb(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white text-sm"
                    placeholder={getPlaceholder('web')}
                  />
                </div>
              </div>

              {/* Row 2: Contact + Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    {t('formLabelContact')} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={contacto}
                    onChange={(e) => {
                      setContacto(e.target.value);
                      setErrors({ ...errors, contacto: false });
                    }}
                    className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white text-sm transition ${
                      errors.contacto ? 'border-red-500 bg-red-50/20' : 'border-slate-200'
                    }`}
                    placeholder={getPlaceholder('contacto')}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    {t('formLabelEmail')} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrors({ ...errors, email: false });
                    }}
                    className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white text-sm transition ${
                      errors.email ? 'border-red-500 bg-red-50/20' : 'border-slate-200'
                    }`}
                    placeholder={getPlaceholder('email')}
                  />
                </div>
              </div>

              {/* Row 3: Password */}
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                  {t('formLabelPassword')} <span className="text-red-500">*</span>{' '}
                  <span className="font-normal text-slate-400">{t('formLabelPasswordSub')}</span>
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrors({ ...errors, password: false });
                  }}
                  className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white text-sm transition ${
                    errors.password ? 'border-red-500 bg-red-50/20' : 'border-slate-200'
                  }`}
                  placeholder="••••••••"
                />
              </div>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              {/* Row 4: Countries + City */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    {t('formLabelCountries')} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={paises}
                    onChange={(e) => {
                      setPaises(e.target.value);
                      setErrors({ ...errors, paises: false });
                    }}
                    className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white text-sm transition ${
                      errors.paises ? 'border-red-500 bg-red-50/20' : 'border-slate-200'
                    }`}
                    placeholder={getPlaceholder('paises')}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    {t('formLabelCity')}
                  </label>
                  <input
                    type="text"
                    value={ciudad}
                    onChange={(e) => setCiudad(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white text-sm"
                    placeholder={getPlaceholder('ciudad')}
                  />
                </div>
              </div>

              {/* Row 5: Team size */}
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                  {t('formLabelTeamSize')} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={equipo}
                  onChange={(e) => {
                    setEquipo(e.target.value);
                    setErrors({ ...errors, equipo: false });
                  }}
                  className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white text-sm transition ${
                    errors.equipo ? 'border-red-500 bg-red-50/20' : 'border-slate-200'
                  }`}
                  placeholder={getPlaceholder('equipo')}
                />
              </div>
            </motion.div>
          )}

          {currentStep === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              {/* Row 5: Solutions */}
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                  {t('formLabelSolutions')} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={soluciones}
                  onChange={(e) => {
                    setSoluciones(e.target.value);
                    setErrors({ ...errors, soluciones: false });
                  }}
                  className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white text-sm transition ${
                    errors.soluciones ? 'border-red-500 bg-red-50/20' : 'border-slate-200'
                  }`}
                  placeholder={placeholdersForLanguage(language)}
                />
              </div>

              {/* Row 6: ERPs + Sectores */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    {t('formLabelERPs')}
                  </label>
                  <input
                    type="text"
                    value={erps}
                    onChange={(e) => setErps(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white text-sm"
                    placeholder={getPlaceholder('erps')}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    {t('formLabelVerticals')}
                  </label>
                  <input
                    type="text"
                    value={sectores}
                    onChange={(e) => setSectores(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white text-sm"
                    placeholder={getPlaceholder('sectores')}
                  />
                </div>
              </div>

              {/* Row 7: Description */}
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                  {t('formLabelDescription')}
                </label>
                <textarea
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white text-sm resize-y"
                  placeholder={getPlaceholder('descripcion')}
                />
              </div>
            </motion.div>
          )}

          {currentStep === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              {/* Row 8: Plan Select */}
              <div>
                <label className="block text-xs font-bold text-blue-600 uppercase tracking-wider mb-1.5">
                  {t('formLabelPlan')} <span className="text-red-500">*</span>
                </label>
                <select
                  value={plan}
                  onChange={(e) => setPlan(e.target.value)}
                  className="w-full px-4 py-2.5 border-2 border-blue-500 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white font-medium text-slate-700 text-sm focus:outline-none"
                >
                  <option value="Nivel 1 - Gratuit">
                    {language === 'fr' ? 'Niveau 1 · Gratuit' : language === 'en' ? 'Level 1 · Free' : 'Nivel 1 · Gratuito'}
                  </option>
                  <option value="Nivel 2 - Premium">
                    {language === 'fr' ? 'Niveau 2 · Premium' : language === 'en' ? 'Level 2 · Premium' : 'Nivel 2 · Premium'}
                  </option>
                  <option value="Nivel 3 - PLQ">
                    {language === 'fr' ? 'Niveau 3 · PLQ' : language === 'en' ? 'Level 3 · PLQ' : 'Nivel 3 · PLQ'}
                  </option>
                </select>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100 mt-8">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={() => setCurrentStep(prev => prev - 1)}
              className="flex items-center gap-2 px-5 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-lg font-bold text-sm border border-slate-200 transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              {language === 'fr' ? 'Précédent' : language === 'en' ? 'Previous' : 'Anterior'}
            </button>
          ) : (
            <div /> // spacer
          )}

          {currentStep < 4 ? (
            <button
              type="button"
              onClick={() => {
                if (validateStep(currentStep)) {
                  setCurrentStep(prev => prev + 1);
                }
              }}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold text-sm shadow-md shadow-blue-500/10 transition cursor-pointer border-none"
            >
              {language === 'fr' ? 'Suivant' : language === 'en' ? 'Next' : 'Siguiente'}
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleRegister}
              className="flex items-center gap-2 px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold text-base shadow-lg shadow-emerald-500/20 transition cursor-pointer border-none"
            >
              {t('formBtnSubmit')}
            </button>
          )}
        </div>

        <p className="text-center text-xs text-slate-400">
          {t('formFooterSecurity')}
        </p>

        {/* Access login fallback if profile exists */}
        <p className="text-center text-xs text-slate-500 pt-2 border-t border-slate-50">
          {t('formFooterHasAccount')}{' '}
          <button
            type="button"
            onClick={() => {
              setIsLoginMode(true);
            }}
            className="text-blue-600 hover:text-blue-500 font-bold focus:outline-none bg-transparent border-none cursor-pointer"
          >
            {t('formFooterSignIn')}
          </button>
        </p>
      </form>
    </div>
      )}
    </>
  );
}

function placeholdersForLanguage(lang: Language) {
  const options = {
    es: 'Zeendoc, DocuWare...',
    fr: 'Zeendoc, DocuWare...',
    en: 'DocuWare, ELO, d.velop...'
  };
  return options[lang];
}
