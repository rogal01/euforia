import PageHero from "@/components/PageHero";
import EventCalculator from "@/components/EventCalculator";
import FloorplanPreviewer from "@/components/FloorplanPreviewer";
import TastingMenuEstimator from "@/components/TastingMenuEstimator";
import DateRadar from "@/components/DateRadar";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { Sparkles, Check, HeartHandshake, ShieldCheck } from "lucide-react";

export const metadata = buildMetadata({
  title: "Wesela i Zaślubiny Plenerowe — Sala Bankietowa Euforia",
  description:
    "Kompleksowa organizacja wesel marzeń w Sali Bankietowej Euforia w Ponikiew Dużej. Sala na 250 gości, ogród 700 m² z altaną na ślub cywilny/humanistyczny, własna kuchnia.",
  path: "/wesela",
  keywords: [
    "wesele",
    "organizacja wesela",
    "sala weselna Mazowsze",
    "wesele Ponikiew Duża",
    "wesele Różan",
    "ślub w plenerze",
    "ceremonia zaślubin",
  ],
});

const timeline = [
  {
    time: "15:00",
    title: "Przyjazd gości i powitanie w ogrodzie",
    desc: "Powitanie lampką schłodzonego prosecco i orzeźwiającymi lemoniadami rzemieślniczymi w otoczeniu zieleni ogrodu 700 m².",
  },
  {
    time: "16:00",
    title: "Uroczysta ceremonia zaślubin w plenerze",
    desc: "Przysięga małżeńska przy udekorowanej altanie kwiatowej w ogrodzie (lub w klimatyzowanej sali przy niesprzyjającej pogodzie).",
  },
  {
    time: "17:00",
    title: "Życzenia, toast szampanem i uroczysty obiad",
    desc: "Wprowadzenie Młodej Pary na salę główną, pierwszy wspólny toast i serwowanie dania głównego szefa kuchni.",
  },
  {
    time: "19:00",
    title: "Pierwszy taniec w chmurach i tort weselny",
    desc: "Magiczny pierwszy taniec w asyście ciężkiego dymu i zimnych iskier scenicznych, a następnie widowiskowe krojenie tortu.",
  },
  {
    time: "21:00",
    title: "Płonący pieczony udziec szefa kuchni",
    desc: "Flambirowana atrakcja kulinarna serwowana na środku sali z udziałem szefa kuchni i regionalnymi dodatkami.",
  },
  {
    time: "24:00",
    title: "Tradycyjne oczepiny i nocna zabawa",
    desc: "Zabawy integracyjne, serwowanie gorącego barszczu z kołdunami i taneczne szaleństwo do białego rana.",
  },
];

const faqs = [
  {
    q: "Ile gości może pomieścić sala podczas wesela?",
    a: "Sala główna pomieści do 250 gości w układzie biesiadnym lub do 140 gości w układzie eleganckich stołów okrągłych z zachowaniem obszernego parkietu tanecznego.",
  },
  {
    q: "Czy ceremonia zaślubin może odbyć się w Waszym ogrodzie?",
    a: "Tak. Posiadamy przygotowaną strefę plenerową z białą altaną, krzesłami dla gości i nagłośnieniem. W razie niepogody ceremonię przenosimy bez dopłaty do sali.",
  },
  {
    q: "Czy dysponujecie pokojami noclegowymi dla gości?",
    a: "Tak, na terenie obiektu znajduje się 20 komfortowych pokoi z łazienkami oraz luksusowy Apartament dla Nowożeńców z hydromasażem.",
  },
  {
    q: "Jakie menu serwujecie podczas przyjęcia weselnego?",
    a: "Wszystkie dania przygotowujemy we własnej kuchni. Posiadamy tradycyjną wędzarnię kurpiowską, a w menu uwzględniamy diety wegetariańskie, bezglutenowe i bezlaktozowe.",
  },
  {
    q: "Jak wygląda procedura rezerwacji terminu?",
    a: "Wstępnej rezerwacji dokonujemy na 7 dni. Gwarancją terminu jest podpisanie umowy oraz wpłata zaliczki. Zapewniamy gwarancję wyłączności — tylko 1 wesele w danym terminie.",
  },
];

export default function Wesela() {
  return (
    <>
      <PageHero
        eyebrow="Wesela Marzeń"
        title="Twój Niezapomniany "
        highlight="Dzień Ślubu"
        description="Sala Bankietowa Euforia w Ponikiew Dużej to połączenie luksusowej przestrzeni 350 m², malowniczego ogrodu plenerowego i wieloletniego doświadczenia w organizacji przyjęć weselnych."
      />

      {/* ── ATUTY WESELNE ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-white text-charcoal">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-semibold mb-3">
              Standard Euforii
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-charcoal">
              Kompleksowa Obsługa <em className="text-gold italic">Twojego Wesela</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Wyłączność Obiektu",
                desc: "Gwarantujemy, że w dniu Waszego ślubu cała sala 350 m², ogród 700 m² i parking są wyłącznie do Waszej dyspozycji.",
              },
              {
                title: "Ślub w Ogrodzie",
                desc: "Urokliwa biała altana, alejki kwiatowe i nagłośnienie plenerowe do ceremonii cywilnych lub humanistycznych.",
              },
              {
                title: "Autorska Kuchnia i Wędzarnia",
                desc: "Tradycyjne wędliny kurpiowskie, pieczony płonący udziec, stół wiejski oraz autorski słodki stół monoporcji.",
              },
              {
                title: "Scenografia Oświetleniowa",
                desc: "Zaawansowany system oświetlenia LED DMX i żyrandoli kryształowych, umożliwiający płynną zmianę klimatu od dnia do nocy.",
              },
              {
                title: "Pokoje dla Gości",
                desc: "20 klimatyzowanych pokoi hotelowych z łazienkami bezpośrednio na terenie obiektu oraz Apartament Młodej Pary.",
              },
              {
                title: "Dedykowany Koordynator",
                desc: "Opieka doświadczonego menedżera sali od pierwszego spotkania aż do pożegnania ostatnich gości o świcie.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="border border-charcoal/10 p-8 hover:border-gold/50 bg-cream/30 hover:bg-cream transition-all rounded-sm shadow-sm"
              >
                <div className="w-8 h-8 rounded-full bg-gold/20 text-gold flex items-center justify-center mb-4 font-bold">
                  <Check className="w-4 h-4" />
                </div>
                <h3 className="font-display text-xl text-charcoal font-bold mb-2">{f.title}</h3>
                <p className="text-warm-gray text-xs sm:text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INTERAKTYWNY RZUT SALI ── */}
      <FloorplanPreviewer />

      {/* ── KREATOR MENU & DEGUSTACJA ── */}
      <TastingMenuEstimator />

      {/* ── INTERAKTYWNY KALKULATOR KOSZTÓW WESELA ── */}
      <EventCalculator initialEventType="wesela" />

      {/* ── RADAR TERMINÓW ── */}
      <DateRadar />

      {/* ── HARMONOGRAM PRZYKŁADOWEGO DNIA ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-charcoal text-cream">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-semibold mb-3">
              Scenariusz Dnia Ślubu
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-cream">
              Przykładowy <em className="text-gold italic">Harmonogram</em> Wesela
            </h2>
            <p className="text-cream/70 text-sm mt-4 max-w-2xl mx-auto leading-relaxed">
              Każde wesele jest unikalne — poniższy scenariusz stanowi sprawdzoną bazę, którą wspólnie dostosujemy do Waszych marzeń i godziny ceremonii.
            </p>
          </div>

          <ol className="relative border-l border-gold/30 pl-8 space-y-10">
            {timeline.map((step, i) => (
              <li key={step.time} className="relative">
                <span className="absolute -left-[45px] top-0 flex items-center justify-center w-8 h-8 rounded-full bg-charcoal border-2 border-gold text-gold text-xs font-bold font-mono">
                  {i + 1}
                </span>
                <span className="text-gold text-xs uppercase tracking-widest font-mono font-semibold block mb-1">
                  {step.time}
                </span>
                <h3 className="font-display text-2xl text-cream font-bold mb-2">
                  {step.title}
                </h3>
                <p className="text-cream/70 text-xs sm:text-sm leading-relaxed max-w-2xl">
                  {step.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-white text-charcoal">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-semibold mb-3">
              Często Zadawane Pytania
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-charcoal">
              Wszystko o <em className="text-gold italic">Weselach w Euforii</em>
            </h2>
          </div>

          <div className="divide-y divide-charcoal/10 border-y border-charcoal/10">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                  <span className="font-display text-lg sm:text-xl text-charcoal font-bold pr-4">
                    {f.q}
                  </span>
                  <span className="shrink-0 text-gold transition-transform duration-300 group-open:rotate-45 font-mono text-xl">
                    +
                  </span>
                </summary>
                <p className="text-warm-gray text-xs sm:text-sm leading-relaxed pt-4 pr-6">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-20 px-6 lg:px-12 bg-charcoal text-cream text-center border-t border-gold/30">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-cream mb-4">
            Zarezerwujcie Swój Termin Wesela
          </h2>
          <p className="text-cream/70 mb-8 text-sm">
            Zapraszamy na spotkanie i degustację w Sali Euforia. Sprawdźmy dostępność Waszego terminu.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/kontakt"
              className="px-8 py-4 bg-gold hover:bg-gold-light text-charcoal font-semibold uppercase tracking-wider text-xs rounded-sm transition-all"
            >
              Napisz do nas
            </Link>
            <a
              href="tel:+48509114524"
              className="px-8 py-4 border border-cream/30 hover:border-gold text-cream hover:text-gold font-semibold uppercase tracking-wider text-xs rounded-sm transition-all"
            >
              Zadzwoń: 509 114 524
            </a>
          </div>
        </div>
      </section>
    </>
  );
}