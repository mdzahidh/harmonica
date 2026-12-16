// The book's interval table (F37, docs/BOOK_FIGURES-F37.md): the frets 0 to 12 above a root, each with its pure
// reading, its tie to the root (the 2s folded out), how well the fret hits it, the app's TD₁₂ and the scales it is in.
// Pure, no DOM: every number comes from the core (the lattice point's ratio, the fret, the spelling, TD₁₂, the scale
// steps); only the two readings with harmonic 7, which are off the lattice, are handed in as ratios.
import { fret, keyOf, mod, pcTD, spell, type Pt } from '../core/cd';
import { pcOf, pretty, stepRatio } from '../view/theory';

/** the reference root: C4, in hertz. Another root is that many frets above it (C4 … B4) */
export const C4 = 261.63;

/** one pure reading of a fret: a lattice point (or, for harmonic 7, a ratio), its size and its tie to the root */
export interface Reading {
  /** the lattice point (a, b), pitch 3ᵃ·5ᵇ; null for the readings with harmonic 7 */
  pt: Pt | null;
  /** the pure ratio p/q, as [p, q] */
  ratio: [number, number];
  /** its size, 1200·log₂(p/q) */
  cents: number;
  /** pure − fret, in cents: below 0 the pure note is under the fret (the fret is sharp) */
  gap: number;
  /** "13.7¢ sharp", "2.0¢ flat" or "exact" */
  fretWords: string;
  /** root : note, the ratio read upside down (6/5 → 5 : 6) */
  tie: [number, number];
  /** root : note with every factor 2 removed (5 : 6 → 5 : 3) */
  folded: [number, number];
  /** the folded pair in words: "the root's harmonic 5", "harmonics 5 and 3 of a hidden note (A♭)" */
  mark: string;
  /** the note, spelled over the root by the core (null for a reading off the lattice) */
  note: string | null;
  /** the hidden note both are harmonics of, when neither side of the fold is 1 */
  hidden: string | null;
  /** what is played, in hertz: the root, the pure note, the fretted note */
  hz: { root: number; pure: number; fret: number };
}
/** a sub-line: a further pure reading of the same fret, with what it is */
export interface SubReading extends Reading { label: string }
export type ScaleMark = 'both' | 'major' | 'minor' | '';
/** one row of the table: a fret above the root and its nearest pure reading */
export interface IntervalRow extends Reading {
  /** frets above the root, 0 … 12 */
  fret: number;
  /** the degree in the one count (1 ♭2 2 ♭3 3 4 ♯4 / ♭5 5 ♭6 6 ♭7 7 8) */
  degree: string;
  /** the interval's standard name */
  interval: string;
  /** TD₁₂ of the fret, the app's own measure, to two decimals (pcTD) */
  td12: string;
  /** the scales the fret is in: major, natural minor, both or neither ('') */
  scale: ScaleMark;
  /** the further readings (frets 2, 6 and 10) */
  subs: SubReading[];
}

const DEGREES = ['1', '♭2', '2', '♭3', '3', '4', '♯4 / ♭5', '5', '♭6', '6', '♭7', '7', '8'];
const NAMES = ['perfect unison', 'minor 2nd', 'major 2nd', 'minor 3rd', 'major 3rd', 'perfect 4th',
  'augmented 4th / diminished 5th (the tritone)', 'perfect 5th', 'minor 6th', 'major 6th', 'minor 7th', 'major 7th', 'perfect octave'];

/** n with every factor 2 removed */
const odd = (n: number) => { while (n % 2 === 0 && n > 0) n /= 2; return n; };
/** the folded pair of the ratio p/q: root : note (q : p) with every factor 2 removed */
export const fold = (p: number, q: number): [number, number] => [odd(q), odd(p)];

/** the mark's one rule, from the folded pair root : note */
export function markWords([a, b]: [number, number], f: number, hidden: string | null = null): string {
  if (a === 1 && b === 1) return f === 12 ? 'the root, an octave up' : 'the root';
  if (a === 1) return `the root's harmonic ${b}`;
  if (b === 1) return `the root is its harmonic ${a}`;
  return `harmonics ${a} and ${b} of a hidden note${hidden ? ` (${hidden})` : ''}`;
}

/** which side of the pure note the fret is: d = pure − fret, in cents */
export const fretSide = (d: number): 'sharp' | 'flat' | 'exact' => Math.abs(d) < 0.05 ? 'exact' : d < 0 ? 'sharp' : 'flat';
/** the fret against the pure note, in words: "13.7¢ sharp", "2.0¢ flat", "exact" */
export const fretWords = (d: number) => { const s = fretSide(d); return s === 'exact' ? s : `${Math.abs(d).toFixed(1)}¢ ${s}`; };

/** the scales a fret above the root is in, from the core's scale steps (fret 12 as fret 0) */
const stepsOf = (kind: '' | 'm') => new Set([...keyOf(0, kind).keys()].map(k => Number(k.split('|')[0])));
const MAJOR = stepsOf(''), MINOR = stepsOf('m');
export function scaleMark(f: number): ScaleMark {
  const pc = mod(f, 12), M = MAJOR.has(pc), m = MINOR.has(pc);
  return M && m ? 'both' : M ? 'major' : m ? 'minor' : '';
}

/** the lattice points on fret f with the fewest steps |a| + |b| (searched over |a| ≤ 6, |b| ≤ 3) */
export function nearest(f: number): Pt[] {
  let best: Pt[] = [], min = Infinity;
  for (let a = -6; a <= 6; a++) for (let b = -3; b <= 3; b++) {
    if (fret([a, b]) !== mod(f, 12)) continue;
    const s = Math.abs(a) + Math.abs(b);
    if (s < min) { min = s; best = []; }
    if (s === min) best.push([a, b]);
  }
  return best;
}
/** the row's point: the nearest; at the tritone (2, 1), 45/32, the major scale's own tritone (its 4 up to its 7) */
export const rowPoint = (f: number): Pt => { const ps = nearest(f); return ps.find(p => p[0] > 0) ?? ps[0]; };

/** the root's place on the lattice's row 0 (C at (0, 0)) */
function rootPoint(root: string): Pt {
  for (let a = -9; a <= 9; a++) if (spell(a, 0) === root) return [a, 0];
  throw new Error(`no lattice point is spelled ${root}`);
}
/** the hidden note under root : note, folded to a : b: the root ÷ a, octaves aside (a built from 3s and 5s) */
function hiddenNote(a: number, r: Pt): string | null {
  let i = 0, j = 0;
  while (a % 3 === 0) { a /= 3; i++; }
  while (a % 5 === 0) { a /= 5; j++; }
  return a === 1 ? pretty(spell(r[0] - i, r[1] - j)) : null;
}

/** a reading of fret f from its ratio (and lattice point, if it has one) */
function reading(f: number, pt: Pt | null, ratio: [number, number], r: Pt, rootHz: number): Reading {
  const [p, q] = ratio, cents = 1200 * Math.log2(p / q), gap = cents - 100 * f, folded = fold(p, q);
  const hidden = folded[0] !== 1 && folded[1] !== 1 ? hiddenNote(folded[0], r) : null;
  return {
    pt, ratio, cents, gap, fretWords: fretWords(gap), tie: [q, p], folded, mark: markWords(folded, f, hidden),
    note: pt ? pretty(spell(r[0] + pt[0], r[1] + pt[1])) : null, hidden,
    hz: { root: rootHz, pure: rootHz * p / q, fret: rootHz * 2 ** (f / 12) },
  };
}

/** the further readings: the next nearest lattice point on frets 2, 6 and 10, and the two with harmonic 7 */
const SUBS: Record<number, { label: string; pt?: Pt; ratio?: [number, number] }[]> = {
  2: [{ label: 'the 5th harmonic’s route', pt: [-2, 1] }],
  6: [{ label: 'as ♭5, the row’s inversion', pt: [-2, -1] }, { label: 'with harmonic 7; not on the map', ratio: [7, 5] }],
  10: [{ label: 'the 5th above the ♭3', pt: [2, -1] }, { label: 'harmonic 7; not on the map', ratio: [7, 4] }],
};

/** the table's thirteen rows, frets 0 to 12 above the root, each with its sub-lines */
export function intervalRows(root = 'C'): IntervalRow[] {
  const r = rootPoint(root), rootHz = C4 * 2 ** (pcOf(root) / 12);
  return Array.from({ length: 13 }, (_, f) => {
    const pt = rowPoint(f), ratio: [number, number] = f === 12 ? [2, 1] : stepRatio(pt);
    const base = reading(f, pt, ratio, r, rootHz);
    const subs = (SUBS[f] ?? []).map(s => ({ label: s.label, ...reading(f, s.pt ?? null, s.ratio ?? stepRatio(s.pt!), r, rootHz) }));
    // the tritone is spelled both ways: the row's ♯4 and its first sub-line's ♭5
    const note = f === 6 && subs[0]?.note ? `${base.note} / ${subs[0].note}` : base.note;
    return { ...base, note, fret: f, degree: DEGREES[f], interval: NAMES[f], td12: pcTD(f).toFixed(2), scale: scaleMark(f), subs };
  });
}

/** what a row or sub-line plays: the root with the pure note, a gap, then the root with the fretted note (seconds) */
export const PLAY = { half: 1.4, gap: 0.25 } as const;
