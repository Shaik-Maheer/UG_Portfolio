


import React from "react";
import {
  FaUser,
  FaTrophy,
  FaProjectDiagram,
  FaGraduationCap,
  FaLaptopCode,
  FaEnvelope,
} from "react-icons/fa";
import { motion } from "framer-motion";

const Sidebar = ({
  currentSection,
  setCurrentSection,
  isSidebarOpen,
  setIsSidebarOpen,
}) => {
  const sections = [
    { name: "About", icon: <FaUser /> },
    { name: "Achievements & Experience", icon: <FaTrophy /> },
    { name: "Projects", icon: <FaProjectDiagram /> },
    { name: "Education", icon: <FaGraduationCap /> },
    { name: "Skills", icon: <FaLaptopCode /> },
    { name: "Contact", icon: <FaEnvelope /> },
  ];

  const handleGo = (name) => {
    setCurrentSection(name);
    setIsSidebarOpen(false); // close sidebar on mobile
  };

  return (
    <nav
      aria-label="Primary"
      className={`
        fixed top-0 left-0 h-screen w-20
        bg-white text-black border-r-4 border-cyan-600 shadow-md
        dark:bg-black dark:text-neonPink dark:border-neonPink
        flex flex-col items-center py-8 space-y-8 z-50
        transform transition-transform duration-300
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0
      `}
    >
      {sections.map(({ name, icon }) => (
        <motion.button
          key={name}
          onClick={() => handleGo(name)}
          className={`
            relative w-14 h-14 rounded-xl flex items-center justify-center
            transition-all duration-300
            hover:bg-cyan-300 hover:text-black
            dark:hover:bg-neonPink dark:hover:text-black
            ${
              currentSection === name
                ? `bg-cyan-600 text-black shadow-md scale-110
                   dark:bg-neonPink dark:text-black dark:shadow-neonPink/80`
                : "opacity-80"
            }
          `}
          aria-current={currentSection === name ? "page" : undefined}
          aria-label={`Go to ${name}`}
          title={name}
          whileHover={{ scale: 1.15, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
        >
          {icon}

          {/* Tooltip */}
          <span
            className="absolute left-20 px-3 py-1 text-sm rounded-md shadow-md
                       bg-cyan-600 text-white dark:bg-neonPink dark:text-black
                       opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            {name}
          </span>
        </motion.button>
      ))}
    </nav>
  );
};

export default Sidebar;
