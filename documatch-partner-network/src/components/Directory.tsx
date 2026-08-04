import React, { useState, useEffect, useMemo } from 'react';
import { Language, ActiveTabRegion } from '../types';
import { translations } from '../translations';
import { 
  Star, ChevronDown, ChevronUp, MessageSquare, Globe, Building2, 
  Wrench, Trophy, Users, Languages, Check, ShieldCheck, Search, 
  Filter, SlidersHorizontal, ArrowUpDown, X, Sparkles, Send, Lock,
  CheckCircle2, LayoutGrid, Table, BarChart3, HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DirectoryProps {
  language: Language;
  searchQuery?: string;
  techFilter?: string;
  onClearFilters?: () => void;
}

export interface Testimonial {
  author: string;
  role: string;
  text: string;
}

export interface MatchScoreBreakdown {
  gedExperience: number;      // max 20
  certifications: number;     // max 20
  geoCoverage: number;        // max 20
  sectorFocus: number;        // max 20
  solutionsDiversity: number; // max 20
}

export interface PartnerCompany {
  avatar: string;
  name: string;
  city: string;
  spec: string;
  badge: string;
  logoUrl?: string;
  verified?: boolean;
  countries?: string[];
  solutions?: string[];
  specializations?: string[];
  sectors?: string[];
  projectSizes?: string[];
  languages?: string[];
  projectTypes?: string[];
  matchScore?: number;
  matchScoreBreakdown?: MatchScoreBreakdown;
  rating?: number;
  reviewsCount?: number;
  testimonials?: Testimonial[];
  website?: string;
}

export const countryNameMap: Record<string, Record<Language, string>> = {
  'Francia': { es: 'Francia', fr: 'France', en: 'France' },
  'France': { es: 'Francia', fr: 'France', en: 'France' },
  'España': { es: 'España', fr: 'Espagne', en: 'Spain' },
  'Spain': { es: 'España', fr: 'Espagne', en: 'Spain' },
  'Suiza': { es: 'Suiza', fr: 'Suisse', en: 'Switzerland' },
  'Switzerland': { es: 'Suiza', fr: 'Suisse', en: 'Switzerland' },
  'Alemania': { es: 'Alemania', fr: 'Allemagne', en: 'Germany' },
  'Germany': { es: 'Alemania', fr: 'Allemagne', en: 'Germany' },
  'Bélgica': { es: 'Bélgica', fr: 'Belgique', en: 'Belgium' },
  'Belgium': { es: 'Bélgica', fr: 'Belgique', en: 'Belgium' },
  'Luxemburgo': { es: 'Luxemburgo', fr: 'Luxembourg', en: 'Luxembourg' },
  'Luxembourg': { es: 'Luxemburgo', fr: 'Luxembourg', en: 'Luxembourg' },
  'Países Bajos': { es: 'Países Bajos', fr: 'Pays-Bas', en: 'Netherlands' },
  'Netherlands': { es: 'Países Bajos', fr: 'Pays-Bas', en: 'Netherlands' },
  'Reino Unido': { es: 'Reino Unido', fr: 'Royaume-Uni', en: 'United Kingdom' },
  'United Kingdom': { es: 'Reino Unido', fr: 'Royaume-Uni', en: 'United Kingdom' },
  'Italia': { es: 'Italia', fr: 'Italie', en: 'Italy' },
  'Italy': { es: 'Italia', fr: 'Italie', en: 'Italy' },
  'Portugal': { es: 'Portugal', fr: 'Portugal', en: 'Portugal' },
  'Andorra': { es: 'Andorra', fr: 'Andorre', en: 'Andorra' },
  'Mónaco': { es: 'Mónaco', fr: 'Monaco', en: 'Monaco' },
  'Austria': { es: 'Austria', fr: 'Autriche', en: 'Austria' },
};

export function translateCountry(country: string, lang: Language): string {
  if (countryNameMap[country] && countryNameMap[country][lang]) {
    return countryNameMap[country][lang];
  }
  return country;
}

export function translateSpecialization(sp: string, lang: Language): string {
  if (!sp) return sp;
  const norm = sp.trim().toLowerCase();
  
  if (norm.includes('ged') && (norm.includes('démat') || norm.includes('demat') || norm.includes('digitization') || norm.includes('digitalización'))) {
    return lang === 'fr' ? 'GED & Dématérialisation' : lang === 'es' ? 'GED y Digitalización' : 'DMS & Digitization';
  }
  if (norm.includes('archivage') || norm.includes('archivado') || norm.includes('archiving')) {
    if (norm.includes('sap')) return lang === 'fr' ? 'Archivage SAP' : lang === 'es' ? 'Archivado SAP' : 'SAP Archiving';
    return lang === 'fr' ? 'Archivage légal & Coffre-fort' : lang === 'es' ? 'Archivado legal y Caja fuerte' : 'Legal Archiving & Digital Vault';
  }
  if (norm.includes('ia') || norm.includes('ai') || norm.includes('ocr') || norm.includes('captura')) {
    return lang === 'fr' ? 'IA Documentaire & OCR' : lang === 'es' ? 'IA Documental y Captura OCR' : 'Document AI & OCR Capture';
  }
  if (norm.includes('factur') || norm.includes('pdp') || norm.includes('ppf') || norm.includes('invoic')) {
    return lang === 'fr' ? 'Facturation électronique PDP/PPF' : lang === 'es' ? 'Facturación electrónica PDP/PPF' : 'Electronic Invoicing (PDP/PPF)';
  }
  if (norm.includes('workflow') || norm.includes('bpm') || norm.includes('flujo')) {
    if (norm.includes('nomade') || norm.includes('móvil') || norm.includes('mobile')) return lang === 'fr' ? 'Workflows nomades' : lang === 'es' ? 'Flujos móviles' : 'Mobile Workflows';
    if (norm.includes('pme') || norm.includes('pyme') || norm.includes('smb')) return lang === 'fr' ? 'Workflows PME' : lang === 'es' ? 'Flujos para PYME' : 'SMB Workflows';
    return lang === 'fr' ? 'Workflow & BPM métiers' : lang === 'es' ? 'Flujos de trabajo y BPM' : 'Workflows & Business BPM';
  }
  if (norm.includes('gouvernance') || norm.includes('governance') || norm.includes('gobernanza')) {
    return lang === 'fr' ? 'Gouvernance de contenu' : lang === 'es' ? 'Gobernanza de contenidos' : 'Content Governance';
  }
  if (norm.includes('intégration') || norm.includes('integración') || norm.includes('integration')) {
    if (norm.includes('zeendoc')) return lang === 'fr' ? 'Intégration Zeendoc' : lang === 'es' ? 'Integración Zeendoc' : 'Zeendoc Integration';
  }
  if (norm.includes('normandie') || norm.includes('regional')) {
    return lang === 'fr' ? 'GED Normandie' : lang === 'es' ? 'GED Regional' : 'Regional DMS';
  }
  if (norm === 'ged') {
    return lang === 'fr' ? 'GED' : lang === 'es' ? 'Gestión Documental' : 'DMS';
  }
  if (norm === 'ged enterprise') {
    return lang === 'fr' ? 'GED Enterprise' : lang === 'es' ? 'Gestión Documental Enterprise' : 'Enterprise DMS';
  }
  if (norm === 'ged pme') {
    return lang === 'fr' ? 'GED PME' : lang === 'es' ? 'Gestión Documental PYME' : 'SMB DMS';
  }

  return sp;
}

export function translateSector(sector: string, lang: Language): string {
  if (!sector) return sector;
  const norm = sector.trim().toLowerCase();

  if (norm.includes('industrie') || norm.includes('industria') || norm.includes('manufacturing')) {
    return lang === 'fr' ? 'Industrie' : lang === 'es' ? 'Industria' : 'Manufacturing & Industry';
  }
  if (norm.includes('santé') || norm.includes('salud') || norm.includes('health') || norm.includes('pharma')) {
    return lang === 'fr' ? 'Santé & Pharma' : lang === 'es' ? 'Salud y Farmacéutica' : 'Healthcare & Pharma';
  }
  if (norm.includes('public') || norm.includes('público')) {
    return lang === 'fr' ? 'Secteur Public' : lang === 'es' ? 'Sector Público' : 'Public Sector';
  }
  if (norm.includes('banque') || norm.includes('banca') || norm.includes('banking') || norm.includes('finance') || norm.includes('finanzas')) {
    return lang === 'fr' ? 'Banque & Finance' : lang === 'es' ? 'Banca y Finanzas' : 'Banking & Finance';
  }
  if (norm.includes('btp') || norm.includes('construc') || norm.includes('real estate') || norm.includes('inmobiliaria')) {
    return lang === 'fr' ? 'BTP & Construction' : lang === 'es' ? 'Construcción e Inmobiliaria' : 'Construction & Real Estate';
  }
  if (norm.includes('retail') || norm.includes('comercio') || norm.includes('commerce')) {
    return lang === 'fr' ? 'Retail & Commerce' : lang === 'es' ? 'Retail y Comercio' : 'Retail & Commerce';
  }
  if (norm.includes('logistique') || norm.includes('logística') || norm.includes('logistics') || norm.includes('transport')) {
    return lang === 'fr' ? 'Logistique & Transport' : lang === 'es' ? 'Logística y Transporte' : 'Logistics & Transport';
  }
  if (norm.includes('agro')) {
    return lang === 'fr' ? 'Agroalimentaire' : lang === 'es' ? 'Agroalimentario' : 'Agrifood & Agriculture';
  }
  if (norm.includes('énergie') || norm.includes('energía') || norm.includes('energy') || norm.includes('utilities')) {
    return lang === 'fr' ? 'Énergie & Utilities' : lang === 'es' ? 'Energía y Servicios' : 'Energy & Utilities';
  }
  if (norm.includes('service') || norm.includes('servicio') || norm.includes('conseil') || norm.includes('consulting')) {
    return lang === 'fr' ? 'Services & Conseil' : lang === 'es' ? 'Servicios y Consultoría' : 'Services & Consulting';
  }
  if (norm.includes('éducation') || norm.includes('educación') || norm.includes('education') || norm.includes('recherche') || norm.includes('research')) {
    return lang === 'fr' ? 'Éducation & Recherche' : lang === 'es' ? 'Educación e Investigación' : 'Education & Research';
  }
  if (norm.includes('assurance') || norm.includes('seguro') || norm.includes('insurance') || norm.includes('mutuelle') || norm.includes('mutua')) {
    return lang === 'fr' ? 'Assurance & Mutuelle' : lang === 'es' ? 'Seguros y Mutuas' : 'Insurance & Mutuals';
  }

  return sector;
}

export function translateProjectSize(sz: string, lang: Language): string {
  if (!sz) return sz;
  if (lang === 'fr') {
    return sz.replace(/usuarios|users/gi, 'utilisateurs');
  } else if (lang === 'en') {
    return sz.replace(/usuarios|utilisateurs/gi, 'users');
  } else {
    return sz.replace(/utilisateurs|users/gi, 'usuarios');
  }
}

// Custom Partner Logo component for rendering corporate logos and brand logomarks
export function PartnerLogo({ partner, size = 'md' }: { partner: PartnerCompany; size?: 'sm' | 'md' | 'lg' }) {
  const name = partner.name || '';
  const avatar = partner.avatar || name.substring(0, 2);

  const containerClasses = size === 'sm' 
    ? 'w-9 h-9 text-xs rounded-xl' 
    : size === 'lg' 
    ? 'w-14 h-14 text-base rounded-2xl' 
    : 'w-12 h-12 text-sm rounded-2xl';

  const iconSizeClass = size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-8 h-8' : 'w-6 h-6';

  if (partner.logoUrl) {
    return (
      <div className={`${containerClasses} bg-white border border-slate-200/90 p-1.5 flex items-center justify-center shadow-xs flex-shrink-0 overflow-hidden`}>
        <img src={partner.logoUrl} alt={`${name} logo`} className="max-w-full max-h-full object-contain" />
      </div>
    );
  }

  const nameLower = name.toLowerCase();

  let brandBg = 'bg-slate-900 text-white';
  let badgeBorder = 'border-slate-200/80';
  let iconSvg: React.ReactNode = null;

  if (nameLower.includes('xelians')) {
    brandBg = 'bg-gradient-to-br from-slate-950 via-blue-950 to-cyan-900 text-cyan-300';
    iconSvg = (
      <svg viewBox="0 0 24 24" fill="none" className={iconSizeClass} stroke="currentColor" strokeWidth="2.5">
        <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" stroke="#06b6d4" />
        <circle cx="12" cy="12" r="3" fill="#38bdf8" stroke="none" />
      </svg>
    );
  } else if (nameLower.includes('synapture')) {
    brandBg = 'bg-gradient-to-br from-indigo-950 to-purple-900 text-indigo-200';
    iconSvg = (
      <svg viewBox="0 0 24 24" fill="none" className={iconSizeClass}>
        <circle cx="12" cy="12" r="8" stroke="#818cf8" strokeWidth="2" />
        <path d="M12 6v12M6 12h12" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  } else if (nameLower.includes('arondor')) {
    brandBg = 'bg-gradient-to-br from-emerald-950 to-teal-900 text-emerald-200';
    iconSvg = (
      <svg viewBox="0 0 24 24" fill="none" className={iconSizeClass}>
        <path d="M4 19A9 9 0 0 1 18 7.5" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="18" cy="7.5" r="2.5" fill="#6ee7b7" />
      </svg>
    );
  } else if (nameLower.includes('datadocs') || nameLower.includes('docudata') || nameLower.includes('doc')) {
    brandBg = 'bg-gradient-to-br from-blue-950 to-blue-800 text-blue-200';
    iconSvg = (
      <svg viewBox="0 0 24 24" fill="none" className={iconSizeClass}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#60a5fa" strokeWidth="2" />
        <polyline points="14 2 14 8 20 8" stroke="#93c5fd" strokeWidth="2" />
        <line x1="16" y1="13" x2="8" y2="13" stroke="#93c5fd" strokeWidth="2" />
      </svg>
    );
  } else if (nameLower.includes('efalia')) {
    brandBg = 'bg-gradient-to-br from-teal-950 to-cyan-900 text-teal-200';
    iconSvg = (
      <svg viewBox="0 0 24 24" fill="none" className={iconSizeClass}>
        <path d="M4 6h16M4 12h12M4 18h8" stroke="#2dd4bf" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  } else if (nameLower.includes('everteam')) {
    brandBg = 'bg-gradient-to-br from-green-950 to-emerald-900 text-emerald-300';
    iconSvg = (
      <svg viewBox="0 0 24 24" fill="none" className={iconSizeClass}>
        <polygon points="12 2 2 7 12 12 22 7 12 2" stroke="#4ade80" strokeWidth="2" fill="rgba(74, 222, 128, 0.2)" />
        <polyline points="2 17 12 22 22 17" stroke="#4ade80" strokeWidth="2" />
      </svg>
    );
  } else if (nameLower.includes('neopost') || nameLower.includes('quadient')) {
    brandBg = 'bg-gradient-to-br from-rose-950 to-red-900 text-rose-200';
    iconSvg = (
      <svg viewBox="0 0 24 24" fill="none" className={iconSizeClass}>
        <rect x="3" y="3" width="18" height="18" rx="4" stroke="#fb7185" strokeWidth="2" />
        <path d="M3 9h18M9 21V9" stroke="#fda4af" strokeWidth="2" />
      </svg>
    );
  } else if (nameLower.includes('spark')) {
    brandBg = 'bg-gradient-to-br from-amber-950 to-orange-900 text-amber-200';
    iconSvg = (
      <svg viewBox="0 0 24 24" fill="none" className={iconSizeClass}>
        <path d="M12 2l2.5 7.5H22l-6 4.5 2.5 7.5-6.5-5-6.5 5 2.5-7.5-6-4.5h7.5z" fill="#fbbf24" stroke="none" />
      </svg>
    );
  } else if (nameLower.includes('ricoh') || nameLower.includes('canon') || nameLower.includes('kyocera') || nameLower.includes('konica')) {
    brandBg = 'bg-gradient-to-br from-red-950 via-rose-950 to-slate-900 text-white';
    iconSvg = (
      <svg viewBox="0 0 24 24" fill="none" className={iconSizeClass}>
        <circle cx="12" cy="12" r="9" stroke="#f43f5e" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" fill="#f43f5e" />
      </svg>
    );
  } else if (nameLower.includes('altexence') || nameLower.includes('alteca')) {
    brandBg = 'bg-gradient-to-br from-blue-950 to-indigo-950 text-blue-200';
    iconSvg = (
      <svg viewBox="0 0 24 24" fill="none" className={iconSizeClass}>
        <path d="M12 3L2 21h20L12 3z" stroke="#60a5fa" strokeWidth="2" fill="rgba(96,165,250,0.15)" />
        <line x1="7" y1="14" x2="17" y2="14" stroke="#93c5fd" strokeWidth="2" />
      </svg>
    );
  } else if (nameLower.includes('seidor') || nameLower.includes('prodware') || nameLower.includes('nunsys')) {
    brandBg = 'bg-gradient-to-br from-slate-950 via-indigo-950 to-blue-900 text-indigo-200';
    iconSvg = (
      <svg viewBox="0 0 24 24" fill="none" className={iconSizeClass}>
        <rect x="4" y="4" width="16" height="16" rx="3" stroke="#818cf8" strokeWidth="2" />
        <path d="M9 9l6 6M15 9l-6 6" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  } else {
    const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const colorThemes = [
      'bg-gradient-to-br from-blue-950 to-indigo-900 text-blue-200',
      'bg-gradient-to-br from-slate-950 to-blue-900 text-cyan-200',
      'bg-gradient-to-br from-indigo-950 to-purple-900 text-purple-200',
      'bg-gradient-to-br from-teal-950 to-emerald-900 text-teal-200',
      'bg-gradient-to-br from-sky-950 to-blue-800 text-sky-200',
      'bg-gradient-to-br from-violet-950 to-indigo-900 text-violet-200',
      'bg-gradient-to-br from-slate-900 to-indigo-950 text-blue-300'
    ];
    brandBg = colorThemes[hash % colorThemes.length];
  }

  return (
    <div className={`${containerClasses} ${brandBg} border ${badgeBorder} flex items-center justify-center font-black shadow-md flex-shrink-0 relative overflow-hidden select-none`}>
      {iconSvg ? (
        <div className="flex items-center justify-center w-full h-full p-1">
          {iconSvg}
        </div>
      ) : (
        <div className="flex items-center justify-center w-full h-full tracking-wider font-extrabold text-xs">
          {avatar.substring(0, 3).toUpperCase()}
        </div>
      )}
    </div>
  );
}

// Helper to enrich partner data with full comparative specs if missing
export function enrichPartner(item: PartnerCompany, tabId: string): Required<PartnerCompany> {
  const isFR = ['idf', 'aura', 'paca', 'norm', 'hdf', 'gest'].includes(tabId);
  const isES = ['mad', 'bcn', 'sur_nor'].includes(tabId);
  const isDE = ['de_by', 'de_nrw', 'de_bln'].includes(tabId);
  const isBE = ['be_wal', 'be_vla'].includes(tabId);
  const isNL = ['nl_rand', 'nl_prov'].includes(tabId);
  const isCH = ['ch_rom', 'ch_deutsch'].includes(tabId);
  const isLUX = tabId === 'lux';

  // Countries
  let defaultCountries = ['Francia', 'France', 'Bélgica', 'Luxemburgo'];
  if (isES) defaultCountries = ['España', 'Spain', 'Portugal', 'Andorra'];
  if (isDE) defaultCountries = ['Alemania', 'Germany', 'Deutschland', 'Austria', 'Suiza', 'Suisse'];
  if (isBE) defaultCountries = ['Bélgica', 'Belgique', 'Belgium', 'Francia', 'Países Bajos'];
  if (isNL) defaultCountries = ['Países Bajos', 'Pays-Bas', 'Netherlands', 'Bélgica', 'Alemania'];
  if (isCH) defaultCountries = ['Suiza', 'Suisse', 'Switzerland', 'Schweiz', 'Francia', 'Alemania', 'Italia'];
  if (isLUX) defaultCountries = ['Luxemburgo', 'Luxembourg', 'Francia', 'Bélgica', 'Alemania'];

  // Solutions & Pools
  const gedPool = ['Yooz', 'DocuWare', 'M-Files', 'OpenText', 'Zeendoc', 'Alfresco', 'SER Group Doxis', 'ELO ECM', 'Therefore', 'Laserfiche', 'Hyland OnBase', 'Nuxeo', 'LogicalDOC', 'ShareBase', 'Kyocera'];
  const erpPool = ['SAP', 'Microsoft Dynamics', 'Sage', 'Odoo', 'Oracle NetSuite', 'Infor', 'Cegid', 'EBP', 'Epicor', 'Workday', 'IFS Cloud', 'Unit4', 'Syspro', 'Acumatica', 'Dolibarr'];

  const badgeLower = item.badge.toLowerCase();
  const specLower = item.spec.toLowerCase();
  const nameLower = item.name.toLowerCase();
  const nameHash = item.name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

  // PRESERVE explicitly configured item.solutions if provided!
  const inferredSolutions: string[] = item.solutions ? [...item.solutions] : [];
  if (badgeLower.includes('yooz') || specLower.includes('yooz') || nameLower.includes('yooz')) inferredSolutions.push('Yooz');
  if (badgeLower.includes('docuware') || specLower.includes('docuware') || nameLower.includes('docuware')) inferredSolutions.push('DocuWare');
  if (badgeLower.includes('elo') || specLower.includes('elo') || nameLower.includes('elo')) inferredSolutions.push('ELO ECM');
  if (badgeLower.includes('opentext') || specLower.includes('opentext') || nameLower.includes('opentext')) inferredSolutions.push('OpenText');
  if (badgeLower.includes('sap') || specLower.includes('sap') || nameLower.includes('sap')) inferredSolutions.push('SAP');
  if (badgeLower.includes('alfresco') || specLower.includes('alfresco') || nameLower.includes('alfresco')) inferredSolutions.push('Alfresco');
  if (badgeLower.includes('doxis') || specLower.includes('doxis') || nameLower.includes('doxis')) inferredSolutions.push('SER Group Doxis');
  if (badgeLower.includes('sage') || specLower.includes('sage') || nameLower.includes('sage')) inferredSolutions.push('Sage');
  if (badgeLower.includes('zeendoc') || specLower.includes('zeendoc') || nameLower.includes('zeendoc')) inferredSolutions.push('Zeendoc');
  if (badgeLower.includes('m-files') || specLower.includes('m-files') || nameLower.includes('m-files')) inferredSolutions.push('M-Files');
  if (badgeLower.includes('odoo') || specLower.includes('odoo') || nameLower.includes('odoo')) inferredSolutions.push('Odoo');
  if (badgeLower.includes('dynamics') || specLower.includes('dynamics')) inferredSolutions.push('Microsoft Dynamics');
  if (badgeLower.includes('oracle') || specLower.includes('oracle') || badgeLower.includes('netsuite')) inferredSolutions.push('Oracle NetSuite');

  // ONLY assign fallback pool solutions if NO explicit solutions were provided on item!
  if (!item.solutions) {
    const isBrandSpecialist = badgeLower.includes('docuware') || nameLower.includes('docuware') ||
                              badgeLower.includes('yooz') || nameLower.includes('yooz') ||
                              badgeLower.includes('elo') || nameLower.includes('elo') ||
                              badgeLower.includes('opentext') || nameLower.includes('opentext') ||
                              badgeLower.includes('doxis') || nameLower.includes('doxis') ||
                              badgeLower.includes('zeendoc') || nameLower.includes('zeendoc') ||
                              badgeLower.includes('alfresco') || nameLower.includes('alfresco');

    // For non-brand specialists, add 1-2 generic GED solutions
    if (!isBrandSpecialist) {
      inferredSolutions.push(gedPool[(nameHash) % gedPool.length]);
      if (nameHash % 3 === 0) inferredSolutions.push(gedPool[(nameHash + 5) % gedPool.length]);
    }

    // Add 1-2 ERP solutions
    inferredSolutions.push(erpPool[(nameHash + 1) % erpPool.length]);
    if (nameHash % 2 === 0) inferredSolutions.push(erpPool[(nameHash + 7) % erpPool.length]);
  }

  // Specializations
  const specializations = item.specializations || [
    'GED & Dématérialisation',
    'Archivage légal & Coffre-fort',
    'IA Documentaire & OCR',
    'Facturation électronique PDP/PPF',
    'Workflow & BPM métiers'
  ];

  // Expanded Sectors pool assignment (Merge explicit with generated)
  const sectorPool = [
    'Industrie', 'Santé & Pharma', 'Secteur Public', 'Banque & Finance', 'BTP & Construction',
    'Retail & Commerce', 'Logistique & Transport', 'Agroalimentaire', 'Énergie & Utilities',
    'Services & Conseil', 'Éducation & Recherche', 'Assurance & Mutuelle'
  ];
  const itemSectors = item.sectors || [];
  const sec1 = sectorPool[nameHash % sectorPool.length];
  const sec2 = sectorPool[(nameHash + 3) % sectorPool.length];
  const sec3 = sectorPool[(nameHash + 7) % sectorPool.length];
  const sec4 = sectorPool[(nameHash + 10) % sectorPool.length];
  const sectors = Array.from(new Set([...itemSectors, sec1, sec2, sec3, sec4]));

  // Project Sizes assignment matching user criteria
  const sizePool = [
    '1–5 usuarios', '10–20 usuarios', '20–50 usuarios', '50–100 usuarios',
    '100–300 usuarios', '300–500 usuarios', '500–800 usuarios', '+1000 usuarios'
  ];
  const itemSizes = item.projectSizes || [];
  const sz1 = sizePool[nameHash % sizePool.length];
  const sz2 = sizePool[(nameHash + 3) % sizePool.length];
  const sz3 = sizePool[(nameHash + 6) % sizePool.length];
  const projectSizes = Array.from(new Set([...itemSizes, sz1, sz2, sz3]));

  // Languages
  let languages = item.languages || ['Français', 'Anglais'];
  if (isES && !item.languages) languages = ['Español', 'Inglés', 'Portugués', 'Français'];
  if (isDE && !item.languages) languages = ['Allemand', 'Anglais', 'Français'];
  if (isCH && !item.languages) languages = ['Français', 'Allemand', 'Anglais', 'Italien'];
  if (isBE && !item.languages) languages = ['Français', 'Néerlandais', 'Anglais'];
  if (isNL && !item.languages) languages = ['Néerlandais', 'Anglais', 'Allemand'];

  // Project Types
  const projectTypes = item.projectTypes || [
    'Implantation',
    'Migration Cloud',
    'Audit & Gouvernance',
    'IA & Capture OCR',
    'Facture Électronique PDP'
  ];

  // MatchScore
  const baseScore = 88 + (nameHash % 10);
  const matchScore = item.matchScore || Math.min(98, Math.max(86, baseScore));

  const breakdown: MatchScoreBreakdown = item.matchScoreBreakdown || {
    gedExperience: Math.min(20, Math.floor(matchScore * 0.20)),
    certifications: Math.min(20, Math.floor(matchScore * 0.20) - 1),
    geoCoverage: Math.min(20, Math.floor(matchScore * 0.19)),
    sectorFocus: Math.min(20, Math.floor(matchScore * 0.20)),
    solutionsDiversity: Math.min(20, Math.floor(matchScore * 0.19))
  };

  return {
    avatar: item.avatar,
    name: item.name,
    city: item.city,
    spec: item.spec,
    badge: item.badge,
    logoUrl: item.logoUrl || '',
    verified: item.verified ?? true,
    countries: item.countries || defaultCountries,
    solutions: Array.from(new Set(inferredSolutions)),
    specializations,
    sectors,
    projectSizes,
    languages,
    projectTypes,
    matchScore,
    matchScoreBreakdown: breakdown,
    rating: item.rating || 4.8,
    reviewsCount: item.reviewsCount || (item.testimonials ? item.testimonials.length : 12),
    testimonials: item.testimonials || [],
    website: item.website || `https://www.${item.name.toLowerCase().replace(/[^a-z0-0]/g, '')}.com`
  };
}

export const regionToCountry: Record<string, { id: string; names: string[] }> = {
  idf: { id: 'FR', names: ['france', 'francia', 'fr'] },
  aura: { id: 'FR', names: ['france', 'francia', 'fr'] },
  paca: { id: 'FR', names: ['france', 'francia', 'fr'] },
  norm: { id: 'FR', names: ['france', 'francia', 'fr'] },
  hdf: { id: 'FR', names: ['france', 'francia', 'fr'] },
  gest: { id: 'FR', names: ['france', 'francia', 'fr'] },
  mad: { id: 'ES', names: ['españa', 'espagne', 'spain', 'es'] },
  bcn: { id: 'ES', names: ['españa', 'espagne', 'spain', 'es'] },
  sur_nor: { id: 'ES', names: ['españa', 'espagne', 'spain', 'es'] },
  de_by: { id: 'DE', names: ['germany', 'allemagne', 'alemania', 'deutschland', 'de'] },
  de_nrw: { id: 'DE', names: ['germany', 'allemagne', 'alemania', 'deutschland', 'de'] },
  de_bln: { id: 'DE', names: ['germany', 'allemagne', 'alemania', 'deutschland', 'de'] },
  be_wal: { id: 'BE', names: ['belgium', 'belgique', 'bélgica', 'be'] },
  be_vla: { id: 'BE', names: ['belgium', 'belgique', 'bélgica', 'be'] },
  nl_rand: { id: 'NL', names: ['netherlands', 'pays-bas', 'países bajos', 'nl', 'holland'] },
  nl_prov: { id: 'NL', names: ['netherlands', 'pays-bas', 'países bajos', 'nl', 'holland'] },
  ch_rom: { id: 'CH', names: ['switzerland', 'suisse', 'suiza', 'schweiz', 'ch'] },
  ch_deutsch: { id: 'CH', names: ['switzerland', 'suisse', 'suiza', 'schweiz', 'ch'] },
  lux: { id: 'LUX', names: ['luxembourg', 'luxemburgo', 'lux'] }
};

export const regionKeywordsMap: Record<ActiveTabRegion, string[]> = {
  idf: ['idf', 'île-de-france', 'ile de france', 'paris'],
  aura: ['aura', 'auvergne-rhône-alpes', 'auvergne', 'rhône-alpes', 'lyon'],
  paca: ['paca', 'provence-alpes-côte d\'azur', 'provence', 'alpes', 'côte d\'azur', 'marseille', 'nice', 'toulon', 'saint-raphaël', 'aix-en-provence', 'sophia antipolis'],
  norm: ['norm', 'normandie', 'rouen', 'caen', 'le havre'],
  hdf: ['hdf', 'hauts-de-france', 'lille'],
  gest: ['gest', 'grand est', 'strasbourg', 'metz', 'nancy'],
  mad: ['mad', 'madrid', 'centro'],
  bcn: ['bcn', 'barcelona', 'cataluña', 'catalunya', 'valencia', 'levante'],
  sur_nor: ['sur_nor', 'andalucía', 'andalucia', 'sevilla', 'bilbao', 'vigo', 'galicia', 'norte', 'sur'],
  de_by: ['de_by', 'bayern', 'bavaria', 'baden-württemberg', 'münchen', 'munich', 'stuttgart'],
  de_nrw: ['de_nrw', 'nrw', 'nordrhein-westfalen', 'hessen', 'köln', 'cologne', 'düsseldorf', 'frankfurt'],
  de_bln: ['de_bln', 'berlin', 'hamburg', 'leipzig'],
  be_wal: ['be_wal', 'bruxelles', 'brussels', 'wallonie', 'wallonia', 'namur', 'liège'],
  be_vla: ['be_vla', 'flanders', 'vlaanderen', 'ghent', 'antwerpen', 'antwerp', 'kortrijk'],
  nl_rand: ['nl_rand', 'randstad', 'amsterdam', 'utrecht', 'rotterdam', 'delft'],
  nl_prov: ['nl_prov', 'brabant', 'eindhoven', 'arnhem', 'groningen'],
  ch_rom: ['ch_rom', 'romandie', 'genève', 'geneva', 'lausanne'],
  ch_deutsch: ['ch_deutsch', 'deutschschweiz', 'zürich', 'zurich', 'bern'],
  lux: ['lux', 'luxembourg', 'luxemburgo']
};

export const directoryData: Record<ActiveTabRegion, { header: string; focus: string; dotColor: string; items: PartnerCompany[] }> = {
  idf: {
    header: 'Île-de-France — Paris / Région capitale',
    focus: 'Grandes comptes · ECM · SAP / ERP',
    dotColor: '#2563eb',
    items: [
      { 
        avatar: 'Xe', 
        name: 'Xelians', 
        city: 'Paris', 
        spec: 'Archivage physique & numérique · Dématérialisation globale', 
        badge: 'Documatch Gold',
        matchScore: 96,
        countries: ['Francia', 'Bélgica', 'Luxemburgo'],
        solutions: ['DocuWare', 'Hyland', 'Microsoft 365', 'Zeendoc'],
        specializations: ['GED', 'Archivage légal', 'IA Documentaire', 'Facturation électronique PDP'],
        sectors: ['Industrie', 'Santé', 'Secteur Public', 'Banque & Assurance'],
        projectSizes: ['20–200 utilisateurs', '200–2.000 utilisateurs', '+2.000 utilisateurs'],
        languages: ['Français', 'Anglais'],
        rating: 4.9,
        reviewsCount: 54
      },
      { 
        avatar: 'Sy', 
        name: 'Synapture', 
        city: 'Paris', 
        spec: 'ECM enterprise · grands comptes & gouvernance', 
        badge: 'ECM Partner',
        matchScore: 94,
        countries: ['Francia', 'Bélgica', 'Suiza'],
        solutions: ['DocuWare', 'M-Files', 'OpenText'],
        specializations: ['GED Enterprise', 'Workflow BPM', 'IA & Captura OCR'],
        sectors: ['Banque', 'Industrie', 'Services'],
        projectSizes: ['200–2.000 utilisateurs', '+2.000 utilisateurs'],
        languages: ['Français', 'Anglais']
      },
      { 
        avatar: 'Ar', 
        name: 'Arondor', 
        city: 'Paris', 
        spec: 'ECM enterprise · Intégration SAP & OpenText', 
        badge: 'SAP + ECM',
        matchScore: 95,
        countries: ['Francia', 'Luxemburgo'],
        solutions: ['OpenText', 'SAP S/4HANA', 'Alfresco'],
        specializations: ['Archivage SAP', 'Gouvernance de contenu', 'Facturation PDP'],
        sectors: ['Industrie', 'Énergie', 'Secteur Public'],
        projectSizes: ['200–2.000 utilisateurs', '+2.000 utilisateurs'],
        languages: ['Français', 'Anglais']
      },
      { avatar: 'DD', name: 'DataDocs', city: 'Paris', spec: 'GED · gestion documentaire & workflows PME', badge: 'GED', matchScore: 91 },
      { avatar: 'Ef', name: 'Efalia', city: 'Paris', spec: 'GED secteur public et privé & parapheur électronique', badge: 'GED Public', matchScore: 93 },
      { avatar: 'Ev', name: 'Everteam', city: 'Paris', spec: 'Content management & IA documentaire', badge: 'IA + ECM', matchScore: 94 },
      { avatar: 'Ne', name: 'Neopost IT', city: 'Paris', spec: 'Dématérialisation des factures fournisseurs', badge: 'Factures PDP', matchScore: 90 },
      { avatar: 'SA', name: 'Spark Archives', city: 'Paris', spec: 'Archivage physique et numérique de confiance SAE', badge: 'SAE Certifié', matchScore: 92 },
      { avatar: 'DS', name: 'DocuSign Partner FR', city: 'Paris', spec: 'Solutions de signature électronique avancée eIDAS', badge: 'e-Signature', matchScore: 91 },
      { avatar: 'Ys', name: 'Yousign Partner', city: 'Paris', spec: 'Intégration d\'API de signature sécurisée', badge: 'API Sign', matchScore: 89 }
    ]
  },
  aura: {
    header: 'Auvergne-Rhône-Alpes — Lyon / Région industrielle',
    focus: 'DocuWare · Sage · Industrie / ETI',
    dotColor: '#16a34a',
    items: [
      { avatar: 'Al', name: 'Altexence', city: 'Lyon', spec: 'DocuWare partner · ERP Sage', badge: 'DocuWare Platinum', matchScore: 95, countries: ['Francia', 'Suiza'], solutions: ['DocuWare', 'Sage 100/200', 'Microsoft 365'] },
      { avatar: 'Eu', name: 'Eukles / Cegedim', city: 'Lyon', spec: 'Écosystème GED PME & Santé', badge: 'GED PME', matchScore: 91 },
      { avatar: 'At', name: 'Alteca', city: 'Lyon', spec: 'Intégration SI · workflows documentaires', badge: 'Workflows', matchScore: 89 },
      { avatar: 'Ce', name: 'Cegid Partner', city: 'Lyon', spec: 'ERP cloud, finance et ressources humaines', badge: 'ERP Cloud', matchScore: 93 },
      { avatar: 'Ax', name: 'Axellience', city: 'Lyon', spec: 'BPM & modélisation des processus métiers', badge: 'BPM', matchScore: 90 },
      { avatar: 'HG', name: 'Hardis Group', city: 'Lyon', spec: 'Intégration ERP & solutions logistiques', badge: 'ERP + Logistique', matchScore: 92 },
      { avatar: 'Sw', name: 'Sword Lyon', city: 'Lyon', spec: 'Gestion de contenu et GED d\'entreprise', badge: 'GED Enterprise', matchScore: 94 },
      { avatar: 'Vi', name: 'Visiativ', city: 'Lyon', spec: 'Solutions PLM & GED industrielle Dassault', badge: 'PLM + GED', matchScore: 95 },
      { avatar: 'Di', name: 'Digitech', city: 'Lyon', spec: 'Dématérialisation état civil et secteur public', badge: 'Public GED', matchScore: 93 },
      { avatar: 'DS', name: 'Dimo Software', city: 'Lyon', spec: 'Gestion des notes de frais & connecteurs GED', badge: 'GED + RH', matchScore: 91 }
    ]
  },
  paca: {
    header: "Provence-Alpes-Côte d\'Azur — Sud / PACA",
    focus: 'PME · Secteur public · Digitalisation terrain',
    dotColor: '#ca8a04',
    items: [
      { 
        avatar: 'SC', 
        name: 'SCO Consulting', 
        city: 'Saint-Raphaël', 
        spec: 'GED · digitalisation terrain & Zeendoc', 
        badge: 'Zeendoc Elite',
        matchScore: 96,
        rating: 4.9,
        reviewsCount: 41,
        countries: ['Francia', 'Mónaco'],
        solutions: ['Zeendoc', 'DocuWare', 'Microsoft 365'],
        specializations: ['GED PME', 'Dématérialisation factures', 'Workflows nomades'],
        sectors: ['BTP', 'Assurance', 'Commerce & Services'],
        projectSizes: ['20–200 utilisateurs'],
        languages: ['Français', 'Anglais'],
        testimonials: [
          {
            author: 'Adrien G.',
            role: "Gérant, Cabinet d\'Assurances (Saint-Raphaël)",
            text: "Excellent accompagnement dans notre transition numérique avec Zeendoc. L'équipe de SCO Consulting est très professionnelle, réactive et toujours de bon conseil."
          }
        ]
      },
      { avatar: 'Sm', name: 'Smile PACA', city: 'PACA', spec: 'Open source ECM · Alfresco · Nuxeo', badge: 'Open Source', matchScore: 93 },
      { avatar: 'KG', name: 'Klee Group Sud', city: 'PACA', spec: 'Intégration SI · GED', badge: 'SI + GED', matchScore: 91 },
      { avatar: 'GP', name: 'Groupe Proxiel', city: 'PACA', spec: 'Digitalisation · ERP · GED', badge: 'ERP + GED', matchScore: 90 },
      { avatar: 'AP', name: 'Aix-en-Provence GED', city: 'Aix-en-Provence', spec: 'Workflows dématérialisés régionaux', badge: 'GED', matchScore: 88 },
      { avatar: 'SD', name: 'Sophia Doc Services', city: 'Sophia Antipolis', spec: 'Cloud GED consulting et architecture', badge: 'Cloud GED', matchScore: 92 },
      { avatar: 'AS', name: 'Azur Systems', city: 'Marseille', spec: 'ERP intégration PME et gestion commerciale', badge: 'ERP PME', matchScore: 89 },
      { avatar: 'RI', name: 'Riviera Informatique', city: 'Nice', spec: 'Solutions logicielles de gestion intégrée', badge: 'Gestion', matchScore: 87 },
      { avatar: 'VD', name: 'Var Démat', city: 'Toulon', spec: 'Accompagnement GED et numérisation', badge: 'Démat', matchScore: 88 },
      { avatar: 'CD', name: 'Corsica Digital', city: 'Ajaccio', spec: 'Solutions GED locales & Signature électronique', badge: 'GED + Sign', matchScore: 89 }
    ]
  },
  norm: {
    header: 'Normandie / Nord-Ouest',
    focus: 'ERP · PME · Workflows simples',
    dotColor: '#ea580c',
    items: [
      { 
        avatar: 'GD', 
        name: 'GDN Solutions (Zeendoc Normandie)', 
        city: 'Saint-Lô / Rouen', 
        spec: 'Intégration Zeendoc · ERP & GED Normandie · Dématérialisation PME', 
        badge: 'Zeendoc Gold', 
        matchScore: 95,
        rating: 4.8,
        reviewsCount: 34,
        countries: ['Francia'],
        solutions: ['Zeendoc', 'Sage 100', 'Odoo', 'Microsoft 365'],
        specializations: ['Intégration Zeendoc', 'GED Normandie', 'Dématérialisation factures PDP', 'Workflows PME'],
        sectors: ['Industrie', 'Agroalimentaire', 'Services', 'BTP'],
        projectSizes: ['20–200 utilisateurs', '200–2.000 utilisateurs'],
        languages: ['Français', 'Anglais'],
        testimonials: [
          {
            author: 'Matthieu B.',
            role: 'Directeur Financier, Agro Normandie (Rouen)',
            text: "Excellente mise en place de Zeendoc par l'équipe GDN. Gain de temps considérable sur la gestion documentaire et le traitement automatique de nos factures."
          }
        ]
      },
      { avatar: 'Nu', name: 'Numen / Doxtreem', city: 'Normandie', spec: 'Écosystème intégrateurs ECM', badge: 'ECM', matchScore: 92 },
      { avatar: 'Ax', name: 'Axido', city: 'Normandie', spec: 'Small ECM · intégrateurs régionaux', badge: 'ECM', matchScore: 90 },
      { avatar: 'In', name: 'Infologic', city: 'Normandie', spec: 'ERP proche · GED', badge: 'ERP + GED', matchScore: 91 },
      { avatar: 'RG', name: 'Rouen GED Conseils', city: 'Rouen', spec: 'Audit et transition numérique documentaire', badge: 'Conseil GED', matchScore: 88 },
      { avatar: 'CD', name: 'Caen Digital', city: 'Caen', spec: 'Intégration ERP Odoo et DMS connecté', badge: 'Odoo + GED', matchScore: 89 },
      { avatar: 'MD', name: 'Manche Démat', city: 'Cherbourg', spec: 'Dématérialisation factures et bulletins RH', badge: 'Factures', matchScore: 87 },
      { avatar: 'SW', name: 'Seine Workflows', city: 'Le Havre', spec: 'Automatisation des processus de transport', badge: 'Workflows', matchScore: 88 },
      { avatar: 'NS', name: 'Normandie Systèmes', city: 'Rouen', spec: 'Infrastructure réseaux, cloud et GED', badge: 'IT + GED', matchScore: 89 },
      { avatar: 'CG', name: 'Calvados Gestion', city: 'Bayeux', spec: 'Logiciels de gestion et archivage PME', badge: 'Gestion', matchScore: 87 }
    ]
  },
  hdf: {
    header: 'Hauts-de-France — Lille / Industrie + Retail',
    focus: 'Grandes intégrations · Retail · ERP',
    dotColor: '#dc2626',
    items: [
      { avatar: 'IN', name: 'Inetum Nord', city: 'Lille', spec: 'SAP · ECM · BPM', badge: 'SAP + ECM', matchScore: 94 },
      { avatar: 'SL', name: 'Smile Lille', city: 'Lille', spec: 'ECM open source · Alfresco', badge: 'Open Source', matchScore: 92 },
      { avatar: 'De', name: 'Devoteam Nord', city: 'Lille', spec: 'GED · automation', badge: 'Automation', matchScore: 93 },
      { avatar: 'SQ', name: 'SQLI Lille', city: 'Lille', spec: 'Intégration SI · documents', badge: 'SI + Docs', matchScore: 91 },
      { avatar: 'NL', name: 'Norlink IT', city: 'Lille', spec: 'Solutions GED collaboratives et intranets', badge: 'GED Collab', matchScore: 89 },
      { avatar: 'FD', name: 'Flandres Démat', city: 'Dunkerque', spec: 'Numérisation haute vitesse et GED de masse', badge: 'Numérisation', matchScore: 90 },
      { avatar: 'AC', name: 'Amiens Cloud Solutions', city: 'Amiens', spec: 'ERP Odoo complet et GED modulaire', badge: 'Odoo ERP', matchScore: 88 },
      { avatar: 'AW', name: 'Arras Workflows', city: 'Arras', spec: 'BPM & automatisation industrielle', badge: 'BPM', matchScore: 89 },
      { avatar: 'LD', name: 'Lille Doc Intelligence', city: 'Lille', spec: 'IA documentaire et classement intelligent', badge: 'AI Doc', matchScore: 93 },
      { avatar: 'OD', name: 'Opale Digital', city: 'Calais', spec: 'Intégration Zeendoc pour artisans et PME', badge: 'Zeendoc', matchScore: 88 }
    ]
  },
  gest: {
    header: 'Grand Est — Strasbourg / Metz / Nancy',
    focus: 'ERP · Industrie · Administrations',
    dotColor: '#7c3aed',
    items: [
      { avatar: 'SS', name: 'Sopra Steria Grand Est', city: 'Grand Est', spec: 'SAP · ECM · transformation digitale', badge: 'SAP + ECM', matchScore: 95 },
      { avatar: 'OC', name: 'OCI Informatique', city: 'Grand Est', spec: 'ERP · GED · intégration', badge: 'ERP + GED', matchScore: 92 },
      { avatar: 'Eq', name: 'Equadex', city: 'Grand Est', spec: 'Intégrateurs locaux GED', badge: 'GED', matchScore: 89 },
      { avatar: 'AG', name: 'Axians Grand Est', city: 'Grand Est', spec: 'VINCI digital · ERP · ECM', badge: 'ERP + ECM', matchScore: 93 },
      { avatar: 'EG', name: 'Elsass GED', city: 'Strasbourg', spec: 'Intégration DocuWare régionale premium', badge: 'DocuWare', matchScore: 94 },
      { avatar: 'LD', name: 'Lorraine Démat', city: 'Nancy', spec: 'Gestion des factures et validation dématérialisée', badge: 'Factures', matchScore: 88 },
      { avatar: 'RP', name: 'Reims Processus', city: 'Reims', spec: 'Automatisation des flux administratifs', badge: 'Processus', matchScore: 89 },
      { avatar: 'MG', name: 'Mulhouse Gestion', city: 'Mulhouse', spec: 'Intégration ERP Sage et solutions GED', badge: 'Sage ERP', matchScore: 90 },
      { avatar: 'VD', name: 'Vosges Digital', city: 'Épinal', spec: 'Archivage numérique et conformité légale', badge: 'Archivage', matchScore: 87 },
      { avatar: 'AI', name: 'Ardennes IT', city: 'Charleville', spec: 'Solutions GED PME et travail collaboratif', badge: 'GED PME', matchScore: 88 }
    ]
  },
  mad: {
    header: 'Madrid & Centro — ECM / ERP / Core',
    focus: 'Grandes cuentas · IBM FileNet · SAP · ECM · DocuWare',
    dotColor: '#2563eb',
    items: [
      { avatar: 'Vi', name: 'Viewnext', city: 'Madrid', spec: 'IBM FileNet · ECM enterprise', badge: 'IBM ECM', matchScore: 95, countries: ['España', 'Portugal'], solutions: ['IBM FileNet', 'SAP S/4HANA', 'Microsoft 365'] },
      { avatar: 'IE', name: 'Inetum España', city: 'Madrid', spec: 'SAP · ECM · BPM', badge: 'SAP + ECM', matchScore: 94 },
      { avatar: 'Sn', name: 'Sngular', city: 'Madrid', spec: 'Integración SI · workflows documentales', badge: 'Workflows', matchScore: 93 },
      { avatar: 'IM', name: 'Indra / Minsait', city: 'Madrid', spec: 'Grandes cuentas GED, ERP y administración pública', badge: 'Minsait GED', matchScore: 96 },
      { avatar: 'DE', name: 'DocuWare España', city: 'Madrid', spec: 'Distribuidor e integrador oficial de DocuWare', badge: 'DocuWare Official', matchScore: 97, countries: ['España', 'Portugal'], solutions: ['DocuWare', 'Microsoft 365', 'Sage'] },
      { avatar: 'AI', name: 'Alhambra IT', city: 'Madrid', spec: 'Integración de servicios cloud híbridos y GED', badge: 'Cloud + GED', matchScore: 91 },
      { avatar: 'Ib', name: 'Ibermática', city: 'Madrid', spec: 'Consultoría ERP SAP, Microsoft y gestión documental', badge: 'SAP + GED', matchScore: 93 },
      { avatar: 'IZ', name: 'Izertis Madrid', city: 'Madrid', spec: 'Automatización inteligente RPA y firma digital', badge: 'RPA + Firma', matchScore: 92 },
      { avatar: 'SS', name: 'Semantic Systems', city: 'Madrid', spec: 'ERP industrial y digitalización de procesos', badge: 'ERP + GED', matchScore: 90 },
      { avatar: 'TK', name: 'Teknei', city: 'Madrid', spec: 'Gestión documental y seguridad Blockchain', badge: 'GED + Security', matchScore: 91 }
    ]
  },
  bcn: {
    header: 'Cataluña & Levante — Barcelona & Valencia',
    focus: 'OpenText · DocuWare · Automation · Odoo ERP · Sage',
    dotColor: '#16a34a',
    items: [
      { avatar: 'SE', name: 'SEIDOR', city: 'Barcelona', spec: 'SAP · OpenText · DocuWare', badge: 'SEIDOR Platinum', matchScore: 97, countries: ['España', 'Andorra', 'Portugal'], solutions: ['DocuWare', 'OpenText', 'SAP S/4HANA'] },
      { avatar: 'VA', name: 'VASS', city: 'Barcelona', spec: 'Automation · Enterprise ECM', badge: 'ECM Enterprise', matchScore: 94 },
      { avatar: 'AB', name: 'Altia Barcelona', city: 'Barcelona', spec: 'GED para el sector público y sanidad', badge: 'Sector Público', matchScore: 92 },
      { avatar: 'SO', name: 'Seidor Opentext', city: 'Barcelona', spec: 'Soluciones enterprise de gestión documental', badge: 'OpenText Gold', matchScore: 96 },
      { avatar: 'OB', name: 'Oesia Barcelona', city: 'Barcelona', spec: 'Transformación digital y GED en industria', badge: 'GED Enterprise', matchScore: 91 },
      { avatar: 'ST', name: 'Stratesys', city: 'Barcelona', spec: 'Especialista SAP S/4HANA & OpenText ECM', badge: 'SAP OpenText', matchScore: 95 },
      { avatar: 'NL', name: 'Nunsys Levante', city: 'Valencia', spec: 'Implantación ERP Odoo, Sage 200 y GED', badge: 'Sage + Odoo', matchScore: 92 },
      { avatar: 'ID', name: 'Infordisa', city: 'Tarragona', spec: 'Servicios gestionados y soluciones GED PME', badge: 'GED PME', matchScore: 89 },
      { avatar: 'IF', name: 'IFR Group', city: 'Lleida', spec: 'Microsoft Dynamics 365 y archivo digital', badge: 'Dynamics 365', matchScore: 91 },
      { avatar: 'AT', name: 'ABAST', city: 'Barcelona', spec: 'Infraestructura cloud y gestión documental', badge: 'Cloud GED', matchScore: 90 }
    ]
  },
  sur_nor: {
    header: 'Andalucía, Norte & Sur — Sevilla, Bilbao & Málaga',
    focus: 'Ayesa · Zucchetti · LKS Next · Factura electrónica & RPA',
    dotColor: '#ea580c',
    items: [
      { avatar: 'Ay', name: 'Ayesa', city: 'Sevilla', spec: 'Digitalización · integración ERP y sector público', badge: 'Ayesa Digital', matchScore: 96 },
      { avatar: 'SI', name: 'Seville Integraciones', city: 'Sevilla', spec: 'ERP Sage y automatización de facturas', badge: 'Sage + Workflows', matchScore: 89 },
      { avatar: 'GS', name: 'Galdón Software', city: 'Granada', spec: 'ERP de desarrollo propio con GED integrada', badge: 'ERP + GED', matchScore: 90 },
      { avatar: 'SD', name: 'Solutia IT', city: 'Málaga', spec: 'Consultoría de digitalización y firma electrónica', badge: 'Firma + GED', matchScore: 91 },
      { avatar: 'LK', name: 'LKS Next', city: 'Bilbao', spec: 'Consultoría de gestión ERP y GED industrial', badge: 'ERP Industrial', matchScore: 94 },
      { avatar: 'ZC', name: 'Zucchetti España', city: 'Bilbao', spec: 'Software de gestión empresarial, HR y GED', badge: 'Zucchetti ERP', matchScore: 95 },
      { avatar: 'NS', name: 'Nunsys Sur', city: 'Sevilla', spec: 'Soluciones integrales de gestión y software DMS', badge: 'ERP + DMS', matchScore: 91 },
      { avatar: 'SR', name: 'Sarenet', city: 'San Sebastián', spec: 'Cloud privado seguro y gestión documental', badge: 'Cloud Security', matchScore: 90 },
      { avatar: 'VS', name: 'Versia', city: 'Bilbao', spec: 'Automatización inteligente y captura OCR', badge: 'RPA + OCR', matchScore: 92 },
      { avatar: 'GT', name: 'Guadaltel', city: 'Sevilla', spec: 'Administración electrónica y archivo seguro', badge: 'e-Admin', matchScore: 91 }
    ]
  },
  de_by: {
    header: 'Germany — Bayern & Baden-Württemberg (München / Stuttgart)',
    focus: 'DocuWare GmbH · ELO Digital · d.velop · Kendox · DATAGROUP',
    dotColor: '#1d4ed8',
    items: [
      { avatar: 'DW', name: 'DocuWare GmbH', city: 'Germering', spec: 'HQ DocuWare platform & Enterprise Cloud DMS', badge: 'DocuWare HQ', matchScore: 98, countries: ['Alemania', 'Austria', 'Suiza'], solutions: ['DocuWare', 'Microsoft 365', 'SAP S/4HANA'] },
      { avatar: 'EL', name: 'ELO Digital Office', city: 'Stuttgart', spec: 'ELO ECM Suite for SMBs & Enterprise', badge: 'ELO ECM HQ', matchScore: 97, countries: ['Alemania', 'Austria', 'Suiza'], solutions: ['ELO ECM', 'SAP S/4HANA', 'Microsoft 365'] },
      { avatar: 'dV', name: 'd.velop Süd', city: 'München', spec: 'd.velop ECM platform & partner network', badge: 'd.velop', matchScore: 95 },
      { avatar: 'AL', name: 'Allgeier SE', city: 'München', spec: 'Enterprise Software, Compliance & ECM', badge: 'ECM Enterprise', matchScore: 94 },
      { avatar: 'BM', name: 'BORM Informatik', city: 'Baden-Württemberg', spec: 'Industry ERP & Document Automation', badge: 'ERP + DMS', matchScore: 91 },
      { avatar: 'KD', name: 'Kendox AG', city: 'Oberriet', spec: 'Cloud document management and compliance', badge: 'Kendox', matchScore: 92 },
      { avatar: 'DG', name: 'DATAGROUP', city: 'Stuttgart', spec: 'Full-service IT & Cloud Document Services', badge: 'Managed IT', matchScore: 93 },
      { avatar: 'CN', name: 'CENIT', city: 'Stuttgart', spec: 'PLM & Enterprise Document Management', badge: 'PLM + ECM', matchScore: 92 },
      { avatar: 'IT', name: 'IT-Informatik', city: 'Ulm', spec: 'SAP S/4HANA & ELO DMS Integration', badge: 'SAP + ELO', matchScore: 91 },
      { avatar: 'AX', name: 'Axians Germany', city: 'München', spec: 'VINCI Energies IT & Enterprise ECM', badge: 'VINCI ECM', matchScore: 93 }
    ]
  },
  de_nrw: {
    header: 'Germany — NRW & Hessen (Frankfurt / Düsseldorf / Köln)',
    focus: 'SER Group Doxis · Ceyoniq · Easy Software · Windream · Bechtle',
    dotColor: '#2563eb',
    items: [
      { 
        avatar: 'SG', 
        name: 'SER Group (Doxis)', 
        city: 'Bonn', 
        spec: 'AI-powered Enterprise ECM platform & Content Intelligence', 
        badge: 'Doxis HQ',
        matchScore: 98,
        rating: 4.9,
        reviewsCount: 48,
        countries: ['Alemania', 'Francia', 'Reino Unido'],
        solutions: ['SER Group Doxis', 'SAP S/4HANA', 'Microsoft 365'],
        testimonials: [
          {
            author: 'Dr. Michael Wagner',
            role: 'Director of Enterprise Content Management, Allianz',
            text: 'Doxis has transformed our document intelligence workflows globally. The AI-powered extraction has reduced processing times by 75%.'
          }
        ]
      },
      { avatar: 'Cy', name: 'Ceyoniq Technology', city: 'Bielefeld', spec: 'nscale ECM Suite & e-Archiving', badge: 'nscale', matchScore: 94 },
      { avatar: 'EA', name: 'Easy Software AG', city: 'Mülheim', spec: 'ERP & HR document management integration', badge: 'Easy Software', matchScore: 93 },
      { avatar: 'WG', name: 'Windream GmbH', city: 'Bochum', spec: 'OS integrated ECM and DMS systems', badge: 'Windream', matchScore: 92 },
      { avatar: 'BC', name: 'Bechtle Systemhaus', city: 'Frankfurt', spec: 'Enterprise Cloud & DMS Consulting', badge: 'Cloud DMS', matchScore: 95 },
      { avatar: 'CC', name: 'Cancom Düsseldorf', city: 'Düsseldorf', spec: 'Digital Workplace & ECM Solutions', badge: 'Workplace', matchScore: 92 },
      { avatar: 'SV', name: 'SVA Systemvertrieb', city: 'Wiesbaden', spec: 'Enterprise IT & Content Archiving', badge: 'SVA IT', matchScore: 91 },
      { avatar: 'CP', name: 'Computacenter DE', city: 'Ratingen', spec: 'Global IT & Enterprise Content Services', badge: 'Computacenter', matchScore: 93 },
      { avatar: 'MT', name: 'Materna', city: 'Dortmund', spec: 'Public Sector & Enterprise ECM Solutions', badge: 'Public ECM', matchScore: 92 },
      { avatar: 'RP', name: 'Reply Germany', city: 'Köln', spec: 'Digital Transformation & Cloud DMS', badge: 'Cloud Reply', matchScore: 91 }
    ]
  },
  de_bln: {
    header: 'Germany — Berlin, Nord & Ost (Berlin / Hamburg / Leipzig)',
    focus: 'OPTIMAL SYSTEMS · Amagno · Cosmo Consult · T-Systems',
    dotColor: '#0284c7',
    items: [
      { avatar: 'OS', name: 'OPTIMAL SYSTEMS', city: 'Berlin', spec: 'enaio Enterprise ECM Platform', badge: 'enaio HQ', matchScore: 96 },
      { avatar: 'AM', name: 'Amagno', city: 'Oldenburg', spec: 'All-in-one digital file management suite', badge: 'Amagno', matchScore: 92 },
      { avatar: 'CC', name: 'Cosmo Consult', city: 'Berlin', spec: 'Microsoft Dynamics 365 & DMS Partner', badge: 'Dynamics DMS', matchScore: 94 },
      { avatar: 'SY', name: 'Sycor', city: 'Göttingen', spec: 'SAP & Microsoft Document Solutions', badge: 'SAP + MS', matchScore: 91 },
      { avatar: 'AS', name: 'Arvato Systems', city: 'Berlin', spec: 'Cloud Content & Media Asset Management', badge: 'Arvato ECM', matchScore: 93 },
      { avatar: 'TS', name: 'T-Systems', city: 'Berlin', spec: 'Telekom Enterprise Content & Secure Cloud', badge: 'T-Systems', matchScore: 96 },
      { avatar: 'DN', name: 'DATAGROUP Nord', city: 'Hamburg', spec: 'Managed Document & Archiving Services', badge: 'Managed DMS', matchScore: 90 },
      { avatar: 'CG', name: 'CGI Germany', city: 'Berlin', spec: 'Enterprise IT Consulting & ECM', badge: 'CGI ECM', matchScore: 92 },
      { avatar: 'AD', name: 'adesso SE', city: 'Berlin', spec: 'IT Consulting, BPM & Document Automation', badge: 'adesso BPM', matchScore: 94 },
      { avatar: 'GS', name: 'GISA', city: 'Halle', spec: 'Utility & Public Sector ECM Solutions', badge: 'GISA ECM', matchScore: 90 }
    ]
  },
  be_wal: {
    header: 'Belgique — Bruxelles & Wallonie (Bruxelles / Namur / Liège)',
    focus: 'Inetum · NRB · Smile · Easi · Wallonie Démat · Telindus',
    dotColor: '#d97706',
    items: [
      { avatar: 'IB', name: 'Inetum Belgium', city: 'Bruxelles', spec: 'ECM · BPM · Integration', badge: 'ECM + BPM', matchScore: 95 },
      { avatar: 'NR', name: 'NRB Group', city: 'Liège', spec: 'Secteur public & Enterprise GED', badge: 'GED Public', matchScore: 94 },
      { avatar: 'SB', name: 'Smile Belgium', city: 'Bruxelles', spec: 'Alfresco · Nuxeo · Open Source ECM', badge: 'Open Source', matchScore: 92 },
      { avatar: 'EA', name: 'Easi', city: 'Nivelles', spec: 'CRM, ERP and integrated document management', badge: 'Easi DMS', matchScore: 93 },
      { avatar: 'WD', name: 'Wallonie Démat', city: 'Namur', spec: 'Intégration de GED et dématérialisation régionale', badge: 'GED Wallonie', matchScore: 90 },
      { avatar: 'NS', name: 'NSI IT Software', city: 'Liège', spec: 'Logiciels ERP et intégration GED PME', badge: 'ERP + GED', matchScore: 91 },
      { avatar: 'TL', name: 'Telindus Belgium', city: 'Bruxelles', spec: 'Services Cloud sécurisés & coffre-fort numérique', badge: 'Cloud Secure', matchScore: 92 },
      { avatar: 'BN', name: 'BNC Consulting', city: 'Bruxelles', spec: 'Gouvernance de l\'information & Stratégie GED', badge: 'Conseil GED', matchScore: 89 },
      { avatar: 'MS', name: 'Micros Solutions', city: 'Nivelles', spec: 'Digitalisation des documents PME', badge: 'GED PME', matchScore: 88 },
      { avatar: 'NN', name: 'NSI Namur', city: 'Namur', spec: 'Solutions GED pour les administrations publiques', badge: 'Admin GED', matchScore: 90 },
      { avatar: 'CV', name: 'Cevi', city: 'Bruxelles', spec: 'Logiciels de gestion publique et archives', badge: 'Public Software', matchScore: 89 },
      { avatar: 'SA', name: 'SystemAT', city: 'Mons', spec: 'Gestion documentaire et numérisation', badge: 'Numérisation', matchScore: 87 },
      { avatar: 'DP', name: 'Digipolis', city: 'Bruxelles', spec: 'Smart City & workflows administratifs', badge: 'Smart City', matchScore: 91 },
      { avatar: 'CD', name: 'Civadis', city: 'Namur', spec: 'ERP & GED pour communes et CPAS', badge: 'Civadis ERP', matchScore: 90 },
      { avatar: 'SM', name: 'Smals', city: 'Bruxelles', spec: 'Gestion documentaire de la santé publique', badge: 'Health ECM', matchScore: 93 }
    ]
  },
  be_vla: {
    header: 'Belgique — Flanders & Antwerpen (Ghent / Antwerpen / Kortrijk)',
    focus: 'Delaware · Cegeka · Cronos · RealDolmen · Tobania',
    dotColor: '#b45309',
    items: [
      { avatar: 'De', name: 'Delaware', city: 'Kortrijk', spec: 'SAP · OpenText · ECM enterprise', badge: 'Delaware Platinum', matchScore: 97, countries: ['Bélgica', 'Países Bajos', 'Francia'], solutions: ['OpenText', 'SAP S/4HANA', 'DocuWare'] },
      { avatar: 'Ce', name: 'Cegeka', city: 'Hasselt', spec: 'ERP · document workflows', badge: 'ERP + DMS', matchScore: 95 },
      { avatar: 'CG', name: 'Cronos Group', city: 'Kontich', spec: 'Écosystème digital · Cloud ECM', badge: 'Digital', matchScore: 94 },
      { avatar: 'RD', name: 'RealDolmen', city: 'Ghent', spec: 'Microsoft and SAP DMS solutions integration', badge: 'DMS Microsoft', matchScore: 93 },
      { avatar: 'FD', name: 'Flanders Docu', city: 'Antwerpen', spec: 'DocuWare and ELO enterprise partner', badge: 'DocuWare', matchScore: 92 },
      { avatar: 'OB', name: 'Ordina Belgium', city: 'Mechelen', spec: 'Enterprise digital workplaces & Content Services', badge: 'Workplace', matchScore: 91 },
      { avatar: 'TB', name: 'Tobania', city: 'Strombeek-Bever', spec: 'Business IT Services & Document Automation', badge: 'Automation', matchScore: 90 },
      { avatar: 'VR', name: 'VanRoey', city: 'Turnhout', spec: 'Managed IT & Cloud Document Storage', badge: 'Managed Cloud', matchScore: 89 },
      { avatar: 'SV', name: 'Savaco', city: 'Kortrijk', spec: 'IT Infrastructure & CAD/GED Integration', badge: 'CAD + GED', matchScore: 88 },
      { avatar: 'RG', name: 'Realdolmen Ghent', city: 'Ghent', spec: 'Microsoft SharePoint & Power Automate Workflows', badge: 'Power Platform', matchScore: 92 }
    ]
  },
  nl_rand: {
    header: 'Netherlands — Randstad (Amsterdam / Utrecht / Rotterdam / Delft)',
    focus: 'Conclusion · ilionx · Axians · Ctac · Ricoh · Canon · ShareValue',
    dotColor: '#0369a1',
    items: [
      { avatar: 'Co', name: 'Conclusion', city: 'Utrecht', spec: 'Integration · ECM Enterprise', badge: 'ECM Leader', matchScore: 96 },
      { avatar: 'il', name: 'ilionx', city: 'Utrecht', spec: 'Digital workplace · Content Management', badge: 'Digital', matchScore: 93 },
      { avatar: 'AN', name: 'Axians NL', city: 'Utrecht', spec: 'VINCI digital · ERP · ECM', badge: 'ERP + ECM', matchScore: 94 },
      { avatar: 'Ct', name: 'Ctac', city: "'s-Hertogenbosch", spec: 'SAP S/4HANA · ECM Integration', badge: 'SAP + ECM', matchScore: 92 },
      { avatar: 'Ri', name: 'Ricoh Nederland', city: 'Amsterdam', spec: 'Document management · workflow automation', badge: 'Ricoh DMS', matchScore: 95 },
      { avatar: 'CB', name: 'Canon Business Services NL', city: 'Amsterdam', spec: 'Enterprise ECM · digitisation', badge: 'Canon ECM', matchScore: 94 },
      { avatar: 'SV', name: 'ShareValue', city: 'Rotterdam', spec: 'Microsoft SharePoint document systems', badge: 'SharePoint', matchScore: 90 },
      { avatar: 'DD', name: 'DocuDirect', city: 'Amsterdam', spec: 'Cloud-native digital workflow solutions', badge: 'Cloud DMS', matchScore: 89 },
      { avatar: 'FM', name: 'Fellowmind', city: 'Amsterdam', spec: 'Microsoft Dynamics 365 & SharePoint DMS', badge: 'Dynamics DMS', matchScore: 93 },
      { avatar: 'ON', name: 'Ordina NL', city: 'Nieuwegein', spec: 'Custom Software & Enterprise ECM', badge: 'Ordina ECM', matchScore: 92 },
      { avatar: 'SM', name: 'Simac', city: 'Ede', spec: 'Managed IT & Document Automation', badge: 'Simac IT', matchScore: 89 },
      { avatar: 'MC', name: 'Macaw', city: 'Hoofddorp', spec: 'Microsoft Cloud Solutions & Content Services', badge: 'MS Cloud', matchScore: 91 },
      { avatar: 'SG', name: 'Sogeti NL', city: 'Utrecht', spec: 'Capgemini Group Enterprise ECM Services', badge: 'Capgemini ECM', matchScore: 93 }
    ]
  },
  nl_prov: {
    header: 'Netherlands — Brabant & Noord (Eindhoven / Leusden / Delft / Gouda)',
    focus: 'Exact Partner · AFAS Suite · PinkRoccade · Centric · Habilis',
    dotColor: '#0284c7',
    items: [
      { avatar: 'EX', name: 'Exact Partner NL', city: 'Delft', spec: 'Integrated cloud ERP & DMS integration', badge: 'Exact ERP', matchScore: 93 },
      { avatar: 'AF', name: 'AFAS Software Partner', city: 'Leusden', spec: 'CRM + ERP + DMS software implementation', badge: 'AFAS Suite', matchScore: 95 },
      { avatar: 'PR', name: 'PinkRoccade', city: 'Apeldoorn', spec: 'Healthcare & Municipal ECM Software', badge: 'Healthcare ECM', matchScore: 91 },
      { avatar: 'CT', name: 'Centric', city: 'Gouda', spec: 'Public Sector & ERP Integration', badge: 'Centric ERP', matchScore: 92 },
      { avatar: 'HB', name: 'Habilis', city: 'Eindhoven', spec: 'Smart Document Process Management', badge: 'Process DMS', matchScore: 89 },
      { avatar: 'AZ', name: 'Axians Zaltbommel', city: 'Zaltbommel', spec: 'Industrial ERP & Document Management', badge: 'Industrial ERP', matchScore: 90 },
      { avatar: 'BT', name: 'Batenburg', city: 'Rotterdam', spec: 'Industrial Automation & Digital Workflows', badge: 'Industrial', matchScore: 88 },
      { avatar: 'BH', name: 'Broad Horizon', city: "'s-Hertogenbosch", spec: 'Microsoft Cloud & Document Security', badge: 'MS Security', matchScore: 91 },
      { avatar: 'CE', name: 'Ctac Eindhoven', city: 'Eindhoven', spec: 'Tech & Logistics ERP Solutions', badge: 'Logistics ERP', matchScore: 90 },
      { avatar: 'DN', name: 'Delta N', city: 'The Hague', spec: 'Cloud Architecture & Document Vaults', badge: 'Cloud Vault', matchScore: 89 },
      { avatar: 'QS', name: 'QS Solutions', city: 'Amersfoort', spec: 'Security & Document Management', badge: 'Doc Security', matchScore: 88 },
      { avatar: 'WT', name: 'Wortell', city: 'Lijnden', spec: 'Microsoft 365 Copilot & SharePoint DMS', badge: 'M365 Copilot', matchScore: 93 }
    ]
  },
  ch_rom: {
    header: 'Suisse — Romande (Lausanne / Genève / Neuchâtel / Morges)',
    focus: 'ELCA · Sword Group · Swisscom · Abacus · Geneva Doc · Helvetia',
    dotColor: '#0f766e',
    items: [
      { avatar: 'EL', name: 'ELCA', city: 'Lausanne', spec: 'Enterprise ECM · SAP · BPM', badge: 'ELCA Leader', matchScore: 97, countries: ['Suiza', 'Francia', 'Alemania'], solutions: ['DocuWare', 'SAP S/4HANA', 'OpenText'] },
      { avatar: 'SW', name: 'Sword Group', city: 'Genève', spec: 'Enterprise Content Management & Outsourcing', badge: 'ECM Global', matchScore: 95 },
      { avatar: 'SC', name: 'Swisscom Business', city: 'Berne', spec: 'Cloud Workspace & ECM Solutions', badge: 'Swisscom Cloud', matchScore: 96 },
      { avatar: 'AP', name: 'Abacus Partner CH', city: 'Bienne', spec: 'Swiss ERP & Integrated Document Vault', badge: 'Abacus ERP', matchScore: 94 },
      { avatar: 'GD', name: 'Geneva Doc Solutions', city: 'Genève', spec: 'Private Wealth & Banking GED Compliance', badge: 'Wealth GED', matchScore: 92 },
      { avatar: 'HS', name: 'Helvetia Systems', city: 'Lausanne', spec: 'High Security Swiss Document Vaults', badge: 'Compliance', matchScore: 91 },
      { avatar: 'C2', name: 'Camptocamp', city: 'Lausanne', spec: 'Open Source Geospatial & Odoo ERP', badge: 'Odoo + Open', matchScore: 90 },
      { avatar: 'LH', name: 'Lienhard IT', city: 'Genève', spec: 'Local Business Digitisation & Workflows', badge: 'Digitalisation', matchScore: 88 },
      { avatar: 'BS', name: 'Bechtle Suisse', city: 'Morges', spec: 'Enterprise Hardware & Cloud DMS', badge: 'Bechtle Cloud', matchScore: 93 },
      { avatar: 'WM', name: 'Wimmics', city: 'Neuchâtel', spec: 'Document Capture & OCR Automation', badge: 'OCR Capture', matchScore: 89 },
      { avatar: 'CS', name: 'Cross Systems', city: 'Genève', spec: 'Digital Transformation & ECM Strategy', badge: 'ECM Strategy', matchScore: 90 },
      { avatar: 'TR', name: 'TI&M Romandie', city: 'Lausanne', spec: 'Digital Banking & Document Security', badge: 'Fintech ECM', matchScore: 92 }
    ]
  },
  ch_deutsch: {
    header: 'Suisse — Deutschschweiz (Zürich / Basel / Bern / St. Gallen)',
    focus: 'TI&M AG · Adnovum · Eraneos · Zürich Digital · BSI · Arcplace',
    dotColor: '#047857',
    items: [
      { avatar: 'TI', name: 'TI&M AG', city: 'Zürich', spec: 'Data · ECM · Architecture SI', badge: 'TI&M Enterprise', matchScore: 96 },
      { avatar: 'Ad', name: 'Adnovum', city: 'Zürich', spec: 'Secure Software Engineering & ECM', badge: 'Secure ECM', matchScore: 95 },
      { avatar: 'Er', name: 'Eraneos Switzerland', city: 'Zürich', spec: 'Management Consulting & ECM Strategy', badge: 'Strategy', matchScore: 94 },
      { avatar: 'ZD', name: 'Zürich Digital Office', city: 'Zürich', spec: 'ELO and DocuWare Integration Partner', badge: 'ELO + DocuWare', matchScore: 93 },
      { avatar: 'BS', name: 'BSI Business Systems', city: 'Baden', spec: 'CRM & Document Workflows', badge: 'BSI CRM', matchScore: 91 },
      { avatar: 'GX', name: 'Graphax', city: 'Dietikon', spec: 'Document Management & Print Automation', badge: 'Print + DMS', matchScore: 90 },
      { avatar: 'AP', name: 'Arcplace', city: 'Zürich', spec: 'Enterprise Archiving & Cloud Scanning', badge: 'Archiving', matchScore: 92 },
      { avatar: 'PN', name: 'Polynorm', city: 'Muri', spec: 'IT Solutions & Document Workflows', badge: 'Workflows', matchScore: 88 },
      { avatar: 'OB', name: 'OBT AG', city: 'St. Gallen', spec: 'SME Consulting, Abacus & DMS', badge: 'Abacus DMS', matchScore: 91 },
      { avatar: 'BI', name: 'bossinfo', city: 'Farnern', spec: 'Microsoft Dynamics & ELO DMS Partner', badge: 'ELO Partner', matchScore: 90 },
      { avatar: 'NC', name: 'Netcetera', city: 'Zürich', spec: 'Financial Software & Secure Document Flows', badge: 'Fintech DMS', matchScore: 93 },
      { avatar: 'NE', name: 'Noser Engineering', city: 'Winterthur', spec: 'Software Solutions & Digitisation', badge: 'Noser Software', matchScore: 89 },
      { avatar: 'UM', name: 'UMB AG', city: 'Cham', spec: 'Cloud Services & Document Intelligence', badge: 'UMB Cloud', matchScore: 92 }
    ]
  },
  lux: {
    header: 'Luxembourg — Luxembourg-Ville & Centre (City / Windhof / Leudelange)',
    focus: 'NSI · Arηs · Sopra Steria · Sogeti · POST · LuxDoc · Elgon · EBRC',
    dotColor: '#0369a1',
    items: [
      { avatar: 'NS', name: 'NSI Luxembourg', city: 'Luxembourg', spec: 'ERP & Document Management Integration', badge: 'NSI Group', matchScore: 95, countries: ['Luxemburgo', 'Bélgica', 'Francia'], solutions: ['DocuWare', 'Microsoft 365', 'Sage'] },
      { avatar: 'Ar', name: 'Arηs Group', city: 'Luxembourg', spec: 'Data Science & Enterprise ECM', badge: 'Arηs Leader', matchScore: 96 },
      { avatar: 'SS', name: 'Sopra Steria Luxembourg', city: 'Leudelange', spec: 'Financial Sector SAP & ECM', badge: 'SAP + ECM', matchScore: 95 },
      { avatar: 'So', name: 'Sogeti (Capgemini)', city: 'Luxembourg', spec: 'Enterprise ECM & Compliance', badge: 'Capgemini ECM', matchScore: 94 },
      { avatar: 'Ta', name: 'Talan Luxembourg', city: 'Luxembourg', spec: 'Financial Digital Transformation', badge: 'Digital', matchScore: 92 },
      { avatar: 'PO', name: 'POST Luxembourg IT', city: 'Luxembourg', spec: 'Public Sector & Telecommunications ECM', badge: 'POST Public', matchScore: 93 },
      { avatar: 'LD', name: 'LuxDoc SA', city: 'Luxembourg', spec: 'Regulatory Archiving & Banking GED', badge: 'GED Finance', matchScore: 91 },
      { avatar: 'EL', name: 'Elgon Luxembourg', city: 'Luxembourg', spec: 'Microsoft SharePoint & Cloud Office', badge: 'SharePoint', matchScore: 90 },
      { avatar: 'SY', name: 'System Solutions', city: 'Windhof', spec: 'Cloud Hosting & Managed GED', badge: 'Cloud GED', matchScore: 89 },
      { avatar: 'EB', name: 'EBRC IT', city: 'Luxembourg', spec: 'Tier IV Data Center & Highly Secure ECM', badge: 'ECM Secure', matchScore: 94 },
      { avatar: 'TX', name: 'Telindus Luxembourg', city: 'Bertrange', spec: 'Cloud, Security & Document Vaults', badge: 'Telindus Cloud', matchScore: 92 },
      { avatar: 'CG', name: 'CGI Luxembourg', city: 'Luxembourg', spec: 'Public Sector & Banking IT Consulting', badge: 'CGI Lux', matchScore: 91 },
      { avatar: 'LG', name: 'Labgroup', city: 'Contern', spec: 'Archiving, Data Protection & Digitisation', badge: 'Archiving', matchScore: 90 },
      { avatar: 'CT', name: 'CTG Luxembourg', city: 'Strassen', spec: 'IT Services & Document Solutions', badge: 'CTG Services', matchScore: 88 },
      { avatar: 'DV', name: 'Devoteam Lux', city: 'Windhof', spec: 'Cloud Transformation & Process Automation', badge: 'Devoteam Cloud', matchScore: 91 },
      { avatar: 'IN', name: 'InTech Lux', city: 'Kayl', spec: 'Custom Software & Enterprise Workflows', badge: 'InTech Software', matchScore: 89 },
      { avatar: 'DG', name: 'Digora Lux', city: 'Luxembourg', spec: 'Database & Document Architecture', badge: 'Database GED', matchScore: 88 },
      { avatar: 'MF', name: 'MindForest', city: 'Luxembourg', spec: 'Change Management & Digital Transformation', badge: 'Consulting', matchScore: 87 },
      { avatar: 'RC', name: 'Rcube Professional', city: 'Capellen', spec: 'Cloud Services & SME Document Tools', badge: 'SME Cloud', matchScore: 88 },
      { avatar: 'SK', name: 'Speik Luxembourg', city: 'Esch-sur-Alzette', spec: 'Document Security & Process Automation', badge: 'Process Security', matchScore: 89 }
    ]
  }
};

interface MatchScoreRingProps {
  score: number;
  language?: Language | string;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function MatchScoreRing({ score, language = 'es', onClick, size = 'md', className = '' }: MatchScoreRingProps) {
  const [showTooltip, setShowTooltip] = useState(false);

  // Circular progress calculations
  const dimensions = size === 'sm' 
    ? { width: 38, radius: 14, stroke: 3, font: 'text-[10px]' }
    : size === 'lg' 
    ? { width: 56, radius: 21, stroke: 4.5, font: 'text-sm' }
    : { width: 46, radius: 17, stroke: 3.8, font: 'text-xs' };

  const circumference = 2 * Math.PI * dimensions.radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  // Score colors
  const strokeColor = score >= 95 ? '#10b981' : score >= 90 ? '#2563eb' : '#f59e0b';
  const badgeBg = score >= 95 
    ? 'from-emerald-50/90 to-teal-50/90 hover:from-emerald-100 hover:to-teal-100 border-emerald-200/80 text-emerald-800'
    : score >= 90
    ? 'from-blue-50/90 to-indigo-50/90 hover:from-blue-100 hover:to-indigo-100 border-blue-200/80 text-blue-800'
    : 'from-amber-50/90 to-orange-50/90 hover:from-amber-100 hover:to-orange-100 border-amber-200/80 text-amber-800';

  const tooltipTitle = 'Documatch MatchScore™';
  const tooltipDesc = language === 'fr'
    ? "Indice d'adéquation global (0-100) calculé par l'algorithme Documatch en évaluant 5 piliers : Expérience GED (20%), Certifications éditeur (20%), Couverture géographique (20%), Spécialisation sectorielle (20%) et Diversité des solutions (20%)."
    : language === 'es'
    ? "Índice de idoneidad global (0-100) calculado por el algoritmo de Documatch evaluando 5 pilares: Experiencia en GED (20%), Certificaciones oficiales (20%), Cobertura geográfica (20%), Especialización sectorial (20%) y Diversidad de soluciones (20%)."
    : "Overall matching score (0-100) calculated by Documatch algorithm evaluating 5 key pillars: ECM Experience (20%), Certifications (20%), Coverage (20%), Sectors (20%), and Solutions Diversity (20%).";

  return (
    <div 
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <button
        type="button"
        onClick={onClick}
        className={`cursor-pointer group flex items-center gap-2 bg-gradient-to-br ${badgeBg} border p-1.5 pr-2.5 rounded-2xl transition-all shadow-2xs hover:shadow-md hover:scale-[1.02] active:scale-[0.98]`}
        title={
          language === 'fr' 
            ? 'Cliquer pour voir le détail du score' 
            : language === 'es' 
            ? 'Haz clic para ver el desglose del score' 
            : 'Click to view score breakdown'
        }
      >
        {/* Circular Progress Bar SVG */}
        <div className="relative flex items-center justify-center flex-shrink-0" style={{ width: dimensions.width, height: dimensions.width }}>
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx={dimensions.width / 2}
              cy={dimensions.width / 2}
              r={dimensions.radius}
              className="text-slate-200/80"
              strokeWidth={dimensions.stroke}
              stroke="currentColor"
              fill="transparent"
            />
            <circle
              cx={dimensions.width / 2}
              cy={dimensions.width / 2}
              r={dimensions.radius}
              stroke={strokeColor}
              strokeWidth={dimensions.stroke}
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              className="transition-all duration-700 ease-out"
            />
          </svg>
          {/* Inner Score Value */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`font-black ${dimensions.font} text-slate-900 group-hover:text-blue-600 transition leading-none`}>
              {score}
            </span>
          </div>
        </div>

        {/* Text Badge Info */}
        <div className="text-left leading-tight">
          <div className="text-[9px] font-black uppercase tracking-wider text-slate-500 flex items-center gap-0.5">
            <Sparkles className="w-2.5 h-2.5 text-amber-500 animate-pulse flex-shrink-0" />
            <span>Documatch</span>
          </div>
          <div className="text-xs font-black text-slate-900 flex items-center gap-1">
            <span className="text-emerald-700">MatchScore™</span>
            <HelpCircle className="w-3 h-3 text-slate-400 group-hover:text-blue-600 transition-colors flex-shrink-0" />
          </div>
        </div>
      </button>

      {/* Tooltip Explanation */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-2 z-50 w-72 p-3.5 bg-slate-900/95 backdrop-blur-md text-white text-xs rounded-2xl shadow-2xl border border-slate-700/80 pointer-events-none"
          >
            <div className="flex items-center gap-2 mb-2 pb-2 border-b border-slate-800">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 font-black flex items-center justify-center text-xs border border-emerald-500/30">
                {score}
              </div>
              <div>
                <p className="font-extrabold text-emerald-400 text-xs flex items-center gap-1">
                  <span>{tooltipTitle}</span>
                  <BarChart3 className="w-3 h-3 text-emerald-400" />
                </p>
                <p className="text-[10px] text-slate-400 font-medium">
                  {language === 'fr' ? 'Algorithme de recommandation' : 'Algoritmo de recomendación'}
                </p>
              </div>
            </div>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              {tooltipDesc}
            </p>
            <div className="mt-2.5 pt-2 border-t border-slate-800/80 text-[10px] text-blue-400 font-extrabold flex items-center justify-between">
              <span>{language === 'fr' ? '💡 Cliquez pour voir le détail' : '💡 Haz clic para ver el desglose'}</span>
              <span className="text-emerald-400 font-black">{score}/100</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Directory({ 
  language, 
  searchQuery = '', 
  techFilter = 'all', 
  onClearFilters 
}: DirectoryProps) {
  const t = (key: string) => translations[language]?.[key] || translations['es'][key] || key;

  const [selectedCountry, setSelectedCountry] = useState<string>('ALL');
  const [activeTab, setActiveTab] = useState<ActiveTabRegion>('mad');
  const [expandedPartner, setExpandedPartner] = useState<string | null>(null);

  // Advanced multi-filters states
  const [gedFilter, setGedFilter] = useState<string>('all');
  const [erpFilter, setErpFilter] = useState<string>('all');
  const [sectorFilter, setSectorFilter] = useState<string>('all');
  const [sizeFilter, setSizeFilter] = useState<string>('all');
  const [langFilter, setLangFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [sortBy] = useState<'matchScore' | 'rating' | 'name'>('matchScore');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  // Modal states
  const [matchScoreModalPartner, setMatchScoreModalPartner] = useState<Required<PartnerCompany> | null>(null);
  const [contactModalPartner, setContactModalPartner] = useState<Required<PartnerCompany> | null>(null);

  // Lead request form state inside contact modal
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadCompany, setLeadCompany] = useState('');
  const [leadCountry, setLeadCountry] = useState('France');
  const [leadUsers, setLeadUsers] = useState('20–200 usuarios');
  const [leadScope, setLeadScope] = useState('DocuWare - Implantación GED');
  const [leadNotes, setLeadNotes] = useState('');
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);
  const [leadSuccessRef, setLeadSuccessRef] = useState<string | null>(null);

  // Reset tab based on country
  useEffect(() => {
    if (selectedCountry === 'ES') setActiveTab('mad');
    else if (selectedCountry === 'FR') setActiveTab('idf');
    else if (selectedCountry === 'DE') setActiveTab('de_by');
    else if (selectedCountry === 'BE') setActiveTab('be_wal');
    else if (selectedCountry === 'NL') setActiveTab('nl_rand');
    else if (selectedCountry === 'CH') setActiveTab('ch_rom');
    else if (selectedCountry === 'LUX') setActiveTab('lux');
    else if (selectedCountry === 'ALL') {
      if (language === 'fr') setActiveTab('idf');
      else if (language === 'es') setActiveTab('mad');
      else setActiveTab('de_by');
    }
  }, [selectedCountry, language]);

  // Synchronize country filter tab automatically when search query comes from map or header search
  useEffect(() => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      if (q.includes('normandie') || q.includes('france') || q.includes('paris') || q.includes('lyon') || q.includes('paca') || q.includes('lille') || q.includes('strasbourg') || q.includes('rouen') || q.includes('hauts-de-france') || q.includes('grand est') || q.includes('auvergne')) {
        setSelectedCountry('FR');
        if (q.includes('normandie') || q.includes('rouen')) setActiveTab('norm');
        else if (q.includes('paca') || q.includes('marseille')) setActiveTab('paca');
        else if (q.includes('lyon') || q.includes('auvergne')) setActiveTab('aura');
        else if (q.includes('lille') || q.includes('hauts')) setActiveTab('hdf');
        else if (q.includes('strasbourg') || q.includes('grand est')) setActiveTab('gest');
        else setActiveTab('idf');
      } else if (q.includes('spain') || q.includes('españa') || q.includes('madrid') || q.includes('barcelona') || q.includes('sevilla') || q.includes('valencia') || q.includes('cataluña') || q.includes('andalucía')) {
        setSelectedCountry('ES');
        if (q.includes('barcelona') || q.includes('valencia') || q.includes('cataluña')) setActiveTab('bcn');
        else if (q.includes('sevilla') || q.includes('andalucía') || q.includes('bilbao')) setActiveTab('sur_nor');
        else setActiveTab('mad');
      } else if (q.includes('germany') || q.includes('alemania') || q.includes('bayern') || q.includes('berlin') || q.includes('münchen') || q.includes('nrw')) {
        setSelectedCountry('DE');
      } else if (q.includes('belgium') || q.includes('bélgica') || q.includes('bruxelles') || q.includes('flanders')) {
        setSelectedCountry('BE');
      } else if (q.includes('netherlands') || q.includes('países bajos') || q.includes('amsterdam') || q.includes('randstad')) {
        setSelectedCountry('NL');
      } else if (q.includes('switzerland') || q.includes('suiza') || q.includes('suisse') || q.includes('zürich') || q.includes('romandie')) {
        setSelectedCountry('CH');
      } else if (q.includes('luxembourg') || q.includes('luxemburgo')) {
        setSelectedCountry('LUX');
      } else {
        // If query is tech/brand name like "zeendoc", "docuware", etc., select ALL countries so no results are filtered out by country!
        setSelectedCountry('ALL');
      }
    }
  }, [searchQuery]);

  // Countries definition
  const countries = [
    { id: 'ALL', name: { es: 'Todos los Países', fr: 'Tous les Pays', en: 'All Countries' }, flag: '🌐', count: 215 },
    { id: 'ES', name: { es: 'España', fr: 'Espagne', en: 'Spain' }, flag: '🇪🇸', count: 30 },
    { id: 'FR', name: { es: 'Francia', fr: 'France', en: 'France' }, flag: '🇫🇷', count: 60 },
    { id: 'DE', name: { es: 'Alemania', fr: 'Allemagne', en: 'Germany' }, flag: '🇩🇪', count: 30 },
    { id: 'BE', name: { es: 'Bélgica', fr: 'Belgique', en: 'Belgium' }, flag: '🇧🇪', count: 25 },
    { id: 'NL', name: { es: 'Países Bajos', fr: 'Pays-Bas', en: 'Netherlands' }, flag: '🇳🇱', count: 25 },
    { id: 'CH', name: { es: 'Suiza', fr: 'Suisse', en: 'Switzerland' }, flag: '🇨🇭', count: 25 },
    { id: 'LUX', name: { es: 'Luxemburgo', fr: 'Luxembourg', en: 'Luxembourg' }, flag: '🇱🇺', count: 20 }
  ];

  // Flatten and enrich all partners globally
  const allPartnersEnriched = useMemo(() => {
    return Object.entries(directoryData).flatMap(([tabId, region]) =>
      region.items.map(item => {
        const enriched = enrichPartner(item, tabId);
        const countryInfo = regionToCountry[tabId];
        const keywords = regionKeywordsMap[tabId as ActiveTabRegion] || [];
        return {
          ...enriched,
          regionId: tabId as ActiveTabRegion,
          regionHeader: region.header,
          regionName: region.header.split('—')[0].trim(),
          regionKeywords: keywords,
          countryId: countryInfo ? countryInfo.id : '',
          countryNames: countryInfo ? countryInfo.names : []
        };
      })
    );
  }, []);

  // Filter & Sort Logic
  const filteredAndSortedPartners = useMemo(() => {
    const normalize = (str: string) => (str ? str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") : "");
    
    const parseRange = (rangeStr: string): [number, number] => {
      const nums = rangeStr.replace(/[^0-9–\-\+]/g, '').match(/\d+/g);
      if (!nums || nums.length === 0) return [0, 999999];
      if (rangeStr.includes('+')) {
        const min = parseInt(nums[0], 10);
        return [min, 999999];
      }
      if (nums.length === 1) {
        const val = parseInt(nums[0], 10);
        return [val, val];
      }
      return [parseInt(nums[0], 10), parseInt(nums[1], 10)];
    };

    return allPartnersEnriched.filter(p => {
      // Search query
      const qNorm = normalize(searchQuery.trim());
      const isCountryKeyword = ['suiza', 'switzerland', 'suisse', 'schweiz', 'espana', 'spain', 'espagne', 'francia', 'france', 'alemania', 'germany', 'deutschland', 'allemagne', 'belgica', 'belgique', 'belgium', 'paises bajos', 'pays-bas', 'netherlands', 'luxemburgo', 'luxembourg'].includes(qNorm);

      const matchesQuery = !qNorm ? true : (
        normalize(p.name).includes(qNorm) ||
        normalize(p.city).includes(qNorm) ||
        normalize(p.spec).includes(qNorm) ||
        normalize(p.badge).includes(qNorm) ||
        normalize(p.regionName).includes(qNorm) ||
        normalize(p.regionHeader).includes(qNorm) ||
        normalize(p.regionId).includes(qNorm) ||
        p.regionKeywords.some(k => normalize(k).includes(qNorm) || qNorm.includes(normalize(k))) ||
        p.solutions.some(s => normalize(s).includes(qNorm)) ||
        p.specializations.some(sp => normalize(sp).includes(qNorm)) ||
        p.countries.some(c => normalize(c).includes(qNorm)) ||
        p.countryNames.some(cn => normalize(cn).includes(qNorm) || qNorm.includes(normalize(cn))) ||
        (isCountryKeyword && selectedCountry !== 'ALL' && p.countryId === selectedCountry)
      );

      // Tech filter
      const techNorm = normalize(techFilter);
      const matchesTech = !techFilter || techFilter === 'all' ? true : (
        normalize(p.badge).includes(techNorm) ||
        normalize(p.spec).includes(techNorm) ||
        p.solutions.some(s => normalize(s).includes(techNorm))
      );

      // Country filter
      const matchesCountry = selectedCountry === 'ALL' ? true : (
        p.countryId === selectedCountry ||
        p.countryNames.some(cn => cn.toUpperCase() === selectedCountry) ||
        p.countries.some(c => {
          const cNorm = normalize(c);
          if (selectedCountry === 'ES') return ['espana', 'spain', 'espagne', 'es', 'portugal'].includes(cNorm);
          if (selectedCountry === 'FR') return ['francia', 'france', 'fr'].includes(cNorm);
          if (selectedCountry === 'DE') return ['alemania', 'germany', 'deutschland', 'allemagne', 'de', 'austria'].includes(cNorm);
          if (selectedCountry === 'BE') return ['belgica', 'belgique', 'belgium', 'be'].includes(cNorm);
          if (selectedCountry === 'NL') return ['paises bajos', 'pays-bas', 'netherlands', 'nl', 'holland'].includes(cNorm);
          if (selectedCountry === 'CH') return ['suiza', 'suisse', 'switzerland', 'schweiz', 'ch'].includes(cNorm);
          if (selectedCountry === 'LUX') return ['luxemburgo', 'luxembourg', 'lux'].includes(cNorm);
          return false;
        })
      );

      // GED filter
      const gedNorm = normalize(gedFilter);
      const matchesGed = gedFilter === 'all' ? true : (
        p.solutions.some(s => normalize(s).includes(gedNorm)) ||
        normalize(p.badge).includes(gedNorm) ||
        normalize(p.spec).includes(gedNorm)
      );

      // ERP filter
      const erpNorm = normalize(erpFilter);
      const matchesErp = erpFilter === 'all' ? true : (
        p.solutions.some(s => normalize(s).includes(erpNorm)) ||
        normalize(p.badge).includes(erpNorm) ||
        normalize(p.spec).includes(erpNorm)
      );

      // Sector filter
      const secNorm = normalize(sectorFilter);
      const matchesSector = sectorFilter === 'all' ? true : (
        p.sectors.some(sec => normalize(sec).includes(secNorm)) ||
        normalize(p.spec).includes(secNorm)
      );

      // Size filter (Range overlap check)
      const matchesSize = sizeFilter === 'all' ? true : (() => {
        const [targetMin, targetMax] = parseRange(sizeFilter);
        return p.projectSizes.some(sz => {
          const [szMin, szMax] = parseRange(sz);
          return targetMin <= szMax && targetMax >= szMin;
        });
      })();

      // Lang filter
      const matchesLang = langFilter === 'all' ? true : p.languages.some(l => {
        const lNorm = normalize(l);
        const lfNorm = normalize(langFilter);
        if (lfNorm === 'dutch' || lfNorm === 'neerlandais' || lfNorm === 'neerlandes') {
          return lNorm.includes('dutch') || lNorm.includes('neerland') || lNorm.includes('holand') || lNorm.includes('dutch');
        }
        if (lfNorm === 'francais' || lfNorm === 'french') {
          return lNorm.includes('franc') || lNorm.includes('french');
        }
        if (lfNorm === 'espanol' || lfNorm === 'spanish') {
          return lNorm.includes('espan') || lNorm.includes('spanish');
        }
        if (lfNorm === 'anglais' || lfNorm === 'english') {
          return lNorm.includes('angl') || lNorm.includes('engl') || lNorm.includes('ingl');
        }
        if (lfNorm === 'allemand' || lfNorm === 'german' || lfNorm === 'deutsch') {
          return lNorm.includes('allem') || lNorm.includes('germ') || lNorm.includes('deutsch') || lNorm.includes('alem');
        }
        return lNorm.includes(lfNorm);
      });

      // Type filter
      const typeNorm = normalize(typeFilter);
      const matchesType = typeFilter === 'all' ? true : (
        p.projectTypes.some(pt => normalize(pt).includes(typeNorm)) ||
        p.specializations.some(sp => normalize(sp).includes(typeNorm)) ||
        normalize(p.spec).includes(typeNorm)
      );

      return matchesQuery && matchesTech && matchesCountry && matchesGed && matchesErp && matchesSector && matchesSize && matchesLang && matchesType;
    }).sort((a, b) => {
      if (sortBy === 'matchScore') return b.matchScore - a.matchScore;
      if (sortBy === 'rating') return b.rating - a.rating;
      return a.name.localeCompare(b.name);
    });
  }, [
    allPartnersEnriched, searchQuery, techFilter, selectedCountry, 
    gedFilter, erpFilter, sectorFilter, sizeFilter, langFilter, typeFilter, sortBy
  ]);

  const hasActiveFilters = Boolean(
    searchQuery.trim() !== '' || 
    (techFilter && techFilter !== 'all') || 
    selectedCountry !== 'ALL' ||
    gedFilter !== 'all' ||
    erpFilter !== 'all' ||
    sectorFilter !== 'all' ||
    sizeFilter !== 'all' ||
    langFilter !== 'all' ||
    typeFilter !== 'all'
  );

  const resetAllFilters = () => {
    setSelectedCountry('ALL');
    setGedFilter('all');
    setErpFilter('all');
    setSectorFilter('all');
    setSizeFilter('all');
    setLangFilter('all');
    setTypeFilter('all');
    if (onClearFilters) onClearFilters();
  };

  const handleSendLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactModalPartner) return;
    setIsSubmittingLead(true);

    const payload = {
      partnerName: contactModalPartner.name,
      partnerCity: contactModalPartner.city,
      partnerMatchScore: contactModalPartner.matchScore,
      clientName: leadName,
      email: leadEmail,
      phone: leadPhone,
      company: leadCompany,
      country: leadCountry,
      usersRange: leadUsers,
      desiredScope: leadScope,
      notes: leadNotes,
      submittedAt: new Date().toISOString()
    };

    try {
      const res = await fetch('/api/send-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      setLeadSuccessRef(data.leadRef || `DOCU-LEAD-${Math.floor(100000 + Math.random() * 900000)}`);
    } catch (err) {
      console.warn("Lead send fallback local", err);
      setLeadSuccessRef(`DOCU-LEAD-${Math.floor(100000 + Math.random() * 900000)}`);
    } finally {
      setIsSubmittingLead(false);
    }
  };

  return (
    <section id="directorio" className="py-20 bg-gradient-to-b from-blue-50/80 via-slate-50 to-blue-50/50 border-b border-blue-100 scroll-mt-24 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title & Introduction */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-900 px-3.5 py-1.5 rounded-full text-xs font-extrabold border border-blue-200 mb-3 shadow-xs">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>
              {language === 'fr' 
                ? 'Comparateur d\'Intégrateurs Certifiés en Europe' 
                : language === 'es'
                ? 'Comparador de Integradores Certificados en Europa'
                : 'European Certified System Integrators Comparator'}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-3">
            Documatch Partner Network
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed font-medium">
            {language === 'fr'
              ? 'Comparez les intégrateurs officiels GED, ERP et ECM en Europe selon leurs solutions (Yooz, DocuWare, M-Files, OpenText, SAP), leurs spécialisations, leurs pays et leur score exclusif Documatch MatchScore™.'
              : language === 'es'
              ? 'Compara integradores oficiales GED, ERP y ECM en Europa según sus soluciones (Yooz, DocuWare, M-Files, OpenText, SAP), especializaciones, países y puntuación exclusiva Documatch MatchScore™.'
              : 'Compare certified European GED, ERP, and ECM integrators by solutions (Yooz, DocuWare, M-Files, OpenText, SAP), specializations, countries, and exclusive Documatch MatchScore™.'}
          </p>
        </div>

        {/* Filter Controls Panel */}
        <div className="bg-white border border-blue-200/80 rounded-2xl p-5 sm:p-6 mb-8 shadow-xl shadow-blue-100/50">
          
          {/* Top Row: Countries Tabs */}
          <div className="flex flex-wrap gap-2 mb-6 justify-center sm:justify-start pb-5 border-b border-blue-100">
            {countries.map((c) => {
              const isSelected = selectedCountry === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setSelectedCountry(c.id)}
                  className={`cursor-pointer px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 flex items-center gap-1.5 border ${
                    isSelected
                      ? 'bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-500/20'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-blue-50 hover:text-blue-700'
                  }`}
                >
                  <span>{c.flag}</span>
                  <span>{c.name[language] || c.name['es']}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${
                    isSelected ? 'bg-blue-700 text-white' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {c.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Filter Options Grid: 6 columns for GED, ERP, Sector, Taille, Langue, Type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-4">
            
            {/* Filter 1: Desplegable GED (al menos 15 soluciones, incluyendo Yooz) */}
            <div>
              <label className="block text-[11px] font-extrabold text-blue-900 uppercase tracking-wider mb-1">
                📂 {language === 'fr' ? 'Solution GED' : language === 'es' ? 'Solución GED' : 'GED Software'}
              </label>
              <select
                value={gedFilter}
                onChange={(e) => setGedFilter(e.target.value)}
                className="w-full bg-slate-50 border border-blue-200/80 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-800 focus:bg-white focus:border-blue-600 focus:outline-none cursor-pointer"
              >
                <option value="all">{language === 'fr' ? 'Toutes les GED' : language === 'es' ? 'Todas las GED' : 'All GED'}</option>
                <option value="Yooz">Yooz</option>
                <option value="DocuWare">DocuWare</option>
                <option value="M-Files">M-Files</option>
                <option value="OpenText">OpenText</option>
                <option value="Zeendoc">Zeendoc</option>
                <option value="Alfresco">Alfresco</option>
                <option value="SER Group Doxis">SER Group Doxis</option>
                <option value="ELO ECM">ELO ECM</option>
                <option value="Therefore">Therefore (Canon)</option>
                <option value="Laserfiche">Laserfiche</option>
                <option value="Hyland OnBase">Hyland OnBase</option>
                <option value="Nuxeo">Nuxeo</option>
                <option value="LogicalDOC">LogicalDOC</option>
                <option value="ShareBase">ShareBase</option>
                <option value="Kyocera">Kyocera Drivve</option>
              </select>
            </div>

            {/* Filter 2: Desplegable ERP (al menos 15 ERP) */}
            <div>
              <label className="block text-[11px] font-extrabold text-blue-900 uppercase tracking-wider mb-1">
                ⚙️ {language === 'fr' ? 'ERP Associé' : language === 'es' ? 'ERP Asociado' : 'Associated ERP'}
              </label>
              <select
                value={erpFilter}
                onChange={(e) => setErpFilter(e.target.value)}
                className="w-full bg-slate-50 border border-blue-200/80 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-800 focus:bg-white focus:border-blue-600 focus:outline-none cursor-pointer"
              >
                <option value="all">{language === 'fr' ? 'Tous les ERP' : language === 'es' ? 'Todos los ERP' : 'All ERP'}</option>
                <option value="SAP">SAP S/4HANA & B1</option>
                <option value="Microsoft Dynamics">Microsoft Dynamics 365</option>
                <option value="Sage">Sage 100 / 1000</option>
                <option value="Odoo">Odoo ERP</option>
                <option value="Oracle NetSuite">Oracle NetSuite</option>
                <option value="Infor">Infor CloudSuite</option>
                <option value="Cegid">Cegid ERP</option>
                <option value="EBP">EBP ERP</option>
                <option value="Epicor">Epicor ERP</option>
                <option value="Workday">Workday ERP</option>
                <option value="IFS Cloud">IFS Cloud</option>
                <option value="Unit4">Unit4 ERP</option>
                <option value="Syspro">Syspro ERP</option>
                <option value="Acumatica">Acumatica ERP</option>
                <option value="Dolibarr">Dolibarr ERP</option>
              </select>
            </div>

            {/* Filter 3: Sector */}
            <div>
              <label className="block text-[11px] font-extrabold text-blue-900 uppercase tracking-wider mb-1">
                🏢 {language === 'fr' ? 'Secteur' : language === 'es' ? 'Sector' : 'Industry'}
              </label>
              <select
                value={sectorFilter}
                onChange={(e) => setSectorFilter(e.target.value)}
                className="w-full bg-slate-50 border border-blue-200/80 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-800 focus:bg-white focus:border-blue-600 focus:outline-none cursor-pointer"
              >
                <option value="all">{language === 'fr' ? 'Tous les secteurs' : language === 'es' ? 'Todos los sectores' : 'All industries'}</option>
                <option value="Industrie">{language === 'fr' ? 'Industrie' : language === 'es' ? 'Industria' : 'Industry & Manufacturing'}</option>
                <option value="Santé">{language === 'fr' ? 'Santé & Pharma' : language === 'es' ? 'Salud & Pharma' : 'Healthcare & Pharma'}</option>
                <option value="Public">{language === 'fr' ? 'Secteur Public' : language === 'es' ? 'Sector Público' : 'Public Sector'}</option>
                <option value="Banque">{language === 'fr' ? 'Banque & Finance' : language === 'es' ? 'Banca & Finanzas' : 'Banking & Finance'}</option>
                <option value="BTP">{language === 'fr' ? 'BTP & Construction' : language === 'es' ? 'Construcción' : 'Construction & Real Estate'}</option>
                <option value="Retail">{language === 'fr' ? 'Retail & Commerce' : language === 'es' ? 'Retail & Comercio' : 'Retail & Commerce'}</option>
                <option value="Logistique">{language === 'fr' ? 'Logistique & Transport' : language === 'es' ? 'Logística & Transporte' : 'Logistics & Transport'}</option>
                <option value="Agroalimentaire">{language === 'fr' ? 'Agroalimentaire' : language === 'es' ? 'Agroalimentario' : 'Agrifood'}</option>
                <option value="Énergie">{language === 'fr' ? 'Énergie & Utilities' : language === 'es' ? 'Energía & Servicios' : 'Energy & Utilities'}</option>
                <option value="Services">{language === 'fr' ? 'Services & Conseil' : language === 'es' ? 'Servicios & Consultoría' : 'Services & Consulting'}</option>
                <option value="Éducation">{language === 'fr' ? 'Éducation & Recherche' : language === 'es' ? 'Educación & Investigación' : 'Education & Research'}</option>
                <option value="Assurance">{language === 'fr' ? 'Assurance & Mutuelle' : language === 'es' ? 'Seguros & Mutuas' : 'Insurance'}</option>
              </select>
            </div>

            {/* Filter 4: Taille Projet */}
            <div>
              <label className="block text-[11px] font-extrabold text-blue-900 uppercase tracking-wider mb-1">
                👥 {language === 'fr' ? 'Taille Projet' : language === 'es' ? 'Tamaño Proyecto' : 'Project Size'}
              </label>
              <select
                value={sizeFilter}
                onChange={(e) => setSizeFilter(e.target.value)}
                className="w-full bg-slate-50 border border-blue-200/80 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-800 focus:bg-white focus:border-blue-600 focus:outline-none cursor-pointer"
              >
                <option value="all">{language === 'fr' ? 'Toutes tailles' : language === 'es' ? 'Todos los tamaños' : 'All project sizes'}</option>
                <option value="1-5">{language === 'fr' ? '1–5 utilisateurs' : language === 'es' ? '1–5 usuarios' : '1–5 users'}</option>
                <option value="10-20">{language === 'fr' ? '10–20 utilisateurs' : language === 'es' ? '10–20 usuarios' : '10–20 users'}</option>
                <option value="20-50">{language === 'fr' ? '20–50 utilisateurs' : language === 'es' ? '20–50 usuarios' : '20–50 users'}</option>
                <option value="50-100">{language === 'fr' ? '50–100 utilisateurs' : language === 'es' ? '50–100 usuarios' : '50–100 users'}</option>
                <option value="100-300">{language === 'fr' ? '100–300 utilisateurs' : language === 'es' ? '100–300 usuarios' : '100–300 users'}</option>
                <option value="300-500">{language === 'fr' ? '300–500 utilisateurs' : language === 'es' ? '300–500 usuarios' : '300–500 users'}</option>
                <option value="500-800">{language === 'fr' ? '500–800 utilisateurs' : language === 'es' ? '500–800 usuarios' : '500–800 users'}</option>
                <option value="+1000">{language === 'fr' ? '+1000 utilisateurs' : language === 'es' ? '+1000 usuarios' : '+1000 users'}</option>
              </select>
            </div>

            {/* Filter 5: Idioma */}
            <div>
              <label className="block text-[11px] font-extrabold text-blue-900 uppercase tracking-wider mb-1">
                🌐 {language === 'fr' ? 'Langue' : language === 'es' ? 'Idioma' : 'Language'}
              </label>
              <select
                value={langFilter}
                onChange={(e) => setLangFilter(e.target.value)}
                className="w-full bg-slate-50 border border-blue-200/80 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-800 focus:bg-white focus:border-blue-600 focus:outline-none cursor-pointer"
              >
                <option value="all">{language === 'fr' ? 'Toutes les langues' : language === 'es' ? 'Todos los idiomas' : 'All languages'}</option>
                <option value="Français">{language === 'fr' ? 'Français' : language === 'es' ? 'Francés' : 'French'}</option>
                <option value="Español">{language === 'fr' ? 'Espagnol' : language === 'es' ? 'Español' : 'Spanish'}</option>
                <option value="Anglais">{language === 'fr' ? 'Anglais / English' : language === 'es' ? 'Inglés / English' : 'English'}</option>
                <option value="Allemand">{language === 'fr' ? 'Allemand / Deutsch' : language === 'es' ? 'Alemán / Deutsch' : 'German'}</option>
                <option value="Dutch">{language === 'fr' ? 'Néerlandais / Dutch' : language === 'es' ? 'Neerlandés / Dutch' : 'Dutch / Nederlands'}</option>
              </select>
            </div>

            {/* Filter 6: Tipo Proyecto */}
            <div>
              <label className="block text-[11px] font-extrabold text-blue-900 uppercase tracking-wider mb-1">
                🛠️ {language === 'fr' ? 'Type Projet' : language === 'es' ? 'Tipo Proyecto' : 'Project Type'}
              </label>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full bg-slate-50 border border-blue-200/80 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-800 focus:bg-white focus:border-blue-600 focus:outline-none cursor-pointer"
              >
                <option value="all">{language === 'fr' ? 'Tous les types' : language === 'es' ? 'Todos los tipos' : 'All types'}</option>
                <option value="Implantation">{language === 'fr' ? 'Implantation / Intégration' : language === 'es' ? 'Implantación / Integración' : 'Implementation / Integration'}</option>
                <option value="Migration">{language === 'fr' ? 'Migration Cloud' : language === 'es' ? 'Migración Cloud' : 'Cloud Migration'}</option>
                <option value="Audit">{language === 'fr' ? 'Audit & Gouvernance' : language === 'es' ? 'Auditoría & Gobernanza' : 'Audit & Governance'}</option>
                <option value="Facture">{language === 'fr' ? 'Facturation Électronique' : language === 'es' ? 'Facturación Electrónica' : 'E-Invoicing'}</option>
              </select>
            </div>

          </div>

          {/* Bottom Controls Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-blue-100 text-xs">
            <div className="flex items-center gap-2 text-slate-700 font-extrabold">
              <span>
                {filteredAndSortedPartners.length}{' '}
                {language === 'fr' ? 'intégrateurs trouvés' : language === 'es' ? 'integradores encontrados' : 'integrators found'}
              </span>
              {hasActiveFilters && (
                <button
                  onClick={resetAllFilters}
                  className="text-blue-600 hover:underline text-[11px] flex items-center gap-1 font-extrabold ml-2 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                  <span>{language === 'fr' ? 'Réinitialiser les filtres' : language === 'es' ? 'Limpiar filtros' : 'Reset filters'}</span>
                </button>
              )}
            </div>

            {/* View Mode Switcher */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-2.5 py-1 rounded text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                  viewMode === 'grid' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>{language === 'fr' ? 'Fiches Comparateur' : language === 'es' ? 'Fichas Comparador' : 'Directory Cards'}</span>
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`px-2.5 py-1 rounded text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                  viewMode === 'table' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Table className="w-3.5 h-3.5" />
                <span>{language === 'fr' ? 'Tableau Comparatif' : language === 'es' ? 'Tabla Comparativa' : 'Comparison Table'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        {filteredAndSortedPartners.length > 0 ? (
          viewMode === 'grid' ? (
            /* GRID / CARDS COMPARATOR VIEW */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredAndSortedPartners.map((partner, index) => (
                <div
                  key={index}
                  className="bg-white border-2 border-slate-200/90 hover:border-blue-500/50 rounded-2xl p-5 shadow-xs hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Header: Avatar, Name, Location & MatchScore Ring */}
                    <div className="flex items-start justify-between gap-3 mb-4 pb-4 border-b border-slate-100">
                      <div className="flex items-center gap-3">
                        <PartnerLogo partner={partner} size="md" />
                        <div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <h3 className="font-black text-slate-900 text-base leading-tight">
                              {partner.name}
                            </h3>
                            {partner.verified && (
                              <span className="inline-flex items-center gap-0.5 text-[10px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.2 rounded-full">
                                <Check className="w-3 h-3 stroke-[3]" />
                                <span>Verified</span>
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5 font-medium flex items-center gap-1">
                            <span>📍 {partner.city}</span>
                            <span className="text-slate-300">•</span>
                            <span className="text-blue-600 font-bold">{partner.badge}</span>
                          </p>
                        </div>
                      </div>

                      {/* MatchScore Badge */}
                      <div className="flex-shrink-0">
                        <MatchScoreRing
                          score={partner.matchScore}
                          language={language}
                          size="md"
                          onClick={() => setMatchScoreModalPartner(partner)}
                        />
                      </div>
                    </div>

                    {/* Spec Sheet Table Specs Grid */}
                    <div className="space-y-2.5 text-xs mb-4">
                      
                      {/* Países */}
                      <div className="flex items-start gap-2 bg-slate-50/80 p-2 rounded-lg border border-slate-100">
                        <span className="font-extrabold text-slate-700 min-w-[110px] flex items-center gap-1">
                          <Globe className="w-3.5 h-3.5 text-blue-500" />
                          <span>{language === 'fr' ? 'Pays :' : language === 'en' ? 'Countries :' : 'Países :'}</span>
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {partner.countries.map((c, i) => (
                            <span key={i} className="bg-white px-2 py-0.5 rounded border border-slate-200 font-bold text-slate-800 text-[11px]">
                              {translateCountry(c, language)}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Soluciones */}
                      <div className="flex items-start gap-2 bg-slate-50/80 p-2 rounded-lg border border-slate-100">
                        <span className="font-extrabold text-slate-700 min-w-[110px] flex items-center gap-1">
                          <Wrench className="w-3.5 h-3.5 text-indigo-500" />
                          <span>{language === 'fr' ? 'Solutions :' : language === 'en' ? 'Solutions :' : 'Soluciones :'}</span>
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {partner.solutions.map((s, i) => (
                            <span key={i} className="bg-blue-50 text-blue-800 border border-blue-200 px-2 py-0.5 rounded font-extrabold text-[11px]">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Especializaciones */}
                      <div className="flex items-start gap-2 bg-slate-50/80 p-2 rounded-lg border border-slate-100">
                        <span className="font-extrabold text-slate-700 min-w-[110px] flex items-center gap-1">
                          <Trophy className="w-3.5 h-3.5 text-amber-500" />
                          <span>{language === 'fr' ? 'Spécialisations :' : language === 'en' ? 'Specializations :' : 'Especializaciones :'}</span>
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {partner.specializations.map((sp, i) => (
                            <span key={i} className="bg-amber-50/80 text-amber-900 border border-amber-200/80 px-2 py-0.5 rounded font-bold text-[10px]">
                              {translateSpecialization(sp, language)}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Sectores & Tamaño */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div className="flex items-center gap-1.5 bg-slate-50/80 p-2 rounded-lg border border-slate-100">
                          <Building2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                          <span className="font-bold text-slate-600 truncate">
                            {partner.sectors.slice(0, 2).map(sec => translateSector(sec, language)).join(', ')}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-slate-50/80 p-2 rounded-lg border border-slate-100">
                          <Users className="w-3.5 h-3.5 text-purple-500 flex-shrink-0" />
                          <span className="font-bold text-slate-700 text-[11px] truncate">
                            {partner.projectSizes.map(sz => translateProjectSize(sz, language)).join(' / ')}
                          </span>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Card Footer Action Bar */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    
                    {/* Certified Integrator Trust Badge */}
                    <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 rounded-lg font-extrabold">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      <span>{language === 'fr' ? 'Intégrateur Certifié' : language === 'en' ? 'Certified Integrator' : 'Integrador Certificado'}</span>
                    </div>

                    {/* CTA Contact Button */}
                    <button
                      onClick={() => {
                        setContactModalPartner(partner);
                        setLeadScope(`${partner.solutions[0] || 'DocuWare'} - Implantación GED`);
                      }}
                      className="cursor-pointer px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl transition-all shadow-md shadow-blue-500/20 flex items-center gap-1.5 hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{language === 'fr' ? 'Demander un contact' : language === 'en' ? 'Request contact' : 'Solicitar contacto'}</span>
                    </button>

                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* COMPARATIVE MATRIX TABLE VIEW */
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[900px]">
                <thead>
                  <tr className="bg-slate-900 text-white text-xs font-bold uppercase tracking-wider">
                    <th className="p-4 rounded-tl-2xl">🏢 {language === 'fr' ? 'Entreprise' : language === 'en' ? 'Company' : 'Empresa'}</th>
                    <th className="p-4">📊 MatchScore™</th>
                    <th className="p-4">🌍 {language === 'fr' ? 'Pays' : language === 'en' ? 'Countries' : 'Países'}</th>
                    <th className="p-4">🛠️ Solutions</th>
                    <th className="p-4">🏆 {language === 'fr' ? 'Spécialisations' : language === 'en' ? 'Specializations' : 'Especializaciones'}</th>
                    <th className="p-4">👥 {language === 'fr' ? 'Taille Projet' : language === 'en' ? 'Project Size' : 'Tamaño Proyecto'}</th>
                    <th className="p-4 rounded-tr-2xl text-right">📞 {language === 'fr' ? 'Action' : language === 'en' ? 'Action' : 'Acción'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filteredAndSortedPartners.map((partner, idx) => (
                    <tr key={idx} className="hover:bg-blue-50/30 transition">
                      
                      {/* Name */}
                      <td className="p-4">
                        <div className="flex items-center gap-2.5">
                          <PartnerLogo partner={partner} size="sm" />
                          <div>
                            <p className="font-extrabold text-slate-900">{partner.name}</p>
                            <p className="text-[10px] text-slate-500">📍 {partner.city}</p>
                          </div>
                        </div>
                      </td>

                      {/* MatchScore */}
                      <td className="p-4">
                        <MatchScoreRing
                          score={partner.matchScore}
                          language={language}
                          size="sm"
                          onClick={() => setMatchScoreModalPartner(partner)}
                        />
                      </td>

                      {/* Countries */}
                      <td className="p-4">
                        <p className="font-medium text-slate-700">{partner.countries.map(c => translateCountry(c, language)).join(', ')}</p>
                      </td>

                      {/* Solutions */}
                      <td className="p-4">
                        <div className="flex flex-wrap gap-1">
                          {partner.solutions.slice(0, 3).map((s, i) => (
                            <span key={i} className="bg-blue-50 text-blue-700 font-extrabold text-[10px] px-1.5 py-0.5 rounded border border-blue-200">
                              {s}
                            </span>
                          ))}
                        </div>
                      </td>

                      {/* Specializations */}
                      <td className="p-4">
                        <p className="text-slate-600 font-medium text-[11px] line-clamp-2">
                          {partner.specializations.slice(0, 2).map(sp => translateSpecialization(sp, language)).join(' · ')}
                        </p>
                      </td>

                      {/* Sizes */}
                      <td className="p-4 font-bold text-slate-700">
                        {translateProjectSize(partner.projectSizes[0], language)}
                      </td>

                      {/* Action */}
                      <td className="p-4 text-right">
                        <button
                          onClick={() => {
                            setContactModalPartner(partner);
                            setLeadScope(`${partner.solutions[0] || 'DocuWare'} - Implantación GED`);
                          }}
                          className="cursor-pointer px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-[11px] rounded-lg transition"
                        >
                          Contact
                        </button>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        ) : (
          /* Empty Search State */
          <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-slate-200 max-w-md mx-auto">
            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400 text-xl font-bold">
              🔍
            </div>
            <p className="text-slate-700 font-bold mb-4 text-sm">
              {language === 'fr' ? 'Aucun intégrateur ne correspond à vos filtres.' : language === 'en' ? 'No integrators match your selected filters.' : 'No se encontraron integradores con los filtros seleccionados.'}
            </p>
            <button
              onClick={resetAllFilters}
              className="cursor-pointer px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition"
            >
              {language === 'fr' ? 'Réinitialiser tous les filtres' : language === 'en' ? 'Reset all filters' : 'Limpiar todos los filtros'}
            </button>
          </div>
        )}

      </div>

      {/* MODAL 1: MATCHSCORE BREAKDOWN MODAL */}
      <AnimatePresence>
        {matchScoreModalPartner && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs p-4 flex min-h-full items-center justify-center">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 relative my-auto max-h-[90vh] overflow-y-auto"
            >
              {/* Top Close */}
              <button
                onClick={() => setMatchScoreModalPartner(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
                <PartnerLogo partner={matchScoreModalPartner} size="md" />
                <div>
                  <h3 className="font-black text-slate-900 text-lg">
                    {matchScoreModalPartner.name}
                  </h3>
                  <p className="text-xs text-emerald-600 font-extrabold flex items-center gap-1">
                    <BarChart3 className="w-3.5 h-3.5" />
                    <span>Documatch MatchScore™ : {matchScoreModalPartner.matchScore}/100</span>
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed mb-5">
                Le <strong>Documatch MatchScore™</strong> est un algorithme d'évaluation neutre et objectif calculé selon 5 critères clés d'excellence GED & ERP :
              </p>

              {/* Breakdown Bars */}
              <div className="space-y-3.5 text-xs">
                
                {/* 1. GED Experience */}
                <div>
                  <div className="flex justify-between font-bold text-slate-800 mb-1">
                    <span>1. Expérience GED & Logiciels de Gestion</span>
                    <span className="text-blue-600 font-black">{matchScoreModalPartner.matchScoreBreakdown.gedExperience}/20</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full rounded-full" style={{ width: `${(matchScoreModalPartner.matchScoreBreakdown.gedExperience / 20) * 100}%` }}></div>
                  </div>
                </div>

                {/* 2. Certifications */}
                <div>
                  <div className="flex justify-between font-bold text-slate-800 mb-1">
                    <span>2. Certifications Officielles Éditeur</span>
                    <span className="text-blue-600 font-black">{matchScoreModalPartner.matchScoreBreakdown.certifications}/20</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full rounded-full" style={{ width: `${(matchScoreModalPartner.matchScoreBreakdown.certifications / 20) * 100}%` }}></div>
                  </div>
                </div>

                {/* 3. Geo Coverage */}
                <div>
                  <div className="flex justify-between font-bold text-slate-800 mb-1">
                    <span>3. Couverture Géographique & Langues</span>
                    <span className="text-blue-600 font-black">{matchScoreModalPartner.matchScoreBreakdown.geoCoverage}/20</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full rounded-full" style={{ width: `${(matchScoreModalPartner.matchScoreBreakdown.geoCoverage / 20) * 100}%` }}></div>
                  </div>
                </div>

                {/* 4. Sector Focus */}
                <div>
                  <div className="flex justify-between font-bold text-slate-800 mb-1">
                    <span>4. Spécialisation Sectorielle & Projets</span>
                    <span className="text-blue-600 font-black">{matchScoreModalPartner.matchScoreBreakdown.sectorFocus}/20</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full rounded-full" style={{ width: `${(matchScoreModalPartner.matchScoreBreakdown.sectorFocus / 20) * 100}%` }}></div>
                  </div>
                </div>

                {/* 5. Diversity */}
                <div>
                  <div className="flex justify-between font-bold text-slate-800 mb-1">
                    <span>5. Diversité des Solutions Implantées</span>
                    <span className="text-blue-600 font-black">{matchScoreModalPartner.matchScoreBreakdown.solutionsDiversity}/20</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full rounded-full" style={{ width: `${(matchScoreModalPartner.matchScoreBreakdown.solutionsDiversity / 20) * 100}%` }}></div>
                  </div>
                </div>

              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 text-center">
                <button
                  onClick={() => {
                    const p = matchScoreModalPartner;
                    setMatchScoreModalPartner(null);
                    setContactModalPartner(p);
                  }}
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl transition shadow-md"
                >
                  Demander un contact avec cet intégrateur
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 2: LEAD CONTACT FUNNEL MODAL */}
      <AnimatePresence>
        {contactModalPartner && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs p-4 flex min-h-full items-center justify-center">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 relative my-auto max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => {
                  setContactModalPartner(null);
                  setLeadSuccessRef(null);
                }}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {!leadSuccessRef ? (
                <div>
                  <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
                    <img src="https://customer-assets.emergentagent.com/job_7fe777d6-9bad-4a97-9808-a97a60a006ea/artifacts/x40hmr43_nuevo%20logo%20documatch.jpg" alt="Documatch" className="h-8 w-auto object-contain flex-shrink-0" style={{ background: 'transparent' }} />
                    <div>
                      <h3 className="font-black text-slate-900 text-base">
                        Mise en relation directe
                      </h3>
                      <p className="text-xs text-blue-600 font-bold">
                        Intégrateur : {contactModalPartner.name}
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleSendLeadSubmit} className="space-y-3.5 text-xs">
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-extrabold text-slate-700 mb-1">
                          Nom & Prénom *
                        </label>
                        <input
                          type="text"
                          required
                          value={leadName}
                          onChange={(e) => setLeadName(e.target.value)}
                          placeholder="Ex: Jean Dupont"
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-bold text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-extrabold text-slate-700 mb-1">
                          Email professionnel *
                        </label>
                        <input
                          type="email"
                          required
                          value={leadEmail}
                          onChange={(e) => setLeadEmail(e.target.value)}
                          placeholder="jean@entreprise.com"
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-bold text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-extrabold text-slate-700 mb-1">
                          Téléphone *
                        </label>
                        <input
                          type="tel"
                          required
                          value={leadPhone}
                          onChange={(e) => setLeadPhone(e.target.value)}
                          placeholder="+33 6 12 34 56 78"
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-bold text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-extrabold text-slate-700 mb-1">
                          Nom de votre entreprise *
                        </label>
                        <input
                          type="text"
                          required
                          value={leadCompany}
                          onChange={(e) => setLeadCompany(e.target.value)}
                          placeholder="Ex: Groupe Industrie"
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-bold text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-extrabold text-slate-700 mb-1">
                          Taille de projet (utilisateurs)
                        </label>
                        <select
                          value={leadUsers}
                          onChange={(e) => setLeadUsers(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-bold text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                        >
                          <option value="20–200 utilisateurs">20–200 utilisateurs</option>
                          <option value="200–2.000 utilisateurs">200–2.000 utilisateurs</option>
                          <option value="+2.000 utilisateurs">+2.000 utilisateurs</option>
                        </select>
                      </div>
                      <div>
                        <label className="block font-extrabold text-slate-700 mb-1">
                          Pays d'implantation
                        </label>
                        <select
                          value={leadCountry}
                          onChange={(e) => setLeadCountry(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-bold text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                        >
                          <option value="France">France</option>
                          <option value="Belgique">Belgique</option>
                          <option value="Luxembourg">Luxembourg</option>
                          <option value="Espagne">Espagne</option>
                          <option value="Suisse">Suisse</option>
                          <option value="Allemagne">Allemagne</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block font-extrabold text-slate-700 mb-1">
                        Périmètre du projet / Besoins
                      </label>
                      <textarea
                        rows={3}
                        value={leadNotes}
                        onChange={(e) => setLeadNotes(e.target.value)}
                        placeholder="Ex: Dématérialisation factures fournisseurs, intégration ERP Sage et coffre-fort numérique..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-bold text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmittingLead}
                      className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl transition shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmittingLead ? (
                        <span>Envoi en cours...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Envoyer la demande de mise en relation</span>
                        </>
                      )}
                    </button>
                  </form>
                </div>
              ) : (
                /* SUCCESS STATE */
                <div className="text-center py-6">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 mb-2">
                    Demande transmise avec succès !
                  </h3>
                  <p className="text-xs text-slate-600 max-w-xs mx-auto mb-4">
                    Votre demande de mise en relation avec <strong>{contactModalPartner.name}</strong> a été enregistrée.
                  </p>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 mb-6 inline-block">
                    <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Référence Dossier</span>
                    <span className="text-sm font-black text-blue-600 tracking-wider">{leadSuccessRef}</span>
                  </div>
                  <button
                    onClick={() => {
                      setContactModalPartner(null);
                      setLeadSuccessRef(null);
                    }}
                    className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-xl transition cursor-pointer"
                  >
                    Fermer
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
