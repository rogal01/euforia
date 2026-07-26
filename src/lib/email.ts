// src/lib/email.ts
// Nodemailer + HTML/plain builder dla formularza kontaktowego.
// Wszystkie wartości wprowadzone przez użytkownika są HTML-escaped przed
// wstawieniem do szablonu — unikamy mail-body injection i złamania layoutu.
//
// Tryby pracy:
//   PROD  — gdy SMTP_HOST jest ustawiony: wysyłamy maila przez nodemailer.
//   DEV   — gdy SMTP_HOST brak: logujemy zgłoszenie do konsoli z czytelnym
//           banerem i zwracamy { ok: true, dev: true }.

import nodemailer, { type Transporter } from "nodemailer";
import { escapeHtml } from "./contact";

export interface ContactMailPayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date?: string;
  // Tylko do logów w dev mode — nie wstawiamy do maila.
  company?: string;
}

export interface SendResult {
  ok: true;
  dev: boolean;
}

// ---------- Transport ----------

let cachedTransporter: Transporter | null = null;

function getTransporter(): Transporter {
  if (cachedTransporter) return cachedTransporter;

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  // secure: true dla 465, false dla 587 (STARTTLS).
  const secure = port === 465;

  cachedTransporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  return cachedTransporter;
}

export function isDevMode(): boolean {
  return !process.env.SMTP_HOST;
}

// ---------- Szablony maila ----------

const BRAND_NAME = "Sala Bankietowa Euforia";
const BRAND_TAGLINE = "Wyjątkowe chwile w wyjątkowym miejscu";

function stripNewlines(input: string): string {
  return String(input).replace(/[\r\n]+/g, " ").trim();
}

function buildSubject(payload: ContactMailPayload): string {
  const subj = stripNewlines(payload.subject || "Nowa wiadomość");
  const name = stripNewlines(payload.name);
  return `[${BRAND_NAME}] ${subj} — ${name}`;
}

function buildHtml(payload: ContactMailPayload): string {
  // Wszystkie pola użytkownika escape'ujemy PRZED wstawieniem do HTML.
  const e = {
    name: escapeHtml(payload.name),
    email: escapeHtml(payload.email),
    phone: escapeHtml(payload.phone),
    subject: escapeHtml(payload.subject),
    message: escapeHtml(payload.message),
    date: escapeHtml(payload.date || ""),
  };

  // Wiersze tabeli budujemy warunkowo, żeby nie zostawiać pustych sekcji.
  const rows: string[] = [];
  rows.push(row("Imię i nazwisko", e.name, true));
  rows.push(emailRow("E-mail", e.email));
  if (e.phone) rows.push(telRow("Telefon", e.phone));
  if (e.subject) rows.push(row("Temat", e.subject));
  if (e.date) rows.push(row("Planowana data", e.date));

  return `<!doctype html>
<html lang="pl">
  <head>
    <meta charset="utf-8" />
    <title>${escapeHtml(buildSubject(payload))}</title>
  </head>
  <body style="margin:0;padding:0;background:#f5f1ea;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#1a1a1a;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f1ea;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border:1px solid #e7dfd0;">
            <tr>
              <td style="background:#1a1a1a;padding:24px 32px;text-align:center;">
                <div style="font-family:Georgia,'Times New Roman',serif;font-size:20px;color:#d4af6a;letter-spacing:2px;text-transform:uppercase;">${escapeHtml(BRAND_NAME)}</div>
                <div style="font-size:11px;color:#d4af6a;letter-spacing:3px;text-transform:uppercase;margin-top:6px;opacity:0.85;">${escapeHtml(BRAND_TAGLINE)}</div>
              </td>
            </tr>
            <tr>
              <td style="padding:32px;">
                <h1 style="margin:0 0 8px 0;font-family:Georgia,'Times New Roman',serif;font-size:22px;color:#1a1a1a;">Nowa wiadomość z formularza kontaktowego</h1>
                <p style="margin:0 0 24px 0;color:#7a7066;font-size:13px;">Otrzymano nowe zgłoszenie poprzez stronę internetową.</p>

                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border-top:1px solid #ece4d4;">
                  ${rows.join("")}
                </table>

                <h3 style="margin:28px 0 8px 0;font-family:Georgia,'Times New Roman',serif;font-size:14px;color:#1a1a1a;text-transform:uppercase;letter-spacing:2px;">Wiadomość</h3>
                <div style="background:#faf6ee;border-left:3px solid #d4af6a;padding:16px 18px;white-space:pre-wrap;font-size:14px;line-height:1.55;color:#1a1a1a;">${e.message}</div>

                <p style="margin:32px 0 0 0;font-size:12px;color:#9a8f82;">Aby odpowiedzieć, użyj przycisku „Odpowiedz" w kliencie poczty — adres nadawcy jest ustawiony jako Reply-To.</p>
              </td>
            </tr>
            <tr>
              <td style="background:#faf6ee;padding:16px 32px;text-align:center;border-top:1px solid #ece4d4;">
                <div style="font-size:11px;color:#9a8f82;letter-spacing:1px;">© ${new Date().getFullYear()} ${escapeHtml(BRAND_NAME)}</div>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function row(label: string, value: string, bold = false): string {
  const valueStyle = `padding:12px 14px;font-size:14px;color:#1a1a1a;${bold ? "font-weight:600;" : ""}`;
  return `<tr>
    <td style="padding:12px 14px;background:#faf6ee;font-size:11px;color:#7a7066;text-transform:uppercase;letter-spacing:1.5px;width:38%;border-bottom:1px solid #ece4d4;">${escapeHtml(label)}</td>
    <td style="${valueStyle}border-bottom:1px solid #ece4d4;">${value}</td>
  </tr>`;
}

function emailRow(label: string, email: string): string {
  return row(label, `<a href="mailto:${email}" style="color:#a8843a;text-decoration:none;">${email}</a>`);
}

function telRow(label: string, phone: string): string {
  return row(label, `<a href="tel:${phone.replace(/[^0-9+]/g, "")}" style="color:#a8843a;text-decoration:none;">${phone}</a>`);
}

function buildText(payload: ContactMailPayload): string {
  const lines = [
    `Nowa wiadomość z formularza kontaktowego — ${BRAND_NAME}`,
    "--------------------------------------------",
    `Imię i nazwisko: ${payload.name}`,
    `E-mail:          ${payload.email}`,
  ];
  if (payload.phone) lines.push(`Telefon:         ${payload.phone}`);
  if (payload.subject) lines.push(`Temat:           ${payload.subject}`);
  if (payload.date) lines.push(`Planowana data:  ${payload.date}`);
  lines.push("");
  lines.push("Wiadomość:");
  lines.push(payload.message);
  return lines.join("\n");
}

export async function sendContactMail(payload: ContactMailPayload): Promise<SendResult> {
  // DEV MODE — brak SMTP_HOST. Logujemy i zwracamy dev:true.
  if (isDevMode()) {
    console.log(
      [
        "",
        "╔════════════════════════════════════════════════════════════╗",
        "║  📧  [DEV MODE] Nowa wiadomość z formularza kontaktowego    ║",
        "╠════════════════════════════════════════════════════════════╣",
        `║  Od:       ${payload.name} <${payload.email}>`,
        payload.phone ? `║  Tel:      ${payload.phone}` : null,
        payload.subject ? `║  Temat:    ${payload.subject}` : null,
        payload.date ? `║  Data:     ${payload.date}` : null,
        "║",
        "║  Wiadomość:",
        ...payload.message
          .split("\n")
          .map((l) => `║    ${l}`),
        "║",
        "║  Uwaga: SMTP_HOST nie jest ustawiony. Wiadomość NIE została",
        "║         wysłana. W produkcji ustaw SMTP_HOST/SMTP_PORT/",
        "║         SMTP_USER/SMTP_PASS/SMTP_FROM + ADMIN_TO.",
        "╚════════════════════════════════════════════════════════════╝",
      ]
        .filter(Boolean)
        .join("\n")
    );
    return { ok: true, dev: true };
  }

  // PROD MODE — wysyłamy.
  const transporter = getTransporter();
  const from = process.env.SMTP_FROM || process.env.SMTP_USER!;
  const to = process.env.ADMIN_TO || process.env.SMTP_USER!;

  await transporter.sendMail({
    from,
    to,
    replyTo: payload.email,
    subject: buildSubject(payload),
    html: buildHtml(payload),
    text: buildText(payload),
  });

  return { ok: true, dev: false };
}
