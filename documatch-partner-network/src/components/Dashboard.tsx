import React, { useState } from 'react';
import { Language, PartnerProfile } from '../types';
import { translations } from '../translations';
import { Check } from 'lucide-react';

// Multi-lingual translations for Profile Strength suggestions and feedback
const strengthTranslations = {
  es: {
    strengthTitle: 'Fuerza de tu Perfil',
    strengthDesc: 'Completa tu información para optimizar la indexación de búsqueda y mejorar tu visibilidad ante posibles clientes en Documatch.',
    suggestionsTitle: 'Sugerencias para aumentar tu visibilidad',
    highSearchVisibility: 'Visibilidad de Búsqueda Máxima',
    mediumSearchVisibility: 'Visibilidad de Búsqueda Media',
    lowSearchVisibility: 'Visibilidad de Búsqueda Limitada',
    allComplete: '¡Tu perfil está al 100%! Tienes la máxima prioridad de búsqueda activa.',
    visibilityBoost: 'Aumento de visibilidad',
    fixBtn: 'Completar campo',
    fields: {
      empresa: {
        title: 'Añadir nombre de empresa',
        desc: 'Identifica tu negocio claramente ante las consultas.',
        impact: '+10% Visibilidad'
      },
      contacto: {
        title: 'Añadir persona de contacto',
        desc: 'Permite que los clientes inicien conversaciones de forma personalizada.',
        impact: '+10% Visibilidad'
      },
      email: {
        title: 'Añadir correo electrónico profesional',
        desc: 'Esencial para recibir alertas de leads en tiempo real.',
        impact: '+10% Visibilidad'
      },
      paises: {
        title: 'Añadir países cubiertos',
        desc: 'Asegura que tu empresa aparezca en filtros geográficos nacionales.',
        impact: '+10% Visibilidad'
      },
      soluciones: {
        title: 'Añadir soluciones de software',
        desc: 'Los clientes buscan integradores basados en marcas de software específicas.',
        impact: '+10% Visibilidad'
      },
      equipo: {
        title: 'Añadir tamaño del equipo',
        desc: 'Demuestra tu capacidad operativa a clientes de nivel empresarial.',
        impact: '+10% Visibilidad'
      },
      web: {
        title: 'Añadir sitio web',
        desc: 'Permite a los clientes verificar tu sitio oficial e historial de éxitos.',
        impact: '+10% Visibilidad'
      },
      ciudad: {
        title: 'Especificar ciudad principal',
        desc: 'Aparece en búsquedas regionales refinadas y consultas de proximidad física.',
        impact: '+10% Visibilidad'
      },
      erps: {
        title: 'Listar ERPs / CRMs integrados',
        desc: 'Atrae proyectos que requieren conectividad con ERPs heredados o específicos.',
        impact: '+10% Visibilidad'
      },
      sectores: {
        title: 'Definir sectores industriales verticales',
        desc: 'Destaca en búsquedas sectoriales como construcción, manufactura o salud.',
        impact: '+5% Visibilidad'
      },
      descripcion: {
        title: 'Añadir descripción de empresa',
        desc: 'Mejora la indexación de palabras clave mediante la IA para un mejor match.',
        impact: '+5% Visibilidad'
      }
    }
  },
  fr: {
    strengthTitle: 'Force de votre Profil',
    strengthDesc: "Complétez vos informations pour optimiser l'indexation de recherche et améliorer votre visibilité auprès des clients potentiels sur Documatch.",
    suggestionsTitle: 'Suggestions pour augmenter votre visibilité',
    highSearchVisibility: 'Visibilité de Recherche Maximale',
    mediumSearchVisibility: 'Visibilité de Recherche Moyenne',
    lowSearchVisibility: 'Visibilité de Recherche Limitée',
    allComplete: 'Votre profil est à 100% ! Vous bénéficiez de la priorité de recherche maximale active.',
    visibilityBoost: 'Boost de visibilité',
    fixBtn: 'Compléter',
    fields: {
      empresa: {
        title: "Ajouter le nom de l'entreprise",
        desc: 'Identifiez clairement votre entreprise lors des recherches.',
        impact: '+10% Visibilité'
      },
      contacto: {
        title: 'Ajouter une personne de contact',
        desc: 'Permettez aux prospects de vous contacter personnellement.',
        impact: '+10% Visibilité'
      },
      email: {
        title: 'Ajouter un e-mail professionnel',
        desc: 'Essentiel pour recevoir des notifications de leads en temps réel.',
        impact: '+10% Visibilité'
      },
      paises: {
        title: 'Ajouter les pays couverts',
        desc: 'Assurez votre présence dans les filtres géographiques nationaux.',
        impact: '+10% Visibilité'
      },
      soluciones: {
        title: 'Ajouter les solutions supportées',
        desc: 'Les clients recherchent des intégrateurs par marque de logiciel spécifique.',
        impact: '+10% Visibilité'
      },
      equipo: {
        title: "Ajouter la taille de l'équipe",
        desc: "Prouvez votre capacité opérationnelle auprès de clients d'envergure.",
        impact: '+10% Visibilité'
      },
      web: {
        title: 'Ajouter un site internet',
        desc: 'Permettez aux prospects de vérifier votre site officiel et vos réalisations.',
        impact: '+10% Visibilité'
      },
      ciudad: {
        title: 'Spécifier la ville principale',
        desc: 'Apparaissez dans les recherches locales de proximité physique.',
        impact: '+10% Visibilité'
      },
      erps: {
        title: 'Lister les ERP / CRM intégrés',
        desc: 'Attirez des projets nécessitant une connectivité avec des ERP spécifiques.',
        impact: '+10% Visibilité'
      },
      sectores: {
        title: "Définir les secteurs d'activité",
        desc: "Démarquez-vous dans les recherches sectorielles comme l'industrie ou le BTP.",
        impact: '+5% Visibilité'
      },
      descripcion: {
        title: 'Ajouter une description',
        desc: "Améliorez l'indexation des mots-clés par l'IA pour un meilleur matching.",
        impact: '+5% Visibilité'
      }
    }
  },
  en: {
    strengthTitle: 'Profile Strength',
    strengthDesc: 'Complete your details to optimize search indexing and enhance your visibility to potential clients on Documatch.',
    suggestionsTitle: 'Suggestions to boost your visibility',
    highSearchVisibility: 'Maximum Search Visibility',
    mediumSearchVisibility: 'Average Search Visibility',
    lowSearchVisibility: 'Limited Search Visibility',
    allComplete: 'Your profile is 100% complete! You have active top-tier search priority.',
    visibilityBoost: 'Visibility Boost',
    fixBtn: 'Complete field',
    fields: {
      empresa: {
        title: 'Add company name',
        desc: 'Identify your business clearly in buyer queries.',
        impact: '+10% Visibility'
      },
      contacto: {
        title: 'Add contact person',
        desc: 'Allow buyers to initiate conversations personalized to you.',
        impact: '+10% Visibility'
      },
      email: {
        title: 'Add professional email',
        desc: 'Critical for receiving real-time business lead alerts.',
        impact: '+10% Visibility'
      },
      paises: {
        title: 'Add countries covered',
        desc: 'Ensure your business appears in national geographical search filters.',
        impact: '+10% Visibility'
      },
      soluciones: {
        title: 'Add software solutions',
        desc: 'Buyers actively search for integrators of specific software brands.',
        impact: '+10% Visibility'
      },
      equipo: {
        title: 'Add team size',
        desc: 'Demonstrate your delivery capability to enterprise-level buyers.',
        impact: '+10% Visibility'
      },
      web: {
        title: 'Add website',
        desc: 'Allow buyers to verify your official URL and success records.',
        impact: '+10% Visibility'
      },
      ciudad: {
        title: 'Specify main city',
        desc: 'Appear in refined regional searches and physical proximity lookups.',
        impact: '+10% Visibility'
      },
      erps: {
        title: 'List integrated ERPs / CRMs',
        desc: 'Attract projects requiring connection with legacy or specific ERPs.',
        impact: '+10% Visibility'
      },
      sectores: {
        title: 'Define vertical industries',
        desc: 'Stand out in sector searches like construction, manufacturing, or healthcare.',
        impact: '+5% Visibility'
      },
      descripcion: {
        title: 'Add company description',
        desc: 'Improve AI keyword indexation for highly relevant matches.',
        impact: '+5% Visibility'
      }
    }
  }
};

interface DashboardProps {
  profile: PartnerProfile;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onUpdateProfile: (updated: PartnerProfile) => void;
  onLogout: () => void;
  onStartCheckout?: () => void;
}

export default function Dashboard({
  profile,
  language,
  onLanguageChange,
  onUpdateProfile,
  onLogout,
  onStartCheckout
}: DashboardProps) {
  const t = (key: string) => translations[language]?.[key] || translations['es'][key] || key;

  // Handle logo upload
  const handleLogoFile = (file: File) => {
    if (file.type !== 'image/png') {
      alert(language === 'fr' ? 'Seuls les fichiers PNG sont acceptés.' : language === 'en' ? 'Only PNG/images are accepted.' : 'Solo se aceptan imágenes en formato PNG.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        const base64 = event.target.result as string;
        const updated = {
          ...profile,
          logo: base64
        };
        onUpdateProfile(updated);
      }
    };
    reader.readAsDataURL(file);
  };

  // Inline editor states representing all 11 potential profile fields
  const [isEditing, setIsEditing] = useState(false);
  const [editEmail, setEditEmail] = useState(profile.email || '');
  const [editEmpresa, setEditEmpresa] = useState(profile.empresa || '');
  const [editContacto, setEditContacto] = useState(profile.contacto || '');
  const [editPaises, setEditPaises] = useState(profile.paises || '');
  const [editSoluciones, setEditSoluciones] = useState(profile.soluciones || '');
  
  const [editWeb, setEditWeb] = useState(profile.web || '');
  const [editCiudad, setEditCiudad] = useState(profile.ciudad || '');
  const [editEquipo, setEditEquipo] = useState(profile.equipo || '');
  const [editErps, setEditErps] = useState(profile.erps || '');
  const [editSectores, setEditSectores] = useState(profile.sectores || '');
  const [editDescripcion, setEditDescripcion] = useState(profile.descripcion || '');
  const [isSaved, setIsSaved] = useState(false);

  // Dashboard customizable states
  const [accentColor, setAccentColor] = useState<'blue' | 'emerald' | 'indigo' | 'violet' | 'amber'>(() => {
    try {
      const saved = localStorage.getItem('documatch_dash_color');
      return (saved as any) || 'blue';
    } catch {
      return 'blue';
    }
  });

  const [bannerStyle, setBannerStyle] = useState<'gradient' | 'mesh' | 'minimal' | 'glass'>(() => {
    try {
      const saved = localStorage.getItem('documatch_dash_banner');
      return (saved as any) || 'gradient';
    } catch {
      return 'gradient';
    }
  });

  const [tagline, setTagline] = useState(() => {
    try {
      const saved = localStorage.getItem('documatch_dash_tagline');
      return saved || (language === 'es' ? 'Socio certificado de Documatch' : language === 'fr' ? 'Partenaire certifié Documatch' : 'Documatch certified partner');
    } catch {
      return '';
    }
  });

  const [visibleWidgets, setVisibleWidgets] = useState(() => {
    try {
      const saved = localStorage.getItem('documatch_dash_widgets');
      return saved ? JSON.parse(saved) : { strength: true, verification: true, simulator: true, pipeline: true };
    } catch {
      return { strength: true, verification: true, simulator: true, pipeline: true };
    }
  });

  const [isVerified, setIsVerified] = useState(() => {
    try {
      const saved = localStorage.getItem('documatch_profile_verified');
      return saved === 'true';
    } catch {
      return false;
    }
  });

  const handleToggleVerified = (val: boolean) => {
    setIsVerified(val);
    try {
      localStorage.setItem('documatch_profile_verified', String(val));
    } catch (e) {
      console.warn(e);
    }
  };

  const [isCustomizing, setIsCustomizing] = useState(false);

  const handleSaveCustomization = (color: 'blue' | 'emerald' | 'indigo' | 'violet' | 'amber', banner: 'gradient' | 'mesh' | 'minimal' | 'glass', tag: string, widgets: any) => {
    setAccentColor(color);
    setBannerStyle(banner);
    setTagline(tag);
    setVisibleWidgets(widgets);
    try {
      localStorage.setItem('documatch_dash_color', color);
      localStorage.setItem('documatch_dash_banner', banner);
      localStorage.setItem('documatch_dash_tagline', tag);
      localStorage.setItem('documatch_dash_widgets', JSON.stringify(widgets));
    } catch (e) {
      console.warn(e);
    }
  };
  
  // Dropdowns toggles
  const [isLangMobileOpen, setIsLangMobileOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const toggleUserMenu = () => setIsUserMenuOpen(!isUserMenuOpen);
  const toggleLangMobile = () => setIsLangMobileOpen(!isLangMobileOpen);

  const handleEditToggle = () => {
    if (!isEditing) {
      setEditEmail(profile.email || '');
      setEditEmpresa(profile.empresa || '');
      setEditContacto(profile.contacto || '');
      setEditPaises(profile.paises || '');
      setEditSoluciones(profile.soluciones || '');
      setEditWeb(profile.web || '');
      setEditCiudad(profile.ciudad || '');
      setEditEquipo(profile.equipo || '');
      setEditErps(profile.erps || '');
      setEditSectores(profile.sectores || '');
      setEditDescripcion(profile.descripcion || '');
      setIsSaved(false);
    }
    setIsEditing(!isEditing);
  };

  const handleSaveProfile = async () => {
    const updated: PartnerProfile = {
      ...profile,
      email: editEmail.trim(),
      empresa: editEmpresa.trim(),
      contacto: editContacto.trim(),
      paises: editPaises.trim(),
      soluciones: editSoluciones.trim(),
      web: editWeb.trim(),
      ciudad: editCiudad.trim(),
      equipo: editEquipo.trim(),
      erps: editErps.trim(),
      sectores: editSectores.trim(),
      descripcion: editDescripcion.trim(),
      submitted_at: new Date().toISOString()
    };

    onUpdateProfile(updated);
    setIsSaved(true);

    // Send update asynchronously to Formspree
    try {
      await fetch('https://formspree.io/f/xnjkzbaa', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...updated,
          _subject: '✏️ Modificación perfil - Documatch Partner Network',
          _replyto: updated.email
        })
      });
    } catch (err) {
      console.warn('Formspree dispatch failed asynchronously', err);
    }

    setTimeout(() => {
      setIsEditing(false);
      setIsSaved(false);
    }, 1200);
  };

  // Handler to guide partners directly to fix a missing field
  const handleFixField = (fieldName: string) => {
    setIsEditing(true);
    setTimeout(() => {
      const element = document.getElementById(`edit-${fieldName}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        element.focus();
        // Visual cue to guide user
        element.classList.add('ring-4', 'ring-blue-500/30', 'border-blue-500');
        setTimeout(() => {
          element.classList.remove('ring-4', 'ring-blue-500/30');
        }, 1500);
      }
    }, 150);
  };

  // Profile strength calculations
  const getProfileStrength = (p: PartnerProfile) => {
    const fields = [
      { name: 'empresa', weight: 10 },
      { name: 'contacto', weight: 10 },
      { name: 'email', weight: 10 },
      { name: 'paises', weight: 10 },
      { name: 'soluciones', weight: 10 },
      { name: 'equipo', weight: 10 },
      { name: 'web', weight: 10 },
      { name: 'ciudad', weight: 10 },
      { name: 'erps', weight: 10 },
      { name: 'sectores', weight: 5 },
      { name: 'descripcion', weight: 5 }
    ];

    let currentScore = 0;
    const missingFields: string[] = [];

    fields.forEach((f) => {
      const val = p[f.name as keyof PartnerProfile];
      if (val && String(val).trim().length > 0) {
        currentScore += f.weight;
      } else {
        missingFields.push(f.name);
      }
    });

    return { score: currentScore, missing: missingFields };
  };

  const { score, missing } = getProfileStrength(profile);
  const langStr = strengthTranslations[language] || strengthTranslations['es'];

  let visibilityTier = langStr.lowSearchVisibility;
  let visibilityColor = 'text-amber-700 bg-amber-50 border-amber-200';
  let barColor = 'bg-amber-500';
  if (score >= 80) {
    visibilityTier = langStr.highSearchVisibility;
    visibilityColor = 'text-emerald-700 bg-emerald-50 border-emerald-200';
    barColor = 'bg-emerald-500';
  } else if (score >= 50) {
    visibilityTier = langStr.mediumSearchVisibility;
    visibilityColor = 'text-blue-700 bg-blue-50 border-blue-200';
    barColor = 'bg-blue-600';
  }

  const planVal = (profile.plan || '').toLowerCase();
  const isPremiumSelected = planVal.includes('2') || planVal.includes('premium');
  const isPLQSelected = planVal.includes('3') || planVal.includes('plq');
  const isFreeSelected = !isPremiumSelected && !isPLQSelected;

  const colors = {
    blue: {
      primary: 'bg-blue-600',
      hover: 'hover:bg-blue-700',
      text: 'text-blue-600',
      border: 'border-blue-500',
      borderLight: 'border-blue-100',
      bgLight: 'bg-blue-50',
      bgLightBorder: 'bg-blue-50/10 border-blue-200',
      ring: 'focus:ring-blue-500',
      gradient: 'from-blue-600 to-indigo-700',
    },
    emerald: {
      primary: 'bg-emerald-600',
      hover: 'hover:bg-emerald-700',
      text: 'text-emerald-600',
      border: 'border-emerald-500',
      borderLight: 'border-emerald-100',
      bgLight: 'bg-emerald-50',
      bgLightBorder: 'bg-emerald-50/10 border-emerald-200',
      ring: 'focus:ring-emerald-500',
      gradient: 'from-emerald-600 to-teal-700',
    },
    indigo: {
      primary: 'bg-indigo-600',
      hover: 'hover:bg-indigo-700',
      text: 'text-indigo-600',
      border: 'border-indigo-500',
      borderLight: 'border-indigo-100',
      bgLight: 'bg-indigo-50',
      bgLightBorder: 'bg-indigo-50/10 border-indigo-200',
      ring: 'focus:ring-indigo-500',
      gradient: 'from-indigo-600 to-purple-700',
    },
    violet: {
      primary: 'bg-violet-600',
      hover: 'hover:bg-violet-700',
      text: 'text-violet-600',
      border: 'border-violet-500',
      borderLight: 'border-violet-100',
      bgLight: 'bg-violet-50',
      bgLightBorder: 'bg-violet-50/10 border-violet-200',
      ring: 'focus:ring-violet-500',
      gradient: 'from-violet-600 to-fuchsia-700',
    },
    amber: {
      primary: 'bg-amber-600',
      hover: 'hover:bg-amber-700',
      text: 'text-amber-600',
      border: 'border-amber-500',
      borderLight: 'border-amber-100',
      bgLight: 'bg-amber-50',
      bgLightBorder: 'bg-amber-50/10 border-amber-200',
      ring: 'focus:ring-amber-500',
      gradient: 'from-amber-500 to-orange-600',
    }
  };
  const activeColor = colors[accentColor] || colors.blue;

  const renderBanner = () => {
    switch (bannerStyle) {
      case 'mesh':
        return (
          <div className="h-32 w-full relative overflow-hidden bg-slate-950 rounded-t-xl">
            <div className={`absolute top-[-50%] left-[-20%] w-[80%] h-[150%] rounded-full bg-gradient-to-r ${activeColor.gradient} opacity-40 blur-[80px]`} />
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[100%] rounded-full bg-slate-800 opacity-30 blur-[60px]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:16px_16px]" />
          </div>
        );
      case 'minimal':
        return (
          <div className="h-32 w-full bg-slate-900 rounded-t-xl relative overflow-hidden flex items-center justify-center border-b border-slate-800">
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,#fff_25%,transparent_25%),linear-gradient(-45deg,#fff_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#fff_75%),linear-gradient(-45deg,transparent_75%,#fff_75%)] bg-[size:20px_20px]" />
            <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${activeColor.gradient}`} />
          </div>
        );
      case 'glass':
        return (
          <div className="h-32 w-full bg-slate-200 rounded-t-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80")' }} />
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" />
            <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${activeColor.gradient}`} />
          </div>
        );
      case 'gradient':
      default:
        return (
          <div className={`h-32 w-full bg-gradient-to-r ${activeColor.gradient} rounded-t-xl relative`}>
            <div className="absolute inset-0 bg-black/10 mix-blend-overlay" />
            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/30 to-transparent" />
          </div>
        );
    }
  };

  const flagSVGs = {
    es: <svg className="w-4 h-3.5" viewBox="0 0 18 13"><rect width="18" height="13" fill="#c60b1e"/><rect y="3.25" width="18" height="6.5" fill="#ffc400"/></svg>,
    fr: <svg className="w-4 h-3.5" viewBox="0 0 18 13"><rect width="6" height="13" fill="#002395"/><rect x="6" width="6" height="13" fill="#fff"/><rect x="12" width="6" height="13" fill="#ed2939"/></svg>,
    en: <svg className="w-4 h-3.5" viewBox="0 0 18 13"><rect width="18" height="13" fill="#012169"/><path d="M0 0l18 13M18 0L0 13" stroke="#fff" strokeWidth="2.6"/><path d="M0 0l18 13M18 0L0 13" stroke="#c8102e" strokeWidth="1.7"/><path d="M9 0v13M0 6.5h18" stroke="#fff" strokeWidth="4.3"/><path d="M9 0v13M0 6.5h18" stroke="#c8102e" strokeWidth="2.6"/></svg>
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans" id="dashboard-container">
      
      {/* Top Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 px-3 sm:px-6 py-3.5 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-1.5 sm:gap-2.5 cursor-pointer" onClick={onLogout}>
          <img
            src="https://customer-assets.emergentagent.com/job_7fe777d6-9bad-4a97-9808-a97a60a006ea/artifacts/x40hmr43_nuevo%20logo%20documatch.jpg"
            alt="Documatch"
            className="h-8 sm:h-9 md:h-10 w-auto object-contain flex-shrink-0 block"
            style={{ background: 'transparent' }}
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col justify-center">
            <span className="font-extrabold text-sm sm:text-lg text-slate-900 select-none leading-none">
              DOCUMATCH
            </span>
            <span className="text-[9px] sm:text-[10px] font-semibold text-blue-600 tracking-wider uppercase mt-0.5 whitespace-nowrap">
              PARTNER NETWORK
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Desktop Language Switcher */}
          <div className="hidden md:flex gap-1 bg-slate-100 rounded-lg p-1">
            {(['es', 'fr', 'en'] as const).map((l) => (
              <button
                key={l}
                onClick={() => onLanguageChange(l)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer border-none ${
                  language === l
                    ? 'bg-white text-slate-800 shadow-sm'
                    : 'text-slate-500 bg-transparent hover:text-slate-800'
                }`}
              >
                {flagSVGs[l]}
                {l.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Mobile Language Switcher Dropdown */}
          <div className="relative md:hidden">
            <button
              onClick={toggleLangMobile}
              className="flex items-center gap-1 px-2 py-1.5 bg-slate-100 text-slate-800 border-none rounded-lg font-bold text-[11px] cursor-pointer focus:outline-none"
            >
              {flagSVGs[language]}
              <span>{language.toUpperCase()}</span>
              <svg className="w-2.5 h-2.5 text-slate-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>
            {isLangMobileOpen && (
              <div className="absolute right-0 top-full mt-1.5 bg-white border border-slate-200 rounded-lg shadow-lg overflow-hidden min-w-[90px] z-50">
                {(['es', 'fr', 'en'] as const).map((l) => (
                  <button
                    key={l}
                    onClick={() => {
                      onLanguageChange(l);
                      setIsLangMobileOpen(false);
                    }}
                    className="flex items-center gap-2 w-full px-3 py-2 text-left border-none bg-transparent hover:bg-slate-50 text-xs font-bold text-slate-800 cursor-pointer"
                  >
                    {flagSVGs[l]} {l.toUpperCase()}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* User Profile Dropdown Menu */}
          <div className="relative">
            <button
              onClick={toggleUserMenu}
              className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 bg-slate-900 text-white border-none rounded-lg font-bold text-xs sm:text-sm cursor-pointer hover:bg-slate-800 transition max-w-[140px] xs:max-w-[180px] sm:max-w-xs"
            >
              <span className="max-w-[70px] xs:max-w-[110px] sm:max-w-[150px] md:max-w-xs truncate block">
                {profile.empresa || profile.contacto || t('navProfile')}
              </span>
              <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            {isUserMenuOpen && (
              <div className="absolute right-0 top-full mt-2 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden min-w-[180px] z-50">
                <button
                  onClick={() => {
                    setIsUserMenuOpen(false);
                    setIsEditing(false);
                  }}
                  className="w-full text-left px-4 py-2.5 border-none bg-transparent hover:bg-slate-50 text-xs font-bold text-slate-800 cursor-pointer border-b border-slate-100"
                >
                  {t('dashProfileTitle')}
                </button>
                <button
                  onClick={() => {
                    setIsUserMenuOpen(false);
                    onLogout();
                  }}
                  className="w-full text-left px-4 py-2.5 border-none bg-transparent hover:bg-slate-50 text-xs font-bold text-slate-800 cursor-pointer border-b border-slate-100"
                >
                  {t('navBackToHome')}
                </button>
                <button
                  onClick={() => {
                    setIsUserMenuOpen(false);
                    // Clear profile from local storage and refresh
                    try {
                      localStorage.removeItem('documatch_profile');
                    } catch (e) {}
                    window.location.reload();
                  }}
                  className="w-full text-left px-4 py-2.5 border-none bg-transparent hover:bg-slate-50 text-xs font-bold text-red-600 cursor-pointer"
                >
                  {t('navLogout')}
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Main Dashboard Layout */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        
        {/* Header Summary */}
        <div className="mb-6">
          <p className="text-[10px] font-extrabold text-blue-600 uppercase tracking-widest mb-1">
            {t('dashTitle')}
          </p>
          <h1 className="text-3xl font-extrabold text-slate-900 leading-tight">
            {t('dashWelcome')}{' '}
            <span className="text-blue-600">{profile.empresa || profile.contacto}</span>
          </h1>
        </div>

        {/* Status Verification Bar */}
        {visibleWidgets.verification && (
          !isVerified ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-amber-50 border-2 border-amber-200/80 rounded-xl p-4 mb-6 shadow-sm">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5 animate-pulse" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <div>
                  <p className="text-sm font-extrabold text-amber-900">
                    {t('dashValidationTitle')}
                  </p>
                  <p className="text-xs text-amber-700 mt-0.5 leading-relaxed">
                    {t('dashValidationDesc')}
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleToggleVerified(true)}
                className="px-3.5 py-2 bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-xs rounded-lg transition-all shadow-sm flex items-center justify-center gap-1.5 flex-shrink-0 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>
                  {language === 'fr' ? 'Valider le profil (Mode Démo)' : language === 'es' ? 'Confirmar Validación (Demo)' : 'Confirm Validation (Demo)'}
                </span>
              </button>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-emerald-50 border-2 border-emerald-200/80 rounded-xl p-4 mb-6 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="p-1 bg-emerald-600 text-white rounded-full flex-shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-emerald-950">
                    {language === 'fr' ? 'Profil Validé & Actif' : language === 'es' ? 'Perfil Validado y Activo' : 'Profile Validated & Active'}
                  </p>
                  <p className="text-xs text-emerald-800 mt-0.5 leading-relaxed">
                    {language === 'fr' 
                      ? 'Votre entreprise est vérifiée par l\'équipe Documatch et publiée avec une priorité de visibilité élevée.'
                      : language === 'es'
                      ? 'Tu empresa está verificada por el equipo de Documatch y publicada con prioridad de visibilidad alta.'
                      : 'Your company is verified by the Documatch team and published with high visibility priority.'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleToggleVerified(false)}
                className="px-3 py-1.5 bg-white border border-emerald-300 hover:bg-emerald-100 text-emerald-800 font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-1 flex-shrink-0 cursor-pointer"
              >
                <span>
                  {language === 'fr' ? 'Remettre en attente' : language === 'es' ? 'Volver a Pendiente' : 'Set Back to Pending'}
                </span>
              </button>
            </div>
          )
        )}

        {/* Profile Strength Progress Bar Card */}
        {visibleWidgets.strength && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8 transition-all hover:shadow-md">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              
              {/* Score & Gauge */}
              <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-slate-100 pb-5 md:pb-0 md:pr-6 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 2v10l4.5 4.5" />
                    </svg>
                    <h3 className="font-extrabold text-slate-900 text-sm tracking-tight uppercase">
                      {langStr.strengthTitle}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed mb-4">
                    {langStr.strengthDesc}
                  </p>
                </div>

                <div className="mt-2">
                  <div className="flex justify-between items-baseline mb-1.5 gap-2">
                    <span className="text-4xl font-black text-slate-900 font-mono tracking-tight">
                      {score}%
                    </span>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${visibilityColor} whitespace-nowrap`}>
                      {visibilityTier}
                    </span>
                  </div>
                  
                  {/* Visual Progress Track */}
                  <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full ${barColor} rounded-full transition-all duration-700 ease-out`}
                      style={{ width: `${score}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Suggestions list */}
              <div className="md:col-span-8">
                <h4 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider mb-3">
                  {langStr.suggestionsTitle}
                </h4>
                
                {missing.length === 0 ? (
                  <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex items-start gap-3">
                    <span className="text-xl">🏆</span>
                    <div>
                      <p className="text-xs font-bold text-emerald-800">
                        {langStr.allComplete}
                      </p>
                      <p className="text-[11px] text-emerald-600 mt-0.5">
                        {language === 'es' 
                          ? 'Tu agencia tiene la máxima prioridad en nuestro motor de matching de Documatch.' 
                          : language === 'fr' 
                            ? 'Votre agence bénéficie de la priorité maximale sur notre moteur de matching Documatch.' 
                            : 'Your agency has maximum matching priority on our Documatch engine.'}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[195px] overflow-y-auto pr-1">
                    {missing.map((fieldName) => {
                      const fieldDef = langStr.fields[fieldName as keyof typeof langStr.fields];
                      if (!fieldDef) return null;
                      return (
                        <div
                          key={fieldName}
                          className="bg-slate-50/60 border border-slate-100 rounded-xl p-3 flex flex-col justify-between hover:border-blue-100 hover:bg-white transition-all group"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-1.5 mb-1">
                              <h5 className="font-extrabold text-xs text-slate-800 leading-tight group-hover:text-blue-700 transition">
                                {fieldDef.title}
                              </h5>
                              <span className="text-[9px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded flex-shrink-0 font-mono">
                                {fieldDef.impact}
                              </span>
                            </div>
                            <p className="text-[10px] text-slate-500 leading-normal">
                              {fieldDef.desc}
                            </p>
                          </div>
                          <button
                            onClick={() => handleFixField(fieldName)}
                            className="mt-2.5 w-full text-left flex items-center justify-between text-[10px] font-bold text-blue-600 hover:text-blue-700 cursor-pointer border-none bg-transparent"
                          >
                            <span>{langStr.fixBtn}</span>
                            <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">
          
          {/* Left Block: Profile Details & Inline Edit */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl overflow-hidden self-start shadow-sm">
            
            {/* Customizable Cover Banner */}
            {renderBanner()}
            
            {/* Content Padding */}
            <div className="p-5">
              
              {/* Profile Avatar / Logo Overlap */}
              <div className="relative -mt-12 mb-3.5 flex justify-between items-end">
                <div className="w-16 h-16 bg-white rounded-xl shadow-md border-2 border-white flex items-center justify-center font-black text-xl text-slate-800 overflow-hidden select-none">
                  {profile.logo ? (
                    <img src={profile.logo} alt="Logo" className="w-full h-full object-contain p-1" />
                  ) : (
                    profile.empresa ? profile.empresa.slice(0, 2).toUpperCase() : 'DM'
                  )}
                </div>
                
                {/* Customizer Toggle Button */}
                <button
                  onClick={() => setIsCustomizing(!isCustomizing)}
                  className={`px-2.5 py-1 text-[10px] font-bold rounded-lg border flex items-center gap-1 transition shadow-sm cursor-pointer ${
                    isCustomizing 
                      ? 'bg-slate-900 text-white border-slate-900' 
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  🎨 {language === 'es' ? 'Personalizar' : language === 'fr' ? 'Personnaliser' : 'Customize'}
                </button>
              </div>

              {/* Tagline / Motto display */}
              <div className="mb-4">
                <h2 className="text-lg font-black text-slate-900 leading-tight">
                  {profile.empresa || 'Socio Documatch'}
                </h2>
                <p className="text-[11px] text-slate-500 italic mt-0.5 leading-snug">
                  "{tagline}"
                </p>
              </div>

              {/* Dynamic Customizer Form */}
              {isCustomizing && (
                <div className="mb-5 p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-3.5 animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
                    <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">🎨 Personalizar</span>
                    <button 
                      onClick={() => setIsCustomizing(false)}
                      className="text-slate-400 hover:text-slate-600 text-xs border-none bg-transparent cursor-pointer font-bold"
                    >
                      ✕
                    </button>
                  </div>
                  
                  {/* Logo Upload (PNG) */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                      {language === 'es' ? 'Logo de Empresa (PNG)' : language === 'fr' ? 'Logo de l\'Entreprise (PNG)' : 'Company Logo (PNG)'}
                    </label>
                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        const files = e.dataTransfer.files;
                        if (files && files[0]) {
                          handleLogoFile(files[0]);
                        }
                      }}
                      onClick={() => document.getElementById('logo-file-input')?.click()}
                      className="border-2 border-dashed border-slate-200 hover:border-blue-500 rounded-xl p-3 text-center cursor-pointer hover:bg-slate-50 transition-all group"
                    >
                      <input
                        type="file"
                        id="logo-file-input"
                        accept="image/png"
                        className="hidden"
                        onChange={(e) => {
                          const files = e.target.files;
                          if (files && files[0]) {
                            handleLogoFile(files[0]);
                          }
                        }}
                      />
                      {profile.logo ? (
                        <div className="flex items-center gap-2 justify-center">
                          <img src={profile.logo} alt="Logo preview" className="w-8 h-8 object-contain border border-slate-200 rounded p-0.5 bg-white" />
                          <div className="text-left">
                            <span className="text-[10px] font-bold text-slate-700 block">✓ Logo cargado</span>
                            <span className="text-[9px] text-slate-400 block group-hover:text-blue-600">Haz clic para cambiar</span>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center">
                          <span className="text-xs">📁</span>
                          <span className="text-[10px] font-bold text-slate-500 group-hover:text-blue-600 transition">Arrastra o haz clic para subir PNG</span>
                          <span className="text-[8px] text-slate-400 mt-0.5">Fondo transparente recomendado</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Tagline input */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5">Motto / Eslogan</label>
                    <input
                      type="text"
                      value={tagline}
                      onChange={(e) => {
                        setTagline(e.target.value);
                        localStorage.setItem('documatch_dash_tagline', e.target.value);
                      }}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-800 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                      placeholder="Empresa líder en integraciones..."
                    />
                  </div>

                  {/* Accent Color picker */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5">Color del Tema</label>
                    <div className="flex gap-2 mt-1">
                      {(['blue', 'emerald', 'indigo', 'violet', 'amber'] as const).map((c) => (
                        <button
                          key={c}
                          onClick={() => handleSaveCustomization(c, bannerStyle, tagline, visibleWidgets)}
                          className={`w-6 h-6 rounded-full border-2 transition cursor-pointer flex items-center justify-center ${
                            c === 'blue' ? 'bg-blue-600' :
                            c === 'emerald' ? 'bg-emerald-600' :
                            c === 'indigo' ? 'bg-indigo-600' :
                            c === 'violet' ? 'bg-violet-600' :
                            'bg-amber-500'
                          } ${accentColor === c ? 'border-slate-800 ring-2 ring-slate-400/30' : 'border-white'}`}
                          title={c}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Banner Style select */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5">Estilo de Portada</label>
                    <select
                      value={bannerStyle}
                      onChange={(e) => handleSaveCustomization(accentColor, e.target.value as any, tagline, visibleWidgets)}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-800 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                    >
                      <option value="gradient">Gradient Classic</option>
                      <option value="mesh">Mesh Glow</option>
                      <option value="minimal">Minimal Dark</option>
                      <option value="glass">Glass Frosted</option>
                    </select>
                  </div>

                  {/* Widgets Visibility Toggles */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5">Visibilidad de Widgets</label>
                    <div className="space-y-1.5 mt-1">
                      <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={visibleWidgets.strength}
                          onChange={(e) => handleSaveCustomization(accentColor, bannerStyle, tagline, { ...visibleWidgets, strength: e.target.checked })}
                          className="rounded text-blue-600"
                        />
                        Fuerza de Perfil
                      </label>
                      <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={visibleWidgets.verification}
                          onChange={(e) => handleSaveCustomization(accentColor, bannerStyle, tagline, { ...visibleWidgets, verification: e.target.checked })}
                          className="rounded text-blue-600"
                        />
                        Banner de Validación
                      </label>
                      <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={visibleWidgets.indigo || visibleWidgets.simulator}
                          onChange={(e) => handleSaveCustomization(accentColor, bannerStyle, tagline, { ...visibleWidgets, simulator: e.target.checked })}
                          className="rounded text-blue-600"
                        />
                        Estadísticas de Búsqueda
                      </label>
                      <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={visibleWidgets.pipeline}
                          onChange={(e) => handleSaveCustomization(accentColor, bannerStyle, tagline, { ...visibleWidgets, pipeline: e.target.checked })}
                          className="rounded text-blue-600"
                        />
                        Bandeja de Leads (IA Matches)
                      </label>
                    </div>
                  </div>
                </div>
              )}

              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 border-b border-slate-100 pb-1 flex justify-between items-center mt-2">
                <span>{t('dashProfileTitle')}</span>
                <span className={`text-[9px] ${activeColor.bgLight} ${activeColor.text} px-2 py-0.5 rounded font-bold uppercase tracking-wider font-mono`}>
                  {profile.plan ? profile.plan.split('-')[1]?.trim() : 'Free'}
                </span>
              </p>

              {!isEditing ? (
              <div className="space-y-3.5">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email</p>
                  <p className="text-xs font-semibold text-slate-800 break-all">{profile.email || '—'}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {language === 'es' ? 'Nombre de la Empresa' : language === 'fr' ? "Nom de l'Entreprise" : 'Company Name'}
                  </p>
                  <p className="text-xs font-semibold text-slate-800">{profile.empresa || '—'}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {language === 'es' ? 'Nombre del Contacto' : language === 'fr' ? 'Nom du Contact' : 'Contact Name'}
                  </p>
                  <p className="text-xs font-semibold text-slate-800">{profile.contacto || '—'}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {language === 'es' ? 'Sitio Web' : language === 'fr' ? 'Site Web' : 'Website'}
                  </p>
                  {profile.web ? (
                    <a href={profile.web} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-blue-600 hover:underline break-all">
                      {profile.web}
                    </a>
                  ) : (
                    <p className="text-xs font-semibold text-slate-400 italic">
                      {language === 'es' ? 'No especificado' : language === 'fr' ? 'Non spécifié' : 'Not specified'}
                    </p>
                  )}
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {language === 'es' ? 'Países Cubiertos' : language === 'fr' ? 'Pays Couverts' : 'Countries Covered'}
                  </p>
                  <p className="text-xs font-semibold text-slate-800">{profile.paises || '—'}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {language === 'es' ? 'Ciudad Principal' : language === 'fr' ? 'Ville Principale' : 'Main City'}
                  </p>
                  <p className="text-xs font-semibold text-slate-800">
                    {profile.ciudad || <span className="text-slate-400 italic">{language === 'es' ? 'No especificada' : language === 'fr' ? 'Non spécifiée' : 'Not specified'}</span>}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {language === 'es' ? 'Tamaño del Equipo' : language === 'fr' ? "Taille de l'Équipe" : 'Team Size'}
                  </p>
                  <p className="text-xs font-semibold text-slate-800">{profile.equipo || '—'}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {language === 'es' ? 'Soluciones Soportadas' : language === 'fr' ? 'Solutions Supportées' : 'Supported Solutions'}
                  </p>
                  <p className="text-xs font-semibold text-slate-800">{profile.soluciones || '—'}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {language === 'es' ? 'ERPs / CRMs' : language === 'fr' ? 'ERPs / CRMs' : 'ERPs / CRMs'}
                  </p>
                  <p className="text-xs font-semibold text-slate-800">
                    {profile.erps || <span className="text-slate-400 italic">{language === 'es' ? 'No especificados' : language === 'fr' ? 'Non spécifiés' : 'Not specified'}</span>}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {language === 'es' ? 'Sectores Verticales' : language === 'fr' ? 'Secteurs Verticaux' : 'Vertical Sectors'}
                  </p>
                  <p className="text-xs font-semibold text-slate-800">
                    {profile.sectores || <span className="text-slate-400 italic">{language === 'es' ? 'No especificados' : language === 'fr' ? 'Non spécifiés' : 'Not specified'}</span>}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {language === 'es' ? 'Descripción' : language === 'fr' ? 'Description' : 'Description'}
                  </p>
                  <p className="text-xs font-semibold text-slate-800 leading-relaxed whitespace-pre-line">
                    {profile.descripcion || <span className="text-slate-400 italic">{language === 'es' ? 'No especificada' : language === 'fr' ? 'Non spécifiée' : 'Not specified'}</span>}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {language === 'es' ? 'Plan Seleccionado' : language === 'fr' ? 'Plan Souhaité' : 'Requested Plan'}
                  </p>
                  <p className="text-xs font-extrabold text-blue-600">{profile.plan || 'Nivel 1 · Gratuit'}</p>
                </div>
                
                <button
                  onClick={handleEditToggle}
                  className="w-full text-center font-bold text-xs text-blue-600 py-2 border border-blue-200 rounded-xl bg-blue-50/50 hover:bg-blue-50 transition cursor-pointer mt-3"
                >
                  {t('dashEditBtn')}
                </button>
              </div>
            ) : (
              // Inline Editor representing all 11 fields
              <div className="space-y-3.5 mt-2 max-h-[550px] overflow-y-auto pr-1">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Email</label>
                  <input
                    id="edit-email"
                    type="email"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white font-medium transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {language === 'es' ? 'Empresa' : language === 'fr' ? 'Entreprise' : 'Company'}
                  </label>
                  <input
                    id="edit-empresa"
                    type="text"
                    value={editEmpresa}
                    onChange={(e) => setEditEmpresa(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white font-medium transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {language === 'es' ? 'Contacto' : language === 'fr' ? 'Contact' : 'Contact'}
                  </label>
                  <input
                    id="edit-contacto"
                    type="text"
                    value={editContacto}
                    onChange={(e) => setEditContacto(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white font-medium transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {language === 'es' ? 'Sitio Web' : language === 'fr' ? 'Site Web' : 'Website'}
                  </label>
                  <input
                    id="edit-web"
                    type="url"
                    value={editWeb}
                    onChange={(e) => setEditWeb(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white font-medium transition-all"
                    placeholder="https://example.com"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {language === 'es' ? 'Países cubiertos' : language === 'fr' ? 'Pays couverts' : 'Countries covered'}
                  </label>
                  <input
                    id="edit-paises"
                    type="text"
                    value={editPaises}
                    onChange={(e) => setEditPaises(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white font-medium transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {language === 'es' ? 'Ciudad' : language === 'fr' ? 'Ville' : 'City'}
                  </label>
                  <input
                    id="edit-ciudad"
                    type="text"
                    value={editCiudad}
                    onChange={(e) => setEditCiudad(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white font-medium transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {language === 'es' ? 'Tamaño de Equipo' : language === 'fr' ? "Taille de l'Équipe" : 'Team Size'}
                  </label>
                  <input
                    id="edit-equipo"
                    type="text"
                    value={editEquipo}
                    onChange={(e) => setEditEquipo(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white font-medium transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {language === 'es' ? 'Soluciones' : language === 'fr' ? 'Solutions' : 'Solutions'}
                  </label>
                  <input
                    id="edit-soluciones"
                    type="text"
                    value={editSoluciones}
                    onChange={(e) => setEditSoluciones(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white font-medium transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {language === 'es' ? 'ERPs / CRMs' : language === 'fr' ? 'ERPs / CRMs' : 'ERPs / CRMs'}
                  </label>
                  <input
                    id="edit-erps"
                    type="text"
                    value={editErps}
                    onChange={(e) => setEditErps(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white font-medium transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {language === 'es' ? 'Sectores Verticales' : language === 'fr' ? 'Secteurs Verticaux' : 'Vertical Sectors'}
                  </label>
                  <input
                    id="edit-sectores"
                    type="text"
                    value={editSectores}
                    onChange={(e) => setEditSectores(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white font-medium transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {language === 'es' ? 'Descripción' : language === 'fr' ? 'Description' : 'Description'}
                  </label>
                  <textarea
                    id="edit-descripcion"
                    value={editDescripcion}
                    onChange={(e) => setEditDescripcion(e.target.value)}
                    rows={4}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white font-medium transition-all resize-y"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={handleSaveProfile}
                    className="flex-1 py-2 bg-slate-900 text-white border-none rounded-lg text-xs font-bold cursor-pointer hover:bg-slate-800 transition"
                  >
                    {t('dashSaveBtn')}
                  </button>
                  <button
                    onClick={handleEditToggle}
                    className="flex-1 py-2 bg-slate-100 text-slate-500 border-none rounded-lg text-xs font-bold cursor-pointer hover:bg-slate-200 transition"
                  >
                    {t('dashCancelBtn')}
                  </button>
                </div>
                
                {isSaved && (
                  <p className="text-center text-xs font-bold text-emerald-600 mt-2">
                    ✓ {t('dashSavedSuccess')}
                  </p>
                )}
              </div>
            )}
            </div>
          </div>


          {/* Right Block: Unlocked pricing matrices */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-1">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <h2 className="text-lg font-extrabold text-slate-900">
                {t('dashModelsTitle')}
              </h2>
            </div>
            <p className="text-xs text-slate-400 mb-6">
              {t('dashModelsDesc')}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Card 1: Free */}
              <div className={`border rounded-xl p-4 flex flex-col justify-between h-full bg-white transition ${isFreeSelected ? 'border-2 border-blue-600 bg-blue-50/10' : 'border-slate-200'}`}>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Nivel 1</p>
                  <p className="text-lg font-extrabold text-slate-900 mb-4">{t('pricingFree')}</p>
                  <ul className="space-y-2 text-xs text-slate-500">
                    <li className="flex items-start gap-1.5">✓ {t('pricingLevel1Feature1')}</li>
                    <li className="flex items-start gap-1.5">✓ {t('pricingLevel1Feature2')}</li>
                    <li className="flex items-start gap-1.5 text-slate-300">✕ {t('pricingLevel1Feature3')}</li>
                  </ul>
                </div>
                {isFreeSelected ? (
                  <p className="text-center text-xs font-bold text-blue-600 mt-6 bg-blue-50 py-1.5 rounded-lg border border-blue-200">
                    {t('dashCurrentPlan')}
                  </p>
                ) : (
                  <button
                    onClick={() => {
                      const updated = { ...profile, plan: 'Nivel 1 - Gratuit' };
                      onUpdateProfile(updated);
                      try { localStorage.setItem('documatch_profile', JSON.stringify(updated)); } catch(e){}
                    }}
                    className="w-full text-center text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 py-2 rounded-lg mt-6 border-none cursor-pointer transition"
                  >
                    {language === 'fr' ? 'Activer Niveau 1' : language === 'en' ? 'Activate Level 1' : 'Activar Nivel 1'}
                  </button>
                )}
              </div>

              {/* Card 2: Premium */}
              <div className={`border rounded-xl p-4 flex flex-col justify-between h-full bg-white relative transition ${isPremiumSelected ? 'border-2 border-blue-600 bg-blue-50/10' : 'border-slate-200'}`}>
                <div className="absolute top-[-10px] left-1/2 transform -translate-x-1/2 bg-blue-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {t('dashPopular')}
                </div>
                <div className="mt-2">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Nivel 2</p>
                  <p className="text-lg font-extrabold text-slate-900 mb-4">
                    99 € <span className="text-xs text-slate-400 font-normal">{t('pricingLevel2Period')}</span>
                  </p>
                  <ul className="space-y-2 text-xs text-slate-500">
                    <li className="flex items-start gap-1.5">⭐ {t('pricingLevel2Feature1')}</li>
                    <li className="flex items-start gap-1.5">⭐ {t('pricingLevel2Feature2')}</li>
                    <li className="flex items-start gap-1.5">⭐ {t('pricingLevel2Feature3')}</li>
                    <li className="flex items-start gap-1.5">⭐ {t('pricingLevel2Feature4')}</li>
                  </ul>
                </div>

                {isPremiumSelected ? (
                  <p className="text-center text-xs font-bold text-blue-600 mt-6 bg-blue-50 py-1.5 rounded-lg border border-blue-200">
                    {t('dashCurrentPlan')}
                  </p>
                ) : (
                  <div className="space-y-2 mt-6">
                    <button
                      onClick={() => {
                        if (onStartCheckout) {
                          onStartCheckout();
                        } else {
                          window.open("https://buy.stripe.com/TU_ENLACE_STRIPE_PREMIUM", "_blank");
                        }
                      }}
                      className="w-full text-center text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 py-2.5 rounded-lg shadow-sm cursor-pointer border-none"
                    >
                      {t('unlockedPremiumBtn')}
                    </button>
                    <button
                      onClick={() => {
                        const updated = { ...profile, plan: 'Nivel 2 - Premium' };
                        onUpdateProfile(updated);
                        try { localStorage.setItem('documatch_profile', JSON.stringify(updated)); } catch(e){}
                      }}
                      className="w-full text-center text-[10px] font-bold text-slate-500 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 py-1.5 rounded-md border border-slate-200 cursor-pointer transition"
                    >
                      ⚡ {language === 'fr' ? 'Activer démo instantanée' : language === 'en' ? 'Activate instant demo' : 'Activar demo instantánea'}
                    </button>
                  </div>
                )}
              </div>

              {/* Card 3: PLQ */}
              <div className={`border rounded-xl p-4 flex flex-col justify-between h-full bg-white transition ${isPLQSelected ? 'border-2 border-blue-600 bg-blue-50/10' : 'border-slate-200'}`}>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Nivel 3 · PQL</p>
                  <p className="text-md font-extrabold text-slate-900 mb-4">
                    {language === 'fr' ? 'Paiement au Lead' : language === 'en' ? 'Pay per Lead' : 'Pago por Lead'}
                  </p>
                  <ul className="space-y-2 text-xs text-slate-500">
                    <li className="flex items-start gap-1.5">✓ {t('pricingLevel3Feature1')}</li>
                    <li className="border-t border-slate-100 pt-1 flex justify-between font-semibold text-slate-600">
                      <span>Small:</span> <strong className="text-blue-600">49–99€</strong>
                    </li>
                    <li className="flex justify-between font-semibold text-slate-600">
                      <span>Mid:</span> <strong className="text-blue-600">149–249€</strong>
                    </li>
                    <li className="flex justify-between font-semibold text-slate-600">
                      <span>Enterprise:</span> <strong className="text-blue-600">499–999€</strong>
                    </li>
                  </ul>
                </div>

                {isPLQSelected ? (
                  <p className="text-center text-xs font-bold text-blue-600 mt-6 bg-blue-50 py-1.5 rounded-lg border border-blue-200">
                    {t('dashCurrentPlan')}
                  </p>
                ) : (
                  <div className="space-y-2 mt-6">
                    <a
                      href="mailto:info@documatch.eu?subject=Solicitud%20PLQ"
                      className="block text-center text-xs font-bold text-slate-800 border-2 border-slate-800 hover:bg-slate-50 py-1.5 rounded-lg text-decoration-none cursor-pointer"
                    >
                      {t('unlockedPLQBtn')}
                    </a>
                    <button
                      onClick={() => {
                        const updated = { ...profile, plan: 'Nivel 3 - PLQ' };
                        onUpdateProfile(updated);
                        try { localStorage.setItem('documatch_profile', JSON.stringify(updated)); } catch(e){}
                      }}
                      className="w-full text-center text-[10px] font-bold text-slate-500 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 py-1.5 rounded-md border border-slate-200 cursor-pointer transition"
                    >
                      ⚡ {language === 'fr' ? 'Activer démo instantanée' : language === 'en' ? 'Activate instant demo' : 'Activar demo instantánea'}
                    </button>
                  </div>
                )}
              </div>

            </div>

            {/* Interactive Unlocked Widgets depending on Plan selection */}
            <div className="mt-8 border-t border-slate-100 pt-6">
              
              {/* Widget 1: Search Statistics Simulator */}
              {visibleWidgets.simulator && (
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-extrabold text-sm text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                      📊 {language === 'es' ? 'Simulador de Métricas y Aparición' : language === 'fr' ? 'Simulateur de Métriques & Visibilité' : 'Metrics & Visibility Simulator'}
                    </h3>
                    <span className={`text-[10px] font-bold ${activeColor.text} ${activeColor.bgLight} px-2 py-0.5 rounded uppercase font-mono`}>
                      {isFreeSelected ? 'Nivel 1' : isPremiumSelected ? 'Nivel 2' : 'Nivel 3'}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Vistas de Perfil (30d)</p>
                      <p className="text-2xl font-black text-slate-800 mt-1 font-mono">
                        {isFreeSelected ? '45' : isPremiumSelected ? '1.280' : '2.450'}
                      </p>
                      <p className="text-[10px] text-emerald-600 font-bold mt-1">
                        ▲ {isFreeSelected ? '+2%' : isPremiumSelected ? '+245%' : '+480%'} {language === 'es' ? 'de visibilidad' : language === 'fr' ? 'de visibilité' : 'visibility'}
                      </p>
                    </div>
                    
                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Apariciones en Filtros</p>
                      <p className="text-2xl font-black text-slate-800 mt-1 font-mono">
                        {isFreeSelected ? '12' : isPremiumSelected ? '340' : '820'}
                      </p>
                      <p className="text-[10px] text-emerald-600 font-bold mt-1">
                        ▲ {isFreeSelected ? '+1%' : isPremiumSelected ? '+180%' : '+340%'} {language === 'es' ? 'con IA' : language === 'fr' ? 'avec IA' : 'with AI'}
                      </p>
                    </div>

                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Leads Generados</p>
                      <p className="text-2xl font-black text-slate-800 mt-1 font-mono">
                        {isFreeSelected ? '0' : isPremiumSelected ? '4' : '15'}
                      </p>
                      <p className="text-[10px] text-blue-600 font-bold mt-1">
                        {isFreeSelected 
                          ? (language === 'es' ? 'Mejora de plan' : language === 'fr' ? 'Améliorer plan' : 'Upgrade plan') 
                          : isPremiumSelected 
                          ? 'Leads Premium' 
                          : 'Leads Cualificados'}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Widget 2: AI Matches / Pipeline Active Inbox */}
              {visibleWidgets.pipeline && (
                <div>
                  <h3 className="font-extrabold text-sm text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    📬 {language === 'es' ? 'Bandeja de Proyectos de Clientes (IA Match)' : language === 'fr' ? 'Projets clients en cours (IA Match)' : 'Active Customer Projects (AI Match)'}
                  </h3>
                  
                  {isFreeSelected ? (
                    /* Locked Glassmorphism Panel for Free users */
                    <div className="relative border border-slate-200 rounded-2xl p-6 overflow-hidden bg-slate-50/50">
                      <div className="absolute inset-0 bg-white/40 backdrop-blur-sm flex flex-col items-center justify-center text-center p-4 z-10">
                        <svg className="w-8 h-8 text-slate-700 mb-2" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                          <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                        </svg>
                        <h4 className="font-extrabold text-slate-900 text-sm">
                          {language === 'es' ? 'Bandeja de Leads Bloqueada' : language === 'fr' ? 'Inbox de Leads Bloquée' : 'Leads Inbox Locked'}
                        </h4>
                        <p className="text-xs text-slate-500 max-w-sm mt-1 leading-relaxed">
                          {language === 'es' 
                            ? 'Los partners de Nivel 2 (Premium) y Nivel 3 (PLQ) reciben acceso inmediato a proyectos de clientes que coinciden con sus tecnologías.'
                            : language === 'fr'
                            ? 'Les partenaires de Niveau 2 (Premium) et Niveau 3 (PLQ) ont accès immédiatement aux projets clients correspondants à leurs technologies.'
                            : 'Level 2 (Premium) and Level 3 (PLQ) partners receive instant access to customer projects matching their technologies.'}
                        </p>
                        <button
                          onClick={() => {
                            const updated = { ...profile, plan: 'Nivel 2 - Premium' };
                            onUpdateProfile(updated);
                            try { localStorage.setItem('documatch_profile', JSON.stringify(updated)); } catch(e){}
                          }}
                          className="mt-3 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold cursor-pointer border-none shadow-sm"
                        >
                          {language === 'es' ? 'Activar Demo Premium Gratis' : language === 'fr' ? 'Activer Démo Premium Gratuit' : 'Activate Free Premium Demo'}
                        </button>
                      </div>
                      
                      {/* Blurred mock content behind lock */}
                      <div className="space-y-3 opacity-25 filter blur-[2px] select-none pointer-events-none">
                        <div className="bg-white border rounded-xl p-3 flex justify-between items-center">
                          <div>
                            <span className="text-[10px] font-bold bg-slate-100 px-1.5 py-0.5 rounded">MADRID</span>
                            <h5 className="font-bold text-xs text-slate-800 mt-1">Proyecto GED + CRM Integración</h5>
                          </div>
                          <span className="text-xs font-bold font-mono">15.000€</span>
                        </div>
                        <div className="bg-white border rounded-xl p-3 flex justify-between items-center">
                          <div>
                            <span className="text-[10px] font-bold bg-slate-100 px-1.5 py-0.5 rounded">PARIS</span>
                            <h5 className="font-bold text-xs text-slate-800 mt-1">Migration GED Multi-sites</h5>
                          </div>
                          <span className="text-xs font-bold font-mono">32.000€</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Active unlocked leads list for Premium/PLQ */
                    <div className="space-y-3">
                      <div className="bg-white border border-slate-150 rounded-xl p-4 flex flex-col sm:flex-row justify-between sm:items-center gap-3 transition hover:border-blue-300 hover:shadow-sm">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className={`text-[9px] font-extrabold ${activeColor.bgLight} ${activeColor.text} px-1.5 py-0.5 rounded uppercase tracking-wider`}>
                              {language === 'es' ? 'MADRID · EMPAREJADO' : language === 'fr' ? 'PARIS · MATCHÉ' : 'MADRID · MATCHED'}
                            </span>
                            <span className="text-[10px] font-bold text-slate-400 font-mono">ID: DM-2026-09</span>
                          </div>
                          <h4 className="font-extrabold text-slate-800 text-sm mt-1">
                            {language === 'es' ? 'Proyecto de Automatización de Facturas y ERP' : language === 'fr' ? 'Dématérialisation Factures Fournisseurs + ERP' : 'Accounts Payable AP Automation + ERP'}
                          </h4>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {language === 'es' 
                              ? 'Requisitos: DocuWare o Zeendoc, conexión con Sage. Volumen: 2.000 facturas/mes.'
                              : language === 'fr'
                              ? 'Critères : Zeendoc ou DocuWare, liaison Sage. Volume : 2 000 factures/mois.'
                              : 'Criteria: DocuWare or Zeendoc, Sage integration. Volume: 2,000 invoices/month.'}
                          </p>
                        </div>
                        <div className="sm:text-right flex sm:flex-col justify-between items-center sm:items-end flex-row-reverse">
                          <span className="text-sm font-black text-slate-900 font-mono">~18.500 €</span>
                          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 mt-1">
                            ✓ {language === 'es' ? 'Apto para Contactar' : language === 'fr' ? 'Prêt à Contacter' : 'Ready to Pitch'}
                          </span>
                        </div>
                      </div>

                      <div className="bg-white border border-slate-150 rounded-xl p-4 flex flex-col sm:flex-row justify-between sm:items-center gap-3 transition hover:border-blue-300 hover:shadow-sm">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[9px] font-extrabold bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded uppercase tracking-wider">
                              {language === 'es' ? 'VALENCIA · EXCLUSIVO PLQ' : language === 'fr' ? 'LYON · EXCLUSIF PLQ' : 'VALENCIA · PLQ EXCLUSIVE'}
                            </span>
                            <span className="text-[10px] font-bold text-slate-400 font-mono">ID: DM-2026-11</span>
                          </div>
                          <h4 className="font-extrabold text-slate-800 text-sm mt-1">
                            {language === 'es' ? 'Consultoría y Gestión Documental Sector Salud' : language === 'fr' ? 'GED Santé & Signature Électronique' : 'Healthcare Document Management & e-Signature'}
                          </h4>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {language === 'es' 
                              ? 'Requisitos: Firma electrónica, RGPD estricto, archivo digital certificado.'
                              : language === 'fr'
                              ? 'Critères : Archivage certifié NF 461, Signature électronique qualifiée.'
                              : 'Criteria: Certified digital archiving, e-Signature workflows.'}
                          </p>
                        </div>
                        <div className="sm:text-right flex sm:flex-col justify-between items-center sm:items-end flex-row-reverse">
                          <span className="text-sm font-black text-slate-900 font-mono">~45.000 €</span>
                          {isPLQSelected ? (
                            <button className="mt-1 px-3 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold cursor-pointer border-none shadow-sm">
                              {language === 'es' ? 'Adquirir Lead' : language === 'fr' ? 'Acheter le Lead' : 'Buy Lead'}
                            </button>
                          ) : (
                            <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-100 mt-1 font-mono">
                              {language === 'es' ? 'Requiere Plan PLQ' : language === 'fr' ? 'Requiert Plan PLQ' : 'Requires PLQ Plan'}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
