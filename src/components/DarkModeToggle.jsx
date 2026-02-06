// src/components/DarkModeToggle.jsx
import React, { useContext } from "react";
import { DarkModeContext } from "../DarkModeContext";
import { FiSun, FiMoon } from "react-icons/fi";

const DarkModeToggle = () => {
  const { isDarkMode, setIsDarkMode } = useContext(DarkModeContext);

  return (
    <button
      onClick={() => setIsDarkMode(!isDarkMode)}
      aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
      title={isDarkMode ? "Light mode" : "Dark mode"}
      className="
        fixed top-4 right-4 z-[60]
        p-3 rounded-full border shadow-md
        bg-white text-gray-800 border-cyan-500
        hover:scale-105 active:scale-95 transition
        focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2
        dark:bg-gray-900 dark:text-white dark:border-pink-500 dark:focus-visible:ring-pink-500
      "
    >
      {isDarkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
    </button>
  );
};

export default DarkModeToggle;
