/**
 * Branded placeholder image helpers.
 * Uses picsum.photos in grayscale for a moody, cinematic feel
 * that matches the v2 dark/luxury aesthetic. Seeds are stable
 * so the same image appears across reloads.
 *
 * TODO(owner): replace with real venue photos when available.
 */
const SEED = "euforia";

export function placeholder(seed: string, w: number, h: number) {
  return `https://picsum.photos/seed/${encodeURIComponent(
    `${SEED}-${seed}`,
  )}/${w}/${h}?grayscale`;
}

export const PLACEHOLDER_SEEDS = {
  hero: "sala-glowna",
  garden: "ogrod",
  couple: "para-mloda",
  table: "stoly",
  gala: "bankiet",
  conf: "konferencja",
  detail: "detale",
  ceremony: "ceremonia",
} as const;
