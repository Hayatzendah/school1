import React from 'react';
import { MessageCircle, Puzzle, Smile } from 'lucide-react';

const iconMap = {
  MessageCircle,
  Puzzle,
  Smile,
};

const ProgramsEarlyYears = ({ content }) => {
  return (
    <section
      id={content.id}
      className="py-16 md:py-24 bg-white"
      aria-labelledby="early-years-heading"
    >
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Images */}
          <div className="space-y-4">
            <div className="aspect-[4/3] rounded-2xl shadow-lg overflow-hidden bg-gradient-to-br from-blue-100 to-indigo-100">
              <img
                src={content.images[0].src}
                alt={content.images[0].alt}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
            <div className="aspect-[4/3] rounded-2xl shadow-lg overflow-hidden bg-gradient-to-br from-indigo-100 to-blue-100">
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

          {/* Right: Content */}
          <div>
            <h2
              id="early-years-heading"
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-6"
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

            {/* Development Cards */}
            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              What Children Develop
            </h3>
            <div className="space-y-4">
              {content.developmentCards.map((card, index) => {
                const IconComponent = iconMap[card.icon];
                return (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl"
                  >
                    <div className="p-3 bg-blue-600 rounded-lg flex-shrink-0">
                      {IconComponent && (
                        <IconComponent className="w-6 h-6 text-white" />
                      )}
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-1">
                        {card.title}
                      </h4>
                      <p className="text-gray-600">{card.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsEarlyYears;
