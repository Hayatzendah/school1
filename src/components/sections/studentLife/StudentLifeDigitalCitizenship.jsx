// src/components/sections/studentLife/StudentLifeDigitalCitizenship.jsx
import React from 'react';
import { Monitor, Shield, AlertCircle, Lock } from 'lucide-react';

const StudentLifeDigitalCitizenship = ({ content }) => {
  return (
    <section
      id={content.id}
      className="py-14 md:py-20 bg-white"
      aria-labelledby="digital-heading"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h2
            id="digital-heading"
            className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-6"
          >
            {content.title}
          </h2>
          <p className="text-lg text-gray-700 text-center mb-10">
            {content.body}
          </p>

          <div className="grid md:grid-cols-2 gap-x-8 gap-y-3 mb-8">
            {content.rules.map((rule, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg"
              >
                <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 text-sm">{rule}</span>
              </div>
            ))}
          </div>

          <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-red-800 text-sm font-medium">{content.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentLifeDigitalCitizenship;
