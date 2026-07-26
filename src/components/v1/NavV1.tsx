"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/v1", label: "Start" },
  { href: "/v1/wesela", label: "Wesela" },
  { href: "/v1/przyjecia", label: "Przyjęcia" },
  { href: "/v1/galeria", label: "Galeria" },
  { href: "/v1/kontakt", label: "Kontakt" },
];

export default function NavV1() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock background scroll while mobile drawer is open
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isDarkHero = pathname !== "/v1";
  const isLightText = isDarkHero && !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#faf8f4]/85 backdrop-blur-xl border-b border-[#1c1a18]/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16 h-20 flex items-center justify-between">
        <Link
          href="/v1"
          className="flex items-baseline gap-2 group"
          onClick={() => setOpen(false)}
        >
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#8a6f3a] font-medium">
            Salon
          </span>
          <span className={`font-[Playfair_Display] text-2xl tracking-tight transition-colors duration-500 ${isLightText ? "text-[#f5f0e8]" : "text-[#1c1a18]"}`}>
            Euforia<span className="text-[#d4af6a]">.</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-12">
          {links.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-xs uppercase tracking-[0.25em] transition-colors duration-500 relative group ${isLightText ? "text-[#f5f0e8]/70 hover:text-[#f5f0e8]" : "text-[#1c1a18]/70 hover:text-[#1c1a18]"}`}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <span className="text-[#8a6f3a]/60 mr-2 font-mono text-[10px]">
                0{i + 1}
              </span>
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#d4af6a] group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          <a
            href="https://www.facebook.com/salabankietowaeuforia"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className={`transition-colors duration-500 ${isLightText ? "text-[#f5f0e8]/40 hover:text-[#d4af6a]" : "text-[#1c1a18]/40 hover:text-[#d4af6a]"}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
          <a
            href="https://www.instagram.com/salabankietowaeuforia"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className={`transition-colors duration-500 ${isLightText ? "text-[#f5f0e8]/40 hover:text-[#d4af6a]" : "text-[#1c1a18]/40 hover:text-[#d4af6a]"}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
            </svg>
          </a>
          <Link
            href="/v1/kontakt"
            className={`text-xs uppercase tracking-[0.25em] border-b border-[#d4af6a] pb-1 hover:text-[#d4af6a] transition-colors duration-500 ${isLightText ? "text-[#f5f0e8]" : "text-[#1c1a18]"}`}
          >
            Zarezerwuj termin
          </Link>
        </div>

        <button
          aria-label={open ? "Zamknij menu" : "Otwórz menu"}
          aria-expanded={open}
          aria-controls="nav-v1-drawer"
          className={`lg:hidden p-2 transition-colors duration-500 ${isLightText ? "text-[#f5f0e8]" : "text-[#1c1a18]"}`}
          onClick={() => setOpen((o) => !o)}
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span
              className={`h-px bg-current transition-all ${
                open ? "rotate-45 translate-y-2.5" : ""
              }`}
            />
            <span
              className={`h-px bg-current transition-all ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-px bg-current transition-all ${
                open ? "-rotate-45 -translate-y-2.5" : ""
              }`}
            />
          </div>
        </button>
      </div>

      <div
        id="nav-v1-drawer"
        className={`lg:hidden fixed inset-x-0 top-20 bg-[#faf8f4]/95 backdrop-blur-xl border-b border-[#1c1a18]/5 transition-all duration-300 overflow-hidden ${
          open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <nav aria-label="Menu mobilne">
          <ul className="flex flex-col py-6 px-8 gap-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-[#1c1a18]/80 hover:text-[#d4af6a] text-sm uppercase tracking-[0.25em] border-b border-[#1c1a18]/5"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
