import React, { useState } from 'react';
import { Language, PartnerProfile } from '../types';
import { translations } from '../translations';
import { Lock, ShieldCheck, CreditCard, Check, ArrowLeft, RefreshCw, HelpCircle } from 'lucide-react';

interface CheckoutLandingProps {
  language: Language;
  profile: PartnerProfile | null;
  onCancel: () => void;
  onPaymentSuccess: (updatedProfile: PartnerProfile) => void;
}

export default function CheckoutLanding({
  language,
  profile,
  onCancel,
  onPaymentSuccess
}: CheckoutLandingProps) {
  // Localization helper
  const t = (key: string) => translations[language]?.[key] || translations['es'][key] || key;

  // Form states
  const [cardName, setCardName] = useState(profile?.contacto || '');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [showStripeCheckout, setShowStripeCheckout] = useState(false);

  // Auto formatting for card number (xxxx xxxx xxxx xxxx)
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    const matches = value.match(/.{1,4}/g);
    setCardNumber(matches ? matches.join(' ') : value);
  };

  // Auto formatting for expiry (MM/YY)
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length >= 2) {
      setCardExpiry(`${value.slice(0, 2)}/${value.slice(2)}`);
    } else {
      setCardExpiry(value);
    }
  };

  // Auto formatting for CVV (3-4 digits)
  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 4);
    setCardCvv(value);
  };

  const handleRedirectClick = () => {
    setIsSubmitting(true);

    // Upgrade profile plan to premium after brief simulation of handoff
    setTimeout(() => {
      setIsSubmitting(false);
      setPaymentSuccess(true);

      if (profile) {
        const updatedProfile: PartnerProfile = {
          ...profile,
          plan: 'Nivel 2 - Premium'
        };
        onPaymentSuccess(updatedProfile);
      }
    }, 2500);
  };

  const getBadgesAndLabels = () => {
    const data = {
      es: {
        secureTitle: 'Pago 100% Seguro',
        secureDesc: 'Tus datos están protegidos con cifrado SSL de 256 bits y cumplen con el estándar de seguridad PCI-DSS.',
        guaranteeTitle: 'Garantía de Satisfacción',
        guaranteeDesc: 'Prueba Documatch Premium sin riesgos. Si no estás satisfecho en los primeros 14 días, te reembolsamos.',
        supportTitle: 'Soporte Prioritario 24/7',
        supportDesc: 'Acceso directo a nuestros ingenieros para resolver cualquier integración o duda de matching.',
        orderSummary: 'Resumen de tu Pedido',
        productName: 'Membresía Partner Documatch - Plan Premium',
        productDesc: 'Visibilidad completa, leads de IA ilimitados e insignias de verificación en el directorio.',
        recurringLabel: 'Suscripción Mensual',
        totalLabel: 'Total a Pagar Hoy',
        checkoutButton: 'Completar Pago Seguro',
        securityBadgeLabel: 'PROCESAMIENTO CIFRADO SSL SEGURO DE EXTREMO A EXTREMO',
        inputHolder: 'Nombre del Titular',
        inputCard: 'Número de Tarjeta',
        inputExpiry: 'Fecha de Vencimiento',
        inputCVV: 'Cód. Seguridad (CVV)',
        promoLabel: '¿Tienes un código de promoción?',
        promoApply: 'Aplicar',
        successHeadline: '¡Pago Completado con Éxito!',
        successSub: '¡Bienvenido a Documatch Premium! Tu cuenta ha sido actualizada con éxito al Nivel 2.',
        successBtn: 'Acceder a mi Dashboard Premium',
        cardHolderPlaceholder: 'Ej. Juan Pérez García',
        vatNotice: '* Este servicio no se aplica la TVA / VAT'
      },
      fr: {
        secureTitle: 'Paiement 100% Sécurisé',
        secureDesc: 'Vos données sont protégées par un cryptage SSL 256 bits et sont conformes à la norme PCI-DSS.',
        guaranteeTitle: 'Garantie de Satisfaction',
        guaranteeDesc: 'Essayez Documatch Premium sans risque. Si vous n\'êtes pas satisfait dans les 14 premiers jours, nous vous remboursons.',
        supportTitle: 'Support Prioritaire 24/7',
        supportDesc: 'Accès direct à nos experts pour résoudre tout problème d\'intégration ou de mise en relation.',
        orderSummary: 'Résumé de votre Commande',
        productName: 'Abonnement Partenaire Documatch - Plan Premium',
        productDesc: 'Visibilité complète, leads IA illimités et badge de validation dans l\'annuaire.',
        recurringLabel: 'Abonnement Mensuel',
        totalLabel: 'Total à payer aujourd\'hui',
        checkoutButton: 'Confirmer le paiement sécurisé',
        securityBadgeLabel: 'TRAITEMENT CHIFFRÉ SSL SÉCURISÉ DE BOUT EN BOUT',
        inputHolder: 'Nom sur la carte',
        inputCard: 'Numéro de Carte',
        inputExpiry: 'Date d\'Expiration',
        inputCVV: 'Code de Sécurité (CVV)',
        promoLabel: 'Avez-vous un code promo ?',
        promoApply: 'Appliquer',
        successHeadline: 'Paiement effectué avec succès !',
        successSub: 'Bienvenue chez Documatch Premium ! Votre compte a été mis à niveau avec succès vers le Niveau 2.',
        successBtn: 'Accéder à mon Dashboard Premium',
        cardHolderPlaceholder: 'Ex. Jean Dupont',
        vatNotice: "* Ce service n'est pas soumis à la TVA / VAT"
      },
      en: {
        secureTitle: '100% Secure Payment',
        secureDesc: 'Your details are protected with 256-bit SSL encryption and comply with the PCI-DSS security standard.',
        guaranteeTitle: 'Satisfaction Guarantee',
        guaranteeDesc: 'Try Documatch Premium risk-free. If you are not satisfied within the first 14 days, we will refund you.',
        supportTitle: '24/7 Priority Support',
        supportDesc: 'Direct access to our engineers to resolve any integration or matching questions.',
        orderSummary: 'Order Summary',
        productName: 'Documatch Partner Membership - Premium Plan',
        productDesc: 'Full visibility, unlimited AI leads, and verification badges in the directory.',
        recurringLabel: 'Monthly Subscription',
        totalLabel: 'Total Due Today',
        checkoutButton: 'Complete Secure Payment',
        securityBadgeLabel: 'END-TO-END SECURE SSL ENCRYPTED TRANSACTION',
        inputHolder: 'Cardholder Name',
        inputCard: 'Card Number',
        inputExpiry: 'Expiration Date',
        inputCVV: 'Security Code (CVV)',
        promoLabel: 'Have a promo code?',
        promoApply: 'Apply',
        successHeadline: 'Payment Completed Successfully!',
        successSub: 'Welcome to Documatch Premium! Your account has been upgraded successfully to Level 2.',
        successBtn: 'Go to my Premium Dashboard',
        cardHolderPlaceholder: 'e.g. John Doe',
        vatNotice: '* This service is not subject to TVA / VAT'
      }
    };
    return data[language] || data['es'];
  };

  const l = getBadgesAndLabels();

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
        <div className="max-w-xl w-full bg-white border border-slate-200 rounded-3xl p-8 md:p-12 text-center shadow-xl animate-fadeIn">
          <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-100">
            <Check className="w-10 h-10 stroke-[2.5]" />
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-3">
            {l.successHeadline}
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed mb-8">
            {l.successSub}
          </p>
          <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl mb-8 flex flex-col gap-1 text-xs text-left">
            <div className="flex justify-between font-bold text-slate-700">
              <span>{language === 'fr' ? 'Entreprise' : 'Empresa'}:</span>
              <span>{profile?.empresa || '—'}</span>
            </div>
            <div className="flex justify-between font-bold text-slate-700 mt-1">
              <span>{language === 'fr' ? 'Nouveau Plan' : 'Nuevo Plan'}:</span>
              <span className="text-blue-600 font-extrabold">Nivel 2 · Premium (99€/mes)</span>
            </div>
            <div className="flex justify-between font-bold text-slate-700 mt-1">
              <span>{language === 'fr' ? 'ID Transaction' : 'ID Transacción'}:</span>
              <span className="font-mono text-slate-400">ch_stripe_{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
            </div>
          </div>
          <button
            onClick={() => {
              // Go directly to premium dashboard
              onCancel(); 
            }}
            className="w-full py-4 px-6 bg-slate-900 hover:bg-slate-800 text-white font-extrabold rounded-xl transition shadow-md cursor-pointer border-none text-base"
          >
            {l.successBtn}
          </button>
        </div>
      </div>
    );
  }

  if (showStripeCheckout) {
    const handleStripeSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setIsSubmitting(true);
      setErrorMsg('');

      if (!cardNumber || cardNumber.replace(/\s/g, '').length < 16) {
        setErrorMsg(language === 'fr' ? 'Numéro de carte invalide.' : language === 'en' ? 'Invalid card number.' : 'Número de tarjeta no válido.');
        setIsSubmitting(false);
        return;
      }
      if (!cardExpiry || cardExpiry.length < 5) {
        setErrorMsg(language === 'fr' ? "Date d'expiration invalide (MM/JJ)." : language === 'en' ? 'Invalid expiry (MM/YY).' : 'Fecha de expiración no válida (MM/AA).');
        setIsSubmitting(false);
        return;
      }
      if (!cardCvv || cardCvv.length < 3) {
        setErrorMsg(language === 'fr' ? 'CVV invalide.' : language === 'en' ? 'Invalid CVV.' : 'Código CVV no válido.');
        setIsSubmitting(false);
        return;
      }

      // Simulate transaction processing
      setTimeout(() => {
        setIsSubmitting(false);
        setPaymentSuccess(true);
        setShowStripeCheckout(false);

        if (profile) {
          const updatedProfile: PartnerProfile = {
            ...profile,
            plan: 'Nivel 2 - Premium'
          };
          onPaymentSuccess(updatedProfile);
        }
      }, 2000);
    };

    return (
      <div className="min-h-screen bg-white text-slate-800 font-sans antialiased flex flex-col md:flex-row">
        {/* LEFT PANE: Order Details & Summary (Stripe style) */}
        <div className="w-full md:w-1/2 bg-[#f8f9fa] border-b md:border-b-0 md:border-r border-slate-200/60 p-5 sm:p-8 md:p-16 flex flex-col justify-between">
          <div className="space-y-6 sm:space-y-8">
            {/* Back to Merchant Button */}
            <button
              onClick={() => setShowStripeCheckout(false)}
              className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition text-sm font-semibold bg-transparent border-none cursor-pointer p-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{language === 'fr' ? 'Retourner chez Documatch' : language === 'en' ? 'Back to Documatch' : 'Volver a Documatch'}</span>
            </button>

            {/* Merchant Details */}
            <div className="flex items-center gap-3">
              <img
                src="https://customer-assets.emergentagent.com/job_7fe777d6-9bad-4a97-9808-a97a60a006ea/artifacts/x40hmr43_nuevo%20logo%20documatch.jpg"
                alt="Documatch"
                className="h-9 w-auto object-contain flex-shrink-0"
                style={{ background: 'transparent' }}
                referrerPolicy="no-referrer"
              />
              <span className="font-extrabold text-slate-900 text-lg tracking-tight">Documatch</span>
            </div>

            {/* Product description */}
            <div className="space-y-2.5 sm:space-y-3">
              <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'fr' ? "S'ABONNER" : language === 'en' ? 'SUBSCRIBE' : 'SUSCRIBIRSE'}
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                {l.productName}
              </h1>
              <div className="flex items-baseline gap-1.5 py-1 sm:py-2">
                <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-mono">99,00 €</span>
                <span className="text-slate-500 text-sm font-semibold">/ {language === 'fr' ? 'mois' : language === 'en' ? 'month' : 'mes'}</span>
              </div>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed max-w-md">
                {l.productDesc}
              </p>
            </div>

            {/* Price Details Breakdown */}
            <div className="border-t border-slate-200/80 pt-5 mt-6 max-w-md space-y-3 text-xs sm:text-sm">
              <div className="flex justify-between text-slate-600">
                <span className="pr-2">{l.productName}</span>
                <span className="font-semibold whitespace-nowrap">99,00 €</span>
              </div>
              <div className="flex justify-between text-slate-500 text-xs">
                <span>{language === 'fr' ? 'TVA / VAT (0%)' : 'IVA / VAT (0%)'}</span>
                <span>0,00 €</span>
              </div>
              <div className="border-t border-slate-200/80 pt-3.5 flex justify-between items-baseline text-slate-900">
                <span className="font-bold">{language === 'fr' ? "Total à payer aujourd'hui" : language === 'en' ? 'Total due today' : 'Total a pagar hoy'}</span>
                <span className="text-xl sm:text-2xl font-black font-mono">99,00 €</span>
              </div>

              {/* VAT NO APPLIES NOTICE IN STRIPE PAGE */}
              <div className="bg-emerald-50 border border-emerald-100/50 rounded-xl p-3 sm:p-3.5 mt-3 text-left">
                <span className="text-[11px] sm:text-xs text-emerald-800 font-bold tracking-wide block leading-relaxed">
                  {l.vatNotice}
                </span>
              </div>
            </div>
          </div>

          {/* Secure SSL notice */}
          <div className="pt-6 md:pt-0 mt-6 text-xs text-slate-400 font-medium flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
            <span>Powered by <span className="font-bold text-slate-500">stripe</span></span>
          </div>
        </div>

        {/* RIGHT PANE: Card Checkout Inputs (Stripe style) */}
        <div className="w-full md:w-1/2 p-5 sm:p-8 md:p-16 flex flex-col justify-center bg-white max-w-2xl mx-auto">
          <div className="w-full max-w-md mx-auto space-y-6">
            
            {/* Express Checkout Button Simulation */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'fr' ? 'Paiement express' : language === 'en' ? 'Express Checkout' : 'Pago Express'}
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitting(true);
                    setTimeout(() => {
                      setIsSubmitting(false);
                      setPaymentSuccess(true);
                      setShowStripeCheckout(false);
                      if (profile) {
                        onPaymentSuccess({ ...profile, plan: 'Nivel 2 - Premium' });
                      }
                    }, 1500);
                  }}
                  className="bg-black hover:bg-zinc-900 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-1.5 transition border border-black cursor-pointer shadow-sm text-sm"
                >
                  <span className="font-semibold tracking-tight">Apple Pay</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitting(true);
                    setTimeout(() => {
                      setIsSubmitting(false);
                      setPaymentSuccess(true);
                      setShowStripeCheckout(false);
                      if (profile) {
                        onPaymentSuccess({ ...profile, plan: 'Nivel 2 - Premium' });
                      }
                    }, 1500);
                  }}
                  className="bg-white hover:bg-slate-50 text-slate-900 font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-1 transition border border-slate-200 cursor-pointer shadow-sm text-sm"
                >
                  <span className="font-semibold tracking-tight">
                    <span className="text-[#4285F4]">G</span>
                    <span className="text-[#EA4335]">o</span>
                    <span className="text-[#FBBC05]">o</span>
                    <span className="text-[#4285F4]">g</span>
                    <span className="text-[#34A853]">l</span>
                    <span className="text-[#EA4335]">e</span>
                    <span className="ml-0.5 text-slate-800">Pay</span>
                  </span>
                </button>
              </div>
            </div>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-slate-200"></div>
              <span className="flex-shrink mx-4 text-xs text-slate-400 font-bold uppercase tracking-wider">
                {language === 'fr' ? 'Ou payer par carte' : language === 'en' ? 'Or pay with card' : 'O pagar con tarjeta'}
              </span>
              <div className="flex-grow border-t border-slate-200"></div>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="bg-rose-50 border border-rose-100 text-rose-700 p-4 rounded-xl text-xs font-semibold">
                {errorMsg}
              </div>
            )}

            {/* Stripe card form */}
            <form onSubmit={handleStripeSubmit} className="space-y-4">
              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 block">
                  {language === 'fr' ? 'Adresse email' : language === 'en' ? 'Email address' : 'Dirección de correo'}
                </label>
                <input
                  type="email"
                  required
                  defaultValue={profile?.email && !profile.email.toLowerCase().includes('frq') ? profile.email : ''}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-800 transition-all font-medium"
                  placeholder="name@example.com"
                />
              </div>

              {/* Card details */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 block">
                  {language === 'fr' ? 'Informations de carte' : language === 'en' ? 'Card information' : 'Información de tarjeta'}
                </label>
                <div className="border border-slate-200 rounded-lg overflow-hidden bg-slate-50 focus-within:bg-white focus-within:ring-1 focus-within:ring-blue-500 transition-all">
                  
                  {/* Card Number */}
                  <div className="relative border-b border-slate-200/60">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <CreditCard className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      className="w-full pl-11 pr-4 py-2.5 bg-transparent border-none text-sm text-slate-800 font-mono focus:outline-none focus:ring-0"
                      placeholder="1234 5678 1234 5678"
                    />
                  </div>

                  {/* Expiry & CVV side-by-side */}
                  <div className="grid grid-cols-2">
                    <div className="border-r border-slate-200/60">
                      <input
                        type="text"
                        required
                        value={cardExpiry}
                        onChange={handleExpiryChange}
                        className="w-full px-3.5 py-2.5 bg-transparent border-none text-sm text-slate-800 font-mono focus:outline-none focus:ring-0"
                        placeholder="MM / YY"
                      />
                    </div>
                    <div>
                      <input
                        type="password"
                        required
                        value={cardCvv}
                        onChange={handleCvvChange}
                        className="w-full px-3.5 py-2.5 bg-transparent border-none text-sm text-slate-800 font-mono focus:outline-none focus:ring-0"
                        placeholder="CVC"
                        maxLength={4}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Cardholder name */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 block">
                  {language === 'fr' ? 'Nom du titulaire' : language === 'en' ? 'Cardholder name' : 'Nombre del titular'}
                </label>
                <input
                  type="text"
                  required
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-800 font-medium transition-all"
                  placeholder={l.cardHolderPlaceholder}
                />
              </div>

              {/* Country */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 block">
                  {language === 'fr' ? 'Pays ou région' : language === 'en' ? 'Country or region' : 'País o región'}
                </label>
                <select className="w-full px-3.5 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-800 font-semibold transition-all">
                  <option value="FR">{language === 'fr' ? 'France' : language === 'en' ? 'France' : 'Francia'}</option>
                  <option value="ES">{language === 'fr' ? 'Espagne' : language === 'en' ? 'Spain' : 'España'}</option>
                  <option value="LU">{language === 'fr' ? 'Luxembourg' : language === 'en' ? 'Luxembourg' : 'Luxemburgo'}</option>
                  <option value="CH">{language === 'fr' ? 'Suisse' : language === 'en' ? 'Switzerland' : 'Suiza'}</option>
                  <option value="BE">{language === 'fr' ? 'Belgique' : language === 'en' ? 'Belgium' : 'Bélgica'}</option>
                  <option value="NL">{language === 'fr' ? 'Hollande' : language === 'en' ? 'Netherlands' : 'Holanda'}</option>
                  <option value="DE">{language === 'fr' ? 'Allemagne' : language === 'en' ? 'Germany' : 'Alemania'}</option>
                </select>
              </div>

              {/* Link integration note */}
              <div className="flex items-start gap-2.5 pt-1.5">
                <input
                  id="stripe-link-checkbox"
                  type="checkbox"
                  defaultChecked
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 mt-0.5"
                />
                <label htmlFor="stripe-link-checkbox" className="text-xs text-slate-500 leading-normal select-none">
                  {language === 'fr' 
                    ? 'Enregistrer mes informations de paiement pour un règlement en 1 clic.' 
                    : language === 'en' 
                    ? 'Securely save my info for 1-click checkout.' 
                    : 'Guardar de forma segura mi información para pagar en 1 clic.'}
                </label>
              </div>

              {/* Submit Payment */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm py-3.5 px-4 rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer border-none shadow-md shadow-blue-600/10"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>{language === 'fr' ? 'Traitement en cours...' : language === 'en' ? 'Processing...' : 'Procesando pago...'}</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>
                      {language === 'fr' 
                        ? "S'abonner • 99,00 € par mois" 
                        : language === 'en' 
                        ? 'Subscribe • 99.00 € per month' 
                        : 'Suscribirse • 99,00 € al mes'}
                    </span>
                  </>
                )}
              </button>
            </form>

            {/* Terms and conditions notice */}
            <p className="text-[10px] text-slate-400 text-center leading-relaxed">
              {language === 'fr'
                ? "En vous abonnant, vous acceptez les conditions de service et la politique de confidentialité de Documatch."
                : language === 'en'
                ? "By subscribing, you agree to Documatch's terms of service and privacy policy."
                : 'Al suscribirte, aceptas las condiciones de servicio y la política de privacidad de Documatch.'}
            </p>

          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased">
      {/* Top minimalistic header with Back button */}
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          <button
            onClick={onCancel}
            className="flex items-center gap-2 px-3.5 py-2 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition rounded-lg text-xs font-bold border border-slate-200 bg-white cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{language === 'fr' ? 'Retour' : language === 'en' ? 'Back' : 'Volver'}</span>
          </button>
          
          <div className="flex items-center gap-2 sm:gap-3">
            <img
              src="https://customer-assets.emergentagent.com/job_7fe777d6-9bad-4a97-9808-a97a60a006ea/artifacts/x40hmr43_nuevo%20logo%20documatch.jpg"
              alt="Documatch"
              className="h-8 sm:h-9 w-auto object-contain flex-shrink-0"
              style={{ background: 'transparent' }}
              referrerPolicy="no-referrer"
            />
            <span className="font-extrabold text-slate-900 text-base sm:text-lg tracking-tight">Documatch</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-1 sm:px-3 sm:py-1 rounded-full uppercase flex items-center gap-1">
              <Lock className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{language === 'fr' ? 'Connexion Sécurisée' : language === 'en' ? 'Secure Connection' : 'Conexión Segura'}</span>
            </span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 md:py-16">
        
        {/* Trust Badges Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 flex items-start gap-3.5 sm:gap-4 shadow-sm">
            <div className="bg-blue-50 text-blue-600 p-2 sm:p-2.5 rounded-xl flex-shrink-0">
              <Lock className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-xs sm:text-sm text-slate-900">{l.secureTitle}</h4>
              <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 sm:mt-1 leading-relaxed">{l.secureDesc}</p>
            </div>
          </div>
          
          <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 flex items-start gap-3.5 sm:gap-4 shadow-sm">
            <div className="bg-emerald-50 text-emerald-600 p-2 sm:p-2.5 rounded-xl flex-shrink-0">
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-xs sm:text-sm text-slate-900">{l.guaranteeTitle}</h4>
              <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 sm:mt-1 leading-relaxed">{l.guaranteeDesc}</p>
            </div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 flex items-start gap-3.5 sm:gap-4 shadow-sm">
            <div className="bg-violet-50 text-violet-600 p-2 sm:p-2.5 rounded-xl flex-shrink-0">
              <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-xs sm:text-sm text-slate-900">{l.supportTitle}</h4>
              <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 sm:mt-1 leading-relaxed">{l.supportDesc}</p>
            </div>
          </div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* LEFT SIDE: Order Summary & Pricing Specs */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <div className="bg-slate-900 text-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-xl relative overflow-hidden">
              {/* Background gradient decoration */}
              <div className="absolute -right-20 -top-20 w-60 h-60 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -left-20 -bottom-20 w-60 h-60 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

              <h3 className="text-[10px] sm:text-xs font-extrabold text-blue-400 uppercase tracking-widest mb-3 sm:mb-4">
                {l.orderSummary}
              </h3>
              
              <div className="border-b border-white/10 pb-5 sm:pb-6 mb-5 sm:mb-6">
                <h4 className="text-lg sm:text-xl font-black text-white leading-snug">
                  {l.productName}
                </h4>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  {l.productDesc}
                </p>
              </div>

              {/* Price list */}
              <div className="space-y-3 text-xs">
                <div className="flex justify-between items-center text-slate-300">
                  <span>{l.recurringLabel}</span>
                  <span className="font-bold">99,00 € / {language === 'fr' ? 'mois' : language === 'en' ? 'month' : 'mes'}</span>
                </div>
                <div className="flex justify-between items-center text-slate-300">
                  <span>IVA / {language === 'fr' ? 'Taxes' : 'Tax'} (0%)</span>
                  <span className="font-bold">0,00 €</span>
                </div>
                
                <div className="border-t border-white/10 pt-3.5 mt-3.5 flex justify-between items-baseline">
                  <span className="text-xs sm:text-sm font-bold text-white">{l.totalLabel}</span>
                  <div className="text-right">
                    <span className="text-2xl sm:text-3xl font-black text-white font-mono">99,00 €</span>
                    <span className="text-[9px] sm:text-[10px] text-blue-400 font-bold block uppercase mt-0.5 tracking-wider">
                      {language === 'fr' ? 'sans engagement' : language === 'en' ? 'no commitment' : 'sin compromiso'}
                    </span>
                  </div>
                </div>
                <div className="text-right mt-1.5 pt-1.5 border-t border-white/5">
                  <span className="text-[10px] sm:text-[11px] text-emerald-400 font-semibold tracking-wide block">
                    {l.vatNotice}
                  </span>
                </div>
              </div>

              {/* Bullet Features checkmarks */}
              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-white/10 space-y-2.5 sm:space-y-3">
                <div className="flex items-start gap-2.5 text-xs text-slate-200">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{language === 'fr' ? 'Priorité maximale sur l\'algorithme de matching' : language === 'en' ? 'Maximum priority on the matching algorithm' : 'Prioridad máxima en el algoritmo de matching'}</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-200">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{language === 'fr' ? 'Formulaire de devis débloqué (Recevez des leads qualifiés)' : language === 'en' ? 'Quote forms unlocked (Receive qualified leads)' : 'Formularios de cotización desbloqueados (Recibe leads calificados)'}</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-200">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{language === 'fr' ? 'Badge vérifié "Partenaire Premium" sur votre profil' : language === 'en' ? 'Verified "Premium Partner" badge on your profile' : 'Insignia verificada "Socio Premium" en tu perfil'}</span>
                </div>
              </div>
            </div>

            {/* Need Help Box */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex gap-3.5 sm:gap-4">
              <HelpCircle className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed">
                <p className="font-extrabold text-slate-800">
                  {language === 'fr' ? 'Besoin d\'aide pour votre abonnement ?' : language === 'en' ? 'Need help with your subscription?' : '¿Necesitas ayuda con la suscripción?'}
                </p>
                <p className="text-slate-500 mt-0.5">
                  {language === 'fr' 
                    ? 'Contactez-nous à billing@documatch.eu pour toute question de facturation.' 
                    : language === 'en' 
                    ? 'Reach out to billing@documatch.eu for any invoice questions.' 
                    : 'Escríbenos a billing@documatch.eu para cualquier duda de facturación.'}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Stripe Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm">
            
            {/* SSL Security Badge Info */}
            <div className="text-center pb-4 sm:pb-5 border-b border-slate-100 mb-5 sm:mb-6 flex flex-col items-center justify-center">
              <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] font-black text-slate-400 tracking-widest uppercase mb-2">
                <Lock className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                <span>{l.securityBadgeLabel}</span>
              </div>
              
              {/* Payment Methods Badges (Visa, Mastercard, Amex, Apple Pay) */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-3 mt-1 opacity-90 select-none">
                {/* Visa Logo */}
                <div className="bg-slate-50 border border-slate-100 px-2 py-1 rounded-md text-[10px] font-black text-blue-800 italic tracking-wider">
                  VISA
                </div>
                {/* Mastercard Logo */}
                <div className="bg-slate-50 border border-slate-100 px-2 py-1 rounded-md text-[10px] font-black text-orange-600 tracking-tighter flex items-center gap-0.5">
                  <span className="w-2 h-2 rounded-full bg-red-500 inline-block -mr-1.5"></span>
                  <span className="w-2 h-2 rounded-full bg-amber-500 inline-block"></span>
                  <span>mastercard</span>
                </div>
                {/* Amex Logo */}
                <div className="bg-slate-50 border border-slate-100 px-2 py-1 rounded-md text-[10px] font-bold text-cyan-700 font-mono">
                  AMEX
                </div>
                {/* GPay */}
                <div className="bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-md text-[10px] font-extrabold text-slate-800">
                  Google Pay
                </div>
                {/* ApplePay */}
                <div className="bg-slate-50 border border-slate-100 px-2 py-1 rounded-md text-[10px] font-extrabold text-slate-800 italic">
                   Pay
                </div>
              </div>
            </div>

            {/* Secure Redirect Information Area */}
            <div className="space-y-5 sm:space-y-6 mt-3 sm:mt-4">
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 sm:p-6 text-center space-y-3.5 sm:space-y-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto border border-blue-100">
                  <Lock className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                
                <div className="max-w-md mx-auto">
                  <h4 className="text-sm sm:text-base font-black text-slate-900">
                    {language === 'fr' ? 'Redirection vers Stripe Sécurisé' : language === 'en' ? 'Redirecting to Secure Stripe' : 'Redirección Segura a Stripe'}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1.5 sm:mt-2 leading-relaxed">
                    {language === 'fr' 
                      ? 'Pour votre sécurité optimale, les transactions s\'effectuent directement sur la plateforme officielle de Stripe. Aucune donnée bancaire n\'est stockée sur nos serveurs.' 
                      : language === 'en'
                      ? 'For your maximum security, transactions are processed directly on Stripe\'s official platform. No card details are ever stored on our servers.'
                      : 'Para tu máxima seguridad, los pagos se realizan directamente en la plataforma oficial de Stripe. Ningún dato bancario se almacena en nuestros servidores.'}
                  </p>
                </div>

                <div className="pt-1 flex flex-wrap justify-center gap-1.5 sm:gap-2 text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-wide">
                  <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded border border-emerald-100 flex items-center gap-1">
                    ✓ PCI-DSS Compliant
                  </span>
                  <span className="bg-blue-50 text-blue-700 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded border border-blue-100 flex items-center gap-1">
                    ✓ SSL 256-Bit Encryption
                  </span>
                  <span className="bg-slate-100 text-slate-700 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded flex items-center gap-1">
                    ✓ 3D Secure v2
                  </span>
                </div>
              </div>

              {/* Redirect Button */}
              <button
                onClick={() => {
                  setIsSubmitting(true);
                  setTimeout(() => {
                    setIsSubmitting(false);
                    setShowStripeCheckout(true);
                  }, 800);
                }}
                disabled={isSubmitting}
                className={`w-full py-3.5 sm:py-4 px-5 sm:px-6 rounded-xl font-extrabold text-sm sm:text-base transition-all shadow-lg flex items-center justify-center gap-2 sm:gap-2.5 cursor-pointer text-center border-none ${
                  isSubmitting
                    ? 'bg-slate-800 text-slate-400 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/15 hover:shadow-blue-600/30 transform hover:-translate-y-0.5'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>{language === 'fr' ? 'Ouverture de Stripe...' : language === 'en' ? 'Opening Stripe...' : 'Abriendo Stripe...'}</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>{l.checkoutButton}</span>
                  </>
                )}
              </button>

              <div className="text-center pt-1 sm:pt-2">
                <span className="text-[9px] sm:text-[10px] text-slate-400 font-bold tracking-wide flex items-center justify-center gap-1 uppercase">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                  <span>{language === 'fr' ? 'FACTURATION RECURRENTE MENSUELLE • SANS ENGAGEMENT' : 'FACTURACIÓN RECURRENTE MENSUAL • CANCELA EN CUALQUIER MOMENTO'}</span>
                </span>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
