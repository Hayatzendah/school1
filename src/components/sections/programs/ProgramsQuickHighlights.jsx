import React from 'react';
import {
  BookOpen,
  Globe,
  PenTool,
  FlaskConical,
  Users,
  HeartHandshake,
} from 'lucide-react';

const iconMap = {
  BookOpen,
  Globe,
  PenTool,
  FlaskConical,
  Users,
  HeartHandshake,
};

const ProgramsQuickHighlights = ({ content }) => {
  return (
    <section
      id={content.id}
      className="py-16 md:py-24 bg-white"
      aria-labelledby="highlights-heading"
    >
      <div className="container mx-auto px-4">
        <h2
          id="highlights-heading"
          className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12"
        >
          {content.title}
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {content.cards.map((card, index) => {
            const IconComponent = iconMap[card.icon];
            return (
              <div
                key={index}
                className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex justify-start mb-4">
                  <div className="p-3 bg-blue-600 rounded-lg group-hover:bg-blue-700 transition-colors">
                    {IconComponent && (
                      <IconComponent className="w-6 h-6 text-white" />
                    )}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {card.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProgramsQuickHighlights;
