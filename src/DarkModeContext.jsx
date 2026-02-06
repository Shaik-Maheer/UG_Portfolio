// import React, { createContext, useState, useEffect } from 'react';

// export const DarkModeContext = createContext();

// const DarkModeContext = ({ children }) => {
//   const [isDarkMode, setIsDarkMode] = useState(() =>
//     window.matchMedia('(prefers-color-scheme: dark)').matches
//   );

//   useEffect(() => {
//     const root = window.document.documentElement;
//     if (isDarkMode) {
//       root.classList.add('dark');
//     } else {
//       root.classList.remove('dark');
//     }
//   }, [isDarkMode]);

//   return (
//     <DarkModeContext.Provider value={{ isDarkMode, setIsDarkMode }}>
//       {children}
//     </DarkModeContext.Provider>
//   );
// };

// export default DarkModeContext;


import React, { createContext, useState, useEffect } from 'react';

// Named export for the context
export const DarkModeContext = createContext();

// Component/provider name should be different
const DarkModeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <DarkModeContext.Provider value={{ isDarkMode, setIsDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
};

// Default export for the provider
export default DarkModeProvider;
