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

export default function ContactFormV1() {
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
      <div className="border border-[#d4af6a]/40 bg-[#d4af6a]/5 p-8 text-center">
        <div className="text-4xl mb-3">✉️</div>
        <h3 className="font-[Playfair_Display] text-2xl text-[#1c1a18] mb-2">
          Dziękujemy za wiadomość!
        </h3>
        <p className="text-sm text-[#1c1a18]/60 mb-6">
          Odpowiemy najszybciej jak to możliwe — zwykle w ciągu jednego dnia roboczego.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="text-xs uppercase tracking-[0.2em] text-[#8a6f3a] hover:text-[#d4af6a] transition-colors"
        >
          Wyślij kolejną wiadomość
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <div className="grid grid-cols-2 gap-4">
        <input
          name="name"
          placeholder="Imię i nazwisko *"
          required
          className="w-full px-4 py-3 border border-[#1c1a18]/15 text-sm focus:outline-none focus:border-[#d4af6a] transition-colors"
        />
        <input
          name="phone"
          placeholder="Telefon *"
          type="tel"
          required
          className="w-full px-4 py-3 border border-[#1c1a18]/15 text-sm focus:outline-none focus:border-[#d4af6a] transition-colors"
        />
      </div>
      <input
        name="email"
        placeholder="Email *"
        type="email"
        required
        className="w-full px-4 py-3 border border-[#1c1a18]/15 text-sm focus:outline-none focus:border-[#d4af6a] transition-colors"
      />
      <select
        name="subject"
        required
        className="w-full px-4 py-3 border border-[#1c1a18]/15 text-sm text-[#1c1a18]/70 focus:outline-none focus:border-[#d4af6a] transition-colors"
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
        placeholder="Twoja wiadomość *"
        required
        className="w-full px-4 py-3 border border-[#1c1a18]/15 text-sm resize-none focus:outline-none focus:border-[#d4af6a] transition-colors"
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
        <p className="text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full bg-[#1c1a18] text-[#faf8f4] text-xs uppercase tracking-[0.2em] py-4 hover:bg-[#d4af6a] hover:text-[#1c1a18] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "sending" ? "Wysyłam..." : "Wyślij wiadomość"}
      </button>
    </form>
  );
}