// What each play button in the book sounds, as numbers: a few notes in turn, each a set of harmonic strengths over
// the open A. Pure: the sound (sound.ts) plays these, and the figures draw the same numbers while they play.
import type { ListenId } from './book';
import { BRIDGE, N, pluck } from './modes';

/** one note: the strength of each of the N harmonics (0: silent), and how long it lasts, in seconds */
export interface Step { amps: number[]; dur: number }

const only = (a: number[], keep: (n: number) => boolean) => a.map((x, i) => (keep(i + 1) ? x : 0));
/** a note an inch from the bridge: every harmonic is there, the upper ones strong */
const bright = () => pluck(BRIDGE);

export const PROGRAMS: Record<ListenId, () => Step[]> = {
  /** harmonic 1 alone, then 2 … 8 added one by one */
  'build-up': () => Array.from({ length: N }, (_, k) => ({ amps: only(bright(), n => n <= k + 1), dur: 1.1 })),
  /** the full open A, then what a finger at the middle leaves: harmonics 2, 4, 6, 8 */
  'touch-12': () => [{ amps: bright(), dur: 2.2 }, { amps: only(bright(), n => n % 2 === 0), dur: 2.2 }],
  /** harmonic 3 alone (330 Hz) */
  'solo-3': () => [{ amps: Array.from({ length: N }, (_, i) => (i === 2 ? 1 : 0)), dur: 2.5 }],
  /** a pluck at the middle, then one an inch from the bridge */
  'pluck-point': () => [{ amps: pluck(0.5), dur: 2.4 }, { amps: bright(), dur: 2.4 }],
};
export const program = (id: ListenId) => PROGRAMS[id]();
export const length = (steps: Step[]) => steps.reduce((s, x) => s + x.dur, 0);
/** the step sounding at time t (seconds from the start), or null once it is over */
export function stepAt(steps: Step[], t: number): { i: number; step: Step; t0: number } | null {
  let t0 = 0;
  for (let i = 0; i < steps.length; i++) { if (t < t0 + steps[i].dur) return { i, step: steps[i], t0 }; t0 += steps[i].dur; }
  return null;
}

/** a note's loudness over time (0 … 1), the same for every harmonic: a soft start (no click), the string's
 *  exponential decay, and a short fade to silence at its end, so every note stops by itself. The sound follows this
 *  curve and the spectrogram draws it. */
export const ATTACK = 0.012, FADE = 0.15;
export function envelope(t: number, dur: number, tau: number): number {
  if (t <= 0 || t >= dur) return 0;
  const rise = Math.min(1, t / ATTACK), fall = Math.exp(-t / tau), end = dur - t < FADE ? 0.5 - 0.5 * Math.cos(Math.PI * (dur - t) / FADE) : 1;
  return rise * fall * end;
}
