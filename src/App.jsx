




import React from "react";
import { FiMenu, FiX } from "react-icons/fi";
import Sidebar from "./components/Sidebar";
import DarkModeToggle from "./components/DarkModeToggle";
import About from "./components/About";
import ProjectsSlider from "./components/ProjectSlider";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import AchievementsExperience from "./components/AchievementsExperience";
import { DarkModeContext } from "./DarkModeContext";
import ParticleBackground from "./components/ParticleBackground";

function App() {
  const { isDarkMode } = React.useContext(DarkModeContext);
  const [currentSection, setCurrentSection] = React.useState("About");
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  const sections = {
    About: <About />,
    Projects: <ProjectsSlider />,
    Education: <Education />,
    Skills: <Skills />,
    "Achievements & Experience": <AchievementsExperience />,
    Contact: <Contact />,
  };

  return (
    <div className="relative min-h-screen bg-lightBg dark:bg-darkBg text-gray-900 dark:text-white">

  {/* Particle Background */}
  <div className="absolute top-0 left-0 w-full h-full z-0">
    <ParticleBackground />
  </div>
  
    {/* Main content */}
    <div className="relative z-10">
     {/* Mobile hamburger toggle */}
     <button
        className="
          md:hidden fixed top-4 left-4 z-[60]
          p-2 rounded-full border shadow-md
          bg-white text-gray-800 border-cyan-500
          hover:scale-105 active:scale-95 transition
          dark:bg-gray-900 dark:text-white dark:border-pink-500
        "
        aria-label={isSidebarOpen ? "Close menu" : "Open menu"}
        onClick={() => setIsSidebarOpen((v) => !v)}
      >
        {isSidebarOpen ? <FiX size={20} /> : <FiMenu size={20} />}
      </button>

      {/* Dim background overlay on mobile when sidebar is open */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <Sidebar
        currentSection={currentSection}
        setCurrentSection={setCurrentSection}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      <main className="flex-1 md:ml-20 ml-0 p-6 md:p-16 overflow-y-auto max-h-screen">
        {sections[currentSection]}
      </main>

      {/* Top-right dark/light toggle */}
      <DarkModeToggle />

  </div>
     
    </div>
  );
}

export default App;


