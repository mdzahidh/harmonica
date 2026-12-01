// The Key Story view, Step 1 (reference/key-story/SPEC.md §4): the two diagrams from Zahid's harmony notes,
// drawn from the data. reference/ is development material: its data files are bundled at build time (the
// single source, never retyped), and the deployed app reads nothing from reference/ at runtime.
// src/core/keyStory.ts turns the data into diagram items; this file only lays them out and draws them.
import majorJson from '../../reference/key-story/data/major.json';
import minorJson from '../../reference/key-story/data/minor.json';
import themeJson from '../../reference/key-story/data/theme.json';
import { majorDiagram, minorDiagram, type MajorData, type MinorData, type Theme, type RoleName, type MajorDiagram, type MinorDiagram } from '../core/keyStory';
import { H, S } from './svg';

const major = majorJson as unknown as MajorData, minor = minorJson as unknown as MinorData, theme = themeJson as unknown as Theme;

type Attrs = Record<string, string | number>;
/** a·t + b·(1−t), for two #rrggbb colours */
const mix = (a: string, b: string, t: number) => '#' + [1, 3, 5].map(i =>
  Math.round(parseInt(a.slice(i, i + 2), 16) * t + parseInt(b.slice(i, i + 2), 16) * (1 - t)).toString(16).padStart(2, '0')).join('');
const W = 960;
/** a point on the cubic Bézier [x0 y0 x1 y1 x2 y2 x3 y3] */
const bezier = (P: number[], t: number) => [0, 1].map(k => {
  const u = 1 - t;
  return u * u * u * P[k] + 3 * u * u * t * P[2 + k] + 3 * u * t * t * P[4 + k] + t * t * t * P[6 + k];
});
const g = (attrs: Attrs, ...kids: SVGElement[]) => { const e = S('g', attrs); e.append(...kids); return e; };

/** shared drawing kit for one diagram: the theme's colours, text with a halo so it stays legible over lines */
function kit(theme: Theme, svg: SVGSVGElement) {
  const role = (r: RoleName) => theme.roles[r];
  const text = (x: number, y: number, s: string, a: Attrs = {}) =>
    S('text', { x, y, fill: theme.text, 'font-size': 13, ...a }, s);
  const halo = (x: number, y: number, s: string, a: Attrs = {}) =>
    text(x, y, s, { stroke: theme.background, 'stroke-width': 5, 'stroke-linejoin': 'round', 'paint-order': 'stroke', ...a });
  /** split a long line at word breaks to fit `width` (an estimate: 0.53 em a character) */
  const wrap = (s: string, size: number, width: number) => {
    const max = Math.floor(width / (size * 0.53)), out: string[] = [];
    let line = '';
    for (const w of s.split(' ')) { if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; }
    return [...out, line];
  };
  const markers = new Map<string, string>();
  const defs = S('defs');
  svg.append(defs);
  /** one arrowhead per colour, filled in the arrow's own colour */
  const head = (color: string) => {
    if (!markers.has(color)) {
      const id = `ks${svg.dataset.k}-${markers.size}`;
      const m = S('marker', { id, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' });
      m.append(S('path', { d: 'M0 0 L10 5 L0 10 z', fill: color }));
      defs.append(m); markers.set(color, id);
    }
    return `url(#${markers.get(color)})`;
  };
  const arrow = (d: string, color: string, width = 1.7) => S('path', { d, fill: 'none', stroke: color, 'stroke-width': width, 'marker-end': head(color) });
  const heading = (y: number, { title: h, subtitle: sub }: { title: string; subtitle: string }) => g({},
    text(60, y, h, { 'font-size': 18, 'font-weight': 600 }), text(60, y + 22, sub, { fill: theme.muted }));
  const titles = (title: string, subtitle: string) => g({ 'text-anchor': 'middle' },
    text(W / 2, 52, title, { 'font-size': 27, 'font-weight': 600 }), text(W / 2, 80, subtitle, { 'font-size': 15, fill: theme.muted }));
  return { role, text, halo, wrap, arrow, heading, titles };
}

function frame(k: string, theme: Theme, label: string) {
  const svg = S('svg', { class: 'story-svg', role: 'img', 'aria-label': label });
  svg.dataset.k = k;
  return { svg, finish: (h: number) => {
    svg.setAttribute('viewBox', `0 0 ${W} ${h}`);
    svg.prepend(S('rect', { width: W, height: h, rx: 18, fill: theme.background }));
  } };
}

// ---------------------------------------------------------------- "The Major Scale as a Story"
function drawMajor(m: MajorDiagram, theme: Theme) {
  const { svg, finish } = frame('M', theme, m.title);
  const K = kit(theme, svg), { role, text, halo } = K;
  svg.append(K.titles(m.title, m.subtitle));

  // 1 · the dynasty: a chain of fifths, flat-ward on the left
  svg.append(K.heading(140, m.sections[0]));
  const N = m.dynasty.nodes, cy = 230, x0 = 90, dx = (W - 2 * x0) / (N.length - 1);
  const rad = (n: typeof N[number]) => n.tonic ? 34 : n.chordRoot ? 31 : 27;
  N.forEach((n, i) => {
    const x = x0 + i * dx;
    if (i + 1 < N.length) {
      const x2 = x0 + (i + 1) * dx;
      svg.append(K.arrow(`M ${x + rad(n) + 1} ${cy} H ${x2 - rad(N[i + 1]) - 3}`, theme.muted, 1.6),
        text((x + x2) / 2, cy - 10, m.dynasty.step, { 'font-size': 11, fill: theme.muted, 'text-anchor': 'middle' }));
    }
    const c = role(n.role), labelFill = n.chordRoot ? c.text : theme.muted;
    svg.append(S('circle', { cx: x, cy, r: rad(n), fill: c.fill, stroke: c.stroke, 'stroke-width': n.tonic ? 3 : n.chordRoot ? 2.5 : 2 }),
      text(x, cy + 8, n.name, { 'font-size': n.tonic ? 24 : n.chordRoot ? 22 : 20, 'font-weight': n.tonic ? 700 : n.chordRoot ? 600 : 400, fill: c.text, 'text-anchor': 'middle' }),
      text(x, cy + 58, n.label, { 'font-size': 12, fill: labelFill, 'font-weight': n.tonic ? 600 : 400, 'text-anchor': 'middle' }));
    if (n.note) svg.append(text(x, cy + 74, n.note, { 'font-size': 12, fill: labelFill, 'text-anchor': 'middle' }));
  });
  svg.append(text(60, 345, m.dynasty.flatward.text, { 'font-size': 12.5, fill: role(m.dynasty.flatward.role).text }),
    text(W - 60, 345, m.dynasty.sharpward.text, { 'font-size': 12.5, fill: role(m.dynasty.sharpward.role).text, 'text-anchor': 'end' }));
  let y = 372;
  K.wrap(`* ${m.dynasty.footnote}`, 11.5, W - 120).forEach(l => { svg.append(text(60, y, l, { 'font-size': 11.5, fill: '#6d7480' })); y += 16; });

  // 2 · the gravity map: three triad boxes, each note in its own box, ghosts dashed in a box they also live in
  const top = y + 52;
  svg.append(K.heading(top, m.sections[1]));
  const by = top + 120, bh = 160, bw = 256, gap = 48, bx0 = (W - 3 * bw - 2 * gap) / 2, ny = by + 110;
  const slot = [60, 138, 216], at = new Map<string, number>();    // a note's own circle, for the pull arrows
  // layers: boxes, then the pull arrows, then notes and box titles over them
  const boxLayer = S('g'), arrowLayer = S('g'), noteLayer = S('g');
  svg.append(boxLayer, arrowLayer, noteLayer);
  m.boxes.forEach((b, i) => {
    const x = bx0 + i * (bw + gap), c = role(b.role), home = b.role === 'home';
    // a box is a shade darker than the notes it holds; its titles carry a halo in that shade, over the arrows
    const fill = mix(c.fill, theme.background, 0.55), boxHalo = { stroke: fill, 'stroke-width': 5, 'stroke-linejoin': 'round', 'paint-order': 'stroke' };
    boxLayer.append(S('rect', { x, y: by, width: bw, height: bh, rx: 14, fill, stroke: c.stroke, 'stroke-width': home ? 2.4 : 1.8 }));
    noteLayer.append(text(x + bw / 2, by + 30, b.label, { 'font-size': 15, 'font-weight': 600, fill: c.text, 'text-anchor': 'middle', ...boxHalo }),
      text(x + bw / 2, by + 49, b.caption, { 'font-size': 11.5, fill: mix(c.text, fill, 0.8), 'text-anchor': 'middle', ...boxHalo }));
    b.members.forEach((n, j) => {
      const nx = x + slot[j], nc = role(n.role);
      if (!n.ghost) at.set(n.name, nx);
      noteLayer.append(n.ghost
        ? S('circle', { cx: nx, cy: ny, r: 24, fill: 'none', stroke: nc.stroke, 'stroke-width': 1.8, 'stroke-dasharray': '4 4' })
        : S('circle', { cx: nx, cy: ny, r: home ? 27 : 26, fill: nc.fill, stroke: nc.stroke, 'stroke-width': home ? 2.6 : 2.2 }),
      text(nx, ny + 8, n.name, { 'font-size': n.ghost ? 17 : 19, 'font-weight': n.ghost ? 400 : home ? 700 : 600, fill: nc.text, opacity: n.ghost ? 0.85 : 1, 'text-anchor': 'middle' }),
      text(nx, ny + 41, n.caption, { 'font-size': 11, fill: '#6d7480', 'text-anchor': 'middle' }));
    });
  });
  // the pulls: the strongest arcs over the boxes, the rest under them. Under: the pull whose note sits nearest
  // home hugs the boxes, and an arc that overlaps a shallower one (ignoring the ends, where they meet at home)
  // drops a level, so each label sits under its own arc on clear ground.
  const centre = (box: number) => bx0 + box * (bw + gap) + bw / 2;
  const span = (p: typeof m.pulls[number]) => { const a = at.get(p.from)!, b = at.get(p.to)!; return [Math.min(a, b) + 90, Math.max(a, b) - 90]; };
  const levels = new Map<typeof m.pulls[number], number>();
  m.pulls.filter(p => !p.strongest)
    .sort((a, b) => Math.abs(at.get(a.from)! - centre(a.toBox)) - Math.abs(at.get(b.from)! - centre(b.toBox)))
    .forEach(p => {
      const [l, r] = span(p);
      let lvl = 0;
      while ([...levels].some(([q, k]) => k === lvl && span(q)[0] < r && l < span(q)[1])) lvl++;
      levels.set(p, lvl);
    });
  const y1 = ny + 28, depth = (lvl: number) => y1 + 70 + 52 * lvl, apex = (lvl: number) => 0.25 * y1 + 0.75 * depth(lvl);
  for (const p of m.pulls) {
    const x1 = at.get(p.from)!, x2 = at.get(p.to)!, dir = Math.sign(x2 - x1);
    if (p.strongest) {
      const t = ny - 29, c = by - 80, top = 0.25 * t + 0.75 * c;
      arrowLayer.append(K.arrow(`M ${x1 + dir * 4} ${t} C ${x1 + dir * 100} ${c}, ${x2 - dir * 100} ${c}, ${x2 - dir * 4} ${t - 2}`, p.color, 2.2));
      svg.append(halo((x1 + x2) / 2, top - 10, p.label, { 'font-size': 13, fill: p.color, 'text-anchor': 'middle' }));
    } else {
      const lvl = levels.get(p)!, P = [x1 + dir * 8, y1, x1 + dir * 90, depth(lvl), x2 - dir * 90, depth(lvl), x2 - dir * 6, y1 - 2];
      arrowLayer.append(K.arrow(`M ${P[0]} ${P[1]} C ${P[2]} ${P[3]}, ${P[4]} ${P[5]}, ${P[6]} ${P[7]}`, p.color, 1.6));
      // the label under its arc, a little toward the pull's own note, clear of the arcs that cross near home
      const [lx, ly] = bezier(P, 0.4);
      svg.append(halo(lx, ly + 18, p.label, { 'font-size': 12.5, fill: p.color, 'text-anchor': 'middle' }));
    }
  }

  // the moral and the legend
  y = apex(Math.max(0, ...levels.values())) + 70;
  svg.append(S('rect', { x: 60, y, width: W - 120, height: 2, fill: '#33383f' }),
    text(W / 2, y + 45, m.narrative[0], { 'font-size': 15, 'font-weight': 600, 'text-anchor': 'middle' }),
    text(W / 2, y + 70, m.narrative[1], { 'font-size': 13.5, fill: theme.muted, 'text-anchor': 'middle' }));
  y += 130;
  m.legend.forEach((l, i) => {
    const c = role(l.role);
    svg.append(S('circle', { cx: 80, cy: y + 30 * i, r: 9, fill: c.fill, stroke: c.stroke, 'stroke-width': 2 }),
      text(100, y + 30 * i + 4, l.label, { 'font-size': 12, fill: theme.muted }));
  });
  // right column: what a ghost and the gold arrow mean, then the archetype
  let ry = y;
  svg.append(S('circle', { cx: 530, cy: ry, r: 9, fill: 'none', stroke: role(m.ghostRole).stroke, 'stroke-width': 1.6, 'stroke-dasharray': '3 3' }));
  for (const g of m.ghostNotes) { svg.append(text(550, ry + 4, g, { 'font-size': 12, fill: theme.muted })); ry += 18; }
  ry += 12;
  svg.append(S('path', { d: `M 520 ${ry} H 540`, stroke: theme.arrows.strongest.color, 'stroke-width': 2.2 }),
    text(550, ry + 4, m.strongestMeaning, { 'font-size': 12, fill: theme.arrows.strongest.color }),
    text(530, ry + 34, m.narrative[2], { 'font-size': 12, fill: theme.muted }));
  y = Math.max(y + 60, ry + 34);
  finish(y + 36);
  return svg;
}

// ---------------------------------------------------------------- "A Minor — the home that leans"
function drawMinor(m: MinorDiagram, theme: Theme) {
  const { svg, finish } = frame('m', theme, m.title);
  const K = kit(theme, svg), { role, text } = K, R = m.rootless;
  svg.append(K.titles(m.title, m.subtitle));

  // 1 · the rootless Fmaj7: the four notes, the absent root dashed, a bracket over the chord and under the triad
  svg.append(K.heading(142, m.sections[0]));
  const cy = 268, xs = R.chord.map((_, i) => 180 + i * 168), parent = role('parent'), home = role('home');
  const bracket = (x1: number, x2: number, y: number, tick: number, color: string) =>
    S('path', { d: `M ${x1} ${y + tick} V ${y} H ${x2} V ${y + tick}`, fill: 'none', stroke: color, 'stroke-width': 1.4 });
  svg.append(bracket(xs[0] - 30, xs.at(-1)! + 34, 206, 12, parent.stroke),
    text((xs[0] + xs.at(-1)!) / 2, 197, R.bracketLabel, { 'font-size': 13.5, fill: parent.text, 'text-anchor': 'middle' }));
  const triadX = R.chord.map((n, i) => n === R.absent ? null : xs[i]).filter((x): x is number => x !== null);
  svg.append(bracket(triadX[0] - 34, triadX.at(-1)! + 34, 322, -12, home.stroke),
    text((triadX[0] + triadX.at(-1)!) / 2, 342, R.removedLabel, { 'font-size': 13.5, fill: home.text, 'text-anchor': 'middle' }));
  R.chord.forEach((n, i) => {
    const absent = n === R.absent, c = absent ? parent : home;
    svg.append(absent
      ? S('circle', { cx: xs[i], cy, r: 34, fill: 'none', stroke: c.stroke, 'stroke-width': 2, 'stroke-dasharray': '5 4' })
      : S('circle', { cx: xs[i], cy, r: 34, fill: c.fill, stroke: c.stroke, 'stroke-width': 2.6 }),
    text(xs[i], cy + 9, n, { 'font-size': 22, 'font-weight': absent ? 400 : 700, fill: c.text, 'text-anchor': 'middle' }),
    text(xs[i], 378, R.roles[i], { 'font-size': 11.5, fill: theme.muted, 'text-anchor': 'middle' }));
  });
  const stack = text(W / 2, 416, 'stack ratio ', { 'font-size': 13.5, 'text-anchor': 'middle' });
  stack.append(S('tspan', { 'font-weight': 600 }, R.stack.join(' : ')),
    document.createTextNode(` → common fundamental = A ÷ ${+R.divisor.toFixed(3)} = ${+R.rootHz.toFixed(2)} Hz = `),
    S('tspan', { fill: parent.text, 'font-weight': 600 }, R.rootName));
  svg.append(stack, text(W / 2, 438, R.caption, { 'font-size': 12.5, fill: theme.muted, 'text-anchor': 'middle' }));

  // 2 · the worlds: home in the middle, the ways in beside it, the ways out below
  svg.append(K.heading(500, m.sections[1]));
  const bw = 230, bh = 100, rows = [640, 872], pos = new Map<string, { x: number; y: number }>();
  for (const row of [0, 1] as const) {
    const ws = m.worlds.filter(w => w.row === row), step = row ? 400 : 340;
    ws.forEach((w, i) => pos.set(w.id, { x: W / 2 + (i - (ws.length - 1) / 2) * step - bw / 2, y: rows[row] }));
  }
  const arrows = S('g');
  svg.append(arrows);
  for (const w of m.worlds) {
    const p = pos.get(w.id)!, c = role(w.role), home = w.id === 'i', mid = p.x + bw / 2;
    svg.append(S('rect', { x: p.x, y: p.y, width: bw, height: bh, rx: 14, fill: c.fill, stroke: c.stroke, 'stroke-width': home ? 2.6 : 1.8 }),
      text(mid, p.y + 32, w.label, { 'font-size': 13, 'font-weight': 600, fill: c.text, 'text-anchor': 'middle' }),
      text(mid, p.y + 62, w.notes.join(' · '), { 'font-size': 17, 'font-weight': home ? 600 : 400, fill: c.text, 'text-anchor': 'middle' }),
      text(mid, p.y + 84, w.caption, { 'font-size': 11, fill: c.text, opacity: 0.8, 'text-anchor': 'middle' }));
  }
  for (const e of m.exits) {
    const a = pos.get(e.from)!, b = pos.get(e.to)!;
    if (a.y === b.y) {                                       // side by side: straight across, label above, caption below
      const right = b.x > a.x, x1 = right ? a.x + bw + 8 : a.x - 8, x2 = right ? b.x - 10 : b.x + bw + 10, ym = a.y + bh / 2;
      arrows.append(K.arrow(`M ${x1} ${ym} H ${x2}`, e.color, e.color === theme.muted ? 1.7 : 2.2));
      svg.append(text((x1 + x2) / 2, ym - 18, e.label, { 'font-size': 12.5, fill: e.labelColor, 'text-anchor': 'middle' }),
        text((x1 + x2) / 2, ym + 30, e.caption, { 'font-size': 11.5, fill: e.labelColor, 'text-anchor': 'middle' }));
    } else {                                                 // down a row: a curve from home's bottom to the world's top
      const left = b.x < a.x, x1 = a.x + bw / 2 + (left ? -60 : 68), x2 = b.x + bw / 2 + (left ? 16 : -28), y1 = a.y + bh + 4, y2 = b.y;
      arrows.append(K.arrow(`M ${x1} ${y1} C ${x1 - (left ? 40 : -40)} ${y1 + 56}, ${x2 + (left ? 34 : -30)} ${y2 - 42}, ${x2} ${y2}`, e.color, 2.2));
      const lx = left ? x2 - 12 : x2 + 48, anchor = left ? 'end' : 'start', ly = (y1 + y2) / 2 + 2;
      svg.append(text(lx, ly, e.label, { 'font-size': 12.5, fill: e.labelColor, 'text-anchor': anchor }),
        text(lx, ly + 20, e.caption, { 'font-size': 11.5, fill: theme.muted, 'text-anchor': anchor }));
    }
  }

  // the moral
  let y = rows[1] + bh + 40;
  svg.append(S('rect', { x: 60, y, width: W - 120, height: 2, fill: '#33383f' }));
  y += 40;
  m.narrative.forEach((l, i) => {
    for (const s of K.wrap(l, i ? 12.5 : 14.5, W - 100)) {
      svg.append(text(W / 2, y, s, { 'font-size': i ? 12.5 : 14.5, 'font-weight': i ? 400 : 600, fill: i === 0 ? theme.text : i === m.narrative.length - 1 ? '#6d7480' : theme.muted, 'text-anchor': 'middle' }));
      y += i ? 24 : 28;
    }
  });
  finish(y + 12);
  return svg;
}

// ---------------------------------------------------------------- the view
export function renderStory(host: HTMLElement) {
  if (host.dataset.drawn) return;
  host.dataset.drawn = '1';
  host.replaceChildren(
    H('figure', { class: 'story-card' }, drawMajor(majorDiagram(major, theme), theme)),
    H('figure', { class: 'story-card' }, drawMinor(minorDiagram(minor, theme), theme)));
}
