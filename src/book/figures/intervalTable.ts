// Figure F37, the intervals at a glance (F51, F53): a quick lookup for players. The frets 0 to 12 above a root, one row
// each: the fret, the interval with its degree, the pure 5-limit ratio the fret stands for, that ratio's odd limit,
// how the fret (12-TET) misses it, and whether the note is one of the root's harmonics as players count them. The
// row's shade says which scales the note is in. A row's ratio is the lattice point on its fret with the fewest steps
// of 3 and 5, which is also the ratio that weighs most in the fret's TD₁₂ price (tests/bookFigures.test.ts); the
// tritone has two that share its price equally, 45/32 and 64/45. The harmonic column follows the book's fit rule
// (Chapter 21): harmonics 1, 3, 5, 7 and 9, judged by the fret; read upside down too (the root is the 4's harmonic 3).
// Footnote marks (¹ to ⁵) point to the notes under the table, in Chapter 5 and the lookup. Every cell from the core
// and the lattice, never retyped. It plays nothing: Chapter 5's other figures sound the intervals.
import { H } from '../../view/svg';
import { STEPS, fret, type Pt } from '../../core/cd';
import { stepInterval, stepRatio } from '../../view/theory';
import { ct, oddPart, type Ratio } from '../tuning';
import './figures.css';
import { ICON, icon } from './kit';
import type { BookState } from './state';

const DEGREE = ['1', '♭2', '2', '♭3', '3', '4', '♭5', '5', '♭6', '6', '♭7', '7', '8'];
/** the fret against the pure note, in words: d = pure − fret; the pure note below the fret means the fret is sharp
 *  (the map's hover says the same d as "the pure note is … below it": againstFret) */
export const fretWords = (d: number) => (Math.abs(d) < 0.05 ? 'exact' : `${Math.abs(d).toFixed(1)}¢ ${d < 0 ? 'sharp' : 'flat'}`);
/** a ratio's odd limit: the larger of its two odd parts, once the 2s are struck out */
export const oddLimit = ([n, d]: Ratio) => Math.max(oddPart(n).odd, oddPart(d).odd);
/** the harmonics players count as a root's own (the book's fit rule, Chapter 21): octaves aside, 1, 3, 5, 7 and 9 */
export const COUNTED = [1, 3, 5, 7, 9] as const;
export interface Reading { ratio: Ratio; cents: number; odd: number; dev: number; fret: string }
/** up: the note is the root's harmonic n; down: the root is the note's harmonic n */
export interface Harmonic { dir: 'up' | 'down'; n: number }
export interface IntervalRow { f: number; degree: string; name: string; readings: Reading[]; scale: '' | 'major' | 'minor' | 'both'; harmonic: Harmonic | null; h7?: Reading; note?: 4 | 5 }

/** the nearest lattice point on fret f (fewest steps |a| + |b|; the tritone's tie goes to (2, 1)) */
export function nearest(f: number): Pt {
  let best: Pt = [0, 0], d = Infinity;
  for (let b = -3; b <= 3; b++) for (let a = -6; a <= 6; a++) {
    if (fret([a, b]) !== f % 12) continue;
    const s = Math.abs(a) + Math.abs(b);
    if (s < d || (s === d && a > best[0])) { d = s; best = [a, b]; }
  }
  return best;
}
/** one pure reading of fret f: its ratio, cents, odd limit and how the fret misses it */
export function reading(f: number, ratio: Ratio): Reading {
  const cents = ct(ratio[0] / ratio[1]), dev = cents - 100 * f;
  return { ratio, cents, odd: oddLimit(ratio), dev, fret: fretWords(dev) };
}
/** is the fret f one of the root's counted harmonics, or is the root one of its? Judged by the fret (12-TET), as the
 *  fit rule is: harmonic n of the root lies on fret round(1200·log₂ n) mod 12. The up reading wins (the ♭7 is the
 *  root's harmonic 7 before the root is its harmonic 9); the octave is harmonic 2. */
export function harmonicOf(f: number): Harmonic | null {
  if (f === 12) return { dir: 'up', n: 2 };
  const on = (n: number) => ((Math.round(ct(n) / 100) % 12) + 12) % 12;
  const up = COUNTED.find(n => on(n) === f), down = COUNTED.find(n => (12 - on(n)) % 12 === f);
  return up ? { dir: 'up', n: up } : down ? { dir: 'down', n: down } : null;
}
/** the thirteen rows over C */
export function intervalRows(): IntervalRow[] {
  return Array.from({ length: 13 }, (_, f) => {
    const p = nearest(f), k = f % 12;
    const ratios: Ratio[] = f === 12 ? [[2, 1]] : f === 6 ? [stepRatio([2, 1]), stepRatio([-2, -1])] : [stepRatio(p)];
    const maj = STEPS[''].includes(k), min = STEPS.m.includes(k);
    const name = f === 0 ? 'unison' : f === 12 ? 'octave' : f === 6 ? 'tritone' : stepInterval([0, 0], p).name ?? '';
    // the ♭7 is the fret nearest harmonic 7 (7/4), which the blues reaches for: its miss of that too (note 4)
    return { f, degree: DEGREE[f], name, readings: ratios.map(r => reading(f, r)), scale: maj && min ? 'both' : maj ? 'major' : min ? 'minor' : '',
      harmonic: harmonicOf(f), ...(f === 10 ? { h7: reading(10, [7, 4]), note: 4 as const } : f === 6 ? { note: 5 as const } : {}) };
  });
}
const SCALE_WORDS = { both: 'in the major and the natural minor scale', major: 'in the major scale only', minor: 'in the natural minor scale only', '': 'in neither scale' } as const;
export const harmonicWords = (h: Harmonic | null) => (!h ? 'not one of the root’s harmonics' : h.dir === 'up' ? `the root’s harmonic ${h.n}` : `the root is its harmonic ${h.n}`);

/** the table, as a figure or as the lookup's block */
export function intervalTable(): HTMLElement {
  const rows = intervalRows();
  const sup = (n: number) => H('sup', { class: 'book-ivt-fn' }, String(n));
  const head: [string, string, number][] = [['Fret', 'num', 0], ['Interval (degree)', '', 0], ['Pure ratio', 'num mid', 1], ['Odd limit', 'num mid', 0], ['The fret is', 'num', 2], ['Harmonic', 'mid', 3]];
  const table = H('table', { class: 'book-ivt' });
  table.append(H('thead', {}, H('tr', {}, ...head.map(([h, c, n]) => H('th', { scope: 'col', ...(c ? { class: c } : {}) }, h, ...(n ? [sup(n)] : []))))));
  const body = H('tbody');
  const join = (r: IntervalRow, f: (x: Reading) => string) => [...new Set(r.readings.map(f))].join(' · ');
  for (const r of rows) {
    const h = r.harmonic;
    const fretCell = r.readings.length > 1 ? `±${Math.abs(r.readings[0].dev).toFixed(1)}¢` : r.readings[0].fret;
    body.append(H('tr', { class: 'book-ivt-row', 'data-f': r.f, ...(r.scale ? { 'data-scale': r.scale } : {}) },
      H('th', { scope: 'row', class: 'num' }, String(r.f)),
      H('td', { class: 'name' }, r.name, ' ', H('span', { class: 'deg' }, `(${r.degree})`), ...(r.note ? [sup(r.note)] : []), H('span', { class: 'sr-only' }, `, ${SCALE_WORDS[r.scale]}`)),
      H('td', { class: 'num mid ratio' }, join(r, x => `${x.ratio[0]}/${x.ratio[1]}`)),
      H('td', { class: 'num mid' }, join(r, x => String(x.odd))),
      H('td', { class: 'num' }, fretCell, ...(r.h7 ? [H('span', { class: 'book-ivt-h7' }, `(7/4: ${r.h7.fret})`)] : [])),
      H('td', { class: 'mid harm', 'aria-label': harmonicWords(h), title: harmonicWords(h) },
        ...(h ? [H('span', { class: `book-ivt-harm ${h.dir}` }, icon(h.dir === 'up' ? ICON.rise : ICON.fall, 15), String(h.n))] : [H('span', { class: 'book-ivt-none', 'aria-hidden': 'true' }, '–')]))));
  }
  table.append(body);
  const legend = H('p', { class: 'book-ivt-legend' }, H('span', { 'data-scale': 'both' }, 'major and minor'), H('span', { 'data-scale': 'major' }, 'major only'), H('span', { 'data-scale': 'minor' }, 'natural minor only'));
  const keys = H('p', { class: 'book-ivt-legend' }, H('span', { class: 'book-ivt-key' }, H('span', { class: 'book-ivt-harm up' }, icon(ICON.rise, 15), 'n'), ' the root’s harmonic n'),
    H('span', { class: 'book-ivt-key' }, H('span', { class: 'book-ivt-harm down' }, icon(ICON.fall, 15), 'n'), ' the root is its harmonic n'));
  return H('div', { class: 'book-ivt-box' }, H('div', { class: 'book-ivt-scroll' }, table), legend, keys);
}
/** as a figure in a chapter */
export const intervalFigure = (_st: BookState): HTMLElement => intervalTable();
/** as the lookup's block {{intervalTable}} (the knowledge base's widget) */
export const intervalWidget = (el: HTMLElement) => { el.append(intervalTable()); };
