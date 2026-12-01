// Draws the neighborhood map (SPEC §6) from the core's MapModel. Same layers, sizes and inks as
// neighbourMap() in reference/book_widgets.js. A click on a chord is reported; select() then draws the
// chord's outline, the P/R/L badge on each edge and its dominant's tritone resolving into it.
import { fret, tri, xy, type Pt, type TriKind } from '../core/cd';
import { colourOf, inkOf, level, relLum, type Encoding } from '../core/colour';
import type { MapModel, MapTriangle } from '../core/map';
import { S } from './svg';

/** what is drawn on top of the bare lattice; each is a show/hide layer */
export interface Layers {
  scale: boolean;      // the key's outline, continued along its tritone
  tritone: boolean;    // the red band on the key's diminished chord, rings on its ends
  vl: boolean;         // melodic distance (frets) in the labels
  td: boolean;         // harmonic distance (TD₁₂) in the labels
  color: 'off' | 'td' | 'vl';
}
export const BARE_FILL = '#f1f3f6';
/** the distance line under a chord or note name: "VL | TD", one of them, or nothing */
export const distText = (vl: number, td: number, L: Layers) =>
  [L.vl ? String(vl) : '', L.td ? td.toFixed(1) : ''].filter(Boolean).join(' | ');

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

/** what a selected chord shows on the map, in lattice points (the view finds the nearest drawn copies) */
export interface Selection {
  place: [TriKind, number, number];
  edges: { edge: [Pt, Pt]; label: string; go(): void }[];
  /** the dominant's tritone: each end and the chord note it resolves to */
  tritone: { from: number; to: Pt }[];
}
/** the blues view: the three fundamentals' dominant 7ths, and the minor pentatonic as a layer */
export interface BluesOverlay {
  chords: { root: Pt; name: string; numeral: string; current: boolean }[];
  /** the pentatonic's points: the runs of fifths to band (fundamentals, and the ♭7s) */
  pentatonic: Pt[][] | null;
  /** the major pentatonic's points, as runs of fifths (the I and V's 5ths; the IV and I's 3rds) */
  major: Pt[][] | null;
  /** the lead over the current chord: each pentatonic point's harmonic number, or X */
  lead: { pt: Pt; label: string; fit: boolean }[] | null;
}
export interface MapHandle {
  /** the content's bounds in lattice units (x, y, w, h) */
  box: [number, number, number, number];
  select(s: Selection | null): void;
  blues(b: BluesOverlay | null): void;
}

export function renderMap(svg: SVGSVGElement, m: MapModel, enc: Encoding, L: Layers, onPick: (t: MapTriangle) => void): MapHandle {
  svg.replaceChildren();
  const pat = patternDefs(svg, 0.17);
  const root = S('g'), layer = (cls: string) => { const g = S('g', { class: cls }); root.append(g); return g; };
  const gTris = layer('tris'), gEdges = layer('edges'), gKey = layer('key'), gTt = layer('tritone'), gBluesBase = layer('blues-base'),
    gSel = layer('sel'), gNotes = layer('notes'), gBadge = layer('badges'), gBlues = layer('blues');
  gBluesBase.setAttribute('pointer-events', 'none'); gBlues.setAttribute('pointer-events', 'none');
  svg.append(root);
  const has = new Set(m.notes.map(n => id([n.a, n.b])));

  // 1. triangles: fill, dots, star, name, VL | TD, then the fade overlay for copies outside the tile
  for (const t of m.triangles) {
    const r = t.row, q = tri(...t.place), c = q.map(P);
    const cx = (c[0][0] + c[1][0] + c[2][0]) / 3, cy = (c[0][1] + c[1][1] + c[2][1]) / 3;
    const g = S('g', { class: 'tri' });
    g.addEventListener('click', () => onPick(t));
    const v = t.home ? 0 : r.vl, d = t.home ? 0 : r.td12, on = L.color !== 'off';
    const fill = on ? colourOf(v, d, enc) : BARE_FILL, lv = on ? level(v, d, enc) : 0;
    g.append(S('polygon', { points: pts(q), fill, class: 'fill' }));
    if (lv) g.append(S('polygon', { points: pts(q), fill: pat(lv, fill), 'pointer-events': 'none' }));
    const lab = { fill: inkOf(fill).startsWith('rgba(255') ? '#ffffff' : '#111827', 'text-anchor': 'middle' };
    if (t.star) g.append(S('text', { x: cx, y: cy - FS * 1.1, 'font-size': FS * 1.4, 'text-anchor': 'middle', fill: '#d69e2e' }, '★'));
    const cn = t.names.join(' / ');
    const txt = cn + (t.numeral ? ` (${t.numeral})` : '');
    // the reference's size, shrunk only when the name would spill out of the triangle (≈ 1.0 wide at the centroid)
    const fsName = Math.min(cn.includes('/') ? FS * 0.85 : FS, 1.0 / (0.62 * [...txt].length));
    const dist = t.home ? 'home' : distText(r.vl, r.td12, L), dy = (L.vl || L.td) ? 0 : FS * 0.35;
    g.append(S('text', { x: cx, y: cy + dy, 'font-size': fsName, 'font-weight': 700, ...lab }, txt));
    if (L.vl || L.td) g.append(S('text', { x: cx, y: cy + FS * 0.95, 'font-size': FS * 0.68, 'font-weight': 500, ...lab }, dist));
    if (t.faded) g.append(S('polygon', { points: pts(q), fill: '#fff', 'fill-opacity': 0.8, 'pointer-events': 'none' }));   // repeats, there for continuity: well back
    gTris.append(g);
  }

  // 2. every lattice edge in the window: → (5th / 4th) and ↗ (major 3rd / minor 6th) solid,
  //    ↘ (minor 3rd / major 6th) dotted: round dots, as wide as a bold line is thick, so they read at any zoom
  for (const n of m.notes) for (const [da, db, dot] of [[1, 0, 0], [0, 1, 0], [1, -1, 1]]) {
    if (!has.has(id([n.a + da, n.b + db]))) continue;
    const [x1, y1] = P([n.a, n.b]), [x2, y2] = P([n.a + da, n.b + db]);
    // the solid edges are hairlines a fixed 1.3 screen px wide: in map units they fell under a pixel when
    // zoomed out or on a phone, and faded or vanished (Safari drops them sooner)
    gEdges.append(S('line', { x1, y1, x2, y2, stroke: '#2d3748', 'stroke-opacity': 0.8, 'stroke-linecap': 'round',
      ...(dot ? { 'stroke-width': FS * 0.18, 'stroke-dasharray': `0 ${FS * 0.45}` } : { 'stroke-width': 1.3, 'vector-effect': 'non-scaling-stroke' }) }));
  }

  // 3. the key outline: edges that belong to exactly one key triangle, continued along the tritone's
  //    minor thirds where they leave the strip (B–D lies on it; D–F runs out to the F beyond)
  //    The boundary keeps the edge code: its minor thirds are bold dots.
  const cnt = new Map<string, Pt[][]>(), bold = (e: Pt[]) => {
    const [[x1, y1], [x2, y2]] = e.map(P), dot = Math.abs(e[1][0] - e[0][0]) === 1 && e[1][1] - e[0][1] === -(e[1][0] - e[0][0]);
    gKey.append(S('line', { x1, y1, x2, y2, stroke: '#000', 'stroke-width': FS * 0.34, 'stroke-linecap': 'round',
      'stroke-dasharray': dot ? `0 ${FS * 0.8}` : 'none' }));
  };
  for (const pl of m.keyPlaces) {
    const q = tri(...pl);
    for (const e of [[q[0], q[1]], [q[1], q[2]], [q[2], q[0]]]) { const k = e.map(id).sort().join('|'); cnt.set(k, [...(cnt.get(k) || []), e]); }
  }
  const ch = m.tritone.chain;
  if (L.scale) {
    cnt.forEach(es => { if (es.length === 1) bold(es[0]); });
    for (let i = 0; i < ch.length - 1; i++) if (!cnt.has([ch[i], ch[i + 1]].map(id).sort().join('|'))) bold([ch[i], ch[i + 1]]);
  }

  // 4. the tritone: broad red band along vii° (ii° in minor), rings on its ends, a label below
  const cp = ch.map(P), v7 = m.tritone.row;
  if (L.tritone) {
  gTt.append(S('polyline', { points: cp.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e53e3e', 'stroke-opacity': 0.32,
    'stroke-width': FS * 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  const lx = cp[2][0] + 0.48, ly = cp[2][1] + 0.5;
  ([[m.tritone.chord, 0, FS, 700, '#111827'], [`tritone ${m.tritone.ends[0]}–${m.tritone.ends[1]}`, 1, FS * 0.72, 700, '#c53030'],
    [distText(v7.vl, v7.td12, L), 2, FS * 0.68, 500, '#111827']] as const).forEach(([txt, i, f, w, col]) =>
    txt && gTt.append(S('text', { x: lx, y: ly + FS * (i * 0.95 - 0.2), 'font-size': f, 'font-weight': w, fill: col }, txt)));
  }

  // 5. notes: white circle (or colored), name (degree) per name, VL | TD from the home root
  for (const n of m.notes) {
    const [x, y] = P([n.a, n.b]), on = n.used, g = S('g', { 'pointer-events': 'none', 'data-n': id([n.a, n.b]) });
    const paint = L.color !== 'off' && enc.note_colour && on;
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
    const dist = distText(n.vl, n.td12, L), one = n.names.length === 1;
    const y0 = (one ? -0.12 : -0.36) + (dist ? 0 : 0.2);
    n.names.forEach((ln, i) => g.append(S('text', { x, y: y + NR * (y0 + i * 0.4), 'font-size': FS * 0.58, 'font-weight': 600, fill: ink, 'text-anchor': 'middle' }, ln)));
    if (dist) g.append(S('text', { x, y: y + NR * (one ? 0.36 : 0.56), 'font-size': FS * 0.48, fill: mute, 'text-anchor': 'middle' }, dist));
    if (L.tritone && n.tritoneEnd) g.append(S('circle', { cx: x, cy: y, r: NR * 1.14, fill: 'none', stroke: '#e53e3e', 'stroke-width': NR * 0.16 }));
    gNotes.append(g);
  }

  // bounds, as in the reference's viewBox
  const xs = m.notes.map(n => P([n.a, n.b])[0]), ys = m.notes.map(n => P([n.a, n.b])[1]);
  const minx = Math.min(...xs) - 0.5, miny = Math.min(...ys) - 0.5;
  const box: [number, number, number, number] = [minx, miny, Math.max(...xs) + 1.9 - minx, Math.max(...ys) + 0.95 - miny];

  // ---- the selected chord
  const defs = svg.querySelector('defs')!;
  const mk = S('marker', { id: 'arr-tt', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 3.4, markerHeight: 3.4, orient: 'auto' });
  mk.append(S('path', { d: 'M0,0 L10,5 L0,10 z', fill: '#c53030' }));
  defs.append(mk);
  /** the drawn copy of a pitch class nearest to a point */
  const nearest = (pc: number, to: Pt) => {
    const [tx, ty] = P(to);
    return m.notes.filter(n => fret([n.a, n.b]) === pc)
      .map(n => [n.a, n.b] as Pt).sort((u, w) => Math.hypot(P(u)[0] - tx, P(u)[1] - ty) - Math.hypot(P(w)[0] - tx, P(w)[1] - ty))[0];
  };
  function select(sel: Selection | null) {
    gSel.replaceChildren(); gBadge.replaceChildren();
    svg.classList.toggle('selecting', !!sel);
    if (!sel) return;
    const q = tri(...sel.place);
    gSel.append(S('polygon', { points: pts(q), fill: 'none', stroke: '#111827', 'stroke-width': FS * 0.3, 'stroke-linejoin': 'round' }));
    // the dominant's tritone: a dashed line between its ends, an arrow from each into the chord
    const ends = sel.tritone.map(({ from, to }) => ({ a: nearest(from, to), to })).filter(e => e.a);
    if (ends.length === 2) {
      const [p1, p2] = ends.map(e => P(e.a));
      gSel.append(S('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: '#c53030', 'stroke-width': FS * 0.12, 'stroke-dasharray': `${FS * 0.4} ${FS * 0.3}` }));
    }
    for (const e of ends) {
      const [x1, y1] = P(e.a), [x2, y2] = P(e.to), Ln = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / Ln, uy = (y2 - y1) / Ln;
      gSel.append(S('circle', { cx: x1, cy: y1, r: NR * 1.14, fill: 'none', stroke: '#c53030', 'stroke-width': NR * 0.14 }));
      gSel.append(S('line', { x1: x1 + ux * NR * 1.2, y1: y1 + uy * NR * 1.2, x2: x2 - ux * NR * 1.25, y2: y2 - uy * NR * 1.25,
        stroke: '#c53030', 'stroke-width': FS * 0.16, 'stroke-linecap': 'round', 'marker-end': 'url(#arr-tt)' }));
    }
    // a badge on each edge: the move that flips the chord across it
    for (const { edge, label, go } of sel.edges) {
      const [[x1, y1], [x2, y2]] = edge.map(P), cx = (x1 + x2) / 2, cy = (y1 + y2) / 2, r = FS * 0.95;
      const b = S('g', { class: 'badge' });
      b.addEventListener('click', e => { e.stopPropagation(); go(); });
      gBadge.append(b);
      b.append(S('circle', { cx, cy, r, fill: '#111827', stroke: '#fff', 'stroke-width': FS * 0.12 }),
        S('text', { x: cx, y: cy + FS * 0.36, 'font-size': FS * 1.05, 'font-weight': 700, fill: '#fff', 'text-anchor': 'middle', 'pointer-events': 'none' }, label));
    }
  }
  // ---- the blues view
  const PENT = '#2563eb', MAJ = '#db2777';
  function blues(b: BluesOverlay | null) {
    gBluesBase.replaceChildren(); gBlues.replaceChildren();
    if (!b) return;
    // everything but the blues steps back: the lattice, the other chords, and the notes the blues does not use
    const focus = new Set([...b.chords.flatMap(c => { const [a, bb] = c.root; return [c.root, [a, bb + 1], [a + 1, bb], [a + 2, bb - 1]] as Pt[]; }),
      ...(b.pentatonic ?? []).flat(), ...(b.major ?? []).flat()].map(id));
    gTris.setAttribute('opacity', '0.4'); gEdges.setAttribute('opacity', '0.4');
    gNotes.querySelectorAll<SVGGElement>('g[data-n]').forEach(g => { if (!focus.has(g.dataset.n!)) g.setAttribute('opacity', '0.3'); });
    // each chord: its ▲ (harmonics 4 : 5 : 6) and the ♭7 as the dotted minor 3rd out of the 5th, the walk of thirds
    // root ↗ 3rd ↘ 5th ↘ ♭7 (the book's Chapter 4). The 7th harmonic itself has no lattice point.
    const sevens: Pt[] = [];
    for (const c of b.chords) {
      const [a, bb] = c.root, q: Pt[] = [c.root, [a, bb + 1], [a + 1, bb]], sev: Pt = [a + 2, bb - 1];
      const w = FS * (c.current ? 0.42 : 0.26), cp = q.map(P);
      const cx = (cp[0][0] + cp[1][0] + cp[2][0]) / 3, cy = (cp[0][1] + cp[1][1] + cp[2][1]) / 3;
      gBluesBase.append(S('polygon', { points: pts(q), fill: c.current ? '#fde9c8' : '#fdf3e1', stroke: '#111827', 'stroke-width': w, 'stroke-linejoin': 'round' }));
      if (has.has(id(sev))) gBluesBase.append(S('line', { x1: cp[2][0], y1: cp[2][1], x2: P(sev)[0], y2: P(sev)[1], stroke: '#111827',
        'stroke-width': w * 1.5, 'stroke-linecap': 'round', 'stroke-dasharray': `0 ${FS * 0.75}` }));
      if (has.has(id(sev))) sevens.push(sev);
      gBluesBase.append(S('text', { x: cx, y: cy + FS * 0.2, 'font-size': FS * 1.1, 'font-weight': 700, fill: '#111827', 'text-anchor': 'middle' }, c.name),
        S('text', { x: cx, y: cy + FS * 1.05, 'font-size': FS * 0.7, 'font-weight': 600, fill: '#52514e', 'text-anchor': 'middle' }, c.numeral));
    }
    // the ♭7s: a dark ring, as bold as the chord outlines, and a tag
    for (const p of sevens) {
      const [x, y] = P(p);
      gBlues.append(S('circle', { cx: x, cy: y, r: NR * 1.02, fill: 'none', stroke: '#111827', 'stroke-width': FS * 0.26 }),
        S('text', { x: x - NR * 1.05, y: y + NR * 1.25, 'font-size': FS * 0.75, 'font-weight': 700, fill: '#111827', 'text-anchor': 'middle',
          stroke: '#fff', 'stroke-width': FS * 0.18, 'paint-order': 'stroke' }, '♭7'));
    }
    // the pentatonic: a broad blue band along each run of fifths, over the chords' fills
    if (b.pentatonic) for (const run of b.pentatonic) gBluesBase.append(S('polyline', { points: run.map(p => P(p).join(',')).join(' '), fill: 'none',
      stroke: PENT, 'stroke-opacity': 0.2, 'stroke-width': FS * 1.7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
    // the pentatonic's notes: a blue ring on each, over the note circle
    if (b.pentatonic) for (const p of new Set(b.pentatonic.flat().map(id))) {
      const [x, y] = P(p.split(',').map(Number) as Pt);
      gBlues.append(S('circle', { cx: x, cy: y, r: NR * 1.2, fill: 'none', stroke: PENT, 'stroke-width': NR * 0.11 }));
    }
    // the major pentatonic: the same, in pink, its ring just outside the blue one (A and E are in both)
    if (b.major) for (const run of b.major) gBluesBase.append(S('polyline', { points: run.map(p => P(p).join(',')).join(' '), fill: 'none',
      stroke: MAJ, 'stroke-opacity': 0.16, 'stroke-width': FS * 1.7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
    if (b.major) for (const p of new Set(b.major.flat().map(id))) {
      const [x, y] = P(p.split(',').map(Number) as Pt);
      gBlues.append(S('circle', { cx: x, cy: y, r: NR * 1.36, fill: 'none', stroke: MAJ, 'stroke-width': NR * 0.11 }));
    }
    // the lead: a badge on each pentatonic note, its harmonic number over the current chord (green) or X (orange)
    if (b.lead) for (const n of b.lead) {
      const [x, y] = P(n.pt), bx = x + NR * 0.8, by = y - NR * 0.8, col = n.fit ? '#15803d' : '#c2410c';
      gBlues.append(S('circle', { cx: bx, cy: by, r: NR * 0.4, fill: col, stroke: '#fff', 'stroke-width': NR * 0.06 }),
        S('text', { x: bx, y: by + NR * 0.15, 'font-size': NR * 0.46, 'font-weight': 700, fill: '#fff', 'text-anchor': 'middle' }, n.label));
    }
  }
  return { box, select, blues };
}
