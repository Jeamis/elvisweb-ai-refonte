import React from 'react';

const Stats: React.FC = () => {
  return (
    <section className="bg-brand-900 text-white py-16 border-t border-brand-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center divide-x divide-brand-700/50">
          <div className="flex flex-col items-center p-4">
             <span className="text-4xl md:text-5xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-200">+350</span>
             <span className="text-base md:text-lg text-brand-200 font-medium">Projets Livrés</span>
          </div>
          <div className="flex flex-col items-center p-4">
             <span className="text-4xl md:text-5xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-200">100%</span>
             <span className="text-base md:text-lg text-brand-200 font-medium">Satisfait ou Refait</span>
          </div>
          <div className="flex flex-col items-center p-4">
             <span className="text-4xl md:text-5xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-200">5/7j</span>
             <span className="text-base md:text-lg text-brand-200 font-medium">Support Réactif</span>
          </div>
          <div className="flex flex-col items-center p-4">
             <span className="text-4xl md:text-5xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-200">10 Jours</span>
             <span className="text-base md:text-lg text-brand-200 font-medium">Délai Moyen</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;