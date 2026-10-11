"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, ExternalLink, ShieldCheck } from "lucide-react";
import ThemeSwitcher from "@/components/ThemeSwitcher";

export default function Footer() {
  const handleOpenCookieSettings = (e: React.MouseEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("euforia_open_cookie_settings"));
    }
  };

  return (
    <footer className="bg-charcoal text-cream/80 border-t border-cream/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Col 1: Brand & Philosophy */}
        <div className="space-y-4 md:col-span-1">
          <div>
            <p className="font-display text-3xl italic text-cream font-bold mb-1">Euforia</p>
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-mono">Sala Bankietowa</p>
          </div>
          <p className="text-xs leading-relaxed text-cream/60">
            Przestrzeń stworzona do celebrowania najważniejszych momentów w życiu. Klimatyzowana sala 350 m², ogród 700 m² i autorska kuchnia w Ponikiew Dużej.
          </p>
          <div className="pt-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-gold/80 bg-charcoal-light px-3 py-1.5 rounded border border-gold/20">
              <ShieldCheck className="w-3.5 h-3.5 text-gold" />
              <span>Gwarancja 1 wesela w danym terminie</span>
            </span>
          </div>
        </div>

        {/* Col 2: Navigation Links */}
        <div>
          <p className="text-xs uppercase tracking-widest text-gold mb-6 font-semibold">
            Nawigacja
          </p>
          <ul className="space-y-3">
            {[
              { href: "/", label: "Start" },
              { href: "/wesela", label: "Wesela i Śluby Plenerowe" },
              { href: "/przyjecia", label: "Przyjęcia & Jubileusze" },
              { href: "/galeria", label: "Galeria Wnętrz i Ogrodu" },
              { href: "/kontakt", label: "Kontakt & Wolne Terminy" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-xs uppercase tracking-wider text-cream/70 hover:text-gold transition-colors block py-0.5"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Contact Details */}
        <div>
          <p className="text-xs uppercase tracking-widest text-gold mb-6 font-semibold">
            Kontakt & Lokalizacja
          </p>
          <ul className="space-y-4 text-xs text-cream/70">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <span>Ponikiew Duża, gmina Różan<br />woj. mazowieckie (trasa Ostrów – Różan)</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-gold shrink-0" />
              <div className="flex items-center gap-2">
                <a href="tel:+48509114524" className="hover:text-gold transition-colors font-mono">
                  509 114 524
                </a>
                <span className="text-cream/30">/</span>
                <a href="tel:+48509153720" className="hover:text-gold transition-colors font-mono">
                  509 153 720
                </a>
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-gold shrink-0" />
              <a
                href="mailto:biuro@salabankietowaeuforia.pl"
                className="hover:text-gold transition-colors break-all font-mono"
              >
                biuro@salabankietowaeuforia.pl
              </a>
            </li>
          </ul>
        </div>

        {/* Col 4: Social & Compliance */}
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-widest text-gold mb-4 font-semibold">
            Social Media & RODO
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://www.facebook.com/salabankietowaeuforia"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Sala Bankietowa Euforia"
              className="p-2.5 rounded-full bg-charcoal-light border border-cream/20 text-cream hover:border-gold hover:text-gold transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a
              href="https://www.instagram.com/salabankietowaeuforia"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Sala Bankietowa Euforia"
              className="p-2.5 rounded-full bg-charcoal-light border border-cream/20 text-cream hover:border-gold hover:text-gold transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleOpenCookieSettings}
              className="text-xs text-gold/80 hover:text-gold underline underline-offset-4 transition-colors cursor-pointer block"
            >
              Ustawienia Cookies & RODO
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar with Rogal Studio Watermark */}
      <div className="border-t border-cream/10 bg-charcoal-light/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-6">
          <ThemeSwitcher />
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-cream/50">
          <p>
            © {new Date().getFullYear()} Sala Bankietowa Euforia. Wszelkie prawa zastrzeżone.
          </p>

          {/* Rogal Studio Signature Watermark */}
          <div className="flex items-center gap-2">
            <a
              href="https://rogalstudio.pl"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold/90 hover:text-gold font-medium tracking-wide transition-colors inline-flex items-center gap-1 group"
            >
              <span>Wykonanie & Architektura Kodu: Rogal Studio</span>
              <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
