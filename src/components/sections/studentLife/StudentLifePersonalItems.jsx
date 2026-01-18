// src/components/sections/studentLife/StudentLifePersonalItems.jsx
import React from 'react';
import { Ban, Backpack, Hand } from 'lucide-react';

const iconMap = { Ban, Backpack, Hand };

const StudentLifePersonalItems = ({ content }) => {
  return (
    <section
      id={content.id}
      className="py-14 md:py-20 bg-gradient-to-br from-gray-50 to-blue-50"
      aria-labelledby="belongings-heading"
    >
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2
              id="belongings-heading"
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-6"
            >
              {content.title}
            </h2>
            <p className="text-lg text-gray-700 mb-8">{content.body}</p>

            <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
              <h3 className="flex items-center gap-2 font-semibold text-red-600 mb-4">
                <Ban className="w-5 h-5" />
                Common Prohibited Items
              </h3>
              <div className="flex flex-wrap gap-2">
                {content.prohibitedItems.map((item, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {content.policyNotes.map((note, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 bg-amber-50 rounded-lg"
                >
                  <Hand className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-amber-900 text-sm">{note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl shadow-xl overflow-hidden bg-gradient-to-br from-blue-100 to-indigo-100">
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

export default StudentLifePersonalItems;
