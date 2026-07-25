import Link from "next/link";
import PageHeroV1 from "@/components/v1/PageHeroV1";
import V1Shell from "@/components/v1/V1Shell";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Sala konferencyjna",
  description:
    "Sala konferencyjna w Sali Bankietowej Euforia — Ponikiew Duża, gm. Różan. Pełne wyposażenie AV, klimatyzacja, Wi-Fi 1 Gb/s, pakiety konferencyjne i bankietowe.",
  path: "/v1/sala-konferencyjna",
  keywords: [
    "sala konferencyjna Ponikiew Duża",
    "konferencja Różan",
    "sala szkoleniowa Mazowsze",
    "bankiet firmowy",
    "eventy korporacyjne",
  ],
});

const sale = [
  {
    title: "Sala główna",
    capacity: "do 80 osób",
    desc: "Przestronna, klimatyzowana sala z dostępem do światła dziennego i pełnego wyposażenia AV.",
  },
  {
    title: "Sala kameralna",
    capacity: "do 20 osób",
    desc: "Wydzielone pomieszczenie idealne na spotkania zarządu, warsztaty lub rozmowy rekrutacyjne.",
  },
  {
    title: "Strefa lounge",
    capacity: "50 m²",
    desc: "Wydzielona przestrzeń na przerwy kawowe i networking — z ekspresem ciśnieniowym i bufetem.",
  },
];

const wyposazenie = [
  "Projektor Full HD i ekran 4K",
  "System nagłośnienia konferencyjnego",
  "Mikrofony bezprzewodowe (lavalier i doręczne)",
  "Tablice flipchart i zestawy markerów",
  "Internet Wi-Fi 1 Gb/s (oddzielna sieć dla gości)",
  "Klimatyzacja z niezależną regulacją stref",
  "Monitor 86\" do prezentacji",
  "Stacja laptopowa HDMI / USB-C",
  "System oświetlenia scenicznego LED",
  "Obsługa techniczna w trakcie wydarzenia",
];

const pakiety = [
  {
    num: "01",
    name: "Pakiet Konferencyjny",
    sub: "Wynajem sali + wyposażenie AV",
    desc: "Idealny na szkolenia, konferencje prasowe i spotkania zarządu. Wyposażenie techniczne w cenie, obsługa techniczna na życzenie.",
    items: [
      "8 godzin wynajmu wybranej sali",
      "Pełne wyposażenie AV",
      "Kawa, herbata, woda niegazowana",
      "Obsługa techniczna",
    ],
    note: "Od 2 000 zł netto / dzień",
  },
  {
    num: "02",
    name: "Pakiet Bankietowy",
    sub: "Sala + catering + obsługa",
    desc: "Dla wydarzeń łączących część oficjalną z kolacją — gale, jubileusze firmowe, premiery produktów.",
    items: [
      "Wynajem sali i ogrodu",
      "Menu 3-daniowe serwowane lub bufet",
      "Obsługa kelnerska",
      "Dekoracja i oprawa muzyczna",
    ],
    note: "Od 320 zł netto / osoba",
  },
  {
    num: "03",
    name: "Pakiet Autorski",
    sub: "Indywidualna wycena",
    desc: "Wydarzenia wielodniowe, integracje, szkolenia zamknięte — wycena po konsultacji z koordynatorem.",
    items: [
      "Wielodniowy wynajem sali",
      "Pełne zakwaterowanie uczestników",
      "Program integracyjny",
      "Koordynator wydarzenia",
    ],
    note: "Wycena indywidualna",
  },
];

const dlaczego = [
  { num: "01", label: "Pełna dyskrecja", desc: "Sala na wyłączność — bez obcych uczestników." },
  { num: "02", label: "Parking", desc: "80 miejsc postojowych, w tym miejsca dla autobusów." },
  { num: "03", label: "Wyjście na zewnątrz", desc: "Taras i ogród dostępne w przerwach." },
  { num: "04", label: "Dojazd", desc: "10 minut od trasy S61, łatwy dojazd z Ostrołęki i Ostrów Maz." },
];

export default function V1SalaKonferencyjna() {
  return (
    <V1Shell>
      <PageHeroV1
        eyebrow="Sala konferencyjna"
        title="Przestrzeń do "
        highlight="pracy i spotkań"
        description="Nowoczesna sala konferencyjna z pełnym wyposażeniem AV, klimatyzacją i Wi-Fi 1 Gb/s. Do 80 osób w układzie teatralnym, z dostępem do strefy lounge i ogrodu."
      />

      {/* ── SALE ── */}
      <section className="py-24 px-8 lg:px-16 bg-cream">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16 max-w-3xl">
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#8a6f3a] font-medium mb-6">
              Dwie sale, jedna strefa
            </p>
            <h2
              className="font-[Playfair_Display] text-[clamp(2rem,4vw,3.5rem)] leading-[1] text-[#1c1a18]"
              style={{ letterSpacing: "-0.02em" }}
            >
              Dobieramy salę<br />
              <em className="text-[#d4af6a] italic">do formatu spotkania.</em>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-[#1c1a18]/10">
            {sale.map((s) => (
              <article key={s.title} className="bg-[#faf8f4] p-10">
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#d4af6a] mb-4">
                  {s.capacity}
                </p>
                <h3 className="font-[Playfair_Display] text-2xl text-[#1c1a18] mb-3">
                  {s.title}
                </h3>
                <p className="text-sm text-[#1c1a18]/60 leading-relaxed">{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── WYPOSAŻENIE ── */}
      <section className="py-24 px-8 lg:px-16 bg-[#1c1a18] text-[#f5f0e8]">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#8a6f3a] font-medium mb-6">
              Wyposażenie
            </p>
            <h2
              className="font-[Playfair_Display] text-[clamp(2rem,4vw,3.5rem)] leading-[1]"
              style={{ letterSpacing: "-0.02em" }}
            >
              Wszystko,<br />
              <em className="text-[#d4af6a] italic">czego potrzebujesz.</em>
            </h2>
            <p className="text-[#f5f0e8]/60 text-sm leading-relaxed mt-8 max-w-md">
              Obsługa techniczna jest obecna przy wydarzeniach od 40 uczestników.
              {/* TODO(owner): potwierdzić marki sprzętu AV. PYTANIA_WLASCICIEL.md §7. */}
            </p>
          </div>
          <ul className="lg:col-span-7 space-y-0">
            {wyposazenie.map((w) => (
              <li
                key={w}
                className="flex items-start gap-4 py-4 border-b border-[#f5f0e8]/10 last:border-0"
              >
                <span className="text-[#d4af6a] mt-1">✦</span>
                <p className="text-sm text-[#f5f0e8]/70 leading-relaxed">{w}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── PAKIETY ── */}
      <section className="py-24 px-8 lg:px-16 bg-cream">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16 max-w-3xl">
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#8a6f3a] font-medium mb-6">
              Pakiety
            </p>
            <h2
              className="font-[Playfair_Display] text-[clamp(2rem,4vw,3.5rem)] leading-[1] text-[#1c1a18]"
              style={{ letterSpacing: "-0.02em" }}
            >
              Trzy sposoby<br />
              <em className="text-[#d4af6a] italic">na współpracę.</em>
            </h2>
            {/* TODO(owner): potwierdzić ceny i przedziały dla poszczególnych pakietów. PYTANIA_WLASCICIEL.md §2. */}
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-[#1c1a18]/10">
            {pakiety.map((p) => (
              <article key={p.num} className="bg-[#faf8f4] p-10 flex flex-col">
                <p className="text-[10px] font-mono text-[#d4af6a] mb-6">{p.num}</p>
                <h3 className="font-[Playfair_Display] text-2xl text-[#1c1a18] mb-2">
                  {p.name}
                </h3>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#1c1a18]/40 mb-6">
                  {p.sub}
                </p>
                <p className="text-sm text-[#1c1a18]/60 leading-relaxed mb-8">{p.desc}</p>
                <ul className="space-y-3 mt-auto">
                  {p.items.map((it) => (
                    <li key={it} className="flex items-start gap-3 text-sm text-[#1c1a18]/70 pb-3 border-b border-[#1c1a18]/10 last:border-0">
                      <span className="text-[#d4af6a] mt-1">✦</span>
                      {it}
                    </li>
                  ))}
                </ul>
                <p className="mt-8 pt-6 border-t border-[#1c1a18]/10 font-[Playfair_Display] text-xl text-[#1c1a18] italic">
                  {p.note}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── DLACZEGO U NAS ── */}
      <section className="py-24 px-8 lg:px-16 bg-cream border-t border-[#1c1a18]/10">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-12">
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#8a6f3a] font-medium mb-6">
              Dlaczego u nas
            </p>
            <h2
              className="font-[Playfair_Display] text-[clamp(2rem,4vw,3rem)] leading-[1] text-[#1c1a18]"
              style={{ letterSpacing: "-0.02em" }}
            >
              Sprawdzone <em className="text-[#d4af6a] italic">atuty.</em>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#1c1a18]/10">
            {dlaczego.map((d) => (
              <div key={d.num} className="bg-[#faf8f4] p-8">
                <p className="text-[10px] font-mono text-[#d4af6a] mb-4">{d.num}</p>
                <h3 className="font-[Playfair_Display] text-xl text-[#1c1a18] mb-2">
                  {d.label}
                </h3>
                <p className="text-sm text-[#1c1a18]/60 leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-8 lg:px-16 bg-[#1c1a18] text-[#f5f0e8] text-center">
        <div className="max-w-2xl mx-auto">
          <h2
            className="font-[Playfair_Display] text-[clamp(2rem,4vw,3rem)] italic mb-6"
            style={{ letterSpacing: "-0.02em" }}
          >
            Zapytaj o termin sali.
          </h2>
          <p className="text-[#f5f0e8]/60 text-sm leading-relaxed mb-10 max-w-md mx-auto">
            Podaj planowaną datę, liczbę uczestników i format spotkania — wrócimy
            z wyceną i propozycją ustawienia sali w ciągu jednego dnia roboczego.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/v1/kontakt"
              className="text-xs uppercase tracking-[0.25em] text-[#1c1a18] bg-[#d4af6a] px-10 py-4 hover:bg-[#f0d18a] transition-colors"
            >
              Zapytaj o ofertę
            </Link>
            <a
              href="tel:+48509114524"
              className="text-xs uppercase tracking-[0.25em] text-[#f5f0e8] border border-[#f5f0e8]/30 px-10 py-4 hover:border-[#d4af6a] hover:text-[#d4af6a] transition-colors"
            >
              509 114 524
            </a>
          </div>
        </div>
      </section>
    </V1Shell>
  );
}