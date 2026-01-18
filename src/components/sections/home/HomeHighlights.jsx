import React from 'react';
import { Users, Trophy, Home, UsersRound } from 'lucide-react';

const HomeHighlights = ({ content }) => {
  const iconMap = { Users, Trophy, Home, UsersRound };

  return (
    <section 
      id="highlights" 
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
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {content.cards.map((card, index) => {
            const IconComponent = iconMap[card.icon];
            return (
              <div 
                key={index}
                className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl hover:shadow-lg transition-shadow"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-blue-600 rounded-full">
                    {IconComponent && <IconComponent className="w-8 h-8 text-white" />}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">
                  {card.title}
                </h3>
                <p className="text-gray-600 text-center">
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

export default HomeHighlights;
