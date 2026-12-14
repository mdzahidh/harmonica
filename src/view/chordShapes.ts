// The chord on display, in words and small charts, for the right panel: the chord scale in the key with its avoid
// notes and the key's triads over the root, each as a chord chart; the chord panel itself is chordPanel.ts. The chord on the neck itself is drawn in neckDock.ts. The theory
// is in chordScale.ts and voicings.ts; this file only draws.
import { mod, type Pt } from '../core/cd';
import { chordScale, triadsOver, type OverTriad } from './chordScale';
import { latticeOf, type TypedChord } from './chordText';
import { info } from './info';
import { H, S, warnIcon } from './svg';
import { pcOf, pretty } from './theory';
import type { Key } from './transitions';
import { boxes, fretString, triadOver, type Voicing } from './voicings';
import { boxIndex } from './neck';

export type Shape = { name: string; root: number; shape: Pt[] };
/** an upper triad picked (or let go): its shape on the map, and the chord it makes by name, for the neck */
export interface ShapeEvents { chord(c: Shape | null): void }


/** the chord's pitch classes, its bass, what a guitarist may leave out (the 5th of a four-note chord, the 9 of a 13th),
 *  and its added notes */
export function parts(c: TypedChord) {
  const r = pcOf(c.root), pcs = [...new Set(c.notes.map(pcOf))], rel = pcs.map(p => mod(p - r, 12));
  const optional = pcs.length >= 4 && rel.includes(7) ? [mod(r + 7, 12)] : [];
  if (rel.includes(9) && rel.includes(10) && rel.includes(2) && pcs.length >= 6) optional.push(mod(r + 2, 12));
  // the added notes (2, 4, 6, 9, 11, 13), which a good voicing keeps off the note above the bass
  const upper = [...new Set(c.notes.filter((_, i) => /^[♭♯]?(2|4|6|9|11|13)$/.test(c.formula[i])).map(pcOf))];
  return { pcs, bass: c.bass ? pcOf(c.bass) : r, optional, upper };
}

// ---------------------------------------------------------------- a chord diagram
/** a small window of the neck, drawn as the neck under the map is: strings across, high E on top, frets left to
 *  right with the nut at the left (or the first fret's number below); x and o left of the nut, each dot named by
 *  its part of the chord, the root filled; `hl` marks the notes of an upper triad */
function diagram(v: Voicing, labelOf: (midi: number) => string, rootPc: number, hl?: (midi: number) => boolean) {
  const fr = v.frets.filter((f): f is number => f !== null && f > 0);
  const hi = fr.length ? Math.max(...fr) : 0, lo = fr.length ? Math.min(...fr) : 1;
  const start = hi <= 4 ? 1 : lo, cols = Math.max(4, hi - start + 1);
  const X0 = 22, DX = 22, Y0 = 9, DY = 15, W = X0 + DX * cols + 6, Ht = Y0 + DY * 5 + 20;
  const y = (s: number) => Y0 + (5 - s) * DY;                       // string s: 0 the low E (bottom) … 5 the high E (top)
  const svg = S('svg', { class: 'fd', width: W, height: Ht, viewBox: `0 0 ${W} ${Ht}`, 'aria-hidden': 'true' });
  for (let s = 0; s < 6; s++) svg.append(S('line', { x1: X0, y1: y(s), x2: X0 + DX * cols, y2: y(s), class: 'fd-str' + (v.frets[s] === null ? ' muted' : '') }));
  for (let c = 0; c <= cols; c++) svg.append(S('line', { x1: X0 + c * DX, y1: y(5), x2: X0 + c * DX, y2: y(0), class: c === 0 && start === 1 ? 'fd-nut' : 'fd-fret' }));
  if (start > 1) svg.append(S('text', { x: X0 + DX * 0.5, y: Ht - 4, class: 'fd-pos', 'text-anchor': 'middle' }, `${start}`));
  if (v.barre !== null) {
    const ss = v.frets.map((f, s) => [f, s] as const).filter(([f]) => f !== null);
    const from = ss.find(([f]) => f === v.barre)![1], to = ss[ss.length - 1][1], x = X0 + (v.barre - start + 0.5) * DX;
    svg.append(S('line', { x1: x, y1: y(from), x2: x, y2: y(to), class: 'fd-barre' }));
  }
  let k = 0;
  v.frets.forEach((f, s) => {
    const yy = y(s), xo = X0 - 11;
    if (f === null) { svg.append(S('path', { d: `M${xo - 4} ${yy - 4}l8 8M${xo + 4} ${yy - 4}l-8 8`, class: 'fd-x' })); return; }
    const midi = v.midi[k++], cls = mod(midi, 12) === rootPc ? ' fd-root' : hl?.(midi) ? ' fd-hl' : '';
    if (f === 0) { svg.append(S('circle', { cx: xo, cy: yy, r: 4.6, class: 'fd-open' + cls })); return; }
    const x = X0 + (f - start + 0.5) * DX;
    svg.append(S('circle', { cx: x, cy: yy, r: 7.2, class: 'fd-dot' + cls }),
      S('text', { x, y: yy + 3.4, class: 'fd-lab' + cls, 'text-anchor': 'middle' }, labelOf(midi)));
  });
  return svg;
}

// ---------------------------------------------------------------- chord scale and upper triads
/** in the right panel: the chord scale in the key, its avoid notes, and the key's triads over the root as chord
 *  charts; a triad's row shows the chord it makes on the map and the neck (through ev) */
export function upperGroup(c: TypedChord, key: Key, keyName: string, ev: ShapeEvents) {
  const box = H('div', { class: 'pgroup upper' });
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
        ...(t.avoid ? [H('span', { class: 'avoid-why' }, warnIcon(14), `${t.avoid.label}: ${t.avoid.why}`)] : [])));
    b.title = 'Click to show it on the map';
    const shape: Shape = { name: t.inside ? c.name : t.result, root: r, shape: t.tones.map(([s, f]) => latticeOf(s, f)) };
    b.addEventListener('click', () => {
      const on = b.getAttribute('aria-pressed') !== 'true';
      (box.closest('.panel') ?? box).querySelectorAll('[aria-pressed="true"]').forEach(x => x.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', String(on));
      ev.chord(on ? shape : null);
    });
    return b;
  };
  const ts = triadsOver(c, sc);
  box.append(
    H('h2', { class: 'gtitle' }, `${c.name}: chord scale and upper triads`),
    H('p', { class: 'gnote' }, `In the key of ${keyName}. Click a triad to show the chord it makes on the map and the neck.`),
    H('section', { class: 'psec' }, H('h3', {}, 'Chord scale', info('chordScale')),
      H('p', { class: 'cc-note' }, H('b', {}, sc.name), ` · ${sc.how}`), H('div', { class: 'chips' }, ...chips),
      ...(avoids.length ? [H('p', { class: 'avoid-note' }, warnIcon(14), H('span', {}, avoids.map(n => `${n.label} (${pretty(n.name)}): ${n.avoid}`).join('; ')), info('avoidNote'))] : [])),
    H('section', { class: 'psec' }, H('h3', {}, `Upper triads over ${pretty(c.root)}`, info('upperTriads')),
      ...(ts.length ? [H('div', { class: 'trows' }, ...ts.map(triadRow))] : [H('p', { class: 'cc-note' }, 'None.')])));
  return box;
}
