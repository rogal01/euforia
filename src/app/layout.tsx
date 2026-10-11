import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import { AmbienceProvider } from "@/components/AmbienceContext";
import CookieBanner from "@/components/CookieBanner";
import FloatingThemeSwitcher from "@/components/FloatingThemeSwitcher";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-playfair",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://salabankietowaeuforia.pl"),
  title: {
    default: "Sala Bankietowa Euforia | Wesela, Przyjęcia, Bankiety — Ponikiew Duża",
    template: "%s | Sala Bankietowa Euforia",
  },
  description:
    "Sala Bankietowa Euforia w Ponikiew Dużej — eleganckie wesela, przyjęcia, chrzciny, bankiety i uroczystości rodzinne. Nowoczesne wnętrze, niepowtarzalny klimat, ogród 700 m².",
  keywords: [
    "sala bankietowa",
    "wesele",
    "przyjęcie",
    "bankiet",
    "Ponikiew Duża",
    "Ostrołęka",
    "Ostrów Mazowiecka",
    "Różan",
    "Mazowsze",
  ],
  authors: [{ name: "Sala Bankietowa Euforia" }],
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: "Sala Bankietowa Euforia",
    title: "Sala Bankietowa Euforia — Wesela i uroczystości",
    description:
      "Elegancka sala bankietowa na wesela, przyjęcia i uroczystości w Ponikiew Dużej, woj. mazowieckie.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl" className={`${playfair.variable} ${outfit.variable}`}>
      <body className="min-h-[100dvh] flex flex-col bg-cream text-charcoal antialiased font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-charcoal focus:text-cream focus:px-4 focus:py-2 focus:text-sm"
        >
          Przejdź do treści
        </a>
        <AmbienceProvider>
          {children}
          <CookieBanner />
          <FloatingThemeSwitcher />
        </AmbienceProvider>
      </body>
    </html>
  );
}