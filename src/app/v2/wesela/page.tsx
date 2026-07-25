import PageHeroV2 from "@/components/v2/PageHeroV2";
import V2Shell from "@/components/v2/V2Shell";
import Reveal, { RevealGroup } from "@/components/v2/Reveal";
import CinemaImage from "@/components/v2/CinemaImage";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { placeholder, PLACEHOLDER_SEEDS } from "@/lib/placeholder";

export const metadata = buildMetadata({
  title: "Wesela — sala na 300 osób w sercu Mazowsza",
  description:
    "Kompleksowa organizacja wesel w Sali Bankietowej Euforia w Ponikiew Dużej. Sala główna 350 m² na 300 gości, ogród na ceremonię, własna kuchnia, dekoracja i koordynator dnia weselnego.",
  path: "/v2/wesela",
  keywords: [
    "wesele Ponikiew Duża",
    "sala weselna Mazowsze",
    "wesele Różan",
    "organizacja wesela",
    "sala bankietowa na wesele",
  ],
});

const oferta = [
  { num: "01", title: "Sala główna", desc: "Przestronna sala 350 m² z konfigurowalnym układem stołów — od kameralnych 80 po wielkie przyjęcia na 300 gości. Profesjonalne oświetlenie LED budujące atmosferę przez całą noc.", seed: PLACEHOLDER_SEEDS.hero },
  { num: "02", title: "Ogród na ceremonię", desc: "Zielone 700 m² z naturalną sceną ślubną — idealne na plenerowe „Tak” przy zachodzie słońca oraz sesję zdjęciową w gronie świadków.", seed: PLACEHOLDER_SEEDS.garden },
  { num: "03", title: "Własna kuchnia", desc: "Czteroosobowy zespół kucharzy przygotowuje dania na miejscu — od powitalnego welcom drink, przez bankiet, po nocne słodkie stoisko.", seed: PLACEHOLDER_SEEDS.table },
  { num: "04", title: "Dekoracja i koordynacja", desc: "Florystyka, tekstylia, oświetlenie sceny oraz koordynator dnia weselnego pilnujący, by wszystko toczyło się w idealnym rytmie.", seed: PLACEHOLDER_SEEDS.detail },
];

const harmonogram = [
  { time: "15:00", title: "Powitanie gości", desc: "Welcom drink w ogrodzie, sesja plenerowa pary młodej i świadków, rozpoczynamy atmosferę wieczoru." },
  { time: "17:00", title: "Wejście i toast", desc: "Uroczyste wprowadzenie pary młodej do sali, pierwszy toast szampanem i powitalne słowo od koordynatora." },
  { time: "18:00", title: "Kolacja weselna", desc: "Bankiet serwowany z własnej kuchni — menu degustacyjne, zimne i gorące dania, strefa diet specjalnych." },
  { time: "21:00", title: "Pierwszy taniec", desc: "Oświetlenie LED buduje scenę dla pierwszego tańca; po nim otwarcie parkietu z DJ-em i nagłośnieniem." },
  { time: "00:30", title: "Nocne stoisko", desc: "Słodkie stoisko, czekoladowa fontanna i drugie danie — energia na dalszą część nocy." },
  { time: "03:00", title: "Zakończenie", desc: "Ostatni taniec, pożegnanie gości i oczepiny — koordynator dba o płynne zamknięcie wieczoru." },
];

const szczegoly = [
  { label: "Liczba gości", value: "80 — 300 osób" },
  { label: "Metraż sali głównej", value: "350 m²" },
  { label: "Ogród", value: "700 m²" },
  { label: "Parking", value: "80 miejsc" },
  { label: "Kuchnia", value: "Własna, 4 kucharzy" },
  { label: "Godziny wynajmu", value: "Po ustaleniu" },
];

const CSS_VAR = (v: string) => ({ ["--v2-delay" as string]: v } as React.CSSProperties);

export default function V2Wesela() {
  return (
    <V2Shell>
      <>
        <PageHeroV2
          eyebrow="Wesela"
          title="Twój wymarzony"
          highlight="dzień"
          image={placeholder(PLACEHOLDER_SEEDS.couple, 1920, 1080)}
          description="Sala Bankietowa Euforia to idealne miejsce na organizację wesela — od kameralnych uroczystości po wielkie przyjęcia na 300 gości."
        />

        {/* ── OFERTA — image-led grain-card grid ── */}
        <section className="pb-32 px-8 lg:px-16">
          <div className="max-w-[1400px] mx-auto">
            <Reveal variant="fade-in">
              <p className="v2-eyebrow mb-6">Oferta weselna</p>
            </Reveal>
            <h2 className="font-[Playfair_Display] text-[clamp(2.5rem,6vw,5rem)] leading-[0.92] text-[#f5f0e8] mb-16" style={{ letterSpacing: "-0.03em", fontWeight: 400 }}>
              <span className="block v2-mask" style={CSS_VAR("150ms")}>Kompleksowa <em className="gold-text italic">organizacja</em></span>
              <span className="block v2-mask" style={CSS_VAR("280ms")}>na każdym etapie.</span>
            </h2>

            <RevealGroup className="grid md:grid-cols-2 gap-px bg-[#d4af6a]/10" stagger={120} variant="fade-up">
              {oferta.map((o) => (
                <div key={o.num} className="grain-card bg-[#16120d] h-full border border-[#d4af6a]/10 hover:border-[#d4af6a]/40 transition-colors group">
                  <div className="v2-media aspect-[16/9] relative">
                    <CinemaImage alt={o.title} src={placeholder(o.seed, 800, 450)} fill />
                    <span className="v2-media-veil" />
                    <div className="v2-media-caption">
                      <p className="font-[Playfair_Display] text-5xl text-[#d4af6a]/40" style={{ letterSpacing: "-0.02em" }}>{o.num}</p>
                    </div>
                  </div>
                  <div className="p-10">
                    <h3 className="font-[Playfair_Display] text-3xl mb-4 text-[#f5f0e8] italic group-hover:text-[#d4af6a] transition-colors">{o.title}</h3>
                    <p className="text-sm text-[#f5f0e8]/50 leading-relaxed">{o.desc}</p>
                  </div>
                </div>
              ))}
            </RevealGroup>
          </div>
        </section>

        {/* ── HARMONOGRAM — staggered timeline ── */}
        <section className="py-32 px-8 lg:px-16 border-t border-[#d4af6a]/10">
          <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5">
              <Reveal variant="fade-in">
                <p className="v2-eyebrow mb-6">Harmonogram dnia</p>
                <h2 className="font-[Playfair_Display] text-[clamp(2rem,4.5vw,4rem)] leading-[0.95] text-[#f5f0e8]" style={{ letterSpacing: "-0.02em", fontWeight: 400 }}>
                  Każda godzina<br /><em className="gold-text italic">ma swój rytm.</em>
                </h2>
                <div className="hairline w-16 mt-8 mb-8" />
                <p className="text-sm text-[#f5f0e8]/50 leading-relaxed max-w-sm">
                  Przykładowy przebieg dnia weselnego dostosowujemy indywidualnie do preferencji pary młodej — to jedynie punkt odniesienia.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <div className="v2-timeline">
                {harmonogram.map((h, i) => (
                  <Reveal key={h.time} delay={i * 90} variant="slide-left">
                    <div className="v2-timeline-item">
                      <span className="v2-timeline-marker">{h.time}</span>
                      <h3 className="font-[Playfair_Display] text-2xl text-[#f5f0e8] italic mb-2">{h.title}</h3>
                      <p className="text-sm text-[#f5f0e8]/50 leading-relaxed max-w-md">{h.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── SZCZEGÓŁY — spec list + real image ── */}
        <section className="py-32 px-8 lg:px-16 border-t border-[#d4af6a]/10">
          <div className="max-w-[1400px] mx-auto grid md:grid-cols-2 gap-16 items-start">
            <Reveal variant="slide-right">
              <div>
                <p className="v2-eyebrow mb-6">Szczegóły techniczne</p>
                <h2 className="font-[Playfair_Display] text-[clamp(2rem,4vw,3.5rem)] leading-[0.95] text-[#f5f0e8] mb-10" style={{ letterSpacing: "-0.02em", fontWeight: 400 }}>
                  Liczby, które <em className="gold-text italic">mają znaczenie.</em>
                </h2>
                <div>
                  {szczegoly.map((s) => (
                    <div key={s.label} className="v2-spec-row">
                      <span className="v2-spec-label">{s.label}</span>
                      <span className="v2-spec-value">{s.value}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-[#f5f0e8]/30 mt-6">Dane orientacyjne — ostateczne ustalamy na spotkaniu.</p>
              </div>
            </Reveal>

            <Reveal delay={200} variant="slide-left">
              <div className="v2-media aspect-[4/5] relative">
                <CinemaImage alt="Sala główna przygotowana na wesele" src={placeholder(PLACEHOLDER_SEEDS.hero, 800, 1000)} fill />
                <span className="v2-media-veil" />
                <div className="v2-media-caption">
                  <p className="v2-eyebrow mb-2">Sala główna</p>
                  <p className="font-[Playfair_Display] text-2xl italic text-[#f5f0e8]">350 m² · do 300 gości</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-40 px-8 lg:px-16 text-center relative border-t border-[#d4af6a]/10 overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-25">
            <CinemaImage alt="Tło CTA wesela" src={placeholder(PLACEHOLDER_SEEDS.ceremony, 1920, 1080)} fill wrapperClassName="absolute inset-0 !block" />
            <div className="absolute inset-0 bg-[#0c0a08]/80" />
          </div>
          <div className="relative z-10">
            <Reveal variant="fade-in">
              <p className="v2-eyebrow mb-8">Zarezerwuj termin</p>
              <h2 className="font-[Playfair_Display] text-[clamp(2.5rem,7vw,6rem)] leading-[0.9] mb-12 text-[#f5f0e8]" style={{ letterSpacing: "-0.03em", fontWeight: 400 }}>
                Wasz <em className="gold-text italic">dzień</em><br />zaczyna się tutaj.
              </h2>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/v2/kontakt" className="cta-glow text-[11px] uppercase tracking-[0.25em] text-[#0c0a08] font-medium px-12 py-5" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  <span>Zarezerwuj termin</span>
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