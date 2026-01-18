import React from 'react';
import { Laptop, TrendingUp, BookOpen, Lightbulb, Sparkles, UsersRound } from 'lucide-react';

const HomeGoals = ({ content }) => {
  const iconMap = { Laptop, TrendingUp, BookOpen, Lightbulb, Sparkles, UsersRound };

  return (
    <section 
      id="goals" 
      className="py-16 md:py-24 bg-gray-50"
      aria-labelledby="goals-heading"
    >
      <div className="container mx-auto px-4">
        <h2 
          id="goals-heading" 
          className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12"
        >
          {content.title}
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Goals Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {content.cards.map((card, index) => {
              const IconComponent = iconMap[card.icon];
              return (
                <div 
                  key={index}
                  className="p-6 bg-white rounded-xl hover:shadow-lg transition-shadow"
                >
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-blue-100 rounded-full">
                      {IconComponent && <IconComponent className="w-6 h-6 text-blue-600" />}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 text-center">
                    {card.title}
                  </h3>
                  <p className="text-gray-600 text-center text-sm">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
          
          {/* Image */}
          <div className="lg:mt-8">
            <img 
              src={content.image.src}
              alt={content.image.alt}
              className="w-full h-96 object-cover rounded-xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeGoals;
