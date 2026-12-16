// Figure 1a, the string: an ideal string, nut to bridge, that the reader pulls aside anywhere and lets go. It moves as
// the sum of its first eight modes (slowed down so the eye can follow it) and dies away; beside it the same motion
// taken apart, one small string per harmonic, with a bar for how strongly it joined in and a switch to take it
// out. A light touch, set anywhere, leaves only the harmonics with a node there.
import { H, S } from '../../view/svg';
import { N, nodeName, snapTouch } from '../modes';
import type { BookState } from './state';

const W = 640, HT = 150, X0 = 34, L = W - 2 * X0, Y0 = 78, AMP = 52, PTS = 160;
const xAt = (u: number) => X0 + u * L;
const path = (y: (u: number) => number, x0 = X0, len = L, y0 = Y0) =>
  Array.from({ length: PTS + 1 }, (_, i) => { const u = i / PTS; return `${i ? 'L' : 'M'}${(x0 + u * len).toFixed(1)} ${(y0 + y(u)).toFixed(2)}`; }).join('');

/** an on/off switch, drawn: a track with a knob, the accent when on */
export function toggle(label: string, on: boolean, flip: () => void) {
  const b = H('button', { type: 'button', role: 'switch', class: 'book-switch', 'aria-checked': String(on), 'aria-label': label, title: label });
  b.append(H('span', { class: 'book-knob' }));
  b.addEventListener('click', flip);
  return b;
}

export function stringFigure(st: BookState): HTMLElement {
  // ---- the string
  const svg = S('svg', { viewBox: `0 0 ${W} ${HT}`, class: 'book-string', role: 'img', 'aria-label': 'A string, nut to bridge: drag it aside and let go' });
  const post = (x: number) => S('line', { x1: x, y1: Y0 - 16, x2: x, y2: Y0 + 16, stroke: 'var(--ink)', 'stroke-width': 4, 'stroke-linecap': 'round' });
  const label = (x: number, t: string, anchor: string) => S('text', { x, y: Y0 + 36, 'text-anchor': anchor, class: 'book-small' }, t);
  const line = S('path', { d: path(() => 0), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.6, 'stroke-linecap': 'round', class: 'book-line' });
  const grab = S('rect', { x: X0, y: Y0 - AMP - 8, width: L, height: 2 * AMP + 16, fill: 'transparent', class: 'book-grab' });
  // the light touch: a fingertip resting on the string, dragged along it
  const finger = S('g', { class: 'book-finger', tabindex: 0, role: 'slider', 'aria-label': 'Light touch: where the finger rests', 'aria-valuemin': 0, 'aria-valuemax': 1 });
  const tip = S('path', { d: 'M-9 -30 a9 9 0 0 1 18 0 V-6 a9 9 0 0 1 -18 0 Z', fill: 'var(--accent)', 'fill-opacity': 0.85, stroke: 'var(--accent-strong)', 'stroke-width': 1.5 });
  // (the node's name clear above the fingertip, with a halo in the page's color so the swinging string never hides it)
  const fname = S('text', { x: 0, y: -50, 'text-anchor': 'middle', class: 'book-small book-frac', stroke: 'var(--card)', 'stroke-width': 4, 'stroke-linejoin': 'round', 'paint-order': 'stroke' });
  finger.append(S('rect', { x: -16, y: -44, width: 32, height: 52, fill: 'transparent' }), tip, fname);
  svg.append(grab, post(X0), post(X0 + L), label(X0, 'nut', 'start'), label(X0 + L, 'bridge', 'end'), line, finger);

  const pt = (e: PointerEvent) => { const r = svg.getBoundingClientRect(), k = W / r.width; return [(e.clientX - r.left) * k, (e.clientY - r.top) * k]; };
  // pulling: the string follows the finger as a triangle; letting go plucks it, and a pluck let go beside a node lands
  // on it, as the light touch does (so "exactly at the middle" can be found: bars 2, 4, 6 and 8 are then 0)
  grab.addEventListener('pointerdown', e => {
    e.preventDefault(); grab.setPointerCapture(e.pointerId);
    st.stopEvent();
    const set = (ev: PointerEvent) => { const [x, y] = pt(ev); st.drag = { p: Math.min(0.98, Math.max(0.02, (x - X0) / L)), pull: Math.max(-1, Math.min(1, (y - Y0) / AMP)) }; st.changed(); };
    set(e);
    const move = (ev: PointerEvent) => set(ev);
    const up = () => {
      grab.removeEventListener('pointermove', move); grab.removeEventListener('pointerup', up); grab.removeEventListener('pointercancel', up);
      const d = st.drag; st.drag = null;
      if (!d) return;
      st.p = snapTouch(d.p); st.pull = Math.abs(d.pull) < 0.12 ? -0.6 : d.pull;   // a tap plucks too
      st.pluck();
    };
    grab.addEventListener('pointermove', move); grab.addEventListener('pointerup', up); grab.addEventListener('pointercancel', up);
  });
  finger.addEventListener('pointerdown', e => {
    e.preventDefault(); e.stopPropagation(); (finger as Element).setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => { const [x] = pt(ev); st.touch = snapTouch(Math.min(0.97, Math.max(0.03, (x - X0) / L))); st.remask(); st.changed(); };
    const up = () => { finger.removeEventListener('pointermove', move); finger.removeEventListener('pointerup', up); };
    finger.addEventListener('pointermove', move); finger.addEventListener('pointerup', up);
  });
  finger.addEventListener('keydown', e => {
    const k = (e as KeyboardEvent).key, d = k === 'ArrowLeft' ? -1 : k === 'ArrowRight' ? 1 : 0;
    if (!d || st.touch === null) return;
    e.preventDefault();
    // the arrows step from node to node (k/n, n ≤ 8)
    const nodes = [...new Set(Array.from({ length: N - 1 }, (_, i) => i + 2).flatMap(n => Array.from({ length: n - 1 }, (_, k) => (k + 1) / n)).map(x => +x.toFixed(9)))].sort((a, b) => a - b);
    const q = st.touch, next = d > 0 ? nodes.find(x => x > q + 1e-9) : [...nodes].reverse().find(x => x < q - 1e-9);
    if (next !== undefined) { st.touch = next; st.remask(); st.changed(); }
  });

  // ---- the harmonics, one row each
  const rows = Array.from({ length: N }, (_, i) => {
    const n = i + 1, mini = S('svg', { viewBox: '0 0 200 28', class: 'book-mini', 'aria-hidden': 'true' });
    const ml = S('path', { d: '', fill: 'none', stroke: 'var(--ink)', 'stroke-width': 1.8 });
    mini.append(S('line', { x1: 4, y1: 6, x2: 4, y2: 22, stroke: 'var(--mute)', 'stroke-width': 2 }), S('line', { x1: 196, y1: 6, x2: 196, y2: 22, stroke: 'var(--mute)', 'stroke-width': 2 }), ml);
    const fill = H('span', { class: 'book-bar-fill' }), bar = H('span', { class: 'book-bar', role: 'meter', 'aria-label': `Harmonic ${n}: strength`, 'aria-valuemin': '0', 'aria-valuemax': '1' }, fill);
    const sw = toggle(`Harmonic ${n}`, st.on[i], () => { st.on[i] = !st.on[i]; st.remask(); st.changed(); });
    const row = H('div', { class: 'book-row', 'data-n': n }, sw, H('span', { class: 'book-n' }, String(n)), mini, bar);
    return { row, ml, fill, bar, sw };
  });
  const touchSw = toggle('Light touch', st.touch !== null, () => { st.touch = st.touch === null ? 0.5 : null; st.remask(); st.changed(); });
  const box = H('div', { class: 'book-fig-string' }, svg,
    H('div', { class: 'book-controls' }, H('label', { class: 'book-touch' }, touchSw, H('span', {}, 'Light touch'))),
    H('div', { class: 'book-rows' }, ...rows.map(r => r.row)));

  const draw = (now: number) => {
    const s = st.now(now), lit = s?.e.listen ? s.amps.map(a => a !== 0) : null;
    // the main string: the triangle while pulled, the sum of the modes while it rings, still otherwise
    if (st.drag) { const { p, pull } = st.drag; line.setAttribute('d', `M${X0} ${Y0}L${xAt(p).toFixed(1)} ${(Y0 + pull * AMP).toFixed(1)}L${X0 + L} ${Y0}`); }
    else if (s) {
      const k = s.e.pull * AMP * s.env / (s.e.listen ? maxSum(s.e.steps) : 1), w = 2 * Math.PI * 0.7 * s.local;
      line.setAttribute('d', path(u => { let y = 0; s.amps.forEach((a, j) => { if (a) y += a * Math.sin((j + 1) * Math.PI * u) * Math.cos((j + 1) * w); }); return k * y; }));
    } else line.setAttribute('d', path(() => 0));
    // the touch
    finger.style.display = st.touch === null ? 'none' : '';
    if (st.touch !== null) { finger.setAttribute('transform', `translate(${xAt(st.touch).toFixed(1)} ${Y0})`); fname.textContent = nodeName(st.touch); finger.setAttribute('aria-valuenow', st.touch.toFixed(3)); }
    touchSw.setAttribute('aria-checked', String(st.touch !== null));
    // the rows: each harmonic's own motion, its bar and its switch
    const amps = s?.e.listen ? s.amps : st.amps(), scale = s?.e.listen ? st.eventScale(s.e) : st.scale();
    rows.forEach((r, i) => {
      const v = Math.abs(amps[i]) / scale;
      r.fill.style.width = `${(Math.min(1, v) * 100).toFixed(1)}%`; r.bar.setAttribute('aria-valuenow', v.toFixed(3)); r.bar.dataset.v = v.toFixed(3);
      r.sw.setAttribute('aria-checked', String(st.on[i]));
      r.row.classList.toggle('off', !s?.e.listen && !st.on[i]);
      r.row.classList.toggle('lit', !!lit?.[i]); r.row.classList.toggle('dim', !!lit && !lit[i]);
      // (at rest, the mode's shape is drawn faintly, its still points showing; ringing, it swings with the note)
      const a = s ? s.amps[i] : 0, n = i + 1, amp = !s ? 9 : a ? 11 * s.env * Math.cos(2 * Math.PI * n * 0.7 * s.local) : 0;
      r.ml.setAttribute('d', path(u => amp * Math.sin(n * Math.PI * u), 4, 192, 14));
      r.ml.classList.toggle('rest', !s);
    });
  };
  st.add({ el: box, draw });
  return box;
}
/** a play button's notes are drawn to one height: its loudest note's summed strengths */
const maxSum = (steps: { amps: number[] }[]) => Math.max(1e-9, ...steps.map(x => x.amps.reduce((y, a) => y + Math.abs(a), 0)));
