import React from 'react';
import { Shield, Lock, UserCheck } from 'lucide-react';

const HomeSafety = ({ content }) => {
  const iconMap = { Shield, Lock, UserCheck };

  return (
    <section 
      id="safety" 
      className="py-16 md:py-24 bg-white"
      aria-labelledby="safety-heading"
    >
      <div className="container mx-auto px-4">
        <h2 
          id="safety-heading" 
          className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12"
        >
          {content.title}
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Key Points with Icons */}
          <div className="space-y-6">
            <p className="text-lg text-gray-700 mb-8">
              {content.body}
            </p>
            
            <div className="space-y-4">
              {content.keyPoints.map((point, index) => {
                const IconComponent = iconMap[content.icons[index]];
                return (
                  <div 
                    key={index}
                    className="flex items-start gap-4 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    <div className="flex-shrink-0">
                      {IconComponent && (
                        <div className="p-2 bg-blue-600 rounded-full">
                          <IconComponent className="w-5 h-5 text-white" />
                        </div>
                      )}
                    </div>
                    <p className="text-gray-700 pt-1">{point}</p>
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Image */}
          <div className="lg:mt-8">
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

export default HomeSafety;
