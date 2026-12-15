// The neck as a strip, high E on top as in tab, nut to fret 15, with the key's five boxes (CAGED): each box's
// name over its own frets, the picked one shaded. Shared by the chord panel (a chord's shape in the box) and the
// Key basics (the scale in the box). One box is picked for the key at a time, everywhere: picking it in either
// place moves both.
import { mod } from '../core/cd';
import { S } from './svg';
import { TUNING, type Box } from './voicings';

export const STRING_NAMES = ['E', 'A', 'D', 'G', 'B', 'E'];

// ---------------------------------------------------------------- the box picked, shared
const load = () => { try { return Number(localStorage.getItem('harmonica-box')) || 0; } catch { return 0; } };
let picked = Math.max(0, Math.min(4, load()));     // by its place up the neck, 0 nearest the nut
const listeners: (() => void)[] = [];
export const boxIndex = () => picked;
export function pickBox(i: number) {
  picked = i;
  try { localStorage.setItem('harmonica-box', String(i)); } catch { /* no storage */ }
  for (const f of listeners) f();
}
/** call f whenever the box changes (the views that show it redraw) */
export const onBox = (f: () => void) => { listeners.push(f); };

// ---------------------------------------------------------------- numbering
/** the shapes numbered from the E shape (its root on the 6th string), on in CAGED order: E 1, D 2, C 3, A 4, G 5.
 *  A minor key numbers its minor chord's shapes the same way, which gives the pentatonic box numbers (Am's E
 *  shape, frets 5–8, is box 1) */
export const shapeNo = (shape: string) => 'EDCAG'.indexOf(shape) + 1;

// ---------------------------------------------------------------- the strip
/** a fret's width: wide in the dock under the map, narrow in the side panel */
export const X0 = 58, FW = 40, FW_NARROW = 20, N = 15;
/** a box's frets as x coordinates: from the fret wire below it (or left of the nut) to its top fret */
export const bandX = (b: Box, fw = FW) => [b.lo === 0 ? X0 - 28 : X0 + (b.lo - 1) * fw, X0 + b.hi * fw];
/** a box's frets as a shaded band */
export function band(b: Box, y1: number, y2: number, fw = FW) {
  const [x1, x2] = bandX(b, fw);
  return S('rect', { x: x1, y: y1, width: x2 - x1, height: y2 - y1, rx: 6, class: 'fd-box' });
}
/** the centre of fret f (for an open string, clear of the nut on its left, with room for a label on its own left) */
export const fx = (f: number, fw = FW) => (f === 0 ? X0 - 14 : X0 + (f - 0.5) * fw);

export interface Frame { svg: SVGSVGElement; x: (f: number) => number; y: (s: number) => number; inBox: (s: number, f: number) => boolean }

/** the bare strip with the key's boxes, the picked one (`bx`) shaded; the caller adds its dots. A click on a box's
 *  name, or on the neck near a box, picks it */
export interface FrameOpts {
  sp?: number; shade?: boolean; onPick?: (i: number) => void;
  /** an "All boxes" pill at the row's right end, after the boxes' names: on when the whole neck is shown */
  all?: { on: boolean; pick: () => void };
  /** a chord on display: each box named by the shape the chord takes there (shapes[i] for all[i]), not the key's */
  chord?: { name: string; shapes: string[]; minor?: boolean };
  /** per box: why it has nothing to show (dimmed, not picked by a click), or null */
  none?: (string | null)[];
}
export function neckFrame(bx: Box, all: Box[], keyName: string, minor: boolean, aria: string, fw = FW, o: FrameOpts = {}): Frame {
  const FW = fw, x = (f: number) => fx(f, fw), narrow = fw < FW_NARROW + 1, shade = o.shade ?? true;
  const pick = (i: number) => { o.onPick?.(i); pickBox(i); };
  // the fret numbers under the low string, clear of its dots (radius 12.5, with the box shading 9 below the string);
  // room past fret 15 for a muted string's mark at that end
  // (the box names in one line on the wide neck, so the frame starts higher; two lines on the narrow one)
  // (the top string's notes, and the home star above them, clear of the box names by a few pixels: F18)
  // (a line under the box names for the chord's shape in each box, F19: kept with or without a chord, so the
  // neck keeps its size and place as chords and scales are picked, F20)
  const Y0 = (narrow ? 58 : 46) + 13, SP = o.sp ?? 15, W = X0 + FW * N + 20, Ht = Y0 + 5 * SP + 30;
  const svg = S('svg', { class: 'fd neck boxneck', viewBox: `0 0 ${W} ${Ht}`, role: 'img', 'aria-label': aria }) as SVGSVGElement;
  const y = (s: number) => Y0 + (5 - s) * SP;
  if (shade) svg.append(band(bx, y(5) - 9, y(0) + 9, fw));
  for (let s = 0; s < 6; s++) svg.append(
    S('text', { x: 2, y: y(s) + 4, class: 'fd-pos' }, STRING_NAMES[s]),
    S('line', { x1: X0, y1: y(s), x2: X0 + FW * N, y2: y(s), class: 'fd-str' }));
  svg.append(S('line', { x1: X0, y1: y(5) - 2, x2: X0, y2: y(0) + 2, class: 'fd-nut' }));
  for (let f = 1; f <= N; f++) svg.append(S('line', { x1: X0 + f * FW, y1: y(5), x2: X0 + f * FW, y2: y(0), class: 'fd-fret' }));
  for (const f of [3, 5, 7, 9, 12, 15]) svg.append(S('text', { x: x(f), y: Ht - 4, class: 'fd-num', 'text-anchor': 'middle' }, `${f}`));
  svg.addEventListener('click', e => {
    const r = svg.getBoundingClientRect(), at = ((e.clientX - r.left) * (W / r.width) - X0) / FW + 0.5;
    let best = 0;
    all.forEach((b, i) => { if (Math.abs((b.lo + b.hi) / 2 - at) < Math.abs((all[best].lo + all[best].hi) / 2 - at)) best = i; });
    if (!o.none?.[best]) pick(best);
  });
  // each box's name over the middle of its box, "A (4) box" in one line (in two on the narrow neck, "A (4)" over
  // "box"), with a scale or a chord alike (F19); with a chord, the shape the chord takes there under it in small type,
  // "E shape" ("Em shape" for a minor chord), with no number: a number is a box's, and the chord's shape in a box is mostly not that box's letter
  // (RRA2). "shape" for a chord's form, "box" for the position (decision 7); never a bare letter, which would read
  // as a note or a chord; where boxes overlap so much that two names would touch (E major's E and D boxes, a fret
  // apart), they part just enough
  const PILL = narrow ? 36 : 70, GAP = 3, TOP = 4, PH = narrow ? 31 : 20;
  const mid = all.map(b => { const [x1, x2] = bandX(b, fw); return (x1 + x2) / 2; }), cxs = [...mid];
  const D = PILL + GAP, lo = PILL / 2 + 2, end = W - 2 - PILL / 2, hi = o.all ? end - D : end;
  for (let it = 0; it < 60; it++) {          // touching neighbours part evenly, each pair a half each way
    for (let j = 1; j < cxs.length; j++) {
      const over = cxs[j - 1] + D - cxs[j];
      if (over > 0) { cxs[j - 1] -= over / 2; cxs[j] += over / 2; }
    }
    for (let j = 0; j < cxs.length; j++) cxs[j] = Math.min(hi, Math.max(lo, cxs[j]));
  }
  for (const [i, b] of all.entries()) {
    const cx = cxs[i], top = TOP, on = shade && b === bx, no = shapeNo(b.shape);
    // a minor chord's form by the players' name, "Em shape", "Am shape" (decision 28); the box keeps its letter
    const shL = o.chord?.shapes[i] ?? b.shape, sh = shL && o.chord?.minor ? `${shL}m` : shL, home = `${b.shape}${minor ? 'm' : ''}`;
    const why = o.none?.[i] ?? null;
    const g = S('g', { class: 'boxlab' + (on ? ' on' : '') + (why ? ' none' : ''), role: 'button', tabindex: '0', 'aria-pressed': String(on),
      ...(why ? { 'aria-disabled': 'true' } : {}),
      'aria-label': o.chord && why ? `The ${b.shape} box (${no}), frets ${b.lo} to ${b.hi}: ${why}`
        : o.chord && sh ? `${o.chord.name} in its ${sh} shape, in the ${b.shape} box (${shapeNo(b.shape)}), frets ${b.lo} to ${b.hi}`
        : `The ${b.shape} box (${no}), frets ${b.lo} to ${b.hi}` });
    // (with a chord: the shape it takes in this box, under the box's name; nothing under a box that offers none, RR2F9)
    if (o.chord && !why && sh) g.append(S('text', { x: cx, y: top + PH + 12, 'text-anchor': 'middle', class: 'sh' }, `${sh} shape`));
    g.append(S('title', {}, why ?? (o.chord && !sh ? `No ${o.chord.name} shape fits ${keyName}’s ${b.shape} box (box ${no}), frets ${b.lo}–${b.hi}`
      : o.chord ? `${o.chord.name} in its ${sh} shape, in ${keyName}’s ${b.shape} box (box ${shapeNo(b.shape)}), frets ${b.lo}–${b.hi}`
      : b.up ? `The ${b.shape} box of ${keyName} at the nut, frets ${b.lo}–${b.hi}: its notes, with open strings; the home chord’s ${home} shape would need frets below the nut, so it is played an octave up, frets ${b.up[0]}–${b.up[1]}: box ${no}, numbered from the E box (root on the 6th string)`
      : `The ${b.shape} box of ${keyName}, frets ${b.lo}–${b.hi}, where its home chord takes the ${home} shape: box ${no}, numbered from the E box (root on the 6th string)`
        + (minor ? `; the same as minor pentatonic box ${no}` : '')) + '. Click to pick it'),
      S('rect', { x: cx - PILL / 2, y: top, width: PILL, height: PH, rx: 8 }));
    const t = S('text', { x: cx, y: top + 13, 'text-anchor': 'middle' }), word = 'box';
    t.append(S('tspan', { class: 'l' }, b.shape), S('tspan', { class: 'n', dx: 2 }, `(${no})`));
    if (narrow) g.append(t, S('text', { x: cx, y: top + 25, 'text-anchor': 'middle', class: 'w' }, word));
    else { t.append(S('tspan', { class: 'w', dx: 4 }, word)); t.setAttribute('y', String(top + 14)); g.append(t); }
    const go = (e: Event) => { e.stopPropagation(); if (!why) pick(i); };
    g.addEventListener('click', go);
    g.addEventListener('keydown', e => { if ((e as KeyboardEvent).key === 'Enter' || (e as KeyboardEvent).key === ' ') { e.preventDefault(); go(e); } });
    svg.append(g);
  }
  const pill = (g: SVGElement, cx: number, top: number, l: string, w: string, go: (e: Event) => void) => {
    g.append(S('rect', { x: cx - PILL / 2, y: top, width: PILL, height: PH, rx: 8 }));
    if (narrow) g.append(S('text', { x: cx, y: top + 13, 'text-anchor': 'middle', class: 'l' }, l),
      S('text', { x: cx, y: top + 25, 'text-anchor': 'middle', class: 'w' }, w));
    else {
      const t = S('text', { x: cx, y: top + 14, 'text-anchor': 'middle' });
      t.append(S('tspan', { class: 'l' }, l), S('tspan', { class: 'w', dx: 4 }, w));
      g.append(t);
    }
    g.addEventListener('click', go);
    g.addEventListener('keydown', e => { if ((e as KeyboardEvent).key === 'Enter' || (e as KeyboardEvent).key === ' ') { e.preventDefault(); go(e); } });
    svg.append(g);
  };
  if (o.all) {
    const a = o.all;
    const g = S('g', { class: 'boxlab all' + (a.on ? ' on' : ''), role: 'button', tabindex: '0', 'aria-pressed': String(a.on), 'aria-label': 'All boxes: the whole neck' });
    g.append(S('title', {}, 'All five boxes: the whole neck. Click a box’s name to see one box again'));
    pill(g, end, TOP, 'All', 'boxes', e => { e.stopPropagation(); a.pick(); });
  }
  const inBox = (_s: number, f: number) => (f === 0 ? bx.lo === 0 : f >= bx.lo && f <= bx.hi);
  return { svg, x, y, inBox };
}

/** the pitch class at string s, fret f */
export const pcAt = (s: number, f: number) => mod(TUNING[s] + f, 12);
