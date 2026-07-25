"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export type GaleriaPhoto = {
  id: number;
  category: string;
  caption: string;
  src: string;
  /** grid row span for visual rhythm: 1 or 2 */
  span?: 1 | 2;
};

const categories = ["Wszystkie", "Sala", "Ogród", "Ceremonia", "Detale"];

export default function GaleriaClient({ photos }: { photos: GaleriaPhoto[] }) {
  const [active, setActive] = useState<string>("Wszystkie");
  const [open, setOpen] = useState<GaleriaPhoto | null>(null);

  const filtered =
    active === "Wszystkie" ? photos : photos.filter((p) => p.category === active);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((cur) => {
        if (!cur) return cur;
        const idx = filtered.findIndex((p) => p.id === cur.id);
        return filtered[(idx + 1) % filtered.length];
      });
      if (e.key === "ArrowLeft") setOpen((cur) => {
        if (!cur) return cur;
        const idx = filtered.findIndex((p) => p.id === cur.id);
        return filtered[(idx - 1 + filtered.length) % filtered.length];
      });
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, filtered]);

  return (
    <>
      {/* ── Filter chips ── */}
      <div className="flex flex-wrap gap-3 mb-12" role="group" aria-label="Filtruj galerię">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className="v2-chip"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* ── Grid ── */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[200px] md:auto-rows-[240px] gap-3">
        {filtered.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setOpen(p)}
            aria-label={`Powiększ: ${p.caption}`}
            className={`v2-media relative group cursor-zoom-in focus:outline-none ${
              p.span === 2 ? "row-span-2" : ""
            }`}
            style={{
              opacity: 0,
              animation: `fadeUp 0.8s ease forwards`,
              animationDelay: `${i * 45}ms`,
            }}
          >
            <Image
              src={p.src}
              alt={p.caption}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="h-full w-full"
            />
            <span className="v2-media-veil" />
            <div className="v2-media-caption">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#d4af6a]/70 mb-1">
                {p.category}
              </p>
              <p className="font-[Playfair_Display] text-lg italic text-[#f5f0e8]">
                {p.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* ── Lightbox ── */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Powiększenie: ${open.caption}`}
          className="v2-lightbox"
          onClick={() => setOpen(null)}
        >
          <div className="v2-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <div className="relative w-full max-w-[640px] aspect-square overflow-hidden border border-[#d4af6a]/40">
              <Image
                src={open.src}
                alt={open.caption}
                fill
                sizes="640px"
                className="h-full w-full"
                style={{ filter: "grayscale(0.4) brightness(0.95)" }}
                priority
              />
            </div>
            <div className="flex items-center justify-between w-full max-w-[640px] mt-3">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#d4af6a]/60">
                {open.category} · {open.caption}
              </p>
              <div className="flex items-center gap-4">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#f5f0e8]/30 hidden sm:inline">
                  ← → nawigacja · ESC zamyka
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(null)}
                  className="text-[10px] uppercase tracking-[0.3em] text-[#f5f0e8]/60 hover:text-[#d4af6a] transition-colors focus:outline-none focus:text-[#d4af6a]"
                  aria-label="Zamknij podgląd"
                >
                  Zamknij ✕
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}