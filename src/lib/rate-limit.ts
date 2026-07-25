// src/lib/rate-limit.ts
// Prosty in-memory sliding-window rate limiter.
// Brak zależności — czysty JS, żyje w pamięci procesu Node.
//
// UWAGA: w środowiskach serverless / multi-instance (np. Vercel) licznik
// jest per-instancja, więc limity są przybliżone. Resetuje się przy
// restarcie serwera. Jeśli kiedyś będziemy potrzebować ścisłego limitu
// globalnego, podmień ten moduł na Redis/Upstash bez zmian w route.ts.

export interface RateLimitOptions {
  // Maks. liczba zdarzeń w oknie.
  max: number;
  // Szerokość okna w milisekundach.
  windowMs: number;
}

export interface RateLimitResult {
  allowed: boolean;
  // Pozostała liczba zdarzeń w bieżącym oknie.
  remaining: number;
  // Sekundy do resetu okna (do nagłówka Retry-After).
  retryAfterSeconds: number;
}

interface Bucket {
  // Tablica znaczników czasu ostatnich zdarzeń (posortowana rosnąco).
  hits: number[];
}

const buckets = new Map<string, Bucket>();

// Okresowe czyszczenie pustych kubełków — zapobiega wyciekowi pamięci
// przy dużej rotacji kluczy (np. skanowanie z botnetu).
const BUCKET_GC_MS = 5 * 60_000;
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [key, bucket] of buckets) {
      // Jeśli ostatni hit jest starszy niż 1 okno, usuwamy kubełek.
      if (bucket.hits.length === 0 || now - bucket.hits[bucket.hits.length - 1] > 5 * 60_000) {
        buckets.delete(key);
      }
    }
  }, BUCKET_GC_MS).unref?.();
}

export function rateLimit(
  key: string,
  opts: RateLimitOptions
): RateLimitResult {
  const now = Date.now();
  const windowStart = now - opts.windowMs;

  let bucket = buckets.get(key);
  if (!bucket) {
    bucket = { hits: [] };
    buckets.set(key, bucket);
  }

  // Odrzucamy wszystkie hity starsze niż okno.
  while (bucket.hits.length > 0 && bucket.hits[0] < windowStart) {
    bucket.hits.shift();
  }

  if (bucket.hits.length >= opts.max) {
    const oldest = bucket.hits[0];
    const retryAfterMs = Math.max(0, oldest + opts.windowMs - now);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil(retryAfterMs / 1000)),
    };
  }

  bucket.hits.push(now);
  return {
    allowed: true,
    remaining: Math.max(0, opts.max - bucket.hits.length),
    retryAfterSeconds: 0,
  };
}

// Pomocnik: wyciągnij IP klienta z nagłówka X-Forwarded-For (lub awaryjnie
// z innych znanych nagłówków). W trscie Next.js działającym za proxy/CDN
// X-Forwarded-For powinien być ustawiony. Bierzemy pierwszy wpis — to
// oryginalny klient.
export function getClientIp(req: { headers: { get(name: string): string | null } }): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    // "client, proxy1, proxy2" — bierzemy pierwszego.
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp;
  return "unknown";
}
