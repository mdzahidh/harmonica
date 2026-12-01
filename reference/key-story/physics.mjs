// Reference maths for the Key Story app. Pure functions, no DOM. Runs in Node and the browser.
// The app's src/core must agree with these (reference/key-story/check.mjs).

export const cents = (r) => 1200 * Math.log2(r);
export const ratio = ([p, q]) => p / q;

export function gcd(a, b) { while (b) [a, b] = [b, a % b]; return Math.abs(a); }

// p/q = 2^a · 3^b · 5^c. Returns null if another prime appears.
export function factor235([p, q]) {
  const e = { 2: 0, 3: 0, 5: 0 };
  const take = (n, sign) => {
    for (const k of [2, 3, 5]) while (n % k === 0) { n /= k; e[k] += sign; }
    return n;
  };
  if (take(p, 1) !== 1 || take(q, -1) !== 1) return null;
  return e;
}

// Zahid's denominator rule (harmony-physics §3.4): q a power of 2 <=> octave-folded harmonic of the root.
export const isPowerOf2 = (n) => n > 0 && (n & (n - 1)) === 0;
export const inRootSeries = ([p, q]) => isPowerOf2(q);

// Tonnetz coordinates (same convention as the Tonnetz app): ratio = 2^k · 3^a · 5^b -> (a, b).
export function lattice(r) { const e = factor235(r); return e && { a: e[3], b: e[5] }; }

// Virtual root of a chord given as integer harmonic numbers, e.g. [10,12,15]: frequency of the common
// fundamental relative to the first note = 1 / first / gcd.
export function virtualRootRatio(harmonics) {
  const g = harmonics.reduce(gcd);
  return g / harmonics[0]; // multiply the lowest note's frequency by this
}

export const ET = (semis) => 2 ** (semis / 12);

// ---- Sensory dissonance: the Plomp–Levelt curve in Sethares' parametrisation ----------------------
// (Sethares 1993; constants and the min(a1,a2) amplitude weighting as in his dissmeasure code.)
// Two partials (f1,a1),(f2,a2): d = min(a1,a2) · (e^{-b1 s Δf} − e^{-b2 s Δf}), s = d*/(s1·fmin + s2).
// The curve depends a little on register (s depends on fmin); minima at 6/5 … 5/3 hold from 110 to 440 Hz.
const B1 = 3.5, B2 = 5.75, DSTAR = 0.24, S1 = 0.0207, S2 = 18.96;
export function pairDiss(f1, a1, f2, a2) {
  const fmin = Math.min(f1, f2), df = Math.abs(f2 - f1);
  const s = DSTAR / (S1 * fmin + S2);
  return Math.min(a1, a2) * (Math.exp(-B1 * s * df) - Math.exp(-B2 * s * df));
}
// Harmonic timbre: partial k at k·f0 with amplitude rolloff^(k-1).
export function timbre(f0, nPartials = 6, rolloff = 0.88) {
  return Array.from({ length: nPartials }, (_, i) => [f0 * (i + 1), rolloff ** i]);
}
// Dissonance of a tone at f0·r against a drone at f0 (both harmonic). This is the "landscape" V(pitch).
// It includes each tone's own partial pairs: a constant offset that does not move the minima.
export function dissonance(r, f0 = 261.63, nPartials = 6, rolloff = 0.88) {
  const A = timbre(f0, nPartials, rolloff), B = timbre(f0 * r, nPartials, rolloff);
  let d = 0;
  const all = [...A, ...B];
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++)
    d += pairDiss(all[i][0], all[i][1], all[j][0], all[j][1]);
  return d;
}
export function landscape(f0 = 261.63, step = 1, opts = {}) {
  const pts = [];
  for (let c = 0; c <= 1200; c += step) pts.push([c, dissonance(2 ** (c / 1200), f0, opts.nPartials, opts.rolloff)]);
  return pts;
}
export function localMinima(pts) {
  const m = [];
  for (let i = 1; i < pts.length - 1; i++) if (pts[i][1] < pts[i - 1][1] && pts[i][1] < pts[i + 1][1]) m.push(pts[i][0]);
  return m;
}
