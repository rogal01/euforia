import Link from "next/link";
import V1Shell from "@/components/v1/V1Shell";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Start",
  description:
    "Sala Bankietowa Euforia — eleganckie wesela, przyjęcia rodzinne i bankiety firmowe w Ponikiew Dużej, woj. mazowieckie. Sala na 300 osób, ogród, pełna organizacja.",
  path: "/v1",
  keywords: [
    "sala bankietowa",
    "wesele Ponikiew Duża",
    "przyjęcia okolicznościowe",
    "bankiet firmowy",
    "sala konferencyjna",
  ],
});

const stats = [
  { n: "200+", label: "Zrealizowanych wesel" },
  { n: "15 lat", label: "Doświadczenia" },
  { n: "300", label: "Gości w sali" },
  { n: "4.9 ★", label: "Średnia ocena" },
];

const services = [
  {
    num: "01",
    title: "Wesela",
    desc: "Kompleksowa organizacja wesela na miarę Twoich marzeń. Sala na 300 osób, ogród na ceremonię, własna kuchnia.",
    href: "/v1/wesela",
  },
  {
    num: "02",
    title: "Przyjęcia",
    desc: "Komunie, chrzciny, urodziny, rocznice — każda okazja jest wyjątkowa, każda zasługuje na idealną oprawę.",
    href: "/v1/przyjecia",
  },
  {
    num: "03",
    title: "Bankiety firmowe",
    desc: "Sala konferencyjna z pełnym wyposażeniem AV. Konferencje, gale, bankiety korporacyjne.",
    href: "/v1/sala-konferencyjna",
  },
  {
    num: "04",
    title: "Galeria",
    desc: "Zobacz nasze wnętrza, ogród i realizacje. Każde zdjęcie to dowód na jakość, którą oferujemy.",
    href: "/v1/galeria",
  },
];

export default function V1Home() {
  return (
    <V1Shell>
      <>
      {/* ── HERO ── */}
      <section className="min-h-screen flex items-center pt-20 px-8 lg:px-16">
        <div className="max-w-[1400px] mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#8a6f3a] font-medium mb-8">
              Ponikiew Duża · od 2010
            </p>
            <h1
              className="font-[Playfair_Display] text-[clamp(3.5rem,8vw,7rem)] leading-[0.88] mb-8 text-[#1c1a18]"
              style={{ letterSpacing: "-0.03em" }}
            >
              Miejsce,<br />
              gdzie <em className="text-[#d4af6a]">celebracja</em><br />
              staje się sztuką
            </h1>
            <p className="text-[#1c1a18]/60 text-base leading-relaxed max-w-md mb-12">
              Sala bankietowa na wesela, przyjęcia i uroczystości rodzinne.
              Eleganckie wnętrze, niepowtarzalny klimat, pełna organizacja.
              Ponikiew Duża, woj. mazowieckie.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/v1/galeria"
                className="text-xs uppercase tracking-[0.25em] text-[#1c1a18] border border-[#1c1a18] px-8 py-4 hover:bg-[#1c1a18] hover:text-[#faf8f4] transition-all"
              >
                Zobacz galerię
              </Link>
              <Link
                href="/v1/kontakt"
                className="text-xs uppercase tracking-[0.25em] text-[#d4af6a] border border-[#d4af6a] px-8 py-4 hover:bg-[#d4af6a] hover:text-[#1c1a18] transition-all"
              >
                Zapytaj o termin
              </Link>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="aspect-[4/5] bg-[#1c1a18] overflow-hidden">
              <div
                className="w-full h-full flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, #1c1a18 0%, #2a2118 50%, #1c1a18 100%)",
                }}
              >
                <div className="text-center">
                  <p className="text-[#d4af6a]/20 font-[Playfair_Display] text-[8rem] leading-none">
                    E
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.5em] text-[#d4af6a]/40 mt-4">
                    Zdjęcie sali głównej
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-[#d4af6a] px-6 py-4">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#1c1a18] font-medium">
                Od 2010 roku
              </p>
            </div>
            <div className="absolute -top-4 -right-4 w-32 h-32 border border-[#d4af6a]/20" />
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-20 px-8 lg:px-16 border-t border-[#1c1a18]/10">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#1c1a18]/10">
            {stats.map((s) => (
              <div key={s.label} className="bg-[#faf8f4] p-10 text-center">
                <p className="font-[Playfair_Display] text-5xl text-[#d4af6a] mb-2">
                  {s.n}
                </p>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#1c1a18]/50">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-32 px-8 lg:px-16">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#8a6f3a] font-medium mb-6">
                Nasze usługi
              </p>
              <h2
                className="font-[Playfair_Display] text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.9] text-[#1c1a18]"
                style={{ letterSpacing: "-0.02em" }}
              >
                Każda<br />
                <em className="text-[#d4af6a]">uroczystość</em><br />
                jest wyjątkowa.
              </h2>
            </div>
            <div className="space-y-0">
              {services.map((s) => (
                <Link
                  key={s.num}
                  href={s.href}
                  className="group flex gap-8 py-8 border-b border-[#1c1a18]/10 hover:border-[#d4af6a]/30 transition-colors"
                >
                  <span className="text-[10px] font-mono text-[#d4af6a] pt-1 w-8 shrink-0">
                    {s.num}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-[Playfair_Display] text-2xl text-[#1c1a18] group-hover:text-[#d4af6a] transition-colors">
                        {s.title}
                      </h3>
                      <span className="text-[#1c1a18]/30 group-hover:text-[#d4af6a] transition-colors">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                          <path d="M4 10h12M12 5l5 5-5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                    </div>
                    <p className="text-sm text-[#1c1a18]/60 leading-relaxed">{s.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="py-32 px-8 lg:px-16 bg-[#1c1a18] text-[#f5f0e8]">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#8a6f3a] font-medium mb-6">
              O nas
            </p>
            <h2
              className="font-[Playfair_Display] text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] mb-8"
              style={{ letterSpacing: "-0.02em" }}
            >
              15 lat tworzenia
              <br />
              <em className="text-[#d4af6a] italic">niezapomnianych chwil</em>
            </h2>
            <p className="text-[#f5f0e8]/60 text-sm leading-relaxed mb-6">
              Sala Bankietowa Euforia to miejsce stworzone z myślą o najważniejszych
              momentach w życiu. Eleganckie wnętrze, profesjonalne oświetlenie LED,
              przestronny ogród i pełne zaangażowanie naszego zespołu.
            </p>
            <p className="text-[#f5f0e8]/60 text-sm leading-relaxed mb-10">
              Organizujemy wesela, przyjęcia komunijne, chrzciny, bankiety firmowe
              i urodzinowe. Nasza lokalizacja — Ponikiew Duża przy trasie Ostrów – Różan
              — to wygodny dojazd z całego Mazowsza.
            </p>
            <Link
              href="/v1/kontakt"
              className="text-xs uppercase tracking-[0.25em] text-[#d4af6a] border-b border-[#d4af6a] pb-1 hover:text-[#f5f0e8] hover:border-[#f5f0e8] transition-colors"
            >
              Skontaktuj się z nami
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Powierzchnia sali", value: "350 m²" },
              { label: "Ogród", value: "700 m²" },
              { label: "Parking", value: "80 miejsc" },
              { label: "Goście", value: "do 300" },
            ].map((item) => (
              <div key={item.label} className="p-6 border border-[#f5f0e8]/10">
                <p className="font-[Playfair_Display] text-3xl text-[#d4af6a] mb-1">
                  {item.value}
                </p>
                <p className="text-[10px] uppercase tracking-wider text-[#f5f0e8]/40">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-32 px-8 lg:px-16 text-center">
        <div className="max-w-2xl mx-auto">
          <h2
            className="font-[Playfair_Display] text-[clamp(2rem,4vw,3.5rem)] leading-[1] text-[#1c1a18] mb-8"
            style={{ letterSpacing: "-0.02em" }}
          >
            Każda wielka chwila
            <br />
            <em className="text-[#d4af6a]">zaczyna się od rozmowy.</em>
          </h2>
          <p className="text-[#1c1a18]/60 text-sm leading-relaxed mb-12 max-w-lg mx-auto">
            Skontaktuj się z nami już dziś. Opowiemy o dostępnych terminach,
            przedstawimy ofertę i pomożemy zaplanować idealny dzień.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/v1/kontakt"
              className="text-xs uppercase tracking-[0.25em] text-[#1c1a18] bg-[#d4af6a] px-10 py-4 hover:bg-[#1c1a18] hover:text-[#faf8f4] transition-all"
            >
              Napisz do nas
            </Link>
            <a
              href="tel:+48509114524"
              className="text-xs uppercase tracking-[0.25em] text-[#1c1a18] border border-[#1c1a18]/30 px-10 py-4 hover:border-[#d4af6a] hover:text-[#d4af6a] transition-all"
            >
              509 114 524
            </a>
          </div>
        </div>
      </section>
      </>
    </V1Shell>
  );
}
