// Figure F37, the intervals at a glance: the frets 0 to 12 above a root, one row each: the fret, the interval's name,
// its degree, the pure 5-limit ratio the fret stands for, that ratio's odd limit, and how the fret misses it. The row's
// shade says which scales the note is in. A row's ratio is the lattice point on its fret with the fewest steps of 3
// and 5, which is also the ratio that carries the most weight in the fret's TD₁₂ price (tests/bookFigures.test.ts);
// the tritone has two that share its price equally, 45/32 and 64/45, and shows both. Every cell from the core and
// the lattice, never retyped. A click on a row (or Enter, Space) sounds the root with the pure note, then with the
// fretted one, lighting the cell each comes from. The same table is the lookup's entry {{intervalTable}}.
import { H } from '../../view/svg';
import { STEPS, fret, type Pt } from '../../core/cd';
import { stepInterval, stepRatio } from '../../view/theory';
import { C4, ct, oddPart, type Ratio } from '../tuning';
import { tone } from '../listen';
import { play, type Playing } from '../sound';
import './figures.css';
import { ICON, icon } from './kit';
import type { BookState } from './state';

const DEGREE = ['1', '♭2', '2', '♭3', '3', '4', '♭5', '5', '♭6', '6', '♭7', '7', '8'];
/** the fret against the pure note, in words: d = pure − fret; the pure note below the fret means the fret is sharp
 *  (the map's hover says the same d as "the pure note is … below it": againstFret) */
export const fretWords = (d: number) => (Math.abs(d) < 0.05 ? 'exact' : `${Math.abs(d).toFixed(1)}¢ ${d < 0 ? 'sharp' : 'flat'}`);
/** a ratio's odd limit: the larger of its two odd parts, once the 2s are struck out */
export const oddLimit = ([n, d]: Ratio) => Math.max(oddPart(n).odd, oddPart(d).odd);
export interface Reading { ratio: Ratio; cents: number; odd: number; dev: number; fret: string }
export interface IntervalRow { f: number; degree: string; name: string; readings: Reading[]; scale: '' | 'major' | 'minor' | 'both'; h7?: Reading }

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
/** the thirteen rows over C */
export function intervalRows(): IntervalRow[] {
  return Array.from({ length: 13 }, (_, f) => {
    const p = nearest(f), k = f % 12;
    const ratios: Ratio[] = f === 12 ? [[2, 1]] : f === 6 ? [stepRatio([2, 1]), stepRatio([-2, -1])] : [stepRatio(p)];
    const maj = STEPS[''].includes(k), min = STEPS.m.includes(k);
    const name = f === 0 ? 'perfect unison' : f === 12 ? 'perfect octave' : f === 6 ? 'tritone' : stepInterval([0, 0], p).name ?? '';
    // the ♭7 is the fret nearest harmonic 7 (7/4), which the book plays elsewhere: its miss of that, in brackets
    return { f, degree: DEGREE[f], name, readings: ratios.map(r => reading(f, r)), scale: maj && min ? 'both' : maj ? 'major' : min ? 'minor' : '', ...(f === 10 ? { h7: reading(10, [7, 4]) } : {}) };
  });
}
const SCALE_WORDS = { both: 'in the major and the natural minor scale', major: 'in the major scale only', minor: 'in the natural minor scale only', '': 'in neither scale' } as const;

/** the table, as a figure or as the lookup's block; play: the root with the pure note, then the fretted one */
export function intervalTable(play: (pure: number, fretted: number) => Playing | null, onDispose?: (f: () => void) => void): HTMLElement {
  const rows = intervalRows();
  const head: [string, string?][] = [['Fret'], ['Interval'], ['Degree'], ['Pure ratio', 'The 5-limit ratio the fret stands for: the simplest on the map near the fret, and the one its TD₁₂ price leans on most'],
    ['Odd limit', 'The larger odd number left in the ratio once every 2 is struck out (octaves are free)'], ['The fret is', 'How far the fret lies from the pure ratio, in cents: sharp is higher, flat is lower']];
  const table = H('table', { class: 'book-ivt' });
  table.append(H('thead', {}, H('tr', {}, ...head.map(([h, t], i) => H('th', { scope: 'col', ...([0, 5].includes(i) ? { class: 'num' } : [3, 4].includes(i) ? { class: 'num mid' } : {}), ...(t ? { title: t } : {}) }, h)))));
  const body = H('tbody');
  let now: { h: Playing | null; tr: HTMLElement; timers: number[] } | null = null;
  const stop = () => { if (!now) return; now.h?.stop(); now.timers.forEach(t => clearTimeout(t)); now.tr.removeAttribute('data-now'); now.tr.querySelectorAll('[data-lit]').forEach(e => e.removeAttribute('data-lit')); now = null; };
  onDispose?.(stop);
  const join = (r: IntervalRow, f: (x: Reading) => string) => [...new Set(r.readings.map(f))].join(' · ');
  for (const r of rows) {
    const tr = H('tr', { class: 'book-ivt-row', 'data-f': r.f, ...(r.scale ? { 'data-scale': r.scale } : {}) },
      H('th', { scope: 'row', class: 'num' }, H('span', { class: 'book-ivt-play' }, icon(ICON.play, 16)), String(r.f)),
      H('td', { class: 'name' }, r.name, H('span', { class: 'sr-only' }, `, ${SCALE_WORDS[r.scale]}`)),
      H('td', { class: 'deg' }, r.degree),
      H('td', { class: 'num mid ratio' }, join(r, x => `${x.ratio[0]}/${x.ratio[1]}`)),
      H('td', { class: 'num mid' }, join(r, x => String(x.odd))),
      H('td', { class: 'num' }, r.readings.map(x => x.fret).join(' · '), ...(r.h7 ? [H('span', { class: 'book-ivt-h7' }, `(7/4: ${r.h7.fret})`)] : [])));
    const go = () => {
      const was = now?.tr === tr; stop(); if (was) return;
      const x = r.readings[0], pure = C4 * x.ratio[0] / x.ratio[1], fretted = C4 * 2 ** (r.f / 12);
      const h = play(pure, fretted), lit = (k: 'pure' | 'fret') => { tr.querySelectorAll('[data-lit]').forEach(e => e.removeAttribute('data-lit')); tr.setAttribute('data-now', k); tr.children[k === 'pure' ? 3 : 0]?.setAttribute('data-lit', ''); };
      now = { h, tr, timers: [] }; lit('pure');
      now.timers.push(window.setTimeout(() => lit('fret'), 1600), window.setTimeout(stop, 3100));
    };
    tr.tabIndex = 0; tr.setAttribute('role', 'button'); tr.setAttribute('aria-label', `Fret ${r.f}, ${r.degree}: play it pure, then on the fret`);
    tr.addEventListener('click', go);
    tr.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    body.append(tr);
  }
  table.append(body);
  const legend = H('p', { class: 'book-ivt-legend' }, H('span', { 'data-scale': 'both' }, 'major and minor'), H('span', { 'data-scale': 'major' }, 'major only'), H('span', { 'data-scale': 'minor' }, 'natural minor only'));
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
