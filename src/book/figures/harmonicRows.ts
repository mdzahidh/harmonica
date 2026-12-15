// Figure 1b, the note's fingerprint: the string's eight strengths as bars on a line of pitch, each named by its note,
// live from the string figure (and from a play button while it sounds). The pitch line is marked fret by fret, so
// harmonic 7 is seen to fall between two frets.
import { S } from '../../view/svg';
import { N, NOTE, cents } from '../modes';
import type { BookState } from './state';

const W = 640, HT = 168, X0 = 36, X1 = W - 36, BASE = 118, TALL = 96;
const xOf = (c: number) => X0 + (c / 3600) * (X1 - X0);

export function harmonicRows(st: BookState): SVGSVGElement {
  const svg = S('svg', { viewBox: `0 0 ${W} ${HT}`, class: 'book-rowsfig', role: 'img', 'aria-label': 'The open A string’s harmonics as bars on a line of pitch' });
  // the pitch line, a tick at each fret and a taller one at each octave of the open string
  svg.append(S('line', { x1: X0 - 10, y1: BASE, x2: X1 + 10, y2: BASE, stroke: 'var(--ink)', 'stroke-width': 1.4 }));
  for (let f = 0; f <= 36; f++) {
    const oct = f % 12 === 0;
    svg.append(S('line', { x1: xOf(f * 100), y1: BASE, x2: xOf(f * 100), y2: BASE + (oct ? 9 : 5), stroke: oct ? 'var(--ink)' : 'var(--faint)', 'stroke-width': oct ? 1.4 : 1 }));
  }
  const bars = Array.from({ length: N }, (_, i) => {
    const n = i + 1, x = xOf(cents(n));
    const bar = S('rect', { x: x - 6, y: BASE, width: 12, height: 0, rx: 2, fill: 'var(--accent)', class: 'book-hbar', 'data-n': n });
    const num = S('text', { x, y: BASE - 4, 'text-anchor': 'middle', class: 'book-small book-hnum' }, String(n));
    // harmonic 7: "a low G", under its fret
    const name = S('text', { x, y: BASE + 26, 'text-anchor': 'middle', class: 'book-note' }, NOTE[i]);
    svg.append(bar, num, name);
    if (n === 7) svg.append(S('text', { x, y: BASE + 42, 'text-anchor': 'middle', class: 'book-small' }, 'low'));
    return { bar, num, name };
  });
  const draw = (now: number) => {
    const s = st.now(now), listen = s?.e.listen ? s : null;
    const amps = listen ? listen.amps : st.amps(), scale = listen ? st.eventScale(listen.e) : st.scale();
    bars.forEach((b, i) => {
      const v = Math.abs(amps[i]) / scale, h = v > 0 ? Math.max(1.5, v * TALL) : 0;
      b.bar.setAttribute('y', (BASE - h).toFixed(1)); b.bar.setAttribute('height', h.toFixed(1)); b.bar.dataset.v = v.toFixed(3);
      b.num.setAttribute('y', (BASE - h - 5).toFixed(1));
      const dim = !!listen && !amps[i];
      b.bar.classList.toggle('dim', dim); b.name.classList.toggle('dim', dim); b.num.classList.toggle('dim', dim);
    });
  };
  st.add({ el: svg, draw });
  return svg;
}
