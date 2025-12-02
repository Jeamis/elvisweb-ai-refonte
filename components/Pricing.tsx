import React from 'react';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section id="prix" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
           <span className="text-brand-600 font-bold tracking-widest uppercase text-sm">Tarifs</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-2 mb-6">Investissement clair, sans surprise</h2>
          <p className="text-slate-600 text-xl">Choisissez le pack adapté à vos ambitions. Paiement en 2x possible.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto items-center">
          
          {/* Starter Pack */}
          <div className="bg-white border border-slate-200 rounded-3xl p-8 lg:p-10 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Starter — Vitrine</h3>
            <p className="text-slate-500 font-medium mb-8">Idéal PME / Indépendants</p>
            <div className="mb-8">
              <span className="text-5xl font-black text-slate-900">550€</span>
              <span className="text-slate-500 text-lg font-medium"> / unique</span>
            </div>
            <a href="#simulateur" className="w-full block text-center py-4 px-6 border-2 border-brand-100 text-brand-700 font-bold text-lg rounded-xl hover:bg-brand-50 hover:border-brand-200 transition-all mb-10">
              Choisir ce pack
            </a>
            <ul className="space-y-5 text-slate-600 text-lg flex-grow">
              <li className="flex items-start gap-4"><Check className="w-6 h-6 text-green-500 shrink-0" /> Jusqu'à 5 pages</li>
              <li className="flex items-start gap-4"><Check className="w-6 h-6 text-green-500 shrink-0" /> Design Pro Responsive</li>
              <li className="flex items-start gap-4"><Check className="w-6 h-6 text-green-500 shrink-0" /> Formulaire de contact</li>
              <li className="flex items-start gap-4"><Check className="w-6 h-6 text-green-500 shrink-0" /> Optimisation SEO Base</li>
              <li className="flex items-start gap-4"><Check className="w-6 h-6 text-green-500 shrink-0" /> <b>Livraison J+8</b></li>
            </ul>
          </div>

          {/* Growth Pack (Highlighted) */}
          <div className="bg-slate-900 border-2 border-brand-500 rounded-3xl p-8 lg:p-10 relative shadow-2xl flex flex-col scale-105 z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-brand-500 to-blue-600 text-white px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wide shadow-lg">
              Recommandé
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Growth — E-commerce</h3>
            <p className="text-slate-400 font-medium mb-8">Vendez vos produits 24/7</p>
            <div className="mb-8">
              <span className="text-5xl font-black text-white">650€</span>
              <span className="text-slate-400 text-lg font-medium"> / unique</span>
            </div>
            <a href="#simulateur" className="w-full block text-center py-5 px-6 bg-brand-600 text-white font-bold text-lg rounded-xl hover:bg-brand-500 transition-all shadow-lg shadow-brand-500/40 mb-10 transform hover:scale-105">
              Commander maintenant
            </a>
            <ul className="space-y-5 text-slate-300 text-lg flex-grow">
              <li className="flex items-start gap-4"><Check className="w-6 h-6 text-brand-400 shrink-0" /> <b className="text-white">Tout du pack Starter</b></li>
              <li className="flex items-start gap-4"><Check className="w-6 h-6 text-brand-400 shrink-0" /> Jusqu'à 10 fiches produits</li>
              <li className="flex items-start gap-4"><Check className="w-6 h-6 text-brand-400 shrink-0" /> Paiement Stripe/PayPal</li>
              <li className="flex items-start gap-4"><Check className="w-6 h-6 text-brand-400 shrink-0" /> Formation Admin Inclus</li>
              <li className="flex items-start gap-4"><Check className="w-6 h-6 text-brand-400 shrink-0" /> <b>Livraison J+12</b></li>
            </ul>
          </div>

          {/* Pro Pack */}
          <div className="bg-white border border-slate-200 rounded-3xl p-8 lg:p-10 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Expert — E-learning</h3>
            <p className="text-slate-500 font-medium mb-8">Vendez vos formations</p>
            <div className="mb-8">
              <span className="text-5xl font-black text-slate-900">950€</span>
              <span className="text-slate-500 text-lg font-medium"> / unique</span>
            </div>
            <a href="#simulateur" className="w-full block text-center py-4 px-6 border-2 border-brand-100 text-brand-700 font-bold text-lg rounded-xl hover:bg-brand-50 hover:border-brand-200 transition-all mb-10">
              Choisir ce pack
            </a>
            <ul className="space-y-5 text-slate-600 text-lg flex-grow">
              <li className="flex items-start gap-4"><Check className="w-6 h-6 text-green-500 shrink-0" /> Système LMS Complet</li>
              <li className="flex items-start gap-4"><Check className="w-6 h-6 text-green-500 shrink-0" /> Espace Membre Élèves</li>
              <li className="flex items-start gap-4"><Check className="w-6 h-6 text-green-500 shrink-0" /> Quiz & Certificats</li>
              <li className="flex items-start gap-4"><Check className="w-6 h-6 text-green-500 shrink-0" /> Automatisations Emails</li>
              <li className="flex items-start gap-4"><Check className="w-6 h-6 text-green-500 shrink-0" /> <b>Support Prioritaire</b></li>
            </ul>
          </div>

        </div>
        
        <div className="mt-16 text-center">
          <p className="text-slate-500 font-medium">
            * Hébergement pro + Nom de domaine dès 100€/an. Maintenance optionnelle.<br/>
            Devis sur-mesure pour projets complexes.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;