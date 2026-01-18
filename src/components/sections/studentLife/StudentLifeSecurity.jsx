// src/components/sections/studentLife/StudentLifeSecurity.jsx
import React from 'react';
import { UserCircle, Shield, Lock, FileCheck } from 'lucide-react';

const iconMap = { UserCircle, Shield, Lock, FileCheck };

const StudentLifeSecurity = ({ content }) => {
  return (
    <section
      id={content.id}
      className="py-14 md:py-20 bg-white"
      aria-labelledby="security-heading"
    >
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2
              id="security-heading"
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

            <div className="grid sm:grid-cols-2 gap-4">
              {content.practices.map((practice, index) => {
                const IconComponent = iconMap[practice.icon];
                return (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl"
                  >
                    {IconComponent && (
                      <IconComponent className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    )}
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1 text-sm">
                        {practice.title}
                      </h3>
                      <p className="text-sm text-gray-600">{practice.description}</p>
                    </div>
                  </div>
                );
              })}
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

export default StudentLifeSecurity;
