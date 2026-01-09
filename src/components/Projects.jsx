import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'Fake News Detection Using BERT and BiLSTM',
      description: 'Built a deep learning-based fake news classification model using BERT embeddings and BiLSTM for contextual and sequential text analysis.',
      technologies: ['Python', 'BERT', 'BiLSTM', 'NLP'],
      highlights: [
        'Preprocessed and analyzed large news datasets',
        'Optimized model performance through fine-tuning',
        'Demonstrated effectiveness in detecting misinformation',
      ],
      link: null,
    },
    {
      title: 'Plant Disease Detection',
      description: 'Built a deep learning-based image classification model using CNNs and OpenCV to identify plant diseases from leaf images.',
      technologies: ['Python', 'CNN', 'OpenCV', 'TensorFlow', 'HTML', 'CSS'],
      highlights: [
        'Collected and labeled agricultural image data',
        'Improved classification accuracy for early detection',
        'Deployed user-friendly interface for farmers',
      ],
      link: 'https://github.com/SHRESTA-YARABOLU/Plant-Leaf-disease-detection',
    },
    {
      title: 'Smart Augmented-Reality Learning',
      description: 'Designed an Android-based AR application to visualize 3D educational models and deliver voice explanations.',
      technologies: ['Unity', 'Vuforia', 'Android Studio', 'C#'],
      highlights: [
        'Enabled interactive AR content scanning',
        'Enhanced learning efficiency and accessibility',
        'Simplified complex concepts through immersive experiences',
      ],
      link: null,
    },
    {
      title: 'Chatbot Using NLP with PyTorch',
      description: 'Developed a conversational AI chatbot using PyTorch and NLP libraries to understand and respond to user queries in natural language.',
      technologies: ['Python', 'PyTorch', 'NLP', 'Flask'],
      highlights: [
        'Trained on custom datasets',
        'Enhanced performance using tokenization and intent recognition',
        'Integrated with web interface for seamless interaction',
      ],
      link: 'https://github.com/SHRESTA-YARABOLU/chatbot-using-nlp-with-pytorch',
    },
    {
      title: 'Text Summarizer and Analyzer Using NLP',
      description: 'Built a text processing system using NLP techniques to automatically summarize and analyze large documents.',
      technologies: ['Python', 'NLTK', 'OCR', 'Flask'],
      highlights: [
        'Automated text summarization',
        'Extracted key insights from documents',
        'Web-based interface for easy access',
      ],
      link: null,
    },
    {
      title: 'Real Estate House Price Prediction',
      description: 'Developed a machine learning model to predict house prices based on various features and market trends.',
      technologies: ['Python', 'scikit-learn', 'Pandas'],
      highlights: [
        'Feature engineering and data preprocessing',
        'Accurate price predictions using regression models',
        'Data visualization and analysis',
      ],
      link: null,
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-2"
            >
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
                <p className="text-gray-700 mb-4">{project.description}</p>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-primary text-white text-xs rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Key Highlights:</h4>
                  <ul className="space-y-1">
                    {project.highlights.map((highlight, highlightIndex) => (
                      <li key={highlightIndex} className="text-sm text-gray-700 flex items-start">
                        <span className="text-primary mr-2">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary hover:text-secondary font-semibold"
                  >
                    <FaGithub /> View on GitHub
                    <FaExternalLinkAlt size={12} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
