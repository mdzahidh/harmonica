// Figure 4a, the ruler: one string to scale (648 mm, nut at the left), its frets 1 to 24 and, under it, Chapter 1's
// still points. The reader slides a finger along the string and hears the note under it, continuously, a soft tick
// at each fret; a readout gives the string left, the ratio to the open string, the note, and its distance from the
// nearest fret, as a part of a fret and in cents. The finger settles on frets and still points. mode=equal-lengths:
// wires a fixed distance apart, each as wide as the real 1st fret, and the steps they make grow.
import { S } from '../../view/svg';
import { L_MM, STILL, WIRE, WIRES, centsFromFret, fretGapWords, fretX, fretsAtX, wireCents } from '../tuning';
import { tone } from '../listen';
import { tick, type Held } from '../sound';
import { frame, lanes, readout, svgBox, textW } from './kit';
import { pcName } from './platform';
import type { BookState } from './state';

const W = 640, HT = 176, X0 = 26, X1 = 620, SY = 62, OPEN = 110;
const X = (mm: number) => X0 + (mm / L_MM) * (X1 - X0);
const MM = (x: number) => ((x - X0) / (X1 - X0)) * L_MM;
/** the wires of a mode, in mm from the nut */
export const wires = (equal: boolean) => (equal ? Array.from({ length: WIRES }, (_, k) => (k + 1) * WIRE) : Array.from({ length: 24 }, (_, k) => fretX(k + 1)));
/** where a finger settles: on a wire or a still point within 2.5 mm, else where it is */
export function settleMm(mm: number, equal: boolean) {
  const marks = [...wires(equal), ...STILL.map(([p, q]) => (L_MM * p) / q)];
  let best = mm, d = 2.5;
  for (const m of marks) if (Math.abs(m - mm) < d) { d = Math.abs(m - mm); best = m; }
  return Math.max(0, Math.min(L_MM * 0.8, best));
}
/** the readout at a finger: string left, the ratio, the pitch, and cents from the nearest fret */
export function at(mm: number) {
  const left = L_MM - mm, ratio = L_MM / left, f = OPEN * ratio;
  const still = STILL.find(([p, q]) => Math.abs((L_MM * p) / q - mm) < 1e-6);
  return { left, ratio, f, frets: fretsAtX(mm), cents: centsFromFret(mm), still };
}

export function ruler(st: BookState, params: Record<string, string>): HTMLElement {
  const equal = params.mode === 'equal-lengths';
  let mm = equal ? WIRE * 3 : fretX(7), held: Held | null = null;
  const svg = svgBox(W, HT, equal ? 'A string with evenly spaced wires: slide the finger along it' : 'One string to scale with its 24 frets and the still points: slide the finger along it', 'book-ruler');
  const out = readout();
  // the string, the nut and the bridge
  svg.append(S('rect', { x: X0, y: SY - 24, width: X1 - X0, height: 48, fill: 'transparent', class: 'book-grab' }),
    S('line', { x1: X0, y1: SY - 20, x2: X0, y2: SY + 20, class: 'book-post' }), S('line', { x1: X1, y1: SY - 20, x2: X1, y2: SY + 20, class: 'book-post' }),
    S('text', { x: X0, y: SY - 28, class: 'book-small' }, 'nut'), S('text', { x: X1, y: SY - 28, 'text-anchor': 'end', class: 'book-small' }, 'bridge'));
  const ws = wires(equal);
  ws.forEach((w, k) => svg.append(S('line', { x1: X(w), y1: SY - 14, x2: X(w), y2: SY + 14, class: 'book-wire', 'data-k': k + 1 })));
  svg.append(S('line', { x1: X0, y1: SY, x2: X1, y2: SY, class: 'book-strline' }));
  // under the wires: the fret numbers (the usual inlays), or each wire's total in cents
  const nums = equal ? ws.slice(0, 9).map((w, k) => ({ x: X(w), t: `${Math.round(wireCents(k + 1))}`, w: 0 }))
    : [3, 5, 7, 9, 12, 15, 17, 19, 21, 24].map(k => ({ x: X(fretX(k - 0.5)), t: String(k), w: 0 }));
  nums.forEach(n => { n.w = textW(n.t, 12); });
  const nl = lanes(nums, 1, 2);
  nums.forEach((n, i) => { if (nl[i] >= 0) svg.append(S('text', { x: n.x, y: SY + 30, 'text-anchor': 'middle', class: 'book-small' }, n.t)); });
  if (equal) svg.append(S('line', { x1: X(L_MM / 2), y1: SY - 18, x2: X(L_MM / 2), y2: SY + 18, class: 'book-octave' }),
    S('text', { x: X(L_MM / 2), y: SY - 22, 'text-anchor': 'middle', class: 'book-small book-lit' }, 'octave'));
  // the still points, a row under the string
  const sp = STILL.map(([p, q]) => ({ x: X((L_MM * p) / q), t: `${p}/${q}`, w: textW(`${p}/${q}`, 12) }));
  const sl = lanes(sp, 2, 3);
  svg.append(S('text', { x: X0, y: 108, class: 'book-small' }, 'still points'));
  sp.forEach((s, i) => { svg.append(S('path', { d: `M${s.x} 118l4 5-4 5-4-5z`, class: 'book-still' }));
    if (sl[i] >= 0) svg.append(S('text', { x: s.x, y: sl[i] ? 158 : 142, 'text-anchor': 'middle', class: 'book-small' }, s.t)); });
  // the finger
  const finger = S('g', { class: 'book-finger', tabindex: 0, role: 'slider', 'aria-label': 'The finger on the string', 'aria-valuemin': 0, 'aria-valuemax': Math.round(L_MM * 0.8) });
  finger.append(S('path', { d: 'M-9 -32 a9 9 0 0 1 18 0 V-8 a9 9 0 0 1 -18 0 Z', class: 'book-tip' }));
  svg.append(finger);
  let last = Math.floor(fretsAtX(mm) + 1e-9);
  const idx = (m: number) => (equal ? Math.floor(m / WIRE + 1e-9) : Math.floor(fretsAtX(m) + 1e-9));
  function place(m: number, sound = true) {
    mm = m;
    const a = at(mm), k = idx(mm);
    if (sound && held && k !== last) tick();
    last = k;
    held?.tune(a.f);
    finger.setAttribute('transform', `translate(${X(mm).toFixed(1)} ${SY})`);
    finger.setAttribute('aria-valuenow', mm.toFixed(1));
    const name = pcName(a.f), still = a.still ? ` (${a.still[0]}/${a.still[1]} of the string from the nut)` : '';
    const where = equal ? `${a.frets.toFixed(2)} frets’ worth above the open string, ${(a.frets * 100).toFixed(0)}¢` : `${fretGapWords(a.cents)} fret ${Math.round(a.frets)}`;
    out.textContent = `String left ${a.left.toFixed(1)} mm${still}; ratio ${a.ratio.toFixed(3)} to the open A; ${a.f.toFixed(2)} Hz, near ${name}; ${where}.`;
    finger.setAttribute('aria-valuetext', out.textContent);
  }
  const pt = (e: PointerEvent) => { const r = svg.getBoundingClientRect(); return MM((e.clientX - r.left) * (W / r.width)); };
  const release = () => { held?.stop(); held = null; };
  svg.addEventListener('pointerdown', e => {
    e.preventDefault(); (svg as Element).setPointerCapture(e.pointerId);
    st.quiet(); release();
    place(settleMm(pt(e), equal), false);
    held = st.drone([tone(at(mm).f)], 0.85);
    const move = (ev: PointerEvent) => place(settleMm(pt(ev), equal));
    const up = () => { svg.removeEventListener('pointermove', move); svg.removeEventListener('pointerup', up); svg.removeEventListener('pointercancel', up); release(); };
    svg.addEventListener('pointermove', move); svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
  });
  // the arrows step from wire to wire, and each step sounds
  finger.addEventListener('keydown', e => {
    const key = (e as KeyboardEvent).key, d = key === 'ArrowRight' ? 1 : key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const stops = [0, ...ws].filter(w => w <= L_MM * 0.8), next = d > 0 ? stops.find(w => w > mm + 0.01) : [...stops].reverse().find(w => w < mm - 0.01);
    if (next === undefined) return;
    place(next, false);
    st.voice([{ amps: [], dur: 0.9, voices: [tone(at(mm).f)] }]);
  });
  st.onDispose(release);
  place(mm, false);
  return frame('book-fig-ruler', svg, out);
}
