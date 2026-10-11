import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    "",
    "/wesela",
    "/przyjecia",
    "/sala-konferencyjna",
    "/galeria",
    "/kontakt",
    "/v1",
    "/v1/wesela",
    "/v1/przyjecia",
    "/v1/sala-konferencyjna",
    "/v1/galeria",
    "/v1/kontakt",
    "/v2",
    "/v2/wesela",
    "/v2/przyjecia",
    "/v2/sala-konferencyjna",
    "/v2/galeria",
    "/v2/kontakt",
  ];
  return routes.map((r) => ({
    url: `${SITE_URL}${r}`,
    lastModified: now,
    changeFrequency: r === "" ? "weekly" : "monthly",
    priority: r === "" ? 1 : 0.7,
  }));
}