import React from 'react';

const steps = [
  {
    num: "01",
    title: "Brief initial",
    desc: "Échange rapide de 30min pour comprendre vos besoins et définir la structure."
  },
  {
    num: "02",
    title: "Développement",
    desc: "Nous construisons votre site sur WordPress avec un design premium."
  },
  {
    num: "03",
    title: "Contenus & SEO",
    desc: "Intégration de vos textes et optimisation technique pour le référencement."
  },
  {
    num: "04",
    title: "Lancement",
    desc: "Mise en ligne, vérifications finales et courte formation de prise en main."
  }
];

const Process: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Une approche simple et rapide</h2>
          <p className="text-slate-600">Pas de réunions inutiles. Nous allons droit au but pour livrer rapidement.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-all">
              <div className="text-6xl font-black text-slate-100 absolute -top-4 -right-4 group-hover:text-brand-50 transition-colors">
                {step.num}
              </div>
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 bg-brand-100 text-brand-700 text-xs font-bold rounded-full mb-4">
                  Étape {step.num}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;