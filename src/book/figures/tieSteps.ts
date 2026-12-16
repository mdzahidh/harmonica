// Figure 5b, the ties as steps: the twelve notes over C laid out by their ties, one step right for a pure 5th, one step
// up the slant for a pure major 3rd, a tie read upside down as the same step backward. Drawn by the map's own renderer
// at the locked geometry; no triangles yet (they come in Chapter 8). Play places the notes one at a time in the
// chapter's order, each with its route from C (at once where the reader asks for less motion); a click on a note shows
// its route and sounds it.
import type { Pt } from '../../core/cd';
import { S } from '../../view/svg';
import { C4, gridRatio, ratioText, val } from '../tuning';
import { tone } from '../listen';
import { frame, playButton, readout, still, bar } from './kit';
import { lattice, routePath } from './lattice';
import type { BookState } from './state';
import type { Level } from '../book';

/** the twelve degrees' points, in the chapter's order (5, 3; 2, 7; 4, ♭6, ♭7; 6, ♭3; ♭2, ♭5), C first */
export const STEPS: { degree: string; p: Pt; also?: Pt }[] = [
  { degree: '1', p: [0, 0] }, { degree: '5', p: [1, 0] }, { degree: '3', p: [0, 1] }, { degree: '2', p: [2, 0], also: [-2, 1] },
  { degree: '7', p: [1, 1] }, { degree: '4', p: [-1, 0] }, { degree: '♭6', p: [0, -1] }, { degree: '♭7', p: [-2, 0], also: [2, -1] },
  { degree: '6', p: [-1, 1] }, { degree: '♭3', p: [1, -1] }, { degree: '♭2', p: [-1, -1] }, { degree: '♭5', p: [-2, -1], also: [2, 1] },
];
const ALL: Pt[] = STEPS.map(s => s.p);

export function tieSteps(st: BookState, level: Level): HTMLElement {
  const lat = lattice('The twelve notes over C, placed by their ties: a step right a pure 5th, a step up the slant a pure major 3rd', 0, [0, 0], level);
  const out = readout();
  let shown = ALL.length, sel: Pt | null = null, timers: number[] = [];
  const clear = () => { timers.forEach(t => clearTimeout(t)); timers = []; };
  st.onDispose(clear);
  const routes = S('g', { class: 'book-routes' });
  function draw() {
    lat.draw(ALL.slice(0, shown), { onNote: p => pick(p) });
    lat.over.replaceChildren(routes);
    lat.fit(ALL, 0.7);
  }
  function route(p: Pt, also?: Pt) {
    routes.replaceChildren(S('path', { d: routePath([0, 0], p), class: 'book-route' }));
    if (also) routes.append(S('path', { d: routePath([0, 0], also), class: 'book-route alt' }));
  }
  function pick(p: Pt) {
    const s = STEPS.find(x => x.p[0] === p[0] && x.p[1] === p[1]); if (!s) return;
    sel = p; route(p, s.also);
    const r = gridRatio(...p), f = C4 * val(r);
    st.voice([{ amps: [], dur: 1.6, voices: [tone(f)] }]);
    out.textContent = `${s.degree}: (${p[0]}, ${p[1]}), ${p[0] ? `${Math.abs(p[0])} step${Math.abs(p[0]) > 1 ? 's' : ''} ${p[0] > 0 ? 'right' : 'left'}` : ''}${p[0] && p[1] ? ', ' : ''}${p[1] ? `${Math.abs(p[1])} ${p[1] > 0 ? 'up' : 'down'} the slant` : ''}${!p[0] && !p[1] ? 'home' : ''}: ${ratioText(r)}, ${f.toFixed(2)} Hz.`
      + (s.also ? ` Also (${s.also[0]}, ${s.also[1]}): ${ratioText(gridRatio(...s.also))}.` : '');
  }
  let running = false;
  const pb = playButton('Place them', () => {
    clear(); st.quiet();
    if (running) { running = false; shown = ALL.length; draw(); pb.sync(); return; }
    const notes = STEPS.slice(1);
    st.voice(notes.map(s => ({ amps: [], dur: 0.8, voices: [tone(C4 * val(gridRatio(...s.p)))] })));
    if (still()) { shown = ALL.length; draw(); out.textContent = 'The twelve notes, each where its tie puts it.'; return; }
    running = true; shown = 1; draw(); pb.sync();
    notes.forEach((s, i) => timers.push(window.setTimeout(() => {
      shown = i + 2; draw(); route(s.p);
      out.textContent = `${s.degree}: (${s.p[0]}, ${s.p[1]}), ${ratioText(gridRatio(...s.p))}`;
      if (i === notes.length - 1) { running = false; pb.sync(); }
    }, 30 + i * 800)));
  }, () => running);
  draw();
  out.textContent = 'Click a note for its route from C, or place them one at a time.';
  void sel;
  return frame('book-fig-tiesteps', lat.svg, bar(pb.el), out);
}
