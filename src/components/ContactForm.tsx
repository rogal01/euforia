"use client";

import { useState } from "react";

const subjects = [
  "Wesele",
  "Przyjęcie",
  "Bankiet firmowy",
  "Sala konferencyjna",
  "Obejrzenie sali",
  "Inne",
];

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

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
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Wystąpił błąd");
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div className="border border-gold/30 bg-gold/5 p-8 text-center">
        <div className="text-4xl mb-3">✉️</div>
        <h3 className="font-display text-2xl text-charcoal mb-2">
          Dziękujemy za wiadomość!
        </h3>
        <p className="text-warm-gray text-sm mb-6">
          Odpowiemy najszybciej jak to możliwe — zwykle w ciągu jednego dnia roboczego.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="text-sm uppercase tracking-wider text-gold hover:underline"
        >
          Wyślij kolejną wiadomość
        </button>
      </div>
    );
  }

  return (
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
        <label className="block text-xs uppercase tracking-wider text-charcoal/60 mb-2 font-medium">
          Wiadomość
        </label>
        <textarea
          name="message"
          required
          rows={5}
          className="w-full px-4 py-3 border border-charcoal/15 bg-cream text-charcoal text-sm focus:outline-none focus:border-gold transition-colors resize-none"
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
        className="w-full px-8 py-4 bg-charcoal text-cream font-medium uppercase tracking-wider text-sm hover:bg-gold hover:text-charcoal transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "sending" ? "Wysyłam..." : "Wyślij wiadomość"}
      </button>

      <p className="text-xs text-warm-gray/70 text-center">
        Wysłanie formularza oznacza zgodę na kontakt w sprawie zapytania.
      </p>
    </form>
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
