// The chord on display, in words and small charts: the Advanced pane beside the neck under the map (the chord
// scale in the key with its avoid notes, and the key's triads over the root, each as a chord chart), and the
// right panel for a chord typed in the toolbar. The chord on the neck itself is drawn in neckDock.ts. The theory
// is in chordScale.ts and voicings.ts; this file only draws.
import { mod, type Pt } from '../core/cd';
import { chordScale, triadsOver, type OverTriad } from './chordScale';
import { latticeOf, type TypedChord } from './chordText';
import { info } from './info';
import { glyph } from './notePanel';
import { H, S } from './svg';
import { pcOf, pretty } from './theory';
import type { Key } from './transitions';
import { boxes, fretString, triadOver, type Voicing } from './voicings';
import { boxIndex } from './neck';

export type Shape = { name: string; root: number; shape: Pt[] };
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

/** the chord's pitch classes, its bass, and what a guitarist may leave out (the 5th of a four-note chord, the 9 of a 13th) */
export function parts(c: TypedChord) {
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

// ---------------------------------------------------------------- the Advanced pane
/** beside the neck (Advanced): the chord scale in the key, its avoid notes, and the key's triads over the root
 *  as chord charts; a triad's row shows the chord it makes on the map (through ev) */
export function renderAdvanced(box: HTMLElement, c: TypedChord | null, key: Key, ev: ShapeEvents) {
  if (!c) {
    box.replaceChildren(H('p', { class: 'cc-note' }, 'Pick a chord: its scale in the key, avoid notes and upper triads show here.'));
    return;
  }
  const sc = chordScale(c, key), r = pcOf(c.root);
  const chips = sc.notes.map(n => {
    const chip = H('span', { class: 'chip' + (n.tone ? ' tone' : '') + (n.avoid ? ' avoid' : '') }, H('b', {}, pretty(n.name)), ' ', n.label);
    chip.title = n.tone ? `${pretty(n.name)}: a chord tone (${n.label})` : n.avoid ? `${pretty(n.name)}, the ${n.label}: an avoid note, ${n.avoid}` : `${pretty(n.name)}: the ${n.label}, an available tension`;
    return chip;
  });
  const avoids = sc.notes.filter(n => n.avoid);
  const bx = boxes(pcOf(key.tonic), !!key.kind)[boxIndex()];
  const triadRow = (t: OverTriad) => {
    const lab = new Map<number, string>([[r, '1'], ...t.notes.map((n, i) => [pcOf(n), t.labels[i]] as [number, string])]);
    const tp = new Set(t.notes.map(pcOf)), v = triadOver(r, [...tp], bx.lo);
    const b = H('button', { type: 'button', class: 'trow' + (t.avoid ? ' avoid' : ''), 'aria-pressed': 'false' },
      ...(v ? [diagram(v, m => lab.get(mod(m, 12)) ?? '', r, m => tp.has(mod(m, 12)) && mod(m, 12) !== r)] : []),
      H('span', { class: 'mtxt' },
        H('b', {}, `${t.name} over ${pretty(c.root)}`),
        H('span', { class: 'res' }, t.inside ? 'in the chord' : `→ ${t.result}`),
        H('small', {}, t.notes.join(' · '), ' ', H('span', { class: 'formula' }, t.labels.join(' '))),
        ...(v ? [H('small', { class: 'fs' }, fretString(v))] : []),
        ...(t.avoid ? [H('span', { class: 'avoid-why' }, warnIcon(), `${t.avoid.label}: ${t.avoid.why}`)] : [])));
    b.title = 'Click to show it on the map';
    const shape: Shape = { name: t.inside ? c.name : t.result, root: r, shape: t.tones.map(([s, f]) => latticeOf(s, f)) };
    b.addEventListener('click', () => {
      const on = b.getAttribute('aria-pressed') !== 'true';
      box.querySelectorAll('.trow[aria-pressed="true"]').forEach(x => x.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', String(on));
      ev.chord(on ? shape : null);
    });
    return b;
  };
  const ts = triadsOver(c, sc);
  box.replaceChildren(
    H('section', { class: 'cc-sec' }, H('h4', {}, 'Chord scale', info('chordScale')),
      H('p', { class: 'cc-note' }, H('b', {}, sc.name), ` · ${sc.how}`), H('div', { class: 'chips' }, ...chips),
      ...(avoids.length ? [H('p', { class: 'avoid-note' }, warnIcon(), H('span', {}, avoids.map(n => `${n.label} (${pretty(n.name)}): ${n.avoid}`).join('; ')), info('avoidNote'))] : [])),
    H('section', { class: 'cc-sec' }, H('h4', {}, `Upper triads over ${pretty(c.root)}`, info('upperTriads')),
      ...(ts.length ? [H('div', { class: 'trows' }, ...ts.map(triadRow))] : [H('p', { class: 'cc-note' }, 'None.')])));
}

// ---------------------------------------------------------------- the panel for a chord typed in the toolbar
/** the chord typed in: its name, notes and shape on the lattice (its shapes and triads are on the neck under the map) */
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

