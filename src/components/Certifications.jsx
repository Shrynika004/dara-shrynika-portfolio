import React from 'react';

const Certifications = () => {
  const certifications = [
    {
      title: 'Generative AI with Large Language Models',
      issuer: 'Coursera',
      link: 'https://www.coursera.org/account/accomplishments/verify/G1NMQUZXB2E3',
    },
    {
      title: 'Machine Learning with Python',
      issuer: 'Coursera',
      link: 'https://www.coursera.org/account/accomplishments/verify/T5D2NUQ8H9UG',
    },
    {
      title: 'Data Structures',
      issuer: 'Coursera',
      link: 'https://www.coursera.org/account/accomplishments/certificate/N7VUP9EU5ED2',
    },
    {
      title: 'Explainable AI',
      issuer: 'Coursera',
      link: 'https://www.coursera.org/account/accomplishments/verify/MUNHYU7HWJ10',
    },
    {
      title: 'CertNexus Certified Artificial Intelligence Practitioner',
      issuer: 'Coursera',
      link: 'https://www.coursera.org/account/accomplishments/specialization/certificate/V2BUJMWFBUY6',
    },
  ];

  return (
    <section
      id="certifications"
      className="bg-white py-24 px-6 md:px-12"
    >
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-5 py-2 rounded-full bg-purple-100 text-purple-700 font-semibold text-sm mb-4">
            Certifications
          </span>

          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Professional Certifications
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            A collection of certifications showcasing my expertise in
            Artificial Intelligence, Machine Learning, Generative AI,
            and Software Development.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-white border border-purple-100 rounded-3xl p-6 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center text-2xl mb-5">
                🏆
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {cert.title}
              </h3>

              <p className="text-purple-600 font-medium mb-5">
                {cert.issuer}
              </p>

              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-5 py-2.5 rounded-full bg-purple-600 text-white font-semibold hover:bg-purple-700 transition-all duration-300"
              >
                View Certificate
              </a>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Certifications;