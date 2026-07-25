import PageHeroV2 from "@/components/v2/PageHeroV2";
import V2Shell from "@/components/v2/V2Shell";
import Reveal, { RevealGroup } from "@/components/v2/Reveal";
import CinemaImage from "@/components/v2/CinemaImage";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { placeholder, PLACEHOLDER_SEEDS } from "@/lib/placeholder";

export const metadata = buildMetadata({
  title: "Sala konferencyjna i bankiety firmowe — pełne wyposażenie AV",
  description:
    "Nowoczesna sala konferencyjna w Ponikiew Dużej — projektor Full HD, nagłośnienie, mikrofony, internet 1 Gb/s. Pakiety na szkolenia, konferencje i bankiety firmowe.",
  path: "/v2/sala-konferencyjna",
  keywords: [
    "sala konferencyjna Mazowsze",
    "bankiet firmowy",
    "szkolenia Ponikiew Duża",
    "sala na konferencję",
    "wynajem sali biznesowej",
  ],
});

const equip = [
  "Projektor Full HD",
  "System nagłośnienia",
  "Mikrofony bezprzewodowe",
  "Tablice flipchart",
  "Internet 1 Gb/s",
  "Klimatyzacja",
  "Monitor 86\"",
  "HDMI / USB-C",
];

const sale = [
  {
    title: "Sala główna",
    capacity: "do 80 osób",
    desc: "Przestronna konfigurowalna sala — teatr, klasa, rada. Idealna na konferencje i szkolenia dla większych zespołów.",
  },
  {
    title: "Sala kameralna",
    capacity: "do 20 osób",
    desc: "Intymne pomieszczenie na spotkania zarządu, warsztaty i sesje strategiczne w spokojnej atmosferze.",
  },
  {
    title: "Strefa lounge",
    capacity: "50 m²",
    desc: "Przestrzeń na przerwy kawowe i nieformalne rozmowy — miękkie fotele, strefa barowa i swobodny networking.",
  },
];

const pakiet = [
  "Wynajem sali na cały lub pół dnia",
  "Pełne wyposażenie AV w cenie",
  "Przerwy kawowe (kawa, herbata, ciasta)",
  "Lunch biznesowy z własnej kuchni",
  "Nieograniczony internet 1 Gb/s",
  "Flipchart, markery i notatniki",
  "Obsługa techniczna na miejscu",
  "Parking bezpłatny dla uczestników",
  // TODO(owner): potwierdzić skład pakietu i cenę bazową
];

export default function V2SalaKonferencyjna() {
  return (
    <V2Shell>
      <>
        <PageHeroV2
          eyebrow="Sala konferencyjna"
          title="Przestrzeń do"
          highlight="pracy i spotkań"
          image={placeholder(PLACEHOLDER_SEEDS.conf, 1920, 1080)}
          description="Nowoczesna sala konferencyjna z pełnym wyposażeniem AV — od szkoleń po bankiety firmowe."
        />

        {/* ── BIZNES — intro + spec ── */}
        <section className="pb-32 px-8 lg:px-16">
          <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="v2-eyebrow mb-6">Dla biznesu</p>
                <h2
                  className="font-[Playfair_Display] text-[clamp(2rem,4.5vw,4rem)] leading-[0.95] text-[#f5f0e8] mb-8"
                  style={{ letterSpacing: "-0.02em", fontWeight: 400 }}
                >
                  Profesjonalna
                  <br />
                  <em className="gold-text italic">baza szkoleniowa.</em>
                </h2>
                <div className="hairline w-16 mb-8" />
                <p className="text-sm text-[#f5f0e8]/50 leading-relaxed max-w-md mb-6">
                  Euforia to nie tylko sala weselna — oferujemy również przestrzeń
                  konferencyjną dla firm. Klimatyzowane sale, szybki internet i pełne
                  wyposażenie AV pozwalają skupić się na treści spotkania.
                </p>
                <p className="text-sm text-[#f5f0e8]/50 leading-relaxed max-w-md">
                  Lunch biznesowy serwujemy z własnej kuchni, a przerwy kawowe
                  organizujemy w strefie lounge — wszystko w jednym miejscu.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <RevealGroup className="space-y-4" stagger={110} variant="slide-left">
                {sale.map((r) => (
                  <div key={r.title} className="grain-card bg-[#16120d] border border-[#d4af6a]/15 hover:border-[#d4af6a]/40 transition-colors group">
                    <div className="v2-media aspect-[16/9] relative">
                      <CinemaImage alt={r.title} src={placeholder(`conf-${r.title}`, 800, 450)} fill />
                      <span className="v2-media-veil" />
                      <div className="v2-media-caption">
                        <span className="text-[10px] uppercase tracking-[0.3em] text-[#d4af6a]">{r.capacity}</span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-baseline justify-between gap-4 mb-3">
                        <h3 className="font-[Playfair_Display] text-2xl text-[#f5f0e8] italic group-hover:text-[#d4af6a] transition-colors">{r.title}</h3>
                        <span className="text-[10px] uppercase tracking-[0.3em] text-[#d4af6a] shrink-0">{r.capacity}</span>
                      </div>
                      <p className="text-sm text-[#f5f0e8]/50 leading-relaxed">{r.desc}</p>
                    </div>
                  </div>
                ))}
              </RevealGroup>
            </div>
          </div>
        </section>

        {/* ── WYPOSAŻENIE — chip grid ── */}
        <section className="py-32 px-8 lg:px-16 border-t border-[#d4af6a]/10">
          <div className="max-w-[1400px] mx-auto">
            <Reveal>
              <p className="v2-eyebrow mb-6">Wyposażenie</p>
            </Reveal>
            <Reveal delay={150}>
              <h2
                className="font-[Playfair_Display] text-[clamp(2rem,4.5vw,4rem)] leading-[0.95] text-[#f5f0e8] mb-12"
                style={{ letterSpacing: "-0.02em", fontWeight: 400 }}
              >
                Wszystko, czego <em className="gold-text italic">potrzebujesz.</em>
              </h2>
            </Reveal>
            <Reveal delay={250}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#d4af6a]/10">
                {equip.map((e) => (
                  <div
                    key={e}
                    className="grain-card bg-[#16120d] p-8 text-center border border-[#d4af6a]/10"
                  >
                    <p className="font-[Playfair_Display] text-xl text-[#f5f0e8] italic">
                      {e}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── PAKIET KONFERENCYJNY ── */}
        <section className="py-32 px-8 lg:px-16 border-t border-[#d4af6a]/10">
          <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="v2-eyebrow mb-6">Pakiet konferencyjny</p>
                <h2
                  className="font-[Playfair_Display] text-[clamp(2rem,4.5vw,4rem)] leading-[0.95] text-[#f5f0e8]"
                  style={{ letterSpacing: "-0.02em", fontWeight: 400 }}
                >
                  Jeden pakiet,
                  <br />
                  <em className="gold-text italic">zero niespodzianek.</em>
                </h2>
                <div className="hairline w-16 mt-8 mb-8" />
                <p className="text-sm text-[#f5f0e8]/50 leading-relaxed max-w-sm mb-8">
                  Przejrzysty pakiet dzienny — sala, sprzęt i catering w jednej cenie.
                  Preferujesz pół dnia lub własny układ? Dopasujemy ofertę.
                </p>
                <div className="border border-[#d4af6a]/40 bg-[#d4af6a]/5 p-6">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#8a6f3a] mb-2">
                    Cena od
                  </p>
                  <p className="font-[Playfair_Display] text-4xl text-[#d4af6a] italic">
                    2 000 zł
                    <span className="text-sm not-italic text-[#f5f0e8]/50 ml-2">/ dzień</span>
                  </p>
                  {/* TODO(owner): potwierdzić cenę bazową pakietu i warianty (pół dnia / weekend) */}
                </div>
                <Link
                  href="/v2/kontakt"
                  className="cta-glow inline-block mt-6 text-[11px] uppercase tracking-[0.25em] text-[#0c0a08] font-medium px-8 py-4"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  <span>Zapytaj o ofertę</span>
                </Link>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={200}>
                <ul className="space-y-1">
                  {pakiet.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-4 py-4 border-b border-[#d4af6a]/12 text-[#f5f0e8]/70"
                    >
                      <span className="text-[#d4af6a] text-base shrink-0">✦</span>
                      <span className="text-base">{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-40 px-8 lg:px-16 text-center relative border-t border-[#d4af6a]/10">
          <Reveal>
            <p className="v2-eyebrow mb-8">Zarezerwuj spotkanie</p>
            <h2
              className="font-[Playfair_Display] text-[clamp(2.5rem,7vw,6rem)] leading-[0.9] mb-12 text-[#f5f0e8]"
              style={{ letterSpacing: "-0.03em", fontWeight: 400 }}
            >
              Wasze <em className="gold-text italic">spotkanie</em>
              <br />
              pod kontrolą.
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/v2/kontakt"
                className="cta-glow text-[11px] uppercase tracking-[0.25em] text-[#0c0a08] font-medium px-12 py-5"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                <span>Napisz do nas</span>
              </Link>
              <a
                href="tel:+48509114524"
                className="text-[11px] uppercase tracking-[0.25em] text-[#f5f0e8] border border-[#d4af6a]/30 px-12 py-5 hover:border-[#d4af6a] hover:text-[#d4af6a] transition-all"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                509 114 524
              </a>
            </div>
          </Reveal>
        </section>
      </>
    </V2Shell>
  );
}