import Link from "next/link";
import PageHeroV1 from "@/components/v1/PageHeroV1";
import V1Shell from "@/components/v1/V1Shell";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Wesela",
  description:
    "Sala Bankietowa Euforia — wesela w Ponikiew Dużej. Sala na 300 gości, ogród 700 m², ceremonia plenerowa, własna kuchnia, koordynator dnia weselnego. Ponikiew Duża, gm. Różan, woj. mazowieckie.",
  path: "/v1/wesela",
  keywords: [
    "wesele Ponikiew Duża",
    "sala weselna",
    "wesele Różan",
    "sala na wesele Mazowsze",
    "ceremonia w plenerze",
    "ogród weselny",
  ],
});

const oferta = [
  {
    num: "01",
    title: "Pakiet Klasyczny",
    desc: "Sala, menu, obsługa kelnerska, podstawowa dekoracja i koordynator dnia weselnego.",
    includes: [
      "Wynajem sali na 8 godzin",
      "Menu 3-daniowe + bufet",
      "Obsługa kelnerska",
      "Koordynator dnia",
    ],
  },
  {
    num: "02",
    title: "Pakiet Ogrodowy",
    desc: "Wszystko z Klasycznego, a do tego ceremonia plenerowa w ogrodzie i dekoracja florystyczna.",
    includes: [
      "Ceremonia w ogrodzie",
      "Dekoracja florystyczna",
      "Łuk ślubny i podświetlenie",
      "Oprawa muzyczna ceremonii",
    ],
  },
  {
    num: "03",
    title: "Pakiet Autorski",
    desc: "Indywidualny projekt uroczystości — od koncepcji scenograficznej po menu degustacyjne.",
    includes: [
      "Indywidualna scenografia",
      "Menu degustacyjne",
      "Stroiki i papeteria",
      "Pełna koordynacja tygodnia",
    ],
  },
];

const harmonogram = [
  { time: "14:00", title: "Przyjazd gości", desc: "Powitanie lampką wina musującego i przekąskami na zimno." },
  { time: "15:00", title: "Ceremonia", desc: "Ślub cywilny lub konkordatowy w ogrodzie albo w sali." },
  { time: "16:30", title: "Życzenia i toast", desc: "Czas na wspólne pamiątkowe zdjęcia i gratulacje." },
  { time: "17:30", title: "Uroczysta kolacja", desc: "Trzy dania serwowane do stołu — klasyczne menu weselne." },
  { time: "20:00", title: "Tort i oczepiny", desc: "Krojenie tortu, tradycyjne oczepiny, zabawa przy muzyce." },
  { time: "21:00", title: "Parkiet do rana", desc: "DJ lub zespół, bufet zimny, bar z drinkami do końca imprezy." },
  { time: "02:00", title: "Drugie śniadanie", desc: "Bufet śniadaniowy dla pary młodej i nocujących gości." },
];

const szczegoly = [
  "Sala główna 350 m² z klimatyzacją i oświetleniem LED",
  "Ogród 700 m² z podświetlanym łukiem na ceremonię",
  "Własna kuchnia i czterech kucharzy z wieloletnim doświadczeniem",
  "Profesjonalne nagłośnienie konferencyjne i parkiet taneczny",
  "Szatnia dla gości i pokój dla pary młodej",
  "Koordynator dnia weselnego — w cenie każdego pakietu",
  "Darmowy parking na 80 miejsc i podjazd dla osób z niepełnosprawnościami",
  "Możliwość przygotowania menu wegetariańskiego, wegańskiego i bezglutenowego",
];

export default function V1Wesela() {
  return (
    <V1Shell>
      <PageHeroV1
        eyebrow="Wesela"
        title="Twój wymarzony "
        highlight="dzień weselny"
        description="Sala Bankietowa Euforia to miejsce stworzone z myślą o najważniejszym dniu — od kameralnej ceremonii w ogrodzie po wielkie przyjęcie na 300 gości."
      />

      {/* ── OFERTA ── */}
      <section className="py-24 px-8 lg:px-16 bg-cream">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16 max-w-3xl">
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#8a6f3a] font-medium mb-6">
              Pakiety weselne
            </p>
            <h2
              className="font-[Playfair_Display] text-[clamp(2rem,4vw,3.5rem)] leading-[1] text-[#1c1a18]"
              style={{ letterSpacing: "-0.02em" }}
            >
              Trzy propozycje,<br />
              <em className="text-[#d4af6a] italic">jedno wyjątkowe wesele.</em>
            </h2>
            {/* TODO(owner): uzupełnić realne ceny pakietów i różnice w menu. PYTANIA_WLASCICIEL.md §2. */}
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-[#1c1a18]/10">
            {oferta.map((p) => (
              <article key={p.num} className="bg-[#faf8f4] p-10 flex flex-col">
                <p className="text-[10px] font-mono text-[#d4af6a] mb-6">{p.num}</p>
                <h3 className="font-[Playfair_Display] text-2xl text-[#1c1a18] mb-4">
                  {p.title}
                </h3>
                <p className="text-sm text-[#1c1a18]/60 leading-relaxed mb-8">{p.desc}</p>
                <ul className="space-y-3 mt-auto pt-6 border-t border-[#1c1a18]/10">
                  {p.includes.map((line) => (
                    <li key={line} className="flex items-start gap-3 text-sm text-[#1c1a18]/70">
                      <span className="text-[#d4af6a] mt-0.5">✦</span>
                      {line}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── HARMONOGRAM DNIA ── */}
      <section className="py-24 px-8 lg:px-16 bg-[#1c1a18] text-[#f5f0e8]">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-16">
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#8a6f3a] font-medium mb-6">
              Harmonogram dnia
            </p>
            <h2
              className="font-[Playfair_Display] text-[clamp(2rem,4vw,3.5rem)] leading-[1] mb-8"
              style={{ letterSpacing: "-0.02em" }}
            >
              Spokojne tempo,<br />
              <em className="text-[#d4af6a] italic">dopracowane szczegóły.</em>
            </h2>
            <p className="text-[#f5f0e8]/60 text-sm leading-relaxed max-w-md mb-8">
              Proponujemy plan dnia, który prowadzi gości bez pośpiechu — od pierwszego
              toastu do drugiego śniadania. Każdy punkt można dopasować.
            </p>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#f5f0e8]/40">
              {/* TODO(owner): potwierdzić godziny i dodać wariant z barem po 23:00. */}
              Godziny orientacyjne
            </p>
          </div>

          <ol className="space-y-6">
            {harmonogram.map((h, i) => (
              <li key={h.time} className="flex gap-6 pb-6 border-b border-[#f5f0e8]/10 last:border-0">
                <div className="shrink-0 w-16 pt-1">
                  <p className="font-[Playfair_Display] text-2xl text-[#d4af6a] italic">
                    {h.time}
                  </p>
                </div>
                <div className="flex-1">
                  <h3 className="font-[Playfair_Display] text-xl mb-1">
                    {String(i + 1).padStart(2, "0")}. {h.title}
                  </h3>
                  <p className="text-sm text-[#f5f0e8]/60 leading-relaxed">{h.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── SZCZEGÓŁY ── */}
      <section className="py-24 px-8 lg:px-16 bg-cream">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#8a6f3a] font-medium mb-6">
              Szczegóły oferty
            </p>
            <h2
              className="font-[Playfair_Display] text-[clamp(2rem,4vw,3.5rem)] leading-[1] text-[#1c1a18]"
              style={{ letterSpacing: "-0.02em" }}
            >
              Co <em className="text-[#d4af6a] italic">zawsze</em><br />
              jest w cenie.
            </h2>
          </div>
          <ul className="space-y-0">
            {szczegoly.map((s) => (
              <li
                key={s}
                className="flex items-start gap-4 py-5 border-b border-[#1c1a18]/10 last:border-0"
              >
                <span className="text-[#d4af6a] mt-1">✦</span>
                <p className="text-sm text-[#1c1a18]/70 leading-relaxed">{s}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-8 lg:px-16 bg-[#1c1a18] text-[#f5f0e8] text-center">
        <div className="max-w-2xl mx-auto">
          <h2
            className="font-[Playfair_Display] text-[clamp(2rem,4vw,3rem)] italic mb-6"
            style={{ letterSpacing: "-0.02em" }}
          >
            Sprawdźmy razem dostępny termin.
          </h2>
          <p className="text-[#f5f0e8]/60 text-sm leading-relaxed mb-10 max-w-md mx-auto">
            Opowiedz nam o swoim weselu — liczbie gości, planowanej dacie i wizji.
            W ciągu jednego dnia roboczego wrócimy z odpowiedzią.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/v1/kontakt"
              className="text-xs uppercase tracking-[0.25em] text-[#1c1a18] bg-[#d4af6a] px-10 py-4 hover:bg-[#f0d18a] transition-colors"
            >
              Napisz do nas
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
