


import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { DarkModeContext } from '@/DarkModeContext'; // your dark mode context

// Animation container
const containerVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { staggerChildren: 0.15, when: "beforeChildren" }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

// Reusable gradient card
const GradientCard = ({ title, description, icon, gradient, darkMode }) => (
  <motion.div
    className={`p-6 rounded-2xl shadow-lg cursor-default transform hover:scale-105 transition-transform duration-300 
                ${gradient} ${darkMode ? 'text-white' : 'text-gray-900'}`}
    variants={itemVariants}
  >
    <div className="flex items-center mb-3">
      <span className="text-2xl mr-2">{icon}</span>
      <h3 className="text-lg font-semibold">{title}</h3>
    </div>
    <p className="text-sm">{description}</p>
  </motion.div>
);

// Stats shaking card
const ShakingStat = ({ number, label, icon, darkMode }) => (
  <motion.div
    className={`p-6 rounded-xl shadow-md text-center ${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}
    animate={{ rotate: [0, -3, 3, -3, 0], scale: [1, 1.05, 1, 1.05, 1] }}
    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
  >
    <div className={`text-2xl mb-2 ${darkMode ? 'text-yellow-400' : 'text-yellow-500'}`}>{icon}</div>
    <h3 className="text-2xl font-bold">{number}</h3>
    <p className="text-sm">{label}</p>
  </motion.div>
);

const AchievementsExperience = () => {
  const { isDarkMode } = useContext(DarkModeContext);

  return (
    <section className={`${isDarkMode ? 'bg-darkBg text-white' : 'bg-gray-50 text-gray-900'} transition-colors duration-500 min-h-screen px-6 md:px-20 py-12`}>

      {/* Achievements */}
      <motion.h1
        className="text-3xl font-bold mb-8 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        🎯 Achievements
      </motion.h1>
      <motion.div
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* <GradientCard 
          title="CodeStorm 1.0 Winner"
          description="🥇 Won 1st Prize in CodeStorm 1.0 Hackathon at MITS."
          icon="🏆"
          gradient="bg-gradient-to-r from-yellow-400 to-orange-500 dark:from-yellow-600 dark:to-orange-700"
          darkMode={isDarkMode}
        /> */}
        <GradientCard 
          title="College Topper"
          description="Graduated as topper in B.Sc MECS, awarded Gold Medal and Cash Prize."
          icon="⭐"
          gradient="bg-gradient-to-r from-purple-500 to-blue-500 dark:from-purple-700 dark:to-blue-800"
          darkMode={isDarkMode}
        />
        <GradientCard 
          title="Chief Minister’s Recognition"
          description="Delivered a speech during CM’s visit in 2022 among top students."
          icon="⚡"
          gradient="bg-gradient-to-r from-green-400 to-teal-500 dark:from-green-700 dark:to-teal-800"
          darkMode={isDarkMode}
        />
        <GradientCard 
          title="Competitions"
          description="Won multiple accolades in district-level elocution competitions."
          icon=""
          gradient="bg-gradient-to-r from-pink-500 to-red-500 dark:from-pink-700 dark:to-red-800"
          darkMode={isDarkMode}
        />
      </motion.div>

      {/* Experience */}
      <motion.h1
        className="text-3xl font-bold mt-16 mb-8 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        💼 Experience
      </motion.h1>
      <motion.div
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* <GradientCard 
          title="Current Development"
          description="Building a student app at MITS to improve student services."
          icon="💻"
          gradient="bg-gradient-to-r from-pink-400 to-purple-500 dark:from-pink-600 dark:to-purple-700"
          darkMode={isDarkMode}
        /> */}
        <GradientCard 
          title="Long-term Internship"
          description="Feb 2024 – Dec 2024: Remote bootcamp in Python & Web Dev."
          icon="📚"
          gradient="bg-gradient-to-r from-blue-400 to-indigo-500 dark:from-blue-700 dark:to-indigo-800"
          darkMode={isDarkMode}
        />
        <GradientCard 
          title="Short-term Internship"
          description="Short-term Internship in MS Office and basics of C programming."
          icon="📚"
          gradient="bg-gradient-to-r from-green-400 to-emerald-500 dark:from-green-700 dark:to-emerald-800"
          darkMode={isDarkMode}
        />
        <GradientCard 
          title="Team Leadership"
          description="Served as Team Leader with 7–8 members during multiple internship phases."
          icon="👥"
          gradient="bg-gradient-to-r from-orange-400 to-red-500 dark:from-orange-700 dark:to-red-800"
          darkMode={isDarkMode}
        />
      </motion.div>

      {/* Stats Section */}
      <motion.div
  className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mt-16"
  variants={containerVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.3 }}
>
  {/* <ShakingStat number="1st" label="Hackathon Prize" icon="🏆" darkMode={isDarkMode} /> */}
  <ShakingStat number="15+" label="Mini Projects" icon="🛠️" darkMode={isDarkMode} />
  <ShakingStat number="8+" label="Major Projects" icon="📂" darkMode={isDarkMode} />
  <ShakingStat number="100%" label="Dedication" icon="🔥" darkMode={isDarkMode} />
</motion.div>

    </section>
  );
};

export default AchievementsExperience;
