import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: 'Portfolio Website',
      description: 'A personal portfolio website built with React, Vite, and Tailwind CSS.',
      technologies: ['React', 'Vite', 'Tailwind CSS'],
      image: 'https://via.placeholder.com/400x300?text=Project+1',
      link: '#'
    },
    {
      title: 'Task Management App',
      description: 'A full-stack task management application with user authentication and real-time updates.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      image: 'https://via.placeholder.com/400x300?text=Project+2',
      link: '#'
    },
    {
      title: 'Weather Dashboard',
      description: 'A weather dashboard that displays real-time weather data for any location.',
      technologies: ['React', 'OpenWeatherMap API', 'Chart.js'],
      image: 'https://via.placeholder.com/400x300?text=Project+3',
      link: '#'
    }
  ];

  return (
    <section id="projects" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Projects</h2>
        <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-2">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
                <a href={project.link} className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded transition-colors duration-200">
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;