// src/components/sections/admissions/AdmissionsDocuments.jsx
import React from 'react';
import { FileDown, FileText, Circle } from 'lucide-react';

const AdmissionsDocuments = ({ content }) => {
  return (
    <section
      id={content.id}
      className="py-14 md:py-20 bg-white"
      aria-labelledby="documents-heading"
    >
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2
              id="documents-heading"
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            >
              {content.title}
            </h2>
            <p className="text-lg text-gray-700 mb-8">{content.body}</p>

            <h3 className="font-semibold text-gray-900 mb-4">Document Checklist</h3>
            <ul className="space-y-3 mb-10">
              {content.checklist.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-700">
                  <Circle className="w-5 h-5 text-gray-400 flex-shrink-0 fill-none" />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>

            <h3 className="font-semibold text-gray-900 mb-4">Download Forms</h3>
            <div className="space-y-3">
              {content.downloads.map((download, index) => (
                <a
                  key={index}
                  href={download.href}
                  className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors group"
                  download
                >
                  <FileDown className="w-5 h-5 text-blue-600" />
                  <span className="flex-1 font-medium text-gray-800">
                    {download.title}
                  </span>
                  <span className="text-xs font-medium text-gray-500 group-hover:text-blue-600">
                    {download.format}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl shadow-xl overflow-hidden bg-gradient-to-br from-blue-100 to-indigo-100">
              <img
                src={content.image}
                alt={content.imageAlt}
                className="w-full h-full object-cover"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdmissionsDocuments;
