// The chord on display, in words and small charts, for the right panel: the chord scale in the key with its avoid
// notes and the key's triads over the root, each as a chord chart; the chord panel itself is chordPanel.ts. The chord on the neck itself is drawn in neckDock.ts. The theory
// is in chordScale.ts and voicings.ts; this file only draws.
import { mod, type Pt } from '../core/cd';
import { chordScale, triadsOver, type OverTriad } from './chordScale';
import { latticeOf, type TypedChord } from './chordText';
import { info } from './info';
import { H, S, warnIcon } from './svg';
import { pcOf, pretty } from './theory';
import { memberName } from './resolutions';
import type { Key } from './transitions';
import { boxes, fretString, triadOver, type Voicing } from './voicings';
import { boxIndex } from './neck';
import { diagram } from './chordChart';

export type Shape = { name: string; root: number; shape: Pt[] };
/** an upper triad picked (or let go): its shape on the map, and the chord it makes by name, for the neck */
export interface ShapeEvents { chord(c: Shape | null): void }


export { partsOf as parts } from './voicings';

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
  // (the chart is the root and the triad only: the chord's own notes it leaves out are said, by member and by name, as
  // the dock says them (decision 24), so "Am over D → Dm9" is not taken for a full Dm9 (G18), nor "Em over G → G7(13)",
  // which sounds G B E, for a chord with its ♭7 (RR3H1). The 5th, the note a voicing drops first, is not listed)
  const left = (tp: Set<number>) => c.notes.map((n, i) => ({ n: pretty(n), f: c.formula[i] })).filter(x => x.f !== '1' && x.f !== '5' && !tp.has(pcOf(x.n)));
  const list = (xs: string[]) => xs.length > 1 ? `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}` : xs[0];
  const triadRow = (t: OverTriad) => {
    const lab = new Map<number, string>([[r, '1'], ...t.notes.map((n, i) => [pcOf(n), t.labels[i]] as [number, string])]);
    const tp = new Set(t.notes.map(pcOf)), v = triadOver(r, [...tp], bx.lo), out = left(tp);
    const b = H('button', { type: 'button', class: 'trow' + (t.avoid ? ' avoid' : ''), 'aria-pressed': 'false' },
      ...(v ? [diagram(v, m => lab.get(mod(m, 12)) ?? '', r, m => tp.has(mod(m, 12)) && mod(m, 12) !== r)] : []),
      H('span', { class: 'mtxt' },
        H('b', {}, `${t.name} over ${pretty(c.root)}`),
        H('span', { class: 'res' }, t.inside ? 'in the chord' : `→ ${t.result}`),
        H('small', {}, t.notes.join(' · '), ' ', H('span', { class: 'formula' }, t.labels.join(' '))),
        ...(v ? [H('small', { class: 'fs' }, fretString(v))] : []),
        ...(v && out.length ? [H('small', {}, `Without the ${list(out.map(x => memberName(x.f)))}, ${list(out.map(x => x.n))}`)] : []),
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
