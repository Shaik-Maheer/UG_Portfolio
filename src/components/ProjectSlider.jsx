


import React, { useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DarkModeContext } from '../DarkModeContext';

const projects = [
  {
    title: "Recipe Finder",
    image: "/images/receipefinder.png",
    description:
      "A modern Recipe Finder app built with React.js and Tailwind CSS, allowing users to search recipes with clean UI and responsive design.",
    liveLink: "https://maheer-heerlicious.netlify.app/",
  },
  {
    title: "Movie Search App",
    image: "/images/movie.png",
    description:
      "Built a Movie and TV Series Search App using ReactJS, Vite, and Tailwind CSS, leveraging the OMDb API for real-time search, pagination, and dark/light mode toggle.",
    liveLink: "https://movista.netlify.app/",
  },

  {
    title: "Memory Game",
    image: "/images/memory.png",
    description:
      "Memory Card Game with card-flipping animations, multiple difficulty levels, and timer. Saves results using localStorage and includes sound effects.",
    liveLink: "https://shaik-maheer.github.io/Memory-games/",
  },
   {
    title: "Expense Splitter ",
    image: "/images/es.png",
    description:"Built with React and styled using Tailwind CSS, this app allows groups to easily track and split shared expenses. It features a clean, responsive interface with real-time calculations to simplify expense management.",
    liveLink: "  https://maheer-expense-splitter.netlify.app/",
  },
  {
    title: "Wikipedia Searcher ",
    image: "/images/wiki2.png",
    description:
      "An intuitive search interface built with React.js and Tailwind CSS that queries the Wikipedia API. Features real-time search, pagination, and more.",
    liveLink: "https://maheer-wikipedia-searcher.netlify.app/",
  },
  {
    title: "2048 Game",
    image: "/images/2048.png",
    description:
    "Classic 2048 game developed with HTML, CSS, and JavaScript. Includes tile merging, scoring, and responsive design optimized for desktop devices.",
    liveLink: "https://shaik-maheer.github.io/2048-game/",
  },
  {
    title: "Blissful Calendar",
    image: "/images/calender.png",
    description:
      "Responsive, beautifully designed calendar app built with Vanilla JS. Users can view any month/year with intuitive UI and smooth navigation.",
    liveLink: "https://lnkd.in/gEtqjzhG",
  },
  {
    title: "Finance Tracker",
    image: "/images/ft.png",
    description:"A sleek and user-friendly finance tracking application built with React and styled using Tailwind CSS. It helps users monitor their income, expenses, and overall budget with an intuitive interface and real-time updates, making personal finance management simple and efficient.",
    liveLink: "https://maheer-finance-tracker.netlify.app/",
  },
  //  {
  //   title: "FindIt-MITS",
  //   image: "/images/findit.png", // Update with a proper image or placeholder if needed
  //   description: "🚧 Currently building a smart campus navigation app for MITS. Built with React.js and Tailwind CSS to help users easily locate classrooms and departments. UI Preview – More Coming Soon!",
  //   liveLink: "#", // No live link yet
  // },
  {
    title: "E-Commerce Website",
    image: "/images/ecom.png", // Add your image in public/images/ecom.png
    description: "🚧 Building a modern E-Commerce platform using the MERN stack (MongoDB, Express.js, React.js, Node.js). The app will feature authentication, product browsing, cart, and payment integration. Full Launch Coming Soon!",
    liveLink: "#", // No live link yet
  }

];

const ProjectsSlider = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const { isDarkMode } = useContext(DarkModeContext);

  const borderColor = isDarkMode
    ? 'border-pink-600 hover:border-pink-700 hover:shadow-[0_0_15px_rgb(219,39,119)]'
    : 'border-cyan-500 hover:border-cyan-600 hover:shadow-[0_0_15px_rgb(6,182,212)]';

  const titleStyle = isDarkMode ? 'text-pink-500 border-pink-500' : 'text-cyan-500 border-cyan-500';
  const modalBg = isDarkMode ? 'bg-darkBg border-pink-600' : 'bg-lightBg border-cyan-500';
  const modalTitle = isDarkMode ? 'text-pink-600' : 'text-cyan-500';
  const liveBtn = isDarkMode ? 'bg-pink-600 hover:bg-pink-700' : 'bg-cyan-500 hover:bg-cyan-600';
  const closeColor = isDarkMode ? '#db2777' : '#06b6d4';
  const closeHover = isDarkMode ? '#be185d' : '#0891b2';
  const textColor = isDarkMode ? 'text-white' : 'text-black';

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-6 transition-colors duration-300">
        {projects.map((proj, i) => (
          <motion.div
            key={i}
            onClick={() => setSelectedProject(proj)}
            className={`rounded-lg overflow-hidden cursor-pointer shadow-lg border-2 transition-all duration-300 hover:scale-105 ${borderColor}`}
          >
            <img src={proj.image} alt={proj.title} className="w-full h-48 object-cover" />
            <div className="p-3 text-center bg-lightBg dark:bg-darkBg transition-colors duration-300">
              <h3 className={`text-lg font-bold inline-block px-4 py-1 border-2 rounded-md ${titleStyle}`}>
                {proj.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center p-6 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className={`rounded-xl p-8 max-w-lg w-full relative shadow-lg border-2 transition-colors duration-300 ${modalBg}`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className={`text-3xl font-extrabold mb-4 ${modalTitle}`}>
                {selectedProject.title}
              </h2>
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="rounded-lg mb-6 w-full h-64 object-cover"
              />
              <p className={`mb-6 ${textColor}`}>{selectedProject.description}</p>
             {selectedProject.liveLink !== "#" ? (
  <a
    href={selectedProject.liveLink}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-block px-6 py-3 rounded font-semibold text-white transition ${liveBtn}`}
  >
    Live Demo
  </a>
) : (
  <span className="inline-block px-6 py-3 rounded font-semibold bg-gray-400 text-white cursor-not-allowed">
    Coming Soon
  </span>
)}

              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-3xl font-bold"
                style={{ color: closeColor }}
                onMouseEnter={(e) => (e.currentTarget.style.color = closeHover)}
                onMouseLeave={(e) => (e.currentTarget.style.color = closeColor)}
              >
                &times;
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ProjectsSlider;
