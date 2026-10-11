import PageHero from "@/components/PageHero";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Sala konferencyjna — konferencje, szkolenia, integracje firmowe",
  description:
    "Nowoczesna sala konferencyjna w Sali Bankietowej Euforia. Pełne wyposażenie AV, klimatyzacja, szybki internet i pakiet konferencyjny dla firm. Organizujemy konferencje, szkolenia i integracje w Ponikiew Dużej.",
  path: "/sala-konferencyjna",
  keywords: [
    "sala konferencyjna",
    "konferencja",
    "szkolenia firmowe",
    "integracja firmowa",
    "sala na szkolenie",
    "bankiet firmowy",
    "event firmowy",
  ],
});

const businessTypes = [
  {
    emoji: "📊",
    title: "Konferencje",
    desc: "Konferencje, kongresy i panele dyskusyjne. Sala z projekcją Full HD, nagłośnieniem i mikrofonami. Układ kinowy, labowy lub teatralny — według potrzeb.",
  },
  {
    emoji: "🎓",
    title: "Szkolenia",
    desc: "Szkolenia zamknięte, warsztaty i sesje otwarte. Sale z możliwością podziału na grupy robocze, tablice flipchart i przestrzeń do pracy w zespołach.",
  },
  {
    emoji: "🤝",
    title: "Integracje firmowe",
    desc: "Eventy integracyjne, bankiety firmowe i wigilie. Połączenie pracy w dzień i wieczornej zabawy w jednej lokalizacji — od szkolenia po bankiet.",
  },
  {
    emoji: "🍷",
    title: "Gale i bankiety",
    desc: "Gale firmowe, jubileusze i kolacje biznesowe. Eleganckie nakrycie stołów, menu degustacyjne i obsługa kelnerska na wysokim poziomie.",
  },
];

// Specyfikacja techniczna AV i wyposażenia
const equipment = [
  "Projektor laserowy Full HD i zmotoryzowany ekran 4K",
  "Monitor 86\" 4K Touch do prezentacji i wideokonferencji",
  "System cyfrowego nagłośnienia konferencyjnego z eliminacją echa",
  "Mikrofony bezprzewodowe Shure (2× krawatowe, 2× doręczne)",
  "Stanowisko prelegenta z HDMI / USB-C / bezprzewodowym przesyłem",
  "Tablice flipchart magnetyczne i komplet materiałów biurowych",
  "Symetryczny internet światłowodowy Wi-Fi 1 Gb/s dla uczestników",
  "Indywidualnie sterowana klimatyzacja strefowa",
  "Szatnia i dedykowany monitorowany parking na 100 aut",
];

const rooms = [
  { title: "Sala główna", capacity: "do 80 osób", icon: "🏢", note: "układ kinowy / teatralny" },
  { title: "Sala kameralna", capacity: "do 20 osób", icon: "🪑", note: "układ konferencyjny" },
  { title: "Strefa lounge / przerwa kawowa", capacity: "50 m²", icon: "☕", note: "kanapy, stoliki" },
];

const packageItems = [
  "Wynajem sali na 8 godzin",
  "Obsługa techniczna AV na miejscu",
  "Dwie przerwy kawowe z przekąskami",
  "Obiad dla uczestników (własna kuchnia)",
  "Projektor, ekran, mikrofony, flipchart",
  "Szybki internet Wi-Fi dla uczestników",
  "Klimatyzacja, szatnia i parking",
  "Koordynator wydarzenia",
];

export default function SalaKonferencyjna() {
  return (
    <>
      <PageHero
        eyebrow="Sala konferencyjna"
        title="Przestrzeń do "
        highlight="pracy i spotkań"
        description="Nowoczesna sala konferencyjna z pełnym wyposażeniem AV — idealna na szkolenia, konferencje, bankiety firmowe i spotkania biznesowe."
      />

      {/* BIZNES — RODZAJE SPOTKAŃ */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">
              Dla biznesu
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-charcoal">
              Każde wydarzenie <em className="text-gold">firmowe</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {businessTypes.map((b) => (
              <div
                key={b.title}
                className="bg-cream border border-charcoal/5 p-8 hover:border-gold/40 hover:shadow-lg transition-all"
              >
                <div className="text-4xl mb-5" aria-hidden>
                  {b.emoji}
                </div>
                <h3 className="font-display text-xl text-charcoal mb-3">{b.title}</h3>
                <p className="text-warm-gray text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WYPOSAŻENIE I SALE */}
      <section className="py-24 px-6 lg:px-12 bg-charcoal text-cream">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">
              Wyposażenie
            </p>
            <h2 className="font-display text-4xl md:text-5xl mb-6">
              Wszystko, czego
              <br />
              <em className="text-gold">potrzebujesz</em>
            </h2>
            <div className="gold-divider mb-8" />
            <ul className="space-y-4">
              {equipment.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-cream/80 text-sm leading-relaxed"
                >
                  <span className="text-gold mt-1 shrink-0" aria-hidden>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path
                        d="M2 7l3.5 3.5L12 3"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-2">
              Przestrzenie
            </p>
            <h3 className="font-display text-3xl mb-6">
              Trzy <em className="text-gold">strefy</em>
            </h3>
            {rooms.map((r) => (
              <div
                key={r.title}
                className="flex gap-5 p-6 border border-cream/10 hover:border-gold/40 transition-all"
              >
                <span className="text-3xl" aria-hidden>
                  {r.icon}
                </span>
                <div>
                  <h4 className="font-display text-xl text-cream">{r.title}</h4>
                  <p className="text-gold text-sm mt-1 font-medium">{r.capacity}</p>
                  <p className="text-cream/50 text-xs uppercase tracking-wider mt-1">
                    {r.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PAKIET KONFERENCYJNY */}
      {/* TODO(owner): potwierdzić cenę pakietu — kwota „od 2 000 zł / dzień" jest przykładowa (pyt. 2) */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">
              Pakiet konferencyjny
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-charcoal">
              Wszystko w jednej <em className="text-gold">cene</em>
            </h2>
          </div>

          <div className="border border-charcoal/10 overflow-hidden">
            <div className="bg-charcoal text-cream p-8 text-center">
              <p className="text-xs uppercase tracking-widest text-gold mb-3">
                Pakiet firmowy
              </p>
              <p className="font-display text-4xl md:text-5xl mb-2">
                od 2 000&nbsp;zł
                <span className="text-cream/50 text-lg font-body"> / dzień</span>
              </p>
              <p className="text-cream/60 text-sm">
                Cena orientacyjna — ostateczna wycena po ustaleniu liczby gości
                i scenariusza wydarzenia.
              </p>
            </div>

            <div className="bg-cream p-8">
              <p className="text-xs uppercase tracking-widest text-gold font-medium mb-6">
                W pakiecie:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {packageItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-charcoal text-sm leading-relaxed"
                  >
                    <span className="text-gold mt-0.5 shrink-0" aria-hidden>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path
                          d="M2 7l3.5 3.5L12 3"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-cream p-6 text-center border-t border-charcoal/10">
              <Link
                href="/kontakt"
                className="inline-block px-8 py-4 bg-charcoal text-cream font-medium uppercase tracking-wider text-sm hover:bg-gold hover:text-charcoal transition-colors"
              >
                Zapytaj o ofertę
              </Link>
            </div>
          </div>

          <p className="text-center text-warm-gray text-xs mt-6">
            Pakiet można rozszerzyć o nocleg, dodatkowe przerwy kawowe, integrację
            wieczorną lub bankiet — przygotujemy ofertę indywidualną.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 lg:px-12 bg-charcoal text-cream text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl mb-4">
            Potrzebujesz sali na firmowe wydarzenie?
          </h2>
          <p className="text-cream/70 mb-8">
            Napisz lub zadzwoń — przygotujemy spersonalizowaną ofertę i
            pomożemy zaplanować wydarzenie od A do Z.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/kontakt"
              className="px-8 py-4 bg-gold text-charcoal font-medium uppercase tracking-wider text-sm hover:bg-gold-light transition-colors"
            >
              Skontaktuj się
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