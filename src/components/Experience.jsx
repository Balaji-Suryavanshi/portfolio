import React from 'react';

const Experience = () => {
  const experiences = [
    {
      title: 'Software Developer Intern',
      company: 'XYZ Company',
      period: 'Jun 2023 - Aug 2023',
      description: [
        'Developed web applications using React and Node.js.',
        'Collaborated with a team of 5 developers to deliver features on time.',
        'Participated in code reviews and contributed to improving code quality.'
      ]
    },
    {
      title: 'Freelance Web Developer',
      company: 'Self-employed',
      period: 'Jan 2022 - Present',
      description: [
        'Built and maintained websites for small businesses.',
        'Implemented responsive designs and optimized performance.',
        'Managed client communications and project timelines.'
      ]
    }
  ];

  return (
    <section id="experience" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Experience</h2>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="border-l-4 border-indigo-500 pl-4">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {exp.title} <span className="text-indigo-600">at {exp.company}</span>
              </h3>
              <p className="text-sm text-gray-500 mb-4">{exp.period}</p>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                {exp.description.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;