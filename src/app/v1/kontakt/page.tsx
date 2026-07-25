import PageHeroV1 from "@/components/v1/PageHeroV1";
import V1Shell from "@/components/v1/V1Shell";
import ContactFormV1 from "@/components/v1/ContactFormV1";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Kontakt",
  description:
    "Kontakt Sala Bankietowa Euforia — Ponikiew Duża, gm. Różan, woj. mazowieckie. Telefony: 509 114 524, 509 153 720. Email: biuro@salabankietowaeuforia.pl. Biuro: Pon–Pt 9–18, Sob 10–14.",
  path: "/v1/kontakt",
  keywords: [
    "kontakt Sala Bankietowa Euforia",
    "telefon",
    "Ponikiew Duża",
    "gmina Różan",
    "rezerwacja sali",
  ],
});

const info = [
  {
    label: "Telefon",
    value: "509 114 524",
    href: "tel:+48509114524",
    second: "509 153 720",
    secondHref: "tel:+48509153720",
  },
  {
    label: "Email",
    value: "biuro@salabankietowaeuforia.pl",
    href: "mailto:biuro@salabankietowaeuforia.pl",
  },
  { label: "Adres", value: "Ponikiew Duża\ngmina Różan, woj. mazowieckie" },
  { label: "Biuro", value: "Pon–Pt: 9–18\nSob: 10–14" },
];

export default function V1Kontakt() {
  return (
    <V1Shell>
      <>
        <PageHeroV1
          eyebrow="Kontakt"
          title="Skontaktuj się "
          highlight="z nami"
          description="Masz pytanie o termin lub ofertę? Napisz lub zadzwoń."
        />
        <section className="py-24 px-8 lg:px-16 bg-cream">
          <div className="max-w-[1400px] mx-auto grid md:grid-cols-2 gap-16">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#8a6f3a] font-medium mb-4">
                Napisz do nas
              </p>
              <h2
                className="font-[Playfair_Display] text-4xl text-[#1c1a18] mb-8"
                style={{ letterSpacing: "-0.02em" }}
              >
                Formularz kontaktowy
              </h2>
              <ContactFormV1 />
            </div>
            <div className="space-y-8">
              {info.map((item) => (
                <div key={item.label} className="border-b border-[#1c1a18]/10 pb-6">
                  <p className="text-[10px] uppercase tracking-wider text-[#8a6f3a] mb-2">
                    {item.label}
                  </p>
                  {item.href ? (
                    <div>
                      <a
                        href={item.href}
                        className="text-[#1c1a18] font-medium hover:text-[#d4af6a] transition-colors"
                      >
                        {item.value}
                      </a>
                      {item.second && (
                        <a
                          href={item.secondHref}
                          className="block text-[#1c1a18]/60 hover:text-[#d4af6a] transition-colors"
                        >
                          {item.second}
                        </a>
                      )}
                    </div>
                  ) : (
                    <p className="text-[#1c1a18] whitespace-pre-line">{item.value}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </>
    </V1Shell>
  );
}