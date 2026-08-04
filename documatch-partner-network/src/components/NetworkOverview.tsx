import React, { useState, useMemo, useEffect, useRef } from 'react';
import * as d3 from 'd3';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Language } from '../types';

interface RegionItem {
  name: string;
  count: number;
  query?: string;
}

interface CountryData {
  id: string;
  name: Record<Language, string>;
  partners: number;
  topSpec: string;
  regions: RegionItem[];
  growth: string;
  // Representative coordinates for labels/dots
  centerX: number;
  centerY: number;
  path: string; // SVG path for country drawing
}

interface NetworkOverviewProps {
  language: Language;
  onFilterCountry: (searchQuery: string) => void;
  translations: Record<string, any>;
}

export default function NetworkOverview({ language, onFilterCountry, translations }: NetworkOverviewProps) {
  const t = (key: string) => translations[key] || key;

  // 1. Precise country partner dataset representing Spain, France, Germany, Belgium, Netherlands, Switzerland, Luxembourg
  const countriesData: CountryData[] = useMemo(() => [
    {
      id: 'FR',
      name: { es: 'Francia', fr: 'France', en: 'France' },
      partners: 60,
      topSpec: 'GED, ERP, CRM, Content Management',
      growth: '+18% YoY',
      centerX: 300,
      centerY: 280,
      regions: [
        { name: 'Île-de-France (Paris)', count: 10, query: 'Île-de-France' },
        { name: 'Auvergne-Rhône-Alpes (Lyon)', count: 10, query: 'Auvergne-Rhône-Alpes' },
        { name: "Provence-Alpes-Côte d'Azur (Marseille)", count: 10, query: 'PACA' },
        { name: 'Normandie (Rouen)', count: 10, query: 'Normandie' },
        { name: 'Hauts-de-France (Lille)', count: 10, query: 'Hauts-de-France' },
        { name: 'Grand Est (Strasbourg)', count: 10, query: 'Grand Est' }
      ],
      // Highly realistic custom vector path representing France with detailed coastlines & borders
      path: 'M 245 325 L 240 308 L 252 295 L 228 288 L 234 275 L 248 274 L 258 258 L 274 259 L 272 245 L 288 245 L 310 215 L 328 214 L 332 222 L 350 224 L 358 242 L 362 268 L 360 282 L 365 292 L 358 318 L 348 322 L 340 328 L 332 324 L 315 330 L 295 345 Z'
    },
    {
      id: 'ES',
      name: { es: 'España', fr: 'Espagne', en: 'Spain' },
      partners: 30,
      topSpec: 'DocuWare, SAP, Odoo ERP, RPA, Sage',
      growth: '+28% YoY',
      centerX: 230,
      centerY: 380,
      regions: [
        { name: 'Comunidad de Madrid (Madrid & Centro)', count: 10, query: 'Madrid' },
        { name: 'Cataluña & Levante (Barcelona & Valencia)', count: 10, query: 'Barcelona' },
        { name: 'Andalucía, Norte & Sur (Sevilla, Bilbao, Vigo)', count: 10, query: 'Andalucía' }
      ],
      // Highly realistic custom vector path representing Spain & Balearic Islands
      path: 'M 160 345 L 185 340 L 210 335 L 245 325 L 270 332 L 295 345 L 288 368 L 278 385 L 265 410 L 255 425 L 235 428 L 220 420 L 212 410 L 185 412 L 182 380 L 175 372 L 178 355 Z M 305 365 L 315 362 L 310 370 Z'
    },
    {
      id: 'DE',
      name: { es: 'Alemania', fr: 'Allemagne', en: 'Germany' },
      partners: 30,
      topSpec: 'ELO DMS, OpenText, DocuWare GmbH, Doxis',
      growth: '+22% YoY',
      centerX: 390,
      centerY: 180,
      regions: [
        { name: 'Bayern & Baden-Württemberg (München, Stuttgart)', count: 10, query: 'Bayern' },
        { name: 'NRW & Hessen (Köln, Düsseldorf, Frankfurt)', count: 10, query: 'NRW' },
        { name: 'Berlin, Nord & Ost (Berlin, Hamburg, Leipzig)', count: 10, query: 'Berlin' }
      ],
      // Highly realistic custom vector path representing Germany
      path: 'M 332 214 L 335 185 L 345 160 L 368 152 L 368 135 L 378 115 L 386 115 L 388 138 L 402 136 L 418 142 L 434 135 L 438 160 L 428 185 L 435 210 L 418 228 L 410 238 L 398 234 L 380 248 L 364 268 L 362 242 L 350 224 L 332 222 Z'
    },
    {
      id: 'BE',
      name: { es: 'Bélgica', fr: 'Belgique', en: 'Belgium' },
      partners: 25,
      topSpec: 'Alfresco, Odoo Suite, Sharepoint, Easi, Delaware',
      growth: '+20% YoY',
      centerX: 325,
      centerY: 205,
      regions: [
        { name: 'Bruxelles & Wallonie (Bruxelles, Namur, Liège)', count: 15, query: 'Bruxelles' },
        { name: 'Flanders & Antwerpen (Ghent, Antwerpen, Kortrijk)', count: 10, query: 'Flanders' }
      ],
      // Highly realistic custom vector path representing Belgium
      path: 'M 310 215 L 328 214 L 332 222 L 340 216 L 338 200 L 324 195 L 312 205 Z'
    },
    {
      id: 'NL',
      name: { es: 'Países Bajos', fr: 'Pays-Bas', en: 'Netherlands' },
      partners: 25,
      topSpec: 'Exact ERP, Sharepoint DMS, AFAS Suite, Conclusion',
      growth: '+19% YoY',
      centerX: 342,
      centerY: 172,
      regions: [
        { name: 'Randstad (Amsterdam, Utrecht, Rotterdam, Delft)', count: 13, query: 'Randstad' },
        { name: 'Brabant & Noord (Eindhoven, Arnhem, Groningen)', count: 12, query: 'Brabant' }
      ],
      // Highly realistic custom vector path representing Netherlands
      path: 'M 324 195 L 338 200 L 345 160 L 368 152 L 355 142 L 338 154 L 328 172 Z'
    },
    {
      id: 'CH',
      name: { es: 'Suiza', fr: 'Suisse', en: 'Switzerland' },
      partners: 25,
      topSpec: 'Abacus ERP, DocuWare, ELO Office, ELCA, TI&M',
      growth: '+16% YoY',
      centerX: 371,
      centerY: 278,
      regions: [
        { name: 'Suisse Romande (Genève, Lausanne, Neuchâtel)', count: 12, query: 'Romandie' },
        { name: 'Deutschschweiz (Zürich, Basel, Bern, St. Gallen)', count: 13, query: 'Zürich' }
      ],
      // Highly realistic custom vector path representing Switzerland
      path: 'M 358 282 L 364 268 L 380 264 L 388 274 L 382 288 L 372 292 Z'
    },
    {
      id: 'LUX',
      name: { es: 'Luxemburgo', fr: 'Luxembourg', en: 'Luxembourg' },
      partners: 20,
      topSpec: 'SAP Business One, Sharepoint DMS, LuxDoc, NSI',
      growth: '+14% YoY',
      centerX: 331,
      centerY: 217,
      regions: [
        { name: 'Luxembourg-Ville & Centre (City, Windhof, Leudelange)', count: 20, query: 'Luxembourg' }
      ],
      // Highly realistic custom vector path representing Luxembourg
      path: 'M 328 214 L 332 222 L 335 218 L 330 215 Z'
    }
  ], []);

  // GPS Coordinates for the 7 partner countries
  const countryCoords: Record<string, [number, number]> = useMemo(() => ({
    FR: [46.603354, 1.888334],
    ES: [40.463667, -3.74922],
    DE: [51.165691, 10.451526],
    BE: [50.503887, 4.469936],
    NL: [52.132633, 5.291266],
    CH: [46.818188, 8.227512],
    LUX: [49.815273, 6.129583]
  }), []);

  // Active highlighted country state
  const [selectedId, setSelectedId] = useState<string>(() => {
    if (language === 'es') return 'ES';
    if (language === 'en') return 'DE';
    return 'FR';
  });
  const [mapType, setMapType] = useState<'streets' | 'satellite'>('streets');

  // Auto-focus map country when language changes
  useEffect(() => {
    if (language === 'es') {
      setSelectedId('ES');
    } else if (language === 'en') {
      setSelectedId('DE');
    } else if (language === 'fr') {
      setSelectedId('FR');
    }
  }, [language]);

  // Leaflet references
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const activeCircleRef = useRef<L.Circle | null>(null);

  // Dynamic selected country details
  const selectedCountry = useMemo(() => {
    return countriesData.find(c => c.id === selectedId) || countriesData[0];
  }, [selectedId, countriesData]);

  // 3. D3 Color scale setup dynamically mapping density numbers
  const d3ColorScale = useMemo(() => {
    const partnerCounts = countriesData.map(c => c.partners);
    const maxP = d3.max(partnerCounts) || 60;
    const minP = d3.min(partnerCounts) || 8;

    // Continuous blue scale from subtle tint to deep corporate blue
    return d3.scaleLinear<string>()
      .domain([0, minP, maxP * 0.4, maxP])
      .range(['#cbd5e1', '#93c5fd', '#2563eb', '#1d4ed8']);
  }, [countriesData]);

  // Action: Filter current Directory and scroll
  const handleViewIntegrators = (countryName: string) => {
    // Perform filtering callback
    onFilterCountry(countryName);

    // Scroll smoothly to the directory section
    const targetElement = document.getElementById('directorio') || document.getElementById('buscar');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // --- LEAFLET MAP LIFECYCLE & INITIALIZATION ---
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Clean up previous map if container has leaflet instance
    if ((mapContainerRef.current as any)._leaflet_id) {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    }

    // Initialize Leaflet Map
    const map = L.map(mapContainerRef.current, {
      center: [47.5, 4.0], // Centered in Western Europe
      zoom: 5,
      zoomControl: true,
      attributionControl: true,
      scrollWheelZoom: false // Prevent accidental scrolling while browsing the page
    });

    mapRef.current = map;

    // Trigger invalidateSize after initialization to prevent grey area rendering bug
    const timer = setTimeout(() => {
      if (mapRef.current) {
        mapRef.current.invalidateSize();
      }
    }, 200);

    return () => {
      clearTimeout(timer);
      if (activeCircleRef.current) {
        try { activeCircleRef.current.remove(); } catch (e) {}
        activeCircleRef.current = null;
      }
      for (const key in markersRef.current) {
        const m = markersRef.current[key];
        if (m) {
          try { m.remove(); } catch (e) {}
        }
      }
      markersRef.current = {};
      if (tileLayerRef.current) {
        try { tileLayerRef.current.remove(); } catch (e) {}
        tileLayerRef.current = null;
      }
      if (mapRef.current) {
        try { mapRef.current.remove(); } catch (e) {}
        mapRef.current = null;
      }
    };
  }, []);

  // Sync Map Tiles (Streets vs Satellite)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      try { tileLayerRef.current.remove(); } catch (e) {}
    }

    const tileUrl = mapType === 'streets'
      ? 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png'
      : 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';

    const attribution = mapType === 'streets'
      ? '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      : 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community';

    try {
      tileLayerRef.current = L.tileLayer(tileUrl, { attribution }).addTo(map);
    } catch (e) {
      console.error("Error adding tile layer:", e);
    }
  }, [mapType]);

  // Sync Markers & Click Actions
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    countriesData.forEach(c => {
      const rawCoords = countryCoords[c.id];
      if (!rawCoords || !Array.isArray(rawCoords) || rawCoords.length !== 2) {
        return;
      }
      const lat = Number(rawCoords[0]);
      const lng = Number(rawCoords[1]);
      if (isNaN(lat) || isNaN(lng)) return;

      let latLng: L.LatLng;
      try {
        latLng = L.latLng(lat, lng);
        if (!latLng || isNaN(latLng.lat) || isNaN(latLng.lng)) return;
      } catch (e) {
        return;
      }

      const isSelected = selectedId === c.id;

      // Custom Glowing Ping Marker HTML
      const icon = L.divIcon({
        className: 'custom-leaflet-marker-wrapper',
        html: `
          <div class="relative flex items-center justify-center cursor-pointer">
            <!-- Ripple/Glow ring animation -->
            <div class="absolute w-12 h-12 rounded-full bg-blue-500/20 animate-ping" style="animation-duration: 2.2s;"></div>
            <!-- Pin shape badge -->
            <div class="relative w-10 h-10 rounded-full border-2 ${
              isSelected
                ? 'bg-blue-600 border-white scale-110 shadow-lg shadow-blue-500/40 text-white'
                : 'bg-white border-blue-600 shadow-md text-blue-600 hover:scale-105 hover:border-blue-700 transition'
            } flex flex-col items-center justify-center transition-all duration-200">
              <span class="text-[9px] font-black uppercase text-slate-400 tracking-tighter leading-none -mt-0.5">${c.id}</span>
              <span class="text-[12px] font-black leading-none">${c.partners}</span>
            </div>
          </div>
        `,
        iconSize: [44, 44],
        iconAnchor: [22, 22]
      });

      // Update existing marker icon if already created
      if (markersRef.current[c.id]) {
        try {
          markersRef.current[c.id].setIcon(icon);
        } catch (e) {
          console.error(`Error updating marker icon for ${c.id}:`, e);
        }
      } else {
        try {
          const marker = L.marker(latLng, { icon })
            .addTo(map)
            .on('click', () => {
              setSelectedId(c.id);
              const queryTerm = c.id === 'FR' ? 'France' :
                                c.id === 'ES' ? 'Spain' :
                                c.id === 'DE' ? 'Germany' :
                                c.id === 'BE' ? 'Belgium' :
                                c.id === 'NL' ? 'Netherlands' :
                                c.id === 'CH' ? 'Switzerland' :
                                c.id === 'LUX' ? 'Luxembourg' : c.name.en;
              onFilterCountry(queryTerm);
            });

          // Tooltip overlay
          marker.bindTooltip(`
            <div class="px-2.5 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-bold shadow-lg flex items-center gap-1.5">
              <span>📍</span>
              <span>${c.name[language] || c.name.en}</span>
              <span class="bg-blue-500/30 px-1.5 py-0.5 rounded text-[10px] text-blue-300">${c.partners} partners</span>
            </div>
          `, {
            direction: 'top',
            offset: [0, -15],
            opacity: 0.98,
            permanent: false
          });

          markersRef.current[c.id] = marker;
        } catch (err) {
          console.error(`Error creating marker for country ${c.id}:`, err);
        }
      }
    });
  }, [selectedId, countriesData, language, countryCoords, onFilterCountry]);

  // Sync Camera FlyTo Animation & Coverage Highlight Circle
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedId) return;

    const rawCoords = countryCoords[selectedId];
    if (!rawCoords || !Array.isArray(rawCoords) || rawCoords.length !== 2) {
      return;
    }

    const lat = Number(rawCoords[0]);
    const lng = Number(rawCoords[1]);
    if (isNaN(lat) || isNaN(lng)) {
      return;
    }

    let latLng: L.LatLng;
    try {
      latLng = L.latLng(lat, lng);
      if (!latLng || isNaN(latLng.lat) || isNaN(latLng.lng)) {
        return;
      }
    } catch (err) {
      return;
    }

    // Smooth pan/fly camera to country center or central European cluster
    try {
      if (map.getContainer() && map.getContainer().offsetWidth > 0) {
        if (language === 'en' && selectedId === 'DE') {
          // Fit bounds covering Germany, Netherlands, Switzerland, Belgium, and Luxembourg
          map.flyToBounds([
            [45.8, 2.5],  // Southwest (covering Switzerland, Belgium, Luxembourg)
            [53.8, 12.0]  // Northeast (covering Germany, Netherlands)
          ], {
            animate: true,
            duration: 1.2,
            padding: [20, 20]
          });
        } else {
          const targetZoom = selectedId === 'LUX' ? 7.5 : selectedId === 'BE' ? 7 : 6;
          map.flyTo(latLng, targetZoom, {
            animate: true,
            duration: 1.2
          });
        }
      }
    } catch (e) {
      console.error("Error in map camera animation:", e);
    }

    // Update active circle footprint boundary
    if (activeCircleRef.current) {
      try {
        activeCircleRef.current.remove();
      } catch (e) {}
      activeCircleRef.current = null;
    }

    const partnersCount = selectedCountry?.partners ?? 0;
    const radius = (isNaN(partnersCount) ? 0 : partnersCount) * 4000 + 40000;

    try {
      activeCircleRef.current = L.circle(latLng, {
        radius: radius,
        color: '#2563eb',
        fillColor: '#3b82f6',
        fillOpacity: 0.12,
        weight: 1.5,
        dashArray: '5, 5'
      }).addTo(map);
    } catch (e) {
      console.error("Error creating active circle:", e);
    }

    return () => {
      if (activeCircleRef.current) {
        try {
          activeCircleRef.current.remove();
        } catch (e) {}
        activeCircleRef.current = null;
      }
    };
  }, [selectedId, countryCoords, selectedCountry, language]);

  return (
    <section id="cobertura-mapa" className="py-24 bg-gradient-to-b from-blue-50/50 via-slate-50 to-blue-50/30 border-b border-blue-100/80 text-slate-900">
      {/* Dynamic CSS styles to clean Leaflet icon elements and make maps responsive */}
      <style>{`
        .leaflet-div-icon {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
        }
        .leaflet-container {
          font-family: inherit;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold tracking-widest text-blue-900 uppercase bg-blue-100 px-3 py-1 rounded-full border border-blue-200">
            Network Overview
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3 tracking-tight">
            {t('networkTitle')}
          </h2>
          <p className="text-lg text-slate-600 mt-4 leading-relaxed font-medium">
            {t('networkSubtitle')}
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Map Column (8/12 - Enriched & Bigger) */}
          <div className="lg:col-span-8 bg-white border border-blue-200/80 rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-xl">
            <div className="flex items-center justify-between mb-4 z-[1000]">
              <h3 className="font-extrabold text-slate-900 text-sm tracking-wider uppercase flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse"></span>
                {t('trustCountries')}
              </h3>
              
              {/* Scale Legend */}
              <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-300 bg-slate-900/90 border border-slate-700 px-2.5 py-1 rounded-lg">
                <span>{t('networkStatsDensity')}:</span>
                <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: d3ColorScale(8) }}></span>
                <span>8</span>
                <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: d3ColorScale(20) }}></span>
                <span>20</span>
                <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: d3ColorScale(60) }}></span>
                <span>60+</span>
              </div>
            </div>

            {/* Interactive Real Map Container (Leaflet) */}
            <div className="w-full relative rounded-2xl overflow-hidden border border-slate-700/80 shadow-inner z-10" style={{ height: '520px' }}>
              <div ref={mapContainerRef} className="w-full h-full" style={{ minHeight: '520px' }} />

              {/* Styled Maps Selector Switcher overlay */}
              <div className="absolute top-3 right-3 z-[1000] flex bg-slate-900/90 backdrop-blur-sm border border-slate-700 rounded-xl p-1 shadow-md gap-0.5">
                <button
                  type="button"
                  onClick={() => setMapType('streets')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition duration-150 flex items-center gap-1 cursor-pointer ${
                    mapType === 'streets'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  🗺️ {language === 'fr' ? 'Plan' : language === 'en' ? 'Map' : 'Mapa'}
                </button>
                <button
                  type="button"
                  onClick={() => setMapType('satellite')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition duration-150 flex items-center gap-1 cursor-pointer ${
                    mapType === 'satellite'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  🛰️ {language === 'fr' ? 'Satellite' : language === 'en' ? 'Satellite' : 'Satélite'}
                </button>
              </div>

              {/* Legend Box bottom-right overlay */}
              <div className="absolute bottom-3 right-3 z-[1000] bg-slate-900/90 backdrop-blur-sm border border-slate-700 rounded-xl p-2.5 shadow-md text-[10px] text-slate-300 max-w-[150px] pointer-events-none">
                <p className="font-bold text-white mb-1">🗺️ {language === 'fr' ? 'Légende' : language === 'en' ? 'Legend' : 'Leyenda'}</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="w-2.5 h-2.5 rounded-full border border-blue-400 bg-blue-500/30 animate-pulse inline-block"></span>
                  <span>{language === 'fr' ? 'Couverture active' : language === 'en' ? 'Active footprint' : 'Cobertura activa'}</span>
                </div>
              </div>
            </div>

            {/* Hint footer */}
            <p className="text-[12px] text-slate-300 font-medium text-center bg-slate-900 border border-slate-700/80 rounded-xl py-2.5 px-4 shadow-sm z-10 mt-4">
              💡 {t('networkInteractiveHint')}
            </p>
          </div>

          {/* Dynamic Stats Panel (4/12 - High Contrast Light Theme) */}
          <div className="lg:col-span-4 bg-white border border-blue-200/90 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xl">
            <div>
              {/* Header Country Identity */}
              <div className="flex items-center justify-between border-b border-blue-100 pb-5 mb-6">
                <div>
                  <span className="text-[11px] font-extrabold text-blue-700 uppercase tracking-widest">
                    {t('networkDetailsTitle')}
                  </span>
                  <h4 className="text-2xl font-black text-slate-900 mt-1 flex items-center gap-2">
                    {selectedCountry.name[language] || selectedCountry.name.es}
                    <span className="text-sm font-medium bg-emerald-50 text-emerald-800 px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      {selectedCountry.growth}
                    </span>
                  </h4>
                </div>
                <div className="w-12 h-12 bg-blue-50 text-blue-700 rounded-xl flex items-center justify-center font-black text-xl border border-blue-200 shadow-xs">
                  {selectedCountry.id}
                </div>
              </div>

              {/* Total Active counter card */}
              <div className="bg-blue-50/70 border border-blue-100 rounded-2xl p-4 mb-6">
                <div className="text-xs font-black text-blue-800 uppercase tracking-wider">{t('networkStatsPartners')}</div>
                <div className="text-4xl font-black text-blue-600 mt-1">{selectedCountry.partners}</div>
              </div>

              {/* Top specializations */}
              <div className="mb-6">
                <h5 className="text-xs font-black text-slate-500 uppercase tracking-wider mb-2">{t('networkTopTechs')}</h5>
                <p className="text-sm text-slate-800 font-bold leading-relaxed flex items-center gap-2 bg-slate-50 border border-slate-200/80 px-3.5 py-3 rounded-xl shadow-xs">
                  <span className="text-lg">⚙️</span>
                  {selectedCountry.topSpec}
                </p>
              </div>

              {/* Regional density split progress list */}
              <div className="mb-8">
                <h5 className="text-xs font-black text-slate-500 uppercase tracking-wider mb-3 flex items-center justify-between">
                  <span>{t('networkActiveMarkets')}</span>
                  <span className="text-[10px] text-blue-700 font-extrabold bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200/60 animate-pulse">
                    {language === 'fr' ? 'Cliquez pour filtrer' : language === 'en' ? 'Click to filter' : 'Haz clic para filtrar'}
                  </span>
                </h5>
                <div className="space-y-2.5">
                  {selectedCountry.regions.map((region, idx) => {
                    const maxRegionVal = 12; // Normalizer
                    const pct = Math.min((region.count / maxRegionVal) * 100, 100);
                    const filterTerm = region.query || region.name;

                    return (
                      <button
                        key={idx}
                        onClick={() => handleViewIntegrators(filterTerm)}
                        className="w-full text-left p-3 rounded-xl transition duration-200 bg-slate-50/80 hover:bg-blue-50 border border-slate-200/80 hover:border-blue-300 group cursor-pointer block shadow-xs"
                        title={language === 'fr' ? `Filtrer par ${region.name}` : language === 'en' ? `Filter by ${region.name}` : `Filtrar por ${region.name}`}
                      >
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs font-extrabold items-center">
                            <span className="text-slate-900 group-hover:text-blue-700 transition duration-150 flex items-center gap-1.5">
                              <span>{region.name}</span>
                              <svg className="w-3.5 h-3.5 text-blue-600 transition-all duration-200 transform translate-x-[-2px] group-hover:translate-x-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                              </svg>
                            </span>
                            <span className="text-blue-700 bg-blue-100/80 group-hover:bg-blue-200/80 px-2.5 py-0.5 rounded-md border border-blue-200 text-[10px] font-black transition">
                              {region.count} partners
                            </span>
                          </div>
                          <div className="w-full bg-slate-200/80 rounded-full h-2 overflow-hidden">
                            <div 
                              className="bg-blue-600 group-hover:bg-blue-700 h-full rounded-full transition-all duration-700 ease-out"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Call To Action filtering button */}
            <button
              onClick={() => handleViewIntegrators(selectedCountry.name[language] || selectedCountry.name.es)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm py-4 px-6 rounded-xl transition duration-200 flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 active:scale-[0.99] cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
              {t('networkViewIntegrators')} ({selectedCountry.name[language] || selectedCountry.name.es})
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
