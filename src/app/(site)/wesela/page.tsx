import PageHero from "@/components/PageHero";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Wesela — kompleksowa organizacja dnia weselnego",
  description:
    "Organizacja wesel w Sali Bankietowej Euforia w Ponikiew Dużej. Sala na 300 gości, ogród na ceremonię zaślubin, własna kuchnia, dekoracja i oprawa muzyczna. Zapytaj o wolny termin.",
  path: "/wesela",
  keywords: [
    "wesele",
    "organizacja wesela",
    "sala weselna",
    "wesele Mazowsze",
    "wesele Ponikiew",
    "wesele Różan",
    "ceremonia zaślubin",
  ],
});

const timeline = [
  {
    time: "14:00",
    title: "Przyjazd gości i powitanie",
    desc: "Powitanie gości na zewnątrz, szampan powitalny, kierownik sali wskazuje gościom drogi.",
  },
  {
    time: "15:00",
    title: "Ceremonia zaślubin w ogrodzie",
    desc: "Uroczystość przy altanie w ogrodzie (lub w sali przy niesprzyjającej pogodzie) z dekoracją kwiatową.",
  },
  {
    time: "16:00",
    title: "Sesja zdjęciowa i koktajl",
    desc: "Sesja plenerowa pary młodej, w tym czasie gości serwujemy koktajl i zimne przekąski.",
  },
  {
    time: "17:00",
    title: "Wprowadzenie pary młodej i obiad",
    desc: "Uroczyste wejście pary młodej, pierwsze życzenia i rozpoczęcie obiadu weselnego.",
  },
  {
    time: "19:00",
    title: "Pierwszy taniec i tort",
    desc: "Pierwszy taniec pary młodej, krojenie tortu i przejście do części imprezowej.",
  },
  {
    time: "20:00",
    title: "Zabawa do białego rana",
    desc: "DJ / zespół przejmuje stery, atrakcje weselne i taniec do wczesnych godzin porannych.",
  },
];

const faqs = [
  {
    q: "Ile gości może pomieścić sala na weselu?",
    a: "Sala główna pomieści do 300 gości w układzie bankietowym. Przy kameralnych przyjęciach ustalamy układ stołów odpowiednio mniejszy — od 50 osób wzwyż.",
  },
  {
    q: "Czy ceremonia zaślubin może odbyć się w ogrodzie?",
    a: "Tak. Ogród z altaną jest przygotowany na ceremonię zaślubin. W razie niesprzyjającej pogody ceremonię przenosimy do sali głównej bez dopłaty.",
  },
  {
    q: "Czy musicie skorzystać z cateringu Euforii?",
    a: "Wynajem sali obejmuje obsługę cateringową naszej własnej kuchni. Menu ustalamy wspólnie i dopasowujemy do alergii oraz preferencji gości.",
  },
  {
    q: "Jak wygląda rezerwacja terminu?",
    a: "Po zapytaniu telefonicznym lub przez formularz przesyłamy ofertę. Rezerwacja terminu następuje po wpłacie zaliczki i podpisaniu umowy.",
  },
  {
    q: "Czy w cenie jest dekoracja sali?",
    a: "Podstawowa dekoracja jest wliczona w pakiet. Pełna dekoracja indywidualna (kwiaty, świeczniki, styl) jest dostępna za dopłatą — wyceniamy ją po ustaleniu wizji.",
  },
  {
    q: "Czy na miejscu jest DJ lub zespół?",
    a: "Współpracujemy ze sprawdzonymi DJ-ami i zespołami muzycznymi. Możecie również zaprosić własnych — udostępniamy nagłośnienie i przestrzeń techniczną.",
  },
];

export default function Wesela() {
  return (
    <>
      <PageHero
        eyebrow="Wesela"
        title="Twój wymarzony "
        highlight="dzień weselny"
        description="Sala Bankietowa Euforia to idealne miejsce na organizację wesela — od kameralnych uroczystości po wielkie przyjęcia na 300 gości."
      />

      {/* OFERTA */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">
              Co oferujemy
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-charcoal">
              Kompleksowa organizacja <em className="text-gold">wesela</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Sala główna",
                desc: "Przestronna sala na 300 osób z profesjonalnym nagłośnieniem, oświetleniem LED i klimatyzacją.",
              },
              {
                title: "Ogród",
                desc: "Malowniczy ogród idealny na ceremonię zaślubin, zdjęcia plenerowe i przyjęcie pod chmurką.",
              },
              {
                title: "Menu",
                desc: "Własna kuchnia z tradycyjnymi i nowoczesnymi daniami. Indywidualne menu dla gości z alergiami.",
              },
              {
                title: "Dekoracja",
                desc: "Pełna dekoracja sali i ogrodu — kwiaty, oświetlenie, świeczniki, obrusy. Każdy styl.",
              },
              {
                title: "Oprawa muzyczna",
                desc: "Współpracujemy ze sprawdzonymi DJ-ami i zespołami. Od kameralnej oprawy po orkiestrę.",
              },
              {
                title: "Koordynator dnia",
                desc: "Na miejscu przez cały dzień — pilnuje harmonogramu i detali, w razie potrzeby zarządza kryzysami.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="border border-charcoal/10 p-8 hover:border-gold/30 transition-colors"
              >
                <h3 className="font-display text-xl text-charcoal mb-3">{f.title}</h3>
                <p className="text-warm-gray text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HARMONOGRAM DNIA */}
      <section className="py-24 px-6 lg:px-12 bg-charcoal/3">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">
              Harmonogram dnia
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-charcoal">
              Przykładowy przebieg <em className="text-gold">wesela</em>
            </h2>
            <p className="text-warm-gray text-sm mt-6 max-w-2xl mx-auto leading-relaxed">
              Poniższy harmonogram to punkt wyjścia — każdy dzień układamy
              indywidualnie z parą młodą. Godziny dostosowujemy do ceremonii
              ślubnej i Waszych preferencji.
            </p>
          </div>

          <ol className="relative border-l border-gold/30 pl-8 space-y-10">
            {timeline.map((step, i) => (
              <li key={step.time} className="relative animate-fade-up">
                <span className="absolute -left-[41px] top-0 flex items-center justify-center w-7 h-7 rounded-full bg-cream border-2 border-gold text-gold text-[11px] font-medium">
                  {i + 1}
                </span>
                <p className="text-gold text-xs uppercase tracking-widest font-medium mb-1">
                  {step.time}
                </p>
                <h3 className="font-display text-xl md:text-2xl text-charcoal mb-2">
                  {step.title}
                </h3>
                <p className="text-warm-gray text-sm leading-relaxed max-w-2xl">
                  {step.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SZCZEGÓŁY */}
      <section className="py-24 px-6 lg:px-12 bg-charcoal text-cream">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">
              Szczegóły
            </p>
            <h2 className="font-display text-4xl md:text-5xl mb-6">
              Wszystko, co musisz
              <br />
              <em className="text-gold">wiedzieć</em>
            </h2>
            <div className="gold-divider mb-8" />
            {/* TODO(owner): potwierdzić prawdziwe liczby — metraż, parking, kucharzy, warunki płatności (pyt. 4, 6, 7) */}
            <dl className="space-y-5">
              {[
                ["Pojemność", "do 300 gości"],
                ["Powierzchnia sali", "350 m²"],
                ["Ogród", "700 m² z altaną"],
                ["Parking", "80 miejsc parkingowych"],
                ["Kuchnia", "Własna, 4 kucharzy"],
                ["Catering", "W cenie wynajmu sali"],
                ["Dekoracja", "Podstawowa w cenie, pełna za dopłatą"],
                ["Płatność", "Raty, zaliczka od 20%"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex justify-between items-start border-b border-cream/10 pb-4"
                >
                  <dt className="text-cream/50 text-sm uppercase tracking-wide">{k}</dt>
                  <dd className="text-cream text-sm font-medium text-right ml-8">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="aspect-square bg-charcoal/40 rounded-sm flex items-center justify-center border border-cream/5">
            <div className="text-center text-cream/10">
              <div className="text-5xl mb-3">💒</div>
              <p className="text-xs uppercase tracking-widest">Zdjęcie wesela</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">
              Najczęstsze pytania
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-charcoal">
              Pytania <em className="text-gold">i odpowiedzi</em>
            </h2>
          </div>

          {/* TODO(owner): potwierdzić odpowiedzi — czy catering obowiązkowy, warunki zaliczki, alkoholu (pyt. 2, 6, 7) */}
          <div className="divide-y divide-charcoal/10 border-y border-charcoal/10">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                  <span className="font-display text-lg text-charcoal pr-4">
                    {f.q}
                  </span>
                  <span
                    className="shrink-0 text-gold transition-transform duration-300 group-open:rotate-45"
                    aria-hidden
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M10 4v12M4 10h12"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </summary>
                <p className="text-warm-gray text-sm leading-relaxed pt-4 pr-8">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 lg:px-12 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-4">
            Zarezerwuj termin wesela
          </h2>
          <p className="text-warm-gray mb-8">
            Skontaktuj się z nami — przedstawimy ofertę i pomożemy zaplanować idealny dzień.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/kontakt"
              className="px-8 py-4 bg-charcoal text-cream font-medium uppercase tracking-wider text-sm hover:bg-gold hover:text-charcoal transition-colors"
            >
              Napisz do nas
            </Link>
            <a
              href="tel:+48509114524"
              className="px-8 py-4 border border-charcoal/30 text-charcoal font-medium uppercase tracking-wider text-sm hover:border-gold hover:text-gold transition-colors"
            >
              Zadzwoń: 509 114 524
            </a>
          </div>
        </div>
      </section>
    </>
  );
}