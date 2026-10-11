"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Sparkles,
  MapPin,
  Phone,
  ArrowRight,
  ShieldCheck,
  Award,
  Users,
  TreePine,
  ChefHat,
  Hotel,
  Sun,
  Moon
} from "lucide-react";
import AmbienceSwitcher from "@/components/AmbienceSwitcher";
import { useAmbience } from "@/components/AmbienceContext";
import FloorplanPreviewer from "@/components/FloorplanPreviewer";
import TastingMenuEstimator from "@/components/TastingMenuEstimator";
import DateRadar from "@/components/DateRadar";
import BentoGallery from "@/components/BentoGallery";
import EventCalculator from "@/components/EventCalculator";

export default function Home() {
  const { mode } = useAmbience();

  return (
    <>
      {/* ── HERO SECTION WITH DAY-TO-NIGHT AMBIENCE ── */}
      <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20">
        {/* Dynamic Background Image & Ambience Lighting Layers */}
        <div className="absolute inset-0 bg-[#0c0a08]">
          <Image
            src="/drone_shot.jpg"
            alt="Sala Bankietowa Euforia z drona"
            fill
            sizes="100vw"
            priority
            className={`object-cover object-center transition-all duration-1000 ${
              mode === "night"
                ? "opacity-30 scale-105 filter brightness-75 contrast-125 saturate-110"
                : "opacity-45 scale-100 filter brightness-105 contrast-100 saturate-105"
            }`}
          />

          {/* Ambience Lighting Gradient Overlay */}
          <div
            className={`absolute inset-0 transition-opacity duration-1000 ${
              mode === "night"
                ? "opacity-90"
                : "opacity-60"
            }`}
            style={{
              background:
                mode === "night"
                  ? "radial-gradient(ellipse at 30% 60%, rgba(201,168,76,0.18) 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(212,175,106,0.12) 0%, transparent 50%), linear-gradient(180deg, rgba(12,10,8,0.5) 0%, rgba(12,10,8,0.75) 50%, rgba(12,10,8,0.98) 100%)"
                  : "radial-gradient(ellipse at 50% 30%, rgba(240,209,138,0.2) 0%, transparent 60%), linear-gradient(180deg, rgba(28,25,23,0.3) 0%, rgba(28,25,23,0.5) 50%, rgba(28,25,23,0.9) 100%)",
            }}
          />

          {/* Subtle gold grid texture */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(201,168,76,0.04) 0px, rgba(201,168,76,0.04) 1px, transparent 1px, transparent 40px)",
            }}
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto py-16">
          {/* Ambience Switcher in Hero */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block mb-6"
          >
            <AmbienceSwitcher />
          </motion.div>

          <p className="text-gold text-xs sm:text-sm uppercase tracking-[0.35em] mb-4 font-mono font-medium animate-fade-in flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-gold" />
            <span>Ponikiew Duża · Serce Mazowsza</span>
            <Sparkles className="w-4 h-4 text-gold" />
          </p>

          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-cream leading-[1.05] mb-6 tracking-tight">
            Miejsce, gdzie <em className="text-gold italic font-normal">celebracja</em>
            <br />
            staje się sztuką
          </h1>

          <div className="gold-divider mx-auto mb-8 animate-fade-up" />

          <p className="text-cream/80 text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-10 font-light">
            Ekskluzywna sala bankietowa na <strong>wesela do 250 gości</strong>. Klimatyzowana przestrzeń 350 m², urokliwy ogród 700 m² do ceremonii plenerowych oraz autorska kuchnia kurpiowska.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/kontakt"
              className="w-full sm:w-auto px-9 py-4 bg-gold hover:bg-gold-light text-charcoal font-semibold uppercase tracking-wider text-xs rounded-sm transition-all shadow-xl hover:shadow-gold/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Zapytaj o wolny termin 2026/2027</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="#kalkulator"
              className="w-full sm:w-auto px-9 py-4 border border-gold/50 hover:border-gold text-gold hover:bg-gold/10 font-medium uppercase tracking-wider text-xs rounded-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Kalkulator kosztów przyjęcia</span>
            </Link>
          </div>

          {/* Trust Highlights Badges */}
          <div className="mt-14 pt-8 border-t border-cream/15 grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded bg-cream/10 text-gold shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-cream">Do 250 Gości</p>
                <p className="text-[11px] text-cream/60">350 m² klimatyzacji</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded bg-cream/10 text-gold shrink-0">
                <TreePine className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-cream">Ogród 700 m²</p>
                <p className="text-[11px] text-cream/60">Śluby w plenerze</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded bg-cream/10 text-gold shrink-0">
                <ChefHat className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-cream">Własna Kuchnia</p>
                <p className="text-[11px] text-cream/60">Wędzarnia kurpiowska</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded bg-cream/10 text-gold shrink-0">
                <Hotel className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-cream">20 Pokoi Hotelowych</p>
                <p className="text-[11px] text-cream/60">Apartament Młodych</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── EDITORIAL PHILOSOPHY BAR ── */}
      <section className="bg-charcoal py-14 px-6 lg:px-12 text-center border-y border-gold/20">
        <div className="max-w-4xl mx-auto">
          <p className="font-display text-xl sm:text-2xl md:text-3xl italic text-gold leading-relaxed">
            „Prawdziwy luksus to spokój, doskonały smak i pewność, że w tym najważniejszym dniu cały obiekt tętni życiem wyłącznie dla Was i Waszych gości.”
          </p>
          <span className="block mt-3 text-xs uppercase tracking-[0.25em] text-cream/50 font-mono">
            — Zespół Sali Bankietowej Euforia · Ponikiew Duża
          </span>
        </div>
      </section>

      {/* ── O NAS / ASYMMETRIC STORY ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-cream text-charcoal">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-semibold mb-3">
              Piętnaście Lat Tradycji
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-charcoal leading-tight mb-6">
              Niepowtarzalne chwile
              <br />
              <em className="text-gold italic font-normal">w sercu Mazowsza</em>
            </h2>
            <div className="gold-divider mb-8" />
            <p className="text-warm-gray leading-relaxed mb-5 text-sm sm:text-base">
              Sala Bankietowa Euforia w Ponikiew Dużej powstała z pasji do polskiej gościnności i elegancji. Nasza przestronna sala o powierzchni 350 m² z naturalnym dębowym parkietem, kryształowymi żyrandolami oraz bezprogowym wyjściem na zielony ogród tworzy idealne tło dla najpiękniejszych wspomnień.
            </p>
            <p className="text-warm-gray leading-relaxed mb-8 text-sm sm:text-base">
              Nie korzystamy z gotowych półproduktów ani cateringu zewnętrznego — wszystkie dania przygotowujemy na miejscu w oparciu o tradycyjne receptury, własną wędzarnię wędlin kurpiowskich i świeże składniki od lokalnych dostawców.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <Link
                href="/kontakt"
                className="px-7 py-3.5 bg-charcoal text-cream hover:bg-gold hover:text-charcoal text-xs uppercase tracking-widest font-semibold transition-all rounded-sm"
              >
                Umów wizytę w sali
              </Link>
              <a
                href="tel:+48509114524"
                className="px-7 py-3.5 border border-charcoal/30 hover:border-gold hover:text-gold text-charcoal text-xs uppercase tracking-widest font-medium transition-all rounded-sm"
              >
                Zadzwoń: 509 114 524
              </a>
            </div>
          </div>

          {/* Asymmetric Image Showcase Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 aspect-[16/9] rounded-sm overflow-hidden relative shadow-lg border border-charcoal/10">
              <Image
                src="https://picsum.photos/seed/euforia-story-main/1200/700"
                alt="Wnętrze sali Euforia"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-cream">
                <span className="text-[10px] uppercase tracking-widest text-gold font-mono">01 · Przestrzeń</span>
                <p className="font-display italic text-lg text-cream">Sala Główna i Parkiet Dębowy</p>
              </div>
            </div>

            <div className="aspect-square rounded-sm overflow-hidden relative shadow-md border border-charcoal/10">
              <Image
                src="https://picsum.photos/seed/euforia-story-garden/800/800"
                alt="Ogród Euforia"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent" />
              <div className="absolute bottom-3 left-3 text-cream">
                <span className="text-[9px] uppercase tracking-widest text-gold font-mono">02 · Plener</span>
                <p className="font-display italic text-sm">Ogród 700 m²</p>
              </div>
            </div>

            <div className="aspect-square rounded-sm overflow-hidden relative shadow-md border border-charcoal/10">
              <Image
                src="https://picsum.photos/seed/euforia-story-food/800/800"
                alt="Kuchnia Euforii"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent" />
              <div className="absolute bottom-3 left-3 text-cream">
                <span className="text-[9px] uppercase tracking-widest text-gold font-mono">03 · Kulinaria</span>
                <p className="font-display italic text-sm">Autorskie Menu</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 1. DESIGN SPELL: INTERACTIVE FLOORPLAN PREVIEWER ── */}
      <FloorplanPreviewer />

      {/* ── 2. DESIGN SPELL: TASTING MENU & COURSE ESTIMATOR ── */}
      <TastingMenuEstimator />

      {/* ── 3. COMPREHENSIVE EVENT PRICING CALCULATOR ── */}
      <EventCalculator />

      {/* ── 4. DESIGN SPELL: SEASONALITY & DATE RADAR ── */}
      <DateRadar />

      {/* ── 5. ASYMMETRIC BENTO GRID GALLERY 2.0 ── */}
      <BentoGallery />

      {/* ── VENUE LOCATION & ACCESS ── */}
      <section className="py-20 bg-cream text-charcoal border-t border-charcoal/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 mb-10">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">
              Dojazd i Lokalizacja
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-charcoal">
              Jak Do Nas Trafić?
            </h2>
            <p className="text-warm-gray mt-3 text-sm">
              Ponikiew Duża, gmina Różan — trasa Ostrów Mazowiecka – Różan, bezpośredni zjazd w kierunku Ostrołęki. 200 m po lewej stronie, obszerny oświetlony parking na 100 samochodów.
            </p>
          </div>
        </div>

        <div className="w-full h-[450px] bg-charcoal/10 relative">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2395.2!2d21.8!3d52.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTLCsDU0JzAwLjAiTiAyMcKwNDgnMDAuMCJF!5e0!3m2!1spl!2spl!4v1"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Lokalizacja Sala Bankietowa Euforia Ponikiew Duża"
          />
        </div>
      </section>

      {/* ── FINAL EDITORIAL CTA ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-charcoal text-cream text-center relative overflow-hidden border-t border-gold/30">
        <div className="max-w-3xl mx-auto relative z-10">
          <p className="text-xs uppercase tracking-[0.35em] text-gold font-semibold mb-5">
            Twój Dzień w Sali Euforia
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-cream leading-tight mb-6">
            Każda wielka chwila
            <br />
            <em className="text-gold italic font-normal">zaczyna się od spotkania</em>
          </h2>
          <p className="text-cream/70 mb-10 leading-relaxed text-sm sm:text-base max-w-2xl mx-auto">
            Zapraszamy na niezobowiązującą kawę i spacer po naszej sali oraz ogrodzie. Przedstawimy pełny harmonogram, dobierzemy menu i zarezerwujemy Wasz wymarzony termin.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/kontakt"
              className="px-10 py-5 bg-gold hover:bg-gold-light text-charcoal font-semibold uppercase tracking-wider text-xs rounded-sm transition-all shadow-xl hover:shadow-gold/20"
            >
              Napisz do nas przez formularz
            </Link>
            <a
              href="tel:+48509114524"
              className="px-10 py-5 border border-cream/30 hover:border-gold text-cream hover:text-gold font-semibold uppercase tracking-wider text-xs rounded-sm transition-all flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-gold" />
              <span>Zadzwoń: 509 114 524</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
