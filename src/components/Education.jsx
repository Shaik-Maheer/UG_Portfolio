

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, School, Laptop2 } from 'lucide-react';

const educationData = [
  // {
  //   title: 'Master of Computer Applications (MCA)',
  //   institute: 'MITS, Madanapalle',
  //   year: '2024 - 2026 (Pursuing)',
  //   icon: <Laptop2 size={24} />,
  // },
  {
    title: 'B.Sc (MECS)',
    institute: 'Govt Degree College for Women, Madanapalle (SVU)',
    year: '2021 - 2024 | CGPA: 9.3',
    icon: <GraduationCap size={24} />,
  },
  {
    title: 'Intermediate (MPC)',
    institute: 'Sri Krishna Reddy Siddartha Junior College',
    year: '2019 - 2021 | Marks: 886',
    icon: <School size={24} />,
  },
  {
    title: 'Secondary School',
    institute: 'Sri Chaitanya Techno School',
    year: '2015 - 2019 | GPA: 9.8',
    icon: <School size={24} />,
  },
];

const Education = () => {
  return (
    <section className="min-h-screen px-6 md:px-20 py-16 bg-lightBg text-gray-900 dark:bg-darkBg dark:text-white transition-colors duration-500">
     
      <h1 className="text-5xl font-bold mb-12 text-center relative inline-block">
        Education
        <span className="block w-20 h-1 bg-cyan-500 dark:bg-pink-500 mx-auto mt-2 rounded-full"></span>
      </h1>
      <div className="relative max-w-4xl mx-auto">
        {/* Vertical timeline line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-cyan-500 dark:bg-pink-500 rounded-full animate-pulse"></div>

        {/* Education Items */}
        <div className="space-y-24">
          {educationData.map((edu, index) => {
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`relative flex flex-col md:flex-row items-center md:items-start ${
                  isLeft ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Dot */}
                <span className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-cyan-500 dark:bg-pink-500 rounded-full border-4 border-white dark:border-darkBg z-10 animate-bounce"></span>

                {/* Card */}
                <div
                  className={`md:w-1/2 bg-white dark:bg-zinc-900/80 backdrop-blur-md border border-gray-200 dark:border-white/20 
                  rounded-xl p-6 shadow-lg group hover:scale-[1.02] transition-transform duration-300 
                  ${isLeft ? 'md:mr-auto' : 'md:ml-auto'}`}
                >
                  <div className="flex items-center gap-3 mb-2 text-cyan-600 dark:text-pink-400">
                    {edu.icon}
                    <h2 className="text-xl font-semibold">{edu.title}</h2>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300">{edu.institute}</p>
                  <p className="text-gray-600 dark:text-gray-400">{edu.year}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;

