// Figure 6b, the price list: each interval as two marks on one scale of cents, the pure interval and its fret, the gap
// between them drawn to scale and labeled. A click on a row sounds the interval pure, then on the frets.
import { S } from '../../view/svg';
import { C4, PRICES, PYTH, SYNT, ct, pureMinusFret, signed, val } from '../tuning';
import { tone } from '../listen';
import { frame, pressable, readout, svgBox } from './kit';
import type { BookState } from './state';

const W = 640, ROW = 30, TOP = 40, CX = 470, PX = 3.6, SPAN = 40;

export function priceList(st: BookState): HTMLElement {
  const HT = TOP + PRICES.length * ROW + 10;
  const svg = svgBox(W, HT, 'Each interval pure and on its fret, the gap between them to scale', 'book-prices');
  const X = (c: number) => CX + c * PX;
  svg.append(S('text', { x: 10, y: 20, class: 'book-small' }, 'interval'), S('circle', { cx: 112, cy: 16, r: 4, class: 'book-pure' }), S('text', { x: 150, y: 20, 'text-anchor': 'end', class: 'book-small' }, 'pure'),
    S('text', { x: 210, y: 20, 'text-anchor': 'end', class: 'book-small' }, 'fret'), S('text', { x: 286, y: 20, 'text-anchor': 'end', class: 'book-small' }, 'pure − fret'));
  for (const c of [-40, -20, 0, 20, 40]) svg.append(S('line', { x1: X(c), y1: TOP - 8, x2: X(c), y2: HT - 6, class: 'book-guide' }),
    S('text', { x: X(c), y: 20, 'text-anchor': 'middle', class: 'book-small' }, c ? `${signed(c, 0)}¢` : 'the fret'));
  const out = readout();
  PRICES.forEach((p, i) => {
    const y = TOP + i * ROW + ROW / 2, pure = ct(val(p.ratio)), gap = pureMinusFret(p.ratio, p.frets);
    const g = S('g', { class: 'book-price', 'data-row': p.name });
    g.append(S('rect', { x: 0, y: y - ROW / 2, width: W, height: ROW, rx: 6, class: 'book-pricebg' }),
      S('text', { x: 10, y: y + 5, class: 'book-note' }, p.name),
      S('text', { x: 150, y: y + 5, 'text-anchor': 'end', class: 'book-small' }, pure.toFixed(1)),
      S('text', { x: 210, y: y + 5, 'text-anchor': 'end', class: 'book-small' }, String(p.frets * 100)),
      S('text', { x: 286, y: y + 5, 'text-anchor': 'end', class: 'book-small book-ratio' }, Math.abs(gap) < 0.05 ? '0' : signed(gap)));
    // the gap, to scale, between the fret's mark and the pure one
    const a = X(Math.min(0, gap)), b = X(Math.max(0, gap));
    g.append(S('rect', { x: a, y: y - 5, width: Math.max(0.5, b - a), height: 10, class: 'book-gapbar' }),
      S('rect', { x: X(0) - 1.5, y: y - 10, width: 3, height: 20, class: 'book-fretmark' }),
      S('circle', { cx: X(Math.max(-SPAN, Math.min(SPAN, gap))), cy: y, r: 5, class: 'book-pure' }));
    pressable(g, `${p.name}: pure ${pure.toFixed(1)}¢, fret ${p.frets * 100}¢. Play it pure, then on the frets`, () => {
      const f = C4 * val(p.ratio), e = C4 * 2 ** (p.frets / 12);
      st.voice([{ amps: [], dur: 2.2, voices: [tone(C4), tone(f)] }, { amps: [], dur: 2.2, voices: [tone(C4), tone(e)] }]);
      out.textContent = `The ${p.name} over C: pure ${f.toFixed(2)} Hz, then on the frets ${e.toFixed(2)} Hz.`;
    });
    svg.append(g);
  });
  out.textContent = `A fretted 5th is ${(PYTH / 12).toFixed(3)}¢ narrow, a twelfth of the Pythagorean comma (${PYTH.toFixed(3)}¢); a fretted major 3rd is ${(SYNT - 4 * PYTH / 12).toFixed(3)}¢ wide (${SYNT.toFixed(3)} − 4 × ${(PYTH / 12).toFixed(3)}).`;
  return frame('book-fig-prices', svg, out);
}
