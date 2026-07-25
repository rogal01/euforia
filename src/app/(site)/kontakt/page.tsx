import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Kontakt — zarezerwuj termin lub zadaj pytanie",
  description:
    "Skontaktuj się z Salą Bankietową Euforia w Ponikiew Dużej: telefony 509 114 524 / 509 153 720, email biuro@salabankietowaeuforia.pl. Zapytaj o termin wesela, przyjęcia lub sali konferencyjnej.",
  path: "/kontakt",
  keywords: [
    "kontakt",
    "rezerwacja sali",
    "telefon",
    "sala bankietowa Ponikiew",
    "zapytanie o termin",
  ],
});

export default function Kontakt() {
  return (
    <>
      <PageHero
        eyebrow="Kontakt"
        title="Skontaktuj się "
        highlight="z nami"
        description="Masz pytanie o termin, ofertę lub chcesz umówić spotkanie? Napisz lub zadzwoń — odpowiemy najszybciej jak to możliwe."
      />

      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          {/* Form */}
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">
              Napisz do nas
            </p>
            <h2 className="font-display text-4xl text-charcoal mb-3">
              Formularz kontaktowy
            </h2>
            <p className="text-warm-gray text-sm mb-10">
              Odpowiemy najczęściej w ciągu jednego dnia roboczego.
            </p>
            <ContactForm />
          </div>

          {/* Info */}
          <div className="space-y-8">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">
                Dane kontaktowe
              </p>
              <div className="space-y-6">
                {[
                  {
                    label: "Telefon",
                    value: "509 114 524",
                    href: "tel:+48509114524",
                    second: "509 153 720",
                    secondHref: "tel:+48509153720",
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 0h3a2 2 0 012 1.72c.13.94.36 1.87.7 2.77a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 11.84 11.84 0 002.77.7A2 2 0 0122 14.92z"/>
                      </svg>
                    ),
                  },
                  {
                    label: "Email",
                    value: "biuro@salabankietowaeuforia.pl",
                    href: "mailto:biuro@salabankietowaeuforia.pl",
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="4" width="20" height="16" rx="2"/>
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7"/>
                      </svg>
                    ),
                  },
                  {
                    label: "Adres",
                    value: "Ponikiew Duża\ngmina Różan, woj. mazowieckie",
                    href: null,
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0116 0z"/>
                        <circle cx="12" cy="10" r="3"/>
                      </svg>
                    ),
                  },
                  {
                    label: "Godziny pracy biura",
                    value: "Pon–Pt: 9:00 – 18:00\nSob: 10:00 – 14:00",
                    href: null,
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M12 6v6l4 2"/>
                      </svg>
                    ),
                  },
                ].map((item) => (
                  <div key={item.label} className="flex gap-4">
                    <span className="text-gold shrink-0 mt-0.5">{item.icon}</span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-charcoal/50 mb-1">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-charcoal text-sm font-medium hover:text-gold transition-colors"
                        >
                          {item.value}
                          {item.second && (
                            <span className="text-charcoal/30 mx-2">/</span>
                          )}
                        </a>
                      ) : (
                        <p className="text-charcoal text-sm font-medium whitespace-pre-line">
                          {item.value}
                        </p>
                      )}
                      {item.second && item.secondHref && (
                        <a
                          href={item.secondHref}
                          className="text-charcoal text-sm font-medium hover:text-gold transition-colors"
                        >
                          {item.second}
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mapa */}
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">
                Jak dojechać
              </p>
              <div className="w-full h-64 bg-charcoal/5 rounded-sm overflow-hidden border border-charcoal/5">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2395.2!2d21.8!3d52.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTLCsDU0JzAwLjAiTiAyMcKwNDgnMDAuMCJF!5e0!3m2!1spl!2spl!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lokalizacja Euforii"
                />
              </div>
              <p className="text-warm-gray text-xs mt-3">
                Trasa Ostrów – Różan, zjazd w kierunku Ostrołęki — 200 m po lewej stronie
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
