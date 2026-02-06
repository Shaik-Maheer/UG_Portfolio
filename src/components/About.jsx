


import React, { useContext } from 'react';
import { FaDownload, FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { DarkModeContext } from '@/DarkModeContext'; // Your context

const About = () => {
  const { isDarkMode } = useContext(DarkModeContext);

  const bgClass = isDarkMode ? 'bg-darkBg text-white' : 'bg-white text-gray-900';
  const accentClass = isDarkMode ? 'border-pink-500 text-pink-400' : 'border-cyan-500 text-cyan-600';
  const bgRightClass = isDarkMode ? 'bg-pink-600' : 'bg-cyan-500';

  return (
    <section className={`relative min-h-screen flex flex-col md:flex-row items-center px-6 md:px-20 py-12 transition-colors duration-500 ${bgClass}`}>
      
      {/* Right Half Background */}
      <div className={`absolute top-0 right-0 w-1/2 h-full ${bgRightClass} transition-colors duration-500`}></div>

      {/* Left side text */}
      <motion.div
        className="md:w-1/2 text-left space-y-6 relative z-10"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.h2
          className={`text-4xl font-bold mb-2 ${accentClass}`}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          👋 Hi, I'm
        </motion.h2>

        <motion.h1
          className="text-5xl font-extrabold mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Shaik Maheer
        </motion.h1>

        <motion.h3
          className="text-2xl font-semibold mb-4 h-10 text-gray-700 dark:text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <Typewriter
            words={[
              'Frontend Developer 💻',
              'Python Developer 🐍',
              'Prompt Engineer 🤖',
              'Aspiring Full Stack Developer 🌐',
            ]}
            loop={true}
            cursor
            cursorStyle="_"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1500}
          />
        </motion.h3>

        <motion.p
          className="text-lg max-w-xl mb-6 leading-relaxed text-gray-700 dark:text-gray-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
I’m an aspiring software developer with a strong passion for technology, 
specializing in <b>Frontend Development</b> and <b>Data Structures & Algorithms</b>.  
I love building interactive projects using <b>Python, SQL, React.js, and Tailwind CSS</b>.  
<br /><br />
Currently exploring <b>AI & Machine Learning</b> to design smart, user-friendly applications.  
Always curious to learn, innovate, and collaborate with like-minded professionals.
        </motion.p>

        <motion.div
          className="flex items-center gap-4 flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          {/* Resume Button */}
          <a
            href="/resume.pdf"
            download
            className={`inline-flex items-center gap-2 text-white text-lg px-6 py-3 rounded-full shadow-lg transition-all duration-300 bg-cyan-500 hover:bg-cyan-600 dark:bg-pink-600 dark:hover:bg-pink-700`}
          >
            <FaDownload /> Download Resume
          </a>

          {/* Social Links */}
          <div className="flex gap-4 text-2xl">
   <a
    href="https://www.linkedin.com/in/shaik-maheer-66b8a5275/"
    target="_blank"
    rel="noopener noreferrer"
    className={`${accentClass} hover:opacity-80 transition-all duration-300`}
  > 
    <FaLinkedin />
  </a>
  <a
    href="https://github.com/Shaik-Maheer"
    target="_blank"
    rel="noopener noreferrer"
    className={`${accentClass} hover:opacity-80 transition-all duration-300`}
  >
    <FaGithub />
  </a>
  <a
    href="mailto:shaikmaheer@gmail.com"
    className={`${accentClass} hover:opacity-80 transition-all duration-300`}
  >
    <FaEnvelope />
  </a>
</div>

        </motion.div>
      </motion.div>

      {/* Right side image with 3D effect */}
      <motion.div
        className="md:w-1/2 flex justify-center relative z-10 mt-12 md:mt-0"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Profile Image with animated rings */}
        <div className="relative w-64 h-64">
          {/* Glow */}
          <div className="absolute inset-0 rounded-full bg-cyan-500/20 dark:bg-pink-500/20 blur-xl scale-110 animate-pulse"></div>

          {/* Image */}
          <div className={`relative w-full h-full rounded-full border-8 overflow-hidden shadow-2xl ${accentClass}`}>
            <img
              src="/images/pic.jpeg"
              alt="Shaik Maheer"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
            />
          </div>




          {/* Rotating Rings */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-cyan-500/30 dark:border-pink-500/30"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
          ></motion.div>

          <motion.div
            className="absolute -inset-4 rounded-full border border-cyan-500/20 dark:border-pink-500/20"
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
          ></motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
