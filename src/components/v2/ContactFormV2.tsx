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

export default function ContactFormV2() {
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
      <div className="border border-[#d4af6a]/40 bg-[#d4af6a]/5 p-10 text-center">
        <div className="text-4xl mb-4">✉️</div>
        <h3
          className="font-[Playfair_Display] text-3xl text-[#f5f0e8] italic mb-3"
          style={{ letterSpacing: "-0.02em" }}
        >
          Dziękujemy za wiadomość
        </h3>
        <p className="text-sm text-[#f5f0e8]/50 mb-8">
          Odpowiemy najszybciej jak to możliwe — zwykle w ciągu jednego dnia roboczego.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="text-[11px] uppercase tracking-[0.25em] text-[#d4af6a] hover:text-[#f0d18a] transition-colors"
        >
          Wyślij kolejną wiadomość
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div className="grid grid-cols-2 gap-4">
        <input
          name="name"
          placeholder="Imię i nazwisko *"
          required
          className="w-full px-4 py-3 bg-[#16120d] border border-[#d4af6a]/20 text-[#f5f0e8] text-sm focus:border-[#d4af6a] focus:outline-none transition-colors"
        />
        <input
          name="phone"
          placeholder="Telefon *"
          type="tel"
          required
          className="w-full px-4 py-3 bg-[#16120d] border border-[#d4af6a]/20 text-[#f5f0e8] text-sm focus:border-[#d4af6a] focus:outline-none transition-colors"
        />
      </div>
      <input
        name="email"
        placeholder="Email *"
        type="email"
        required
        className="w-full px-4 py-3 bg-[#16120d] border border-[#d4af6a]/20 text-[#f5f0e8] text-sm focus:border-[#d4af6a] focus:outline-none transition-colors"
      />
      <select
        name="subject"
        required
        className="w-full px-4 py-3 bg-[#16120d] border border-[#d4af6a]/20 text-[#f5f0e8]/60 text-sm focus:border-[#d4af6a] focus:outline-none transition-colors"
      >
        <option value="">Wybierz temat</option>
        {subjects.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      <textarea
        name="message"
        rows={5}
        placeholder="Wiadomość *"
        required
        className="w-full px-4 py-3 bg-[#16120d] border border-[#d4af6a]/20 text-[#f5f0e8] text-sm resize-none focus:border-[#d4af6a] focus:outline-none transition-colors"
      />

      {/* Honeypot — anti-spam */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute opacity-0 -left-[9999px] h-0 w-0"
      />

      {error && (
        <p className="text-sm text-red-300 bg-red-950/40 border border-red-800/50 px-4 py-3">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="cta-glow w-full text-[11px] uppercase tracking-[0.25em] text-[#0c0a08] font-medium py-4 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span>{status === "sending" ? "Wysyłam..." : "Wyślij wiadomość"}</span>
      </button>
    </form>
  );
}