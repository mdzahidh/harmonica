// Figure 2b, the roughness curve: the summed roughness of two string tones as the upper one rises from the unison to
// the octave (Plomp and Levelt's curve in Sethares's fit: tuning.ts, roughness; its constants are marked "verify" in
// docs/BOOK_FIGURES.md). The axis reaches just above the highest point of any curve the figure can draw, so no curve is
// cut flat and two settings can be compared by eye. The simple ratios are marked over the curve, the frets under it. The reader changes the number
// of harmonics and the lower note, and watches the dips deepen, fill in or move. No sound.
import { S } from '../../view/svg';
import { C4, STOPS, ct, roughnessCurve, val } from '../tuning';
import { choice, frame, lanes, readout, svgBox, textW, bar } from './kit';

const W = 640, HT = 250, X0 = 64, X1 = 620, Y0 = 50, Y1 = 196;
export const LOWS: Record<string, [number, string]> = { C4: [C4, 'middle C'], A2: [110, 'the open A'] };
export const COUNTS = [1, 2, 4, 6, 8];
/** the top of the axis: a little above the highest point of every curve the figure can draw (computed once) */
let top = 0;
export const axisTop = () => (top ||= 1.04 * Math.max(...Object.values(LOWS).flatMap(([f]) => COUNTS.map(n => Math.max(...roughnessCurve(f, n))))));
/** the dips of a curve (local minima), in cents */
export const dips = (c: number[]) => c.flatMap((v, i) => (i > 0 && i < c.length - 1 && v < c[i - 1] && v < c[i + 1] ? [i] : []));

export function roughnessFigure(): HTMLElement {
  let n = 6, low: keyof typeof LOWS = 'C4';
  const TOP = axisTop();
  const svg = svgBox(W, HT, 'The roughness of two string tones across the octave: dips at the simple ratios', 'book-roughfig');
  const g = S('g'); svg.append(g);
  const out = readout();
  const X = (c: number) => X0 + (c / 1200) * (X1 - X0), Y = (r: number) => Y1 - (Math.min(r, TOP) / TOP) * (Y1 - Y0);
  function draw() {
    g.replaceChildren();
    const curve = roughnessCurve(LOWS[low][0], n);
    // the frets under the axis, numbered
    g.append(S('line', { x1: X0, y1: Y1, x2: X1, y2: Y1, class: 'book-axis' }), S('line', { x1: X0, y1: Y0 - 6, x2: X0, y2: Y1, class: 'book-axis' }));
    for (let k = 0; k <= 12; k++) g.append(S('line', { x1: X(k * 100), y1: Y1, x2: X(k * 100), y2: Y1 + 5, class: 'book-axis' }),
      S('text', { x: X(k * 100), y: Y1 + 18, 'text-anchor': 'middle', class: 'book-small' }, String(k)));
    g.append(S('text', { x: (X0 + X1) / 2, y: Y1 + 36, 'text-anchor': 'middle', class: 'book-small' }, 'frets above the lower note'),
      S('text', { x: X0 - 8, y: Y0 + 4, 'text-anchor': 'end', class: 'book-small' }, 'rough'), S('text', { x: X0 - 8, y: Y1, 'text-anchor': 'end', class: 'book-small' }, 'smooth'));
    // the simple ratios over the curve: a faint line down to it, the ratio on top, in two rows so none touches
    const marks = STOPS.filter(s => s.id !== 'unison').map(s => ({ s, x: X(ct(val(s.ratio))), w: textW(`${s.ratio[0]}/${s.ratio[1]}`, 12) }));
    const ln = lanes(marks, 2, 3);
    marks.forEach((m, i) => {
      const c = Math.round(ct(val(m.s.ratio))), y = ln[i] === 1 ? Y0 - 22 : Y0 - 8;
      g.append(S('line', { x1: m.x, y1: y + 4, x2: m.x, y2: Y(curve[c]), class: 'book-guide' }));
      if (ln[i] >= 0) g.append(S('text', { x: m.x, y, 'text-anchor': 'middle', class: 'book-small book-ratio', 'data-ratio': m.s.id }, `${m.s.ratio[0]}/${m.s.ratio[1]}`));
    });
    g.append(S('path', { d: curve.map((r, c) => `${c ? 'L' : 'M'}${X(c).toFixed(1)} ${Y(r).toFixed(1)}`).join(''), class: 'book-curve' }));
    const ds = dips(curve);
    for (const d of ds) g.append(S('circle', { cx: X(d), cy: Y(curve[d]), r: 3.5, class: 'book-dip', 'data-c': d }));
    out.textContent = `${n} harmonic${n > 1 ? 's' : ''} each, over ${LOWS[low][1]}: ${ds.length ? `dips at ${ds.map(d => `${d}¢`).join(', ')}` : 'no dips'}.`;
  }
  const hs = choice('Harmonics', COUNTS.map(k => [String(k), String(k)] as [string, string]), '6', v => { n = +v; draw(); }, true);
  const lo = choice('Lower note', [['C4', 'Middle C'], ['A2', 'Open A']], 'C4', v => { low = v; draw(); }, true);
  draw();
  return frame('book-fig-rough', svg, bar(hs.el, lo.el), out);
}
