import React from 'react';

const HomeSchedule = ({ content }) => {
  const ScheduleTable = ({ title, schedule }) => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <h3 className="bg-blue-600 text-white px-6 py-4 font-semibold text-lg">
        {title}
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <tbody>
            {schedule.map((item, index) => (
              <tr 
                key={index}
                className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}
              >
                <td className="px-6 py-4 font-medium text-gray-900 border-b border-gray-200">
                  {item.time}
                </td>
                <td className="px-6 py-4 text-gray-700 border-b border-gray-200">
                  {item.activity}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <section 
      id="schedule" 
      className="py-16 md:py-24 bg-gray-50"
      aria-labelledby="schedule-heading"
    >
      <div className="container mx-auto px-4">
        <h2 
          id="schedule-heading" 
          className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4"
        >
          {content.title}
        </h2>
        
        <p className="text-lg text-gray-700 text-center mb-12 max-w-2xl mx-auto">
          {content.body}
        </p>
        
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Schedules */}
          <div className="space-y-6">
            <ScheduleTable 
              title="General Schedule" 
              schedule={content.schedules.general} 
            />
            <ScheduleTable 
              title="Kindergarten Schedule" 
              schedule={content.schedules.kindergarten} 
            />
          </div>
          
          {/* Image */}
          <div className="lg:mt-8">
            <img 
              src={content.image.src}
              alt={content.image.alt}
              className="w-full h-full min-h-96 object-cover rounded-xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeSchedule;
