import React from 'react';
import { Clock } from 'lucide-react';

const ProgramsDailySchedule = ({ content }) => {
  return (
    <section
      id={content.id}
      className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-blue-50"
      aria-labelledby="schedule-heading"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2
            id="schedule-heading"
            className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4"
          >
            {content.title}
          </h2>
          <p className="text-lg text-gray-700 text-center mb-12">
            {content.body}
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Grades Schedule */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-blue-600 text-white px-6 py-4 flex items-center gap-3">
                <Clock className="w-6 h-6" />
                <h3 className="text-xl font-semibold">Grades</h3>
              </div>
              <div className="p-6">
                <div className="space-y-2">
                  {content.grades.map((slot, index) => (
                    <div
                      key={index}
                      className={`flex justify-between items-center py-3 px-4 rounded-lg ${
                        slot.activity === 'Break'
                          ? 'bg-blue-100 text-blue-700 font-medium'
                          : 'bg-gray-50'
                      }`}
                    >
                      <span className="font-medium">{slot.time}</span>
                      <span>{slot.activity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Kindergarten Schedule */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-indigo-600 text-white px-6 py-4 flex items-center gap-3">
                <Clock className="w-6 h-6" />
                <h3 className="text-xl font-semibold">Kindergarten</h3>
              </div>
              <div className="p-6">
                <div className="space-y-2">
                  {content.kindergarten.map((slot, index) => (
                    <div
                      key={index}
                      className={`flex justify-between items-center py-3 px-4 rounded-lg ${
                        slot.activity === 'Break'
                          ? 'bg-indigo-100 text-indigo-700 font-medium'
                          : 'bg-gray-50'
                      }`}
                    >
                      <span className="font-medium">{slot.time}</span>
                      <span>{slot.activity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsDailySchedule;
