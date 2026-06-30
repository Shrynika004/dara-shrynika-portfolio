import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-[#0f172a] text-white py-24 px-6 md:px-12"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 font-semibold uppercase tracking-widest mb-4">
            Contact Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Let's Connect
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto">
            I'm always open to discussing AI, Machine Learning,
            internships, collaborations, and exciting opportunities.
          </p>
        </motion.div>

        {/* Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="bg-[#1e293b] rounded-3xl p-8 md:p-12 shadow-xl"
        >
          <div className="grid md:grid-cols-2 gap-10">

            {/* Left Side */}
            <div>
              <h3 className="text-2xl font-bold mb-8 text-purple-400">
                Contact Information
              </h3>

              <div className="space-y-6">

                <div>
                  <p className="text-gray-400 text-sm">Email</p>
                  <a
                    href="mailto:darashrynika2004@gmail.com"
                    className="text-lg hover:text-purple-400 transition"
                  >
                    darashrynika2004@gmail.com
                  </a>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Phone</p>
                  <a
                    href="tel:+919550466226"
                    className="text-lg hover:text-purple-400 transition"
                  >
                    +91 9550466226
                  </a>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Location</p>
                  <p className="text-lg">
                    Tirupati, Andhra Pradesh, India
                  </p>
                </div>

              </div>
            </div>

            {/* Right Side */}
            <div>
              <h3 className="text-2xl font-bold mb-8 text-purple-400">
                Professional Profiles
              </h3>

              <div className="space-y-6">

                <a
                  href="https://www.linkedin.com/in/dara-shrynika-a41a11370/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-[#334155] p-5 rounded-xl hover:bg-purple-600 transition duration-300"
                >
                  <h4 className="font-semibold text-lg">
                    LinkedIn
                  </h4>
                  <p className="text-sm text-gray-300 mt-1">
                    Connect with me professionally
                  </p>
                </a>

                <a
                  href="https://github.com/Shrynika004"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-[#334155] p-5 rounded-xl hover:bg-purple-600 transition duration-300"
                >
                  <h4 className="font-semibold text-lg">
                    GitHub
                  </h4>
                  <p className="text-sm text-gray-300 mt-1">
                    Explore my projects and code
                  </p>
                </a>

              </div>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;