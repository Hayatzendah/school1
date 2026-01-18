// src/components/sections/studentLife/StudentLifeTransport.jsx
import React from 'react';
import { Car, Bus, AlertCircle } from 'lucide-react';

const iconMap = { Car, Bus, AlertCircle };

const StudentLifeTransport = ({ content }) => {
  return (
    <section
      id={content.id}
      className="py-14 md:py-20 bg-white"
      aria-labelledby="transport-heading"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h2
            id="transport-heading"
            className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-6"
          >
            {content.title}
          </h2>
          <p className="text-lg text-gray-700 text-center mb-12 max-w-3xl mx-auto">
            {content.body}
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {content.cards.map((card, index) => {
              const IconComponent = iconMap[card.icon];
              return (
                <div
                  key={index}
                  className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl"
                >
                  <div className="flex items-center gap-3 mb-4">
                    {IconComponent && (
                      <IconComponent className="w-8 h-8 text-blue-600" />
                    )}
                    <h3 className="text-xl font-semibold text-gray-900">
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-gray-700">{card.description}</p>
                </div>
              );
            })}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
            <div className="flex items-start gap-4">
              {React.createElement(iconMap[content.emergencyPlan.icon], {
                className: 'w-6 h-6 text-amber-600 flex-shrink-0 mt-1',
              })}
              <div>
                <h3 className="text-lg font-semibold text-amber-800 mb-3">
                  {content.emergencyPlan.title}
                </h3>
                <ul className="space-y-2">
                  {content.emergencyPlan.points.map((point, index) => (
                    <li key={index} className="flex items-start gap-2 text-amber-900">
                      <span className="text-amber-600 mt-1">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentLifeTransport;
