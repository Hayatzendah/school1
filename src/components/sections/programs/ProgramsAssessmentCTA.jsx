import React from 'react';
import { ArrowRight, Users } from 'lucide-react';

const ProgramsAssessmentCTA = ({ content }) => {
  return (
    <section
      id={content.id}
      className="py-16 md:py-24 bg-white"
      aria-labelledby="cta-heading"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <h2
                id="cta-heading"
                className="text-3xl md:text-4xl font-bold text-gray-900 mb-6"
              >
                {content.title}
              </h2>
              <p className="text-lg text-gray-700 mb-10 leading-relaxed">
                {content.body}
              </p>

              {/* CTA Cards */}
              <div className="space-y-4">
                {content.cards.map((card, index) => (
                  <div
                    key={index}
                    className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl hover:shadow-lg transition-shadow"
                  >
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {card.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {card.description}
                    </p>
                    <button
                      onClick={() => alert(`${card.buttonText} page coming soon!`)}
                      className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
                    >
                      {card.buttonText}
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Image */}
            <div>
              <div className="aspect-square rounded-2xl shadow-xl overflow-hidden bg-gradient-to-br from-blue-100 to-indigo-100">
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

export default ProgramsAssessmentCTA;
