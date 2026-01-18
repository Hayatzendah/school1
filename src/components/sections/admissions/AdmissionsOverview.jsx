// src/components/sections/admissions/AdmissionsOverview.jsx
import React from 'react';
import { Calendar, ListChecks, UsersRound } from 'lucide-react';

const iconMap = { Calendar, ListChecks, UsersRound };

const AdmissionsOverview = ({ content }) => {
  return (
    <section
      id={content.id}
      className="py-14 md:py-20 bg-white"
      aria-labelledby="overview-heading"
    >
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2
              id="overview-heading"
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-8"
            >
              {content.title}
            </h2>

            <div className="space-y-4 mb-10">
              {content.body.map((paragraph, index) => (
                <p key={index} className="text-lg text-gray-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              {content.cards.map((card, index) => {
                const IconComponent = iconMap[card.icon];
                return (
                  <div
                    key={index}
                    className="flex flex-col items-center p-5 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl text-center"
                  >
                    {IconComponent && (
                      <IconComponent className="w-8 h-8 text-blue-600 mb-3" />
                    )}
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {card.title}
                    </h3>
                    <p className="text-sm text-gray-600">{card.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl shadow-xl overflow-hidden bg-gradient-to-br from-blue-100 to-indigo-100">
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

export default AdmissionsOverview;
