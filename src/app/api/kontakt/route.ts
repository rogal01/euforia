import { NextRequest, NextResponse } from "next/server";
import { validateContact } from "@/lib/contact";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { sendContactMail } from "@/lib/email";

// Wymuszamy runtime Node — nodemailer korzysta z node:crypto / node:net
// i nie działa na edge runtime.
export const runtime = "nodejs";
// Bez cache'owania — POST traktujemy jako non-idempotent edge case.
export const dynamic = "force-dynamic";

// Limit: ~5 zgłoszeń z jednego IP w ciągu 10 minut.
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

export async function POST(req: NextRequest) {
  // 1. Parsujemy JSON bez rzucania wyjątkiem na zewnątrz.
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Niepoprawne dane formularza." },
      { status: 400 }
    );
  }

  // 2. Honeypot — pole ukryte dla użytkownika. Jeśli wypełnione, udajemy
  // sukces, ale NIE wysyłamy maila. Klasyczny spam-trap.
  if (
    raw &&
    typeof raw === "object" &&
    "company" in (raw as Record<string, unknown>) &&
    String((raw as Record<string, unknown>).company || "").trim() !== ""
  ) {
    return NextResponse.json({ ok: true });
  }

  // 3. Rate limit per IP.
  const ip = getClientIp(req);
  const rl = rateLimit(`kontakt:${ip}`, {
    max: RATE_LIMIT_MAX,
    windowMs: RATE_LIMIT_WINDOW_MS,
  });
  if (!rl.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Zbyt wiele zapytań, spróbuj później.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rl.retryAfterSeconds),
        },
      }
    );
  }

  // 4. Walidacja.
  const validation = validateContact(raw);
  if (!validation.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: "Proszę poprawić błędy w formularzu.",
        fields: validation.errors,
      },
      { status: 400 }
    );
  }

  // 5. Wysyłka (dev mode obsłużony wewnątrz sendContactMail).
  try {
    const result = await sendContactMail({
      name: validation.value.name,
      email: validation.value.email,
      phone: validation.value.phone,
      subject: validation.value.subject,
      message: validation.value.message,
      date: validation.value.date,
    });
    return NextResponse.json({ ok: true, dev: result.dev });
  } catch (err) {
    // Logujemy tylko na serwerze — NIE ujawniamy szczegółów SMTP klientowi.
    // eslint-disable-next-line no-console
    console.error("[kontakt] SMTP send failed:", err instanceof Error ? err.message : "unknown error");
    return NextResponse.json(
      {
        ok: false,
        error: "Nie udało się wysłać wiadomości, zadzwoń do nas.",
      },
      { status: 500 }
    );
  }
}

// Blokujemy inne metody jednoznacznie.
export function GET() {
  return NextResponse.json(
    { ok: false, error: "Method Not Allowed" },
    { status: 405, headers: { Allow: "POST" } }
  );
}

export function PUT() {
  return NextResponse.json(
    { ok: false, error: "Method Not Allowed" },
    { status: 405, headers: { Allow: "POST" } }
  );
}

export function DELETE() {
  return NextResponse.json(
    { ok: false, error: "Method Not Allowed" },
    { status: 405, headers: { Allow: "POST" } }
  );
}

export function PATCH() {
  return NextResponse.json(
    { ok: false, error: "Method Not Allowed" },
    { status: 405, headers: { Allow: "POST" } }
  );
}
