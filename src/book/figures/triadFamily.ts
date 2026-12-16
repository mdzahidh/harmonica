// Figure 3b, the triad's family: a major chord as three rows of harmonics and, over them, the one low series they all
// fit, planks 4, 5 and 6 marked. Pure, the rows meet; on the frets the 3rd's row slides up and its meeting places open
// into beats, drawn at their true rate. The reader flips pure / on the frets and plays the chord.
import { S } from '../../view/svg';
import { fretHz } from '../tuning';
import { tone } from '../listen';
import { choice, frame, logX, playButton, readout, svgBox, bar } from './kit';
import { drawRows, type DrawnPair, type Row } from './pitchRows';
import type { BookState } from './state';

const W = 640, HT = 262, X0 = 60, X1 = 620, F0 = 50, F1 = 2100, N = 6;
/** A major on A3: pure (4 : 5 : 6 of 55 Hz) or on the frets */
export const triad = (pure: boolean) => (pure ? [220, 275, 330] : [fretHz(-12), fretHz(-8), fretHz(-5)]);

export function triadFamily(st: BookState): HTMLElement {
  let pure = true, on = false;
  const svg = svgBox(W, HT, 'A major chord as three rows of harmonics under the one low series they fit', 'book-triad');
  const series = S('g'), g = S('g'); svg.append(series, g);
  const X = logX(F0, F1, X0, X1);
  // the series of 55 Hz: its planks over the rows, 4, 5 and 6 marked
  series.append(S('text', { x: X0 - 12, y: 34, 'text-anchor': 'end', class: 'book-note' }, '55 Hz'), S('line', { x1: X(55) - 2, y1: 30, x2: X1, y2: 30, class: 'book-rowline' }));
  for (let n = 1; n * 55 <= F1; n++) {
    const x = X(n * 55), mark = n >= 4 && n <= 6;
    series.append(S('rect', { x: x - 3, y: 26, width: 6, height: 8, rx: 1.5, class: 'book-plank' + (mark ? ' lit' : '') }));
    if (n <= 8 || n % 4 === 0) series.append(S('text', { x, y: 18, 'text-anchor': 'middle', class: 'book-small' + (mark ? ' book-lit' : '') }, String(n)));
  }
  const out = readout();
  const pb = playButton('Play the chord', () => {
    if (on) { st.quiet(); on = false; pb.sync(); return; }
    st.voice([{ amps: [], dur: 3.5, voices: triad(pure).map(f => tone(f, N)) }]);
    on = true; pb.sync(); const t = window.setTimeout(() => { on = false; pb.sync(); }, 3500); st.onDispose(() => clearTimeout(t));
  }, () => on);
  const mode = choice('Tuning', [['pure', 'Pure'], ['frets', 'On the frets']], 'pure', v => { pure = v === 'pure'; draw(); });
  let drawn: DrawnPair[] = [];
  function draw() {
    const [r, t, f] = triad(pure);
    const rows: Row[] = [{ f, n: N, name: 'E', y: 86 }, { f: t, n: N, name: 'C♯', y: 150 }, { f: r, n: N, name: 'A', y: 214 }];
    drawn = drawRows(g, rows, [{ a: 2, b: 1 }, { a: 2, b: 0 }, { a: 1, b: 0 }], { x0: X0, x1: X1, f0: F0, f1: F1, numbers: 'paired', axisY: 244, axisHz: [55, 110, 220, 440, 880, 1760],
      onPair: p => st.voice([{ amps: [], dur: 3, voices: [{ f: p.f1, amps: [1] }, { f: p.f2, amps: [1] }] }]) });
    const beats = drawn.filter(p => !p.lit).map(p => `${p.beat.toFixed(1)}`);
    out.textContent = pure ? `Pure: ${r}, ${t}, ${f} Hz, planks 4, 5 and 6 of 55 Hz; every meeting place is exact.`
      : `On the frets: ${r.toFixed(2)}, ${t.toFixed(2)}, ${f.toFixed(2)} Hz; the meeting places beat ${beats.join(', ')} times a second.`;
    svg.dataset.pairs = String(drawn.length);
  }
  draw();
  return frame('book-fig-triad', svg, bar(pb.el, mode.el), out);
}
