// The Key Story view's maths: a typed, DOM-free port of reference/key-story/physics.mjs.
// Locked: `npm run check:story` compiles this file and runs reference/key-story/check.mjs on it.

export type Ratio = [number, number];                 // p/q, as in the data files
export type Partial = [number, number];               // [frequency Hz, amplitude]

export const cents = (r: number) => 1200 * Math.log2(r);
export const ratio = ([p, q]: Ratio) => p / q;

export function gcd(a: number, b: number): number { while (b) [a, b] = [b, a % b]; return Math.abs(a); }

/** p/q = 2^a · 3^b · 5^c, keyed by prime; null if another prime appears */
export interface Factors { 2: number; 3: number; 5: number }
export function factor235([p, q]: Ratio): Factors | null {
  const e: Factors = { 2: 0, 3: 0, 5: 0 };
  const take = (n: number, sign: number) => {
    for (const k of [2, 3, 5] as const) while (n % k === 0) { n /= k; e[k] += sign; }
    return n;
  };
  if (take(p, 1) !== 1 || take(q, -1) !== 1) return null;
  return e;
}

/** Zahid's denominator rule (harmony-physics §3.4): q a power of 2 ⇔ an octave-folded harmonic of the root */
export const isPowerOf2 = (n: number) => n > 0 && (n & (n - 1)) === 0;
export const inRootSeries = ([, q]: Ratio) => isPowerOf2(q);

/** Tonnetz coordinates, the Tonnetz view's convention: ratio = 2^k · 3^a · 5^b → (a, b) */
export function lattice(r: Ratio): { a: number; b: number } | null {
  const e = factor235(r);
  return e && { a: e[3], b: e[5] };
}

/** a chord as integer harmonic numbers, e.g. [10, 12, 15]: its common fundamental relative to the lowest note */
export function virtualRootRatio(harmonics: number[]) {
  return harmonics.reduce(gcd) / harmonics[0];
}

export const ET = (semis: number) => 2 ** (semis / 12);

// ---- Sensory dissonance: Plomp–Levelt in Sethares' parametrisation (Sethares 1993, his dissmeasure code).
// Two partials (f1,a1),(f2,a2): d = min(a1,a2)·(e^{−b1·s·Δf} − e^{−b2·s·Δf}), s = d*/(s1·fmin + s2).
const B1 = 3.5, B2 = 5.75, DSTAR = 0.24, S1 = 0.0207, S2 = 18.96;
export function pairDiss(f1: number, a1: number, f2: number, a2: number) {
  const fmin = Math.min(f1, f2), df = Math.abs(f2 - f1);
  const s = DSTAR / (S1 * fmin + S2);
  return Math.min(a1, a2) * (Math.exp(-B1 * s * df) - Math.exp(-B2 * s * df));
}
/** harmonic timbre: partial k at k·f0 with amplitude rolloff^(k−1) */
export function timbre(f0: number, nPartials = 6, rolloff = 0.88): Partial[] {
  return Array.from({ length: nPartials }, (_, i) => [f0 * (i + 1), rolloff ** i]);
}
/** dissonance of a tone at f0·r against a drone at f0 (both harmonic): the landscape V(pitch).
 *  It includes each tone's own partial pairs, a constant offset that does not move the minima. */
export function dissonance(r: number, f0 = 261.63, nPartials = 6, rolloff = 0.88) {
  const all = [...timbre(f0, nPartials, rolloff), ...timbre(f0 * r, nPartials, rolloff)];
  let d = 0;
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++)
    d += pairDiss(all[i][0], all[i][1], all[j][0], all[j][1]);
  return d;
}
export interface LandscapeOpts { nPartials?: number; rolloff?: number }
/** [cents, dissonance] over one octave above the drone */
export function landscape(f0 = 261.63, step = 1, opts: LandscapeOpts = {}): [number, number][] {
  const pts: [number, number][] = [];
  for (let c = 0; c <= 1200; c += step) pts.push([c, dissonance(2 ** (c / 1200), f0, opts.nPartials, opts.rolloff)]);
  return pts;
}
export function localMinima(pts: [number, number][]) {
  const m: number[] = [];
  for (let i = 1; i < pts.length - 1; i++) if (pts[i][1] < pts[i - 1][1] && pts[i][1] < pts[i + 1][1]) m.push(pts[i][0]);
  return m;
}
