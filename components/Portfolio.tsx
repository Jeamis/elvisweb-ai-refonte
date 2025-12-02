import React from 'react';
import { ExternalLink } from 'lucide-react';

const Portfolio: React.FC = () => {
  const projects = [
    {
      title: "Maison & Déco",
      subtitle: "E-Commerce • WooCommerce",
      img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
      mobileImg: "https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?auto=format&fit=crop&w=300&q=80"
    },
    {
      title: "Cabinet Avocats",
      subtitle: "Site Vitrine • Corporate",
      img: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
      mobileImg: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=300&q=80"
    },
    {
      title: "Coach Sportif",
      subtitle: "Réservation • Blog",
      img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
      mobileImg: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=300&q=80"
    },
    {
      title: "Restaurant Bio",
      subtitle: "Menu en ligne • Click & Collect",
      img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
      mobileImg: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=300&q=80"
    }
  ];

  return (
    <section id="realisations" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-20">
          <span className="text-brand-600 font-bold tracking-widest uppercase text-sm">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-3 mb-6">Nos dernières réalisations</h2>
          <p className="text-slate-600 text-xl max-w-2xl mx-auto">Chaque projet est unique. Nous créons des designs sur-mesure qui reflètent l'excellence de votre activité.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {projects.map((project, idx) => (
            <div key={idx} className="group relative bg-transparent perspective-1000">
              
              {/* Desktop Frame */}
              <div className="relative z-10 bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden transform group-hover:scale-[1.02] transition-transform duration-500 ease-out">
                {/* Browser Header */}
                <div className="bg-slate-100 px-4 py-3 flex items-center gap-2 border-b border-slate-200">
                    <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                    </div>
                    <div className="mx-auto w-1/2 h-5 bg-white rounded shadow-sm text-[10px] text-slate-400 flex items-center justify-center font-mono">
                        https://{project.title.toLowerCase().replace(/ /g, '')}.com
                    </div>
                </div>
                <div className="h-64 md:h-80 overflow-hidden relative">
                    <img src={project.img} alt={project.title} className="w-full h-full object-cover object-top" />
                    <div className="absolute inset-0 bg-brand-900/0 group-hover:bg-brand-900/60 transition-colors duration-300 flex items-center justify-center">
                         <div className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 bg-white text-slate-900 px-6 py-3 rounded-full font-bold flex items-center gap-2">
                            Voir le projet <ExternalLink className="w-4 h-4"/>
                         </div>
                    </div>
                </div>
              </div>

              {/* Mobile Frame - Overlapping */}
              <div className="absolute -bottom-6 -right-4 w-1/3 z-20 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500 hidden sm:block">
                 <div className="bg-slate-900 rounded-2xl p-1.5 shadow-xl border border-slate-700">
                    <div className="w-full h-full rounded-xl overflow-hidden relative aspect-[9/16]">
                        <img src={project.mobileImg} alt="Mobile view" className="w-full h-full object-cover"/>
                    </div>
                 </div>
              </div>

              {/* Text Info */}
              <div className="mt-8 ml-2">
                 <h3 className="text-2xl font-bold text-slate-900">{project.title}</h3>
                 <p className="text-brand-600 font-medium text-lg">{project.subtitle}</p>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;