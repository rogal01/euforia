"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Gift, Sparkles, Sun, Snowflake, ArrowRight, CheckCircle2, PhoneCall } from "lucide-react";
import Link from "next/link";

interface MonthData {
  id: number;
  name: string;
  seasonType: "peak" | "off_peak" | "special";
  statusBadge: string;
  weatherSummary: string;
  perks: string[];
  recommendedEventType: string;
}

const MONTHS: MonthData[] = [
  {
    id: 1,
    name: "Styczeń",
    seasonType: "off_peak",
    statusBadge: "Pakiet Zimowa Euforia",
    weatherSummary: "Klimatyczna zimowa sceneria, ciepło kominków i blask świec",
    perks: [
      "Darmowy ciężki dym i fontanny iskier na 1. taniec",
      "Rabat 20% na wszystkie pokoje hotelowe",
      "Rozgrzewający powitalny grzaniec z pomarańczą dla gości",
    ],
    recommendedEventType: "Bajkowe wesela zimowe & gale noworoczne",
  },
  {
    id: 2,
    name: "Luty",
    seasonType: "off_peak",
    statusBadge: "Miesiąc Zakochanych",
    weatherSummary: "Romantyczna iluminacja sali i nastrojowy ogród w świetle lampionów",
    perks: [
      "Apartament dla Nowożeńców gratis bez względu na liczbę gości",
      "Słodki stół rzemieślniczy w prezencie",
      "Rabat 15% na pakiety menu weselnego",
    ],
    recommendedEventType: "Kameralne wesela walentynkowe & jubileusze",
  },
  {
    id: 3,
    name: "Marzec",
    seasonType: "off_peak",
    statusBadge: "Wiosenne Przebudzenie",
    weatherSummary: "Pierwsze promienie słońca, budzący się ogród i świeża energia",
    perks: [
      "Darmowy stół wiejski z wędzarni kurpiowskiej",
      "Rabat 15% na noclegi dla gości z daleka",
      "Wytwornica baniek mydlanych na wyjście z sali gratis",
    ],
    recommendedEventType: "Przyjęcia okolicznościowe & wiosenne wesela",
  },
  {
    id: 4,
    name: "Kwiecień",
    seasonType: "off_peak",
    statusBadge: "Zielona Promocja",
    weatherSummary: "Kwitnące drzewa w ogrodzie 700 m² i ciepłe popołudnia",
    perks: [
      "Fontanna z belgijską czekoladą w cenie pakietu",
      "Darmowa dekoracja wejścia do ogrodu girlandami świetlnymi",
      "Elastyczne godziny trwania przyjęcia bez dopłat",
    ],
    recommendedEventType: "Wesela wielkanocne, komunie & chrzciny",
  },
  {
    id: 5,
    name: "Maj",
    seasonType: "peak",
    statusBadge: "Szczyt Sezonu Ślubnego",
    weatherSummary: "Pełen rozkwit zieleni, zapach bzów i idealne warunki na ślub plenerowy",
    perks: [
      "Kompletna strefa ceremonii ślubnej w ogrodzie (altana, krzesła, dywan)",
      "Obsługa strefy plenerowej i drink baru na tarasie",
      "Dostęp do ogrodu na sesję fotograficzną w cenie",
    ],
    recommendedEventType: "Śluby plenerowe, wesela marzeń & komunie",
  },
  {
    id: 6,
    name: "Czerwiec",
    seasonType: "peak",
    statusBadge: "Najdłuższe Noce Roku",
    weatherSummary: "Słoneczna aura, długie ciepłe wieczory i garden party pod gwiazdami",
    perks: [
      "Iluminacja nocna ogrodu i podświetlane alejki",
      "Schłodzone prosecco powitalne serwowane w ogrodzie",
      "Klimatyzacja sali 350 m² na pełnej wydajności",
    ],
    recommendedEventType: "Ekskluzywne wesela wielkoformatowe",
  },
  {
    id: 7,
    name: "Lipiec",
    seasonType: "peak",
    statusBadge: "Letnia Pełnia Emocji",
    weatherSummary: "Gorące letnie noce, relaks na leżakach i tańce do białego rana",
    perks: [
      "Strefa chillout z leżakami i parasolami w ogrodzie",
      "Lemoniady rzemieślnicze i drink bar owocowy w cenie",
      "Klimatyzowane pokoje hotelowe dla gości",
    ],
    recommendedEventType: "Letnie wesela & garden party",
  },
  {
    id: 8,
    name: "Sierpień",
    seasonType: "peak",
    statusBadge: "Magia Złotego Sierpnia",
    weatherSummary: "Ciepłe gwieździste noce, spadające gwiazdy i złocisty klimat",
    perks: [
      "Strefa zimnych ogni i nocnych toastów w ogrodzie",
      "Pełna oprawa florystyczna stołu prezydialnego",
      "Profesjonalna koordynacja harmonogramu przyjęcia",
    ],
    recommendedEventType: "Wesela z literą 'R' & wielkie jubileusze",
  },
  {
    id: 9,
    name: "Wrzesień",
    seasonType: "peak",
    statusBadge: "Złota Polska Jesień",
    weatherSummary: "Niezrównane miękkie światło do zdjęć, rześkie wieczory i złote liście",
    perks: [
      "Koordynacja ceremonii zaślubin w plenerze",
      "Stół rybny lub kurpiowski stół biesiadny ze zniżką 50%",
      "Klimatyczne ogrzewanie tarasu promiennikami ciepła",
    ],
    recommendedEventType: "Eleganckie wesela w stylu rustykalnym i glamour",
  },
  {
    id: 10,
    name: "Październik",
    seasonType: "peak",
    statusBadge: "Urok Jesiennej Elegancji",
    weatherSummary: "Głębokie kolory jesieni, nastrojowe oświetlenie LED i ciepła atmosfera",
    perks: [
      "Darmowy ciężki dym na pierwszy taniec",
      "Rabat 15% na pakiet drink baru",
      "Gorący kociołek szefa kuchni serwowany o północy w ogrodzie",
    ],
    recommendedEventType: "Wesela jesienne, bankiety firmowe & jubileusze",
  },
  {
    id: 11,
    name: "Listopad",
    seasonType: "off_peak",
    statusBadge: "Klimatyczne Bonusy",
    weatherSummary: "Nastrojowy półmrok rozświetlony setkami świec i złotymi żyrandolami",
    perks: [
      "Darmowy Słodki Stół z fontanną czekoladową",
      "Rabat 20% na noclegi w pokojach gościnnych",
      "Darmowy podświetlany napis LED 'MIŁOŚĆ' na całą noc",
    ],
    recommendedEventType: "Andrzejki, wesela kameralne & bankiety",
  },
  {
    id: 12,
    name: "Grudzień",
    seasonType: "special",
    statusBadge: "Świąteczny Blask",
    weatherSummary: "Świąteczne dekoracje, blask lampek i magiczna atmosfera końca roku",
    perks: [
      "Świąteczna aranżacja wnętrza i dekoracja stołów w cenie",
      "Toast noworoczny ze szlachetnym winem musującym",
      "Rabat 25% na wigilie firmowe i spotkania opłatkowe",
    ],
    recommendedEventType: "Wigilie firmowe, wesela sylwestrowe & bale",
  },
];

export default function DateRadar() {
  const [selectedMonthId, setSelectedMonthId] = useState<number>(5); // Default to May
  const selectedMonth = MONTHS.find((m) => m.id === selectedMonthId) || MONTHS[4];

  return (
    <section id="radar-terminow" className="py-24 px-4 sm:px-6 lg:px-12 bg-charcoal text-cream relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 pointer-events-none blur-[100px]"
        style={{ background: "radial-gradient(circle, #c9a84c 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">
            Radar Sezonowości i Terminy 2026 / 2027
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-cream mb-4">
            Wybierz Swój <em className="text-gold italic">Idealny Miesiąc</em>
          </h2>
          <div className="gold-divider mx-auto mb-6" />
          <p className="text-cream/70 text-base leading-relaxed">
            Sprawdź specyfikę poszczególnych miesięcy, poznaj pakiety korzyści poza sezonem (listopad–kwiecień) oraz dowiedz się, jakie atrakcje przygotowaliśmy na szczyt sezonu letniego.
          </p>
        </div>

        {/* 12-Month Interactive Grid Slider */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2 mb-10">
          {MONTHS.map((m) => {
            const isSelected = m.id === selectedMonthId;
            const isPeak = m.seasonType === "peak";
            const isSpecial = m.seasonType === "special";

            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedMonthId(m.id)}
                className={`py-3.5 px-2 rounded-sm text-center transition-all duration-200 cursor-pointer border flex flex-col items-center justify-between ${
                  isSelected
                    ? "bg-gold text-charcoal border-gold shadow-lg shadow-gold/20 scale-105 z-10 font-bold"
                    : isPeak
                    ? "bg-charcoal-light/60 border-cream/15 text-cream hover:border-gold/50"
                    : isSpecial
                    ? "bg-amber-950/40 border-amber-500/30 text-amber-200 hover:border-amber-400"
                    : "bg-charcoal-light/30 border-cream/10 text-cream/70 hover:border-cream/30 hover:text-cream"
                }`}
              >
                <span className="text-[10px] uppercase font-mono tracking-widest block opacity-70">
                  {String(m.id).padStart(2, "0")}
                </span>
                <span className="text-xs sm:text-sm font-semibold my-1 block">
                  {m.name.slice(0, 3)}
                </span>
                <span
                  className={`text-[9px] px-1.5 py-0.5 rounded font-medium ${
                    isSelected
                      ? "bg-charcoal text-gold"
                      : isPeak
                      ? "bg-gold/20 text-gold"
                      : "bg-cream/10 text-cream/60"
                  }`}
                >
                  {isPeak ? "Szczyt" : isSpecial ? "Święta" : "Bonusy"}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Month Spotlight Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedMonth.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="bg-charcoal-light/90 border-2 border-gold/40 p-6 sm:p-10 rounded-sm shadow-2xl backdrop-blur-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Left Column: Month Overview */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="bg-gold text-charcoal text-xs uppercase font-bold tracking-wider px-3 py-1 rounded">
                  {selectedMonth.statusBadge}
                </span>
                <span className="text-xs uppercase tracking-widest text-cream/60 font-mono">
                  Miesiąc {selectedMonth.id} / 12
                </span>
              </div>

              <h3 className="font-display text-4xl sm:text-5xl text-cream font-bold">
                {selectedMonth.name}{" "}
                <span className="text-gold italic font-normal text-2xl sm:text-3xl">
                  w Euforii
                </span>
              </h3>

              <p className="text-cream/80 text-sm sm:text-base leading-relaxed">
                {selectedMonth.weatherSummary}
              </p>

              <div className="pt-2">
                <span className="text-xs text-cream/50 uppercase tracking-wider block mb-1">
                  Rekomendowany format wydarzenia:
                </span>
                <p className="text-sm font-semibold text-cream">
                  ✨ {selectedMonth.recommendedEventType}
                </p>
              </div>
            </div>

            {/* Right Column: Perks and Direct Action */}
            <div className="lg:col-span-6 bg-charcoal p-6 rounded border border-cream/15 space-y-5">
              <div className="flex items-center gap-2 text-gold">
                <Gift className="w-5 h-5" />
                <h4 className="text-xs uppercase tracking-widest font-bold">
                  {selectedMonth.seasonType === "off_peak"
                    ? "Dedykowany Pakiet Korzyści Poza Sezonem:"
                    : "W Cenie Rezerwacji w Tym Miesiącu:"}
                </h4>
              </div>

              <ul className="space-y-3 text-xs sm:text-sm text-cream/90">
                {selectedMonth.perks.map((perk, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-cream/10 flex flex-col sm:flex-row gap-3">
                <Link
                  href={`/kontakt?miesiac=${encodeURIComponent(selectedMonth.name)}`}
                  className="flex-1 py-3.5 px-5 bg-gold hover:bg-gold-light text-charcoal font-semibold rounded-sm uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition-colors text-center cursor-pointer"
                >
                  <span>Zapytaj o wolne soboty ({selectedMonth.name})</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:+48509114524"
                  className="py-3.5 px-4 border border-cream/30 hover:border-gold text-cream hover:text-gold rounded-sm uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition-colors text-center"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>509 114 524</span>
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
