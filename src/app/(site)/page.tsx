import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title:
    "Sala Bankietowa Euforia | Wesela, Przyjęcia, Bankiety — Ponikiew Duża",
  description:
    "Sala Bankietowa Euforia w Ponikiew Dużej — eleganckie wesela, przyjęcia, chrzciny, bankiety i uroczystości rodzinne. Nowoczesne wnętrze, niepowtarzalny klimat, ogród.",
  path: "/",
  keywords: [
    "sala bankietowa",
    "wesele",
    "przyjęcie",
    "bankiet",
    "Ponikiew Duża",
    "Ostrołęka",
    "Ostrów Mazowiecka",
    "Mazowsze",
  ],
});

export default function Home() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-charcoal">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-35 scale-105 transition-transform duration-[10s]"
            style={{
              backgroundImage: "url('/drone_shot.jpg')",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 30% 60%, rgba(201,168,76,0.1) 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(201,168,76,0.06) 0%, transparent 50%), linear-gradient(180deg, rgba(28,25,23,0.4) 0%, rgba(28,25,23,0.65) 40%, rgba(28,25,23,0.9) 100%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(201,168,76,0.02) 0px, rgba(201,168,76,0.02) 1px, transparent 1px, transparent 40px)",
            }}
          />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p className="text-gold text-sm uppercase tracking-[0.3em] mb-6 animate-fade-in font-medium">
            Ponikiew Duża · woj. mazowieckie
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-cream leading-none mb-6 animate-fade-up">
            Miejsce, gdzie{" "}
            <em className="text-gold italic">celebracja</em>
            <br />
            staje się sztuką
          </h1>
          <div className="gold-divider mx-auto mb-8 animate-fade-up delay-200" />
          <p className="text-cream/70 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10 animate-fade-up delay-300">
            Elegancka sala bankietowa na wesela, przyjęcia i uroczystości.
            Nowoczesne wnętrze, niepowtarzalny klimat i pełna obsługa w sercu
            Mazowsza.
          </p>
          <div className="flex justify-center animate-fade-up delay-400">
            <Link
              href="/kontakt"
              className="px-10 py-5 bg-gold text-charcoal font-medium uppercase tracking-[0.2em] text-xs hover:bg-gold-light transition-colors"
            >
              Zapytaj o wolny termin
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-cream/40">
            <path d="M12 5v14M5 12l7 7 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </section>

      {/* ── EDITORIAL QUOTE BAR ── */}
      <section className="bg-charcoal py-16 px-6 lg:px-12 text-center border-y border-gold/20">
        <div className="max-w-3xl mx-auto">
          <p className="font-display text-xl md:text-2xl italic text-gold leading-relaxed">
            „Wielkie chwile wymagają spokoju, elegancji i dbałości o każdy najmniejszy szczegół. Od piętnastu lat otwieramy drzwi naszej sali dla rodzin z całego Mazowsza.”
          </p>
        </div>
      </section>

      {/* ── O NAS ── */}
      <section className="py-28 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">
              O nas
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-charcoal leading-tight mb-6">
              Niepowtarzalne chwile
              <br />
              <em className="text-gold">w wyjątkowym miejscu</em>
            </h2>
            <div className="gold-divider mb-8" />
            <p className="text-warm-gray leading-relaxed mb-6">
              Sala Bankietowa Euforia to miejsce stworzone z myślą o najważniejszych
              momentach w życiu. Eleganckie wnętrze, starannie dobrane oświetlenie,
              przestronny ogród oraz pełne zaangażowanie zespołu sprawiają, że każda
              uroczystość staje się niezapomnianym przeżyciem.
            </p>
            <p className="text-warm-gray leading-relaxed mb-10">
              Organizujemy wesela, przyjęcia komunijne, chrzciny, bankiety firmowe
              oraz urodzinowe. Nasza sala w Ponikiew Dużej — tuż przy trasie Ostrów –
              Różan — to idealna lokalizacja dla gości z całego Mazowsza.
            </p>
            <Link
              href="/kontakt"
              className="inline-flex items-center gap-3 text-charcoal font-medium group"
            >
              <span className="border-b-2 border-gold pb-0.5 uppercase text-xs tracking-widest group-hover:text-gold transition-colors">
                Skontaktuj się z nami
              </span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-gold group-hover:translate-x-1 transition-transform">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>

          {/* Visual placeholder — 3 elegant image slots */}
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 aspect-[16/9] rounded-sm overflow-hidden bg-charcoal/5 border border-charcoal/10">
              <div
                className="w-full h-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #292524 0%, #1c1917 100%)",
                }}
              >
                <div className="text-center text-cream/30">
                  <p className="text-xs uppercase tracking-[0.3em] font-medium text-gold/60 mb-1">
                    01 · Przestrzeń
                  </p>
                  <p className="font-display italic text-lg text-cream/70">
                    Sala Główna (do 300 osób)
                  </p>
                </div>
              </div>
            </div>
            <div className="aspect-square rounded-sm overflow-hidden border border-charcoal/10 flex items-center justify-center p-4 text-center" style={{ background: "linear-gradient(135deg, #faf8f4 0%, #f0ebe1 100%)" }}>
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-gold font-medium mb-1">02 · Ogród</p>
                <p className="font-display italic text-sm text-charcoal/80">Plenerowa Scena</p>
              </div>
            </div>
            <div className="aspect-square rounded-sm overflow-hidden border border-charcoal/10 flex items-center justify-center p-4 text-center" style={{ background: "linear-gradient(135deg, #faf8f4 0%, #f0ebe1 100%)" }}>
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-gold font-medium mb-1">03 · Kuchnia</p>
                <p className="font-display italic text-sm text-charcoal/80">Autorskie Menu</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── USŁUGI ── */}
      <section className="py-28 px-6 lg:px-12 bg-charcoal/3 border-t border-charcoal/10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">
              Zakres oferty
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-charcoal">
              Oferta dopracowana
              <br />
              <em className="text-gold">w każdym wymiarze</em>
            </h2>
          </div>

          <div className="divide-y divide-charcoal/10 border-t border-b border-charcoal/10">
            {[
              {
                num: "01",
                title: "Wesela i Przyjęcia Ślubne",
                desc: "Kompleksowa organizacja uroczystości ślubnych — oprawa dekoratorska, własny catering, scenografia oświetleniowa oraz koordynacja dnia ślubu.",
              },
              {
                num: "02",
                title: "Uroczystości Rodzinne",
                desc: "Przyjęcia komunijne, chrzciny, jubileusze i rocznice. Kameralny klimat, menu dostosowane do preferencji i spersonalizowana obsługa.",
              },
              {
                num: "03",
                title: "Ogród i Ceremonie Plenerowe",
                desc: "Zielona przestrzeń o powierzchni 700 m² dedykowana ceremoniom zaślubin na świeżym powietrzu oraz sesjom zdjęciowym.",
              },
            ].map((s) => (
              <div
                key={s.title}
                className="py-10 grid md:grid-cols-12 gap-6 items-baseline group hover:bg-gold/5 transition-colors px-4 -mx-4"
              >
                <span className="md:col-span-1 font-mono text-xs text-gold tracking-widest">{s.num}</span>
                <h3 className="md:col-span-4 font-display text-2xl md:text-3xl text-charcoal group-hover:text-gold transition-colors">{s.title}</h3>
                <p className="md:col-span-7 text-warm-gray text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DLACZEGO MY ── */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">
              Dlaczego Euforia
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-charcoal">
              Trzy rzeczy, które nas wyróżniają
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                num: "01",
                title: "Niepowtarzalny klimat",
                desc: "Harmonia elegancji i ciepła. Każdy detal — od oświetlenia po zapach kwiatów — tworzy atmosferę, którą goście zapamiętują na lata.",
              },
              {
                num: "02",
                title: "Nowoczesne oświetlenie",
                desc: "Profesjonalne systemy oświetlenia LED i dekoracyjnego pozwalają stworzyć nastrojowe światło na każdą okazję — od romantycznej kolacji po wielką galę.",
              },
              {
                num: "03",
                title: "Pełna organizacja",
                desc: "Od pierwszego spotkania do ostatniego tańca — jesteśmy przy Tobie na każdym etapie. Znamy się na tym od 15 lat.",
              },
            ].map((f) => (
              <div key={f.num} className="relative pl-12">
                <span className="absolute left-0 top-0 font-display text-6xl text-gold/20 leading-none select-none">
                  {f.num}
                </span>
                <h3 className="font-display text-2xl text-charcoal mb-4 pt-4">{f.title}</h3>
                <p className="text-warm-gray text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALERIA TEASER ── */}
      <section className="py-24 px-6 lg:px-12 bg-charcoal text-cream">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">
                Galeria
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-cream">
                Zobacz nasze
                <br />
                <em className="text-gold">wnętrza i realizacje</em>
              </h2>
            </div>
            <Link
              href="/galeria"
              className="shrink-0 inline-flex items-center gap-3 border border-cream/30 px-6 py-3 text-sm uppercase tracking-wider text-cream hover:border-gold hover:text-gold transition-colors"
            >
              Zobacz wszystkie zdjęcia
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-gold">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div
                key={i}
                className={`gallery-img aspect-square rounded-sm overflow-hidden bg-charcoal/40 flex items-center justify-center ${
                  i === 0 ? "col-span-2 row-span-2" : ""
                }`}
                style={{
                  background: `linear-gradient(135deg, hsl(36, ${20 + (i * 3)}%, ${12 + i * 2}%) 0%, hsl(36, 15%, ${8 + i}%) 100%)`,
                }}
              >
                <span className="text-cream/10 text-3xl font-display">Euforia</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAPA ── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-8">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">
              Lokalizacja
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-charcoal">
              Znajdziesz nas w Ponikiew Dużej
            </h2>
            <p className="text-warm-gray mt-3 text-sm">
              Trasa Ostrów – Różan, zjazd w kierunku Ostrołęki — 200 m po lewej
            </p>
          </div>
        </div>
        <div className="w-full h-[400px] bg-charcoal/5">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2395.2!2d21.8!3d52.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTLCsDU0JzAwLjAiTiAyMcKwNDgnMDAuMCJF!5e0!3m2!1spl!2spl!4v1"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Lokalizacja Sala Bankietowa Euforia"
          />
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6 lg:px-12 bg-charcoal text-cream text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.3em] text-gold font-medium mb-6">
            Zarezerwuj termin
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-cream leading-tight mb-6">
            Każda wielka chwila
            <br />
            <em className="text-gold">zaczyna się od rozmowy</em>
          </h2>
          <p className="text-cream/60 mb-10 leading-relaxed">
            Skontaktuj się z nami już dziś. Opowiemy o dostępnych terminach,
            przedstawimy ofertę i pomożemy zaplanować idealny dzień.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/kontakt"
              className="px-8 py-4 bg-gold text-charcoal font-medium uppercase tracking-wider text-sm hover:bg-gold-light transition-colors"
            >
              Napisz do nas
            </Link>
            <a
              href="tel:+48509114524"
              className="px-8 py-4 border border-cream/30 text-cream font-medium uppercase tracking-wider text-sm hover:border-gold hover:text-gold transition-colors"
            >
              Zadzwoń: 509 114 524
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
