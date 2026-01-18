// src/components/sections/studentLife/StudentLifeRespectfulCommunity.jsx
import React, { useState } from 'react';
import { ShieldCheck, FileSearch, AlertOctagon, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const iconMap = { ShieldCheck, FileSearch, AlertOctagon };

const StudentLifeRespectfulCommunity = ({ content }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section
      id={content.id}
      className="py-14 md:py-20 bg-gradient-to-br from-indigo-50 to-blue-50"
      aria-labelledby="community-heading"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h2
            id="community-heading"
            className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-6"
          >
            {content.title}
          </h2>
          <p className="text-lg text-gray-700 text-center mb-10 max-w-3xl mx-auto">
            {content.body}
          </p>

          <div className="mb-8">
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {content.tabs.map((tab, index) => {
                const IconComponent = iconMap[tab.icon];
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(index)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                      activeTab === index
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-700 hover:bg-blue-100'
                    }`}
                  >
                    {IconComponent && <IconComponent className="w-4 h-4" />}
                    {tab.title}
                  </button>
                );
              })}
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 min-h-[250px]">
              {React.createElement(iconMap[content.tabs[activeTab].icon], {
                className: 'w-10 h-10 text-blue-600 mb-4',
              })}
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {content.tabs[activeTab].title}
              </h3>
              <ul className="space-y-3">
                {content.tabs[activeTab].content.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-700">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 md:p-8 shadow-lg">
            <div className="grid md:grid-cols-2 gap-6 items-center">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Need Help or Have Questions?
                </h3>
                <p className="text-gray-600">
                  Our school office is here to support you and your child.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate(content.cta.primary.link)}
                  className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center justify-center gap-2"
                >
                  {content.cta.primary.text}
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => navigate(content.cta.secondary.link)}
                  className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition-colors"
                >
                  {content.cta.secondary.text}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentLifeRespectfulCommunity;
