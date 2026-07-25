import Link from "next/link";
import Reveal, { RevealGroup } from "@/components/v2/Reveal";
import V2Shell from "@/components/v2/V2Shell";
import CinemaImage from "@/components/v2/CinemaImage";
import { buildMetadata } from "@/lib/seo";
import { placeholder, PLACEHOLDER_SEEDS } from "@/lib/placeholder";

export const metadata = buildMetadata({
  title: "Sala Bankietowa Euforia — Wesela i uroczystości w Ponikiew Dużej",
  description:
    "Elegancka sala bankietowa w Ponikiew Dużej, woj. mazowieckie. Wesela do 300 osób, przyjęcia okolicznościowe, konferencje i bankiety firmowe. Ogród, własna kuchnia, 15 lat doświadczenia.",
  path: "/v2",
  keywords: [
    "sala bankietowa Ponikiew Duża",
    "wesele Mazowsze",
    "przyjęcia okolicznościowe",
    "sala konferencyjna",
    "sala weselna",
  ],
});

const services = [
  { num: "01", title: "Wesela", desc: "Kompleksowa organizacja wesela na miarę Twoich marzeń. Sala na 300 osób, ogród, własna kuchnia.", href: "/v2/wesela", seed: PLACEHOLDER_SEEDS.hero },
  { num: "02", title: "Przyjęcia", desc: "Komunie, chrzciny, urodziny, rocznice — z pełną obsługą i elegancką oprawą.", href: "/v2/przyjecia", seed: PLACEHOLDER_SEEDS.table },
  { num: "03", title: "Konferencje", desc: "Nowoczesna sala konferencyjna z pełnym wyposażeniem AV. Idealna na bankiety firmowe.", href: "/v2/sala-konferencyjna", seed: PLACEHOLDER_SEEDS.conf },
  { num: "04", title: "Galeria", desc: "Zobacz nasze wnętrza, ogród i dotychczasowe realizacje — każde z tych zdjęć to historia.", href: "/v2/galeria", seed: PLACEHOLDER_SEEDS.detail },
];

const features = [
  { num: "01", title: "Niepowtarzalny klimat", desc: "Harmonia elegancji i ciepła. Każdy detal — od oświetlenia po zapach kwiatów — buduje atmosferę, którą goście zapamiętają na lata.", seed: PLACEHOLDER_SEEDS.ceremony },
  { num: "02", title: "Nowoczesne oświetlenie", desc: "Profesjonalne systemy LED i dekoracyjnego światła pozwalają stworzyć nastrojowe wnętrze na każdą okazję — od romantycznej kolacji po wielką galę.", seed: PLACEHOLDER_SEEDS.gala },
  { num: "03", title: "Pełna organizacja", desc: "Od pierwszego spotkania do ostatniego tańca — jesteśmy przy Tobie na każdym etapie. Znamy się na tym od 15 lat.", seed: PLACEHOLDER_SEEDS.detail },
];

const CSS_VAR = (v: string) => ({ ["--v2-delay" as string]: v } as React.CSSProperties);

export default function V2Home() {
  return (
    <V2Shell>
      <>
      {/* ── HERO — ken-burns image + mask-reveal title + staggered CTAs ── */}
      <section className="relative min-h-screen flex items-center px-8 lg:px-16 pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0 v2-kenburns">
          <CinemaImage
            alt="Sala główna Euforii w świetle wieczornym"
            src={placeholder(PLACEHOLDER_SEEDS.hero, 1920, 1280)}
            fill
            className="!opacity-50"
            wrapperClassName="absolute inset-0 !block"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0c0a08]/70 via-[#0c0a08]/60 to-[#0c0a08]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0c0a08] via-transparent to-[#0c0a08]/40" />
        </div>

        <div className="max-w-[1400px] mx-auto w-full relative z-10">
          <Reveal variant="fade-in" delay={100} className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] text-[#8a6f3a] font-medium">
              <span>Sala Bankietowa</span>
              <div className="w-12 h-px bg-[#d4af6a]/40" />
              <span>Ponikiew Duża</span>
            </div>
            <div className="hidden md:flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-[#8a6f3a] font-medium">
              <span>200+</span>
              <span className="text-[#d4af6a]/40">/</span>
              <span>Zrealizowanych wesel</span>
            </div>
          </Reveal>

          <h1
            className="font-[Playfair_Display] text-[clamp(2.5rem,7.5vw,6.5rem)] leading-[0.9] text-[#f5f0e8]"
            style={{ letterSpacing: "-0.03em", fontWeight: 400 }}
          >
            {["Wielkie", "chwile", "zasługują", "na wielkie", "miejsce."].map((line, i) => (
              <span key={i} className="block v2-mask" style={CSS_VAR(`${200 + i * 90}ms`)}>
                {line === "chwile" ? (
                  <em className="v2-shimmer italic font-[Playfair_Display]">{line}</em>
                ) : line === "na wielkie" ? (
                  <>na <em className="v2-shimmer italic font-[Playfair_Display]">wielkie</em></>
                ) : (
                  line
                )}
              </span>
            ))}
          </h1>

          <Reveal delay={700} variant="fade-up">
            <div className="mt-14 grid md:grid-cols-2 gap-12 items-end">
              <p className="text-[#f5f0e8]/60 text-base md:text-lg leading-relaxed max-w-md">
                Od 15 lat organizujemy wesela, przyjęcia i uroczystości, które
                zostają w pamięci na zawsze. Sala na 300 osób, ogród, własna kuchnia —
                wszystko w jednym miejscu w sercu Mazowsza.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/v2/kontakt" className="cta-glow text-[11px] uppercase tracking-[0.25em] text-[#0c0a08] font-medium px-10 py-5 text-center" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  <span>Zarezerwuj termin</span>
                </Link>
                <Link href="/v2/galeria" className="text-[11px] uppercase tracking-[0.25em] text-[#f5f0e8] border border-[#f5f0e8]/20 px-10 py-5 hover:border-[#d4af6a] hover:text-[#d4af6a] transition-all text-center" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  Zobacz galerię
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <section className="py-12 border-y border-[#d4af6a]/10 overflow-hidden">
        <div className="marquee-track flex gap-16 whitespace-nowrap">
          {Array(2).fill(["Wesela", "Przyjęcia", "Konferencje", "Bankiety", "Ogród", "Catering", "Dekoracja"]).flat().map((w, i) => (
            <span key={i} className="text-[clamp(2rem,5vw,4rem)] font-[Playfair_Display] italic text-[#d4af6a]/30 shrink-0" style={{ letterSpacing: "-0.02em" }}>
              {w} <span className="text-[#8a6f3a]/40 not-italic ml-16">✦</span>
            </span>
          ))}
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-32 px-8 lg:px-16">
        <div className="max-w-[1400px] mx-auto">
          <RevealGroup className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#d4af6a]/20" stagger={130} variant="clip-up">
            {[
              { n: "200+", label: "Wesel" },
              { n: "15", label: "Lat" },
              { n: "300", label: "Gości" },
              { n: "4.9", label: "Ocena ★" },
            ].map((s) => (
              <div key={s.label} className="v2-stat bg-[#0c0a08] p-12 text-center">
                <p className="font-[Playfair_Display] text-7xl md:text-8xl text-[#d4af6a] mb-3" style={{ letterSpacing: "-0.04em", lineHeight: 1 }}>{s.n}</p>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#f5f0e8]/40">{s.label}</p>
              </div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ── ABOUT — image + mask-reveal heading ── */}
      <section className="py-32 px-8 lg:px-16">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <Reveal variant="fade-in">
              <p className="v2-draw-line v2-eyebrow mb-12">O nas</p>
            </Reveal>
            <h2 className="font-[Playfair_Display] text-[clamp(2.5rem,7vw,6rem)] leading-[0.9] mb-16 text-[#f5f0e8]" style={{ letterSpacing: "-0.03em", fontWeight: 400 }}>
              <span className="block v2-mask" style={CSS_VAR("150ms")}>Trzy rzeczy, które</span>
              <span className="block v2-mask" style={CSS_VAR("280ms")}><em className="gold-text italic">nas wyróżniają.</em></span>
            </h2>
            <Reveal delay={400} variant="slide-right">
              <p className="text-[#f5f0e8]/50 text-lg leading-relaxed max-w-md">
                Każda uroczystość traktowana indywidualnie — od kameralnego chrztu po
                wesele na trzysta osób. Zobacz, co nas wyróżnia.
              </p>
            </Reveal>
          </div>

          <RevealGroup className="grid sm:grid-cols-1 gap-px bg-[#d4af6a]/10" stagger={160} variant="slide-left">
            {features.map((f) => (
              <div key={f.num} className="grain-card bg-[#16120d] p-10 h-full border border-[#d4af6a]/10 hover:border-[#d4af6a]/40 transition-colors group">
                <div className="flex gap-8 items-start">
                  <div className="v2-media w-28 h-28 shrink-0 hidden sm:block relative">
                    <CinemaImage alt={f.title} src={placeholder(f.seed, 200, 200)} fill />
                    <span className="v2-media-veil" />
                  </div>
                  <div className="flex-1">
                    <p className="font-[Playfair_Display] text-5xl text-[#d4af6a]/30 mb-4 leading-none" style={{ letterSpacing: "-0.02em" }}>{f.num}</p>
                    <h3 className="font-[Playfair_Display] text-2xl mb-3 text-[#f5f0e8] italic group-hover:text-[#d4af6a] transition-colors">{f.title}</h3>
                    <p className="text-sm text-[#f5f0e8]/50 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ── SERVICES — full-bleed hover media rows ── */}
      <section className="py-32 px-8 lg:px-16 border-t border-[#d4af6a]/10">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-16 items-start mb-16">
            <div className="lg:col-span-4">
              <Reveal variant="fade-in">
                <p className="v2-eyebrow mb-6">Nasze usługi</p>
              </Reveal>
              <Reveal delay={120} variant="clip-up">
                <h2 className="font-[Playfair_Display] text-[clamp(2rem,4vw,3.5rem)] leading-[0.95] text-[#f5f0e8]" style={{ letterSpacing: "-0.02em" }}>
                  Każda uroczystość<br /><em className="gold-text italic">zasługuje na idealny dzień.</em>
                </h2>
              </Reveal>
            </div>
          </div>

          <RevealGroup stagger={90} variant="fade-up">
            {services.map((s) => (
              <Link href={s.href} key={s.num} className="group block relative border-t border-[#d4af6a]/15 last:border-b hover:border-[#d4af6a]/40 transition-colors">
                <div className="grid md:grid-cols-12 gap-8 py-10 items-center">
                  <span className="md:col-span-1 text-[10px] text-[#d4af6a] pt-1" style={{ fontFamily: "'DM Sans', sans-serif" }}>{s.num}</span>
                  <div className="md:col-span-4">
                    <h3 className="font-[Playfair_Display] text-3xl md:text-4xl mb-3 text-[#f5f0e8] group-hover:text-[#d4af6a] transition-colors italic">{s.title}</h3>
                    <p className="text-sm text-[#f5f0e8]/50 leading-relaxed max-w-md">{s.desc}</p>
                  </div>
                  <div className="md:col-span-5">
                    <div className="v2-media aspect-[16/10] relative">
                      <CinemaImage alt={s.title} src={placeholder(s.seed, 800, 500)} fill />
                      <span className="v2-media-veil" />
                      <div className="v2-media-caption"><p className="v2-eyebrow">Zobacz</p></div>
                    </div>
                  </div>
                  <span className="md:col-span-2 text-[#f5f0e8]/30 group-hover:text-[#d4af6a] transition-all group-hover:translate-x-2 justify-self-end pt-2">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                </div>
              </Link>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ── CINEMA STRIP — alternating image reveal ── */}
      <section className="py-32 px-8 lg:px-16 border-t border-[#d4af6a]/10">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-2 gap-8">
          <Reveal variant="slide-right" className="v2-media aspect-[4/5] relative">
            <CinemaImage alt="Ogród Euforii o zachodzie słońca" src={placeholder(PLACEHOLDER_SEEDS.garden, 800, 1000)} fill />
            <span className="v2-media-veil" />
            <div className="v2-media-caption">
              <p className="v2-eyebrow mb-2">Ogród</p>
              <p className="font-[Playfair_Display] text-2xl italic text-[#f5f0e8]">700 m² na ceremonię</p>
            </div>
          </Reveal>
          <Reveal variant="slide-left" delay={120} className="v2-media aspect-[4/5] relative">
            <CinemaImage alt="Bankiet w Euforii" src={placeholder(PLACEHOLDER_SEEDS.gala, 800, 1000)} fill />
            <span className="v2-media-veil" />
            <div className="v2-media-caption">
              <p className="v2-eyebrow mb-2">Bankiet</p>
              <p className="font-[Playfair_Display] text-2xl italic text-[#f5f0e8]">Sala na 300 gości</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── MAP ── */}
      <section className="py-32 px-8 lg:px-16">
        <div className="max-w-[1400px] mx-auto">
          <Reveal>
            <div className="text-center mb-16">
              <p className="v2-eyebrow mb-6">Lokalizacja</p>
              <h2 className="font-[Playfair_Display] text-[clamp(2rem,5vw,4rem)] leading-[1] text-[#f5f0e8]" style={{ letterSpacing: "-0.02em" }}>
                Znajdziesz nas w<br /><em className="gold-text italic">Ponikiew Dużej.</em>
              </h2>
              <p className="text-[#f5f0e8]/40 text-sm mt-6">Trasa Ostrów – Różan, zjazd w kierunku Ostrołęki — 200 m po lewej</p>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="aspect-[16/8] bg-[#16120d] border border-[#d4af6a]/10 overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2395.2!2d21.8!3d52.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTLCsDU0JzAwLjAiTiAyMcKwNDgnMDAuMCJF!5e0!3m2!1spl!2spl!4v1"
                width="100%" height="100%" style={{ border: 0, filter: "grayscale(40%) contrast(110%)" }}
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Lokalizacja Euforii"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-40 px-8 lg:px-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30">
          <CinemaImage alt="Tło sekcji CTA" src={placeholder(PLACEHOLDER_SEEDS.couple, 1920, 1080)} fill wrapperClassName="absolute inset-0 !block" />
          <div className="absolute inset-0 bg-[#0c0a08]/80" />
        </div>
        <div className="relative z-10">
          <Reveal variant="fade-in">
            <p className="v2-eyebrow mb-8">Zarezerwuj termin</p>
          </Reveal>
          <h2 className="font-[Playfair_Display] text-[clamp(2.25rem,6vw,5rem)] leading-[0.95] mb-12 text-[#f5f0e8]" style={{ letterSpacing: "-0.03em", fontWeight: 400 }}>
            <span className="block v2-mask" style={CSS_VAR("120ms")}>Twoja <em className="gold-text italic">chwila</em></span>
            <span className="block v2-mask" style={CSS_VAR("240ms")}>czeka.</span>
          </h2>
          <Reveal delay={400}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/v2/kontakt" className="cta-glow text-[11px] uppercase tracking-[0.25em] text-[#0c0a08] font-medium px-12 py-5" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                <span>Napisz do nas</span>
              </Link>
              <a href="tel:+48509114524" className="text-[11px] uppercase tracking-[0.25em] text-[#f5f0e8] border border-[#d4af6a]/30 px-12 py-5 hover:border-[#d4af6a] hover:text-[#d4af6a] transition-all" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                509 114 524
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      </>
    </V2Shell>
  );
}