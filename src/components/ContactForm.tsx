"use client";

import { useState, useEffect } from "react";

const subjects = [
  "Wesele",
  "Przyjęcie",
  "Bankiet firmowy",
  "Sala konferencyjna",
  "Obejrzenie sali",
  "Inne",
];

interface ContactFormProps {
  initialSubject?: string;
  initialMessage?: string;
  className?: string;
}

export default function ContactForm({
  initialSubject = "",
  initialMessage = "",
  className = "",
}: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [subject, setSubject] = useState<string>(initialSubject);
  const [message, setMessage] = useState<string>(initialMessage);

  useEffect(() => {
    // Check sessionStorage for prefilled calculations from EventCalculator
    if (typeof window !== "undefined") {
      try {
        const savedMessage = sessionStorage.getItem("euforia_calc_message");
        const savedSubject = sessionStorage.getItem("euforia_calc_subject");

        if (savedMessage && !message) {
          setMessage(savedMessage);
        }
        if (savedSubject && !subject) {
          setSubject(savedSubject);
        }
      } catch (e) {
        console.error("Storage read error:", e);
      }

      // Listen for custom event if calculator is on the same page
      const handleCalcTransfer = (e: Event) => {
        const customEvent = e as CustomEvent<{ message: string; subject: string }>;
        if (customEvent.detail) {
          if (customEvent.detail.message) setMessage(customEvent.detail.message);
          if (customEvent.detail.subject) setSubject(customEvent.detail.subject);
        }
      };

      window.addEventListener("euforia_calculator_transfer", handleCalcTransfer);
      return () => {
        window.removeEventListener("euforia_calculator_transfer", handleCalcTransfer);
      };
    }
  }, [message, subject]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError(null);

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || "Nie udało się wysłać wiadomości");
      }
      setStatus("ok");
      // Clean up sessionStorage after successful send
      if (typeof window !== "undefined") {
        try {
          sessionStorage.removeItem("euforia_calc_message");
          sessionStorage.removeItem("euforia_calc_subject");
        } catch {}
      }
      form.reset();
      setMessage("");
      setSubject("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Wystąpił błąd");
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div className="border border-gold/30 bg-gold/5 p-8 text-center rounded-sm">
        <div className="text-4xl mb-3">✉️</div>
        <h3 className="font-display text-2xl text-charcoal mb-2">
          Dziękujemy za wiadomość!
        </h3>
        <p className="text-warm-gray text-sm mb-6 leading-relaxed">
          Otrzymaliśmy Twoje zapytanie. Odpowiemy najszybciej jak to możliwe —
          zwykle w ciągu kilku godzin lub jednego dnia roboczego.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="text-sm uppercase tracking-wider text-gold hover:underline font-medium cursor-pointer"
        >
          Wyślij kolejną wiadomość
        </button>
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${className}`} id="kontakt">
      <form onSubmit={onSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field name="name" label="Imię i nazwisko" required />
          <Field name="phone" label="Telefon" type="tel" required />
        </div>
        <Field name="email" label="Email" type="email" required />

        <div>
          <label className="block text-xs uppercase tracking-wider text-charcoal/60 mb-2 font-medium">
            Temat
          </label>
          <select
            name="subject"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-4 py-3 border border-charcoal/15 bg-cream text-charcoal text-sm focus:outline-none focus:border-gold transition-colors"
          >
            <option value="">Wybierz temat</option>
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <Field name="date" label="Planowana data (opcjonalnie)" type="date" />

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-xs uppercase tracking-wider text-charcoal/60 font-medium">
              Wiadomość
            </label>
            {message && message.includes("[Kalkulacja online") && (
              <span className="text-[11px] text-gold font-medium">
                ✓ Załadowano kalkulację
              </span>
            )}
          </div>
          <textarea
            name="message"
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-4 py-3 border border-charcoal/15 bg-cream text-charcoal text-sm focus:outline-none focus:border-gold transition-colors resize-none font-sans"
            placeholder="Opisz swoje oczekiwania, liczbę gości, charakter uroczystości..."
          />
        </div>

        {/* Honeypot — anti-spam */}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          className="absolute opacity-0 -left-[9999px] h-0 w-0"
          aria-hidden
        />

        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-200 px-4 py-3">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full px-8 py-4 bg-charcoal text-cream font-medium uppercase tracking-wider text-sm hover:bg-gold hover:text-charcoal transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-sm"
        >
          {status === "sending" ? "Wysyłam..." : "Wyślij zapytanie przez formularz"}
        </button>
      </form>

      {/* Alternative 1-Click WhatsApp CTA */}
      <div className="pt-4 border-t border-charcoal/10 text-center">
        <p className="text-xs text-warm-gray mb-3 uppercase tracking-wider font-medium">
          Wolisz szybszy kontakt?
        </p>
        <a
          href="https://wa.me/48509114524?text=Dzie%C5%84%20dobry!%20Zwracam%20si%C4%99%20z%20zapytaniem%20o%20dost%C4%99pno%C5%9B%C4%87%20terminu%20w%20Sali%20Bankietowej%20Euforia."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-medium uppercase tracking-wider rounded-sm transition-all shadow-sm w-full font-sans"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.301-.15-1.782-.879-2.058-.98-.276-.1-.477-.15-.678.15-.2.301-.778.98-.954 1.18-.176.2-.352.226-.653.076-.301-.15-1.272-.469-2.423-1.496-.897-.799-1.503-1.786-1.679-2.087-.176-.301-.019-.464.132-.614.136-.135.301-.352.452-.528.15-.176.2-.301.3-.502.1-.2.05-.376-.025-.527-.075-.15-.678-1.634-.929-2.239-.244-.59-.492-.51-.678-.52-.176-.009-.377-.009-.578-.009s-.527.075-.803.376c-.276.301-1.054 1.03-1.054 2.511 0 1.482 1.079 2.911 1.23 3.112.15.2 2.124 3.244 5.147 4.549.719.311 1.28.497 1.718.636.722.23 1.378.197 1.898.12.579-.086 1.782-.728 2.033-1.431.251-.703.251-1.305.176-1.431-.075-.126-.276-.201-.577-.351zM12.042 21.942h-.008a9.92 9.92 0 01-5.06-1.385l-.363-.215-3.76.986 1.003-3.665-.236-.376a9.927 9.927 0 01-1.523-5.267c0-5.485 4.463-9.948 9.953-9.948 2.656 0 5.154 1.035 7.03 2.911a9.902 9.902 0 012.909 7.032c0 5.487-4.464 9.952-9.953 9.952zM12.042 0C5.398 0 0 5.398 0 12.042c0 2.122.554 4.192 1.608 6.016L0 24l6.13-1.608a12.003 12.003 0 005.912 1.55h.005c6.643 0 12.042-5.399 12.042-12.042C24.089 5.398 18.686 0 12.042 0z"/>
          </svg>
          <span>Napisz bezpośrednio na WhatsApp (509 114 524)</span>
        </a>
      </div>

      <p className="text-xs text-warm-gray/70 text-center">
        Wysłanie formularza oznacza zgodę na kontakt w sprawie zapytania.
      </p>
    </div>
  );
}

function Field({
  name,
  label,
  type = "text",
  required = false,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-wider text-charcoal/60 mb-2 font-medium">
        {label}
        {required && <span className="text-gold ml-1">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full px-4 py-3 border border-charcoal/15 bg-cream text-charcoal text-sm focus:outline-none focus:border-gold transition-colors"
      />
    </div>
  );
}
