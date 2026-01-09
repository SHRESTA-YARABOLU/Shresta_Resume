import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-50 rounded-lg p-8 shadow-lg">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              I'm a passionate Software Engineer currently pursuing my Master's degree at California State University 
              of Northridge with a stellar GPA of 9.9. My expertise lies in developing innovative AI/ML solutions, 
              building scalable web applications, and creating immersive AR/VR experiences.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              With a strong foundation in programming languages like Python, Java, and JavaScript, I've successfully 
              delivered projects ranging from fake news detection using BERT and BiLSTM to plant disease detection 
              systems using CNNs. I'm particularly interested in leveraging cutting-edge technologies to solve 
              real-world problems.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Currently working as an IT Student Assistant at CSUN, I provide technical support and troubleshoot 
              complex systems while continuously learning and adapting to new technologies. I'm always excited to 
              collaborate on innovative projects that push the boundaries of what's possible with AI and software 
              engineering.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
