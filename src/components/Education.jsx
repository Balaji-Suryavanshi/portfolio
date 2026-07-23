import React from 'react';

const Education = () => {
  return (
    <section id="education" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Education</h2>
        <div className="space-y-8">
          <div className="border-l-4 border-indigo-500 pl-4">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Master of Computer Applications</h3>
            <p className="text-gray-600 mb-2">NCRD's Sterling Institute of Management Studies, Nerul</p>
            <p className="text-sm text-gray-500">2024–2026 | CGPA: 7.62/10</p>
          </div>
          <div className="border-l-4 border-indigo-500 pl-4">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Bachelor of Computer Applications</h3>
            <p className="text-gray-600 mb-2">College of Computer Science and Information Technology, Latur</p>
            <p className="text-sm text-gray-500">2020–2023 | CGPA: 9.17/10</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;