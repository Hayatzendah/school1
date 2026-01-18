import React from 'react';
import { ArrowRight } from 'lucide-react';

const ProgramsHero = ({ content, onScrollToSection }) => {
  return (
    <section
      id={content.id}
      className="relative min-h-[80vh] flex items-center bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-100"
      aria-labelledby="programs-hero-heading"
    >
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h1
              id="programs-hero-heading"
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
            >
              {content.title}
            </h1>

            <p className="text-xl md:text-2xl text-gray-700">
              {content.subtitle}
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onScrollToSection(content.primaryCtaTarget)}
                className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-4 focus:ring-blue-300 inline-flex items-center justify-center gap-2"
              >
                {content.primaryCta}
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => alert('Admissions page coming soon!')}
                className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition-colors focus:outline-none focus:ring-4 focus:ring-blue-300"
              >
                {content.secondaryCta}
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl shadow-2xl overflow-hidden bg-gradient-to-br from-blue-200 to-indigo-200">
              <img
                src={content.image}
                alt={content.imageAlt}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-blue-300 rounded-full opacity-20 blur-xl"></div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-indigo-300 rounded-full opacity-20 blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsHero;
