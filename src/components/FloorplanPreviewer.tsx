"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Sparkles, Music, Wine, TreePine, Coffee, Maximize2, ShieldCheck } from "lucide-react";

type LayoutType = "okragle" | "podkowa";

interface ZoneInfo {
  id: string;
  name: string;
  category: "prezydium" | "stoly" | "parkiet" | "scena" | "bufet" | "bar" | "ogrod";
  capacity?: string;
  description: string;
  icon: React.ReactNode;
}

const ZONES: Record<string, ZoneInfo> = {
  prezydium: {
    id: "prezydium",
    name: "Stół Pary Młodej (Prezydium)",
    category: "prezydium",
    capacity: "2–12 osób",
    description: "Honorowe miejsce na tle podświetlanej ścianki dekoracyjnej z widokiem na całą salę i parkiet.",
    icon: <Sparkles className="w-4 h-4 text-gold" />,
  },
  parkiet: {
    id: "parkiet",
    name: "Główny Parkiet Taneczny z Dębem",
    category: "parkiet",
    capacity: "Przestrzeń dla wszystkich gości",
    description: "Naturalny parkiet dębowy z profesjonalnym nagłośnieniem, rampą oświetleniową DMX i wytwornicą ciężkiego dymu.",
    icon: <Music className="w-4 h-4 text-gold" />,
  },
  scena: {
    id: "scena",
    name: "Scena dla Zespołu & DJ-a",
    category: "scena",
    capacity: "Do 8 muzyków",
    description: "Dedykowane przyłącza siłowe 32A, tłumienie akustyczne i bezpośredni podgląd na parkiet taneczny.",
    icon: <Music className="w-4 h-4 text-gold" />,
  },
  bar: {
    id: "bar",
    name: "Drink Bar & Strefa Barmańska",
    category: "bar",
    capacity: "Stanowisko 2 barmanów",
    description: "Mobilny, podświetlany bar z kostkarką, szkłem kryształowym i strefą serwowania autorskich koktajli.",
    icon: <Wine className="w-4 h-4 text-gold" />,
  },
  bufet_wiejski: {
    id: "bufet_wiejski",
    name: "Tradycyjny Stół Wiejski Kurpiowski",
    category: "bufet",
    capacity: "Ciągła rotacja dań",
    description: "Chłodzona lada z regionalnymi wędlinami, pieczonymi pasztetami, smalcem ze skwarkami i chlebem na zakwasie.",
    icon: <Coffee className="w-4 h-4 text-gold" />,
  },
  bufet_slodki: {
    id: "bufet_slodki",
    name: "Słodki Stół Rzemieślniczy & Candy Bar",
    category: "bufet",
    capacity: "Monoporcje & Fontanna",
    description: "Elegancki bufet deserowy z podświetlaną fontanną z belgijskiej czekolady, makaronikami i tartaletkami.",
    icon: <Sparkles className="w-4 h-4 text-gold" />,
  },
  ogrod: {
    id: "ogrod",
    name: "Panoramiczne Wyjście do Ogrodu (700 m²)",
    category: "ogrod",
    capacity: "Strefa relaksu & altana",
    description: "Bezprogowe przeszklenia tarasowe prowadzące do oświetlonego ogrodu ze strefą chillout i alejkami spacerowymi.",
    icon: <TreePine className="w-4 h-4 text-gold" />,
  },
};

export default function FloorplanPreviewer() {
  const [layout, setLayout] = useState<LayoutType>("okragle");
  const [activeZone, setActiveZone] = useState<string | null>("prezydium");

  const layoutMetrics = {
    okragle: {
      title: "Stoły Okrągłe",
      capacity: "do 140 gości",
      danceFloor: "140 m²",
      tablesCount: "14 stołów (10-osobowych)",
      spacing: "1.8 m (maksymalny komfort przejścia)",
      vibe: "Bankietowa elegancja, swobodna integracja przy stołach i przestronny parkiet",
    },
    podkowa: {
      title: "Tradycyjna Podkowa",
      capacity: "do 200 gości",
      danceFloor: "100 m²",
      tablesCount: "Ciągi stołów biesiadnych",
      spacing: "1.5 m (optymalne wykorzystanie sali)",
      vibe: "Tradycyjna polska biesiada, doskonała widoczność i maksymalna pojemność",
    },
  };

  const currentMetrics = layoutMetrics[layout];

  return (
    <section id="rzut-sali" className="py-24 px-4 sm:px-6 lg:px-12 bg-cream-dark/40 border-y border-charcoal/10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">
            Architektura Przestrzeni · 350 m²
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-charcoal mb-4">
            Interaktywny <em className="text-gold italic">Rzut Sali</em> i Układ Stołów
          </h2>
          <div className="gold-divider mx-auto mb-6" />
          <p className="text-warm-gray text-base leading-relaxed">
            Sprawdź, jak dopasujemy układ 350 m² klimatyzowanej sali bankietowej do Twojej wizji. Przełączaj pomiędzy stołami okrągłymi a tradycyjną podkową i badaj poszczególne strefy przyjęcia.
          </p>
        </div>

        {/* Layout Mode Switcher */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
          <button
            type="button"
            onClick={() => setLayout("okragle")}
            className={`px-8 py-4 rounded-sm text-xs uppercase tracking-widest font-medium transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer border ${
              layout === "okragle"
                ? "bg-charcoal text-cream border-charcoal shadow-lg shadow-charcoal/20 font-semibold"
                : "bg-white text-charcoal/70 border-charcoal/15 hover:border-gold hover:text-charcoal"
            }`}
          >
            <Users className="w-4 h-4 text-gold" />
            <span>Stoły Okrągłe (do 140 gości)</span>
          </button>

          <button
            type="button"
            onClick={() => setLayout("podkowa")}
            className={`px-8 py-4 rounded-sm text-xs uppercase tracking-widest font-medium transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer border ${
              layout === "podkowa"
                ? "bg-charcoal text-cream border-charcoal shadow-lg shadow-charcoal/20 font-semibold"
                : "bg-white text-charcoal/70 border-charcoal/15 hover:border-gold hover:text-charcoal"
            }`}
          >
            <Maximize2 className="w-4 h-4 text-gold" />
            <span>Tradycyjna Podkowa (do 200 gości)</span>
          </button>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive SVG Diagram (Col 8) */}
          <div className="lg:col-span-8 bg-white border border-charcoal/10 rounded-sm p-6 sm:p-8 shadow-sm relative overflow-hidden">
            {/* Top label */}
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-charcoal/10">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs uppercase tracking-widest text-charcoal font-semibold">
                  Schemat Live: {currentMetrics.title}
                </span>
              </div>
              <span className="text-xs text-warm-gray">
                Kliknij strefę, aby zobaczyć szczegóły
              </span>
            </div>

            {/* SVG Interactive Canvas */}
            <div className="relative w-full aspect-[16/10] bg-[#faf8f4] border border-charcoal/10 rounded overflow-hidden select-none">
              <svg
                viewBox="0 0 800 500"
                className="w-full h-full"
                style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.02))" }}
              >
                {/* Background Grid Lines */}
                <defs>
                  <pattern id="floor-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e5dfd5" strokeWidth="0.75" />
                  </pattern>
                  <linearGradient id="gold-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#e8d5a3" />
                    <stop offset="100%" stopColor="#c9a84c" />
                  </linearGradient>
                  <linearGradient id="dance-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#fdfbf7" />
                    <stop offset="100%" stopColor="#f4ece1" />
                  </linearGradient>
                </defs>
                <rect width="800" height="500" fill="url(#floor-grid)" />

                {/* Outer Hall Boundary */}
                <rect
                  x="20"
                  y="20"
                  width="760"
                  height="460"
                  rx="6"
                  fill="none"
                  stroke="#1c1917"
                  strokeWidth="3"
                  strokeDasharray="0"
                />

                {/* GARDEN EXIT (TOP) */}
                <g
                  className="cursor-pointer group"
                  onClick={() => setActiveZone("ogrod")}
                  onMouseEnter={() => setActiveZone("ogrod")}
                >
                  <rect
                    x="280"
                    y="10"
                    width="240"
                    height="30"
                    rx="4"
                    fill={activeZone === "ogrod" ? "#22c55e" : "#86efac"}
                    fillOpacity={activeZone === "ogrod" ? 0.35 : 0.2}
                    stroke="#15803d"
                    strokeWidth="1.5"
                    strokeDasharray="4 2"
                  />
                  <text
                    x="400"
                    y="30"
                    textAnchor="middle"
                    className="text-[11px] font-semibold fill-emerald-900 tracking-wider"
                  >
                    🌿 WYJŚCIE NA OGRÓD I TARAS (700 m²)
                  </text>
                </g>

                {/* PREZYDIUM (TOP CENTER OF MAIN HALL) */}
                <g
                  className="cursor-pointer group"
                  onClick={() => setActiveZone("prezydium")}
                  onMouseEnter={() => setActiveZone("prezydium")}
                >
                  <rect
                    x="300"
                    y="60"
                    width="200"
                    height="45"
                    rx="6"
                    fill={activeZone === "prezydium" ? "#c9a84c" : "#faf8f4"}
                    stroke="#c9a84c"
                    strokeWidth={activeZone === "prezydium" ? 3 : 1.5}
                    className="transition-all duration-300"
                  />
                  <text
                    x="400"
                    y="88"
                    textAnchor="middle"
                    className={`text-xs font-bold tracking-wider ${activeZone === "prezydium" ? "fill-charcoal font-semibold" : "fill-charcoal"}`}
                  >
                    👑 STÓŁ PARY MŁODEJ
                  </text>
                </g>

                {/* DANCE FLOOR & STAGE (LEFT SIDE) */}
                <g
                  className="cursor-pointer group"
                  onClick={() => setActiveZone("parkiet")}
                  onMouseEnter={() => setActiveZone("parkiet")}
                >
                  <rect
                    x="50"
                    y="60"
                    width="210"
                    height="320"
                    rx="6"
                    fill={activeZone === "parkiet" ? "#e8d5a3" : "url(#dance-grad)"}
                    fillOpacity={activeZone === "parkiet" ? 0.45 : 0.8}
                    stroke={activeZone === "parkiet" ? "#c9a84c" : "#d4af6a"}
                    strokeWidth={activeZone === "parkiet" ? 2.5 : 1.5}
                    className="transition-all duration-300"
                  />
                  <text
                    x="155"
                    y="210"
                    textAnchor="middle"
                    className="text-xs font-bold fill-charcoal uppercase tracking-widest"
                  >
                    💃 Parkiet Taneczny
                  </text>
                  <text
                    x="155"
                    y="230"
                    textAnchor="middle"
                    className="text-[10px] fill-warm-gray"
                  >
                    Dąb naturalny · {layout === "okragle" ? "140 m²" : "100 m²"}
                  </text>
                </g>

                {/* STAGE / DJ (BOTTOM OF DANCE FLOOR) */}
                <g
                  className="cursor-pointer group"
                  onClick={() => setActiveZone("scena")}
                  onMouseEnter={() => setActiveZone("scena")}
                >
                  <rect
                    x="50"
                    y="390"
                    width="210"
                    height="65"
                    rx="4"
                    fill={activeZone === "scena" ? "#292524" : "#1c1917"}
                    stroke="#c9a84c"
                    strokeWidth="1.5"
                  />
                  <text
                    x="155"
                    y="428"
                    textAnchor="middle"
                    className="text-[11px] font-bold fill-cream tracking-wider"
                  >
                    🎤 SCENA / ZESPÓŁ / DJ
                  </text>
                </g>

                {/* TABLES AREA (CENTER & RIGHT) */}
                {layout === "okragle" ? (
                  /* 14 Round Tables */
                  <g className="transition-opacity duration-500">
                    {[
                      // Column 1
                      { cx: 330, cy: 160, num: 1 },
                      { cx: 330, cy: 260, num: 2 },
                      { cx: 330, cy: 360, num: 3 },
                      // Column 2
                      { cx: 450, cy: 160, num: 4 },
                      { cx: 450, cy: 260, num: 5 },
                      { cx: 450, cy: 360, num: 6 },
                      // Column 3
                      { cx: 570, cy: 160, num: 7 },
                      { cx: 570, cy: 260, num: 8 },
                      { cx: 570, cy: 360, num: 9 },
                      // Column 4
                      { cx: 690, cy: 160, num: 10 },
                      { cx: 690, cy: 260, num: 11 },
                      { cx: 690, cy: 360, num: 12 },
                      // Extra center
                      { cx: 390, cy: 430, num: 13 },
                      { cx: 510, cy: 430, num: 14 },
                    ].map((t) => (
                      <g key={t.num} className="cursor-pointer group">
                        <circle
                          cx={t.cx}
                          cy={t.cy}
                          r="32"
                          fill="#ffffff"
                          stroke="#c9a84c"
                          strokeWidth="1.5"
                          className="group-hover:stroke-[#1c1917] group-hover:fill-gold/10 transition-colors"
                        />
                        {/* Chairs surrounding table */}
                        {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg, i) => {
                          const rad = (deg * Math.PI) / 180;
                          const chairX = t.cx + Math.cos(rad) * 40;
                          const chairY = t.cy + Math.sin(rad) * 40;
                          return (
                            <circle
                              key={i}
                              cx={chairX}
                              cy={chairY}
                              r="4.5"
                              fill="#78716c"
                              opacity="0.6"
                            />
                          );
                        })}
                        <text
                          x={t.cx}
                          y={t.cy + 4}
                          textAnchor="middle"
                          className="text-[10px] font-bold fill-charcoal"
                        >
                          S{t.num}
                        </text>
                      </g>
                    ))}
                  </g>
                ) : (
                  /* Horseshoe (Podkowa) Long Tables */
                  <g className="transition-opacity duration-500">
                    {/* Left Wing */}
                    <rect
                      x="300"
                      y="130"
                      width="55"
                      height="310"
                      rx="4"
                      fill="#ffffff"
                      stroke="#c9a84c"
                      strokeWidth="2"
                    />
                    <text x="327" y="290" textAnchor="middle" transform="rotate(-90 327 290)" className="text-[11px] font-bold fill-charcoal tracking-wider">
                      CIĄG STOŁÓW LEWY (50 os.)
                    </text>

                    {/* Center Wing */}
                    <rect
                      x="440"
                      y="130"
                      width="55"
                      height="310"
                      rx="4"
                      fill="#ffffff"
                      stroke="#c9a84c"
                      strokeWidth="2"
                    />
                    <text x="467" y="290" textAnchor="middle" transform="rotate(-90 467 290)" className="text-[11px] font-bold fill-charcoal tracking-wider">
                      CIĄG STOŁÓW ŚRODKOWY (50 os.)
                    </text>

                    {/* Right Wing */}
                    <rect
                      x="580"
                      y="130"
                      width="55"
                      height="310"
                      rx="4"
                      fill="#ffffff"
                      stroke="#c9a84c"
                      strokeWidth="2"
                    />
                    <text x="607" y="290" textAnchor="middle" transform="rotate(-90 607 290)" className="text-[11px] font-bold fill-charcoal tracking-wider">
                      CIĄG STOŁÓW PRAWY (50 os.)
                    </text>

                    {/* Far Right Auxiliary */}
                    <rect
                      x="695"
                      y="130"
                      width="50"
                      height="230"
                      rx="4"
                      fill="#ffffff"
                      stroke="#c9a84c"
                      strokeWidth="1.5"
                    />
                    <text x="720" y="250" textAnchor="middle" transform="rotate(-90 720 250)" className="text-[10px] font-bold fill-charcoal tracking-wider">
                      BIESIADA (38 os.)
                    </text>
                  </g>
                )}

                {/* BUFFET & DRINK BAR STATIONS (RIGHT EDGE) */}
                <g
                  className="cursor-pointer group"
                  onClick={() => setActiveZone("bufet_wiejski")}
                  onMouseEnter={() => setActiveZone("bufet_wiejski")}
                >
                  <rect
                    x="660"
                    y="50"
                    width="100"
                    height="40"
                    rx="4"
                    fill={activeZone === "bufet_wiejski" ? "#c9a84c" : "#f0ebe1"}
                    stroke="#c9a84c"
                    strokeWidth="1.5"
                  />
                  <text
                    x="710"
                    y="74"
                    textAnchor="middle"
                    className="text-[9px] font-bold fill-charcoal"
                  >
                    🥩 STÓŁ WIEJSKI
                  </text>
                </g>

                <g
                  className="cursor-pointer group"
                  onClick={() => setActiveZone("bufet_slodki")}
                  onMouseEnter={() => setActiveZone("bufet_slodki")}
                >
                  <rect
                    x="540"
                    y="50"
                    width="105"
                    height="40"
                    rx="4"
                    fill={activeZone === "bufet_slodki" ? "#c9a84c" : "#f0ebe1"}
                    stroke="#c9a84c"
                    strokeWidth="1.5"
                  />
                  <text
                    x="592"
                    y="74"
                    textAnchor="middle"
                    className="text-[9px] font-bold fill-charcoal"
                  >
                    🧁 SŁODKI STÓŁ
                  </text>
                </g>

                <g
                  className="cursor-pointer group"
                  onClick={() => setActiveZone("bar")}
                  onMouseEnter={() => setActiveZone("bar")}
                >
                  <rect
                    x="660"
                    y="400"
                    width="100"
                    height="55"
                    rx="4"
                    fill={activeZone === "bar" ? "#c9a84c" : "#292524"}
                    stroke="#c9a84c"
                    strokeWidth="1.5"
                  />
                  <text
                    x="710"
                    y="432"
                    textAnchor="middle"
                    className={`text-[10px] font-bold ${activeZone === "bar" ? "fill-charcoal" : "fill-gold"}`}
                  >
                    🍸 DRINK BAR
                  </text>
                </g>
              </svg>
            </div>

            {/* Quick legend footer */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-warm-gray pt-3 border-t border-charcoal/10">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-gold inline-block" />
                Strefy główne i bufety
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#1c1917] inline-block" />
                Scena & Drink Bar
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
                Ogród 700 m²
              </span>
            </div>
          </div>

          {/* Zone Detail Inspector & Metrics Card (Col 4) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Live Metrics Card */}
            <div className="bg-charcoal text-cream p-6 sm:p-7 rounded-sm border border-gold/30 shadow-xl">
              <span className="text-[10px] uppercase tracking-[0.25em] text-gold font-semibold">
                Parametry Konfiguracji
              </span>
              <h3 className="font-display text-2xl text-cream font-bold mt-1 mb-4">
                {currentMetrics.title}
              </h3>

              <div className="space-y-3.5 text-sm border-t border-cream/15 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-cream/70">Pojemność sali:</span>
                  <span className="font-semibold text-gold">{currentMetrics.capacity}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-cream/70">Powierzchnia parkietu:</span>
                  <span className="font-semibold text-cream">{currentMetrics.danceFloor}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-cream/70">Układ stołów:</span>
                  <span className="font-semibold text-cream">{currentMetrics.tablesCount}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-cream/70">Odstępy ciągów:</span>
                  <span className="font-semibold text-cream">{currentMetrics.spacing}</span>
                </div>
              </div>

              <div className="mt-5 p-3.5 rounded bg-charcoal-light border border-cream/10 text-xs text-cream/80 leading-relaxed">
                💡 <strong className="text-gold">Rekomendacja:</strong> {currentMetrics.vibe}
              </div>
            </div>

            {/* Selected Zone Inspector */}
            <AnimatePresence mode="wait">
              {activeZone && ZONES[activeZone] && (
                <motion.div
                  key={activeZone}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-white border-2 border-gold/40 p-6 rounded-sm shadow-md"
                >
                  <div className="flex items-center gap-2 mb-2">
                    {ZONES[activeZone].icon}
                    <span className="text-[10px] uppercase tracking-[0.2em] text-gold font-bold">
                      Aktywna Strefa
                    </span>
                  </div>

                  <h4 className="font-display text-xl text-charcoal font-bold mb-2">
                    {ZONES[activeZone].name}
                  </h4>

                  {ZONES[activeZone].capacity && (
                    <div className="inline-block bg-cream-dark px-2.5 py-1 rounded text-xs font-semibold text-charcoal mb-3">
                      Pojemność: {ZONES[activeZone].capacity}
                    </div>
                  )}

                  <p className="text-xs text-warm-gray leading-relaxed mb-4">
                    {ZONES[activeZone].description}
                  </p>

                  <div className="flex items-center gap-2 text-[11px] text-charcoal/70 border-t border-charcoal/10 pt-3">
                    <ShieldCheck className="w-3.5 h-3.5 text-gold" />
                    <span>Dedykowana oprawa świetlna i obsługa kelnerska</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
