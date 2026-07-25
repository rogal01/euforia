import PageHeroV2 from "@/components/v2/PageHeroV2";
import V2Shell from "@/components/v2/V2Shell";
import Reveal from "@/components/v2/Reveal";
import GaleriaClient, { GaleriaPhoto } from "@/components/v2/GaleriaClient";
import { buildMetadata } from "@/lib/seo";
import { placeholder, PLACEHOLDER_SEEDS } from "@/lib/placeholder";

export const metadata = buildMetadata({
  title: "Galeria — sala, ogród i realizacje",
  description:
    "Zobacz salę główną, ogród, ceremonie i detale realizacji Sali Bankietowej Euforia w Ponikiew Dużej.",
  path: "/v2/galeria",
  keywords: [
    "galeria sala bankietowa",
    "zdjęcia Euforia Ponikiew Duża",
    "wnętrze sali weselnej",
    "ogród na ceremonię",
  ],
});

const W = 900;
const H = 900;

const photos: GaleriaPhoto[] = [
  { id: 1, category: "Sala",      caption: "Sala główna — bankiet",       src: placeholder(PLACEHOLDER_SEEDS.hero, W, H),     span: 2 },
  { id: 2, category: "Ogród",     caption: "Ogród latem",                  src: placeholder(PLACEHOLDER_SEEDS.garden, W, H) },
  { id: 3, category: "Detale",    caption: "Florystyka stołowa",           src: placeholder(PLACEHOLDER_SEEDS.detail, W, H) },
  { id: 4, category: "Ceremonia", caption: "Ceremonia plenerowa",          src: placeholder(PLACEHOLDER_SEEDS.ceremony, W, H) },
  { id: 5, category: "Sala",      caption: "Stół weselny",                 src: placeholder(PLACEHOLDER_SEEDS.table, W, H) },
  { id: 6, category: "Ogród",     caption: "Scena ślubna w ogrodzie",      src: placeholder(`${PLACEHOLDER_SEEDS.garden}-scena`, W, H) },
  { id: 7, category: "Detale",    caption: "Oświetlenie LED",              src: placeholder(`${PLACEHOLDER_SEEDS.detail}-led`, W, H) },
  { id: 8, category: "Ceremonia", caption: "Powitanie gości",              src: placeholder(`${PLACEHOLDER_SEEDS.couple}-welcome`, W, H), span: 2 },
  { id: 9, category: "Sala",      caption: "Sala — układ teatralny",       src: placeholder(`${PLACEHOLDER_SEEDS.hero}-teatr`, W, H) },
  { id: 10, category: "Ogród",    caption: "Ogród — zachód słońca",        src: placeholder(`${PLACEHOLDER_SEEDS.garden}-sunset`, W, H) },
  { id: 11, category: "Detale",   caption: "Słodkie stoisko",              src: placeholder(`${PLACEHOLDER_SEEDS.detail}-sweet`, W, H) },
  { id: 12, category: "Ceremonia", caption: "Pierwszy taniec",             src: placeholder(`${PLACEHOLDER_SEEDS.couple}-dance`, W, H) },
];

export default function V2Galeria() {
  return (
    <V2Shell>
      <>
        <PageHeroV2
          eyebrow="Galeria"
          title="Nasze"
          highlight="realizacje"
          image={placeholder(PLACEHOLDER_SEEDS.detail, 1920, 1080)}
          description="Zobacz salę, ogród i wybrane realizacje z dotychczasowych uroczystości. Wybierz kategorię, aby zawęzić widok."
        />

        <section className="pb-32 px-8 lg:px-16">
          <div className="max-w-[1400px] mx-auto">
            <Reveal delay={150}>
              <GaleriaClient photos={photos} />
            </Reveal>
            <p className="text-xs text-[#f5f0e8]/30 mt-10 max-w-md">
              Zdjęcia są tymczasowymi placeholderami. Finalna galeria zostanie uzupełniona po sesji właściciela.
            </p>
          </div>
        </section>
      </>
    </V2Shell>
  );
}