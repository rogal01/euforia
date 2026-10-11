"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X, Calendar, Sparkles } from "lucide-react";
import AmbienceSwitcher from "./AmbienceSwitcher";

const navLinks = [
  { href: "/", label: "Start" },
  { href: "/wesela", label: "Wesela" },
  { href: "/przyjecia", label: "Przyjęcia" },
  { href: "/galeria", label: "Galeria" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function FloatingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 px-4 sm:px-6 lg:px-12"
            : "py-5 px-6 lg:px-12"
        }`}
      >
        <div
          className={`max-w-7xl mx-auto rounded-full transition-all duration-500 flex items-center justify-between px-6 sm:px-8 h-16 ${
            scrolled
              ? "bg-[#1c1917]/85 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.37),inset_0_1px_0_rgba(255,255,255,0.1)] text-cream"
              : "bg-charcoal/30 backdrop-blur-md border border-white/10 text-cream"
          }`}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group"
          >
            <span className="font-display text-2xl tracking-wider italic text-cream group-hover:text-gold transition-colors">
              Euforia
            </span>
            <span className="hidden sm:inline text-[9px] uppercase tracking-[0.3em] text-gold/80 font-mono border-l border-gold/30 pl-3">
              Sala Bankietowa
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs font-medium uppercase tracking-[0.2em] relative transition-colors py-1 ${
                    isActive ? "text-gold font-semibold" : "text-cream/80 hover:text-gold"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavUnderline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gold rounded-full"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Stack */}
          <div className="hidden lg:flex items-center gap-5">
            <AmbienceSwitcher variant="inline" />

            <a
              href="tel:+48509114524"
              className="text-cream/70 hover:text-gold transition-colors flex items-center gap-1.5 text-xs font-mono"
              title="Zadzwoń do nas"
            >
              <Phone className="w-3.5 h-3.5 text-gold" />
              <span>509 114 524</span>
            </a>

            <Link
              href="/kontakt"
              className="px-5 py-2.5 bg-gold hover:bg-gold-light text-charcoal font-semibold text-xs uppercase tracking-wider rounded-full transition-all shadow-md hover:shadow-gold/20 flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Rezerwacja</span>
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-3 lg:hidden">
            <AmbienceSwitcher variant="inline" />

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Zamknij menu" : "Otwórz menu"}
              className="p-2 rounded-full bg-cream/10 border border-cream/20 text-cream hover:text-gold transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer with Spring Physics */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: "spring", stiffness: 120, damping: 18 }}
            className="fixed inset-x-4 top-24 z-40 lg:hidden bg-charcoal/95 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-2xl text-cream overflow-hidden"
          >
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`py-3 px-4 rounded-lg text-sm uppercase tracking-wider transition-colors flex items-center justify-between ${
                      isActive
                        ? "bg-gold/15 text-gold font-bold border border-gold/30"
                        : "text-cream/80 hover:bg-cream/5 hover:text-gold"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <Sparkles className="w-4 h-4 text-gold" />}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-6 pt-6 border-t border-cream/10 flex flex-col gap-3">
              <a
                href="tel:+48509114524"
                className="py-3 px-4 rounded-lg bg-charcoal-light border border-cream/10 text-xs font-mono text-cream flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-gold" />
                <span>Zadzwoń: 509 114 524</span>
              </a>

              <Link
                href="/kontakt"
                onClick={() => setMobileOpen(false)}
                className="py-3.5 px-4 rounded-lg bg-gold text-charcoal font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 text-center"
              >
                <Calendar className="w-4 h-4" />
                <span>Zapytaj o wolny termin</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
