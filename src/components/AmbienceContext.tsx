"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type AmbienceMode = "day" | "night";

interface AmbienceContextType {
  mode: AmbienceMode;
  setMode: (mode: AmbienceMode) => void;
  toggleMode: () => void;
}

const AmbienceContext = createContext<AmbienceContextType>({
  mode: "day",
  setMode: () => {},
  toggleMode: () => {},
});

export function AmbienceProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<AmbienceMode>("day");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("euforia_ambience_mode");
      if (saved === "night" || saved === "day") {
        setMode(saved);
      }
    } catch {
      // Ignore localStorage errors
    }
  }, []);

  const handleSetMode = (newMode: AmbienceMode) => {
    setMode(newMode);
    try {
      localStorage.setItem("euforia_ambience_mode", newMode);
    } catch {
      // Ignore localStorage errors
    }
  };

  const toggleMode = () => {
    handleSetMode(mode === "day" ? "night" : "day");
  };

  return (
    <AmbienceContext.Provider value={{ mode, setMode: handleSetMode, toggleMode }}>
      <div className={`ambience-wrapper transition-colors duration-700 ${mode === "night" ? "ambience-night" : "ambience-day"}`}>
        {children}
      </div>
    </AmbienceContext.Provider>
  );
}

export function useAmbience() {
  return useContext(AmbienceContext);
}
