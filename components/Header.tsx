import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';

interface HeaderProps {
  onNavigate?: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: string) => {
    if (onNavigate) {
      onNavigate(page);
    }
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  };

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (onNavigate) onNavigate('home');
    // Allow time for navigation to home before scrolling if not on home
    setTimeout(() => {
       const element = document.getElementById(id);
       if (element) element.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-4' : 'bg-white/50 backdrop-blur-sm py-4 md:py-6'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 group cursor-pointer"
          onClick={() => handleNavClick('home')}
        >
          <div className="bg-gradient-to-br from-brand-600 to-brand-700 text-white p-2 rounded-xl shadow-lg shadow-brand-500/30 group-hover:scale-105 transition-transform duration-300">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <span className="text-3xl font-extrabold tracking-tight text-slate-900">
            ELVIS<span className="text-brand-600">WEB</span>
          </span>
        </div>

        {/* Desktop Nav - Larger Fonts */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
          
          {/* Services Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1 text-base font-semibold text-slate-700 hover:text-brand-600 transition-colors py-4">
              Services
              <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
            </button>
            <div className="absolute top-full left-0 w-72 bg-white rounded-xl shadow-xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-4 group-hover:translate-y-0 p-2 flex flex-col z-50">
               <button onClick={() => handleNavClick('vitrine')} className="text-left px-4 py-3 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-brand-600 font-medium transition-colors">
                 Création Site Vitrine
               </button>
               <button onClick={() => handleNavClick('ecommerce')} className="text-left px-4 py-3 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-brand-600 font-medium transition-colors">
                 Création Site E-commerce
               </button>
               <button onClick={() => handleNavClick('fb_page')} className="text-left px-4 py-3 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-brand-600 font-medium transition-colors">
                 Création Page FB
               </button>
               <button onClick={() => handleNavClick('fb_ads')} className="text-left px-4 py-3 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-brand-600 font-medium transition-colors">
                 Campagne Facebook ADS
               </button>
               <button onClick={() => handleNavClick('google_ads')} className="text-left px-4 py-3 rounded-lg hover:bg-brand-50 text-brand-600 font-medium transition-colors">
                 Campagne Google ADS
               </button>
            </div>
          </div>

          <a href="#realisations" onClick={(e) => handleAnchorClick(e, 'realisations')} className="text-base font-semibold text-slate-700 hover:text-brand-600 transition-colors">Réalisations</a>
          <a href="#avis" onClick={(e) => handleAnchorClick(e, 'avis')} className="text-base font-semibold text-slate-700 hover:text-brand-600 transition-colors">Avis Clients</a>
          <a href="#prix" onClick={(e) => handleAnchorClick(e, 'prix')} className="text-base font-semibold text-slate-700 hover:text-brand-600 transition-colors">Tarifs</a>
          <a href="#faq" onClick={(e) => handleAnchorClick(e, 'faq')} className="text-base font-semibold text-slate-700 hover:text-brand-600 transition-colors">FAQ</a>
        </nav>

        {/* CTA & Contact */}
        <div className="hidden lg:flex items-center gap-6">
          <div className="flex flex-col items-end text-right hidden xl:flex">
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wide">Support 5j/7</span>
            <a href="tel:+33177628102" className="text-base font-bold text-slate-900 hover:text-brand-600 flex items-center gap-1">
              <Phone className="w-4 h-4" /> +33 1 77 62 81 02
            </a>
          </div>
          <a href="#simulateur" onClick={(e) => handleAnchorClick(e, 'simulateur')} className="bg-brand-600 text-white px-7 py-3 rounded-full text-base font-bold hover:bg-brand-700 transition-all shadow-xl shadow-brand-500/30 hover:shadow-brand-500/50 transform hover:-translate-y-1">
            Devis gratuit
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-8 h-8"/> : <Menu className="w-8 h-8"/>}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white/98 backdrop-blur-xl border-t border-slate-100 shadow-2xl p-6 flex flex-col gap-6 animate-fade-up h-screen overflow-y-auto pb-20">
          
          <div className="flex flex-col gap-2">
            <button 
              onClick={() => setIsServicesOpen(!isServicesOpen)} 
              className="flex items-center justify-between text-xl font-bold text-slate-700 py-2 border-b border-slate-100"
            >
              Services <ChevronDown className={`w-5 h-5 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isServicesOpen && (
              <div className="flex flex-col gap-3 pl-4 pt-2 bg-slate-50 rounded-lg p-4">
                 <button onClick={() => handleNavClick('vitrine')} className="text-lg font-medium text-slate-600 text-left">Création Site Vitrine</button>
                 <button onClick={() => handleNavClick('ecommerce')} className="text-lg font-medium text-slate-600 text-left">Création Site E-commerce</button>
                 <button onClick={() => handleNavClick('fb_page')} className="text-lg font-medium text-slate-600 text-left">Création Page FB</button>
                 <button onClick={() => handleNavClick('fb_ads')} className="text-lg font-medium text-slate-600 text-left">Campagne Facebook ADS</button>
                 <button onClick={() => handleNavClick('google_ads')} className="text-lg font-medium text-brand-600 text-left">Campagne Google ADS</button>
              </div>
            )}
          </div>

          <a href="#realisations" onClick={() => handleNavClick('home')} className="text-xl font-bold text-slate-700 py-2 border-b border-slate-100">Réalisations</a>
          <a href="#avis" onClick={() => handleNavClick('home')} className="text-xl font-bold text-slate-700 py-2 border-b border-slate-100">Avis Clients</a>
          <a href="#prix" onClick={() => handleNavClick('home')} className="text-xl font-bold text-slate-700 py-2 border-b border-slate-100">Tarifs</a>
          
          <div className="flex flex-col gap-4 mt-4">
            <a href="tel:+33177628102" className="flex items-center gap-2 text-lg font-bold text-slate-900 justify-center">
              <Phone className="w-5 h-5 text-brand-600" /> +33 1 77 62 81 02
            </a>
            <a href="#simulateur" onClick={() => handleNavClick('home')} className="bg-brand-600 text-white text-center py-4 rounded-xl text-lg font-bold shadow-lg">
              Obtenir mon devis
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;