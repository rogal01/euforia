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

function rateLimitLocal(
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

export async function rateLimit(
  key: string,
  opts: RateLimitOptions
): Promise<RateLimitResult> {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (upstashUrl && upstashToken) {
    try {
      const windowSeconds = Math.ceil(opts.windowMs / 1000);
      const res = await fetch(`${upstashUrl.replace(/\/$/, "")}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${upstashToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", key],
          ["TTL", key],
        ]),
        signal: AbortSignal.timeout(3000),
      });

      if (res.ok) {
        const data = (await res.json()) as Array<{ error?: string; result: number }>;
        if (Array.isArray(data) && data.length === 2 && !data[0].error && !data[1].error) {
          const count = data[0].result;
          let ttl = data[1].result;

          if (ttl < 0) {
            await fetch(`${upstashUrl.replace(/\/$/, "")}/EXPIRE/${encodeURIComponent(key)}/${windowSeconds}`, {
              method: "GET",
              headers: { Authorization: `Bearer ${upstashToken}` },
            });
            ttl = windowSeconds;
          }

          if (count > opts.max) {
            return {
              allowed: false,
              remaining: 0,
              retryAfterSeconds: ttl > 0 ? ttl : windowSeconds,
            };
          }

          return {
            allowed: true,
            remaining: Math.max(0, opts.max - count),
            retryAfterSeconds: 0,
          };
        }
      }
    } catch (err) {
      console.error("[rate-limit] Upstash Redis error, falling back to local memory:", err);
    }
  }

  return rateLimitLocal(key, opts);
}

// Pomocnik: wyciągnij IP klienta z nagłówka X-Forwarded-For (lub awaryjnie
// z innych znanych nagłówków). W trasie Next.js działającym za proxy/CDN
// priorytetyzujemy bezpieczne platform-level i connection-level IP (req.ip).
export function getClientIp(req: {
  ip?: string;
  headers: { get(name: string): string | null };
}): string {
  if (req.ip) return req.ip;

  const cfConnectingIp = req.headers.get("cf-connecting-ip");
  if (cfConnectingIp) return cfConnectingIp;

  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp;

  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    // "client, proxy1, proxy2" — bierzemy pierwszego.
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  return "unknown";
}
