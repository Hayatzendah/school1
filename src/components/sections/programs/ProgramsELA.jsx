import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const ProgramsELA = ({ content }) => {
  return (
    <section
      id={content.id}
      className="py-16 md:py-24 bg-white"
      aria-labelledby="ela-heading"
    >
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2
              id="ela-heading"
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-8"
            >
              {content.title}
            </h2>

            <div className="space-y-4 mb-10">
              {content.body.map((paragraph, index) => (
                <p key={index} className="text-lg text-gray-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Skills List */}
            <h3 className="text-xl font-semibold text-gray-900 mb-5">
              What Students Can Do
            </h3>
            <ul className="space-y-3">
              {content.skillsList.map((skill, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-gray-700"
                >
                  <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-[4/3] rounded-2xl shadow-xl overflow-hidden bg-gradient-to-br from-blue-100 to-indigo-100">
              <img
                src={content.images[0].src}
                alt={content.images[0].alt}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
            <div className="aspect-[4/3] rounded-2xl shadow-xl overflow-hidden bg-gradient-to-br from-indigo-100 to-blue-100">
              <img
                src={content.images[1].src}
                alt={content.images[1].alt}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsELA;
