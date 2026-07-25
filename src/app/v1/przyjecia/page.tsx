import Link from "next/link";
import PageHeroV1 from "@/components/v1/PageHeroV1";
import V1Shell from "@/components/v1/V1Shell";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Przyjęcia",
  description:
    "Komunie, chrzciny, urodziny, rocznice i baby shower w Sali Bankietowej Euforia. Ponikiew Duża, gm. Różan, woj. mazowieckie. Sala do 300 osób, ogród, własna kuchnia.",
  path: "/v1/przyjecia",
  keywords: [
    "komunia Ponikiew Duża",
    "chrzciny sala",
    "urodziny sala bankietowa",
    "rocznica ślubu przyjęcie",
    "baby shower",
  ],
});

const kategorie = [
  {
    num: "01",
    eyebrow: "Tradycyjnie i rodzinnie",
    title: "Komunie i bale",
    desc: "Uroczysty obiad po pierwszej komunii lub balu ósmoklasisty — spokojna, rodzinna atmosfera, klasyczne menu i oprawa kwiatowa.",
    points: [
      "Menu dostosowane do gości w każdym wieku",
      "Strefa dla dzieci z animacjami lub animatorem",
      "Możliwość rodzinnego toastu i podziękowań",
    ],
  },
  {
    num: "02",
    eyebrow: "Delikatnie i elegancko",
    title: "Chrzciny",
    desc: "Delikatna oprawa pierwszego sakramentu. Sala z aneksem dla najmłodszych gości, klasyczna dekoracja i miejsce na rodzinny obiad.",
    points: [
      "Dekoracja w odcieniach bieli i złota",
      "Specjalne menu dla dzieci",
      "Stół chrzcielny i miejsce na prezent",
    ],
  },
  {
    num: "03",
    eyebrow: "W gronie bliskich",
    title: "Urodziny",
    desc: "Kameralna kolacja w kameralnym gronie albo wielkie przyjęcie z muzyką i tortem. Wybieramy scenografię pod charakter jubilata.",
    points: [
      "Tort wybrany w konsultacji z cukiernią",
      "DJ lub playlist dopasowana do rocznika",
      "Strefa karaoke albo photo corner",
    ],
  },
  {
    num: "04",
    eyebrow: "Z sentymentem",
    title: "Rocznice ślubu",
    desc: "Obiady i przyjęcia z okazji rocznic — od srebrnej po diamentową. Stawiamy na rodzinną atmosferę i pamiątkowe akcenty.",
    points: [
      "Album rodzinny jako dekoracja stołu",
      "Toast z podziękowaniami",
      "Fotograf lub kącik pamiątkowy",
    ],
  },
];

const wCenie = [
  "Sala na wyłączność na czas uroczystości",
  "Indywidualnie ułożone menu z degustacją",
  "Dekoracja stołów i świec w sali",
  "Koordynator wydarzenia w dniu przyjęcia",
  "Obsługa kelnerska i barek z napojami",
  "Szatnia i parking dla gości",
  "Możliwość skorzystania z ogrodu (w sezonie)",
  "Pomoc w wyborze tortu, florystyki i oprawy muzycznej",
];

export default function V1Przyjecia() {
  return (
    <V1Shell>
      <PageHeroV1
        eyebrow="Przyjęcia"
        title="Każda okazja "
        highlight="zasługuje na oprawę"
        description="Komunie, chrzciny, urodziny, rocznice ślubu i baby shower. Sala Euforia to kameralne rodzinne przyjęcia i większe uroczystości do 300 gości."
      />

      {/* ── KATEGORIE ── */}
      <section className="py-24 px-8 lg:px-16 bg-cream">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16 max-w-3xl">
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#8a6f3a] font-medium mb-6">
              Cztery kategorie
            </p>
            <h2
              className="font-[Playfair_Display] text-[clamp(2rem,4vw,3.5rem)] leading-[1] text-[#1c1a18]"
              style={{ letterSpacing: "-0.02em" }}
            >
              Dobieramy <em className="text-[#d4af6a] italic">ton</em><br />
              do okazji.
            </h2>
          </div>

          <div className="space-y-px bg-[#1c1a18]/10">
            {kategorie.map((k) => (
              <article
                key={k.num}
                className="grid lg:grid-cols-12 gap-8 bg-[#faf8f4] p-10 lg:p-12"
              >
                <div className="lg:col-span-5">
                  <p className="text-[10px] font-mono text-[#d4af6a] mb-4">{k.num}</p>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#1c1a18]/40 mb-3">
                    {k.eyebrow}
                  </p>
                  <h3 className="font-[Playfair_Display] text-3xl text-[#1c1a18] mb-4">
                    {k.title}
                  </h3>
                  <p className="text-sm text-[#1c1a18]/60 leading-relaxed">{k.desc}</p>
                </div>
                <ul className="lg:col-span-7 lg:pl-10 lg:border-l border-[#1c1a18]/10 space-y-4">
                  {k.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-3 text-sm text-[#1c1a18]/70 pb-4 border-b border-[#1c1a18]/10 last:border-0 last:pb-0"
                    >
                      <span className="text-[#d4af6a] mt-1">✦</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CO WCHODZI W CENĘ ── */}
      <section className="py-24 px-8 lg:px-16 bg-[#1c1a18] text-[#f5f0e8]">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#8a6f3a] font-medium mb-6">
              Co wchodzi w cenę
            </p>
            <h2
              className="font-[Playfair_Display] text-[clamp(2rem,4vw,3.5rem)] leading-[1]"
              style={{ letterSpacing: "-0.02em" }}
            >
              Spokój<br />
              <em className="text-[#d4af6a] italic">od początku do końca.</em>
            </h2>
            {/* TODO(owner): potwierdzić listę i ceny za poszczególne elementy. PYTANIA_WLASCICIEL.md §2. */}
          </div>
          <ul className="space-y-0">
            {wCenie.map((item) => (
              <li
                key={item}
                className="flex items-start gap-4 py-5 border-b border-[#f5f0e8]/10 last:border-0"
              >
                <span className="text-[#d4af6a] mt-1">✦</span>
                <p className="text-sm text-[#f5f0e8]/70 leading-relaxed">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-8 lg:px-16 text-center bg-cream">
        <div className="max-w-2xl mx-auto">
          <h2
            className="font-[Playfair_Display] text-[clamp(2rem,4vw,3rem)] italic text-[#1c1a18] mb-6"
            style={{ letterSpacing: "-0.02em" }}
          >
            Zaplanujmy to przyjęcie.
          </h2>
          <p className="text-[#1c1a18]/60 text-sm leading-relaxed mb-10 max-w-md mx-auto">
            Napisz do nas — przedstawimy propozycję menu, dekoracji i terminów.
            {/* TODO(owner): dodać ewentualny kalkulator ceny wstępnej. PYTANIA_WLASCICIEL.md §10. */}
          </p>
          <Link
            href="/v1/kontakt"
            className="inline-block text-xs uppercase tracking-[0.25em] text-[#1c1a18] bg-[#d4af6a] px-10 py-4 hover:bg-[#1c1a18] hover:text-[#faf8f4] transition-colors"
          >
            Napisz do nas
          </Link>
        </div>
      </section>
    </V1Shell>
  );
}
