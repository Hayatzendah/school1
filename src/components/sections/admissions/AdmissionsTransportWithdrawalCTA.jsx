// src/components/sections/admissions/AdmissionsTransportWithdrawalCTA.jsx
import React, { useState } from 'react';
import { ChevronDown, Bus, Shield, FileX, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const iconMap = { Bus, Shield, FileX };

const AdmissionsTransportWithdrawalCTA = ({ content }) => {
  const navigate = useNavigate();
  const [openAccordion, setOpenAccordion] = useState(null);

  const toggleAccordion = (id) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  const handlePrimaryCta = () => {
    const element = document.getElementById('process');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id={content.id}
      className="py-14 md:py-20 bg-white"
      aria-labelledby="transport-heading"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2
            id="transport-heading"
            className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12"
          >
            {content.title}
          </h2>

          <div className="space-y-3 mb-12">
            {content.accordions.map((accordion) => {
              const IconComponent = iconMap[accordion.icon];
              const isOpen = openAccordion === accordion.id;
              return (
                <div
                  key={accordion.id}
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => toggleAccordion(accordion.id)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="flex items-center gap-3 font-semibold text-gray-900">
                      {IconComponent && (
                        <IconComponent className="w-5 h-5 text-blue-600" />
                      )}
                      {accordion.title}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-500 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-4 pt-2 text-gray-700">
                      {accordion.content}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 md:p-10">
            <div className="grid md:grid-cols-2 gap-6 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Ready to Apply?
                </h3>
                <p className="text-gray-700 mb-6">
                  Start your child's journey at Shams Al Uloom School today.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handlePrimaryCta}
                  className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center justify-center gap-2"
                >
                  {content.cta.primary.text}
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => navigate(content.cta.secondary.link)}
                  className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition-colors"
                >
                  {content.cta.secondary.text}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <div className="aspect-[16/9] rounded-2xl shadow-xl overflow-hidden bg-gradient-to-br from-blue-200 to-indigo-200">
              <img
                src={content.image}
                alt={content.imageAlt}
                className="w-full h-full object-cover"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdmissionsTransportWithdrawalCTA;
