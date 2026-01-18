import React from 'react';

const HomeCurriculum = ({ content }) => {
  return (
    <section 
      id="curriculum" 
      className="py-16 md:py-24 bg-white"
      aria-labelledby="curriculum-heading"
    >
      <div className="container mx-auto px-4">
        <h2 
          id="curriculum-heading" 
          className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12"
        >
          {content.title}
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Content */}
          <div>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              {content.body}
            </p>
            
            {/* Subject Badges */}
            <div className="flex flex-wrap gap-3">
              {['English', 'Math', 'Science', 'PE', 'Society & Environment', 'ICT', 'Arts', 'French'].map((subject, index) => (
                <span 
                  key={index}
                  className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full font-medium text-sm hover:bg-blue-200 transition-colors"
                >
                  {subject}
                </span>
              ))}
            </div>
          </div>
          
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
        </div>
      </div>
    </section>
  );
};

export default HomeCurriculum;
