// added-note (19b; docs/BOOK_FIGURES-III-V.md): a chord tone and an added note a 9th above it, as two rows of harmonics
// on one line of pitch. The pairs closer than a minor 3rd are joined and labeled with their gap ("a half step", "a
// whole step") and, on the frets, their difference in hertz; pure, a pair that coincides is lit. The two notes'
// roughness, by Chapter 2's model (tuning.ts roughness, six harmonics at strengths 1/k), is shown as two bars, one for
// each added note. As gripped, on the top four strings: E4 against F5 (10 9 12 13), C4 against D5 (10 9 12 10): high
// enough that the model tells the half step from the whole step (an octave lower it scores the two nearly alike).
import { H, S } from '../../view/svg';
import { ct, fretHz, roughness } from '../tuning';
import type { Level } from '../book';
import { tone } from '../listen';
import { gripHz } from '../listen35';
import { choice, frame, lanes, logX, playButton, readout, svgBox, textW, bar } from './kit';
import type { BookState } from './state';

export interface Added { id: string; low: string; high: string; lowHz: number; highFret: number; pure: number; grip: string; ratio: string }
/** the two added notes over Cmaj7: F a minor 9th over the chord's E (32/15 pure), D a 9th over its C (9/4 pure) */
export const ADDED: Record<string, Added> = {
  F: { id: 'F', low: 'E4', high: 'F5', lowHz: fretHz(-5), highFret: 8, pure: 32 / 15, grip: 'x-x-10-9-12-13', ratio: '32/15' },
  D: { id: 'D', low: 'C4', high: 'D5', lowHz: fretHz(-9), highFret: 5, pure: 9 / 4, grip: 'x-x-10-9-12-10', ratio: '9/4' },
};
/** the line of pitch drawn, and the highest harmonic compared (Hz) */
const F0 = 240, F1 = 2900, TOP = 2800;
const GAP = (c: number) => (Math.abs(c) < 0.5 ? 'the same' : Math.abs(c) < 150 ? 'a half step' : 'a whole step');
/** the pairs of harmonics, the lower note's i and the upper's j, that meet or lie a half step or a whole step apart (within the drawn range) */
export function addedPairs(a: Added, pure: boolean, top = TOP) {
  const lo = a.lowHz, hi = pure ? lo * a.pure : fretHz(a.highFret), out: { i: number; j: number; f1: number; f2: number; cents: number; hz: number }[] = [];
  for (let i = 1; i * lo <= top; i++) for (let j = 1; j * hi <= top; j++) {
    const c = ct((j * hi) / (i * lo));
    // (a pair that meets, or one a half step or a whole step apart, give or take a quarter of a fret; harmonic 7's
    // odd distances are not named)
    const a = Math.abs(c);
    if (a < 0.5 || (a > 75 && a < 135) || (a > 175 && a < 235)) out.push({ i, j, f1: i * lo, f2: j * hi, cents: c, hz: j * hi - i * lo });
  }
  return { lo, hi, pairs: out };
}
/** the two notes' roughness (Chapter 2's model) */
export const addedRoughness = (a: Added, pure: boolean) => { const { lo, hi } = addedPairs(a, pure); return roughness(lo, hi / lo, 6); };

export function addedNote(st: BookState, p: Record<string, string>, level: Level): HTMLElement {
  void level;
  const ids = (p.notes ?? 'D,F').split(',').filter(x => ADDED[x]);
  let which = ids.includes('F') ? 'F' : ids[0], pure = false, on = false, t = 0;
  const W = 640, X0 = 64, X1 = 620, svg = svgBox(W, 230, 'Two rows of harmonics: a chord tone and an added note a 9th above it'), out = readout();
  const X = logX(F0, F1, X0, X1), YL = 150, YU = 70;
  const draw = () => {
    const a = ADDED[which], { lo, hi, pairs } = addedPairs(a, pure);
    svg.replaceChildren();
    svg.append(S('line', { x1: X0 - 6, y1: 200, x2: X1 + 6, y2: 200, class: 'book-axis' }));
    for (const f of [400, 800, 1600]) svg.append(S('line', { x1: X(f), y1: 200, x2: X(f), y2: 205, class: 'book-axis' }), S('text', { x: X(f), y: 220, 'text-anchor': 'middle', class: 'book-small' }, f === 1600 ? '1600 Hz' : String(f)));
    const row = (f: number, y: number, name: string, nums: Set<number>) => {
      svg.append(S('text', { x: X0 - 12, y: y + 4, 'text-anchor': 'end', class: 'book-note' }, name), S('line', { x1: X(f) - 2, y1: y, x2: X1, y2: y, class: 'book-rowline' }));
      for (let n = 1; n * f <= F1; n++) {
        svg.append(S('line', { x1: X(n * f), y1: y - 9, x2: X(n * f), y2: y + 9, class: 'book-htick' + (nums.has(n) ? ' on' : '') }));
        if (nums.has(n)) svg.append(S('text', { x: X(n * f), y: y < YL ? y - 14 : y + 24, 'text-anchor': 'middle', class: 'book-small book-hnum' }, String(n)));
      }
    };
    // the pairs, joined; their labels in lanes between the rows
    const labs = pairs.map(q => { const tx = Math.abs(q.cents) < 0.5 ? 'they meet' : pure ? `${GAP(q.cents)}, ${Math.abs(q.cents).toFixed(1)}¢` : `${GAP(q.cents)}, ${Math.abs(q.hz).toFixed(1)} Hz`; return { x: (X(q.f1) + X(q.f2)) / 2, w: textW(tx, 12) + 8, tx, q }; });
    const ln = lanes(labs, 2, 4);
    labs.forEach((l, k) => {
      const meet = Math.abs(l.q.cents) < 0.5;
      svg.append(S('line', { x1: X(l.q.f1), y1: YL - 9, x2: X(l.q.f2), y2: YU + 9, class: meet ? 'book-meet' : 'book-miss' }));
      if (ln[k] >= 0) svg.append(S('text', { x: l.x, y: (YL + YU) / 2 - 4 + ln[k] * 18, 'text-anchor': 'middle', class: 'book-small book-beatnum' }, l.tx));
    });
    row(lo, YL, `${a.low.replace(/\d/, '')}`, new Set(pairs.map(q => q.i)));
    row(hi, YU, `${a.high.replace(/\d/, '')}`, new Set(pairs.map(q => q.j)));
    // the roughness of each added note, by Chapter 2's model: two bars
    const r = Object.values(ADDED).map(x => ({ x, v: addedRoughness(x, pure) })), max = Math.max(...r.map(z => z.v));
    rough.replaceChildren(...r.map(z => H('div', { class: 'book-rbar' + (z.x.id === which ? ' now' : '') },
      H('span', {}, `${z.x.high.replace(/\d/, '')} over ${z.x.low.replace(/\d/, '')}`), H('i', { style: `width:${(z.v / max) * 100}%` }), H('b', {}, z.v.toFixed(3)))));
    out.textContent = `${a.low} ${lo.toFixed(2)} Hz and ${a.high} ${hi.toFixed(2)} Hz${pure ? ` (${a.ratio})` : ''}: ` + pairs.filter(q => Math.abs(q.cents) >= 0.5).slice(0, 3).map(q => `harmonic ${q.i} and ${q.j}, ${GAP(q.cents)}`).join('; ') + '.';
  };
  const rough = H('div', { class: 'book-rbars', 'aria-label': 'The two notes’ roughness, by the model of Chapter 2' });
  const play = (chord: boolean) => {
    if (on) { st.quiet(); on = false; p2.sync(); p1.sync(); return; }
    const a = ADDED[which], fs = chord ? gripHz(a.grip) : [a.lowHz, pure ? a.lowHz * a.pure : fretHz(a.highFret)];
    st.voice([{ amps: [], dur: 3, voices: fs.map(f => tone(f)) }]); on = true; p1.sync(); p2.sync();
    clearTimeout(t); t = window.setTimeout(() => { on = false; p1.sync(); p2.sync(); }, 3000);
  };
  st.onDispose(() => clearTimeout(t));
  const p1 = playButton('The two notes', () => play(false), () => on), p2 = playButton('The chord with it', () => play(true), () => on);
  const seg = choice('Added note', ids.map(x => [x, `${x} over ${ADDED[x].low.replace(/\d/, '')}`] as [string, string]), which, v => { which = v; draw(); });
  const mode = choice('Tuning', [['frets', 'On the frets'], ['pure', 'Pure']], 'frets', v => { pure = v === 'pure'; draw(); });
  draw();
  return frame('book-fig-added', svg, bar(seg.el, mode.el, p1.el, p2.el), H('p', { class: 'book-hint' }, 'Roughness, by the model of Chapter 2 (six harmonics each):'), rough, out);
}
