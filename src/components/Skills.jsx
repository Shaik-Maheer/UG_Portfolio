// import React from 'react';
// import {
//   FaHtml5, FaCss3Alt, FaJs, FaReact, FaPython, FaGitAlt, FaBootstrap,
// } from 'react-icons/fa';
// import {
//   SiTailwindcss, SiVite, SiNetlify, SiGithub,
// } from 'react-icons/si';
// import { BsDatabaseGear } from 'react-icons/bs';
// import { GiBrain, GiTeamIdea, GiArtificialIntelligence } from 'react-icons/gi';
// import { MdOutlineDesignServices, MdGroups, MdDesignServices } from 'react-icons/md';

// const skills = [
//   { name: 'HTML', icon: <FaHtml5 />, color: 'text-orange-500' },
//   { name: 'CSS', icon: <FaCss3Alt />, color: 'text-blue-500' },
//   { name: 'JavaScript', icon: <FaJs />, color: 'text-yellow-400' },
//   { name: 'ReactJS', icon: <FaReact />, color: 'text-cyan-400' },
//   { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: 'text-sky-400' },
//   { name: 'Bootstrap', icon: <FaBootstrap />, color: 'text-purple-600' },
//   { name: 'Vite', icon: <SiVite />, color: 'text-violet-500' },
//   { name: 'Python', icon: <FaPython />, color: 'text-yellow-300' },
//   { name: 'Git', icon: <FaGitAlt />, color: 'text-red-500' },
//   { name: 'GitHub', icon: <SiGithub />, color: 'text-gray-800 dark:text-white' },
//   { name: 'Netlify', icon: <SiNetlify />, color: 'text-teal-400' },
//   { name: 'DBMS', icon: <BsDatabaseGear />, color: 'text-emerald-500' },
//   { name: 'DSA', icon: <GiBrain />, color: 'text-pink-500' },
//   { name: 'Communication', icon: <MdOutlineDesignServices />, color: 'text-fuchsia-500' },
//   { name: 'Teamwork', icon: <GiTeamIdea />, color: 'text-indigo-500' },
//   { name: 'Leadership', icon: <MdGroups />, color: 'text-rose-500' },
//   { name: 'Prompt Engineering', icon: <GiArtificialIntelligence />, color: 'text-yellow-600' },
//   { name: 'UI/UX', icon: <MdDesignServices />, color: 'text-cyan-600' },
// ];

// const Skills = () => {
//   return (
//     <section className="min-h-screen px-6 md:px-20 py-12 bg-white text-gray-900 dark:bg-darkBg dark:text-white transition-colors duration-500">
//       <h1 className="text-5xl font-bold mb-10 text-center">Skills</h1>

//       <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
//         {skills.map((skill, idx) => (
//           <div
//             key={idx}
//             className={`flex flex-col items-center justify-center p-4 bg-gray-100 dark:bg-zinc-900 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 group`}
//           >
//             <div
//               className={`text-4xl mb-2 ${skill.color} transition-transform group-hover:animate-bounce`}
//             >
//               {skill.icon}
//             </div>
//             <p className="text-center font-medium text-gray-700 dark:text-gray-300 transition-colors group-hover:text-cyan-500 dark:group-hover:text-pink-400">
//               {skill.name}
//             </p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Skills;


import React from 'react';
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaPython, FaGitAlt, FaBootstrap,
} from 'react-icons/fa';
import {
  SiTailwindcss, SiVite, SiNetlify, SiGithub,
} from 'react-icons/si';
import { BsDatabaseGear } from 'react-icons/bs';
import { GiBrain, GiTeamIdea, GiArtificialIntelligence } from 'react-icons/gi';
import { MdOutlineDesignServices, MdGroups, MdDesignServices } from 'react-icons/md';

const skills = [
  { name: 'HTML', icon: <FaHtml5 />, color: 'text-orange-500' },
  { name: 'CSS', icon: <FaCss3Alt />, color: 'text-blue-500' },
  { name: 'JavaScript', icon: <FaJs />, color: 'text-yellow-400' },
  { name: 'ReactJS', icon: <FaReact />, color: 'text-cyan-400' },
  { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: 'text-sky-400' },
  { name: 'Bootstrap', icon: <FaBootstrap />, color: 'text-purple-600' },
  { name: 'Vite', icon: <SiVite />, color: 'text-violet-500' },
  { name: 'Python', icon: <FaPython />, color: 'text-yellow-300' },
  { name: 'Git', icon: <FaGitAlt />, color: 'text-red-500' },
  { name: 'GitHub', icon: <SiGithub />, color: 'text-gray-800 dark:text-white' },
  { name: 'Netlify', icon: <SiNetlify />, color: 'text-teal-400' },
  { name: 'DBMS', icon: <BsDatabaseGear />, color: 'text-emerald-500' },
  { name: 'DSA', icon: <GiBrain />, color: 'text-pink-500' },
  { name: 'Communication', icon: <MdOutlineDesignServices />, color: 'text-fuchsia-500' },
  { name: 'Teamwork', icon: <GiTeamIdea />, color: 'text-indigo-500' },
  { name: 'Leadership', icon: <MdGroups />, color: 'text-rose-500' },
  { name: 'Prompt Engineering', icon: <GiArtificialIntelligence />, color: 'text-yellow-600' },
  { name: 'UI/UX', icon: <MdDesignServices />, color: 'text-cyan-600' },
];

const Skills = () => {
  return (
    <section className="min-h-screen px-6 md:px-20 py-12 bg-white text-gray-900 dark:bg-darkBg dark:text-white transition-colors duration-500">
      <h1 className="text-5xl font-bold mb-12 text-center relative inline-block">
        Skills
        <span className="block w-20 h-1 bg-cyan-500 dark:bg-pink-500 mx-auto mt-2 rounded-full"></span>
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10 max-w-6xl mx-auto">
        {skills.map((skill, idx) => (
          <div
            key={idx}
            className={`group relative flex flex-col items-center justify-center p-6 bg-gray-100 dark:bg-zinc-900 rounded-2xl shadow-md 
            transition-all duration-500 hover:scale-110 hover:rotate-2 hover:shadow-xl
            hover:shadow-cyan-400/50 dark:hover:shadow-pink-500/50`}
          >
            {/* Glow border on hover */}
            <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-cyan-400 dark:group-hover:border-pink-400 transition-all duration-500"></div>

            {/* Icon */}
            <div
              className={`text-5xl mb-3 ${skill.color} transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12`}
            >
              {skill.icon}
            </div>

            {/* Text */}
            <p className="text-center font-medium text-gray-700 dark:text-gray-300 transition-colors duration-500 group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-pink-500 group-hover:text-transparent group-hover:bg-clip-text">
              {skill.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
