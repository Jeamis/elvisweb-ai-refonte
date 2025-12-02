import React from 'react';
import { Check, ArrowRight, Monitor, Search, Shield, Smartphone, Globe, PenTool } from 'lucide-react';

interface ShowcasePageProps {
  onNavigate: (page: string) => void;
}

const ShowcasePage: React.FC<ShowcasePageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-20 bg-slate-50 min-h-screen animate-fade-up">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-600/10 skew-x-12 translate-x-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block py-1 px-3 rounded-full bg-brand-500/20 border border-brand-500/50 text-brand-300 font-bold text-sm mb-6">
              Offre Best-Seller
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
              Création de Site Vitrine <br/>
              <span className="text-brand-500">Clé en main</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Présentez votre activité, rassurez vos prospects et attirez de nouveaux clients 24h/24 avec un site professionnel, moderne et référencé sur Google.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#commande" className="bg-brand-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-brand-500 transition-all shadow-lg shadow-brand-500/30 text-center">
                Commander mon site (550€)
              </a>
              <button onClick={() => onNavigate('home')} className="bg-white/10 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all border border-white/20 text-center">
                Voir les autres offres
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Benefits */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 -mt-32 relative z-20">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-brand-600 mb-6">
                <Monitor className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Design Moderne</h3>
              <p className="text-slate-500">Une image professionnelle qui crédibilise votre activité instantanément auprès de vos visiteurs.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-6">
                <Smartphone className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">100% Responsive</h3>
              <p className="text-slate-500">Affichage parfait sur tous les écrans : ordinateurs, tablettes et surtout smartphones.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mb-6">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Optimisé Google</h3>
              <p className="text-slate-500">Structure technique optimisée pour le SEO afin d'apparaître dans les résultats de recherche.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Features */}
      <section className="py-10 pb-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Tout ce qui est inclus dans votre Pack Vitrine</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center shrink-0 mt-1">
                    <Check className="w-5 h-5 text-brand-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">5 Pages de contenu</h4>
                    <p className="text-slate-500">Accueil, Services, À propos, Galerie/Réalisations, Contact.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center shrink-0 mt-1">
                    <Globe className="w-5 h-5 text-brand-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Nom de domaine & Hébergement</h4>
                    <p className="text-slate-500">Configuration technique complète. (Hébergement en sus ou fourni par vos soins).</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center shrink-0 mt-1">
                    <PenTool className="w-5 h-5 text-brand-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Intégration de vos contenus</h4>
                    <p className="text-slate-500">Nous mettons en page vos textes et images pour un rendu impactant.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center shrink-0 mt-1">
                    <Shield className="w-5 h-5 text-brand-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Sécurité & HTTPS</h4>
                    <p className="text-slate-500">Certificat SSL inclus (le cadenas vert) pour sécuriser les données.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
               <div className="bg-white p-2 rounded-xl shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500 border border-slate-200">
                  <img src="https://images.unsplash.com/photo-1481487484168-9b930d5b41d5?auto=format&fit=crop&w=800&q=80" alt="Exemple site vitrine" className="rounded-lg w-full" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="commande" className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 max-w-4xl">
           <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl">
              <h2 className="text-3xl font-bold mb-4">Prêt à développer votre activité ?</h2>
              <p className="text-slate-300 text-lg mb-8">Ne laissez plus vos concurrents prendre vos clients. Obtenez votre site pro en 10 jours.</p>
              
              <div className="bg-white/10 rounded-2xl p-6 mb-8 backdrop-blur-sm border border-white/10 inline-block w-full max-w-sm mx-auto">
                 <p className="text-sm text-slate-300 uppercase tracking-wide font-bold mb-2">Tarif Unique</p>
                 <p className="text-5xl font-extrabold text-white mb-2">550€ <span className="text-lg font-medium text-slate-300">TTC</span></p>
                 <p className="text-sm text-green-400 font-bold">Payable en 2x sans frais</p>
              </div>

              <div className="flex flex-col gap-4 justify-center">
                 <button className="bg-brand-600 text-white w-full md:w-auto md:px-12 py-4 rounded-xl font-bold text-lg hover:bg-brand-500 transition-all shadow-lg shadow-brand-500/30 flex items-center justify-center gap-2">
                    Commander maintenant <ArrowRight className="w-5 h-5" />
                 </button>
                 <p className="text-xs text-slate-400">Une question ? Appelez le 01 77 62 81 02</p>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default ShowcasePage;