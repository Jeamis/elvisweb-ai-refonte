import React, { useState, useEffect } from 'react';
import { ArrowRight, RefreshCcw } from 'lucide-react';

const Calculator: React.FC = () => {
  const [siteType, setSiteType] = useState('vitrine');
  const [pages, setPages] = useState(5);
  const [options, setOptions] = useState({
    bilingual: false,
    logo: false,
    maintenance: false,
    hosting: false,
    express: false
  });
  const [total, setTotal] = useState(0);

  useEffect(() => {
    let basePrice = 550;
    if (siteType === 'ecommerce') basePrice = 650;
    if (siteType === 'learning') basePrice = 950;

    // Pages cost logic: Included pages depend on type
    const includedPages = siteType === 'vitrine' ? 5 : 10;
    const extraPages = Math.max(0, pages - includedPages);
    const pageCost = extraPages * 50;

    // Options cost
    let optionsCost = 0;
    if (options.bilingual) optionsCost += 200;
    if (options.logo) optionsCost += 150;
    if (options.maintenance) optionsCost += 29; // Monthly displayed but added to calculation contextually? Let's assume purely additive for estimate
    if (options.hosting) optionsCost += 100;
    if (options.express) optionsCost += 150;

    setTotal(basePrice + pageCost + optionsCost);
  }, [siteType, pages, options]);

  const handleOptionChange = (key: keyof typeof options) => {
    setOptions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section id="simulateur" className="py-20 bg-slate-900 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Configurez et commandez en ligne</h2>
            <p className="text-slate-300 text-lg mb-8">
              Obtenez une estimation immédiate pour votre projet. Pas d'attente, transparence totale.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-slate-300">
                <div className="w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center font-bold text-white">1</div>
                <p>Choisissez votre type de site</p>
              </div>
              <div className="flex items-center gap-4 text-slate-300">
                <div className="w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center font-bold text-white">2</div>
                <p>Ajustez le nombre de pages</p>
              </div>
              <div className="flex items-center gap-4 text-slate-300">
                <div className="w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center font-bold text-white">3</div>
                <p>Ajoutez les options nécessaires</p>
              </div>
            </div>
            
            <div className="mt-12 p-6 bg-slate-800 rounded-xl border border-slate-700">
              <h4 className="font-bold text-lg mb-2">Besoin d'aide ?</h4>
              <p className="text-slate-400 text-sm mb-4">Nos experts sont disponibles pour vous guider dans votre choix.</p>
              <button className="text-brand-400 hover:text-brand-300 font-medium flex items-center gap-2">
                Être rappelé en 15 min <ArrowRight className="w-4 h-4"/>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 md:p-8 text-slate-900 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Simulateur de prix</h3>
              <button 
                onClick={() => {
                   setSiteType('vitrine');
                   setPages(5);
                   setOptions({ bilingual: false, logo: false, maintenance: false, hosting: false, express: false });
                }}
                className="text-slate-400 hover:text-brand-600 transition-colors" title="Réinitialiser">
                <RefreshCcw className="w-5 h-5"/>
              </button>
            </div>

            {/* Step 1: Type */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Type de projet</label>
              <select 
                value={siteType}
                onChange={(e) => setSiteType(e.target.value)}
                className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
              >
                <option value="vitrine">Site Vitrine (Présentation)</option>
                <option value="ecommerce">E-Commerce (Vente en ligne)</option>
                <option value="learning">E-Learning (Formation)</option>
              </select>
            </div>

            {/* Step 2: Pages */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Nombre de pages estimé: <span className="text-brand-600 font-bold">{pages}</span>
              </label>
              <input 
                type="range" 
                min="1" 
                max="30" 
                value={pages} 
                onChange={(e) => setPages(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>1 page</span>
                <span>30 pages</span>
              </div>
            </div>

            {/* Step 3: Options */}
            <div className="space-y-3 mb-8">
              <label className="flex items-center p-3 border border-slate-100 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
                <input type="checkbox" checked={options.hosting} onChange={() => handleOptionChange('hosting')} className="w-5 h-5 text-brand-600 rounded focus:ring-brand-500" />
                <div className="ml-3">
                  <span className="block text-sm font-medium text-slate-900">Hébergement + Nom de domaine</span>
                  <span className="block text-xs text-slate-500">+100€/an</span>
                </div>
              </label>

              <label className="flex items-center p-3 border border-slate-100 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
                <input type="checkbox" checked={options.bilingual} onChange={() => handleOptionChange('bilingual')} className="w-5 h-5 text-brand-600 rounded focus:ring-brand-500" />
                <div className="ml-3">
                  <span className="block text-sm font-medium text-slate-900">Site Bilingue (FR/EN)</span>
                  <span className="block text-xs text-slate-500">+200€</span>
                </div>
              </label>

              <label className="flex items-center p-3 border border-slate-100 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
                <input type="checkbox" checked={options.maintenance} onChange={() => handleOptionChange('maintenance')} className="w-5 h-5 text-brand-600 rounded focus:ring-brand-500" />
                <div className="ml-3">
                  <span className="block text-sm font-medium text-slate-900">Maintenance Mensuelle</span>
                  <span className="block text-xs text-slate-500">+29€/mois</span>
                </div>
              </label>
            </div>

            {/* Total */}
            <div className="bg-slate-50 p-6 rounded-xl text-center border border-slate-100">
              <p className="text-sm text-slate-500 mb-1">Total estimé TTC</p>
              <div className="text-4xl font-extrabold text-brand-600 mb-4">{total}€</div>
              <div className="flex flex-col gap-3">
                <button className="w-full py-3 bg-brand-600 text-white font-bold rounded-lg hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/30">
                  Commander ce projet
                </button>
                <button className="w-full py-3 bg-white text-brand-600 border border-brand-200 font-bold rounded-lg hover:bg-brand-50 transition-colors">
                  Télécharger le devis
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Calculator;