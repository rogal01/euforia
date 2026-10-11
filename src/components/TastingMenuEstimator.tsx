"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Utensils,
  ChefHat,
  Sparkles,
  Check,
  Printer,
  Share2,
  FileText,
  Heart,
  Leaf,
  WheatOff,
  MilkOff,
  Flame,
  Cake,
  Wine
} from "lucide-react";

interface MenuItem {
  id: string;
  category: "obiad" | "zimna_plyta" | "gorace_noc" | "desery" | "stoly_tematyczne";
  name: string;
  description: string;
  isVegetarian?: boolean;
  isGlutenFree?: boolean;
  isLactoseFree?: boolean;
  isChefSpecial?: boolean;
  includedInTiers: ("tradycyjny" | "krolewski" | "vip")[];
  extraPricePerGuest?: number;
}

const MENU_ITEMS: MenuItem[] = [
  // 1. OBIAD & ZUPY
  {
    id: "rosol_zagrodowy",
    category: "obiad",
    name: "Rosół z kury zagrodowej z domowym makaronem",
    description: "Tradycyjny klarowny wywar z kury z lubczykiem, marchewką julienne i ręcznie krojonym makaronem.",
    isLactoseFree: true,
    isChefSpecial: true,
    includedInTiers: ["tradycyjny", "krolewski", "vip"],
  },
  {
    id: "krem_borowikowy",
    category: "obiad",
    name: "Krem z borowików leśnych z groszkiem ptysiowym",
    description: "Aromatyczny krem na bazie suszonych i świeżych borowików z nutą tymianku i oliwą truflową.",
    isVegetarian: true,
    isChefSpecial: true,
    includedInTiers: ["krolewski", "vip"],
  },
  {
    id: "kaczka_pieczona",
    category: "obiad",
    name: "Kaczka pieczona z jabłkiem antonówką i majerankiem",
    description: "Soczyste udo z kaczki glazurowane miodem lipowym, podane z modrą kapustą i kluskami śląskimi.",
    isGlutenFree: true,
    isLactoseFree: true,
    isChefSpecial: true,
    includedInTiers: ["krolewski", "vip"],
  },
  {
    id: "poledwiczka_kurkowa",
    category: "obiad",
    name: "Polędwiczka wieprzowa sous-vide w sosie kurkowym",
    description: "Delikatna polędwiczka w kremowym sosie ze świeżych leśnych kurek z ziemniaczanym puree truflowym.",
    isGlutenFree: true,
    includedInTiers: ["tradycyjny", "krolewski", "vip"],
  },
  {
    id: "vege_stek_kalafior",
    category: "obiad",
    name: "Pieczony stek z kalafiora z puree z pasternaku (Vege)",
    description: "Karmelizowany stek z kalafiora z sosem chimichurri, prażonymi orzechami i granatem.",
    isVegetarian: true,
    isGlutenFree: true,
    isLactoseFree: true,
    includedInTiers: ["tradycyjny", "krolewski", "vip"],
  },

  // 2. ZIMNA PŁYTA & PRZEKĄSKI
  {
    id: "tatar_wolowy",
    category: "zimna_plyta",
    name: "Tatar wołowy siekany z marynatami i żółtkiem",
    description: "Tradycyjny polski tatar z polędwicy wołowej, podawany z borowikiem marynowanym, szalotką i ogórkiem.",
    isGlutenFree: true,
    isLactoseFree: true,
    isChefSpecial: true,
    includedInTiers: ["krolewski", "vip"],
  },
  {
    id: "deska_wedlin_kurpiowskich",
    category: "zimna_plyta",
    name: "Deska wędlin i mięs pieczonych z wędzarni kurpiowskiej",
    description: "Schab w majeranku, karczek pieczony, tradycyjna kiełbasa jałowcowa oraz pasztet z żurawiną.",
    isGlutenFree: true,
    isLactoseFree: true,
    includedInTiers: ["tradycyjny", "krolewski", "vip"],
  },
  {
    id: "carpaccio_burak",
    category: "zimna_plyta",
    name: "Carpaccio z pieczonego buraka z kozim serem (Vege)",
    description: "Cienkie plastry buraka, kremowy kozi ser, rukola, prażony słonecznik i redukcja balsamiczna.",
    isVegetarian: true,
    isGlutenFree: true,
    includedInTiers: ["tradycyjny", "krolewski", "vip"],
  },
  {
    id: "finger_food_losos",
    category: "zimna_plyta",
    name: "Tartinki i canapés z wędzonym łososiem jurajskim",
    description: "Kruche spody z musem chrzanowym, wędzonym łososiem, kaparami i kawiorem z pstrąga.",
    includedInTiers: ["krolewski", "vip"],
  },

  // 3. DANIA GORĄCE W NOCY
  {
    id: "plonacy_udziec",
    category: "gorace_noc",
    name: "Pieczony udziec szefa kuchni płonący na sali",
    description: "Spektakularne serwowanie pieczonego udźca wieprzowego flambirowanego w asyście szefa kuchni.",
    isGlutenFree: true,
    isLactoseFree: true,
    isChefSpecial: true,
    includedInTiers: ["krolewski", "vip"],
  },
  {
    id: "barszcz_kolduny",
    category: "gorace_noc",
    name: "Królewski barszcz czerwony z kołdunami litewskimi",
    description: "Głęboki, rubinowy barszcz na zakwasie buraczanym serwowany o północy z mięsnymi kołdunami.",
    isLactoseFree: true,
    includedInTiers: ["tradycyjny", "krolewski", "vip"],
  },
  {
    id: "zurek_staropolski",
    category: "gorace_noc",
    name: "Staropolski żurek na wędzonce z jajkiem i białą kiełbasą",
    description: "Gęsty żur na naturalnym zakwasie żytnim, podawany z suszonym majerankiem i chrzanem.",
    includedInTiers: ["tradycyjny", "krolewski", "vip"],
  },

  // 4. DESERY & SŁODKI STÓŁ
  {
    id: "monoporcje_mango",
    category: "desery",
    name: "Autorskie monoporcje musowe: Mango-Marakuja & Złota Czekolada",
    description: "Luksusowe monoporcje cukiernicze na chrupiącej prażynce z lustrzaną glazurą i płatkami 24k złota.",
    isGlutenFree: true,
    isChefSpecial: true,
    includedInTiers: ["vip"],
    extraPricePerGuest: 18,
  },
  {
    id: "fontanna_czekoladowa",
    category: "desery",
    name: "Fontanna z 3 poziomami ciepłej belgijskiej czekolady Callebaut",
    description: "Serwowana ze świeżymi owocami sezonowymi (truskawki, ananas, melon, winogrona) i piankami marshmallows.",
    isVegetarian: true,
    isGlutenFree: true,
    includedInTiers: ["vip"],
    extraPricePerGuest: 15,
  },

  // 5. STOŁY TEMATYCZNE
  {
    id: "stol_wiejski_full",
    category: "stoly_tematyczne",
    name: "Pełny Bufet Wiejski z Kurpiowską Wędzarnią",
    description: "Swojskie szynki, kiełbasy, boczki, smalec z jabłkiem, ogórki kiszone w dębowej beczce i chleb żytni.",
    isGlutenFree: true,
    isLactoseFree: true,
    includedInTiers: ["krolewski", "vip"],
    extraPricePerGuest: 20,
  },
  {
    id: "stol_rybny_mazury",
    category: "stoly_tematyczne",
    name: "Stół Rybny: Wędzony węgorz, sielawa, pstrąg i sum mazurski",
    description: "Kompozycja świeżo wędzonych ryb słodkowodnych z regionalnych jezior, sosy tatarskie i cytrynowe.",
    isGlutenFree: true,
    isLactoseFree: true,
    isChefSpecial: true,
    includedInTiers: ["vip"],
    extraPricePerGuest: 25,
  },
];

type CategoryKey = "all" | "obiad" | "zimna_plyta" | "gorace_noc" | "desery" | "stoly_tematyczne";
type DietaryFilter = "all" | "vege" | "gluten_free" | "lactose_free";

export default function TastingMenuEstimator() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>("all");
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>("all");
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([
    "rosol_zagrodowy",
    "kaczka_pieczona",
    "poledwiczka_kurkowa",
    "tatar_wolowy",
    "deska_wedlin_kurpiowskich",
    "carpaccio_burak",
    "plonacy_udziec",
    "barszcz_kolduny",
  ]);
  const [guestCount, setGuestCount] = useState<number>(110);
  const [celebrated, setCelebrated] = useState<boolean>(false);

  const toggleItem = (id: string) => {
    setSelectedItemIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchCategory = selectedCategory === "all" || item.category === selectedCategory;
      let matchDiet = true;
      if (dietaryFilter === "vege") matchDiet = Boolean(item.isVegetarian);
      if (dietaryFilter === "gluten_free") matchDiet = Boolean(item.isGlutenFree);
      if (dietaryFilter === "lactose_free") matchDiet = Boolean(item.isLactoseFree);
      return matchCategory && matchDiet;
    });
  }, [selectedCategory, dietaryFilter]);

  // Base price per guest calculation
  const basePricePerGuest = 320; // Królewski baseline
  const extraItemsCost = useMemo(() => {
    return selectedItemIds.reduce((sum, id) => {
      const item = MENU_ITEMS.find((m) => m.id === id);
      return sum + (item?.extraPricePerGuest || 0);
    }, 0);
  }, [selectedItemIds]);

  const totalPricePerGuest = basePricePerGuest + extraItemsCost;
  const grandTotal = totalPricePerGuest * guestCount;

  const handleFinishConfiguration = () => {
    setCelebrated(true);
    // Fire celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#c9a84c", "#e8d5a3", "#ffffff", "#d4af6a"],
      });
    } catch {
      // Ignore confetti errors if blocked
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const categories: { id: CategoryKey; label: string; icon: React.ReactNode }[] = [
    { id: "all", label: "Wszystkie pozycje", icon: <Utensils className="w-3.5 h-3.5" /> },
    { id: "obiad", label: "Uroczysty Obiad", icon: <ChefHat className="w-3.5 h-3.5" /> },
    { id: "zimna_plyta", label: "Zimna Płyta", icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: "gorace_noc", label: "Dania Nocne", icon: <Flame className="w-3.5 h-3.5" /> },
    { id: "desery", label: "Słodki Stół & Desery", icon: <Cake className="w-3.5 h-3.5" /> },
    { id: "stoly_tematyczne", label: "Bufety Tematyczne", icon: <Wine className="w-3.5 h-3.5" /> },
  ];

  return (
    <section id="kreator-menu" className="py-24 px-4 sm:px-6 lg:px-12 bg-white text-charcoal relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">
            Kulinarna Sztuka Gościnności
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-charcoal mb-4">
            Kreator <em className="text-gold italic">Menu Weselnego</em> & Dania
          </h2>
          <div className="gold-divider mx-auto mb-6" />
          <p className="text-warm-gray text-base leading-relaxed">
            Skomponuj własną kartę dań na przyjęcie. Wybieraj spośród autorskich dań kuchni polskiej i regionalnej, filtruj pozycje wegetariańskie i bezglutenowe, a na koniec pobierz podsumowanie wyceny.
          </p>
        </div>

        {/* Filters Bar */}
        <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4 mb-8 pb-6 border-b border-charcoal/10">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCategory(c.id)}
                className={`px-4 py-2.5 rounded-full text-xs font-medium uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer border ${
                  selectedCategory === c.id
                    ? "bg-charcoal text-cream border-charcoal shadow-sm"
                    : "bg-cream text-charcoal/70 border-charcoal/10 hover:border-gold hover:text-charcoal"
                }`}
              >
                {c.icon}
                <span>{c.label}</span>
              </button>
            ))}
          </div>

          {/* Dietary Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pt-2 lg:pt-0">
            <span className="text-xs uppercase tracking-wider text-warm-gray font-medium mr-1 whitespace-nowrap">
              Dieta:
            </span>
            {[
              { id: "all" as DietaryFilter, label: "Wszystkie" },
              { id: "vege" as DietaryFilter, label: "🌱 Vege" },
              { id: "gluten_free" as DietaryFilter, label: "🌾 Bez glutenu" },
              { id: "lactose_free" as DietaryFilter, label: "🥛 Bez laktozy" },
            ].map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDietaryFilter(d.id)}
                className={`px-3 py-1.5 rounded-full text-xs transition-colors cursor-pointer whitespace-nowrap border ${
                  dietaryFilter === d.id
                    ? "bg-gold text-charcoal border-gold font-semibold"
                    : "bg-cream border-charcoal/10 text-charcoal/70 hover:border-gold/60"
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Grid: Dishes (8 cols) + Sticky Summary (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Dishes List */}
          <div className="lg:col-span-8 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredItems.map((item) => {
                const isSelected = selectedItemIds.includes(item.id);
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    onClick={() => toggleItem(item.id)}
                    className={`p-5 rounded-sm border transition-all duration-200 cursor-pointer flex flex-col justify-between relative group ${
                      isSelected
                        ? "bg-gold/5 border-gold shadow-md"
                        : "bg-cream/40 border-charcoal/10 hover:border-charcoal/30 hover:bg-cream"
                    }`}
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {item.isChefSpecial && (
                            <span className="bg-charcoal text-gold text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded">
                              ★ Specjalność Szefa
                            </span>
                          )}
                          {item.isVegetarian && (
                            <span className="bg-emerald-100 text-emerald-800 text-[9px] font-semibold px-2 py-0.5 rounded flex items-center gap-0.5">
                              <Leaf className="w-2.5 h-2.5" /> Vege
                            </span>
                          )}
                          {item.isGlutenFree && (
                            <span className="bg-amber-100 text-amber-900 text-[9px] font-semibold px-2 py-0.5 rounded flex items-center gap-0.5">
                              <WheatOff className="w-2.5 h-2.5" /> Bez glutenu
                            </span>
                          )}
                          {item.isLactoseFree && (
                            <span className="bg-blue-100 text-blue-900 text-[9px] font-semibold px-2 py-0.5 rounded flex items-center gap-0.5">
                              <MilkOff className="w-2.5 h-2.5" /> Bez laktozy
                            </span>
                          )}
                        </div>

                        {/* Selection check box */}
                        <div
                          className={`w-6 h-6 rounded flex items-center justify-center transition-colors shrink-0 ${
                            isSelected
                              ? "bg-gold text-charcoal font-bold"
                              : "border border-charcoal/20 bg-white"
                          }`}
                        >
                          {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                        </div>
                      </div>

                      {/* Title & Description */}
                      <h4 className="font-display text-lg text-charcoal font-semibold mb-1 group-hover:text-gold transition-colors">
                        {item.name}
                      </h4>
                      <p className="text-xs text-warm-gray leading-relaxed mb-4">
                        {item.description}
                      </p>
                    </div>

                    {/* Bottom Status */}
                    <div className="pt-3 border-t border-charcoal/10 flex items-center justify-between text-xs">
                      <span className="text-warm-gray">
                        {item.extraPricePerGuest
                          ? `+${item.extraPricePerGuest} zł / os. (opcja premium)`
                          : "W cenie pakietu standard"}
                      </span>
                      <span
                        className={`font-semibold uppercase tracking-wider text-[11px] ${
                          isSelected ? "text-gold" : "text-charcoal/40"
                        }`}
                      >
                        {isSelected ? "✓ Wybrano" : "+ Dodaj do karty"}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Sticky Summary Card (Col 4) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="bg-charcoal text-cream p-6 sm:p-7 rounded-sm border-2 border-gold/40 shadow-2xl">
              <div className="flex items-center justify-between border-b border-cream/15 pb-4 mb-5">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-gold font-semibold">
                    Twoja Karta Dań
                  </span>
                  <h3 className="font-display text-2xl text-cream font-bold mt-0.5">
                    Kalkulacja Menu
                  </h3>
                </div>
                <ChefHat className="w-8 h-8 text-gold opacity-90" />
              </div>

              {/* Guest Count Selector */}
              <div className="mb-5 bg-charcoal-light p-4 rounded border border-cream/10">
                <label className="text-xs uppercase tracking-wider text-cream/70 font-medium block mb-2">
                  Liczba gości weselnych:
                </label>
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setGuestCount((g) => Math.max(20, g - 10))}
                    className="w-8 h-8 rounded border border-cream/20 text-cream hover:border-gold flex items-center justify-center cursor-pointer text-base"
                  >
                    -
                  </button>
                  <span className="font-display text-2xl text-cream font-bold">
                    {guestCount} <span className="text-xs text-cream/60 font-sans">osób</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuestCount((g) => Math.min(250, g + 10))}
                    className="w-8 h-8 rounded border border-cream/20 text-cream hover:border-gold flex items-center justify-center cursor-pointer text-base"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Selected Dishes Summary count */}
              <div className="space-y-2 text-xs border-b border-cream/10 pb-5 mb-5">
                <div className="flex justify-between text-cream/80">
                  <span>Wybranych pozycji w menu:</span>
                  <span className="font-semibold text-gold">{selectedItemIds.length} dań</span>
                </div>
                <div className="flex justify-between text-cream/80">
                  <span>Pakiet bazowy (Królewski):</span>
                  <span>{basePricePerGuest} zł / os.</span>
                </div>
                {extraItemsCost > 0 && (
                  <div className="flex justify-between text-gold">
                    <span>Opcje i bufety premium:</span>
                    <span>+{extraItemsCost} zł / os.</span>
                  </div>
                )}
                <div className="flex justify-between text-sm text-cream font-bold pt-2 border-t border-cream/10">
                  <span>Cena talerzyka:</span>
                  <span className="text-gold">{totalPricePerGuest} zł / os.</span>
                </div>
              </div>

              {/* Total Calculation */}
              <div className="mb-6 p-4 rounded bg-charcoal-light border border-gold/40">
                <span className="text-[10px] uppercase tracking-wider text-cream/60 block mb-1">
                  Szacunkowy koszt cateringu weselnego:
                </span>
                <div className="font-display text-3xl text-gold font-bold">
                  {new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN", maximumFractionDigits: 0 }).format(grandTotal)}
                </div>
                <span className="text-[10px] text-cream/50 mt-1 block">
                  Brutto · w tym serwis kelnerski, stół kawowy i napoje
                </span>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleFinishConfiguration}
                  className="w-full py-4 px-6 bg-gold hover:bg-gold-light text-charcoal font-semibold rounded-sm uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Zatwierdź Menu & Pobierz Ofertę</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="w-full py-3 px-6 border border-cream/25 hover:border-gold text-cream hover:text-gold font-medium rounded-sm uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Drukuj / Zapisz Podsumowanie</span>
                </button>
              </div>

              {celebrated && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-3 rounded bg-emerald-900/40 border border-emerald-500/40 text-center text-xs text-emerald-200"
                >
                  🎉 <strong>Wspaniały wybór!</strong> Menu zostało zapisane. Skontaktuj się z nami, aby zarezerwować degustację.
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
