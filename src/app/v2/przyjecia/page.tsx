import PageHeroV2 from "@/components/v2/PageHeroV2";
import V2Shell from "@/components/v2/V2Shell";
import Reveal, { RevealGroup } from "@/components/v2/Reveal";
import CinemaImage from "@/components/v2/CinemaImage";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { placeholder, PLACEHOLDER_SEEDS } from "@/lib/placeholder";

export const metadata = buildMetadata({
  title: "Przyjęcia okolicznościowe — komunie, chrzciny, urodziny, rocznice",
  description:
    "Sala Euforia organizuje komunie, chrzciny, urodziny, rocznice ślubu i baby shower w Ponikiew Dużej. Menu dostosowane do okazji, dekoracja i obsługa w jednym miejscu.",
  path: "/v2/przyjecia",
  keywords: [
    "komunia Ponikiew Duża",
    "chrzciny Mazowsze",
    "urodziny sala bankietowa",
    "rocznica ślubu",
    "baby shower",
    "przyjęcia okolicznościowe",
  ],
});

const types = [
  {
    emoji: "🎓",
    title: "Komunie",
    desc: "Eleganckie przyjęcie komunijne z tradycyjnym menu, słodkim stołem i spokojną, rodzinną atmosferą.",
  },
  {
    emoji: "🕊️",
    title: "Chrzciny",
    desc: "Delikatna, elegancka oprawa ceremonii chrztu — od przyjęcia rodzinnego po niewielki bankiet dla najbliższych.",
  },
  {
    emoji: "🎂",
    title: "Urodziny",
    desc: "Kameralne lub huczne urodziny w gronie rodziny i przyjaciół — tort, menu, dekoracja i DJ na życzenie.",
  },
  {
    emoji: "💍",
    title: "Rocznice ślubu",
    desc: "Wyjątkowy obiad lub kolacja z okazji rocznicy — odnowienie przysięgi, ponowne zdjęcia i elegancki wieczór.",
  },
  {
    emoji: "👶",
    title: "Baby shower",
    desc: "Nowoczesne przyjęcie z okazji narodzin — pastelowa dekoracja, słodki stół i niezobowiązująca atmosfera.",
  },
  {
    emoji: "🥂",
    title: "Imprezy okolicznościowe",
    desc: "Jubileusze, odpusty, parapetówki i wszystkie inne uroczystości, które warto uczcić w eleganckim otoczeniu.",
  },
];

const wCenie = [
  "Wynajem sali na wyłączność",
  "Koordynator przyjęcia",
  "Indywidualnie skomponowane menu",
  "Obsługa kelnerska",
  "Standardowa dekoracja stołów (świeże kwiaty, świece)",
  "Profesjonalne nagłośnienie i oświetlenie",
  "Słodkie stoisko",
  "Bezpłatny parking dla gości",
  // TODO(owner): potwierdzić pełną listę elementów w pakiecie podstawowym
];

export default function V2Przyjecia() {
  return (
    <V2Shell>
      <>
        <PageHeroV2
          eyebrow="Przyjęcia"
          title="Każda okazja"
          highlight="ma swój rytm"
          image={placeholder(PLACEHOLDER_SEEDS.table, 1920, 1080)}
          description="Sala Euforia to idealne miejsce na każdą uroczystość rodzinną — od kameralnych po większe przyjęcia."
        />

        {/* ── TYPES — grain-card grid ── */}
        <section className="pb-32 px-8 lg:px-16">
          <div className="max-w-[1400px] mx-auto">
            <Reveal>
              <p className="v2-eyebrow mb-6">Rodzaje przyjęć</p>
            </Reveal>
            <Reveal delay={150}>
              <h2
                className="font-[Playfair_Display] text-[clamp(2rem,5vw,4.5rem)] leading-[0.92] text-[#f5f0e8] mb-16"
                style={{ letterSpacing: "-0.03em", fontWeight: 400 }}
              >
                Sześć okazji,
                <br />
                <em className="gold-text italic">jedno miejsce.</em>
              </h2>
            </Reveal>

            <RevealGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" stagger={90} variant="fade-up">
              {types.map((t, i) => (
                <div key={t.title} className="grain-card bg-[#16120d] h-full border border-[#d4af6a]/10 hover:border-[#d4af6a]/40 transition-colors group">
                  <div className="v2-media aspect-[4/3] relative">
                    <CinemaImage alt={t.title} src={placeholder(`przyjecie-${t.title}-${i}`, 600, 450)} fill />
                    <span className="v2-media-veil" />
                    <div className="v2-media-caption">
                      <p className="text-4xl">{t.emoji}</p>
                    </div>
                  </div>
                  <div className="p-10">
                    <h3 className="font-[Playfair_Display] text-3xl text-[#f5f0e8] italic mb-3 group-hover:text-[#d4af6a] transition-colors" style={{ letterSpacing: "-0.01em" }}>
                      {t.title}
                    </h3>
                    <p className="text-sm text-[#f5f0e8]/50 leading-relaxed">{t.desc}</p>
                  </div>
                </div>
              ))}
            </RevealGroup>
          </div>
        </section>

        {/* ── CO WCHODZI W CENĘ — spec list ── */}
        <section className="py-32 px-8 lg:px-16 border-t border-[#d4af6a]/10">
          <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="v2-eyebrow mb-6">W cenie przyjęcia</p>
                <h2
                  className="font-[Playfair_Display] text-[clamp(2rem,4.5vw,4rem)] leading-[0.95] text-[#f5f0e8]"
                  style={{ letterSpacing: "-0.02em", fontWeight: 400 }}
                >
                  Co <em className="gold-text italic">zapewniamy</em>
                  <br />
                  w standardzie.
                </h2>
                <div className="hairline w-16 mt-8 mb-8" />
                <p className="text-sm text-[#f5f0e8]/50 leading-relaxed max-w-sm">
                  Pakiet obejmuje wszystko, czego potrzeba do spokojnego przyjęcia —
                  resztę ustalamy indywidualnie na spotkaniu.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={200}>
                <ul className="space-y-1">
                  {wCenie.map((item) => (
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
            <p className="v2-eyebrow mb-8">Zarezerwuj termin</p>
            <h2
              className="font-[Playfair_Display] text-[clamp(2.5rem,7vw,6rem)] leading-[0.9] mb-12 text-[#f5f0e8]"
              style={{ letterSpacing: "-0.03em", fontWeight: 400 }}
            >
              Twoja <em className="gold-text italic">uroczystość</em>
              <br />
              czeka.
            </h2>
            <p className="text-[#f5f0e8]/50 max-w-md mx-auto mb-10 leading-relaxed">
              Wystarczy jeden telefon lub krótka wiadomość — wspólnie ustalimy termin,
              menu i charakter przyjęcia.
            </p>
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