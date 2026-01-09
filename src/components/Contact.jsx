import React from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg shadow-xl p-8 text-white">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-4">Let's Connect!</h3>
              <p className="text-blue-100">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <a
                href="mailto:shrestayarabolu@gmail.com"
                className="flex items-center gap-4 bg-white bg-opacity-10 rounded-lg p-4 hover:bg-opacity-20 transition-all"
              >
                <div className="bg-white text-primary p-3 rounded-lg">
                  <FaEnvelope size={24} />
                </div>
                <div>
                  <p className="text-sm text-blue-100">Email</p>
                  <p className="font-semibold">shrestayarabolu@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:+917993947629"
                className="flex items-center gap-4 bg-white bg-opacity-10 rounded-lg p-4 hover:bg-opacity-20 transition-all"
              >
                <div className="bg-white text-primary p-3 rounded-lg">
                  <FaPhone size={24} />
                </div>
                <div>
                  <p className="text-sm text-blue-100">Phone</p>
                  <p className="font-semibold">+91 7993947629</p>
                </div>
              </a>

              <div className="flex items-center gap-4 bg-white bg-opacity-10 rounded-lg p-4">
                <div className="bg-white text-primary p-3 rounded-lg">
                  <FaMapMarkerAlt size={24} />
                </div>
                <div>
                  <p className="text-sm text-blue-100">Location</p>
                  <p className="font-semibold">Hyderabad, Telangana</p>
                </div>
              </div>

              <a
                href="https://github.com/SHRESTA-YARABOLU"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-white bg-opacity-10 rounded-lg p-4 hover:bg-opacity-20 transition-all"
              >
                <div className="bg-white text-primary p-3 rounded-lg">
                  <FaGithub size={24} />
                </div>
                <div>
                  <p className="text-sm text-blue-100">GitHub</p>
                  <p className="font-semibold">SHRESTA-YARABOLU</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
