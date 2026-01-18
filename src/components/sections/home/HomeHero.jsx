import React from 'react';
import { Globe, Shield, Heart } from 'lucide-react';

const HomeHero = ({ content, onPrimaryCtaClick, onSecondaryCtaClick }) => {
  const iconMap = { Globe, Shield, Heart };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center bg-gradient-to-br from-blue-50 to-indigo-100"
      aria-labelledby="hero-heading"
    >
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h1 
              id="hero-heading" 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
            >
              {content.title}
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700">
              {content.subtitle}
            </p>
            
            <p className="text-lg text-gray-600">
              {content.body}
            </p>
            
            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onPrimaryCtaClick}
                className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-4 focus:ring-blue-300"
              >
                {content.primaryCta}
              </button>
              <button 
                onClick={onSecondaryCtaClick}
                className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition-colors focus:outline-none focus:ring-4 focus:ring-blue-300"
              >
                {content.secondaryCta}
              </button>
            </div>
            
            {/* Trust Chips */}
            <div className="flex flex-wrap gap-4 pt-8">
              {content.trustChips.map((chip, index) => {
                const IconComponent = iconMap[chip.icon];
                return (
                  <div 
                    key={index}
                    className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm"
                  >
                    {IconComponent && <IconComponent className="w-5 h-5 text-blue-600" />}
                    <span className="text-gray-700 font-medium">{chip.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Right Image */}
          <div className="relative">
            <img 
              src={content.image}
              alt="Students and teachers on campus at Shams Aluloom School"
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
