import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: 'AI Resume Screener | Python, NLP, Scikit-learn, Flask',
      description:
        'An AI-powered application that evaluates resumes against job requirements and ranks candidates based on skill matching and relevance.',
      tech: ['Python', 'Scikit-learn', 'Pandas', 'Flask', 'HTML', 'CSS', 'Git','GitHub'],
    },
    {
      title: 'PCOS Detection Using Transformer Models',
      description:
        'Built an AI-powered medical image analysis system integrating transformer architectures and biomarkers for improved PCOS detection.',
      tech: ['Python', 'Transformers', 'Computer Vision', 'Healthcare AI'],
    },
    {
      title: 'Data Analytics & Visualization',
      description:
        'Performed exploratory data analysis and built visual dashboards using Python libraries to extract meaningful insights from datasets.',
      tech: ['Pandas', 'NumPy', 'Matplotlib', 'EDA'],
    },
    {
      title: 'Personal Portfolio Website',
      description:
        'Designed and developed a responsive portfolio website showcasing projects, skills, certifications, and career journey.',
      tech: ['React', 'Tailwind CSS', 'JavaScript'],
    },
  ];

  return (
    <section
      id="projects"
      className="bg-[#f8f5ff] py-20 px-6 md:px-12"
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-14">
          <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold">
            My Projects
          </span>

          <h2 className="text-4xl md:text-5xl font-black mt-6 text-gray-900">
            Featured Projects
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            A collection of projects showcasing my interests in Artificial
            Intelligence, Machine Learning, Data Analytics, and Web Development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-purple-200 transition-all duration-300 border border-purple-100"
            >
              <h3 className="text-2xl font-bold text-purple-700 mb-4">
                {project.title}
              </h3>

              <p className="text-gray-600 mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-sm font-medium"
                  >
                    {item}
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

export default Projects;
