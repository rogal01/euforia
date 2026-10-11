"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Sparkles } from "lucide-react";
import { useAmbience } from "./AmbienceContext";

interface AmbienceSwitcherProps {
  variant?: "floating" | "inline" | "hero";
  className?: string;
}

export default function AmbienceSwitcher({
  variant = "inline",
  className = "",
}: AmbienceSwitcherProps) {
  const { mode, setMode } = useAmbience();

  return (
    <div
      className={`relative inline-flex items-center p-1.5 rounded-full backdrop-blur-md transition-all duration-500 ${
        mode === "night"
          ? "bg-[#1c1917]/85 border border-[#c9a84c]/30 shadow-[0_4px_20px_rgba(201,168,76,0.15)]"
          : "bg-white/90 border border-charcoal/10 shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
      } ${className}`}
      role="radiogroup"
      aria-label="Wybierz oświetlenie scenografii sali"
    >
      {/* Day Mode Button */}
      <button
        type="button"
        role="radio"
        aria-checked={mode === "day"}
        onClick={() => setMode("day")}
        className={`relative z-10 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider transition-colors duration-300 cursor-pointer ${
          mode === "day"
            ? "text-charcoal font-semibold"
            : mode === "night"
            ? "text-cream/60 hover:text-cream"
            : "text-charcoal/60 hover:text-charcoal"
        }`}
      >
        <Sun className={`w-3.5 h-3.5 transition-transform duration-300 ${mode === "day" ? "text-amber-500 rotate-45 scale-110" : "text-current"}`} />
        <span>Ślub w Świetle Dnia</span>
        {mode === "day" && (
          <motion.div
            layoutId="activeAmbienceBubble"
            className="absolute inset-0 bg-white rounded-full shadow-sm -z-10 border border-charcoal/5"
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
          />
        )}
      </button>

      {/* Night Mode Button */}
      <button
        type="button"
        role="radio"
        aria-checked={mode === "night"}
        onClick={() => setMode("night")}
        className={`relative z-10 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider transition-colors duration-300 cursor-pointer ${
          mode === "night"
            ? "text-charcoal font-semibold"
            : "text-charcoal/60 hover:text-charcoal"
        }`}
      >
        <Moon className={`w-3.5 h-3.5 transition-transform duration-300 ${mode === "night" ? "text-amber-400 -rotate-12 scale-110" : "text-current"}`} />
        <span>Noc Weselna</span>
        <Sparkles className={`w-3 h-3 transition-opacity ${mode === "night" ? "text-amber-400 opacity-100 animate-pulse" : "opacity-0"}`} />
        {mode === "night" && (
          <motion.div
            layoutId="activeAmbienceBubble"
            className="absolute inset-0 bg-gradient-to-r from-[#e8d5a3] via-[#c9a84c] to-[#d4af6a] rounded-full shadow-md -z-10"
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
          />
        )}
      </button>
    </div>
  );
}
