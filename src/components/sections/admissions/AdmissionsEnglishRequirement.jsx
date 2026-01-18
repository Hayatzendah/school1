// src/components/sections/admissions/AdmissionsEnglishRequirement.jsx
import React from 'react';
import { Languages, HeartHandshake, Compass } from 'lucide-react';

const iconMap = { Languages, HeartHandshake, Compass };

const AdmissionsEnglishRequirement = ({ content }) => {
  return (
    <section
      id={content.id}
      className="py-14 md:py-20 bg-gradient-to-br from-indigo-50 to-blue-50"
      aria-labelledby="english-heading"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h2
            id="english-heading"
            className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-6"
          >
            {content.title}
          </h2>
          <p className="text-lg text-gray-700 text-center mb-12 max-w-3xl mx-auto">
            {content.body}
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {content.cards.map((card, index) => {
              const IconComponent = iconMap[card.icon];
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      {IconComponent && (
                        <IconComponent className="w-8 h-8 text-blue-600" />
                      )}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 text-center">
                    {card.title}
                  </h3>
                  <p className="text-gray-600 text-center text-sm">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="max-w-2xl mx-auto">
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

export default AdmissionsEnglishRequirement;
