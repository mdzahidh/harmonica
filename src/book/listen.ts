// What each play button in the book sounds, as numbers: a few notes in turn, each a set of harmonic strengths over
// the open A. Pure: the sound (sound.ts) plays these, and the figures draw the same numbers while they play.
import type { ListenId } from './book';
import { BRIDGE, F1, N, pluck } from './modes';
import { C4, L_MM, WIRE, fretHz } from './tuning';
import { PART_TWO } from './listenTwo';
import { PROGRAMS_35 } from './listen35';

/** one voice of a step: its fundamental, its harmonics' strengths, and, for a glide, the fundamental it ends on
 *  (evenly in hertz); `at`: when it enters, seconds into the step */
export interface Voice { f: number; amps: number[]; to?: number; at?: number;
  /** when it stops, seconds into the step (Parts III to V: a note that moves while two ring on); none: the step's end */
  until?: number;
  /** a glide that starts late and then holds (the curl): from `at + bend.at`, over `bend.dur` seconds, to `to` */
  bend?: { at: number; dur: number } }
/** one step: the strength of each of the N harmonics of the open A (0: silent), and how long it lasts, in seconds; or
 *  several voices at once, each over its own fundamental, held for the step (Chapters 2 to 8). A step's label and
 *  beat rate are drawn under its play button. */
export interface Step { amps: number[]; dur: number; voices?: Voice[]; label?: string; beat?: number }
/** the voices a step sounds: its own, or its harmonics over the open A */
export const voicesOf = (s: Step, f1 = F1): Voice[] => s.voices ?? [{ f: f1, amps: s.amps }];
/** a string tone (the book's tone: a pluck an inch from the bridge, n harmonics), and a plain tone (harmonic 1 alone) */
export const tone = (f: number, n = N): Voice => ({ f, amps: pluck(BRIDGE, n) });
export const plain = (f: number): Voice => ({ f, amps: [1] });
const step = (dur: number, voices: Voice[], label: string, beat?: number): Step => ({ amps: Array(N).fill(0), dur, voices, label, ...(beat ? { beat } : {}) });
const hz = (f: number) => f.toFixed(2);
/** a step's notes as text: "261.63 + 327.03 Hz" */
const notes = (fs: number[]) => fs.map(hz).join(' + ') + ' Hz';
/** a list of notes in turn, each a string tone */
const run = (fs: number[], dur: number, label = (f: number) => `${hz(f)} Hz`) => fs.map(f => step(dur, [tone(f)], label(f)));
/** a beat's rate: the two partials' difference */
const beat = (f1: number, f2: number) => Math.abs(f1 - f2);
/** home folded into one octave, after k steps of a pure 5th or major 3rd */
export const folded = (home: number, r: number, k: number) => { let f = home * r ** k; while (f >= 2 * home - 1e-9) f /= 2; return f; };

const only = (a: number[], keep: (n: number) => boolean) => a.map((x, i) => (keep(i + 1) ? x : 0));
/** a note an inch from the bridge: every harmonic is there, the upper ones strong */
const bright = () => pluck(BRIDGE);

export const PROGRAMS: Record<ListenId, () => Step[]> = {
  ...PROGRAMS_35,
  /** harmonic 1 alone, then 2 … 8 added one by one */
  'build-up': () => Array.from({ length: N }, (_, k) => ({ amps: only(bright(), n => n <= k + 1), dur: 1.1 })),
  /** the full open A, then what a finger at the middle leaves: harmonics 2, 4, 6, 8 */
  'touch-12': () => [{ amps: bright(), dur: 2.2 }, { amps: only(bright(), n => n % 2 === 0), dur: 2.2 }],
  /** harmonic 3 alone (330 Hz) */
  'solo-3': () => [{ amps: Array.from({ length: N }, (_, i) => (i === 2 ? 1 : 0)), dur: 2.5 }],
  /** a pluck at the middle, then one an inch from the bridge */
  'pluck-point': () => [{ amps: pluck(0.5), dur: 2.4 }, { amps: bright(), dur: 2.4 }],

  // ---- Chapter 2
  /** plain tones a hertz or two apart: one beat a second, two, then none */
  'beat-slow': () => [step(3, [plain(330), plain(331)], '330 + 331 Hz: 1 beat a second', 1),
    step(3, [plain(330), plain(332)], '330 + 332 Hz: 2 beats a second', 2), step(2, [plain(330), plain(330)], '330 + 330 Hz: no beat')],
  /** a pure major 3rd, then the fretted one: harmonic 5 of C against harmonic 4 of E beats 10.4 a second */
  'third-pure-fret': () => [step(4, [tone(C4), tone(C4 * 5 / 4)], `pure: ${notes([C4, C4 * 5 / 4])}`),
    step(4, [tone(C4), tone(fretHz(-5))], `on the frets: ${notes([C4, fretHz(-5)])}`, beat(5 * C4, 4 * fretHz(-5)))],
  /** 440 Hz held; a second plain tone glides from 440 to 580 Hz over 20 s, evenly in hertz */
  'draw-apart': () => [step(20, [plain(440), { ...plain(440), to: 580 }], '440 Hz held; the other glides 440 → 580 Hz')],

  // ---- Chapter 3
  /** the open A with all eight harmonics, without harmonic 1, then without 1 and 2 */
  'missing-fundamental': () => [step(2, [tone(110)], '110 Hz: harmonics 1 to 8'),
    step(2, [{ f: 110, amps: only(bright(), n => n >= 2) }], 'harmonics 2 to 8'), step(2, [{ f: 110, amps: only(bright(), n => n >= 3) }], 'harmonics 3 to 8')],
  /** harmonics 4, 5, 6, 8, 10, 12 of 55 Hz as one note; then three notes, 220, 275, 330 Hz, each with harmonics 1 and 2:
   *  the same six frequencies at the same strengths (1/k of the 55 Hz series) */
  'series-to-chord': () => {
    const series = Array.from({ length: 12 }, (_, i) => ([4, 5, 6, 8, 10, 12].includes(i + 1) ? 1 / (i + 1) : 0));
    return [step(3, [{ f: 55, amps: series }], 'one note on 55 Hz: harmonics 4, 5, 6, 8, 10, 12'),
      step(4, [4, 5, 6].map((k, i) => ({ f: 55 * k, amps: [1 / k, 1 / (2 * k)], at: i * 0.6 })), 'three notes, 220 + 275 + 330 Hz, each with harmonics 1 and 2')];
  },
  /** each chord pure, then with its platform's bottom note under it */
  'chord-with-root': () => {
    const E3 = fretHz(-17), maj = [E3, E3 * 5 / 4, E3 * 3 / 2], min = [E3, E3 * 6 / 5, E3 * 3 / 2];
    return [step(2.5, maj.map(f => tone(f)), `E major: ${notes(maj)}`), step(2.5, [E3 / 2, ...maj].map(f => tone(f)), `with E2, ${hz(E3 / 2)} Hz`),
      step(2.5, min.map(f => tone(f)), `E minor: ${notes(min)}`), step(2.5, [E3 * 4 / 5, ...min].map(f => tone(f)), `with C3, ${hz(E3 * 4 / 5)} Hz (8 : 10 : 12 : 15)`)];
  },

  // ---- Chapter 4
  'octaves': () => run([110, 220, 440], 1.5),
  /** ten notes on evenly spaced wires, then ten on real frets */
  'equal-length-scale': () => [...run(Array.from({ length: 10 }, (_, k) => 110 * L_MM / (L_MM - k * WIRE)), 0.5, f => `even wires: ${f.toFixed(1)} Hz`),
    ...run(Array.from({ length: 10 }, (_, k) => 110 * 2 ** (k / 12)), 0.5, f => `real frets: ${f.toFixed(1)} Hz`)],

  // ---- Chapter 5
  /** two siblings (C and A, 3 : 5), then their parent F underneath (F : C : A = 2 : 3 : 5) */
  'with-parent': () => [step(3, [tone(C4), tone(C4 * 5 / 3)], `C and A: ${notes([C4, C4 * 5 / 3])}`),
    step(3, [tone(C4 * 2 / 3), tone(C4), tone(C4 * 5 / 3)], `with F under them: ${notes([C4 * 2 / 3, C4, C4 * 5 / 3])}`)],
  'two-tensions': () => [step(3, [tone(C4), tone(fretHz(-8))], `the half step: ${notes([C4, fretHz(-8)])}`),
    step(3, [tone(C4), tone(fretHz(-3))], `the tritone: ${notes([C4, fretHz(-3)])}`)],

  // ---- Chapter 6
  'home-after-five': () => { const h = C4 * (80 / 81) ** 5;
    return [step(2, [tone(C4)], `home: ${hz(C4)} Hz`), step(2, [tone(h)], `after five laps: ${hz(h)} Hz`), step(3, [tone(C4), tone(h)], 'both')]; },
  'sour-fifth': () => { const D3 = fretHz(-19);
    return [step(3, [tone(D3), tone(D3 * 3 / 2)], `a pure 5th: ${notes([D3, D3 * 3 / 2])}`),
      step(4, [tone(D3), tone(D3 * 40 / 27)], `D to the scale’s A (40/27): ${notes([D3, D3 * 40 / 27])}`, beat(3 * D3, 2 * D3 * 40 / 27))]; },

  // ---- Chapter 7
  /** twelve pure 5ths from 220 Hz, each folded into one octave; then where they arrive, beside home */
  'twelve-fifths': () => { const fs = Array.from({ length: 12 }, (_, k) => folded(220, 3 / 2, k + 1));
    return [...run(fs, 0.5, f => `${hz(f)} Hz`), step(4, [tone(fs[11]), tone(220)], `arrived ${hz(fs[11])} Hz, beside 220 Hz`, beat(fs[11], 220))]; },
  'three-thirds': () => { const fs = [0, 1, 2, 3].map(k => 220 * (5 / 4) ** k);
    return [...run(fs, 0.8, f => `${hz(f)} Hz`), step(4, [tone(fs[3]), tone(440)], `arrived ${hz(fs[3])} Hz, beside 440 Hz`, beat(fs[3], 440))]; },

  // ---- Chapter 8
  /** the two Ds of C, pure (9/8 and 10/9), each, then both; then the fretted D */
  twins: () => { const a = C4 * 9 / 8, b = C4 * 10 / 9;
    return [step(1.5, [tone(a)], `D, 9/8: ${hz(a)} Hz`), step(1.5, [tone(b)], `D, 10/9: ${hz(b)} Hz`),
      step(3, [tone(a), tone(b)], 'both', beat(a, b)), step(2, [tone(fretHz(-7))], `the fretted D: ${hz(fretHz(-7))} Hz`)]; },

  // ---- Part II, Chapters 9 to 13 and Breakout A (listenTwo.ts)
  ...PART_TWO,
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
/** a held step's (several voices, Chapters 2 to 8) slow fall: long enough that a beat is heard to its end */
export const HOLD_TAU = 6;
/** a step's fall: a pluck dies away with the string; a held step barely falls */
export const tauOf = (s: Step, tau: number) => (s.voices ? HOLD_TAU : tau);
export function envelope(t: number, dur: number, tau: number): number {
  if (t <= 0 || t >= dur) return 0;
  const rise = Math.min(1, t / ATTACK), fall = Math.exp(-t / tau), end = dur - t < FADE ? 0.5 - 0.5 * Math.cos(Math.PI * (dur - t) / FADE) : 1;
  return rise * fall * end;
}
