// src/lib/contact.ts
// Walidacja danych z formularza kontaktowego "Sala Bankietowa Euforia".
// Zwracamy obiekt { ok, value, errors } — żadnych wyjątków na granicy API.

export interface ContactInput {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  // honeypot, nigdy nie powinno być z powrotem w "value"
  company?: string;
  // Pomocnicze pole z frontendu (data planowanego eventu) — opcjonalne.
  date?: string;
}

export interface ContactValidationFieldErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export type ContactValidationResult =
  | { ok: true; value: ContactInput }
  | { ok: false; errors: ContactValidationFieldErrors };

// RFC-ish, ale pragmatyczny — nie próbujemy być 100% zgodni z RFC 5322.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Telefon: cyfry, +, spacje, myślniki. Minimum 7 cyfr po odczyszczeniu.
const PHONE_RE = /^[0-9+\-\s]+$/;
const MIN_PHONE_DIGITS = 7;

function trimToString(v: unknown): string {
  if (typeof v !== "string") return "";
  return v.trim();
}

export function validateContact(raw: unknown): ContactValidationResult {
  const errors: ContactValidationFieldErrors = {};

  // Bezpieczne odczyty z unknown — JSON-owo.null/undefined/number wszystko idzie w "".
  const obj =
    raw && typeof raw === "object" && !Array.isArray(raw)
      ? (raw as Record<string, unknown>)
      : {};

  const name = trimToString(obj.name);
  const email = trimToString(obj.email);
  const phone = trimToString(obj.phone);
  const subject = trimToString(obj.subject);
  const message = trimToString(obj.message);
  const company = trimToString(obj.company);
  const date = trimToString(obj.date);

  // name — min. 2 znaki
  if (name.length < 2) {
    errors.name = "Proszę podać imię i nazwisko.";
  }

  // email — regex + niedozwolone znaki specjalne
  if (!email) {
    errors.email = "Adres e-mail jest wymagany.";
  } else if (!EMAIL_RE.test(email) || email.length > 254) {
    errors.email = "Podaj poprawny adres e-mail.";
  }

  // phone — opcjonalny, ale jeśli jest, waliduj format
  if (phone) {
    if (!PHONE_RE.test(phone)) {
      errors.phone =
        "Telefon może zawierać tylko cyfry, spacje, plus i myślniki.";
    } else {
      const digits = phone.replace(/[^0-9]/g, "");
      if (digits.length < MIN_PHONE_DIGITS) {
        errors.phone = "Numer telefonu jest zbyt krótki.";
      }
    }
  }

  // message — min. 10 znaków
  if (message.length < 10) {
    errors.message = "Wiadomość musi mieć co najmniej 10 znaków.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: {
      name,
      email,
      phone,
      subject,
      message,
      company,
      date,
    },
  };
}

// Bezpieczny HTML-escape dla pól wstawianych do treści maila.
// Trzymamy to też w contact.ts, bo to jest funkcja związana z danymi formularza
// (nie z konkretnym szablonem maila).
export function escapeHtml(input: string): string {
  return String(input)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
