"use client";

import { useState, useMemo } from "react";
import {
  EventType,
  PackageId,
  AddonId,
  Season,
  DayOfWeek,
  CalculatorState,
  PACKAGES,
  ADDONS,
  EVENT_CONFIG,
  HOTEL_ROOM_PRICE,
  BRIDAL_SUITE_PRICE,
  BRIDAL_SUITE_FREE_GUESTS_THRESHOLD,
  calculatePrice,
  formatPLN,
  getWhatsAppUrl,
  generateContactFormMessage,
} from "@/lib/calculator";

interface EventCalculatorProps {
  initialEventType?: EventType;
  className?: string;
  showTitle?: boolean;
}

export default function EventCalculator({
  initialEventType = "wesela",
  className = "",
  showTitle = true,
}: EventCalculatorProps) {
  const [eventType, setEventType] = useState<EventType>(initialEventType);
  const [guests, setGuests] = useState<number>(
    EVENT_CONFIG[initialEventType].defaultGuests
  );
  const [packageId, setPackageId] = useState<PackageId>("krolewski");
  const [season, setSeason] = useState<Season>("letni");
  const [dayOfWeek, setDayOfWeek] = useState<DayOfWeek>("sobota");
  const [rooms, setRooms] = useState<number>(2);
  const [bridalSuite, setBridalSuite] = useState<boolean>(
    initialEventType === "wesela"
  );
  const [addons, setAddons] = useState<AddonId[]>([
    "drinkbar",
    "stol_wiejski",
    "ciezki_dym",
  ]);

  const config = EVENT_CONFIG[eventType];

  const handleEventTypeChange = (type: EventType) => {
    setEventType(type);
    const newConfig = EVENT_CONFIG[type];
    // Adjust guests to be within bounds
    if (guests < newConfig.minGuests || guests > newConfig.maxGuests) {
      setGuests(newConfig.defaultGuests);
    }
    if (type === "wesela") {
      setBridalSuite(true);
    }
  };

  const toggleAddon = (addonId: AddonId) => {
    setAddons((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const state: CalculatorState = useMemo(
    () => ({
      eventType,
      guests,
      packageId,
      season,
      dayOfWeek,
      rooms,
      bridalSuite,
      addons,
    }),
    [eventType, guests, packageId, season, dayOfWeek, rooms, bridalSuite, addons]
  );

  const result = useMemo(() => calculatePrice(state), [state]);
  const whatsAppUrl = useMemo(() => getWhatsAppUrl(state, result), [state, result]);

  const handleTransferToForm = () => {
    const messageText = generateContactFormMessage(state, result);
    const subjectText = eventType === "wesela" ? "Wesele" : "Przyjęcie";

    // Save to sessionStorage for cross-page navigation
    if (typeof window !== "undefined") {
      try {
        sessionStorage.setItem("euforia_calc_message", messageText);
        sessionStorage.setItem("euforia_calc_subject", subjectText);
        window.dispatchEvent(
          new CustomEvent("euforia_calculator_transfer", {
            detail: { message: messageText, subject: subjectText },
          })
        );
      } catch (e) {
        console.error("Storage error:", e);
      }

      // Check if contact form exists on current page
      const contactEl = document.getElementById("kontakt");
      const textareaEl = document.querySelector<HTMLTextAreaElement>(
        'textarea[name="message"]'
      );
      const subjectSelect = document.querySelector<HTMLSelectElement>(
        'select[name="subject"]'
      );

      if (textareaEl) {
        textareaEl.value = messageText;
        if (subjectSelect) {
          subjectSelect.value = subjectText;
        }
        if (contactEl) {
          contactEl.scrollIntoView({ behavior: "smooth" });
        }
        textareaEl.focus();
      } else {
        // Navigate to /kontakt
        window.location.href = "/kontakt#kontakt";
      }
    }
  };

  const currentPkg = PACKAGES[packageId];

  return (
    <section
      id="kalkulator"
      className={`py-20 px-4 sm:px-6 lg:px-12 bg-charcoal text-cream relative overflow-hidden ${className}`}
    >
      {/* Background glowing ambient accents */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 pointer-events-none blur-3xl"
        style={{ background: "radial-gradient(circle, #c9a84c 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-10 pointer-events-none blur-3xl"
        style={{ background: "radial-gradient(circle, #c9a84c 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {showTitle && (
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-gold font-medium mb-3">
              Przejrzysta wycena online
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-cream mb-4">
              Interaktywny <em className="text-gold italic">Kalkulator</em> Wydarzenia
            </h2>
            <div className="gold-divider mx-auto mb-6" />
            <p className="text-cream/70 text-sm sm:text-base leading-relaxed">
              Skonfiguruj liczbę gości, pakiet kulinarny, noclegi i atrakcje dodatkowe,
              aby natychmiast otrzymać szacunkowy koszt Twojego przyjęcia w Sali Euforia.
            </p>
          </div>
        )}

        {/* ── TABS: EVENT TYPE ── */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 mb-12">
          {(["wesela", "przyjecia"] as const).map((type) => {
            const active = eventType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => handleEventTypeChange(type)}
                className={`px-8 py-4 text-sm uppercase tracking-wider font-medium transition-all duration-200 border flex items-center justify-center gap-3 cursor-pointer ${
                  active
                    ? "bg-gold text-charcoal border-gold shadow-lg shadow-gold/20 font-semibold"
                    : "bg-charcoal-light/60 text-cream/80 border-cream/15 hover:border-gold/50 hover:text-cream"
                }`}
              >
                <span>{type === "wesela" ? "💒 Wesela (50–250 gości)" : "🎉 Przyjęcia & Jubileusze (20–150 gości)"}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* ── LEFT COLUMN: CONFIGURATION ── */}
          <div className="lg:col-span-7 space-y-10">
            {/* 1. GUESTS SLIDER & PRESETS */}
            <div className="bg-charcoal-light/60 border border-cream/10 p-6 sm:p-8 rounded-sm">
              <div className="flex justify-between items-baseline mb-4">
                <label
                  htmlFor="guests-range"
                  className="text-xs uppercase tracking-widest text-gold font-medium"
                >
                  1. Liczba Gości
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(config.minGuests, g - 5))}
                    className="w-8 h-8 rounded-full border border-cream/20 text-cream hover:border-gold hover:text-gold flex items-center justify-center transition-colors cursor-pointer text-lg font-bold"
                    aria-label="Odejmij 5 gości"
                  >
                    -
                  </button>
                  <span className="font-display text-3xl text-cream font-bold px-2 min-w-[70px] text-center">
                    {guests}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.min(config.maxGuests, g + 5))}
                    className="w-8 h-8 rounded-full border border-cream/20 text-cream hover:border-gold hover:text-gold flex items-center justify-center transition-colors cursor-pointer text-lg font-bold"
                    aria-label="Dodaj 5 gości"
                  >
                    +
                  </button>
                  <span className="text-xs uppercase tracking-wider text-cream/50">osób</span>
                </div>
              </div>

              {/* Slider */}
              <input
                id="guests-range"
                type="range"
                min={config.minGuests}
                max={config.maxGuests}
                step={5}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full h-2 bg-charcoal rounded-lg appearance-none cursor-pointer accent-gold mb-6"
              />

              {/* Quick Presets */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-cream/50 uppercase tracking-wide mr-1">
                  Szybki wybór:
                </span>
                {config.presets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setGuests(preset)}
                    className={`px-3 py-1 text-xs rounded-full border transition-colors cursor-pointer ${
                      guests === preset
                        ? "bg-gold text-charcoal border-gold font-bold"
                        : "border-cream/20 text-cream/70 hover:border-gold/60 hover:text-cream"
                    }`}
                  >
                    {preset} os.
                  </button>
                ))}
              </div>
            </div>

            {/* 2. SEZON & TERMIN WESELNY */}
            <div className="bg-charcoal-light/60 border border-cream/10 p-6 sm:p-8 rounded-sm">
              <div className="flex justify-between items-baseline mb-4">
                <h3 className="text-xs uppercase tracking-widest text-gold font-medium">
                  2. Sezon &amp; Dzień Przyjęcia
                </h3>
                <span className="text-xs text-cream/50">
                  Rabaty poza sezonem
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Sezon Selector */}
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-cream/70 mb-2 font-medium">
                    Sezon:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSeason("letni")}
                      className={`px-3 py-3 rounded text-xs font-medium border transition-all duration-200 text-center flex flex-col items-center gap-1 cursor-pointer ${
                        season === "letni"
                          ? "bg-gold text-charcoal border-gold font-bold shadow-md shadow-gold/10"
                          : "bg-charcoal-light/40 text-cream/80 border-cream/15 hover:border-gold/50 hover:text-cream"
                      }`}
                    >
                      <span>☀️ Sezon Letni</span>
                      <span className="text-[10px] opacity-80 font-normal">Maj – Październik (Standard)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSeason("zimowy")}
                      className={`px-3 py-3 rounded text-xs font-medium border transition-all duration-200 text-center flex flex-col items-center gap-1 cursor-pointer ${
                        season === "zimowy"
                          ? "bg-gold text-charcoal border-gold font-bold shadow-md shadow-gold/10"
                          : "bg-charcoal-light/40 text-cream/80 border-cream/15 hover:border-gold/50 hover:text-cream"
                      }`}
                    >
                      <span>❄️ Sezon Zimowy</span>
                      <span className="text-[10px] text-gold font-semibold">Rabat -15% na menu</span>
                    </button>
                  </div>
                </div>

                {/* Dzień Tygodnia Selector */}
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-cream/70 mb-2 font-medium">
                    Dzień Tygodnia:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDayOfWeek("sobota")}
                      className={`px-3 py-3 rounded text-xs font-medium border transition-all duration-200 text-center flex flex-col items-center gap-1 cursor-pointer ${
                        dayOfWeek === "sobota"
                          ? "bg-gold text-charcoal border-gold font-bold shadow-md shadow-gold/10"
                          : "bg-charcoal-light/40 text-cream/80 border-cream/15 hover:border-gold/50 hover:text-cream"
                      }`}
                    >
                      <span>Sobota</span>
                      <span className="text-[10px] opacity-80 font-normal">Dzień główny (Standard)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDayOfWeek("piatek")}
                      className={`px-3 py-3 rounded text-xs font-medium border transition-all duration-200 text-center flex flex-col items-center gap-1 cursor-pointer ${
                        dayOfWeek === "piatek"
                          ? "bg-gold text-charcoal border-gold font-bold shadow-md shadow-gold/10"
                          : "bg-charcoal-light/40 text-cream/80 border-cream/15 hover:border-gold/50 hover:text-cream"
                      }`}
                    >
                      <span>Piątek</span>
                      <span className="text-[10px] text-gold font-semibold">Rabat -5% na menu</span>
                    </button>
                  </div>
                </div>
              </div>

              {result.discountAmount > 0 && (
                <div className="mt-4 p-2.5 rounded bg-gold/10 border border-gold/30 text-xs text-gold flex items-center gap-2">
                  <span>🏷️</span>
                  <span>
                    Zastosowano rabat terminowy: <strong>-{result.totalDiscountPercent}% na pakiet menu</strong> (oszczędzasz {formatPLN(result.discountAmount)})!
                  </span>
                </div>
              )}
            </div>

            {/* 3. MENU PACKAGES */}
            <div>
              <div className="flex justify-between items-baseline mb-4">
                <h3 className="text-xs uppercase tracking-widest text-gold font-medium">
                  3. Wybierz Pakiet Menu
                </h3>
                <span className="text-xs text-cream/50">
                  Cena za osobę dorosłą
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {(["tradycyjny", "krolewski", "vip"] as const).map((id) => {
                  const pkg = PACKAGES[id];
                  const isSelected = packageId === id;
                  return (
                    <div
                      key={id}
                      onClick={() => setPackageId(id)}
                      className={`relative p-5 rounded-sm border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? "bg-gold/10 border-gold shadow-md shadow-gold/10"
                          : "bg-charcoal-light/40 border-cream/10 hover:border-cream/30 hover:bg-charcoal-light/70"
                      }`}
                    >
                      {pkg.badge && (
                        <span
                          className={`absolute -top-2.5 right-3 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${
                            isSelected
                              ? "bg-gold text-charcoal"
                              : "bg-cream/10 text-cream/70"
                          }`}
                        >
                          {pkg.badge}
                        </span>
                      )}

                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <input
                            type="radio"
                            name="package"
                            checked={isSelected}
                            onChange={() => setPackageId(id)}
                            className="accent-gold w-4 h-4 cursor-pointer"
                          />
                          <h4 className="font-display text-lg text-cream font-semibold">
                            {pkg.name}
                          </h4>
                        </div>
                        <div className="mb-4">
                          <span className="font-display text-3xl text-gold font-bold">
                            {pkg.pricePerGuest} zł
                          </span>
                          <span className="text-xs text-cream/60 ml-1">/ os.</span>
                        </div>
                        <p className="text-xs text-cream/70 leading-relaxed mb-4">
                          {pkg.description}
                        </p>
                        <ul className="space-y-2 text-xs text-cream/80 border-t border-cream/10 pt-3">
                          {pkg.features.map((feat, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-gold mt-0.5 shrink-0">✓</span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-4 pt-3 border-t border-cream/10 text-center">
                        <span
                          className={`text-xs uppercase tracking-wider font-medium ${
                            isSelected ? "text-gold" : "text-cream/50"
                          }`}
                        >
                          {isSelected ? "● Wybrany" : "Wybierz ten pakiet"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4. LODGING & BRIDAL SUITE */}
            <div className="bg-charcoal-light/60 border border-cream/10 p-6 sm:p-8 rounded-sm space-y-6">
              <h3 className="text-xs uppercase tracking-widest text-gold font-medium">
                4. Noclegi i Pokoje Hotelowe
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Hotel Rooms Counter */}
                <div className="border border-cream/10 p-4 rounded bg-charcoal/40">
                  <div className="flex justify-between items-center mb-2">
                    <div>
                      <p className="text-sm font-medium text-cream">
                        Pokoje dla gości
                      </p>
                      <p className="text-xs text-cream/60">
                        {HOTEL_ROOM_PRICE} zł / pokój / doba
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setRooms((r) => Math.max(0, r - 1))}
                        className="w-7 h-7 rounded border border-cream/20 text-cream hover:border-gold flex items-center justify-center cursor-pointer text-base"
                      >
                        -
                      </button>
                      <span className="font-display text-xl text-cream font-bold px-2">
                        {rooms}
                      </span>
                      <button
                        type="button"
                        onClick={() => setRooms((r) => Math.min(20, r + 1))}
                        className="w-7 h-7 rounded border border-cream/20 text-cream hover:border-gold flex items-center justify-center cursor-pointer text-base"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {currentPkg.freeRoomsCount && currentPkg.freeRoomsCount > 0 ? (
                    <p className="text-[11px] text-gold font-medium mt-1">
                      🎉 Pakiet VIP: pierwsze {currentPkg.freeRoomsCount} pokoje gratis!
                      {rooms > 0 && ` (Płatnych: ${result.effectivePaidRooms})`}
                    </p>
                  ) : (
                    <p className="text-[11px] text-cream/50 mt-1">
                      Wygodne pokoje z łazienkami bezpośrednio na terenie obiektu.
                    </p>
                  )}
                </div>

                {/* Bridal Suite Toggle */}
                <div
                  onClick={() => setBridalSuite((v) => !v)}
                  className={`border p-4 rounded transition-colors cursor-pointer flex items-start gap-3 ${
                    bridalSuite
                      ? "border-gold/60 bg-gold/5"
                      : "border-cream/10 bg-charcoal/40 hover:border-cream/20"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={bridalSuite}
                    onChange={(e) => setBridalSuite(e.target.checked)}
                    className="accent-gold w-5 h-5 mt-0.5 cursor-pointer shrink-0"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-cream">
                        Apartament dla Nowożeńców
                      </p>
                    </div>
                    {result.bridalSuiteFree ? (
                      <p className="text-xs text-gold font-semibold mt-1">
                        ✓ GRATIS {packageId === "vip" ? "w pakiecie VIP" : `(powyżej ${BRIDAL_SUITE_FREE_GUESTS_THRESHOLD} gości)`}
                      </p>
                    ) : (
                      <p className="text-xs text-cream/60 mt-1">
                        +{BRIDAL_SUITE_PRICE} zł (gratis przy weselach &gt; 80 os.)
                      </p>
                    )}
                    <p className="text-[11px] text-cream/50 mt-1 leading-snug">
                      Luksusowy apartament z wanną z hydromasażem i śniadaniem.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 5. ADD-ON TOGGLES */}
            <div className="space-y-4">
              <div className="flex justify-between items-baseline">
                <h3 className="text-xs uppercase tracking-widest text-gold font-medium">
                  5. Atrakcje i Usługi Dodatkowe
                </h3>
                <span className="text-xs text-cream/50">
                  Kliknij, aby dodać lub odjąć
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(Object.keys(ADDONS) as AddonId[]).map((addonId) => {
                  const addon = ADDONS[addonId];
                  const isChecked = addons.includes(addonId);

                  // Check if included in current package
                  let isIncluded = false;
                  if (addonId === "stol_wiejski" && currentPkg.includesStolWiejski) {
                    isIncluded = true;
                  }
                  if (addonId === "slodki_stol" && currentPkg.includesSlodkiStol) {
                    isIncluded = true;
                  }

                  return (
                    <div
                      key={addonId}
                      onClick={() => toggleAddon(addonId)}
                      className={`p-4 rounded border transition-all duration-200 cursor-pointer flex items-start gap-3 ${
                        isChecked
                          ? isIncluded
                            ? "bg-gold/15 border-gold shadow-sm"
                            : "bg-gold/10 border-gold shadow-sm"
                          : "bg-charcoal-light/30 border-cream/10 hover:border-cream/25"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleAddon(addonId)}
                        className="accent-gold w-4 h-4 mt-1 cursor-pointer shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-sm font-medium text-cream flex items-center gap-1.5">
                            <span>{addon.icon}</span>
                            <span className="truncate">{addon.shortName}</span>
                          </span>
                          {isIncluded ? (
                            <span className="text-[10px] uppercase font-bold text-charcoal bg-gold px-2 py-0.5 rounded shrink-0">
                              W pakiecie
                            </span>
                          ) : (
                            <span className="text-xs font-bold text-gold shrink-0">
                              +{formatPLN(addon.price)}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-cream/60 line-clamp-2 leading-relaxed">
                          {addon.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ── RIGHT COLUMN: SUMMARY & CTAs ── */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-charcoal-light/90 border-2 border-gold/40 p-6 sm:p-8 rounded-sm shadow-2xl backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-cream/15 pb-4 mb-6">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-gold font-semibold">
                    Podsumowanie wyceny
                  </span>
                  <h3 className="font-display text-2xl text-cream font-bold mt-0.5">
                    Szacunkowy Koszt
                  </h3>
                </div>
                <span className="text-3xl">✨</span>
              </div>

              {/* Breakdown details */}
              <div className="space-y-3 text-sm border-b border-cream/10 pb-6 mb-6">
                <div className="flex justify-between items-center text-cream/80">
                  <span>
                    Menu ({result.guests} os. × {result.pricePerGuest} zł):
                  </span>
                  <span className="font-medium text-cream">{formatPLN(result.menuCost)}</span>
                </div>

                {result.discountAmount > 0 && (
                  <div className="flex justify-between items-center text-gold font-medium">
                    <span>
                      Rabat za termin (-{result.totalDiscountPercent}% na menu):
                    </span>
                    <span className="font-bold text-gold">
                      -{formatPLN(result.discountAmount)}
                    </span>
                  </div>
                )}

                <div className="flex justify-between items-center text-cream/80">
                  <span>
                    Noclegi i pokoje ({result.roomsCount} szt.
                    {result.bridalSuiteRequested && " + apartament"}):
                  </span>
                  <span className="font-medium text-cream">
                    {result.lodgingCost === 0 && (result.roomsCount > 0 || result.bridalSuiteRequested) ? (
                      <span className="text-gold font-bold">0 zł (W cenie)</span>
                    ) : (
                      formatPLN(result.lodgingCost)
                    )}
                  </span>
                </div>

                <div className="flex justify-between items-start text-cream/80">
                  <div>
                    <p>Dodatki i atrakcje ({result.addonsList.length}):</p>
                    {result.addonsList.length > 0 && (
                      <ul className="text-[11px] text-cream/50 pl-2 mt-1 space-y-0.5">
                        {result.addonsList.map((a) => (
                          <li key={a.id}>
                            • {a.name}:{" "}
                            {a.isIncludedInPackage ? (
                              <strong className="text-gold">W cenie</strong>
                            ) : (
                              `+${formatPLN(a.price)}`
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <span className="font-medium text-cream shrink-0 mt-0.5">
                    {formatPLN(result.addonsCost)}
                  </span>
                </div>
              </div>

              {/* Total display */}
              <div className="mb-6 p-4 rounded bg-charcoal border border-gold/30">
                <div className="flex justify-between items-baseline mb-1">
                  <span className="text-xs uppercase tracking-wider text-cream/60">
                    Razem brutto (szacunek):
                  </span>
                  <span className="font-display text-3xl sm:text-4xl text-gold font-bold">
                    {formatPLN(result.totalCost)}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs text-cream/60 pt-2 border-t border-cream/10">
                  <span>Średni koszt na 1 gościa:</span>
                  <span className="text-cream font-semibold">
                    ~{formatPLN(result.averageCostPerGuest)} / os.
                  </span>
                </div>
              </div>

              {/* CTAs */}
              <div className="space-y-3">
                {/* 1-Click WhatsApp CTA */}
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 px-6 bg-[#25D366] hover:bg-[#20ba59] text-white font-medium rounded-sm uppercase tracking-wider text-xs flex items-center justify-center gap-2.5 transition-all shadow-lg hover:shadow-green-500/20 cursor-pointer font-sans"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.301-.15-1.782-.879-2.058-.98-.276-.1-.477-.15-.678.15-.2.301-.778.98-.954 1.18-.176.2-.352.226-.653.076-.301-.15-1.272-.469-2.423-1.496-.897-.799-1.503-1.786-1.679-2.087-.176-.301-.019-.464.132-.614.136-.135.301-.352.452-.528.15-.176.2-.301.3-.502.1-.2.05-.376-.025-.527-.075-.15-.678-1.634-.929-2.239-.244-.59-.492-.51-.678-.52-.176-.009-.377-.009-.578-.009s-.527.075-.803.376c-.276.301-1.054 1.03-1.054 2.511 0 1.482 1.079 2.911 1.23 3.112.15.2 2.124 3.244 5.147 4.549.719.311 1.28.497 1.718.636.722.23 1.378.197 1.898.12.579-.086 1.782-.728 2.033-1.431.251-.703.251-1.305.176-1.431-.075-.126-.276-.201-.577-.351zM12.042 21.942h-.008a9.92 9.92 0 01-5.06-1.385l-.363-.215-3.76.986 1.003-3.665-.236-.376a9.927 9.927 0 01-1.523-5.267c0-5.485 4.463-9.948 9.953-9.948 2.656 0 5.154 1.035 7.03 2.911a9.902 9.902 0 012.909 7.032c0 5.487-4.464 9.952-9.953 9.952zM12.042 0C5.398 0 0 5.398 0 12.042c0 2.122.554 4.192 1.608 6.016L0 24l6.13-1.608a12.003 12.003 0 005.912 1.55h.005c6.643 0 12.042-5.399 12.042-12.042C24.089 5.398 18.686 0 12.042 0z"/>
                  </svg>
                  <span>Zapytaj o ten termin na WhatsApp</span>
                </a>

                {/* Form Autofill CTA */}
                <button
                  type="button"
                  onClick={handleTransferToForm}
                  className="w-full py-4 px-6 bg-charcoal border border-gold text-gold hover:bg-gold hover:text-charcoal font-medium rounded-sm uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                    <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>
                  </svg>
                  <span>Przenieś kalkulację do formularza</span>
                </button>

                {/* Direct phone call */}
                <div className="text-center pt-2">
                  <a
                    href="tel:+48509114524"
                    className="text-xs text-cream/70 hover:text-gold transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>📞 Lub zadzwoń bezpośrednio:</span>
                    <strong className="text-gold">509 114 524</strong>
                  </a>
                </div>
              </div>

              <p className="text-[10px] text-cream/40 text-center mt-6 leading-normal">
                * Przedstawiona kalkulacja ma charakter poglądowy i nie stanowi oferty handlowej w rozumieniu Kodeksu Cywilnego. Dokładny kosztorys ustalamy podczas indywidualnego spotkania.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
