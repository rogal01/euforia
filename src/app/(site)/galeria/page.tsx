import PageHero from "@/components/PageHero";
import BentoGallery from "@/components/BentoGallery";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Galeria Zdjęć — Sala Główna, Ogród, Kuchnia i Dekoracje",
  description:
    "Zobacz fotorelację z realizacji wesel i bankietów w Sali Bankietowej Euforia. Przestronna sala 350 m², ogród plenerowy 700 m² i autorska oprawa florystyczna.",
  path: "/galeria",
  keywords: [
    "galeria sala weselna",
    "zdjęcia sala bankietowa",
    "wesele Mazowsze zdjęcia",
    "ogród weselny Ponikiew",
    "dekoracje weselne",
  ],
});

export default function GaleriaPage() {
  return (
    <>
      <PageHero
        eyebrow="Galeria Realizacji"
        title="Nasze "
        highlight="wnętrza i plenery"
        description="Odkryj magię Sali Bankietowej Euforia. Prezentujemy salę główną, ceremonie w ogrodzie, kulinaria szefa kuchni oraz nastrojową oprawę świetlną."
      />

      <BentoGallery />
    </>
  );
}