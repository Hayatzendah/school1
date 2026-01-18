import React from 'react';

const HomeBeliefs = ({ content }) => {
  return (
    <section 
      id="beliefs" 
      className="py-16 md:py-24 bg-white"
      aria-labelledby="beliefs-heading"
    >
      <div className="container mx-auto px-4">
        <h2 
          id="beliefs-heading" 
          className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12"
        >
          {content.title}
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bullet List */}
          <div className="space-y-4">
            <ul className="space-y-4">
              {content.bullets.map((bullet, index) => (
                <li 
                  key={index}
                  className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <span className="flex-shrink-0 w-6 h-6 mt-0.5 bg-blue-600 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-gray-700">{bullet}</span>
                </li>
              ))}
            </ul>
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

export default HomeBeliefs;
