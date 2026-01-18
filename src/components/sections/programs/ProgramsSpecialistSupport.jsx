import React from 'react';
import { Music, Laptop, Dumbbell, Palette, Languages, BookOpen, Footprints } from 'lucide-react';

const iconMap = {
  Music,
  Laptop,
  Dumbbell,
  Palette,
  Languages,
  BookOpen,
  Footprints,
};

const ProgramsSpecialistSupport = ({ content }) => {
  return (
    <section
      id={content.id}
      className="py-16 md:py-24 bg-white"
      aria-labelledby="support-heading"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h2
            id="support-heading"
            className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8"
          >
            {content.title}
          </h2>

          <div className="space-y-4 mb-12 text-center">
            {content.body.map((paragraph, index) => (
              <p key={index} className="text-lg text-gray-700 max-w-3xl mx-auto">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Specialists */}
          <div className="mb-10">
            <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">
              Specialist Programs
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {content.specialists.map((specialist, index) => {
                const IconComponent = iconMap[specialist.icon];
                return (
                  <div
                    key={index}
                    className="flex flex-col items-center p-5 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl hover:shadow-lg transition-shadow"
                  >
                    {IconComponent && (
                      <IconComponent className="w-8 h-8 text-blue-600 mb-3" />
                    )}
                    <span className="font-medium text-gray-700 text-center">
                      {specialist.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Support Services */}
          <div className="mb-10">
            <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">
              Student Support Services
            </h3>
            <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
              {content.supportServices.map((service, index) => {
                const IconComponent = iconMap[service.icon];
                return (
                  <div
                    key={index}
                    className="flex flex-col items-center p-5 bg-gradient-to-br from-green-50 to-blue-50 rounded-xl hover:shadow-lg transition-shadow"
                  >
                    {IconComponent && (
                      <IconComponent className="w-8 h-8 text-green-600 mb-3" />
                    )}
                    <span className="font-medium text-gray-700 text-center">
                      {service.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Image */}
          <div className="max-w-2xl mx-auto">
            <div className="aspect-[16/9] rounded-2xl shadow-xl overflow-hidden bg-gradient-to-br from-blue-200 to-indigo-200">
              <img
                src={content.image}
                alt={content.imageAlt}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSpecialistSupport;
