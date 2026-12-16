// Figure 7a, the walk: the endless pure grid in the map's geometry (the map's own drawing), home in the middle, the
// reader's place marked and the route so far drawn, with a dial for how far the pitch here is from the nearest octave
// of home. The reader steps with four arrows (or the arrow keys), or clicks a point; each step sounds, over a quiet
// drone of home if it is on. Three marked walks play themselves and end by sounding where they arrived against home;
// then the same walk on the frets arrives exactly. preset=two-ds: home C, Chapter 6's two Ds marked.
import type { Pt } from '../../core/cd';
import { H, S } from '../../view/svg';
import { latticeName } from '../../view/notes';
import { C4, WALKS, centsWords, dial, gridFret, gridRatio, ratioText, signed, val } from '../tuning';
import { tone } from '../listen';
import type { Held } from '../sound';
import { ICON, bar, button, frame, icon, readout, still, svgBox, whenHidden } from './kit';
import { at, lattice } from './lattice';
import type { BookState } from './state';
import type { Level } from '../book';

const A = 12, B = 4, VIEW_W = 9.5, VIEW_H = 5.4;
/** a point's pitch, folded into one octave above home: pure, or on its fret */
export const walkHz = (home: number, a: number, b: number, pure = true) => (pure ? home * val(gridRatio(a, b)) : home * 2 ** (gridFret(a, b) / 12));
/** where a walk arrives, and the octave of home it is heard against */
export function arrival(home: number, to: Pt, pure = true) {
  const f = walkHz(home, to[0], to[1], pure), h = home * 2 ** Math.round(Math.log2(f / home));
  return { f, against: h, beats: Math.abs(f - h) };
}

export function walk(st: BookState, params: Record<string, string>, level: Level): HTMLElement {
  const twoDs = params.preset === 'two-ds';
  // home: A3 (the chapter's walks are heard from 220 Hz), or C4 for Chapter 6's two Ds; its point on the lattice
  const r0 = twoDs ? 0 : 9, hp: Pt = twoDs ? [0, 0] : [3, 0], homeHz = twoDs ? C4 : 220, homeName = twoDs ? 'C' : 'A';
  const [RA, RB] = twoDs ? [4, 2] : [A, B];
  const pts: Pt[] = [];
  for (let b = -RB; b <= RB; b++) for (let a = -RA; a <= RA; a++) if (!twoDs || b >= -1) pts.push([hp[0] + a, hp[1] + b]);
  const lat = lattice(twoDs ? 'The pure grid over C, with the two Ds of Chapter 6 marked' : 'The endless pure grid, home in the middle: step with the arrows or click a point', r0, hp, level);
  let here: Pt = [0, 0], route: Pt[] = [[0, 0]], drone: Held | null = null, pure = true, last: typeof WALKS[number] | null = null, timers: number[] = [];
  const clear = () => { timers.forEach(t => clearTimeout(t)); timers = []; };
  st.onDispose(clear);
  lat.draw(pts, { onNote: p => go([p[0] - hp[0], p[1] - hp[1]], true) });
  lat.fit([hp], 0, VIEW_W);   // (the hairlines' width for this view; show() then follows the reader)
  const path = S('path', { class: 'book-route' }), ring = S('circle', { r: 0.5, class: 'book-here' }), marks = S('g');
  lat.over.append(marks, path, ring);
  if (twoDs) for (const p of [[2, 0], [-2, 1]] as Pt[]) { const [x, y] = at([hp[0] + p[0], hp[1] + p[1]]); marks.append(S('circle', { cx: x, cy: y, r: 0.52, class: 'book-here', 'stroke-dasharray': '0.15 0.1' })); }
  // the dial
  const dialSvg = svgBox(640, 64, 'How far this pitch is from the nearest octave of home, in cents', 'book-dial');
  const DX = (c: number) => 40 + ((c + 600) / 1200) * 560;
  dialSvg.append(S('line', { x1: DX(-600), y1: 30, x2: DX(600), y2: 30, class: 'book-axis' }));
  for (let c = -600; c <= 600; c += 100) dialSvg.append(S('line', { x1: DX(c), y1: 30, x2: DX(c), y2: c % 600 ? 35 : 38, class: 'book-axis' }));
  for (const c of [-600, -300, 0, 300, 600]) dialSvg.append(S('text', { x: DX(c), y: 52, 'text-anchor': 'middle', class: 'book-small' }, c ? `${signed(c, 0)}¢` : `${homeName}`));
  const ndl = S('line', { x1: 0, y1: 12, x2: 0, y2: 36, class: 'book-needle' });
  dialSvg.append(ndl);
  const out = readout();
  const name = (p: Pt) => latticeName(homeName, p[0], p[1]);
  function show() {
    const [x, y] = at([hp[0] + here[0], hp[1] + here[1]]);
    ring.setAttribute('cx', String(x)); ring.setAttribute('cy', String(y));
    path.setAttribute('d', route.map((p, i) => { const [u, v] = at([hp[0] + p[0], hp[1] + p[1]]); return `${i ? 'L' : 'M'}${u.toFixed(3)} ${v.toFixed(3)}`; }).join(''));
    // the view follows the reader, home in the middle until the walk leaves it
    const cx = Math.abs(x - at(hp)[0]) > VIEW_W / 2 - 1 ? x : at(hp)[0], cy = Math.abs(y - at(hp)[1]) > VIEW_H / 2 - 0.8 ? y : at(hp)[1];
    lat.svg.setAttribute('viewBox', `${cx - VIEW_W / 2} ${cy - VIEW_H / 2} ${VIEW_W} ${VIEW_H}`);
    const d = dial(...here), r = gridRatio(...here);
    ndl.style.transform = `translateX(${DX(d).toFixed(1)}px)`; ndl.setAttribute('data-c', d.toFixed(2));
    out.textContent = `${name(here)} at (${here[0]}, ${here[1]}): ${ratioText(r)} above ${homeName}, octaves folded. The dial: ${Math.abs(d) < 0.005 ? '0 (home)' : `${centsWords(d, 2)} home`}.`;
  }
  function go(p: Pt, sound: boolean, jump = true) {
    if (jump) route.push(p); here = p; show();
    if (sound) st.voice([{ amps: [], dur: 0.8, voices: [tone(walkHz(homeHz, ...p, pure))] }], drone ? 0.65 : 1);
  }
  const step = (d: Pt) => { const p: Pt = [here[0] + d[0], here[1] + d[1]]; if (Math.abs(p[0]) <= RA && Math.abs(p[1]) <= RB) go(p, true); };
  const arrows = ([['right', [1, 0], 'A step right: a pure 5th up'], ['left', [-1, 0], 'A step left: a pure 5th down'], ['up', [0, 1], 'A step up the slant: a pure major 3rd up'],
    ['down', [0, -1], 'A step down the slant: a pure major 3rd down']] as const).map(([k, d, l]) => button('', ICON[k], () => step(d as Pt), { label: l }));
  lat.svg.setAttribute('tabindex', '0');
  lat.svg.addEventListener('keydown', e => {
    const k = (e as KeyboardEvent).key, d: Pt | null = k === 'ArrowRight' ? [1, 0] : k === 'ArrowLeft' ? [-1, 0] : k === 'ArrowUp' ? [0, 1] : k === 'ArrowDown' ? [0, -1] : null;
    if (d) { e.preventDefault(); step(d); }
  });
  /** a marked walk: its steps in turn, then where it arrived against home */
  function play(w: typeof WALKS[number], frets: boolean) {
    clear(); last = w; pure = !frets;
    here = [0, 0]; route = [[0, 0]];
    const ps: Pt[] = []; let p: Pt = [0, 0];
    for (const s of w.steps) { p = [p[0] + s[0], p[1] + s[1]]; ps.push(p); }
    const arr = arrival(homeHz, w.to, !frets);
    st.voice([...ps.map(q => ({ amps: [], dur: 0.5, voices: [tone(walkHz(homeHz, ...q, !frets))] })),
      { amps: [], dur: 4, voices: [tone(arr.f), tone(arr.against)] }], drone ? 0.65 : 1);
    if (still()) { route = [[0, 0], ...ps]; here = w.to; show(); }
    else ps.forEach((q, i) => timers.push(window.setTimeout(() => go(q, false), 30 + i * 500)));
    timers.push(window.setTimeout(() => {
      route = [[0, 0], ...ps]; here = w.to; show();
      out.textContent += frets ? ` On the frets it arrives on ${homeName} exactly.` : ` Arrived ${arr.f.toFixed(2)} Hz against ${arr.against.toFixed(2)}: ${arr.beats.toFixed(1)} beats a second.`;
      fretsBtn.hidden = frets; pure = true;
    }, 30 + ps.length * 500));
  }
  const walks = WALKS.map(w => button(w.name, null, () => play(w, false)));
  const fretsBtn = button('The same walk on the frets', null, () => last && play(last, true));
  fretsBtn.hidden = true;
  const reset = button('Home', ICON.reset, () => { clear(); st.quiet(); here = [0, 0]; route = [[0, 0]]; show(); });
  const dr = button(`Drone ${homeName}`, ICON.drone, () => {
    if (drone) { drone.stop(); drone = null; syncDrone(); return; }
    drone = st.drone([tone(homeHz)], 0.35); syncDrone();
    const t = window.setTimeout(() => { drone = null; syncDrone(); }, 30000); st.onDispose(() => clearTimeout(t));
  });
  const syncDrone = () => { dr.setAttribute('aria-pressed', String(!!drone)); dr.querySelector('svg')!.replaceWith(icon(drone ? ICON.stop : ICON.drone)); dr.lastElementChild!.textContent = drone ? 'Stop the drone' : `Drone ${homeName}`; };
  st.onDispose(whenHidden(lat.svg, () => { if (drone) { drone.stop(); drone = null; syncDrone(); } }));
  show();
  if (twoDs) {
    const both = button('Both Ds', ICON.play, () => {
      const a = walkHz(homeHz, 2, 0), b = walkHz(homeHz, -2, 1);
      st.voice([{ amps: [], dur: 3, voices: [tone(a), tone(b)] }]);
      out.textContent = `D at (2, 0), 9/8: ${a.toFixed(2)} Hz; D at (−2, 1), 10/9: ${b.toFixed(2)} Hz; 21.5¢ apart.`;
    });
    return frame('book-fig-walk', lat.svg, dialSvg, bar(both, reset), out);
  }
  return frame('book-fig-walk', lat.svg, dialSvg, bar(H('span', { class: 'book-arrows' }, ...arrows), dr, reset), bar(...walks, fretsBtn), out);
}
