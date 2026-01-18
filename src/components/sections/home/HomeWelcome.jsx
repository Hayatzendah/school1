import React from 'react';

const HomeWelcome = ({ content }) => {
  return (
    <section 
      id="welcome" 
      className="py-16 md:py-24 bg-gray-50"
      aria-labelledby="welcome-heading"
    >
      <div className="container mx-auto px-4">
        <h2 
          id="welcome-heading" 
          className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12"
        >
          {content.title}
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Images */}
          <div className="space-y-6">
            <img 
              src={content.images[0].src}
              alt={content.images[0].alt}
              className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg"
            />
            <img 
              src={content.images[1].src}
              alt={content.images[1].alt}
              className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg"
            />
          </div>
          
          {/* Content */}
          <div>
            <p className="text-lg text-gray-700 leading-relaxed">
              {content.body}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeWelcome;
