import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Galeria — wnętrza, ogród i realizacje",
  description:
    "Galeria Sali Bankietowej Euforia — sala główna, ogród, ceremonie i detale z dotychczasowych uroczystości. Zobacz nasze wnętrza i realizacje w Ponikiew Dużej.",
  path: "/galeria",
  keywords: [
    "galeria",
    "zdjęcia sali bankietowej",
    "realizacje wesel",
    "wnętrza",
    "ogród",
    "Euforia Ponikiew",
  ],
});

export default function GaleriaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}