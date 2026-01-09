import React from 'react';
import { FaGraduationCap, FaCalendarAlt } from 'react-icons/fa';

const Education = () => {
  const education = [
    {
      degree: 'Master of Science',
      institution: 'California State University of Northridge',
      gpa: '9.9',
      duration: 'January 2024 - December 2025',
      icon: '🎓',
    },
    {
      degree: 'Bachelor of Computer Science',
      institution: 'Vardhaman College of Engineering',
      gpa: '7.86',
      duration: 'July 2019 - May 2023',
      icon: '🎓',
    },
  ];

  return (
    <section id="education" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Education</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow border-l-4 border-primary"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl">{edu.icon}</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{edu.degree}</h3>
                  <p className="text-xl text-primary font-semibold mb-2">{edu.institution}</p>
                  <div className="flex flex-wrap gap-4 text-gray-600">
                    <span className="flex items-center gap-2">
                      <FaGraduationCap />
                      GPA: {edu.gpa}
                    </span>
                    <span className="flex items-center gap-2">
                      <FaCalendarAlt />
                      {edu.duration}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
