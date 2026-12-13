// The chord panel: what a clicked triangle is; then, in two groups, what holds in any key (its three
// one-step moves out, P R L, and the moves to it: its V7, the tritone substitute and its three neighbors)
// and what the home key adds (numerals, roles, the notes' lines, and the moves into it ranked for that key);
// then the keys it belongs to. Wording follows the
// book (Chapters 7–8) for the moves and standard teaching for their names; the quoted lines are Zahid's
// harmony notes (reference/key-story), shown where they hold in every key.
import type { Pt, Row } from '../core/cd';
import { info } from './info';
import { functionOf, keysOf, qualityName, stepWords, triadName, type Triad } from './theory';
import { resolutions, type Resolution } from './resolutions';
import { pcOf } from './theory';
import { readChord, type TypedChord } from './chordText';
import { interpretation, movesIn, movesOut, movesToAnyKey, numeralOf, outsideReadings, roleIn, sameAsAnyKey, voiceMoves, type AnyIn, type In, type Key, type Out, type Quality, type Reading, type VoiceMove } from './transitions';
import { H, S, warnIcon } from './svg';

/** a move to show on the map: the other chord, which way it goes, and its voices (note names) */
export interface Preview { name: string; root: string; quality: Quality; dir: 'in' | 'out'; held: string[]; moves: VoiceMove[];
  /** any other chord (a half-step move's): its tones as lattice steps from its root, in place of the quality's shape */
  shape?: Pt[];
  /** the selected chord, the move's other end (filled in by the panel) */
  here?: { name: string; root: string; quality: Quality } }
export interface PanelEvents { preview(p: Preview | null): void; close(): void }

/** a row that shows its move on the map: a toggle, one at a time across the panel; the key never changes. A badge
 *  on the map for the same move finds it by data-move */
export function previews(b: HTMLElement, p: Preview, ev: PanelEvents) {
  b.setAttribute('aria-pressed', 'false');
  b.dataset.move = `${p.dir}|${p.name}`;
  if (!b.title) b.title = 'Show this move on the map';
  b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.closest('.panel, aside, body')!.querySelectorAll('[aria-pressed="true"].move, [aria-pressed="true"].irow, [aria-pressed="true"].trow, [aria-pressed="true"].srow').forEach(x => x.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', String(on));
    ev.preview(on ? p : null);
  });
  return b;
}

/** where the chord goes when it resolves (V7 → I, ii → V7 …), the commonest first: rows that show the move */
export function resolveSection(c: TypedChord, ev: PanelEvents, here?: Preview['here'], home?: [number, '' | 'm']) {
  // the one that lands on the key's home chord comes first, marked
  const isHome = (r: Resolution) => !!home && pcOf(r.chord.root) === home[0] && r.chord.type?.sym === home[1];
  const rs = resolutions(c).sort((a, b) => +isHome(b) - +isHome(a));
  if (!rs.length) return null;
  const rows = rs.map(r => {
    const sym = r.chord.type?.sym, triad = sym === '' || sym === 'm', { held, moves } = voiceMoves(c.notes, r.chord.notes);
    const b = H('button', { type: 'button', class: 'srow res', title: `${r.term}: ${r.about} Click to show the move on the map` },
      H('span', { class: 'snote' }, r.numerals), H('b', {}, r.chord.name),
      H('span', { class: 'stype' }, r.term, ...(isHome(r) ? [H('span', { class: 'tag home', title: 'It lands on the key’s home chord' }, 'home')] : [])));
    return previews(b, { name: r.chord.name, root: r.chord.root, quality: triad ? sym as Quality : '', ...(triad ? {} : { shape: r.chord.shape }),
      dir: 'out', held, moves, ...(here ? { here } : {}) }, ev);
  });
  return H('section', { class: 'psec steps' }, H('h3', {}, 'Resolves to', info('toAny')),
    H('p', { class: 'about' }, `Where ${c.name} goes when it resolves, read from its own root; the commonest first.`),
    H('div', { class: 'srows' }, ...rows));
}

const sec = (title: string, infoKey: Parameters<typeof info>[0], ...body: Node[]) =>
  H('section', { class: 'psec' }, H('h3', {}, title, info(infoKey)), ...body);
/** a group of sections under one heading ("Any key", "C major chord: in the context of the key of A minor") and a note on how its degrees count */
const group = (title: string, note: string, ...body: Node[]) =>
  H('div', { class: 'pgroup' }, H('h2', { class: 'gtitle' }, title), H('p', { class: 'gnote' }, note), ...body);

export function renderPanel(box: HTMLElement, t: Triad | null, row: Row | null, ctx: { homeName: string; keyName: string; key: Key; home?: [number, '' | 'm'] }, events: PanelEvents) {
  box.replaceChildren();
  // every move a row shows has the selected chord at its other end
  const ev: PanelEvents = { ...events, preview: p => events.preview(p && t ? { ...p, here: { name: triadName(t), root: t.names[0], quality: t.kind } } : null) };
  if (!t) {
    box.append(H('p', { class: 'hint' }, 'Click on a chord or a note and find out more about them.'));
    return;
  }
  const rn = row?.key || '', fn = rn ? functionOf(rn) : '';
  const roles = t.kind ? ['root', '♭3rd', '5th'] : ['root', '3rd', '5th'];
  // outside the key's own chords: warn, and say why it may still matter (or, in the key section, that it is far)
  const outside = !!row && !row.home && !rn, why: Reading[] = outside && row
    ? outsideReadings(ctx.key, t, row.group.includes('near'), row.td12, ctx.homeName) : [];

  // the chord: name, place in the key, notes
  box.append(
    H('div', { class: 'phead' }, H('h2', {}, triadName(t), H('span', { class: 'sub' }, qualityName(t)))),
    H('p', { class: 'pkey' },
      ...(row?.home ? [`Home chord, ${rn} of ${ctx.keyName}`] : rn ? [`${rn} in ${ctx.keyName}`]
        : [H('span', { class: 'warn' }, warnIcon(), `Outside ${ctx.keyName}`), ...(why.length ? [H('span', { class: 'but' }, `· ${why.map(w => w.head).join(' · ')}`)] : [])]),
      ...(fn ? [' · ', H('span', { class: 'fn' }, fn), info('function')] : [])),
    H('p', { class: 'pnotes' }, ...t.names.flatMap((n, i) => [...(i ? [' · '] : []), H('b', {}, n), ` ${roles[i]}`])),
    ...(row && !row.home ? [H('p', { class: 'pdist' }, `From ${ctx.homeName}: `,
      H('b', {}, `VL ${row.vl}`), info('vl'), ' · ', H('b', {}, `TD ${row.td12.toFixed(2)}`), info('td'))] : []));

  const name = triadName(t), any = movesToAnyKey(t);

  // ---- any key: the three transitions (P R L, in the order of the edges' badges on the map), each a pair,
  // since each is its own reverse; then the one-way moves to the chord: its dominant 7th and the substitute
  const outs = movesOut(ctx.key, t);
  // numerals here read the chord as its own home (a minor chord against natural minor): Am (i), C (III), A (I)
  const own: Key = { tonic: t.names[0], kind: t.kind }, self = numeralOf(own, t.names[0], t.kind);
  const pairAny = outs.map(o => pairRow(o, t.names, `${name} (${self})`,
    `${triadName(o.move.target)} (${numeralOf(own, o.move.target.names[0], o.move.target.kind)})`, [o.move.name, o.backName],
    [H('small', {}, `keeps ${o.move.keeps.join('–')} · ${o.move.from} → ${o.move.to}, ${stepWords(o.move.frets)}`)], ev));
  box.append(group('Any key', `Numerals and degrees count from the chord's own root, ${t.names[0]}, as if it were home.`,
    sec('Transitions', 'moves', H('div', { class: 'moves' }, ...pairAny)),
    ...(([readChord(name)].flatMap(r => r.ok ? [resolveSection(r.chord, ev, undefined, ctx.home)] : [])).filter(x => !!x) as HTMLElement[]),
    sec(`Pull to ${name}`, 'toAny', H('div', { class: 'moves' }, ...any.filter(a => a.kind === 'V7' || a.kind === 'sub').map(a => anyRow(a, name, `${numeralOf(own, a.root, a.quality)} → ${self}`, ev))))));

  // ---- the home key: the same pairs with their numerals and the notes' line for each direction, and the ranked moves in
  const here = numeralOf(ctx.key, t.names[0], t.kind);
  // only the transitions the key gives something to say about; the rest read as under Any key
  const pairKey = outs.flatMap(o => {
    const r = interpretation(o);
    return r ? [pairRow(o, t.names, `${name} (${o.from})`, `${triadName(o.move.target)} (${o.to})`, ['', ''],
      [...(r.fwd ? [H('q', { class: 'story' }, H('b', {}, '→ '), r.fwd)] : []), ...(r.back ? [H('q', { class: 'story' }, H('b', {}, '← '), r.back)] : [])], ev)] : [];
  });
  const ins = movesIn(ctx.key, t);
  box.append(group(`${qualityName(t)} chord: in the context of the key of ${ctx.keyName}`,
    `Numerals and degrees (1, ♭3, ♯4 …) count from the tonic, ${ctx.key.tonic}.`,
    ...(outside ? [outsideBox(ctx.keyName, why)] : roleLine(ctx.key, t)),
    ...(pairKey.length ? [sec('Interesting interpretations of transitions', 'readings', H('div', { class: 'moves' }, ...pairKey))] : []),
    sec(`Pulling toward ${name}, ranked`, 'into', H('ol', { class: 'into' }, ...ins.map(i => inRow(i, name, here, sameAsAnyKey(i, any), ev))))));

  // the keys it belongs to
  const k = keysOf(t), fmt = (xs: { key: string; numeral: string }[], q: string) =>
    xs.map((x, i) => [...(i ? [' · '] : []), H('b', {}, `${x.key} ${q}`), ` (${x.numeral})`]).flat();
  box.append(sec('Keys with this chord', 'keys',
    H('p', { class: 'keys' }, ...fmt(k.major, 'major')), H('p', { class: 'keys' }, ...fmt(k.minor, 'minor'))));
}

/** a chord outside the key: what it can still do here, or a plain warning that it is far */
function outsideBox(keyName: string, why: Reading[]) {
  return H('div', { class: 'outside' },
    H('p', { class: 'warn' }, warnIcon(), why.length ? `Outside ${keyName}, but worth knowing` : `Far outside ${keyName}`),
    ...(why.length ? [H('ul', {}, ...why.map(w => H('li', {}, H('b', {}, w.head), `: ${w.why}`)))]
      : [H('p', {}, `No standard role in this key: the moves below get here, but nothing in ${keyName} leads here naturally.`)]));
}

/** the chord's role in Zahid's notes, where they name it: "the engine: tension aimed at home" */
function roleLine(key: Key, t: Triad) {
  const r = roleIn(key, numeralOf(key, t.names[0], t.kind));
  // a role without its line would only repeat the header ("home"): show the pair or nothing
  return r?.role && r.line ? [H('p', { class: 'prole' }, H('b', {}, 'Key role: '), `${r.role} (${r.line})`)] : [];
}
const signedFrets = (f: number) => `${f > 0 ? '+' : '−'}${Math.abs(f)}`;
/** one move into the chord: the source chord, its standard name, why, voices (click: show it on the map) */
function inRow(i: In, name: string, here: string, also: AnyIn | undefined, ev: PanelEvents) {
  // a 7th chord is shown on the map by its triad; a diminished chord has no triangle to select
  const head = H('span', { class: 'ihead' }, H('b', {}, `${i.chord} → ${name}`), H('span', { class: 'rn' }, `(${i.numeral} → ${here})`), H('span', { class: 'term' }, i.term),
    ...(also ? [H('span', { class: 'tag', title: `The same move as under Any key, named in this key` },
      also.kind === 'V7' || also.kind === 'sub' ? '↑ any key' : `↑ any key: ${also.kind}`)] : []));
  // a move already listed under Any key keeps its key-specific name and line; its voices are shown above
  const body = [head, H('span', { class: 'about' }, i.why), ...(i.story ? [H('q', { class: 'story' }, i.story)] : []),
    ...(also ? [] : [voiceLine(i.held, i.moves)])];
  const b = H('button', { type: 'button', class: 'irow' }, H('span', { class: 'itxt' }, ...body));
  return H('li', {}, previews(b, { name: i.chord, root: i.root, quality: i.quality, dir: 'in', held: i.held, moves: i.moves }, ev));
}

const voiceLine = (held: string[], mv: { from: string; to: string; frets: number }[]) =>
  H('small', { class: 'vl' }, ...(held.length ? [`keeps ${held.join('–')}`, mv.length ? ' · ' : ''] : []),
    mv.map(v => `${v.from} → ${v.to} (${signedFrets(v.frets)})`).join(', '));
/** a move to the chord that holds in any key; click selects the source chord on the map */
function anyRow(a: AnyIn, name: string, nums: string, ev: PanelEvents) {
  const b = H('button', { type: 'button', class: 'move' },
    H('span', { class: 'badge' }, a.kind === 'sub' ? 'TT' : a.kind),
    H('span', { class: 'mtxt' }, H('span', { class: 'ihead' }, H('b', {}, `${a.chord} → ${name}`), H('span', { class: 'rn' }, `(${nums})`),
      H('span', { class: 'term' }, a.term)),
      H('span', { class: 'about' }, a.why),
      ...(a.tritone ? [tritoneDiagram(a.tritone)] : []),
      ...(a.points ? [H('span', { class: 'pts' }, ...a.points.map(p => H('span', { class: 'pt' }, p)))] : []),
      ...(a.also ? [H('span', { class: 'also' }, H('b', {}, a.also.head), `: ${a.also.text}`)] : []),
      voiceLine(a.held, a.moves)));
  return previews(b, { name: a.chord, root: a.root, quality: a.quality, dir: 'in', held: a.held, moves: a.moves }, ev);
}

/** the dominant 7th's tritone closing inward onto the target, on a line of half steps (to scale): the
 *  leading tone below rises +1 to the root, the 7th above falls to the 3rd (−2 into minor, −1 into major) */
function tritoneDiagram(tt: NonNullable<AnyIn['tritone']>) {
  const u = 38, x = (st: number) => 24 + (st + 1) * u, W = x(5) + 24, AX = 44;   // st: half steps from the target's root
  const svg = S('svg', { class: 'ttd', width: W, height: 86, viewBox: `0 0 ${W} 86`, role: 'img',
    'aria-label': `Tritone ${tt.lt}–${tt.sev}: ${tt.lt} rises a half step to ${tt.root}, ${tt.sev} falls ${5 - tt.to3rd} half steps to ${tt.third}` });
  const el = (n: keyof SVGElementTagNameMap, a: Record<string, string | number>, text?: string) => { const e = S(n, a); if (text) e.textContent = text; svg.append(e); return e; };
  // the tritone: a bracket over its six half steps
  el('path', { d: `M${x(-1)} 22 V17 H${x(5)} V22`, class: 'tt-br' });
  el('text', { x: (x(-1) + x(5)) / 2, y: 12, class: 'tt-lbl' }, 'tritone: 6 half steps');
  // the half-step line
  el('line', { x1: x(-1), y1: AX, x2: x(5), y2: AX, class: 'ax' });
  for (let st = -1; st <= 5; st++) el('line', { x1: x(st), y1: AX - 3, x2: x(st), y2: AX + 3, class: 'ax' });
  // the two pulls, as arcs below the line, each ending in an arrowhead at the target note
  const arc = (a: number, b: number, lbl: string) => {
    const x1 = x(a), x2 = x(b), cx = (x1 + x2) / 2, cy = AX + 22, y = AX + 7;
    el('path', { d: `M${x1} ${y} Q${cx} ${cy} ${x2} ${y}`, class: 'pull' });
    const dx = x2 - cx, dy = y - cy, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, h = 6;
    el('path', { d: `M${x2 - h * ux - h * 0.6 * uy} ${y - h * uy + h * 0.6 * ux} L${x2} ${y} L${x2 - h * ux + h * 0.6 * uy} ${y - h * uy - h * 0.6 * ux}`, class: 'pull' });
    el('text', { x: cx, y: AX + 30, class: 'step' }, lbl);
  };
  arc(-1, 0, '+1'); arc(5, tt.to3rd, `−${5 - tt.to3rd}`);
  // notes: the tritone's two (filled), the target's root and 3rd (rings), names above
  for (const [st, n, cls] of [[-1, tt.lt, 'tt'], [5, tt.sev, 'tt'], [0, tt.root, 'tg'], [tt.to3rd, tt.third, 'tg']] as [number, string, string][]) {
    el('circle', { cx: x(st), cy: AX, r: 5, class: cls });
    el('text', { x: x(st), y: AX - 10, class: `nm ${cls}` }, n);
  }
  return svg;
}

/** a transition and its reverse: [badge]  A  ⇀ name / ↽ back name  B. P and R are a pair of half arrows,
 *  one each way, since the move has a different name in each direction; L is one arrow with two heads, the
 *  same exchange both ways. Drawn in the text color. Click: show the move A → B on the map. */
function pairRow(o: Out, sel: string[], a: string, b: string, [fwd, back]: [string, string], below: Node[], ev: PanelEvents) {
  const both = o.move.key === 'L', W = 110;
  const line = (d: string) => S('path', { d, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const mark = S('svg', { class: 'pmark', width: W, height: both ? 12 : 18, viewBox: `0 0 ${W} ${both ? 12 : 18}`, 'aria-hidden': 'true' });
  if (both) mark.append(line(`M2 6 H${W - 2} M${W - 8} 1 L${W - 2} 6 L${W - 8} 11 M8 1 L2 6 L8 11`));
  else mark.append(line(`M2 6 H${W - 2} L${W - 8} 1`), line(`M${W - 2} 12 H2 L8 17`));   // ⇀ over ↽
  const lbl = (t: string) => (t ? [H('span', { class: 'lbl' }, t)] : []);
  const btn = H('button', { type: 'button', class: 'move pair', 'aria-label': fwd ? `${a} to ${b}: ${fwd}; back: ${back}` : `${a} to ${b}, and back` },
    H('span', { class: 'badge' }, o.move.key),
    H('span', { class: 'mtxt' },
      H('span', { class: 'prow' }, H('b', {}, a), H('span', { class: 'arrows' }, ...lbl(fwd), mark, ...(both ? [] : lbl(back))), H('b', {}, b)),
      ...below));
  const tgt = o.move.target;
  return previews(btn, { name: triadName(tgt), root: tgt.names[0], quality: tgt.kind, dir: 'out', ...voiceMoves(sel, tgt.names) }, ev);
}
