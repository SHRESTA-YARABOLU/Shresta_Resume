import React from 'react';
import { FaBriefcase, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';

const Experience = () => {
  const experiences = [
    {
      title: 'IT Student Assistant',
      company: 'California State University of Northridge',
      location: 'On-Site',
      duration: 'September 2024 - Present',
      description: [
        'Provide front-line technical support to students, faculty, and staff, resolving hardware, software, and account-related issues both in-person and via the IT help desk.',
        'Troubleshoot and escalate technical incidents using tools like TopDesk, Cisco Jabber, BomgarCloud, Duo MFA, and OIM, ensuring secure and efficient service delivery.',
        'Support the configuration, maintenance, and operation of campus systems, including operating systems, user authentication, and remote access platforms.',
        'Collaborate with IT staff on documentation, upgrades, and special projects; recognized for clear communication, reliability, and a proactive approach to problem-solving.',
      ],
    },
    {
      title: 'Intern',
      company: 'Google Cloud Qwiklabs',
      location: 'Remote',
      duration: 'April 2021 - June 2021',
      description: [
        'Completed hands-on cloud computing internship via Qwiklabs, working on real-time labs and scenarios.',
        'Gained experience with Google Cloud services, including virtual machines, storage, and deployment tools.',
        'Built cloud-based projects and improved understanding of cloud infrastructure and operations.',
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Work Experience</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="max-w-5xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow border-l-4 border-primary"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-primary text-white p-3 rounded-lg">
                  <FaBriefcase size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{exp.title}</h3>
                  <p className="text-xl text-primary font-semibold mb-2">{exp.company}</p>
                  <div className="flex flex-wrap gap-4 text-gray-600 text-sm">
                    <span className="flex items-center gap-2">
                      <FaMapMarkerAlt />
                      {exp.location}
                    </span>
                    <span className="flex items-center gap-2">
                      <FaCalendarAlt />
                      {exp.duration}
                    </span>
                  </div>
                </div>
              </div>
              <ul className="space-y-2 ml-16">
                {exp.description.map((item, itemIndex) => (
                  <li key={itemIndex} className="text-gray-700 flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
