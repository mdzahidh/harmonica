// The ideal string of Chapter 1, as numbers: its modes, the strengths a pluck gives them, a light touch, and where
// the nodes lie in frets. Pure (no DOM): the figures draw these numbers and the sound plays the same ones.

/** the harmonics drawn and heard */
export const N = 8;
/** the open A string, A2, with A4 = 440 Hz */
export const F1 = 110;
/** a scale length of 648 mm (25.5 inches), and a pluck an inch (25.4 mm) from the bridge */
export const SCALE_MM = 648, BRIDGE = 25.4 / 648;
/** the harmonics' notes over the open A; harmonic 7 lies between two frets, under the G (the chapter's "a low G") */
export const NOTE = ['A', 'A', 'E', 'A', 'C♯', 'E', 'G', 'A'] as const;
/** how long the model rings, in seconds: every harmonic dies away at the same rate (the chapter's math says the model
 *  leaves out a real string's faster loss of its high harmonics), and every sound is over by DUR */
export const TAU = 0.8, DUR = 4;

const range = (n = N) => Array.from({ length: n }, (_, i) => i + 1);

/** mode n's amplitude for a pull of 1 at a fraction p of the length (the triangle's sine series):
 *  aₙ = 2·sin(nπp) / (n²π²·p·(1 − p)) */
export const pluck = (p: number, n = N) => range(n).map(k => { const s = Math.sin(k * Math.PI * p);
  return Math.abs(s) < 1e-9 ? 0 : 2 * s / (k * k * Math.PI * Math.PI * p * (1 - p)); });   // (a node: exactly 0, not 1e−16)
/** |aₙ / a₁|: the bars' heights, and the chapter's table */
export const strengths = (a: number[]) => a.map(x => Math.abs(x) / Math.abs(a[0] || 1));

/** does harmonic n survive a light touch at q (a fraction of the length)? Only if q is one of its nodes */
export const survives = (n: number, q: number | null) => q === null || Math.abs(Math.sin(n * Math.PI * q)) < 1e-9;
/** a finger set near a node k/n (n ≤ N) lands on it: a fingertip is wider than a point */
export function snapTouch(q: number, tol = 0.012): number {
  let best = q, d = tol;
  for (let n = 2; n <= N; n++) for (let k = 1; k < n; k++) { const e = Math.abs(q - k / n); if (e < d - 1e-12) { d = e; best = k / n; } }
  return best;
}
/** the lowest-terms fraction of a node ("1/2"), or '' if q is none */
export function nodeName(q: number): string {
  for (let n = 2; n <= N; n++) for (let k = 1; k < n; k++) if (Math.abs(q - k / n) < 1e-9) return `${k}/${n}`;
  return '';
}

/** the strengths that sound: a pluck at p, with the harmonics switched off and a light touch at q taken away */
export const sounding = (p: number, on: boolean[], touch: number | null) =>
  pluck(p).map((a, i) => (on[i] && survives(i + 1, touch) ? a : 0));

/** a point at fraction x of the string from the nut lies 12·log₂(1/(1 − x)) frets up */
export const fretsAt = (x: number) => 12 * Math.log2(1 / (1 - x));
/** fret k's distance from the nut, in mm */
export const fretMm = (k: number, scale = SCALE_MM) => scale * (1 - 2 ** (-k / 12));
/** harmonic n's height above the fundamental, in cents */
export const cents = (n: number) => 1200 * Math.log2(n);

/** the string's shape at time t (seconds since the release): y(x, t) = Σ aₙ·sin(nπx)·cos(ωₙt)·e^(−t/τ), with ωₙ
 *  slowed down `slow` times-per-second per harmonic so the eye can follow it (the sound is not slowed) */
export const shape = (x: number, t: number, a: number[], slow = 0.7) => {
  let y = 0;
  for (let i = 0; i < a.length; i++) if (a[i]) y += a[i] * Math.sin((i + 1) * Math.PI * x) * Math.cos(2 * Math.PI * (i + 1) * slow * t);
  return y * Math.exp(-t / TAU);
};
