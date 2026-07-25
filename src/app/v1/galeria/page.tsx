import PageHeroV1 from "@/components/v1/PageHeroV1";
import V1Shell from "@/components/v1/V1Shell";
import GaleriaGridV1 from "./GaleriaGridV1";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Galeria",
  description:
    "Galeria Sali Bankietowej Euforia — sala, ogród, wnętrze, ceremonie i detale. Ponikiew Duża, gm. Różan, woj. mazowieckie.",
  path: "/v1/galeria",
  keywords: [
    "galeria sali bankietowej",
    "zdjęcia sali weselnej",
    "sala weselna Ponikiew Duża",
    "ogród weselny",
  ],
});

export default function V1Galeria() {
  return (
    <V1Shell>
      <PageHeroV1
        eyebrow="Galeria"
        title="Nasze "
        highlight="realizacje"
        description="Zobacz salę, ogród i wnętrze Sali Bankietowej Euforia. Galeria jest aktualnie w przygotowaniu — wkrótce pełna dokumentacja."
      />

      <section className="py-24 px-8 lg:px-16 bg-cream">
        <div className="max-w-[1400px] mx-auto">
          <GaleriaGridV1 />
        </div>
      </section>
    </V1Shell>
  );
}
