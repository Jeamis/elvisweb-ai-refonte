import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "Que comprend l'offre à partir de 550€ TTC ?",
    answer: "L'offre Starter inclut la création d'un site vitrine jusqu'à 5 pages, un design moderne responsive, l'intégration de vos textes et images, un formulaire de contact, et une optimisation SEO technique de base. Tout est livré en 8 jours."
  },
  {
    question: "Puis-je payer en plusieurs fois ?",
    answer: "Oui, pour les projets supérieurs à 800€, nous proposons un paiement en 2 fois : 50% à la commande et 50% à la livraison."
  },
  {
    question: "Le site m'appartient-il totalement ?",
    answer: "Absolument. Contrairement à certaines plateformes par abonnement (Wix, Shopify...), avec nous, vous êtes 100% propriétaire de votre site WordPress et de vos données."
  },
  {
    question: "Proposez-vous une maintenance après la mise en ligne ?",
    answer: "Oui, nous proposons une option de maintenance à 29€/mois qui inclut les mises à jour de sécurité, les sauvegardes régulières et les modifications mineures de contenu."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">Questions Fréquentes</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <button
                className="w-full flex justify-between items-center p-5 text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-slate-900 pr-4">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-brand-600" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400" />
                )}
              </button>
              <div 
                className={`transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-40 opacity-100 p-5 pt-0' : 'max-h-0 opacity-0 overflow-hidden'
                }`}
              >
                <p className="text-slate-600 leading-relaxed text-sm">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;