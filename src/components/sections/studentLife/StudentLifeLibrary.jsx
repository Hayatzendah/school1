// src/components/sections/studentLife/StudentLifeLibrary.jsx
import React from 'react';
import { Book, Bookmark, Library } from 'lucide-react';

const StudentLifeLibrary = ({ content }) => {
  return (
    <section
      id={content.id}
      className="py-14 md:py-20 bg-gradient-to-br from-indigo-50 to-blue-50"
      aria-labelledby="library-heading"
    >
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2
              id="library-heading"
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-6"
            >
              {content.title}
            </h2>
            <p className="text-lg text-gray-700 mb-8">{content.body}</p>

            <h3 className="font-semibold text-gray-900 mb-4">Library Rules</h3>
            <ul className="space-y-3 mb-8">
              {content.rules.map((rule, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-700">
                  <Book className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-3 gap-4">
              {content.stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white p-4 rounded-xl text-center shadow-sm"
                >
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="font-semibold text-blue-600">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl shadow-xl overflow-hidden bg-gradient-to-br from-blue-200 to-indigo-200">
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

export default StudentLifeLibrary;
