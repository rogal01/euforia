"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Cookie, Settings2, X, Check, Lock, BarChart3, Sliders } from "lucide-react";

export interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  functional: boolean;
  timestamp: string;
}

const STORAGE_KEY = "euforia_cookie_consent_v1";

export default function CookieBanner() {
  const [visible, setVisible] = useState<boolean>(false);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [preferences, setPreferences] = useState<{
    analytics: boolean;
    functional: boolean;
  }>({
    analytics: true,
    functional: true,
  });

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        // Small delay to prevent layout pop on immediate paint
        const timer = setTimeout(() => setVisible(true), 800);
        return () => clearTimeout(timer);
      }
    } catch {
      // Storage access may be restricted
    }
  }, []);

  // Listen for footer trigger or global trigger to reopen cookie settings
  useEffect(() => {
    const handleOpenSettings = () => {
      setModalOpen(true);
    };

    window.addEventListener("euforia_open_cookie_settings", handleOpenSettings);
    // Also attach to window object for convenient manual calls
    (window as unknown as { openEuforiaCookieSettings?: () => void }).openEuforiaCookieSettings = handleOpenSettings;

    return () => {
      window.removeEventListener("euforia_open_cookie_settings", handleOpenSettings);
    };
  }, []);

  const savePreferences = (analytics: boolean, functional: boolean) => {
    const data: CookiePreferences = {
      necessary: true,
      analytics,
      functional,
      timestamp: new Date().toISOString(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error("Could not save cookie consent:", e);
    }

    setVisible(false);
    setModalOpen(false);
  };

  const handleAcceptAll = () => {
    savePreferences(true, true);
  };

  const handleRejectNonEssential = () => {
    savePreferences(false, false);
  };

  const handleSaveCustom = () => {
    savePreferences(preferences.analytics, preferences.functional);
  };

  return (
    <>
      {/* ── 1. BOTTOM FLOATING CONSENT BANNER ── */}
      <AnimatePresence>
        {visible && !modalOpen && (
          <motion.aside
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            className="fixed bottom-4 inset-x-4 sm:left-6 sm:right-auto sm:max-w-xl z-[90] bg-charcoal/95 text-cream border border-gold/30 rounded-lg p-6 shadow-2xl backdrop-blur-xl"
            role="region"
            aria-label="Zgoda na pliki cookies"
          >
            <div className="flex items-start gap-3.5 mb-4">
              <div className="p-2 rounded-full bg-gold/15 text-gold shrink-0 mt-0.5">
                <Cookie className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-lg text-cream font-bold leading-tight">
                  Prywatność i Pliki Cookies
                </h3>
                <p className="text-xs text-cream/75 leading-relaxed mt-1">
                  Szanujemy Twoją prywatność. Wykorzystujemy pliki cookies, aby zapewnić prawidłowe działanie kalkulatora wyceny, zapamiętać Twoje preferencje oraz analizować ruch na stronie zgodnie z RODO i wytycznymi UODO.
                </p>
              </div>
            </div>

            {/* Equal weight action buttons - STRICT ZERO DARK PATTERNS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
              {/* Tylko Niezbędne */}
              <button
                type="button"
                onClick={handleRejectNonEssential}
                className="py-3 px-3.5 bg-charcoal-light hover:bg-charcoal border border-cream/30 hover:border-cream text-cream text-xs uppercase tracking-wider font-medium rounded transition-colors text-center cursor-pointer"
              >
                Tylko Niezbędne
              </button>

              {/* Ustawienia / Dostosuj */}
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="py-3 px-3.5 bg-charcoal-light hover:bg-charcoal border border-gold/40 hover:border-gold text-gold text-xs uppercase tracking-wider font-medium rounded transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Settings2 className="w-3.5 h-3.5" />
                <span>Dostosuj</span>
              </button>

              {/* Zaakceptuj Wszystkie */}
              <button
                type="button"
                onClick={handleAcceptAll}
                className="py-3 px-3.5 bg-gold hover:bg-gold-light border border-gold text-charcoal text-xs uppercase tracking-wider font-semibold rounded transition-colors text-center shadow-md cursor-pointer"
              >
                Zaakceptuj Wszystkie
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* ── 2. GRANULAR PREFERENCES MODAL ── */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-charcoal text-cream border border-gold/40 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-6"
              role="dialog"
              aria-modal="true"
              aria-labelledby="cookie-modal-title"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-cream/15 pb-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-6 h-6 text-gold" />
                  <div>
                    <h3 id="cookie-modal-title" className="font-display text-2xl text-cream font-bold">
                      Centrum Preferencji Prywatności
                    </h3>
                    <p className="text-xs text-gold/80">Sala Bankietowa Euforia · RODO</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="p-2 rounded hover:bg-cream/10 text-cream/70 hover:text-cream transition-colors cursor-pointer"
                  aria-label="Zamknij"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Granular Categories */}
              <div className="space-y-4">
                {/* 1. Niezbędne (Zawsze aktywne) */}
                <div className="p-4 rounded bg-charcoal-light border border-cream/10 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-emerald-400" />
                      <h4 className="font-bold text-sm text-cream">1. Niezbędne Pliki Cookies</h4>
                      <span className="bg-emerald-950 text-emerald-300 text-[10px] uppercase font-semibold px-2 py-0.5 rounded border border-emerald-500/30">
                        Zawsze Aktywne
                      </span>
                    </div>
                    <p className="text-xs text-cream/70 leading-relaxed">
                      Wymagane do prawidłowego renderowania interfejsu, bezpieczeństwa sesji, ochrony formularzy przed spamem oraz zapamiętania wyboru zgód cookies. Nie mogą być wyłączone.
                    </p>
                  </div>
                </div>

                {/* 2. Analityczne */}
                <div className="p-4 rounded bg-charcoal-light border border-cream/10 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-gold" />
                      <h4 className="font-bold text-sm text-cream">2. Analityka & Statystyki</h4>
                    </div>
                    <p className="text-xs text-cream/70 leading-relaxed">
                      Pozwalają mierzyć liczbę odwiedzin, źródła ruchu i wydajność podstron, co umożliwia nam optymalizację czasu ładowania witryny. Dane są w 100% zanonimizowane.
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
                    <input
                      type="checkbox"
                      checked={preferences.analytics}
                      onChange={(e) =>
                        setPreferences((prev) => ({ ...prev, analytics: e.target.checked }))
                      }
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-charcoal peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gold border border-cream/20" />
                  </label>
                </div>

                {/* 3. Funkcjonalne */}
                <div className="p-4 rounded bg-charcoal-light border border-cream/10 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-gold" />
                      <h4 className="font-bold text-sm text-cream">3. Preferencje & Funkcjonalność</h4>
                    </div>
                    <p className="text-xs text-cream/70 leading-relaxed">
                      Umożliwiają zapamiętywanie stanu interaktywnego kalkulatora wyceny przyjęcia, wyboru oświetlenia sali (Dzień/Noc) oraz wybranego układu stołów.
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
                    <input
                      type="checkbox"
                      checked={preferences.functional}
                      onChange={(e) =>
                        setPreferences((prev) => ({ ...prev, functional: e.target.checked }))
                      }
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-charcoal peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gold border border-cream/20" />
                  </label>
                </div>
              </div>

              {/* Legal RODO Info */}
              <div className="text-[11px] text-cream/60 leading-relaxed bg-charcoal/50 p-3.5 rounded border border-cream/10 space-y-1.5">
                <p>
                  <strong>Administrator danych:</strong> Sala Bankietowa Euforia, Ponikiew Duża, gmina Różan, woj. mazowieckie.
                </p>
                <p>
                  Podstawa prawna przetwarzania: art. 6 ust. 1 lit. a i f RODO. Przysługuje Ci prawo do cofnięcia zgody w dowolnym momencie za pomocą linku <em>„Ustawienia Cookies”</em> w stopce strony.
                </p>
              </div>

              {/* Modal Buttons */}
              <div className="flex flex-col sm:flex-row justify-end gap-3 pt-2 border-t border-cream/10">
                <button
                  type="button"
                  onClick={handleRejectNonEssential}
                  className="py-3 px-5 border border-cream/30 hover:border-cream text-cream text-xs uppercase tracking-wider font-medium rounded transition-colors cursor-pointer"
                >
                  Tylko Niezbędne
                </button>
                <button
                  type="button"
                  onClick={handleSaveCustom}
                  className="py-3 px-5 bg-charcoal-light border border-gold text-gold hover:bg-gold hover:text-charcoal text-xs uppercase tracking-wider font-semibold rounded transition-colors cursor-pointer"
                >
                  Zapisz Wybór
                </button>
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="py-3 px-5 bg-gold hover:bg-gold-light text-charcoal text-xs uppercase tracking-wider font-bold rounded transition-colors shadow-md cursor-pointer"
                >
                  Zaakceptuj Wszystkie
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
