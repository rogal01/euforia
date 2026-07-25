"use client";

import { useEffect, useState, useCallback } from "react";
import PageHero from "@/components/PageHero";

const categories = [
  "Wszystkie",
  "Wesela",
  "Przyjęcia",
  "Sala",
  "Ogród",
  "Detale",
] as const;
type Category = (typeof categories)[number];

// TODO(owner): zastąpić placeholdery prawdziwymi zdjęciami (pyt. 3)
const photos: { id: number; category: Category; note: string; label: string }[] = Array.from(
  { length: 16 },
  (_, i) => ({
    id: i + 1,
    category: categories[(i % 5) + 1] as Category,
    note: ["Sala główna", "Ogród", "Ceremonia", "Przyjęcie", "Detale"][i % 5],
    label: [
      "Wnętrze sali głównej",
      "Ceremonia w ogrodzie",
      "Pierwszy taniec",
      "Stół weselny",
      "Detale dekoracji",
    ][i % 5],
  })
);

export default function Galeria() {
  const [active, setActive] = useState<Category>("Wszystkie");
  const [lightboxId, setLightboxId] = useState<number | null>(null);

  const filtered =
    active === "Wszystkie" ? photos : photos.filter((p) => p.category === active);

  const close = useCallback(() => setLightboxId(null), []);
  const show = useCallback((id: number) => setLightboxId(id), []);
  const currentIndex =
    lightboxId !== null ? filtered.findIndex((p) => p.id === lightboxId) : -1;

  const next = useCallback(() => {
    if (currentIndex === -1) return;
    const n = filtered[(currentIndex + 1) % filtered.length];
    setLightboxId(n.id);
  }, [currentIndex, filtered]);

  const prev = useCallback(() => {
    if (currentIndex === -1) return;
    const n = filtered[(currentIndex - 1 + filtered.length) % filtered.length];
    setLightboxId(n.id);
  }, [currentIndex, filtered]);

  // ESC closes, ←/→ navigates
  useEffect(() => {
    if (lightboxId === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxId, close, next, prev]);

  const current = lightboxId !== null ? filtered[currentIndex] : null;

  return (
    <>
      <PageHero
        eyebrow="Galeria"
        title="Nasze "
        highlight="realizacje"
        description="Zobacz salę, ogród i realizacje z dotychczasowych uroczystości. Każde zdjęcie to wyjątkowa chwila zorganizowana w Euforii."
      />

      <section className="py-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Filters */}
          <div
            role="tablist"
            aria-label="Filtruj galerię po kategorii"
            className="flex flex-wrap gap-3 mb-12"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={active === cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 text-sm uppercase tracking-wider border transition-colors ${
                  active === cat
                    ? "bg-charcoal text-cream border-charcoal"
                    : "bg-transparent text-charcoal/60 border-charcoal/20 hover:border-gold hover:text-gold"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {filtered.map((photo) => (
              <button
                key={photo.id}
                onClick={() => show(photo.id)}
                className="gallery-img aspect-square overflow-hidden border border-charcoal/5 group cursor-zoom-in relative"
                aria-label={`Powiększ zdjęcie: ${photo.label}`}
              >
                <div
                  className="w-full h-full flex flex-col items-center justify-center gap-2 transition-all"
                  style={{
                    background: `linear-gradient(135deg, hsl(36, ${20 + (photo.id * 3)}%, ${14 + (photo.id % 3) * 2}%), hsl(36, 15%, ${10 + (photo.id % 4)}%))`,
                  }}
                >
                  <span className="text-cream/15 text-4xl font-display italic select-none">
                    Euforia
                  </span>
                  <span className="text-[10px] text-cream/35 uppercase tracking-[0.25em]">
                    {photo.note}
                  </span>
                </div>
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/30 transition-all flex items-center justify-center">
                  <span className="text-cream/0 group-hover:text-cream/90 transition-all text-xs uppercase tracking-widest">
                    Powiększ
                  </span>
                </div>
              </button>
            ))}
          </div>

          <p className="text-center text-warm-gray/70 text-xs mt-10">
            {/* TODO(owner): zastąpić placeholdery prawdziwymi zdjęciami (pyt. 3) */}
            Placeholdery — wkrótce zastąpimy je prawdziwymi fotografiami sali,
            ogrodu i realizacji.
          </p>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxId !== null && current && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/95 flex items-center justify-center p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Podgląd zdjęcia: ${current.label}`}
          onClick={close}
        >
          <button
            className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center text-cream/60 hover:text-cream hover:bg-cream/10 transition-colors text-3xl leading-none"
            onClick={close}
            aria-label="Zamknij podgląd"
          >
            ×
          </button>

          <button
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center text-cream/60 hover:text-cream hover:bg-cream/10 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Poprzednie zdjęcie"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 6l-6 6 6 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center text-cream/60 hover:text-cream hover:bg-cream/10 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Następne zdjęcie"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <figure
            className="w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="aspect-video rounded-sm flex items-center justify-center border border-cream/10"
              style={{
                background: `linear-gradient(135deg, hsl(36, 18%, 12%), hsl(36, 12%, 18%))`,
              }}
            >
              <span className="text-cream/15 text-7xl font-display italic select-none">
                Euforia
              </span>
            </div>
            <figcaption className="text-cream/60 text-sm text-center mt-4">
              {current.label} · {currentIndex + 1} z {filtered.length}
            </figcaption>
          </figure>

          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-cream/40 text-xs">
            Kliknij poza obraz lub naciśnij ESC, żeby zamknąć
          </p>
        </div>
      )}
    </>
  );
}