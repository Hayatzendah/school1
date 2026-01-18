// src/components/sections/studentLife/StudentLifeEmergency.jsx
import React, { useState } from 'react';
import { Flame, CloudLightning, Lock, HeartPulse, ClipboardList, AlertTriangle, Home, FileText, ChevronDown } from 'lucide-react';

const iconMap = { Flame, CloudLightning, Lock, HeartPulse, ClipboardList, AlertTriangle, Home, FileText };

const StudentLifeEmergency = ({ content }) => {
  const [openAccordion, setOpenAccordion] = useState(null);

  const toggleAccordion = (id) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  return (
    <section
      id={content.id}
      className="py-14 md:py-20 bg-gradient-to-br from-gray-50 to-blue-50"
      aria-labelledby="emergency-heading"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h2
            id="emergency-heading"
            className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-6"
          >
            {content.title}
          </h2>
          <p className="text-lg text-gray-700 text-center mb-12 max-w-3xl mx-auto">
            {content.body}
          </p>

          <div className="grid sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
            {content.focus.map((item, index) => {
              const IconComponent = iconMap[item.icon];
              return (
                <div
                  key={index}
                  className="bg-white p-4 rounded-xl shadow-sm text-center"
                >
                  {IconComponent && (
                    <IconComponent className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  )}
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-600">{item.description}</p>
                </div>
              );
            })}
          </div>

          <div className="space-y-3">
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
        </div>
      </div>
    </section>
  );
};

export default StudentLifeEmergency;
