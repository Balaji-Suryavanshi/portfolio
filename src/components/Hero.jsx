import React from 'react';

const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center space-y-6 max-w-2xl">
        <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl">
          Hi, I'm <span className="text-indigo-600">Your Name</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-xl mx-auto">
          Passionate about building innovative web applications and solving complex problems with clean code.
        </p>
        <a href="#contact" className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-6 rounded-lg transition-shadow duration-300 hover:shadow-lg transform hover:-translate-y-1">
          Get in Touch
        </a>
      </div>
    </section>
  );
};

export default Hero;