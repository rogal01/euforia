import Link from "next/link";
import ThemeSwitcher from "@/components/ThemeSwitcher";

export default function FooterV1() {
  return (
    <footer className="bg-[#0c0a08] text-[#f5f0e8] py-24 px-8 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-5">
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#8a6f3a] font-medium mb-3">
              Salon Euforia
            </p>
            <p className="font-[Playfair_Display] text-5xl md:text-6xl leading-[0.9] mb-8">
              Celebracja
              <br />
              <em className="text-[#d4af6a] italic">jako sztuka.</em>
            </p>
            <p className="text-[#f5f0e8]/50 text-sm leading-relaxed max-w-md">
              Ponikiew Duża, trasa Ostrów – Różan. Otwieramy nasze wnętrza od 15 lat.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#8a6f3a] font-medium mb-6">
              Nawigacja
            </p>
            <ul className="space-y-3">
              {[
                { href: "/v1", label: "Start" },
                { href: "/v1/wesela", label: "Wesela" },
                { href: "/v1/przyjecia", label: "Przyjęcia" },
                { href: "/v1/galeria", label: "Galeria" },
                { href: "/v1/kontakt", label: "Kontakt" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-[#f5f0e8]/60 hover:text-[#d4af6a] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#8a6f3a] font-medium mb-6">
              Kontakt
            </p>
            <ul className="space-y-4 text-sm text-[#f5f0e8]/60">
              <li>
                <a href="tel:+48509114524" className="block hover:text-[#d4af6a] text-2xl font-[Playfair_Display] italic mb-1">
                  509 114 524
                </a>
                <a href="tel:+48509153720" className="hover:text-[#d4af6a] text-base">
                  509 153 720
                </a>
              </li>
              <li>
                <a
                  href="mailto:biuro@salabankietowaeuforia.pl"
                  className="hover:text-[#d4af6a] transition-colors break-all"
                >
                  biuro@salabankietowaeuforia.pl
                </a>
              </li>
              <li className="pt-3 flex gap-4">
                <a
                  href="https://www.facebook.com/salabankietowaeuforia"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="hover:text-[#d4af6a] transition-colors"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/salabankietowaeuforia"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-[#d4af6a] transition-colors"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <ThemeSwitcher />

        <div className="border-t border-[#f5f0e8]/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-[#f5f0e8]/30">
          <p>© {new Date().getFullYear()} Salon Euforia</p>
          <p>Wszelkie prawa zastrzeżone</p>
        </div>
      </div>
    </footer>
  );
}
