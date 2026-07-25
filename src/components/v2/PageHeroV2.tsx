import Reveal from "./Reveal";
import CinemaImage from "./CinemaImage";
import { placeholder } from "@/lib/placeholder";

const CSS_VAR = (v: string) => ({ ["--v2-delay" as string]: v } as React.CSSProperties);

export default function PageHeroV2({
  eyebrow,
  title,
  highlight,
  description,
  image,
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  description?: string;
  image?: string;
}) {
  return (
    <section className="pt-40 pb-32 px-8 lg:px-16 relative overflow-hidden">
      {image && (
        <div className="absolute inset-0 z-0">
          <CinemaImage
            alt={`${title} ${highlight}`}
            src={image}
            fill
            className="!opacity-25"
            wrapperClassName="absolute inset-0 !block"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0c0a08]/60 via-[#0c0a08]/70 to-[#0c0a08]" />
        </div>
      )}
      <div className="max-w-[1400px] mx-auto relative z-10">
        <Reveal variant="fade-in">
          <p className="v2-draw-line v2-eyebrow mb-8">{eyebrow}</p>
        </Reveal>
        <h1
          className="font-[Playfair_Display] text-[clamp(3rem,8vw,7rem)] leading-[0.88] text-[#f5f0e8]"
          style={{ letterSpacing: "-0.04em", fontWeight: 400 }}
        >
          <span className="block v2-mask" style={CSS_VAR("120ms")}>{title}</span>
          <span className="block v2-mask" style={CSS_VAR("240ms")}>
            <em className="gold-text italic">{highlight}</em>
          </span>
        </h1>
        <Reveal delay={400} variant="fade-up">
          <div className="hairline w-24 mt-10 mb-8" />
        </Reveal>
        {description && (
          <Reveal delay={520} variant="fade-up">
            <p className="text-[#f5f0e8]/50 text-lg max-w-2xl leading-relaxed">{description}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}