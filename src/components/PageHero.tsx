import Link from "next/link";

export default function PageHero({
  eyebrow,
  title,
  highlight,
  description,
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  description?: string;
}) {
  return (
    <section className="relative pt-40 pb-24 bg-charcoal overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(201,168,76,0.15) 0%, transparent 70%), linear-gradient(180deg, #1c1917 0%, #292524 100%)",
        }}
      />
      <div className="relative max-w-5xl mx-auto px-6 lg:px-12 text-center">
        <nav className="text-cream/50 text-xs uppercase tracking-widest mb-8 flex justify-center gap-2">
          <Link href="/" className="hover:text-gold transition-colors">Start</Link>
          <span>/</span>
          <span className="text-gold">{eyebrow}</span>
        </nav>
        <p className="text-gold text-sm uppercase tracking-[0.3em] font-medium mb-6 animate-fade-in">
          {eyebrow}
        </p>
        <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-cream leading-none mb-6 animate-fade-up">
          {title} <em className="text-gold italic">{highlight}</em>
        </h1>
        <div className="gold-divider mx-auto animate-fade-up delay-200" />
        {description && (
          <p className="text-cream/70 text-lg leading-relaxed max-w-2xl mx-auto mt-8 animate-fade-up delay-300">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
