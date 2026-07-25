export default function PageHeroV1({
  eyebrow, title, highlight, description,
}: {
  eyebrow: string; title: string; highlight: string; description?: string;
}) {
  return (
    <section className="pt-40 pb-24 px-8 lg:px-16 bg-[#1c1a18] text-[#f5f0e8]">
      <div className="max-w-[1400px] mx-auto text-center">
        <p className="text-[10px] uppercase tracking-[0.4em] text-[#8a6f3a] font-medium mb-6">{eyebrow}</p>
        <h1 className="font-[Playfair_Display] text-[clamp(3rem,6vw,5.5rem)] leading-[1] text-[#f5f0e8] mb-6" style={{ letterSpacing: "-0.02em" }}>
          {title}<em className="text-[#d4af6a] italic">{highlight}</em>
        </h1>
        <div className="w-16 h-px bg-[#d4af6a] mx-auto mb-8" />
        {description && (
          <p className="text-[#f5f0e8]/60 text-base max-w-2xl mx-auto leading-relaxed">{description}</p>
        )}
      </div>
    </section>
  );
}
