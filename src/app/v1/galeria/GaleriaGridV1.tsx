"use client";

import { useMemo, useState } from "react";

type Tile = {
  id: number;
  category: string;
  caption: string;
  tone: "dark" | "warm" | "neutral";
};

const categories = [
  "Wszystkie",
  "Sala",
  "Ogród",
  "Ceremonia",
  "Wnętrze",
  "Detale",
];

const tiles: Tile[] = [
  { id: 1, category: "Sala", caption: "Sala główna — aranżacja weselna", tone: "dark" },
  { id: 2, category: "Ogród", caption: "Ogród — ceremonia plenerowa", tone: "warm" },
  { id: 3, category: "Ceremonia", caption: "Ślub w plenerze", tone: "dark" },
  { id: 4, category: "Wnętrze", caption: "Stół bankietowy", tone: "warm" },
  { id: 5, category: "Detale", caption: "Dekoracja stołu", tone: "neutral" },
  { id: 6, category: "Sala", caption: "Parkiet taneczny", tone: "dark" },
  { id: 7, category: "Wnętrze", caption: "Strefa lounge", tone: "warm" },
  { id: 8, category: "Ogród", caption: "Łuk ślubny w ogrodzie", tone: "warm" },
  { id: 9, category: "Ceremonia", caption: "Przyjęcie gości", tone: "dark" },
  { id: 10, category: "Detale", caption: "Papeteria i stroiki", tone: "neutral" },
  { id: 11, category: "Sala", caption: "Stół chrzcielny", tone: "dark" },
  { id: 12, category: "Wnętrze", caption: "Sala kameralna", tone: "warm" },
];

const toneClass: Record<Tile["tone"], string> = {
  dark: "from-[#1c1a18] to-[#2a2118]",
  warm: "from-[#3a2a18] to-[#1c1a18]",
  neutral: "from-[#4a3f30] to-[#1c1a18]",
};

export default function GaleriaGridV1() {
  const [active, setActive] = useState<string>("Wszystkie");

  const filtered = useMemo(() => {
    if (active === "Wszystkie") return tiles;
    return tiles.filter((t) => t.category === active);
  }, [active]);

  return (
    <>
      <div
        role="toolbar"
        aria-label="Filtr kategorii galerii"
        className="flex flex-wrap gap-3 mb-12"
      >
        {categories.map((c) => {
          const isActive = c === active;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              aria-pressed={isActive}
              className={`text-xs uppercase tracking-[0.25em] px-5 py-3 border transition-colors ${
                isActive
                  ? "border-[#d4af6a] text-[#1c1a18] bg-[#d4af6a]"
                  : "border-[#1c1a18]/15 text-[#1c1a18]/60 hover:border-[#d4af6a]/40 hover:text-[#1c1a18]"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Wyświetlono {filtered.length} {filtered.length === 1 ? "zdjęcie" : "zdjęć"} w kategorii {active}.
      </p>

      <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {filtered.map((t) => (
          <li key={t.id}>
            <figure className="aspect-square border border-[#1c1a18]/5 overflow-hidden bg-[#1c1a18]">
              <div
                className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br ${toneClass[t.tone]} text-center p-4`}
                aria-label={`Miejsce na zdjęcie: ${t.caption}`}
              >
                <p className="font-[Playfair_Display] text-4xl text-[#d4af6a]/30 mb-3">
                  {String(t.id).padStart(2, "0")}
                </p>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#f5f0e8]/40">
                  {t.category}
                </p>
                <p className="text-[11px] text-[#f5f0e8]/60 mt-2 leading-snug">
                  {t.caption}
                </p>
              </div>
            </figure>
          </li>
        ))}
      </ul>

      {/* TODO(owner): wstawić prawdziwe zdjęcia i zastąpić placeholdery. PYTANIA_WLASCICIEL.md §3. */}
      <p className="mt-12 text-xs text-[#1c1a18]/40 text-center max-w-md mx-auto leading-relaxed">
        Galeria jest aktualnie w przygotowaniu. Po wgraniu autorskich zdjęć
        opublikujemy pełną dokumentację sali, ogrodu i realizacji.
      </p>
    </>
  );
}
