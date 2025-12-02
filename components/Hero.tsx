import React from 'react';
import { ShieldCheck, Clock, Zap, CheckCircle, Star } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50">
      
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-blue-50/50 skew-x-12 translate-x-32 hidden lg:block -z-10"></div>
      <div className="absolute top-40 left-10 w-72 h-72 bg-brand-200/20 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          {/* Text Content */}
          <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-brand-100 text-brand-700 text-sm font-bold uppercase tracking-wider shadow-sm animate-fade-up">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              Disponible immédiatement
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] tracking-tight">
              Votre site web <br/>
              <span className="gradient-text">pro & rentable</span> <br/>
              livré en 10 jours.
            </h1>
            
            <p className="text-lg md:text-2xl text-slate-600 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
              Ne perdez plus de clients avec un site amateur. Nous créons votre site <b>WordPress</b> haute performance, sécurisé et optimisé pour transformer vos visiteurs en clients.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5 pt-4">
              <a href="#simulateur" className="w-full sm:w-auto px-10 py-5 bg-brand-600 text-white rounded-2xl font-bold text-xl shadow-xl shadow-brand-500/30 hover:bg-brand-700 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 ring-4 ring-brand-600/10">
                Calculer mon prix
              </a>
              <a href="#realisations" className="w-full sm:w-auto px-10 py-5 bg-white text-slate-700 border-2 border-slate-200 rounded-2xl font-bold text-xl hover:bg-slate-50 hover:border-slate-300 hover:-translate-y-1 transition-all duration-300">
                Voir nos réalisations
              </a>
            </div>

            <div className="pt-8 flex flex-wrap justify-center lg:justify-start gap-6 md:gap-10 text-base text-slate-600 font-semibold">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-brand-600" />
                <span>Paiement sécurisé</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-6 h-6 text-brand-600" />
                <span>Livré en 10 jours</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-6 h-6 text-brand-600" />
                <span>SEO Google Inclus</span>
              </div>
            </div>
          </div>

          {/* Image/Mockup Content */}
          <div className="lg:w-1/2 relative lg:h-[600px] flex items-center justify-center">
            <div className="relative z-10 w-full animate-float">
               {/* Browser Window Mockup */}
               <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden transform rotate-[-2deg] hover:rotate-0 transition-transform duration-700">
                  <div className="bg-slate-100 p-3 flex gap-2 border-b border-slate-200">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    <div className="ml-4 bg-white px-4 py-1 rounded-md text-xs text-slate-400 flex-grow text-center font-mono">elvisweb.com</div>
                  </div>
                  <img 
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80" 
                    alt="Dashboard et création de site web" 
                    className="w-full h-auto object-cover opacity-95"
                  />
               </div>

               {/* Mobile Mockup overlay */}
               <div className="absolute -bottom-10 -right-4 w-1/3 bg-slate-900 rounded-3xl shadow-2xl border-[6px] border-slate-900 overflow-hidden transform rotate-[4deg] hover:rotate-0 transition-transform duration-700 delay-100 hidden md:block">
                  <div className="bg-slate-800 h-6 w-full flex justify-center items-center">
                    <div className="w-16 h-4 bg-black rounded-b-xl"></div>
                  </div>
                  <img src="https://images.unsplash.com/photo-1555421689-d68471e189f2?auto=format&fit=crop&w=300&q=80" className="w-full h-full object-cover opacity-90"/>
               </div>
              
              {/* Floating Badge */}
              <div className="absolute top-10 -left-6 bg-white/90 backdrop-blur-md p-4 pr-8 rounded-2xl shadow-xl border border-white/50 flex items-center gap-4 animate-bounce duration-[3000ms]">
                <div className="bg-green-100 p-3 rounded-full">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <div className="flex text-yellow-400 mb-1">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <p className="text-sm text-slate-500 font-medium">Agence certifiée</p>
                  <p className="text-lg font-bold text-slate-900">Expert WordPress</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;