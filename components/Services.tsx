import React from 'react';
import { Layout, ShoppingCart, Rocket, MonitorSmartphone, Search, Lock } from 'lucide-react';

const features = [
  {
    icon: <Layout className="w-8 h-8 text-brand-600" />,
    title: "Design Sur-mesure",
    desc: "Pas de templates vus et revus. Un design unique aligné avec votre marque."
  },
  {
    icon: <MonitorSmartphone className="w-8 h-8 text-brand-600" />,
    title: "100% Mobile First",
    desc: "Une expérience utilisateur fluide sur smartphone, tablette et desktop."
  },
  {
    icon: <Search className="w-8 h-8 text-brand-600" />,
    title: "SEO Performant",
    desc: "Structure optimisée pour Google. Soyez visible dès le premier jour."
  },
  {
    icon: <ShoppingCart className="w-8 h-8 text-brand-600" />,
    title: "E-Commerce",
    desc: "Transformez vos visiteurs en acheteurs avec un tunnel de vente optimisé."
  },
  {
    icon: <Rocket className="w-8 h-8 text-brand-600" />,
    title: "Vitesse Éclair",
    desc: "Score Google PageSpeed > 90/100 garanti pour ne perdre aucun client."
  },
  {
    icon: <Lock className="w-8 h-8 text-brand-600" />,
    title: "Sécurité Maximale",
    desc: "Protection anti-hack, sauvegardes automatiques et certificats SSL."
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-brand-600 font-bold tracking-widest uppercase text-sm">Nos Expertises</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-2 mb-6">Tout ce dont vous avez besoin</h2>
          <p className="text-slate-600 text-xl leading-relaxed">Nous ne livrons pas juste du code. Nous livrons un outil commercial puissant conçu pour votre croissance.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-slate-50 p-10 rounded-3xl border border-slate-100 hover:shadow-2xl hover:bg-white hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                <div className="text-brand-600 group-hover:text-white transition-colors">
                    {feature.icon}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
              <p className="text-slate-500 text-lg leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;