export type Language = 'es' | 'fr' | 'en';

export interface PartnerProfile {
  empresa: string;
  web?: string;
  contacto: string;
  email: string;
  password?: string;
  paises: string;
  ciudad?: string;
  equipo: string;
  soluciones: string;
  erps?: string;
  sectores?: string;
  descripcion?: string;
  plan: string;
  language: Language;
  submitted_at: string;
  logo?: string;
}

export type ActiveTabRegion = string;
