import React from 'react';
import { FaCertificate, FaAward } from 'react-icons/fa';

const Certifications = () => {
  const certifications = [
    { name: 'Google Cloud Network Skill Badge', issuer: 'Qwiklabs', icon: '☁️' },
    { name: 'AWS Academy Cloud Foundations', issuer: 'AWS Academy', icon: '☁️' },
    { name: 'Python Certification', issuer: 'HackerRank', icon: '🐍' },
    { name: 'Data Science Training', issuer: 'Professional Training', icon: '📊' },
    { name: 'UX Design', issuer: 'Professional Training', icon: '🎨' },
    { name: 'Interaction Design', issuer: 'Professional Training', icon: '💡' },
    { name: 'NPTEL: Enhancing Soft Skills And Personality', issuer: 'NPTEL', icon: '🎓' },
    { name: 'IoT Drone Workshop', issuer: 'Workshop Certification', icon: '🚁' },
  ];

  const volunteering = [
    'Volunteered in an International IEEE event',
    'Project Presentation in an IEEE conference event',
  ];

  return (
    <section id="certifications" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Certifications & Activities</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="max-w-5xl mx-auto mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <FaCertificate className="text-primary" /> Certifications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow border-l-4 border-primary"
              >
                <div className="flex items-start gap-4">
                  <div className="text-3xl">{cert.icon}</div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-1">{cert.name}</h4>
                    <p className="text-sm text-gray-600">{cert.issuer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <FaAward className="text-primary" /> Volunteering & Extra-Curricular
          </h3>
          <div className="bg-white rounded-lg shadow-lg p-8">
            <ul className="space-y-3">
              {volunteering.map((activity, index) => (
                <li key={index} className="text-gray-700 flex items-start">
                  <span className="text-primary mr-2 text-xl">•</span>
                  <span className="text-lg">{activity}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
