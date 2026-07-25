import PageHero from "@/components/PageHero";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Przyjęcia — komunie, chrzciny, urodziny, rocznice",
  description:
    "Przyjęcia rodzinne w Sali Bankietowej Euforia: komunie, chrzciny, urodziny i rocznice ślubu. Spersonalizowane menu, dekoracja i oprawa w Ponikiew Dużej, woj. mazowieckie.",
  path: "/przyjecia",
  keywords: [
    "komunia",
    "chrzciny",
    "urodziny",
    "rocznica ślubu",
    "przyjęcie rodzinne",
    "sala na komunie",
    "sala na chrzciny",
  ],
});

const mainTypes = [
  {
    emoji: "🎓",
    title: "Komunie",
    desc: "Tradycyjne przyjęcie komunijne w eleganckiej oprawie. Spokojna, rodzinna atmosfera, menu dostosowane do dzieci i dorosłych, dekoracja w stylu uroczystym.",
    href: "#komunie",
  },
  {
    emoji: "🕊️",
    title: "Chrzciny",
    desc: "Delikatna i elegancka oprawa ceremonii chrztu. Kameralna sala z miejscem dla najmłodszych gości, aneks dla dzieci i pełne wsparcie w organizacji.",
    href: "#chrzciny",
  },
  {
    emoji: "🎂",
    title: "Urodziny",
    desc: "Urodziny w gronie rodziny i przyjaciół — kameralna kolacja, przyjęcie z tortem albo wielka impreza tematyczna. Menu, dekoracja i oprawa dopasowane do jubilata.",
    href: "#urodziny",
  },
  {
    emoji: "💍",
    title: "Rocznice ślubu",
    desc: "Obiady i przyjęcia z okazji rocznic — od srebrnej po diamentową. Elegancka oprawa, spersonalizowane menu i miejsce na wspomnienia.",
    href: "#rocznice",
  },
];

const otherTypes = [
  {
    emoji: "🎁",
    title: "Baby shower / gender reveal",
    desc: "Stylowe przyjęcia z okazji ciąży — dekoracje, torty i niespodzianki dla przyszłych rodziców.",
  },
  {
    emoji: "🏆",
    title: "Imprezy okolicznościowe",
    desc: "Rozpoczęcia roku szkolnego, jubileusze, odpusty i wszystkie inne uroczystości — dopasowujemy się do Waszych potrzeb.",
  },
];

// TODO(owner): potwierdzić listę elementów wliczonych w cenę (pyt. 2)
const includedItems = [
  "Wynajem sali na wyłączność",
  "Ustawienie stołów i krzeseł według scenariusza",
  "Podstawowa dekoracja stołów (świece, obrusy, serwetki)",
  "Menu przygotowane przez własną kuchnię",
  "Obsługa kelnerska przez cały czas przyjęcia",
  "Koordynator dnia na miejscu",
  "Klimatyzacja i oświetlenie dekoracyjne",
  "Bezpłatny parking dla gości",
];

export default function Przyjecia() {
  return (
    <>
      <PageHero
        eyebrow="Przyjęcia"
        title="Twoje "
        highlight="przyjęcie"
        description="Sala Euforia to idealne miejsce na każdą rodzinną uroczystość — od kameralnych obiadów po wielkie przyjęcia z rodziną i przyjaciółmi."
      />

      {/* KATEGORIE GŁÓWNE */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">
              Przyjęcia rodzinne
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-charcoal">
              Cztery najczęstsze
              <br />
              <em className="text-gold">okazje</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {mainTypes.map((t) => (
              <article
                key={t.title}
                id={t.href.replace("#", "")}
                className="bg-cream border border-charcoal/5 p-8 hover:border-gold/40 hover:shadow-lg transition-all group"
              >
                <div className="text-4xl mb-5" aria-hidden>
                  {t.emoji}
                </div>
                <h3 className="font-display text-2xl text-charcoal mb-3">
                  {t.title}
                </h3>
                <p className="text-warm-gray text-sm leading-relaxed">{t.desc}</p>
              </article>
            ))}
          </div>

          {otherTypes.length > 0 && (
            <div className="mt-16">
              <div className="text-center mb-10">
                <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-3">
                  I inne okazje
                </p>
                <h3 className="font-display text-2xl md:text-3xl text-charcoal">
                  Organizujemy również
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {otherTypes.map((t) => (
                  <article
                    key={t.title}
                    className="bg-cream border border-charcoal/5 p-8 hover:border-gold/40 transition-all"
                  >
                    <div className="text-3xl mb-4" aria-hidden>
                      {t.emoji}
                    </div>
                    <h4 className="font-display text-xl text-charcoal mb-3">
                      {t.title}
                    </h4>
                    <p className="text-warm-gray text-sm leading-relaxed">{t.desc}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CO WCHODZI W CENĘ */}
      <section className="py-24 px-6 lg:px-12 bg-charcoal text-cream">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">
              Co w cenie
            </p>
            <h2 className="font-display text-4xl md:text-5xl mb-6">
              Co wchodzi
              <br />
              <em className="text-gold">w cenę przyjęcia</em>
            </h2>
            <div className="gold-divider mb-8" />
            <p className="text-cream/70 leading-relaxed">
              Przygotowując ofertę, staramy się, żebyście nie musieli martwić
              się o żadne detale. W standardowej cenie przyjęcia znajdziecie:
            </p>
          </div>
          <ul className="space-y-4">
            {includedItems.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-cream/80 text-sm leading-relaxed pb-4 border-b border-cream/10 last:border-none"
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
      </section>

      {/* SZCZEGÓŁY / POJEMNOŚĆ */}
      {/* TODO(owner): potwierdzić pojemność sali na mniejsze przyjęcia (pyt. 4) */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">
              Szczegóły
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-charcoal">
              <em className="text-gold">Dopasowane</em> do Was
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { k: "Min. liczba gości", v: "20 osób" },
              { k: "Maks. w sali głównej", v: "do 300 osób" },
              { k: "Czas trwania", v: "6–10 godzin" },
              { k: "Menu", v: "Zimna płyta, obiad, deser, tort" },
              { k: "Aneks dla dzieci", v: "Tak, dostępny" },
              { k: "Dekoracja", v: "Podstawowa w cenie" },
            ].map((row) => (
              <div
                key={row.k}
                className="border-l-2 border-gold pl-6 py-2"
              >
                <p className="text-xs uppercase tracking-widest text-warm-gray mb-1">
                  {row.k}
                </p>
                <p className="font-display text-xl text-charcoal">{row.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 lg:px-12 bg-charcoal/3 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-4">
            Chcesz zorganizować przyjęcie?
          </h2>
          <p className="text-warm-gray mb-8">
            Zadzwoń lub napisz — ustalimy szczegóły i przygotujemy ofertę
            dopasowaną do Waszej okazji.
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
              509 114 524
            </a>
          </div>
        </div>
      </section>
    </>
  );
}