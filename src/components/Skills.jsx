import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      category: 'Programming Languages',
      skills: ['Python', 'Java', 'R', 'C++', 'JavaScript', 'C'],
      color: 'blue',
    },
    {
      category: 'Web Technologies',
      skills: ['HTML', 'CSS', 'Angular'],
      color: 'green',
    },
    {
      category: 'Databases',
      skills: ['SQL', 'NoSQL'],
      color: 'purple',
    },
    {
      category: 'Tools and Platforms',
      skills: ['Git', 'Android Studio', 'AWS', 'Azure', 'Scikit', 'Unity3D', 'Figma', 'Matlab'],
      color: 'orange',
    },
    {
      category: 'Operating Systems',
      skills: ['Linux', 'Windows'],
      color: 'red',
    },
    {
      category: 'Data Analysis',
      skills: ['Data Visualization', 'Big Data Technologies', 'Machine Learning'],
      color: 'indigo',
    },
    {
      category: 'Artificial Intelligence',
      skills: ['Neural Networks', 'Natural Language Processing (NLP)', 'Computer Vision'],
      color: 'pink',
    },
  ];

  const colorClasses = {
    blue: 'bg-blue-100 text-blue-800 border-blue-300',
    green: 'bg-green-100 text-green-800 border-green-300',
    purple: 'bg-purple-100 text-purple-800 border-purple-300',
    orange: 'bg-orange-100 text-orange-800 border-orange-300',
    red: 'bg-red-100 text-red-800 border-red-300',
    indigo: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    pink: 'bg-pink-100 text-pink-800 border-pink-300',
  };

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-4">{category.category}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className={`px-4 py-2 rounded-full text-sm font-medium border ${colorClasses[category.color]} transition-transform hover:scale-105`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
