import React from 'react';
import { HandHeart, CheckCircle, ShieldCheck, Award } from 'lucide-react';

const HomeValues = ({ content }) => {
  const iconMap = { HandHeart, CheckCircle, ShieldCheck, Award };

  return (
    <section 
      id="values" 
      className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-indigo-50"
      aria-labelledby="values-heading"
    >
      <div className="container mx-auto px-4">
        <h2 
          id="values-heading" 
          className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12"
        >
          {content.title}
        </h2>
        
        {/* Values Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12">
          {content.values.map((value, index) => {
            const IconComponent = iconMap[value.icon];
            return (
              <div 
                key={index}
                className="text-center p-6 bg-white rounded-xl hover:shadow-lg transition-shadow"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-blue-100 rounded-full">
                    {IconComponent && <IconComponent className="w-8 h-8 text-blue-600" />}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {value.name}
                </h3>
              </div>
            );
          })}
        </div>
        
        {/* Supporting Line */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg text-gray-700">
            {content.supportingLine}
          </p>
        </div>
      </div>
    </section>
  );
};

export default HomeValues;
