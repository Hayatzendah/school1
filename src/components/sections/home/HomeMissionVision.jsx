import React from 'react';
import { QuoteIcon } from 'lucide-react';

const HomeMissionVision = ({ content }) => {
  const IconComponent = QuoteIcon;

  return (
    <section 
      id="mission" 
      className="py-16 md:py-24 bg-white"
      aria-labelledby="mission-heading"
    >
      <div className="container mx-auto px-4">
        <h2 
          id="mission-heading" 
          className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12"
        >
          {content.title}
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Vision */}
            <div className="relative">
              <blockquote className="relative pl-8 border-l-4 border-blue-600">
                {IconComponent && (
                  <IconComponent className="absolute -left-2 -top-2 w-8 h-8 text-blue-600" />
                )}
                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    Vision
                  </h3>
                  <p className="text-lg text-gray-700 italic">
                    {content.vision}
                  </p>
                </div>
              </blockquote>
            </div>
            
            {/* Mission */}
            <div className="relative">
              <blockquote className="relative pl-8 border-l-4 border-indigo-600">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    Mission
                  </h3>
                  <p className="text-lg text-gray-700 italic">
                    {content.mission}
                  </p>
                </div>
              </blockquote>
            </div>
          </div>
          
          {/* Image */}
          <div>
            <img 
              src={content.image.src}
              alt={content.image.alt}
              className="w-full h-80 md:h-96 object-cover rounded-xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeMissionVision;
