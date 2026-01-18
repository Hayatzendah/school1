// src/components/sections/admissions/AdmissionsProcess.jsx
import React from 'react';
import {
  FileEdit,
  IdCard,
  FolderOpen,
  ShieldCheck,
  ClipboardCheck,
  PenTool,
  Info,
} from 'lucide-react';

const iconMap = {
  FileEdit,
  IdCard,
  FolderOpen,
  ShieldCheck,
  ClipboardCheck,
  PenTool,
};

const AdmissionsProcess = ({ content }) => {
  return (
    <section
      id={content.id}
      className="py-14 md:py-20 bg-gradient-to-br from-gray-50 to-blue-50"
      aria-labelledby="process-heading"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2
            id="process-heading"
            className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12"
          >
            {content.title}
          </h2>

          <div className="space-y-4 mb-10">
            {content.steps.map((step, index) => {
              const IconComponent = iconMap[step.icon];
              return (
                <div
                  key={index}
                  className="flex items-start gap-4 p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    {step.number}
                  </div>
                  <div className="flex items-start gap-4 flex-1">
                    {IconComponent && (
                      <IconComponent className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    )}
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {step.title}
                      </h3>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-start gap-3 p-4 bg-blue-100 rounded-xl border border-blue-200">
            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-blue-800 font-medium">{content.callout}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdmissionsProcess;
