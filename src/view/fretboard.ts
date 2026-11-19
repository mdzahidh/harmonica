// A 12-fret neck in standard tuning (high e on top, as in tab). Each marked pitch class shows at
// every place it can be played: ○ the chord you are on, ● the chord you go to, ◉ a held note.
import { NAMES } from '../core/cd';
import { S } from './svg';

export type Role = 'from' | 'to' | 'held';
export interface Mark { pc: number; role: Role; label?: string }
// open-string dots sit left of the nut; string names further left

const TUNING = [4, 11, 7, 2, 9, 4];          // e B G D A E (top to bottom), pitch classes
const FRETS = 12, W = 100, X0 = 9, ROW = 5.4, TOP = 3.2;
const fx = (f: number) => X0 + (W - X0 - 2) * (1 - 2 ** (-f / 12)) * 2;   // real fret spacing, 12th fret at the end

export function fretboard(marks: Mark[], fill: string, ink = '#1a202c'): SVGSVGElement {
  const H = TOP * 2 + ROW * 5 + 3.4;
  const svg = S('svg', { viewBox: `0 0 ${W} ${H}`, class: 'fretboard', role: 'img',
    'aria-label': 'Guitar neck: ' + marks.map(m => `${NAMES[m.pc]} ${m.role}`).join(', ') });
  const y = (s: number) => TOP + s * ROW;
  for (const f of [3, 5, 7, 9]) svg.append(S('circle', { cx: (fx(f - 1) + fx(f)) / 2, cy: y(2.5), r: 1.1, fill: '#e2e8f0' }));
  for (const d of [1.5, 3.5]) svg.append(S('circle', { cx: (fx(11) + fx(12)) / 2, cy: y(d), r: 1.1, fill: '#e2e8f0' }));
  for (let f = 0; f <= FRETS; f++) svg.append(S('line', { x1: fx(f), y1: y(0), x2: fx(f), y2: y(5), stroke: f ? '#cbd5e0' : '#4a5568', 'stroke-width': f ? 0.35 : 1.1 }));
  TUNING.forEach((open, s) => {
    svg.append(S('line', { x1: fx(0), y1: y(s), x2: fx(FRETS), y2: y(s), stroke: '#a0aec0', 'stroke-width': 0.25 + s * 0.08 }));
    svg.append(S('text', { x: 1.8, y: y(s) + 1, 'font-size': 2.8, fill: '#718096', 'text-anchor': 'middle' }, s === 0 ? 'e' : NAMES[open]));
  });
  for (let f = 1; f <= FRETS; f++) if ([3, 5, 7, 9, 12].includes(f))
    svg.append(S('text', { x: (fx(f - 1) + fx(f)) / 2, y: H - 0.3, 'font-size': 2.6, fill: '#a0aec0', 'text-anchor': 'middle' }, String(f)));
  const byPc = new Map(marks.map(m => [m.pc, m]));
  TUNING.forEach((open, s) => {
    for (let f = 0; f <= FRETS; f++) {
      const m = byPc.get((open + f) % 12);
      if (!m) continue;
      const cx = f === 0 ? X0 - 3.2 : (fx(f - 1) + fx(f)) / 2, cy = y(s), r = 2.45;
      const filled = m.role !== 'from';
      svg.append(S('circle', { cx, cy, r, fill: filled ? fill : '#fff', stroke: m.role === 'to' ? 'none' : '#1a202c', 'stroke-width': m.role === 'held' ? 0.55 : 0.4 }));
      svg.append(S('text', { x: cx, y: cy + 0.95, 'font-size': ([...(m.label ?? NAMES[m.pc])].length > 1 ? 2.3 : 2.8), 'font-weight': 700, 'text-anchor': 'middle', fill: filled ? ink : '#1a202c' }, m.label ?? NAMES[m.pc]));
    }
  });
  return svg;
}
