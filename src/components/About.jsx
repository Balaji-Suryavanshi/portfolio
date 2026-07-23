import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">About Me</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <p className="text-gray-600 leading-relaxed mb-6">
              I am a passionate developer with experience in building full-stack applications.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              I enjoy turning complex problems into simple, beautiful, and intuitive interfaces.
            </p>
            <p className="text-gray-600 leading-relaxed">
              My goal is to always learn and grow as a developer, and to create meaningful products that help others.
            </p>
          </div>
          <div className="flex justify-center">
            <div className="h-48 w-48 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
              Me
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;