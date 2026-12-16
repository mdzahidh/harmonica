// A chord grid, small, for the figures of Part IV (box-grips, upper-triads): six strings upright, low E on the left, as
// chord charts draw them; the first fret's number beside the grid when it is not the nut; ✕ over a string not played,
// ○ over an open one; under each string a mark of the figure's choosing (a degree). Its own drawing: Part II's
// chord-grids figure is built apart.
import { S } from '../../view/svg';

export interface GridOpts { title?: string; sub?: string; under?: (string | null)[]; cls?: string }
/** a grid for frets (low E first; null: not played) */
export function gripGrid(frets: (number | null)[], o: GridOpts = {}): SVGSVGElement {
  const played = frets.filter((f): f is number => f !== null && f > 0), lo = played.length ? Math.min(...played) : 1, hi = played.length ? Math.max(...played) : 1;
  const first = hi <= 4 ? 1 : lo, rows = Math.max(4, hi - first + 1);
  const X0 = 34, DX = 22, Y0 = 52, DY = 24, W = X0 + 5 * DX + 30, H = Y0 + rows * DY + (o.under ? 30 : 10);
  const svg = S('svg', { viewBox: `0 0 ${W} ${H}`, class: `book-grid ${o.cls ?? ''}`.trim(), role: 'img', 'aria-label': `${o.title ?? 'A grip'}: ${frets.map(f => (f === null ? 'x' : f)).join(' ')}` }) as SVGSVGElement;
  if (o.title) svg.append(S('text', { x: X0 + 2.5 * DX, y: 14, 'text-anchor': 'middle', class: 'book-grid-title' }, o.title));
  if (o.sub) svg.append(S('text', { x: X0 + 2.5 * DX, y: 30, 'text-anchor': 'middle', class: 'book-grid-sub' }, o.sub));
  for (let s = 0; s < 6; s++) svg.append(S('line', { x1: X0 + s * DX, y1: Y0, x2: X0 + s * DX, y2: Y0 + rows * DY, class: 'book-grid-str' }));
  for (let r = 0; r <= rows; r++) svg.append(S('line', { x1: X0, y1: Y0 + r * DY, x2: X0 + 5 * DX, y2: Y0 + r * DY, class: r === 0 && first === 1 ? 'book-grid-nut' : 'book-grid-fret' }));
  if (first > 1) svg.append(S('text', { x: X0 - 10, y: Y0 + DY / 2 + 5, 'text-anchor': 'end', class: 'book-grid-pos' }, `${first}`));
  frets.forEach((f, s) => {
    const x = X0 + s * DX;
    if (f === null) svg.append(S('path', { d: `M${x - 4.5} ${Y0 - 15.5}l9 9M${x + 4.5} ${Y0 - 15.5}l-9 9`, class: 'book-grid-x' }));
    else if (f === 0) svg.append(S('circle', { cx: x, cy: Y0 - 11, r: 4.8, class: 'book-grid-open' }));
    else svg.append(S('circle', { cx: x, cy: Y0 + (f - first + 0.5) * DY, r: 8, class: 'book-grid-dot' }));
    const u = o.under?.[s];
    if (u) svg.append(S('text', { x, y: Y0 + rows * DY + 20, 'text-anchor': 'middle', class: 'book-grid-deg' }, u));
  });
  return svg;
}
