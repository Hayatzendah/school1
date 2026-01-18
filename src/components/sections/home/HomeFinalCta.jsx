import React from 'react';

const HomeFinalCta = ({ content, onPrimaryCtaClick, onSecondaryCtaClick }) => {
  return (
    <section 
      id="cta" 
      className="py-16 md:py-24 bg-white"
      aria-labelledby="cta-heading"
    >
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h2 
              id="cta-heading" 
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-6"
            >
              {content.title}
            </h2>
            
            <p className="text-lg text-gray-700 mb-8">
              {content.body}
            </p>
            
            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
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
          </div>
          
          {/* Image */}
          <div>
            <img 
              src={content.image.src}
              alt={content.image.alt}
              className="w-full h-80 md:h-96 object-cover rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeFinalCta;
