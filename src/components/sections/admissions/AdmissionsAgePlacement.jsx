// src/components/sections/admissions/AdmissionsAgePlacement.jsx
import React from 'react';
import { UserCircle, ClipboardList } from 'lucide-react';

const iconMap = { UserCircle, ClipboardList };

const AdmissionsAgePlacement = ({ content }) => {
  return (
    <section
      id={content.id}
      className="py-14 md:py-20 bg-white"
      aria-labelledby="age-placement-heading"
    >
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2
              id="age-placement-heading"
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-8"
            >
              {content.title}
            </h2>

            <div className="space-y-6 mb-8">
              {content.eligibility.map((item, index) => (
                <div
                  key={index}
                  className="p-5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl"
                >
                  <h3 className="font-semibold text-blue-700 mb-2">
                    {item.level}
                  </h3>
                  <p className="text-gray-700">{item.description}</p>
                </div>
              ))}
            </div>

            <p className="text-gray-700 italic border-l-4 border-blue-300 pl-4 mb-8">
              {content.placementNote}
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {content.callouts.map((callout, index) => {
                const IconComponent = iconMap[callout.icon];
                return (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 bg-blue-100 rounded-xl"
                  >
                    {IconComponent && (
                      <IconComponent className="w-6 h-6 text-blue-600 flex-shrink-0" />
                    )}
                    <div>
                      <h4 className="font-semibold text-blue-800 mb-1">
                        {callout.title}
                      </h4>
                      <p className="text-sm text-blue-700">
                        {callout.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl shadow-xl overflow-hidden bg-gradient-to-br from-indigo-100 to-blue-100">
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

export default AdmissionsAgePlacement;
