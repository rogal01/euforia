"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X, ChevronLeft, ChevronRight, Sparkles, Camera } from "lucide-react";

type GalleryCategory = "all" | "sala" | "ogrod" | "kuchnia" | "detale";

interface GalleryPhoto {
  id: string;
  category: "sala" | "ogrod" | "kuchnia" | "detale";
  title: string;
  subtitle: string;
  src: string;
  spanClass: string; // Tailwind grid span
}

const PHOTOS: GalleryPhoto[] = [
  {
    id: "g-drone-1",
    category: "ogrod",
    title: "Sala Bankietowa Euforia z Lotu Ptaka",
    subtitle: "Teren obiektu, parking na 100 aut i zielony ogród 700 m²",
    src: "/drone_shot.jpg",
    spanClass: "md:col-span-2 md:row-span-2 aspect-square md:aspect-auto",
  },
  {
    id: "g-sala-1",
    category: "sala",
    title: "Sala Główna w Oświetleniu Nocnym",
    subtitle: "Stoły okrągłe, kryształowe żyrandole i rampa DMX",
    src: "https://picsum.photos/seed/euforia-sala-main/1200/800",
    spanClass: "md:col-span-2 aspect-[16/9]",
  },
  {
    id: "g-kuchnia-1",
    category: "kuchnia",
    title: "Pieczony Udziec Szefa Kuchni",
    subtitle: "Flambirowany płonący udziec z wędzarni kurpiowskiej",
    src: "https://picsum.photos/seed/euforia-udziec/800/800",
    spanClass: "md:col-span-1 aspect-square",
  },
  {
    id: "g-detale-1",
    category: "detale",
    title: "Złota Papeteria & Świece",
    subtitle: "Ręcznie kaligrafowane winietki i aksamitne serwety",
    src: "https://picsum.photos/seed/euforia-detale-gold/800/800",
    spanClass: "md:col-span-1 aspect-square",
  },
  {
    id: "g-ogrod-2",
    category: "ogrod",
    title: "Altana Zaślubin w Ogrodzie",
    subtitle: "Ceremonie ślubne na świeżym powietrzu wśród zieleni",
    src: "https://picsum.photos/seed/euforia-altana/1200/800",
    spanClass: "md:col-span-2 aspect-[16/9]",
  },
  {
    id: "g-kuchnia-2",
    category: "kuchnia",
    title: "Słodki Stół & Monoporcje",
    subtitle: "Makaroniki paryskie, tartaletki i fontanna Callebaut",
    src: "https://picsum.photos/seed/euforia-slodki-stol/800/800",
    spanClass: "md:col-span-1 aspect-square",
  },
  {
    id: "g-sala-2",
    category: "sala",
    title: "Dębowy Parkiet & Pierwszy Taniec",
    subtitle: "Taniec w chmurach ciężkiego dymu i zimne iskry",
    src: "https://picsum.photos/seed/euforia-parkiet-taniec/800/800",
    spanClass: "md:col-span-1 aspect-square",
  },
  {
    id: "g-detale-2",
    category: "detale",
    title: "Napis LED 'MIŁOŚĆ' & Strefa Zdjęć",
    subtitle: "Ciepłe żarówki filamentowe i pamiątkowe kadry",
    src: "https://picsum.photos/seed/euforia-napis-milosc/1200/800",
    spanClass: "md:col-span-2 aspect-[16/9]",
  },
];

export default function BentoGallery() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = selectedCategory === "all"
    ? PHOTOS
    : PHOTOS.filter((p) => p.category === selectedCategory);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev !== null ? (prev > 0 ? prev - 1 : filteredPhotos.length - 1) : null
        );
      }
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev !== null ? (prev < filteredPhotos.length - 1 ? prev + 1 : 0) : null
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const currentLightboxPhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section id="galeria-bento" className="py-24 px-4 sm:px-6 lg:px-12 bg-charcoal text-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">
              Fotogaleria Obiektu
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-cream">
              Zobacz Nasze <em className="text-gold italic">Wnętrza & Ogród</em>
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all" as GalleryCategory, label: "Wszystkie" },
              { id: "sala" as GalleryCategory, label: "Sala Bankietowa" },
              { id: "ogrod" as GalleryCategory, label: "Ogród & Plener" },
              { id: "kuchnia" as GalleryCategory, label: "Kuchnia & Bufety" },
              { id: "detale" as GalleryCategory, label: "Detale" },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider transition-all cursor-pointer border ${
                  selectedCategory === cat.id
                    ? "bg-gold text-charcoal border-gold font-semibold shadow-md"
                    : "bg-charcoal-light/60 border-cream/15 text-cream/70 hover:border-gold hover:text-cream"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Bento 2.0 Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[260px]"
        >
          <AnimatePresence>
            {filteredPhotos.map((photo, idx) => (
              <motion.div
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={() => setLightboxIndex(idx)}
                className={`relative rounded-sm overflow-hidden group cursor-pointer border border-cream/10 bg-charcoal-light shadow-lg ${photo.spanClass}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-hover:brightness-110"
                />

                {/* Ambient dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                {/* Hover border highlight */}
                <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/60 transition-colors duration-300 pointer-events-none" />

                {/* Top Action Badge */}
                <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-charcoal/80 border border-gold/30 flex items-center justify-center text-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Maximize2 className="w-4 h-4" />
                </div>

                {/* Bottom Caption Info */}
                <div className="absolute bottom-0 inset-x-0 p-5 z-10 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-gold font-bold block mb-1">
                    {photo.category === "sala" ? "Sala Główna" : photo.category === "ogrod" ? "Ogród 700 m²" : photo.category === "kuchnia" ? "Kuchnia Euforii" : "Oprawa & Detale"}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl text-cream font-bold leading-snug">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-cream/60 line-clamp-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {photo.subtitle}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && currentLightboxPhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
              onClick={() => setLightboxIndex(null)}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Zamknij podgląd"
                className="absolute top-6 right-6 z-20 p-3 rounded-full bg-charcoal border border-gold/40 text-gold hover:bg-gold hover:text-charcoal transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Prev Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) =>
                    prev !== null ? (prev > 0 ? prev - 1 : filteredPhotos.length - 1) : null
                  );
                }}
                aria-label="Poprzednie zdjęcie"
                className="absolute left-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-charcoal/80 border border-cream/20 text-cream hover:border-gold hover:text-gold transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Next Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) =>
                    prev !== null ? (prev < filteredPhotos.length - 1 ? prev + 1 : 0) : null
                  );
                }}
                aria-label="Następne zdjęcie"
                className="absolute right-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-charcoal/80 border border-cream/20 text-cream hover:border-gold hover:text-gold transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Main Photo Container */}
              <div
                className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative w-full aspect-[16/10] max-h-[70vh] rounded border border-gold/30 overflow-hidden shadow-2xl bg-charcoal">
                  <Image
                    src={currentLightboxPhoto.src}
                    alt={currentLightboxPhoto.title}
                    fill
                    sizes="100vw"
                    className="object-contain"
                    priority
                  />
                </div>

                <div className="mt-4 text-center">
                  <h3 className="font-display text-2xl text-cream font-bold">
                    {currentLightboxPhoto.title}
                  </h3>
                  <p className="text-xs text-gold/80 mt-1">
                    {currentLightboxPhoto.subtitle} · Zdjęcie {lightboxIndex + 1} z {filteredPhotos.length}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
