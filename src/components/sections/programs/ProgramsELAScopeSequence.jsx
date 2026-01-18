import React from 'react';

const ProgramsELAScopeSequence = ({ content }) => {
  return (
    <section
      id={content.id}
      className="py-16 md:py-24 bg-gradient-to-br from-indigo-50 to-blue-50"
      aria-labelledby="ela-scope-heading"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h2
            id="ela-scope-heading"
            className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-6"
          >
            {content.title}
          </h2>
          <p className="text-lg text-gray-700 text-center mb-12 max-w-3xl mx-auto">
            {content.body}
          </p>

          {/* Three Column Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {content.columns.map((column, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <h3 className="text-lg font-bold text-blue-700 mb-4 pb-2 border-b-2 border-blue-100">
                  {column.title}
                </h3>
                <ul className="space-y-3">
                  {column.skills.map((skill, skillIndex) => (
                    <li
                      key={skillIndex}
                      className="flex items-start gap-2 text-gray-700"
                    >
                      <span className="text-blue-500 mt-1">•</span>
                      <span className="text-sm">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Image */}
          <div className="max-w-2xl mx-auto">
            <div className="aspect-[16/9] rounded-2xl shadow-xl overflow-hidden bg-gradient-to-br from-blue-200 to-indigo-200">
              <img
                src={content.image}
                alt={content.imageAlt}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsELAScopeSequence;
