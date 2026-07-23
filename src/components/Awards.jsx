import React from 'react';

const Awards = () => {
  return (
    <section id="awards" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Awards & Certifications</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Award Name</h3>
            <p className="text-gray-600 mb-2">Organization</p>
            <p className="text-sm text-gray-500">Year</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Certification Name</h3>
            <p className="text-gray-600 mb-2">Organization</p>
            <p className="text-sm text-gray-500">Year</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Awards;