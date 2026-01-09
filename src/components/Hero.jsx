import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 text-white">
      <div className="absolute inset-0 bg-black opacity-10"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-fade-in">
          Shresta Yarabolu
        </h1>
        <p className="text-2xl md:text-3xl mb-6 text-blue-100">
          Software Engineer & AI/ML Enthusiast
        </p>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-blue-50">
          Master's student at California State University of Northridge specializing in Machine Learning, 
          Natural Language Processing, and Computer Vision
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <a href="mailto:shrestayarabolu@gmail.com" className="flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-blue-50 transition-all transform hover:scale-105">
            <FaEnvelope /> Email Me
          </a>
          <a href="#projects" className="flex items-center gap-2 bg-transparent border-2 border-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all transform hover:scale-105">
            View Projects
          </a>
        </div>

        <div className="flex justify-center gap-6 text-2xl">
          <a href="https://github.com/SHRESTA-YARABOLU" target="_blank" rel="noopener noreferrer" className="hover:text-blue-200 transition-colors">
            <FaGithub />
          </a>
          <a href="mailto:shrestayarabolu@gmail.com" className="hover:text-blue-200 transition-colors">
            <FaEnvelope />
          </a>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-blue-100">
          <span className="flex items-center gap-2">
            <FaMapMarkerAlt /> Hyderabad, Telangana
          </span>
          <span className="flex items-center gap-2">
            <FaPhone /> +91 7993947629
          </span>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="#about">
          <svg className="w-6 h-6 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </a>
      </div>
    </section>
  );
};

export default Hero;
