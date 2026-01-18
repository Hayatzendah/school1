import React from 'react';
import { FileText, Calculator, FlaskConical, Dumbbell, Globe, Laptop, Palette } from 'lucide-react';

const iconMap = {
  FileText,
  Calculator,
  FlaskConical,
  Dumbbell,
  Globe,
  Laptop,
  Palette,
};

const ProgramsCurriculumOverview = ({ content }) => {
  return (
    <section
      id={content.id}
      className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-blue-50"
      aria-labelledby="curriculum-heading"
    >
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Content */}
          <div>
            <h2
              id="curriculum-heading"
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-8"
            >
              {content.title}
            </h2>

            <div className="space-y-6 mb-10">
              {content.body.map((paragraph, index) => (
                <p key={index} className="text-lg text-gray-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Key Learning Areas Grid */}
            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              Key Learning Areas
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {content.keyLearningAreas.map((area, index) => {
                const IconComponent = iconMap[area.icon];
                return (
                  <div
                    key={index}
                    className="flex flex-col items-center p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
                  >
                    {IconComponent && (
                      <IconComponent className="w-8 h-8 text-blue-600 mb-2" />
                    )}
                    <span className="text-sm font-medium text-gray-700 text-center">
                      {area.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl shadow-xl overflow-hidden bg-gradient-to-br from-blue-200 to-indigo-200">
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

export default ProgramsCurriculumOverview;
