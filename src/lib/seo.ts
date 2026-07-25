export const SITE_URL = "https://salabankietowaeuforia.pl";
export const SITE_NAME = "Sala Bankietowa Euforia";

export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description,
  path,
  keywords,
  noIndex,
}: SeoConfig) {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "pl_PL",
      type: "website",
    },
  };
}