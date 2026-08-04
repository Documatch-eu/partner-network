import React, { useEffect } from 'react';
import { Language } from '../types';

export type LegalModalType = 'aviso' | 'cookies' | 'privacidad' | 'terminos' | null;

interface LegalModalProps {
  type: LegalModalType;
  language: Language;
  onClose: () => void;
}

export default function LegalModal({ type, language, onClose }: LegalModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!type) return null;

  const content: Record<string, Record<Language, { title: string; body: React.ReactNode }>> = {
    aviso: {
      es: {
        title: 'Aviso Legal',
        body: (
          <div className="space-y-4">
            <h4 className="font-extrabold text-slate-900">Editor del sitio</h4>
            <p>Documatch es un servicio de comparación de soluciones de gestión electrónica de documentos destinado a empresas.</p>
            <p>Email de contacto: <a href="mailto:info@documatch.eu" className="text-blue-600 underline font-semibold">info@documatch.eu</a></p>
            <p>
              Director de publicación: Documatch<br />
              SIREN: 992 752 980, sociedad registrada en Francia<br />
              IVA no aplicable conforme al artículo 293 B del Código General de Impuestos.
            </p>
            <h4 className="font-extrabold text-slate-900 pt-2">Alojamiento</h4>
            <p>El sitio Documatch.eu está alojado por OVH.<br />Dirección: 2 rue Kellermann, 59100 Roubaix, Francia.<br />Teléfono: +33 9 72 10 10 07.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Propiedad intelectual</h4>
            <p>Todo el contenido del sitio Documatch.eu (textos, imágenes, logotipos, elementos gráficos) está protegido por el derecho de propiedad intelectual y es propiedad exclusiva de Documatch o sus socios. Cualquier reproducción o explotación no autorizada está prohibida.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Responsabilidad</h4>
            <p>Documatch se esfuerza por proporcionar información fiable y actualizada regularmente. Sin embargo, no se garantiza la exactitud o exhaustividad de la información presentada. El usuario reconoce utilizar esta información bajo su propia responsabilidad.</p>
          </div>
        )
      },
      fr: {
        title: 'Mentions Légales',
        body: (
          <div className="space-y-4">
            <h4 className="font-extrabold text-slate-900">Éditeur du site</h4>
            <p>Documatch est un service de comparaison de solutions de gestion électronique de documents destiné aux entreprises.</p>
            <p>Email : <a href="mailto:info@documatch.eu" className="text-blue-600 underline font-semibold">info@documatch.eu</a></p>
            <p>
              Directeur de publication : Documatch<br />
              SIREN : 992 752 980, société enregistrée en France<br />
              TVA non applicable conformément à l’article 293 B du Code Général des Impôts.
            </p>
            <h4 className="font-extrabold text-slate-900 pt-2">Hébergement</h4>
            <p>Le site Documatch.eu est hébergé par OVH.<br />Adresse : 2 rue Kellermann, 59100 Roubaix, France.<br />Téléphone : +33 9 72 10 10 07.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Propriété intellectuelle</h4>
            <p>Tout le contenu du site Documatch.eu est protégé et est la propriété exclusive de Documatch ou de ses partenaires. Toute reproduction non autorisée est interdite.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Responsabilité</h4>
            <p>Documatch s’efforce de fournir des informations fiables et régulièrement mises à jour. Toutefois, l’exactitude ou l’exhaustivité des informations présentées ne peut être garantie.</p>
          </div>
        )
      },
      en: {
        title: 'Legal Notice',
        body: (
          <div className="space-y-4">
            <h4 className="font-extrabold text-slate-900">Site Publisher</h4>
            <p>Documatch is a document management solution comparison service for businesses.</p>
            <p>Contact email: <a href="mailto:info@documatch.eu" className="text-blue-600 underline font-semibold">info@documatch.eu</a></p>
            <p>
              Publication director: Documatch<br />
              SIREN: 992 752 980, company registered in France<br />
              VAT not applicable pursuant to Article 293 B of the French General Tax Code.
            </p>
            <h4 className="font-extrabold text-slate-900 pt-2">Hosting</h4>
            <p>Documatch.eu is hosted by OVH.<br />Address: 2 rue Kellermann, 59100 Roubaix, France.<br />Phone: +33 9 72 10 10 07.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Intellectual Property</h4>
            <p>All content on Documatch.eu is protected and is the exclusive property of Documatch or its partners. Any unauthorised reproduction is prohibited.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Liability</h4>
            <p>Documatch strives to provide reliable and regularly updated information. However, the accuracy or completeness of the information presented cannot be guaranteed.</p>
          </div>
        )
      }
    },
    cookies: {
      es: {
        title: 'Política de Cookies',
        body: (
          <div className="space-y-4">
            <p>Una cookie es un archivo de texto depositado en su dispositivo durante la consulta del sitio para asegurar su correcto funcionamiento, mejorar la experiencia del usuario y analizar el rendimiento.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Tipos de cookies utilizadas</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Cookies esenciales</strong>: necesarias para el funcionamiento del sitio.</li>
              <li><strong>Cookies de preferencias</strong>: guardan sus elecciones (idioma, etc.).</li>
              <li><strong>Cookies analíticas</strong>: permiten analizar la audiencia y mejorar el servicio.</li>
            </ul>
            <p>Puede configurar o eliminar las cookies en cualquier momento a través de la configuración de su navegador. Las cookies se conservan por un período máximo de trece meses, conforme a la normativa vigente.</p>
            <p>Contacto: <a href="mailto:info@documatch.eu" className="text-blue-600 underline">info@documatch.eu</a></p>
          </div>
        )
      },
      fr: {
        title: 'Politique de Cookies',
        body: (
          <div className="space-y-4">
            <p>Un cookie est un fichier texte déposé sur votre appareil lors de la consultation du site afin d’assurer son bon fonctionnement, d’améliorer l’expérience utilisateur et d’analyser les performances.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Types de cookies utilisés</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Cookies essentiels</strong> : nécessaires au fonctionnement du site.</li>
              <li><strong>Cookies de préférences</strong> : mémorisent vos choix (langue, etc.).</li>
              <li><strong>Cookies analytiques</strong> : permettent d’analyser l’audience et d’améliorer le service.</li>
            </ul>
            <p>Vous pouvez configurer ou supprimer les cookies à tout moment via les paramètres de votre navigateur. Les cookies sont conservés pour une durée maximale de treize mois, conformément à la réglementation en vigueur.</p>
            <p>Contact : <a href="mailto:info@documatch.eu" className="text-blue-600 underline">info@documatch.eu</a></p>
          </div>
        )
      },
      en: {
        title: 'Cookie Policy',
        body: (
          <div className="space-y-4">
            <p>A cookie is a text file placed on your device when you visit the site to ensure it functions correctly, improve user experience and analyse performance.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Types of cookies used</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Essential cookies</strong>: required for the site to function.</li>
              <li><strong>Preference cookies</strong>: remember your choices (language, etc.).</li>
              <li><strong>Analytics cookies</strong>: help analyse traffic and improve the service.</li>
            </ul>
            <p>You can configure or delete cookies at any time through your browser settings. Cookies are retained for a maximum period of thirteen months, in accordance with applicable regulations.</p>
            <p>Contact: <a href="mailto:info@documatch.eu" className="text-blue-600 underline">info@documatch.eu</a></p>
          </div>
        )
      }
    },
    privacidad: {
      es: {
        title: 'Política de Privacidad',
        body: (
          <div className="space-y-4">
            <p>Documatch recopila únicamente los datos personales necesarios para el uso de su servicio de comparación de soluciones GED, especialmente durante el uso del analizador IA o una solicitud de contacto.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Uso de los datos</h4>
            <p>Los datos se utilizan exclusivamente para proporcionar recomendaciones personalizadas, mejorar el servicio y responder a las solicitudes de los usuarios. Ningún dato se vende ni se transmite a terceros.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Seguridad</h4>
            <p>Se implementan medidas de seguridad conformes al RGPD para garantizar la confidencialidad y protección de los datos.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Sus derechos</h4>
            <p>Usted tiene derecho de acceso, rectificación, eliminación y portabilidad de sus datos, ejercitable en <a href="mailto:info@documatch.eu" className="text-blue-600 underline">info@documatch.eu</a>.</p>
          </div>
        )
      },
      fr: {
        title: 'Politique de Confidentialité',
        body: (
          <div className="space-y-4">
            <p>Documatch collecte uniquement les données personnelles nécessaires à l’utilisation de son service de comparaison de solutions GED, notamment lors de l’utilisation de l’analyseur IA ou d’une demande de contact.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Utilisation des données</h4>
            <p>Les données sont utilisées exclusivement pour fournir des recommandations personnalisées, améliorer le service et répondre aux demandes des utilisateurs. Aucune donnée n’est vendue ni transmise à des tiers.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Sécurité</h4>
            <p>Des mesures de sécurité conformes au RGPD sont mises en œuvre pour garantir la confidentialité et la protection des données.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Vos droits</h4>
            <p>Vous disposez d’un droit d’accès, de rectification, d’effacement et de portabilité de vos données, exerçable à <a href="mailto:info@documatch.eu" className="text-blue-600 underline">info@documatch.eu</a>.</p>
          </div>
        )
      },
      en: {
        title: 'Privacy Policy',
        body: (
          <div className="space-y-4">
            <p>Documatch collects only the personal data necessary for the use of its ECM solution comparison service, particularly when using the AI analyser or submitting a contact request.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Use of data</h4>
            <p>Data is used exclusively to provide personalised recommendations, improve the service and respond to user requests. No data is sold or transmitted to third parties.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Security</h4>
            <p>GDPR-compliant security measures are implemented to ensure data confidentiality and protection.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Your rights</h4>
            <p>You have the right of access, rectification, deletion and portability of your data, exercisable at <a href="mailto:info@documatch.eu" className="text-blue-600 underline">info@documatch.eu</a>.</p>
          </div>
        )
      }
    },
    terminos: {
      es: {
        title: 'Términos y Condiciones',
        body: (
          <div className="space-y-4">
            <p>Estas condiciones definen las modalidades de acceso y uso del servicio Documatch, comparador de soluciones GED basado en inteligencia artificial.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Acceso al servicio</h4>
            <p>El servicio es accesible gratuitamente para cualquier usuario con acceso a Internet. El usuario se compromete a utilizar el servicio de manera leal y conforme a su finalidad.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Responsabilidad</h4>
            <p>Documatch no será responsable de las decisiones tomadas sobre la base de las recomendaciones proporcionadas, las cuales se dan a título informativo y comparativo.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Modificaciones</h4>
            <p>Documatch se reserva el derecho de modificar estas condiciones en cualquier momento. Las modificaciones entran en vigor desde su publicación en línea.</p>
            <p>Contacto: <a href="mailto:info@documatch.eu" className="text-blue-600 underline">info@documatch.eu</a></p>
          </div>
        )
      },
      fr: {
        title: 'Conditions Générales d’Utilisation',
        body: (
          <div className="space-y-4">
            <p>Ces conditions définissent les modalités d’accès et d’utilisation du service Documatch, comparateur de solutions GED basé sur l’intelligence artificielle.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Accès au service</h4>
            <p>Le service est librement accessible à tout utilisateur disposant d’un accès Internet. L’utilisateur s’engage à utiliser le service de manière loyale et conformément à sa finalité.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Responsabilité</h4>
            <p>Documatch ne saurait être tenu responsable des décisions prises sur la base des recommandations fournies, lesquelles sont données à titre informatif et comparatif.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Modifications</h4>
            <p>Documatch se réserve le droit de modifier ces conditions à tout moment. Les modifications entrent en vigueur dès leur publication en ligne.</p>
            <p>Contact : <a href="mailto:info@documatch.eu" className="text-blue-600 underline">info@documatch.eu</a></p>
          </div>
        )
      },
      en: {
        title: 'Terms and Conditions',
        body: (
          <div className="space-y-4">
            <p>These terms define the conditions for accessing and using the Documatch service, an AI-powered ECM solution comparator.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Access to the service</h4>
            <p>The service is freely accessible to any user with Internet access. The user agrees to use the service in good faith and in accordance with its purpose.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Liability</h4>
            <p>Documatch shall not be liable for decisions made on the basis of the recommendations provided, which are given for informational and comparative purposes only.</p>
            <h4 className="font-extrabold text-slate-900 pt-2">Modifications</h4>
            <p>Documatch reserves the right to modify these terms at any time. Modifications take effect upon online publication.</p>
            <p>Contact: <a href="mailto:info@documatch.eu" className="text-blue-600 underline">info@documatch.eu</a></p>
          </div>
        )
      }
    }
  };

  const selectedContent = content[type]?.[language] || content[type]?.['es'];

  if (!selectedContent) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-hidden flex flex-col shadow-2xl animate-fade-in"
      >
        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b border-slate-100 flex-shrink-0">
          <h3 className="font-extrabold text-slate-900 text-lg">
            {selectedContent.title}
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 border-none cursor-pointer flex items-center justify-center font-bold text-slate-500 transition"
          >
            ✕
          </button>
        </div>
        
        {/* Body */}
        <div className="p-6 overflow-y-auto text-sm text-slate-600 leading-relaxed max-h-[60vh]">
          {selectedContent.body}
        </div>
      </div>
    </div>
  );
}
