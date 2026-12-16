// Figure F37, the intervals at a glance: the frets 0 to 12 above a root, one row each, in the order of a player's
// questions: frets, degree, interval, the pure ratio, the tie (2s folded out), how the fret misses the pure note,
// TD₁₂ (the app's own measure), and the scales the note is in. Three frets carry their further pure readings as
// sub-lines. Every cell from the core and the lattice, never retyped: a row's point is the lattice point on its fret
// with the fewest steps of 3 and 5 (the tritone takes (2, 1), 45/32). A click on a row (or Enter, Space) sounds the
// root with the pure note, then with the fretted one, lighting the cell each comes from. The same table is the
// lookup's entry {{intervalTable}}.
import { H } from '../../view/svg';
import { STEPS, fret, pcTD, spell, type Pt } from '../../core/cd';
import { stepInterval, stepRatio } from '../../view/theory';
import { latticeName } from '../../view/notes';
import { C4, ct, gcd, oddPart, type Ratio } from '../tuning';
import { tone } from '../listen';
import { play, type Playing } from '../sound';
import './figures.css';
import { ICON, icon } from './kit';
import type { BookState } from './state';

const DEGREE = ['1', '♭2', '2', '♭3', '3', '4', '♯4 / ♭5', '5', '♭6', '6', '♭7', '7', '8'];
/** the fret against the pure note, in words: d = pure − fret; the pure note below the fret means the fret is sharp
 *  (the map's hover says the same d as "the pure note is … below it": againstFret) */
export const fretWords = (d: number) => (Math.abs(d) < 0.05 ? 'exact' : `${Math.abs(d).toFixed(1)}¢ ${d < 0 ? 'sharp' : 'flat'}`);
/** the tie's mark, from the folded pair a : b (root : note) */
export function mark(a: number, b: number, hidden: string, f: number) {
  if (a === 1 && b === 1) return f === 12 ? 'the root, an octave up' : 'the root';
  if (a === 1) return `the root’s harmonic ${b}`;
  if (b === 1) return `the root is its harmonic ${a}`;
  return `harmonics ${a} and ${b} of a hidden note (${hidden})`;
}
export interface Reading { label?: string; p: Pt | null; ratio: Ratio; cents: number; pair: [number, number]; folded: [number, number]; mark: string; dev: number; fret: string }
export interface IntervalRow extends Reading { f: number; degree: string; name: string; note: string; td: string; scale: '' | 'major' | 'minor' | 'both'; subs: Reading[] }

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
/** one reading of fret f: its ratio (a lattice point's, or given), cents, tie and how the fret misses it */
export function reading(f: number, p: Pt | null, given?: Ratio, label?: string, root = 'C'): Reading {
  const ratio: Ratio = given ?? (f === 12 ? [2, 1] : stepRatio(p!));
  const cents = ct(ratio[0] / ratio[1]), dev = cents - 100 * f;
  const g = gcd(ratio[0], ratio[1]), pair: [number, number] = [ratio[1] / g, ratio[0] / g];
  const folded: [number, number] = [oddPart(pair[0]).odd, oddPart(pair[1]).odd];
  // the hidden note: the root ÷ a, octaves aside: on the lattice, a's 3s and 5s below the root
  let a3 = 0, b5 = 0, m = folded[0]; while (m % 3 === 0) { m /= 3; a3++; } while (m % 5 === 0) { m /= 5; b5++; }
  const hidden = m === 1 ? latticeName(root, -a3, -b5) : ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'][((Math.round(-ct(folded[0]) / 100) % 12) + 12) % 12];
  return { label, p, ratio, cents, pair, folded, mark: mark(folded[0], folded[1], hidden, f), dev, fret: fretWords(dev) };
}
/** the thirteen rows over C, each with its sub-lines */
export function intervalRows(): IntervalRow[] {
  return Array.from({ length: 13 }, (_, f) => {
    const p = nearest(f), r = reading(f, p), k = f % 12;
    const maj = STEPS[''].includes(k), min = STEPS.m.includes(k);
    const iv = f === 0 ? 'perfect unison' : f === 12 ? 'perfect octave' : f === 6 ? 'augmented 4th / diminished 5th (the tritone)' : stepInterval([0, 0], p).name ?? '';
    const subs = f === 2 ? [reading(2, [-2, 1], undefined, 'the 5th harmonic’s route')]
      : f === 6 ? [reading(6, [-2, -1], undefined, 'as ♭5, the row’s inversion'), reading(6, null, [7, 5], 'with harmonic 7; not on the map')]
      : f === 10 ? [reading(10, [2, -1], undefined, 'the 5th above the ♭3'), reading(10, null, [7, 4], 'harmonic 7; not on the map')] : [];
    return { ...r, f, degree: DEGREE[f], name: iv, note: f === 6 ? 'F♯ / G♭' : spell(...p), td: pcTD(k).toFixed(2),
      scale: maj && min ? 'both' : maj ? 'major' : min ? 'minor' : '', subs };
  });
}

/** the table, as a figure or as the lookup's block; play: the root with the pure note, then the fretted one */
export function intervalTable(play: (pure: number, fretted: number) => Playing | null, onDispose?: (f: () => void) => void): HTMLElement {
  const rows = intervalRows();
  const head = ['Frets', 'Degree', 'Interval', 'Pure ratio', 'Tie', 'The fret', 'TD₁₂', 'Scale'];
  const table = H('table', { class: 'book-ivt' });
  table.append(H('thead', {}, H('tr', {}, ...head.map((h, i) => H('th', { scope: 'col', ...(i === 6 ? { title: 'The app’s own measure of how far the note is from the root, on the frets; not a standard unit' } : {}) }, h)))));
  const body = H('tbody');
  let now: { h: Playing | null; tr: HTMLElement; timers: number[] } | null = null;
  const stop = () => { if (!now) return; now.h?.stop(); now.timers.forEach(t => clearTimeout(t)); now.tr.removeAttribute('data-now'); now.tr.querySelectorAll('[data-lit]').forEach(e => e.removeAttribute('data-lit')); now = null; };
  onDispose?.(stop);
  const cells = (r: Reading, row?: IntervalRow) => [
    H('td', { class: 'num' }, H('span', { class: 'book-ivt-r' }, `${r.ratio[0]}/${r.ratio[1]}`), ' ', H('span', { class: 'book-ivt-c' }, `${r.cents.toFixed(1)}¢`)),
    H('td', {}, H('span', { class: 'book-ivt-pair' }, `${r.folded[0]} : ${r.folded[1]}`), ' ', H('span', { class: 'book-ivt-mark' }, r.mark)),
    H('td', { class: 'num' }, r.fret),
    ...(row ? [H('td', { class: 'num', ...(row.subs.length ? { rowspan: String(1 + row.subs.length) } : {}) }, row.td), H('td', { ...(row.subs.length ? { rowspan: String(1 + row.subs.length) } : {}) }, row.scale)] : []),
  ];
  const wire = (tr: HTMLElement, f: number, r: Reading, label: string) => {
    tr.tabIndex = 0; tr.setAttribute('role', 'button'); tr.setAttribute('aria-label', label);
    const go = () => {
      const was = now?.tr === tr; stop(); if (was) return;
      const pure = C4 * r.ratio[0] / r.ratio[1], fretted = C4 * 2 ** (f / 12);
      const h = play(pure, fretted), lit = (k: 'pure' | 'fret') => { tr.querySelectorAll('[data-lit]').forEach(e => e.removeAttribute('data-lit')); tr.setAttribute('data-now', k); (k === 'pure' ? tr.children[tr.classList.contains('book-ivt-row') ? 3 : 2] : tr.children[0])?.setAttribute('data-lit', ''); };
      now = { h, tr, timers: [] }; lit('pure');
      now.timers.push(window.setTimeout(() => lit('fret'), 1600), window.setTimeout(stop, 3100));
    };
    tr.addEventListener('click', go);
    tr.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  };
  for (const r of rows) {
    const tr = H('tr', { class: 'book-ivt-row', 'data-f': r.f, ...(r.scale ? { 'data-scale': r.scale } : {}) },
      H('th', { scope: 'row', class: 'num' }, H('span', { class: 'book-ivt-play' }, icon(ICON.play, 14)), String(r.f)),
      H('td', { class: 'deg' }, r.degree), H('td', {}, `${r.name}`, H('span', { class: 'book-ivt-note' }, ` · ${r.note}`)), ...cells(r, r));
    wire(tr, r.f, r, `Fret ${r.f}, ${r.degree}: play it pure, then on the fret`);
    body.append(tr);
    for (const s of r.subs) {
      const sr = H('tr', { class: 'book-ivt-sub', 'data-f': r.f, ...(r.scale ? { 'data-scale': r.scale } : {}) }, H('th', { scope: 'row' }), H('td', { colspan: '2', class: 'book-ivt-label' }, s.label ?? ''), ...cells(s));
      wire(sr, r.f, s, `Fret ${r.f}, ${s.label}: play it pure, then on the fret`);
      body.append(sr);
    }
  }
  table.append(body);
  const legend = H('p', { class: 'book-ivt-legend' }, H('span', { 'data-scale': 'both' }, 'both scales'), H('span', { 'data-scale': 'major' }, 'major only'), H('span', { 'data-scale': 'minor' }, 'natural minor only'));
  return H('div', { class: 'book-ivt-box' }, H('div', { class: 'book-ivt-scroll' }, table), legend);
}

/** what a row plays: the root with the pure note for 1.4 s, a short gap, then the root with the fretted note */
export const rowSteps = (pure: number, fretted: number) => [{ amps: [], dur: 1.4, voices: [tone(C4), tone(pure)] }, { amps: [], dur: 0.2, voices: [] }, { amps: [], dur: 1.4, voices: [tone(C4), tone(fretted)] }];
/** as a figure in a chapter: it plays through the page's state */
export function intervalFigure(st: BookState): HTMLElement {
  return intervalTable((pure, fretted) => st.voice(rowSteps(pure, fretted)), f => st.onDispose(f));
}
/** as the lookup's block {{intervalTable}} (the knowledge base's widget): the same table, playing on its own */
export const intervalWidget = (el: HTMLElement) => { el.append(intervalTable((pure, fretted) => play(rowSteps(pure, fretted)))); };
