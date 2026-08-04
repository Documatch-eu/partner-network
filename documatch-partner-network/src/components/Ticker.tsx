import React from 'react';

// Official High-Fidelity Brand Logos
const TICKER_LOGOS = [
  {
    name: 'HubSpot',
    url: '/logos/hubspot.svg',
    scaleClass: 'scale-[1.15]'
  },
  {
    name: 'Salesforce',
    url: '/logos/salesforce.svg',
    scaleClass: 'scale-[1.35]'
  },
  {
    name: 'Odoo',
    url: '/logos/odoo.svg',
    scaleClass: 'scale-[1.2]'
  },
  {
    name: 'Sage',
    url: '/logos/sage.svg',
    scaleClass: 'scale-[1.15]'
  },
  {
    name: 'Yooz',
    url: '/logos/yooz.svg',
    scaleClass: 'scale-[1.1]'
  },
  {
    name: 'Zeendoc',
    url: '/logos/zeendoc.svg',
    scaleClass: 'scale-[1.1]'
  },
  {
    name: 'Microsoft Dynamics',
    url: '/logos/dynamics.svg',
    scaleClass: 'scale-[1.4]'
  },
  {
    name: 'ELO Digital Office',
    url: '/logos/elo.svg',
    scaleClass: 'scale-[1.15]'
  },
  {
    name: 'Cegid',
    url: '/logos/cegid.svg',
    scaleClass: 'scale-[1.15]'
  },
  {
    name: 'Oracle',
    url: '/logos/oracle.svg',
    scaleClass: 'scale-[0.8]'
  },
  {
    name: 'SAP',
    url: '/logos/sap.svg',
    scaleClass: 'scale-[1.15]'
  },
  {
    name: 'Doxis',
    url: '/logos/doxis.svg',
    scaleClass: 'scale-[1.25]'
  },
  {
    name: 'DocuWare',
    url: '/logos/docuware.svg',
    scaleClass: 'scale-[0.96]'
  },
  {
    name: 'OVHcloud',
    url: '/logos/ovh.svg',
    scaleClass: 'scale-[1.2]'
  }
];

export default function Ticker() {
  // Duplicate three times to ensure there are no gaps on any screen width
  const items = [...TICKER_LOGOS, ...TICKER_LOGOS, ...TICKER_LOGOS];

  return (
    <section className="py-6 bg-white overflow-hidden border-b border-slate-200/80 shadow-xs" id="compatibility-ticker">
      <style>{`
        .ticker-wrap {
          width: 100%;
          overflow: hidden;
          background-color: #ffffff;
          border-top: 1px solid #e2e8f0;
          border-bottom: 1px solid #e2e8f0;
          padding: 1.75rem 0;
          display: block;
        }
        .ticker {
          display: flex;
          width: max-content;
          flex-shrink: 0;
          animation: ticker-scroll 32s linear infinite;
          align-items: center;
        }
        .ticker:hover {
          animation-play-state: paused;
        }
        .ticker-item {
          flex-shrink: 0;
          padding: 0 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          user-select: none;
        }
        @media (min-width: 640px) {
          .ticker-item {
            padding: 0 1.5rem;
          }
        }
        @keyframes ticker-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.3333%);
          }
        }
      `}</style>
      
      <div className="ticker-wrap">
        <div className="ticker">
          {items.map((item, index) => (
            <div
              key={index}
              className="ticker-item transition-all duration-300 opacity-90 hover:opacity-100 transform hover:scale-105"
              title={item.name}
            >
              {item.name === 'Doxis' ? (
                <div className="h-11 px-4 bg-slate-50/90 border border-slate-200 rounded-xl shadow-xs flex items-center justify-center gap-2 select-none">
                  <img
                    src={item.url}
                    alt="Doxis mascot"
                    className="h-7 w-7 object-contain pointer-events-none select-none"
                    referrerPolicy="no-referrer"
                  />
                  <span className="font-sans font-extrabold text-slate-900 tracking-tight text-lg select-none leading-none">
                    Doxis
                  </span>
                </div>
              ) : (
                <div className="h-11 px-4 bg-slate-50/90 border border-slate-200 rounded-xl shadow-xs flex items-center justify-center">
                  <img
                    src={item.url}
                    alt={`${item.name} logo`}
                    className={`h-7 max-h-7 w-auto max-w-[140px] object-contain pointer-events-none select-none ${item.scaleClass || ''}`}
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
