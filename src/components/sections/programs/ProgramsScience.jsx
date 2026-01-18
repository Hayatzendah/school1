import React from 'react';
import {
  HelpCircle,
  Box,
  Search,
  BarChart3,
  Cpu,
  Lightbulb,
  Scale,
  MessageSquare,
} from 'lucide-react';

const iconMap = {
  HelpCircle,
  Box,
  Search,
  BarChart3,
  Cpu,
  Lightbulb,
  Scale,
  MessageSquare,
};

const ProgramsScience = ({ content }) => {
  return (
    <section
      id={content.id}
      className="py-16 md:py-24 bg-white"
      aria-labelledby="science-heading"
    >
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Content */}
          <div>
            <h2
              id="science-heading"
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

            {/* Science & Engineering Practices */}
            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              Science & Engineering Practices
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {content.practices.map((practice, index) => {
                const IconComponent = iconMap[practice.icon];
                return (
                  <div
                    key={index}
                    className="flex flex-col items-center p-3 bg-blue-50 rounded-lg text-center"
                  >
                    {IconComponent && (
                      <IconComponent className="w-6 h-6 text-blue-600 mb-2" />
                    )}
                    <span className="text-xs font-medium text-gray-700">
                      {practice.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-[4/3] rounded-2xl shadow-xl overflow-hidden bg-gradient-to-br from-blue-100 to-indigo-100">
              <img
                src={content.images[0].src}
                alt={content.images[0].alt}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
            <div className="aspect-[4/3] rounded-2xl shadow-xl overflow-hidden bg-gradient-to-br from-indigo-100 to-blue-100">
              <img
                src={content.images[1].src}
                alt={content.images[1].alt}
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

export default ProgramsScience;
