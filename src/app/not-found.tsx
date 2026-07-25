import Link from "next/link";

export const metadata = {
  title: "Nie znaleziono strony",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main
      id="main"
      className="min-h-screen flex flex-col items-center justify-center bg-cream text-charcoal px-6 text-center"
    >
      <p className="text-gold text-xs uppercase tracking-[0.3em] font-medium mb-6">
        Błąd 404
      </p>
      <h1 className="font-display text-5xl md:text-7xl leading-none mb-6">
        Strona, której szukasz,
        <br />
        <em className="text-gold">nie istnieje</em>
      </h1>
      <p className="text-warm-gray max-w-md mb-10 leading-relaxed">
        Link mógł się zmienić lub strona została przeniesiona. Wróć na stronę
        główną lub skontaktuj się z nami.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/"
          className="px-8 py-4 bg-charcoal text-cream font-medium uppercase tracking-wider text-sm hover:bg-gold hover:text-charcoal transition-colors"
        >
          Strona główna
        </Link>
        <Link
          href="/kontakt"
          className="px-8 py-4 border border-charcoal/30 text-charcoal font-medium uppercase tracking-wider text-sm hover:border-gold hover:text-gold transition-colors"
        >
          Kontakt
        </Link>
      </div>
    </main>
  );
}