import React, { useEffect } from 'react';
import { Language } from '../types';

interface SEOAndGeoProps {
  language: Language;
}

export default function SEOAndGeoManager({ language }: SEOAndGeoProps) {
  useEffect(() => {
    // 1. Update HTML language attribute
    document.documentElement.lang = language;

    // 2. Localized Meta Content Data
    const seoData = {
      es: {
        title: 'Documatch Partner Network - Red Europea de Integradores GED, ERP y CRM',
        description: 'La red europea líder de integradores y consultores de software GED, ERP y CRM. Encuentra partners locales cualificados en Madrid, Barcelona, Valencia, País Vasco y toda España. Registro gratuito de perfiles.',
        keywords: 'GED, ERP, CRM, integradores, partners, software de gestión, implantación ERP, consultoría informática, Madrid, Barcelona, digitalización, España, Europa, matching inteligente',
        geoRegion: 'ES',
        geoPlacename: 'Madrid, Barcelona, Valencia, Sevilla, Zaragoza, Málaga, Bilbao',
        geoPosition: '40.416775;-3.703790',
        icbm: '40.416775, -3.703790',
        ogTitle: 'Documatch Partner Network - Directorio de Integradores GED, ERP y CRM',
        ogDescription: 'Encuentra y regístrate en la mayor red europea de consultores e integradores de software. Conexión directa por ubicación y especialidad.',
        schema: {
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "Documatch Partner Network",
          "alternateName": ["Documatch España", "Documatch GED ERP CRM"],
          "url": "https://documatch.eu/",
          "description": "Directorio nacional y europeo de integradores de sistemas de gestión documental, ERP y CRM con geolocalización.",
          "inLanguage": "es-ES",
          "publisher": {
            "@type": "Organization",
            "name": "Documatch Europe",
            "logo": {
              "@type": "ImageObject",
              "url": "https://customer-assets.emergentagent.com/job_7fe777d6-9bad-4a97-9808-a97a60a006ea/artifacts/x40hmr43_nuevo%20logo%20documatch.jpg"
            },
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Madrid",
              "addressCountry": "ES"
            }
          },
          "audience": {
            "@type": "Audience",
            "audienceType": "Enterprise Buyers, IT Managers, Integrators"
          },
          "areaServed": [
            { "@type": "Country", "name": "España" },
            { "@type": "Country", "name": "Francia" },
            { "@type": "Country", "name": "Portugal" },
            { "@type": "Country", "name": "Andorra" }
          ]
        }
      },
      fr: {
        title: 'Documatch Partner Network - Réseau Européen d\'Intégrateurs GED, ERP et CRM',
        description: 'Le premier réseau européen d\'intégrateurs et experts GED, ERP et CRM. Trouvez des partenaires locaux qualifiés à Paris, Lyon, Marseille, Toulouse, Lille et toute la France. Inscription gratuite.',
        keywords: 'GED, ERP, CRM, intégrateurs, partenaires, progiciel de gestion, dématérialisation, transition numérique, Paris, Lyon, Marseille, France, Europe, mise en relation qualifiée',
        geoRegion: 'FR',
        geoPlacename: 'Paris, Lyon, Marseille, Toulouse, Nice, Nantes, Strasbourg, Montpellier, Bordeaux, Lille',
        geoPosition: '48.856614;2.352222',
        icbm: '48.856614, 2.352222',
        ogTitle: 'Documatch Partner Network - Annuaire d\'Intégrateurs GED, ERP et CRM',
        ogDescription: 'Rejoignez le réseau européen d\'intégrateurs de logiciels d\'entreprise. Améliorez votre visibilité et recevez des opportunités qualifiées par IA.',
        schema: {
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "Documatch Partner Network",
          "alternateName": ["Documatch France", "Documatch Dématérialisation"],
          "url": "https://documatch.eu/",
          "description": "Annuaire et réseau d'intégrateurs de solutions de gestion documentaire, progiciels ERP et outils CRM en France et Europe.",
          "inLanguage": "fr-FR",
          "publisher": {
            "@type": "Organization",
            "name": "Documatch Europe",
            "logo": {
              "@type": "ImageObject",
              "url": "https://customer-assets.emergentagent.com/job_7fe777d6-9bad-4a97-9808-a97a60a006ea/artifacts/x40hmr43_nuevo%20logo%20documatch.jpg"
            },
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Paris",
              "addressCountry": "FR"
            }
          },
          "audience": {
            "@type": "Audience",
            "audienceType": "Responsables Informatiques, DSI, Intégrateurs"
          },
          "areaServed": [
            { "@type": "Country", "name": "France" },
            { "@type": "Country", "name": "Belgique" },
            { "@type": "Country", "name": "Suisse" },
            { "@type": "Country", "name": "Luxembourg" }
          ]
        }
      },
      en: {
        title: 'Documatch Partner Network - European Network of EDM, ERP & CRM Integrators',
        description: 'The leading European network of EDM, ERP, and CRM system integrators. Find qualified local partners in London, Paris, Madrid, Brussels, Amsterdam, and across Europe. Free profile registration.',
        keywords: 'EDM, ERP, CRM, system integrators, business software partners, enterprise software, Paris, London, Madrid, digital transformation, Europe, AI-driven business matching',
        geoRegion: 'EU',
        geoPlacename: 'London, Paris, Madrid, Brussels, Amsterdam, Frankfurt, Berlin, Dublin',
        geoPosition: '50.850340;4.351710',
        icbm: '50.850340, 4.351710',
        ogTitle: 'Documatch Partner Network - EDM, ERP & CRM Integrators Directory',
        ogDescription: 'Find and connect with top enterprise software partners and integrators in Europe. AI-driven directory with advanced regional filters.',
        schema: {
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "Documatch Partner Network",
          "alternateName": ["Documatch International", "Documatch IT Directory"],
          "url": "https://documatch.eu/",
          "description": "European-wide directory of business software system integrators specializing in document management, ERP, and CRM solutions.",
          "inLanguage": "en-US",
          "publisher": {
            "@type": "Organization",
            "name": "Documatch Europe",
            "logo": {
              "@type": "ImageObject",
              "url": "https://customer-assets.emergentagent.com/job_7fe777d6-9bad-4a97-9808-a97a60a006ea/artifacts/x40hmr43_nuevo%20logo%20documatch.jpg"
            },
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Brussels",
              "addressCountry": "BE"
            }
          },
          "audience": {
            "@type": "Audience",
            "audienceType": "IT Directors, Business Owners, Software Integrators"
          },
          "areaServed": [
            { "@type": "Country", "name": "United Kingdom" },
            { "@type": "Country", "name": "Germany" },
            { "@type": "Country", "name": "Netherlands" },
            { "@type": "Country", "name": "Belgium" },
            { "@type": "Country", "name": "Spain" },
            { "@type": "Country", "name": "France" },
            { "@type": "Country", "name": "Italy" }
          ]
        }
      }
    };

    const activeSeo = seoData[language] || seoData.es;

    // A. Update Page Title
    document.title = activeSeo.title;

    // B. Helper to update/create meta tags
    const updateOrCreateMeta = (nameOrProperty: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${nameOrProperty}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, nameOrProperty);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // C. Apply SEO and GEO Meta Updates
    updateOrCreateMeta('description', activeSeo.description);
    updateOrCreateMeta('keywords', activeSeo.keywords);
    
    // Geographic targets
    updateOrCreateMeta('geo.region', activeSeo.geoRegion);
    updateOrCreateMeta('geo.placename', activeSeo.geoPlacename);
    updateOrCreateMeta('geo.position', activeSeo.geoPosition);
    updateOrCreateMeta('ICBM', activeSeo.icbm);

    // OpenGraph Tags
    updateOrCreateMeta('og:title', activeSeo.ogTitle, true);
    updateOrCreateMeta('og:description', activeSeo.ogDescription, true);

    // Twitter Tags
    updateOrCreateMeta('twitter:title', activeSeo.ogTitle);
    updateOrCreateMeta('twitter:description', activeSeo.ogDescription);

    // D. Update JSON-LD Dynamic Schema
    const schemaScript = document.getElementById('seo-schema');
    if (schemaScript) {
      schemaScript.innerHTML = JSON.stringify(activeSeo.schema, null, 2);
    }
  }, [language]);

  return null; // This component runs entirely as an effect manager and doesn't render any UI
}
