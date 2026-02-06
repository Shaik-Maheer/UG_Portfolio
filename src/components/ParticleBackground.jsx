

import React, { useContext } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import { DarkModeContext } from "../DarkModeContext";

const ParticleBackground = () => {
  const { isDarkMode } = useContext(DarkModeContext);

  const particlesInit = async (main) => {
    await loadFull(main);
  };

  const options = {
    fullScreen: { enable: true, zIndex: -1 }, // ⚡ particles will cover screen
    fpsLimit: 60,
    background: { color: "transparent" },
    detectRetina: true,
    particles: {
      number: { value: 50 },
      color: { value: isDarkMode ? "#ffffff" : "#ff6f61" },
      shape: { type: "circle" },
      opacity: { value: 0.9 },
      size: { value: { min: 4, max: 10 } },
      move: { enable: true, speed: 1 },
    },
    interactivity: {
      events: {
        onHover: { enable: true, mode: "repulse" },
        onClick: { enable: true, mode: "push" },
      },
      modes: { repulse: { distance: 120 }, push: { quantity: 4 } },
    },
  };
  
  
  return (
    <Particles
    id="tsparticles"
    init={particlesInit}
    options={options}
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      zIndex: 0,
      pointerEvents: "none",
      backgroundColor: "transparent"

    }}
  />
  
  );
};

export default ParticleBackground;
