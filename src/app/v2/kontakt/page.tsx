import PageHeroV2 from "@/components/v2/PageHeroV2";
import V2Shell from "@/components/v2/V2Shell";
import Reveal from "@/components/v2/Reveal";
import ContactFormV2 from "@/components/v2/ContactFormV2";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Kontakt — zarezerwuj termin w Sali Euforia",
  description:
    "Skontaktuj się z Salą Bankietową Euforia w Ponikiew Dużej. Telefon 509 114 524 / 509 153 720, email biuro@salabankietowaeuforia.pl. Biuro Pon–Pt 9–18, Sob 10–14.",
  path: "/v2/kontakt",
  keywords: [
    "kontakt Sala Euforia",
    "rezerwacja sali bankietowej",
    "telefon Euforia Ponikiew Duża",
    "termin wesela Mazowsze",
  ],
});

export default function V2Kontakt() {
  return (
    <V2Shell>
      <>
        <PageHeroV2
          eyebrow="Kontakt"
          title="Skontaktuj się"
          highlight="z nami"
          description="Masz pytanie o termin lub ofertę? Napisz lub zadzwoń — odpowiadamy zwykle w ciągu jednego dnia roboczego."
        />

        <section className="pb-32 px-8 lg:px-16">
          <div className="max-w-[1400px] mx-auto grid md:grid-cols-2 gap-16 lg:gap-24">
            {/* ── Formularz ── */}
            <Reveal>
              <div>
                <p className="v2-eyebrow mb-6">Formularz</p>
                <h2
                  className="font-[Playfair_Display] text-[clamp(2rem,4vw,3.5rem)] text-[#f5f0e8] italic mb-10"
                  style={{ letterSpacing: "-0.02em", fontWeight: 400 }}
                >
                  Napisz <em className="gold-text">do nas</em>
                </h2>
                <ContactFormV2 />
              </div>
            </Reveal>

            {/* ── Dane kontaktowe ── */}
            <Reveal delay={200}>
              <div className="space-y-10">
                <div>
                  <p className="v2-eyebrow mb-4">Telefon</p>
                  <a
                    href="tel:+48509114524"
                    className="block font-[Playfair_Display] text-4xl italic text-[#f5f0e8] hover:text-[#d4af6a] transition-colors"
                    style={{ letterSpacing: "-0.02em" }}
                  >
                    509 114 524
                  </a>
                  <a
                    href="tel:+48509153720"
                    className="text-[#f5f0e8]/50 hover:text-[#d4af6a] transition-colors"
                  >
                    509 153 720
                  </a>
                </div>

                <div className="hairline w-24" />

                <div>
                  <p className="v2-eyebrow mb-4">Email</p>
                  <a
                    href="mailto:biuro@salabankietowaeuforia.pl"
                    className="text-sm text-[#f5f0e8]/70 hover:text-[#d4af6a] transition-colors break-all"
                  >
                    biuro@salabankietowaeuforia.pl
                  </a>
                </div>

                <div className="hairline w-24" />

                <div>
                  <p className="v2-eyebrow mb-4">Adres</p>
                  <p className="text-sm text-[#f5f0e8]/70 leading-relaxed">
                    Ponikiew Duża
                    <br />
                    gmina Różan, woj. mazowieckie
                  </p>
                </div>

                <div className="hairline w-24" />

                <div>
                  <p className="v2-eyebrow mb-4">Godziny biura</p>
                  <div className="space-y-2 text-sm text-[#f5f0e8]/70">
                    <div className="flex items-center justify-between gap-4">
                      <span>Poniedziałek — Piątek</span>
                      <span className="text-[#d4af6a] tracking-wider">9 — 18</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span>Sobota</span>
                      <span className="text-[#d4af6a] tracking-wider">10 — 14</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span>Niedziela</span>
                      <span className="text-[#f5f0e8]/30 tracking-wider">nieczynne</span>
                    </div>
                  </div>
                </div>

                <div className="hairline w-24" />

                <div>
                  <p className="v2-eyebrow mb-4">Social</p>
                  <div className="flex gap-4">
                    <a
                      href="https://www.instagram.com/salabankietowaeuforia"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram Euforia"
                      className="text-[#f5f0e8]/50 hover:text-[#d4af6a] transition-colors"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                      </svg>
                    </a>
                    <a
                      href="https://www.facebook.com/salabankietowaeuforia"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook Euforia"
                      className="text-[#f5f0e8]/50 hover:text-[#d4af6a] transition-colors"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </>
    </V2Shell>
  );
}