import React from 'react';
import { Check, ArrowRight, Monitor, Search, Shield, Smartphone, Globe, PenTool, ShoppingCart, CreditCard, BarChart, Facebook, Target, MousePointer } from 'lucide-react';

interface ServicePageProps {
  type: string;
  onNavigate: (page: string) => void;
}

const ServicePage: React.FC<ServicePageProps> = ({ type, onNavigate }) => {
  
  // Base de données des contenus par service
  const contentMap: any = {
    'vitrine': {
      badge: "Offre Best-Seller",
      title: "Création Site Vitrine",
      subtitle: "Clé en main",
      desc: "Présentez votre activité, rassurez vos prospects et attirez de nouveaux clients 24h/24 avec un site professionnel, moderne et référencé sur Google.",
      price: "550€",
      priceLabel: "TTC / unique",
      cta: "Commander mon site",
      iconMain: <Monitor className="w-6 h-6" />,
      benefits: [
        { icon: <Monitor className="w-6 h-6" />, color: "blue", title: "Design Moderne", text: "Une image professionnelle qui crédibilise votre activité instantanément." },
        { icon: <Smartphone className="w-6 h-6" />, color: "green", title: "100% Responsive", text: "Affichage parfait sur tous les écrans : PC, tablettes et mobiles." },
        { icon: <Search className="w-6 h-6" />, color: "purple", title: "Optimisé Google", text: "Structure technique optimisée SEO pour apparaître dans les recherches." }
      ],
      features: [
        { icon: <Check className="w-5 h-5 text-brand-600" />, title: "5 Pages de contenu", text: "Accueil, Services, À propos, Galerie, Contact." },
        { icon: <Globe className="w-5 h-5 text-brand-600" />, title: "Domaine & Hébergement", text: "Configuration technique complète incluse." },
        { icon: <PenTool className="w-5 h-5 text-brand-600" />, title: "Intégration contenus", text: "Mise en page de vos textes et images." },
        { icon: <Shield className="w-5 h-5 text-brand-600" />, title: "Sécurité & HTTPS", text: "Certificat SSL inclus pour sécuriser les données." }
      ],
      image: "https://images.unsplash.com/photo-1481487484168-9b930d5b41d5?auto=format&fit=crop&w=800&q=80"
    },
    'ecommerce': {
      badge: "Pour Vendre en Ligne",
      title: "Création Site E-commerce",
      subtitle: "Boutique Pro",
      desc: "Transformez vos visiteurs en clients fidèles. Nous créons votre boutique en ligne complète, sécurisée et optimisée pour maximiser vos ventes immédiatement.",
      price: "650€",
      priceLabel: "TTC / unique",
      cta: "Lancer ma boutique",
      iconMain: <ShoppingCart className="w-6 h-6" />,
      benefits: [
        { icon: <CreditCard className="w-6 h-6" />, color: "blue", title: "Paiement Sécurisé", text: "Intégration Stripe & PayPal pour encaisser vos ventes en toute sécurité." },
        { icon: <BarChart className="w-6 h-6" />, color: "green", title: "Gestion Facile", text: "Interface simple pour gérer vos stocks, commandes et clients." },
        { icon: <Smartphone className="w-6 h-6" />, color: "purple", title: "Achat sur Mobile", text: "Parcours d'achat fluide optimisé pour les smartphones." }
      ],
      features: [
        { icon: <Check className="w-5 h-5 text-brand-600" />, title: "Catalogue Produits", text: "Jusqu'à 10 fiches produits intégrées (+ illimité par vos soins)." },
        { icon: <ShoppingCart className="w-5 h-5 text-brand-600" />, title: "Panier & Tunnel de vente", text: "Optimisé pour réduire les abandons de panier." },
        { icon: <Globe className="w-5 h-5 text-brand-600" />, title: "Calcul Frais de Port", text: "Configuration des zones de livraison et tarifs." },
        { icon: <Shield className="w-5 h-5 text-brand-600" />, title: "Formation Admin", text: "Tuto vidéo pour apprendre à gérer votre boutique." }
      ],
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&w=800&q=80"
    },
    'fb_page': {
      badge: "Réseaux Sociaux",
      title: "Création Page Facebook",
      subtitle: "Image Pro",
      desc: "Ne laissez pas une page vide ou mal configurée nuire à votre image. Nous créons une page Facebook professionnelle qui inspire confiance.",
      price: "150€",
      priceLabel: "TTC / unique",
      cta: "Commander ma page",
      iconMain: <Facebook className="w-6 h-6" />,
      benefits: [
        { icon: <Target className="w-6 h-6" />, color: "blue", title: "Visibilité", text: "Soyez présent là où sont vos clients (2.9Mds d'utilisateurs)." },
        { icon: <Shield className="w-6 h-6" />, color: "green", title: "Crédibilité", text: "Une page officielle complète rassure vos prospects." },
        { icon: <MousePointer className="w-6 h-6" />, color: "purple", title: "Interaction", text: "Facilitez le contact via Messenger et les avis." }
      ],
      features: [
        { icon: <Check className="w-5 h-5 text-brand-600" />, title: "Design Bannière", text: "Création graphique couverture + photo de profil." },
        { icon: <Check className="w-5 h-5 text-brand-600" />, title: "Rédaction Infos", text: "Optimisation de la description et des horaires." },
        { icon: <Check className="w-5 h-5 text-brand-600" />, title: "Bouton d'Action", text: "Configuration CTA (Appeler, Réserver, Site...)." },
        { icon: <Check className="w-5 h-5 text-brand-600" />, title: "Premier Post", text: "Rédaction et publication d'un post de bienvenue." }
      ],
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80"
    },
    'fb_ads': {
      badge: "Publicité Ciblée",
      title: "Campagne Facebook ADS",
      subtitle: "Acquisition Clients",
      desc: "Arrêtez d'attendre que les clients viennent. Allez les chercher avec des publicités ultra-ciblées sur Facebook & Instagram.",
      price: "Sur Devis",
      priceLabel: "Setup dès 250€",
      cta: "Demander un devis",
      iconMain: <Target className="w-6 h-6" />,
      benefits: [
        { icon: <Target className="w-6 h-6" />, color: "blue", title: "Ciblage Précis", text: "Âge, localisation, intérêts... Touchez votre client idéal." },
        { icon: <BarChart className="w-6 h-6" />, color: "green", title: "Retour sur Investissement", text: "Suivi précis des ventes générées par chaque euro dépensé." },
        { icon: <Monitor className="w-6 h-6" />, color: "purple", title: "Formats Visuels", text: "Images, vidéos, carrousels pour capter l'attention." }
      ],
      features: [
        { icon: <Check className="w-5 h-5 text-brand-600" />, title: "Stratégie de Campagne", text: "Définition des objectifs et audiences." },
        { icon: <Check className="w-5 h-5 text-brand-600" />, title: "Création Publicitaire", text: "Rédaction des textes et création des visuels." },
        { icon: <Check className="w-5 h-5 text-brand-600" />, title: "Pixel Facebook", text: "Installation du tracking sur votre site web." },
        { icon: <Check className="w-5 h-5 text-brand-600" />, title: "Rapport Mensuel", text: "Analyse des performances et optimisations." }
      ],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
    },
    'google_ads': {
      badge: "Publicité Moteur de Recherche",
      title: "Campagne Google ADS",
      subtitle: "Trafic Qualifié",
      desc: "Soyez le premier résultat sur Google quand vos clients recherchent vos services. Capturez la demande existante immédiatement.",
      price: "Sur Devis",
      priceLabel: "Setup dès 250€",
      cta: "Demander un devis",
      iconMain: <Search className="w-6 h-6" />,
      benefits: [
        { icon: <Search className="w-6 h-6" />, color: "blue", title: "Top Position", text: "Passez devant vos concurrents sur les mots-clés stratégiques." },
        { icon: <MousePointer className="w-6 h-6" />, color: "green", title: "Payez au Clic", text: "Vous ne payez que si un client visite votre site." },
        { icon: <Target className="w-6 h-6" />, color: "purple", title: "Intention d'Achat", text: "Ciblez des gens qui cherchent activement vos services." }
      ],
      features: [
        { icon: <Check className="w-5 h-5 text-brand-600" />, title: "Étude Mots-clés", text: "Sélection des termes de recherche les plus rentables." },
        { icon: <Check className="w-5 h-5 text-brand-600" />, title: "Rédaction Annonces", text: "Titres accrocheurs et descriptions optimisées." },
        { icon: <Check className="w-5 h-5 text-brand-600" />, title: "Extensions d'Annonce", text: "Ajout téléphone, lieu, liens annexes." },
        { icon: <Check className="w-5 h-5 text-brand-600" />, title: "Suivi Conversions", text: "Tracking des appels et formulaires envoyés." }
      ],
      image: "https://images.unsplash.com/photo-1598128558393-70ff21433be0?auto=format&fit=crop&w=800&q=80"
    }
  };

  // Fallback si le type n'existe pas
  const content = contentMap[type] || contentMap['vitrine'];

  return (
    <div className="pt-20 bg-slate-50 min-h-screen animate-fade-up">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-600/10 skew-x-12 translate-x-20"></div>
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block py-1 px-3 rounded-full bg-brand-500/20 border border-brand-500/50 text-brand-300 font-bold text-sm mb-6">
              {content.badge}
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
              {content.title} <br/>
              <span className="text-brand-500">{content.subtitle}</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              {content.desc}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#commande" className="bg-brand-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-brand-500 transition-all shadow-lg shadow-brand-500/30 text-center flex items-center justify-center gap-2">
                {content.cta} <ArrowRight className="w-5 h-5"/>
              </a>
              <button onClick={() => onNavigate('home')} className="bg-white/10 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all border border-white/20 text-center">
                Voir toutes les offres
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Benefits */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 -mt-32 relative z-20">
            {content.benefits.map((benefit: any, idx: number) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 hover:transform hover:-translate-y-1 transition-transform duration-300">
                <div className={`w-12 h-12 bg-${benefit.color}-100 rounded-xl flex items-center justify-center text-${benefit.color}-600 mb-6`}>
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-slate-500 leading-relaxed">{benefit.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Features */}
      <section className="py-10 pb-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Tout ce qui est inclus</h2>
              <p className="text-slate-600 text-lg mb-8">
                Une prestation complète sans frais cachés. Nous nous occupons de tout pour que vous puissiez vous concentrer sur votre business.
              </p>
              <div className="space-y-6">
                {content.features.map((feature: any, idx: number) => (
                   <div key={idx} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center shrink-0 mt-1">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-slate-800">{feature.title}</h4>
                      <p className="text-slate-500">{feature.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2">
               <div className="bg-white p-3 rounded-2xl shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500 border border-slate-200">
                  <div className="relative rounded-xl overflow-hidden aspect-video bg-slate-100">
                    <img src={content.image} alt={content.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent flex items-end p-6">
                       <span className="text-white font-bold text-lg">Résultat Pro Garanti</span>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="commande" className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 max-w-4xl">
           <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              
              <div className="relative z-10">
                <h2 className="text-3xl font-bold mb-4">Prêt à passer à l'action ?</h2>
                <p className="text-slate-300 text-lg mb-8">Ne laissez plus passer d'opportunités. Obtenez votre outil professionnel dès maintenant.</p>
                
                <div className="bg-white/10 rounded-2xl p-6 mb-8 backdrop-blur-sm border border-white/10 inline-block w-full max-w-sm mx-auto transform hover:scale-105 transition-transform">
                   <p className="text-sm text-slate-300 uppercase tracking-wide font-bold mb-2">Investissement</p>
                   <p className="text-5xl font-extrabold text-white mb-2">{content.price}</p>
                   <p className="text-sm text-green-400 font-bold">{content.priceLabel}</p>
                </div>

                <div className="flex flex-col gap-4 justify-center">
                   <button className="bg-brand-600 text-white w-full md:w-auto md:px-12 py-4 rounded-xl font-bold text-lg hover:bg-brand-500 transition-all shadow-lg shadow-brand-500/30 flex items-center justify-center gap-2">
                      {content.cta} <ArrowRight className="w-5 h-5" />
                   </button>
                   <p className="text-xs text-slate-400">Une question ? Appelez le 01 77 62 81 02</p>
                </div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default ServicePage;