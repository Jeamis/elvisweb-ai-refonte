import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Thomas D.",
      role: "Architecte d'intérieur",
      content: "Un travail remarquable. J'avais besoin d'un portfolio épuré pour montrer mes chantiers. Le site est rapide, beau et mes clients l'adorent.",
      initials: "TD"
    },
    {
      name: "Sarah M.",
      role: "Fondatrice, BioStore",
      content: "J'avais peur de me lancer dans le e-commerce. L'équipe ElvisWeb m'a tout expliqué. Ma boutique a généré des ventes dès la première semaine !",
      initials: "SM"
    },
    {
      name: "Julien P.",
      role: "Consultant Finance",
      content: "Excellent rapport qualité/prix. Le devis était clair, les délais respectés à la lettre. Je recommande pour le sérieux et le suivi.",
      initials: "JP"
    }
  ];

  return (
    <section id="avis" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background quote */}
      <Quote className="absolute top-20 left-10 w-64 h-64 text-slate-50 -z-0 rotate-12" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-brand-600 font-bold tracking-widest uppercase text-sm">Témoignages</span>
          <h2 className="text-4xl font-extrabold text-slate-900 mt-2">Ils nous font confiance</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-xl hover:bg-white hover:-translate-y-2 transition-all duration-300">
              <div className="flex gap-1 text-yellow-400 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-slate-700 text-lg leading-relaxed mb-8 italic">"{review.content}"</p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {review.initials}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{review.name}</h4>
                  <p className="text-sm text-slate-500">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-brand-600 rounded-3xl p-10 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
           <h3 className="text-3xl md:text-4xl font-bold mb-6 relative z-10">Prêt à lancer votre projet ?</h3>
           <p className="text-brand-100 text-xl mb-10 max-w-2xl mx-auto relative z-10">Rejoignez les 350+ entrepreneurs qui ont digitalisé leur activité avec succès.</p>
           <a href="#simulateur" className="inline-block bg-white text-brand-700 font-bold text-xl px-10 py-4 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all relative z-10">
             Commencer maintenant
           </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;