import React from 'react';
import { Sparkles } from 'lucide-react';

const ProgramsKindergartenScience = ({ content }) => {
  return (
    <section
      id={content.id}
      className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-indigo-50"
      aria-labelledby="kg-science-heading"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <h2
                id="kg-science-heading"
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

              {/* Questions */}
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-600" />
                  Big Questions Students Explore
                </h3>
                <ul className="space-y-2">
                  {content.questions.map((question, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-gray-700"
                    >
                      <span className="text-blue-500 mt-1">•</span>
                      <span>{question}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Image */}
            <div>
              <div className="aspect-square rounded-2xl shadow-xl overflow-hidden bg-gradient-to-br from-blue-200 to-indigo-200">
                <img
                  src={content.image}
                  alt={content.imageAlt}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsKindergartenScience;
