// The chord's triads (under the right panel): it follows whatever chord is shown (picked on the map, typed in the
// toolbar, a chord row in the note panel, a move in the panel). The chord's triads in close position on each
// string set, those outside the key's picked box faded. Advanced adds the chord scale in the key (avoid notes
// marked) and the key's triads over the root. The chord in the picked box itself is drawn on the neck under the
// map (chordInBox), beside the scale. The theory is in chordScale.ts and voicings.ts; this file only draws.
// Also the panel for a chord typed in the toolbar.
import { mod, type Pt } from '../core/cd';
import { chordScale, triadsOver, type OverTriad } from './chordScale';
import { latticeOf, type TypedChord } from './chordText';
import { info } from './info';
import { glyph } from './notePanel';
import { band, boxIndex, FW_NARROW as FW, fx, N, neckFrame, pcAt, STRING_NAMES, X0 } from './neck';
import { H, S } from './svg';
import { pcOf, pretty } from './theory';
import type { Key } from './transitions';
import { boxes, boxVoicings, closeTriads, fretString, handMove, inBox, triadOver, TUNING, type Box, type NeckTriad, type Voicing } from './voicings';

type Shape = { name: string; root: number; shape: Pt[] };
export interface ShapeEvents { chord(c: Shape | null): void }

const icon = (d: string) => {
  const s = S('svg', { viewBox: '0 0 16 16', width: 16, height: 16, 'aria-hidden': 'true' });
  s.append(S('path', { d, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  return s;
};
const warnIcon = () => {
  const s = S('svg', { viewBox: '0 0 16 16', width: 14, height: 14, 'aria-hidden': 'true' });
  s.append(S('path', { d: 'M8 1.8 L15 14.2 H1 Z', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.6, 'stroke-linejoin': 'round' }),
    S('path', { d: 'M8 6.2 V9.6 M8 11.9 V12', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round' }));
  return s;
};

// ---------------------------------------------------------------- what the card remembers
type Mode = 'simple' | 'advanced';
const load = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const keep = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* no storage */ } };
let mode: Mode = load('harmonica-card-mode') === 'advanced' ? 'advanced' : 'simple';
interface Shown { id: string; name: string; pcs: number[]; bass: number }
let current: Shown | null = null, previous: Shown | null = null;

/** the chord's pitch classes, its bass, and what a guitarist may leave out (the 5th of a four-note chord, the 9 of a 13th) */
function parts(c: TypedChord) {
  const r = pcOf(c.root), pcs = [...new Set(c.notes.map(pcOf))], rel = pcs.map(p => mod(p - r, 12));
  const optional = pcs.length >= 4 && rel.includes(7) ? [mod(r + 7, 12)] : [];
  if (rel.includes(9) && rel.includes(10) && rel.includes(2) && pcs.length >= 6) optional.push(mod(r + 2, 12));
  return { pcs, bass: c.bass ? pcOf(c.bass) : r, optional };
}

// ---------------------------------------------------------------- a chord diagram
/** a vertical chord chart: strings low E to high E left to right, the nut (or the first fret's number) on top,
 *  x and o above the strings, each dot named by its part of the chord, the root filled; `hl` marks the notes of
 *  an upper triad */
function diagram(v: Voicing, labelOf: (midi: number) => string, rootPc: number, hl?: (midi: number) => boolean) {
  const fr = v.frets.filter((f): f is number => f !== null && f > 0);
  const hi = fr.length ? Math.max(...fr) : 0, lo = fr.length ? Math.min(...fr) : 1;
  const start = hi <= 4 ? 1 : lo, rows = Math.max(4, hi - start + 1);
  const X0 = 24, DX = 16, Y0 = 22, DY = 18, W = X0 + DX * 5 + 12, Ht = Y0 + DY * rows + 6;
  const svg = S('svg', { class: 'fd', width: W, height: Ht, viewBox: `0 0 ${W} ${Ht}`, 'aria-hidden': 'true' });
  for (let s = 0; s < 6; s++) svg.append(S('line', { x1: X0 + s * DX, y1: Y0, x2: X0 + s * DX, y2: Y0 + DY * rows, class: 'fd-str' }));
  for (let r = 0; r <= rows; r++) svg.append(S('line', { x1: X0, y1: Y0 + r * DY, x2: X0 + 5 * DX, y2: Y0 + r * DY, class: r === 0 && start === 1 ? 'fd-nut' : 'fd-fret' }));
  if (start > 1) svg.append(S('text', { x: X0 - 12, y: Y0 + DY * 0.5 + 4, class: 'fd-pos', 'text-anchor': 'end' }, `${start}`));
  if (v.barre !== null) {
    const ss = v.frets.map((f, s) => [f, s] as const).filter(([f]) => f !== null);
    const from = ss.find(([f]) => f === v.barre)![1], to = ss[ss.length - 1][1], y = Y0 + (v.barre - start + 0.5) * DY;
    svg.append(S('line', { x1: X0 + from * DX, y1: y, x2: X0 + to * DX, y2: y, class: 'fd-barre' }));
  }
  let k = 0;
  v.frets.forEach((f, s) => {
    const x = X0 + s * DX;
    if (f === null) { svg.append(S('path', { d: `M${x - 4} ${Y0 - 14}l8 8M${x + 4} ${Y0 - 14}l-8 8`, class: 'fd-x' })); return; }
    const midi = v.midi[k++], cls = mod(midi, 12) === rootPc ? ' fd-root' : hl?.(midi) ? ' fd-hl' : '';
    if (f === 0) { svg.append(S('circle', { cx: x, cy: Y0 - 10, r: 4.6, class: 'fd-open' + cls })); return; }
    const y = Y0 + (f - start + 0.5) * DY;
    svg.append(S('circle', { cx: x, cy: y, r: 7.6, class: 'fd-dot' + cls }),
      S('text', { x, y: y + 3.4, class: 'fd-lab' + cls, 'text-anchor': 'middle' }, labelOf(midi)));
  });
  return svg;
}

// ---------------------------------------------------------------- the card
function seg<T extends string>(label: string, opts: readonly (readonly [T, string])[], now: T, pick: (v: T) => void) {
  const g = H('div', { class: 'seg small', role: 'group', 'aria-label': label });
  for (const [v, l] of opts) {
    const b = H('button', { type: 'button', 'aria-pressed': String(now === v) }, l);
    b.addEventListener('click', () => pick(v));
    g.append(b);
  }
  return g;
}

/** draw the chord panel for c in the home key (none: how to pick one). Its triad rows draw on the map through ev */
export function renderChordCard(box: HTMLElement, c: TypedChord | null, key: Key, keyName: string, ev: ShapeEvents) {
  box.replaceChildren();
  if (!c) {   // nothing on display: the panel's name and how to fill it
    box.append(H('div', { class: 'cc-head' }, H('div', { class: 'cc-title' }, H('b', {}, 'Chord'), H('span', {}, keyName)), info('chordScale')),
      H('p', { class: 'cc-note cc-empty' }, 'Click a chord on the map, type one in the Chord box, or pick one in a panel: its shapes in the key’s boxes show here.'));
    return;
  }
  const id = `${c.name}|${key.tonic}${key.kind}`;
  if (current?.id !== id) { if (current) previous = current; const p = parts(c); current = { id, name: c.name, pcs: p.pcs, bass: p.bass }; }
  const redraw = () => renderChordCard(box, c, key, keyName, ev);
  const sc = chordScale(c, key), r = pcOf(c.root);

  box.append(H('div', { class: 'cc-head' },
    H('div', { class: 'cc-title' }, H('b', {}, c.name), H('span', {}, `${sc.name} · ${keyName}`)),
    seg('Detail', [['simple', 'Simple'], ['advanced', 'Advanced']] as const, mode, v => { mode = v; keep('harmonica-card-mode', v); redraw(); }),
    info('chordScale')));
  const body = H('div', { class: 'cc-body' });
  box.append(body);
  const adv = mode === 'advanced';
  body.append(H('p', { class: 'cc-note cc-count' }, 'Numbers count from ', H('b', {}, pretty(c.root)), ', the chord’s root (1).'));

  // ---- the chord scale (advanced)
  if (adv) {
    const chips = sc.notes.map(n => {
      const chip = H('span', { class: 'chip' + (n.tone ? ' tone' : '') + (n.avoid ? ' avoid' : '') }, H('b', {}, pretty(n.name)), ' ', n.label);
      chip.title = n.tone ? `${pretty(n.name)}: a chord tone (${n.label})` : n.avoid ? `${pretty(n.name)}, the ${n.label}: an avoid note, ${n.avoid}. Avoid playing it at the same time as the chord.` : `${pretty(n.name)}: the ${n.label}, an available tension`;
      return chip;
    });
    const avoids = sc.notes.filter(n => n.avoid);
    body.append(H('section', { class: 'cc-sec cc-scale' }, H('h4', {}, 'Scale'),
      H('p', { class: 'cc-note' }, H('b', {}, sc.name), `: ${sc.how}`), H('div', { class: 'chips' }, ...chips),
      ...(avoids.length ? [H('p', { class: 'avoid-note' }, warnIcon(), H('span', {}, avoids.map(n => `${n.label} (${pretty(n.name)}) is an avoid note: ${n.avoid}`).join('; ') + '.'), info('avoidNote'))] : [])));
  }

  const nameOf = (midi: number) => c.notes.find(n => pcOf(n) === mod(midi, 12)) ?? '';
  const labelOf = (midi: number) => { const n = nameOf(midi); return c.formula[c.notes.indexOf(n)] ?? ''; };
  const p = parts(c), bx = boxes(pcOf(key.tonic), !!key.kind)[boxIndex()];

  // ---- the chord's triads on the neck: each in close position on every string set, all inversions
  const over = triadsOver(c, sc);
  const own = over.filter(t => t.inside).map(t => ({ name: t.name, pcs: t.notes.map(pcOf) }));
  if (!own.length && p.pcs.length === 3) own.push({ name: c.name, pcs: [...p.pcs].sort((a, b) => mod(a - r, 12) - mod(b - r, 12)) });
  if (own.length) {
    if (neckFor !== c.name) { neckFor = c.name; neckPick = 0; }
    const t = own[Math.min(neckPick, own.length - 1)];
    const shapes = closeTriads(t.pcs);
    body.append(H('section', { class: 'cc-sec' },
      H('h4', {}, 'Triads on the neck', ...(own.length > 1 ? [seg('Triad', own.map((o, i) => [String(i), o.name] as const), String(neckPick), v => { neckPick = +v; redraw(); })] : [])),
      H('p', { class: 'cc-note' }, `${t.name} in close position on each set of three strings, in all three inversions.`),
      H('div', { class: 'necks' }, ...[3, 2, 1, 0].map(set => neck(set, shapes.filter(s => s.set === set), t, labelOf, r, bx)))));
  }

  // ---- the triads over the root (advanced): the scale's triads played over the root, and the chord each makes
  if (!adv) return;
  const ts = over;
  const triadRow = (t: OverTriad) => {
    const home = bx.lo;
    const lab = new Map<number, string>([[r, '1'], ...t.notes.map((n, i) => [pcOf(n), t.labels[i]] as [number, string])]);
    const tp = new Set(t.notes.map(pcOf)), v = triadOver(r, [...tp], home);
    const b = H('button', { type: 'button', class: 'trow' + (t.avoid ? ' avoid' : ''), 'aria-pressed': 'false' },
      ...(v ? [diagram(v, m => lab.get(mod(m, 12)) ?? '', r, m => tp.has(mod(m, 12)) && mod(m, 12) !== r)] : []),
      H('span', { class: 'mtxt' },
        H('b', {}, `${t.name} over ${pretty(c.root)}`),
        H('span', { class: 'res' }, t.inside ? 'in the chord' : `→ ${t.result}`),
        H('small', {}, t.notes.join(' · '), ' ', H('span', { class: 'formula' }, t.labels.join(' '))),
        ...(t.inside ? [] : [H('small', {}, `adds ${t.adds.join(', ')}`)]),
        ...(v ? [H('small', { class: 'fs' }, fretString(v))] : []),
        ...(t.avoid ? [H('span', { class: 'avoid-why' }, warnIcon(), `its ${t.avoid.label} is ${t.avoid.why}`)] : [])));
    b.title = (t.avoid ? `Avoid note: its ${t.avoid.label} is ${t.avoid.why}. Avoid playing it at the same time as the chord: it clashes (a minor 9th). ` : '')
      + 'Click to show it on the map.';
    const shape: Shape = { name: t.inside ? c.name : t.result, root: r, shape: t.tones.map(([s, f]) => latticeOf(s, f)) };
    b.addEventListener('click', () => {
      const on = b.getAttribute('aria-pressed') !== 'true';
      box.querySelectorAll('.trow[aria-pressed="true"]').forEach(x => x.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', String(on));
      ev.chord(on ? shape : null);
    });
    return b;
  };
  body.append(H('section', { class: 'cc-sec' }, H('h4', {}, `Upper triads over ${pretty(c.root)}`),
    H('p', { class: 'cc-note' }, `The key’s triads played over ${pretty(c.root)} in the bass, and the chord each makes: a way to voice its tensions, or to reharmonize.`),
    ...(ts.length ? [H('div', { class: 'trows' }, ...ts.map(triadRow))] : [H('p', { class: 'cc-note' }, 'None.')])));
}

let neckFor = '', neckPick = 0, shapeFor = '', shapePick = 0;

/** the chord in the key's picked box, for the neck under the map: its fullest shape there (one note per string),
 *  with the key's other notes in the box as small rings; under it the shape's frets and the box's other shapes
 *  (Advanced: how far the hand moves from the last chord) */
export function chordInBox(c: TypedChord, key: Key, keyName: string, fw: number, redraw: () => void): Node[] {
  const adv = mode === 'advanced', r = pcOf(c.root);
  const nameOf = (midi: number) => c.notes.find(n => pcOf(n) === mod(midi, 12)) ?? '';
  const labelOf = (midi: number) => { const n = nameOf(midi); return c.formula[c.notes.indexOf(n)] ?? ''; };
  const p = parts(c), bxs = boxes(pcOf(key.tonic), !!key.kind), bx = bxs[boxIndex()];
  // fullest first (most strings), then the fewest fingers
  const inside = boxVoicings(p.pcs, p.bass, p.optional, bx).sort((x, y) => y.midi.length - x.midi.length || x.fingers - y.fingers);
  const sel = `${c.name}|${bx.lo}`;
  if (shapeFor !== sel) { shapeFor = sel; shapePick = 0; }
  const onNeck = inside[Math.min(shapePick, inside.length - 1)] ?? null;
  const prevVs = adv && previous && previous.name !== c.name ? boxVoicings(previous.pcs, previous.bass, [], bx) : [];
  const moves = (v: Voicing) => (prevVs.length ? Math.min(...prevVs.map(u => handMove(u, v))) : null);
  const kind = (v: Voicing) => v.barre !== null ? `barre at fret ${v.barre}` : v.frets.some(f => f === 0) ? 'open' : `fret ${v.pos}`;
  const caption = onNeck
    ? H('p', { class: 'cc-shape' }, H('b', {}, c.name), ' ', H('span', { class: 'fs' }, fretString(onNeck)), ` · ${kind(onNeck)}`,
      ...(moves(onNeck) !== null ? [H('span', { class: 'mv' }, ` · moves ${fmt(moves(onNeck)!)} from ${previous!.name}`)] : []))
    : H('p', { class: 'cc-note' }, `No ${c.name} shape with ${pretty(c.bass ?? c.root)} in the bass fits this box; try the next one.`);
  const others = inside.length > 1 ? [H('div', { class: 'alts', role: 'group', 'aria-label': 'Other shapes in this box' },
    H('span', { class: 'cc-note' }, 'Also here:'), ...inside.map((v, i) => {
      const d = moves(v);
      const btn = H('button', { type: 'button', class: 'alt fs', 'aria-pressed': String(v === onNeck),
        title: `${fretString(v)}: the bass on the ${STRING_ORD[v.frets.findIndex(x => x !== null)]} string` + (d !== null ? `; the hand moves ${fmt(d)} half steps from ${previous!.name}` : '') }, fretString(v));
      btn.addEventListener('click', () => { shapePick = i; redraw(); });
      return btn;
    }))] : [];
  const scalePcs = chordScale(c, key).notes.map(n => pcOf(n.name));
  return [boxNeck(bx, bxs, keyName, !!key.kind, scalePcs, onNeck, labelOf, r, fw), caption, ...others];
}
const fmt = (d: number) => (d % 1 ? d.toFixed(1) : String(d));
const ORD = ['root position', '1st inversion', '2nd inversion'];

/** one string set as a strip of the neck, frets 0–15, high string on top as in tab; each shape's dots joined */
function neck(set: number, shapes: NeckTriad[], t: { name: string; pcs: number[] }, labelOf: (midi: number) => string, rootPc: number, bx: Box) {
  const Y0 = 9, SP = 17, W = X0 + FW * N + 6, Ht = Y0 + 2 * SP + 22;
  const svg = S('svg', { class: 'fd neck', width: W, height: Ht, viewBox: `0 0 ${W} ${Ht}`, role: 'img',
    'aria-label': `${t.name} on the ${STRING_NAMES.slice(set, set + 3).join(' ')} strings` });
  const y = (i: number) => Y0 + (2 - i) * SP, x = (f: number) => fx(f, FW);
  for (let i = 0; i < 3; i++) svg.append(
    S('text', { x: 2, y: y(i) + 4, class: 'fd-pos' }, STRING_NAMES[set + i]),
    S('line', { x1: X0, y1: y(i), x2: X0 + FW * N, y2: y(i), class: 'fd-str' }));
  svg.prepend(band(bx, y(2) - 9, y(0) + 9, FW));
  svg.append(S('line', { x1: X0, y1: y(2) - 2, x2: X0, y2: y(0) + 2, class: 'fd-nut' }));
  for (let f = 1; f <= N; f++) svg.append(S('line', { x1: X0 + f * FW, y1: y(2), x2: X0 + f * FW, y2: y(0), class: 'fd-fret' }));
  for (const f of [3, 5, 7, 9, 12, 15]) svg.append(S('text', { x: x(f), y: Ht - 4, class: 'fd-num', 'text-anchor': 'middle' }, `${f}`));
  for (const s of shapes) {
    const g = S('g', { class: 'nshape' + (inBox(s.frets, bx) ? '' : ' out') });
    const midi = s.frets.map((f, i) => TUNING[set + i] + f);
    g.append(S('title', {}, `${t.name}, ${ORD[s.inv]}: ${s.frets.join('-')} on the ${STRING_NAMES.slice(set, set + 3).join(' ')} strings`),
      S('polyline', { points: s.frets.map((f, i) => `${x(f)},${y(i)}`).join(' '), class: 'fd-link' }));
    s.frets.forEach((f, i) => {
      const root = mod(midi[i], 12) === rootPc ? ' fd-root' : '';
      g.append(S('circle', { cx: x(f), cy: y(i), r: 7.4, class: 'fd-dot' + root }),
        S('text', { x: x(f), y: y(i) + 3.4, class: 'fd-lab' + root, 'text-anchor': 'middle' }, labelOf(midi[i])));
    });
    svg.append(g);
  }
  return svg;
}

// ---------------------------------------------------------------- the panel for a chord typed in the toolbar
/** the chord typed in: its name, notes and shape on the lattice (its shapes and triads are in the chord window) */
export function renderTypedPanel(box: HTMLElement, c: TypedChord, ev: { close(): void }) {
  box.replaceChildren();
  const x = H('button', { type: 'button', class: 'pclose', 'aria-label': 'Close' }, icon('M4 4l8 8M12 4l-8 8'));
  x.addEventListener('click', ev.close);
  box.append(
    H('div', { class: 'phead' }, H('h2', {}, c.name, H('span', { class: 'sub' }, c.type ? c.type.name : 'chord')), x),
    H('div', { class: 'typed' }, glyph(c.shape), H('div', {},
      H('p', { class: 'pnotes' }, ...c.notes.flatMap((n, i) => [...(i ? [' · '] : []), H('b', {}, n), ` ${c.formula[i]}`]),
        ...(c.bass ? [` · bass ${pretty(c.bass)}`] : [])),
      ...(c.type ? [H('p', { class: 'about' }, c.type.use)] : []))));
}

const STRING_ORD = ['low E', 'A', 'D', 'G', 'B', 'high E'];
/** the chord in the picked box on the neck strip: one shape (one note per string, muted strings x, open ones as
 *  rings at the nut, a barre as a bar), and the key's other notes in the box as small rings */
function boxNeck(bx: Box, all: Box[], keyName: string, minor: boolean, scalePcs: number[], v: Voicing | null, labelOf: (midi: number) => string, rootPc: number, fw: number) {
  const { svg, x, y } = neckFrame(bx, all, keyName, minor, `The ${bx.shape} box, frets ${bx.lo}–${bx.hi}` + (v ? `, with ${fretString(v)}` : ''), fw);
  for (let s = 0; s < 6; s++) for (let f = bx.lo; f <= bx.hi; f++) {
    if (v && v.frets[s] === f) continue;
    if (v && v.barre === f && s >= v.frets.findIndex(q => q === v.barre)) continue;      // under the barre
    if (scalePcs.includes(pcAt(s, f)) && (f > 0 || bx.lo === 0)) svg.append(S('circle', { cx: x(f), cy: y(s), r: 2.8, class: 'fd-scale' }));
  }
  if (v && v.barre !== null) {
    const ss = v.frets.map((f, s) => [f, s] as const).filter(([f]) => f !== null);
    const from = ss.find(([f]) => f === v.barre)![1], to = ss[ss.length - 1][1];
    svg.append(S('line', { x1: x(v.barre), y1: y(from), x2: x(v.barre), y2: y(to), class: 'fd-barre' }));
  }
  if (v) v.frets.forEach((f, s) => {
    if (f === null) { const cx = X0 - 10, cy = y(s); svg.append(S('path', { d: `M${cx - 3.5} ${cy - 3.5}l7 7M${cx + 3.5} ${cy - 3.5}l-7 7`, class: 'fd-x' })); return; }
    const m = TUNING[s] + f, root = mod(m, 12) === rootPc ? ' fd-root' : '';
    if (f === 0) { svg.append(S('circle', { cx: x(0), cy: y(s), r: 6, class: 'fd-open' + root })); return; }
    svg.append(S('circle', { cx: x(f), cy: y(s), r: 6.6, class: 'fd-dot' + root }),
      S('text', { x: x(f), y: y(s) + 3.2, class: 'fd-lab small' + root, 'text-anchor': 'middle' }, labelOf(m)));
  });
  return svg;
}
