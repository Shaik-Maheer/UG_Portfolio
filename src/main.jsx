// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import DarkModeContext from './DarkModeContext';

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//      <DarkModeContext>

//     <App />

//      </DarkModeContext>
//   </StrictMode>,
// )



// import { StrictMode } from 'react';
// import { createRoot } from 'react-dom/client';
// import './index.css';
// import App from './App.jsx';
// import DarkModeProvider from './DarkModeContext.jsx'; // Correct import

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <DarkModeProvider>
//       <App />
//     </DarkModeProvider>
//   </StrictMode>
// );


import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import DarkModeProvider from "./DarkModeContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <DarkModeProvider>
      <App />
    </DarkModeProvider>
  </React.StrictMode>
);
