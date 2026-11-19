// Draws the neighbourhood map (SPEC §6) from the core's MapModel. Same layers, sizes and inks as
// neighbourMap() in reference/book_widgets.js; interaction is reported through callbacks.
import { chord, td, tri, xy, type Kind, type Pt, type Row } from '../core/cd';
import { colourOf, inkOf, level, relLum, type Encoding } from '../core/colour';
import type { MapModel, MapNote, MapTriangle } from '../core/map';
import { S } from './svg';

export interface MapEvents {
  hover(t: MapTriangle | null): void;
  pick(t: MapTriangle, pointer: string): void;
  note(n: MapNote): void;
}

const FS = 0.2, NR = 0.4;                       // font size and note radius, lattice units
const P = (p: Pt): Pt => { const [x, y] = xy(p); return [x, -y]; };   // screen: y down
const pts = (q: Pt[]) => q.map(p => P(p).join(',')).join(' ');
const id = (p: Pt) => p[0] + ',' + p[1];
let patSeq = 0;

function patternDefs(svg: SVGSVGElement, unit: number) {
  const defs = S('defs'), ids = new Map<string, string>();
  for (let lv = 1; lv <= 6; lv++) for (const ink of ['rgba(0,0,0,0.42)', 'rgba(255,255,255,0.62)']) {
    const pid = `pat-${++patSeq}`, u = unit * 1.7 / Math.sqrt(lv), r = unit * 0.075;   // dots per area ∝ level
    const pat = S('pattern', { id: pid, width: u, height: u, patternUnits: 'userSpaceOnUse' });
    pat.append(S('circle', { cx: u / 2, cy: u / 2, r, fill: ink }));
    defs.append(pat); ids.set(`${lv}|${ink}`, `url(#${pid})`);
  }
  svg.append(defs);
  return (lv: number, fill: string) => ids.get(`${lv}|${inkOf(fill)}`)!;
}

export interface MapHandle {
  /** the content's bounds in lattice units (x, y, w, h) */
  box: [number, number, number, number];
  /** show (or clear) a target: its copies outlined and the TD walk drawn as arrows from the home chord */
  highlight(row: Row | null): void;
}

export function renderMap(svg: SVGSVGElement, m: MapModel, home: [number, '' | 'm'], enc: Encoding, ev: MapEvents): MapHandle {
  svg.replaceChildren();
  const pat = patternDefs(svg, 0.17);
  const root = S('g'), layer = (cls: string) => { const g = S('g', { class: cls }); root.append(g); return g; };
  const gTris = layer('tris'), gEdges = layer('edges'), gKey = layer('key'), gTt = layer('tritone'),
    gHl = layer('hl'), gNotes = layer('notes');
  svg.append(root);
  const has = new Set(m.notes.map(n => id([n.a, n.b])));

  // 1. triangles: fill, dots, star, name, VL | TD, then the fade overlay for copies outside the tile
  for (const t of m.triangles) {
    const r = t.row, q = tri(...t.place), c = q.map(P);
    const cx = (c[0][0] + c[1][0] + c[2][0]) / 3, cy = (c[0][1] + c[1][1] + c[2][1]) / 3;
    const g = S('g', { class: t.home ? 'tri home' : 'tri', 'data-chord': `${r.root}|${r.kind}` });
    const v = t.home ? 0 : r.vl, d = t.home ? 0 : r.td12, fill = colourOf(v, d, enc), lv = level(v, d, enc);
    g.append(S('polygon', { points: pts(q), fill, class: 'fill' }));
    if (lv) g.append(S('polygon', { points: pts(q), fill: pat(lv, fill), 'pointer-events': 'none' }));
    const lab = { fill: inkOf(fill).startsWith('rgba(255') ? '#ffffff' : '#111827', 'text-anchor': 'middle' };
    if (t.star) g.append(S('text', { x: cx, y: cy - FS * 1.1, 'font-size': FS * 1.4, 'text-anchor': 'middle', fill: '#d69e2e' }, '★'));
    const cn = t.names.join(' / ');
    const txt = cn + (t.numeral ? ` (${t.numeral})` : '');
    // the reference's size, shrunk only when the name would spill out of the triangle (≈ 1.0 wide at the centroid)
    const fsName = Math.min(cn.includes('/') ? FS * 0.85 : FS, 1.0 / (0.62 * [...txt].length));
    g.append(S('text', { x: cx, y: cy, 'font-size': fsName, 'font-weight': 700, ...lab }, txt));
    g.append(S('text', { x: cx, y: cy + FS * 0.95, 'font-size': FS * 0.68, 'font-weight': 500, ...lab }, t.label));
    if (t.faded) g.append(S('polygon', { points: pts(q), fill: '#fff', 'fill-opacity': 0.62, 'pointer-events': 'none' }));
    if (!t.home) {
      g.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') ev.hover(t); });
      g.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') ev.hover(null); });
      g.addEventListener('click', e => ev.pick(t, (e as PointerEvent).pointerType || 'mouse'));
    }
    gTris.append(g);
  }

  // 2. every lattice edge in the window: → and ↗ solid, ↘ (minor third) dotted
  for (const n of m.notes) for (const [da, db, dot] of [[1, 0, 0], [0, 1, 0], [1, -1, 1]]) {
    if (!has.has(id([n.a + da, n.b + db]))) continue;
    const [x1, y1] = P([n.a, n.b]), [x2, y2] = P([n.a + da, n.b + db]);
    gEdges.append(S('line', { x1, y1, x2, y2, stroke: '#2d3748', 'stroke-opacity': 0.8, 'stroke-width': FS * (dot ? 0.1 : 0.05),
      'stroke-linecap': 'round', 'stroke-dasharray': dot ? `0 ${FS * 0.2}` : 'none' }));
  }

  // 3. the key outline: edges that belong to exactly one key triangle
  const cnt = new Map<string, Pt[][]>();
  for (const pl of m.keyPlaces) {
    const q = tri(...pl);
    for (const e of [[q[0], q[1]], [q[1], q[2]], [q[2], q[0]]]) { const k = e.map(id).sort().join('|'); cnt.set(k, [...(cnt.get(k) || []), e]); }
  }
  cnt.forEach(es => {
    if (es.length !== 1) return;
    const [[x1, y1], [x2, y2]] = es[0].map(P);
    gKey.append(S('line', { x1, y1, x2, y2, stroke: '#000', 'stroke-width': FS * 0.34, 'stroke-linecap': 'round' }));
  });

  // 4. the tritone: broad red band along vii° (ii° in minor), rings on its ends, a label below
  const cp = m.tritone.chain.map(P), v7 = m.tritone.row;
  gTt.append(S('polyline', { points: cp.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e53e3e', 'stroke-opacity': 0.32,
    'stroke-width': FS * 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  const lx = cp[2][0] + 0.48, ly = cp[2][1] + 0.5;
  ([[m.tritone.chord, 0, FS, 700, '#111827'], [`tritone ${m.tritone.ends[0]}–${m.tritone.ends[1]}`, 1, FS * 0.72, 700, '#c53030'],
    [`${v7.vl} | ${v7.td12.toFixed(1)}`, 2, FS * 0.68, 500, '#111827']] as const).forEach(([txt, i, f, w, col]) =>
    gTt.append(S('text', { x: lx, y: ly + FS * (i * 0.95 - 0.2), 'font-size': f, 'font-weight': w, fill: col }, txt)));

  // 5. notes: white circle (or coloured), name (degree) per name, VL | TD from the home root
  for (const n of m.notes) {
    const [x, y] = P([n.a, n.b]), on = n.used, g = S('g', { class: 'note' });
    const paint = enc.note_colour && on;
    let fillN = '#fff';
    if (paint) {
      fillN = colourOf(n.vl, n.td12, enc);
      g.append(S('circle', { cx: x, cy: y, r: NR, fill: fillN, stroke: '#fff', 'stroke-width': NR * 0.08 }));
      const lv = level(n.vl, n.td12, enc);
      if (lv) g.append(S('circle', { cx: x, cy: y, r: NR, fill: pat(lv, fillN), 'pointer-events': 'none' }));
    } else g.append(S('circle', { cx: x, cy: y, r: NR, fill: '#fff', stroke: on ? '#a0aec0' : '#d5dbe3', 'stroke-width': NR * 0.06 }));
    const ink = paint ? (relLum(fillN) < 0.3 ? '#ffffff' : '#111827') : on ? '#1a202c' : '#a0aec0';
    const mute = paint ? ink : on ? '#52514e' : '#b8c2d0';
    if (n.root) g.append(S('text', { x, y: y - NR * 1.08, 'font-size': FS * 1.5, 'text-anchor': 'middle', fill: '#d69e2e',
      stroke: '#fff', 'stroke-width': FS * 0.1, 'paint-order': 'stroke' }, '★'));
    const y0 = n.names.length === 1 ? -0.12 : -0.36;
    n.names.forEach((ln, i) => g.append(S('text', { x, y: y + NR * (y0 + i * 0.4), 'font-size': FS * 0.58, 'font-weight': 600, fill: ink, 'text-anchor': 'middle' }, ln)));
    g.append(S('text', { x, y: y + NR * (n.names.length === 1 ? 0.36 : 0.56), 'font-size': FS * 0.48, fill: mute, 'text-anchor': 'middle' },
      `${n.vl} | ${n.td12.toFixed(1)}`));
    if (n.tritoneEnd) g.append(S('circle', { cx: x, cy: y, r: NR * 1.14, fill: 'none', stroke: '#e53e3e', 'stroke-width': NR * 0.16 }));
    g.addEventListener('click', () => ev.note(n));
    gNotes.append(g);
  }

  // bounds, as in the reference's viewBox
  const xs = m.notes.map(n => P([n.a, n.b])[0]), ys = m.notes.map(n => P([n.a, n.b])[1]);
  const minx = Math.min(...xs) - 0.5, miny = Math.min(...ys) - 0.5;
  const box: [number, number, number, number] = [minx, miny, Math.max(...xs) + 1.9 - minx, Math.max(...ys) + 0.95 - miny];

  // arrow marker for the TD walk
  const defs = svg.querySelector('defs')!;
  const mk = S('marker', { id: 'arr', viewBox: '0 0 10 10', refX: 8.5, refY: 5, markerWidth: 3.2, markerHeight: 3.2, orient: 'auto-start-reverse' });
  mk.append(S('path', { d: 'M0,0 L10,5 L0,10 z', fill: '#111827' }));
  defs.append(mk);

  const X: Pt[] = chord(...home);
  function highlight(row: Row | null) {
    gHl.replaceChildren();
    svg.querySelectorAll('.tri.on').forEach(e => e.classList.remove('on'));
    if (!row) return;
    svg.querySelectorAll(`.tri[data-chord="${row.root}|${row.kind}"]`).forEach(e => e.classList.add('on'));
    for (const t of m.triangles) if (t.row === row)
      gHl.append(S('polygon', { points: pts(tri(...t.place)), fill: 'none', stroke: '#111827', 'stroke-width': FS * 0.22, 'stroke-linejoin': 'round', class: 'hl-ring' }));
    // TD walk: each moving voice, from the home chord's point to where the pure pairing sends it
    const w = td(X, chord(row.root, row.kind as Kind));
    for (const [p, q] of w.pairs) {
      if (p[0] === q[0] && p[1] === q[1]) continue;
      if (!has.has(id(p)) || !has.has(id(q))) continue;
      const [x1, y1] = P(p), [x2, y2] = P(q), L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
      gHl.append(S('line', { x1: x1 + ux * NR * 1.05, y1: y1 + uy * NR * 1.05, x2: x2 - ux * NR * 1.15, y2: y2 - uy * NR * 1.15,
        stroke: '#111827', 'stroke-width': FS * 0.16, 'stroke-linecap': 'round', 'marker-end': 'url(#arr)', class: 'walk' }));
    }
  }
  return { box, highlight };
}
