import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const ProgramsKindergartenEnglish = ({ content }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section
      id={content.id}
      className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-indigo-50"
      aria-labelledby="kg-english-heading"
    >
      <div className="container mx-auto px-4">
        <h2
          id="kg-english-heading"
          className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12"
        >
          {content.title}
        </h2>

        {/* Tabs */}
        <div className="max-w-4xl mx-auto mb-8">
          {/* Desktop Tabs */}
          <div className="hidden sm:flex flex-wrap gap-2 justify-center mb-8">
            {content.tabs.map((tab, index) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(index)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === index
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-blue-100'
                }`}
              >
                {tab.title}
              </button>
            ))}
          </div>

          {/* Mobile Accordion */}
          <div className="sm:hidden space-y-2 mb-8">
            {content.tabs.map((tab, index) => (
              <div key={tab.id} className="bg-white rounded-lg overflow-hidden">
                <button
                  onClick={() => setActiveTab(activeTab === index ? -1 : index)}
                  className="w-full px-4 py-3 flex items-center justify-between text-left font-medium"
                >
                  {tab.title}
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                      activeTab === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {activeTab === index && (
                  <div className="px-4 pb-4 pt-2 text-gray-700">
                    {tab.content}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Tab Content (Desktop) */}
          {activeTab >= 0 && (
            <div className="hidden sm:block bg-white rounded-xl p-6 md:p-8 shadow-lg mb-8">
              <h3 className="text-xl font-semibold text-blue-600 mb-3">
                {content.tabs[activeTab].title}
              </h3>
              <p className="text-lg text-gray-700">
                {content.tabs[activeTab].content}
              </p>
            </div>
          )}
        </div>

        {/* Nursery Rhymes Callout */}
        <div className="max-w-4xl mx-auto bg-white rounded-xl p-6 md:p-8 shadow-lg mb-10">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">
            {content.nurseryRhymesCallout.title}
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {content.nurseryRhymesCallout.points.map((point, index) => (
              <div key={index} className="text-center p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-700 mb-1">
                  {point.label}
                </h4>
                <p className="text-sm text-gray-600">{point.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Images */}
        <div className="grid sm:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {content.images.map((image, index) => (
            <div
              key={index}
              className="aspect-[4/3] rounded-xl shadow-md overflow-hidden bg-gradient-to-br from-blue-200 to-indigo-200"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsKindergartenEnglish;
