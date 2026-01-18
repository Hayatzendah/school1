// src/components/sections/admissions/AdmissionsTuitionAgreements.jsx
import React from 'react';
import { CalendarClock, Receipt, IndianRupee } from 'lucide-react';

const iconMap = { CalendarClock, Receipt, IndianRupee };

const AdmissionsTuitionAgreements = ({ content }) => {
  return (
    <section
      id={content.id}
      className="py-14 md:py-20 bg-gradient-to-br from-gray-50 to-blue-50"
      aria-labelledby="tuition-heading"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2
            id="tuition-heading"
            className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4"
          >
            {content.title}
          </h2>
          <p className="text-lg text-gray-700 text-center mb-8">
            {content.body}
          </p>
          <p className="text-sm text-gray-500 text-center mb-10 italic">
            {content.note}
          </p>

          <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-10">
            <table className="w-full">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">Grade / Item</th>
                  <th className="px-6 py-4 text-right font-semibold">Amount</th>
                </tr>
              </thead>
              <tbody>
                {content.fees.map((fee, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-100 last:border-b-0"
                  >
                    <td className="px-6 py-4 flex items-center gap-3">
                      {fee.confirm && (
                        <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded">
                          Confirm
                        </span>
                      )}
                      <span>{fee.grade}</span>
                    </td>
                    <td className="px-6 py-4 text-right font-semibold text-gray-900">
                      {fee.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">
            Refund & Reservation Policy
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {content.refundNotes.map((note, index) => {
              const IconComponent = iconMap[note.icon];
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-3">
                    {IconComponent && (
                      <IconComponent className="w-6 h-6 text-blue-600" />
                    )}
                    <h4 className="font-semibold text-gray-900">
                      {note.title}
                    </h4>
                  </div>
                  <p className="text-gray-600 text-sm">{note.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdmissionsTuitionAgreements;
