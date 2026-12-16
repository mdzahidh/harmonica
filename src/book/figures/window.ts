// Figure 8a, the window: the endless pure grid of the walk (the map's own drawing), with the app's window for a key
// drawn on it as a frame. The reader drags the frame to another key (it keeps its shape) or moves it with the arrow
// keys, and flips pure pitches / frets. Pure, each point in the frame shows how far it has drifted from its fret,
// growing away from home; on the frets, points on the same fret share a color, and a click on a point joins it to its
// twins in the frame with the map's arrow and sounds them: pure, each at its own pitch, then together; on the frets,
// the one pitch they share, once. The frame's edges and its 70.04° angle are the app's own
// model (cos θ = log₂3 / (2·log₂5)).
import { fret, type Pt } from '../../core/cd';
import { buildMap } from '../../core/map';
import { H, S } from '../../view/svg';
import { latticeName } from '../../view/notes';
import { C4, centsWords, drift, gridFret, gridRatio, signed, val } from '../tuning';
import { tone } from '../listen';
import { choice, frame, readout, bar } from './kit';
import { at, lattice } from './lattice';
import type { BookState } from './state';
import type { Level } from '../book';

const A = 8, B = 3, LINK = '#1d4ed8';
/** the app's window for C (its notes' points), and the frame around it, in the map's units */
export function windowOf(): { pts: Pt[]; box: [number, number, number, number] } {
  const m = buildMap(0, ''), pts = m.notes.map(n => [n.a, n.b] as Pt), ps = pts.map(at);
  const xs = ps.map(p => p[0]), ys = ps.map(p => p[1]);
  return { pts, box: [Math.min(...xs) - 0.55, Math.min(...ys) - 0.55, Math.max(...xs) - Math.min(...xs) + 1.1, Math.max(...ys) - Math.min(...ys) + 1.27] };
}
/** the points in the frame moved by (da, db) that sit on the same fret as p: its twins */
export function twins(p: Pt, inFrame: Pt[]): Pt[] { return inFrame.filter(q => (q[0] !== p[0] || q[1] !== p[1]) && fret(q) === fret(p)); }
/** the fretted pitch of the point p, for a window whose home is h: the fret's own note in the octave above the home's */
export const fretHzOf = (p: Pt, h: Pt) => C4 * 2 ** ((fret(h) + gridFret(p[0] - h[0], p[1] - h[1])) / 12);
const hue = (f: number) => ((f * 7) % 12) * 30;
const PAPER = '#fdfaf2';
/** a hex color k of the way from a to b */
export const mixHex = (a: string, b: string, k: number) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');

export function windowFigure(st: BookState, level: Level): HTMLElement {
  const pts: Pt[] = [];
  for (let b = -B; b <= B; b++) for (let a = -A; a <= A; a++) pts.push([a, b]);
  const lat = lattice('The endless pure grid with the app’s window for a key drawn on it as a frame: drag it to another key', 0, [0, 0], level);
  const win = windowOf();
  let off: Pt = [0, 0], pure = true, dragging = false;
  const out = readout();
  const marks = S('g'), links = S('g'), fr = S('g', { class: 'book-framebox', tabindex: 0, role: 'slider', 'aria-label': 'The window: drag it, or move it with the arrow keys, to another key' });
  const [bx, by, bw, bh] = win.box;
  const rect = S('rect', { x: bx, y: by, width: bw, height: bh, rx: 0.2, class: 'book-frame', 'pointer-events': 'stroke' });
  const grip = S('rect', { x: bx, y: by, width: bw, height: bh, rx: 0.2, fill: 'none', stroke: 'transparent', 'stroke-width': 0.5, 'pointer-events': 'stroke', class: 'book-grip' });
  fr.append(rect, grip);
  const inFrame = () => win.pts.map(p => [p[0] + off[0], p[1] + off[1]] as Pt);
  const home = () => off;
  function draw() {
    lat.draw(pts, { onNote: p => click(p) });
    lat.over.replaceChildren(marks, links, fr);
    fr.setAttribute('pointer-events', 'all');
    paint();
  }
  function paint() {
    const [dx, dy] = [at(off)[0] - at([0, 0])[0], at(off)[1] - at([0, 0])[1]];
    fr.setAttribute('transform', `translate(${dx.toFixed(3)} ${dy.toFixed(3)})`);
    if (!dragging) lat.fit(inFrame(), 0.75);   // (the view follows the frame, once it is let go)
    const h = home(), name = latticeName('C', h[0], h[1]);
    marks.replaceChildren(); links.replaceChildren();
    const inside = new Set(inFrame().map(p => p.join()));
    for (const p of pts) {
      const g = lat.svg.querySelector(`g[data-n="${p[0]},${p[1]}"]`); if (!g) continue;
      const disc = [...g.querySelectorAll('circle')].find(c => c.getAttribute('fill') !== 'transparent');
      const d = drift(p[0] - h[0], p[1] - h[1]), f = gridFret(p[0] - h[0], p[1] - h[1]), mine = inside.has(p.join());
      // (opaque, so the lattice's lines stay under the note: the drift as a wash from the note's own paper toward red where the pure pitch is above its fret, blue where below)
      if (disc) disc.setAttribute('fill', pure ? (Math.abs(d) < 0.05 ? PAPER : mixHex(PAPER, d > 0 ? '#c53030' : '#1d4ed8', Math.min(0.5, Math.abs(d) / 66)))
        : `hsl(${hue(f)}, 70%, ${mine ? 84 : 92}%)`);
      (g as SVGElement).style.opacity = mine ? '' : '0.45';
      if (pure && mine) { const [x, y] = at(p); marks.append(S('text', { x, y: y + 0.56, 'text-anchor': 'middle', class: 'book-drift' }, Math.abs(d) < 0.05 ? '0' : `${signed(d)}¢`)); }
    }
    out.textContent = pure ? `${name} major’s window, pure: each point’s drift from its fret, 1.955·a − 13.686·b cents from home.`
      : `${name} major’s window on the frets: points on the same fret share a color. Click one to join it to its twins.`;
  }
  function click(p: Pt) {
    const h = home(), rel: Pt = [p[0] - h[0], p[1] - h[1]], tw = twins(p, inFrame()), hz = (q: Pt) => C4 * val(gridRatio(q[0] - h[0], q[1] - h[1])) * 2 ** (fret(h) / 12);
    links.replaceChildren();
    const fs = [p, ...tw].map(hz), one = fretHzOf(p, h);
    for (const q of tw) {
      const [x1, y1] = at(p), [x2, y2] = at(q), mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - 0.6, len = Math.hypot(x2 - x1, y2 - y1);
      const ex = (x2 - mx) / Math.hypot(x2 - mx, y2 - my), ey = (y2 - my) / Math.hypot(x2 - mx, y2 - my), zx = x2 - ex * 0.5, zy = y2 - ey * 0.5;
      links.append(S('path', { d: `M${x1} ${y1} Q${mx} ${my} ${zx} ${zy}`, class: 'book-twin' }),
        S('path', { d: `M${zx + ex * 0.15} ${zy + ey * 0.15}L${zx - ey * 0.09} ${zy + ex * 0.09}L${zx + ey * 0.09} ${zy - ex * 0.09}Z`, fill: LINK }));
      void len;
    }
    if (!pure) {
      st.voice([{ amps: [], dur: 1.5, voices: [tone(one)] }]);
      out.textContent = `(${rel[0]}, ${rel[1]}) from home` + (tw.length ? ` and ${tw.length === 1 ? 'its twin' : 'its twins'} ${tw.map(q => `(${q[0] - h[0]}, ${q[1] - h[1]})`).join(', ')}: one fret, one note, ${one.toFixed(2)} Hz.` : `: ${one.toFixed(2)} Hz on its fret.`);
      return;
    }
    st.voice(tw.length ? [...fs.map(f => ({ amps: [], dur: 1.2, voices: [tone(f)] })), { amps: [], dur: 2.5, voices: fs.map(f => tone(f)) }] : [{ amps: [], dur: 1.5, voices: [tone(fs[0])] }]);
    out.textContent = `(${rel[0]}, ${rel[1]}) from home: ${centsWords(drift(...rel))} its fret` + (tw.length ? `; ${tw.length === 1 ? 'its twin' : 'its twins'} ${tw.map(q => `(${q[0] - h[0]}, ${q[1] - h[1]}), ${centsWords(drift(q[0] - h[0], q[1] - h[1]))} its fret`).join('; ')}: ${fs.map(f => f.toFixed(2)).join(' and ')} Hz.` : '.');
  }
  // dragging the frame: it snaps to a lattice step, so it always frames a key
  const pt = (e: PointerEvent) => { const m = lat.svg.getScreenCTM(); if (!m) return [0, 0]; const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()); return [q.x, q.y]; };
  fr.addEventListener('pointerdown', e => {
    e.preventDefault(); e.stopPropagation(); (fr as Element).setPointerCapture(e.pointerId);
    const [sx, sy] = pt(e), o0 = off; dragging = true;
    const move = (ev: PointerEvent) => {
      const [x, y] = pt(ev), [ox, oy] = at(o0), tx = ox + x - sx, ty = oy + y - sy;
      // the nearest lattice point to where the home corner would be
      let best = o0, d = Infinity;
      for (let b = -2; b <= 2; b++) for (let a = -6; a <= 6; a++) { const [u, v] = at([a, b]), e2 = (u - tx) ** 2 + (v - ty) ** 2; if (e2 < d) { d = e2; best = [a, b]; } }
      if (best[0] !== off[0] || best[1] !== off[1]) { off = best; paint(); }
    };
    const up = () => { dragging = false; paint(); fr.removeEventListener('pointermove', move); fr.removeEventListener('pointerup', up); fr.removeEventListener('pointercancel', up); };
    fr.addEventListener('pointermove', move); fr.addEventListener('pointerup', up); fr.addEventListener('pointercancel', up);
  });
  fr.addEventListener('keydown', e => {
    const k = (e as KeyboardEvent).key, d: Pt | null = k === 'ArrowRight' ? [1, 0] : k === 'ArrowLeft' ? [-1, 0] : k === 'ArrowUp' ? [0, 1] : k === 'ArrowDown' ? [0, -1] : null;
    if (!d) return;
    e.preventDefault();
    const n: Pt = [off[0] + d[0], off[1] + d[1]];
    if (Math.abs(n[0]) <= 6 && Math.abs(n[1]) <= 2) { off = n; paint(); }
  });
  const mode = choice('Show', [['pure', 'Pure pitches'], ['frets', 'Frets']], 'pure', v => { pure = v === 'pure'; paint(); });
  draw();
  return frame('book-fig-window', lat.svg, bar(mode.el, H('span', { class: 'book-hint' }, 'Drag the frame, or focus it and use the arrow keys')), out);
}
