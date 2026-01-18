// src/components/sections/studentLife/StudentLifeHealthMedication.jsx
import React from 'react';
import { Heart, Pill, FileText, BellRing } from 'lucide-react';

const iconMap = { Heart, Pill, FileText, BellRing };

const StudentLifeHealthMedication = ({ content }) => {
  return (
    <section
      id={content.id}
      className="py-14 md:py-20 bg-white"
      aria-labelledby="health-heading"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2
            id="health-heading"
            className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-6"
          >
            {content.title}
          </h2>
          <p className="text-lg text-gray-700 text-center mb-10">
            {content.body}
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
            <h3 className="flex items-center gap-2 font-semibold text-blue-800 mb-4">
              <Heart className="w-6 h-6" />
              Medication Guidelines
            </h3>
            <ul className="space-y-3">
              {content.checklist.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-blue-900">
                  <Pill className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 flex items-start gap-4">
            <BellRing className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-amber-800 mb-2">Practical Reminder</h3>
              <p className="text-amber-900">{content.reminder}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentLifeHealthMedication;
