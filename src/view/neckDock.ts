// The dock under the map: one fretboard for the key. The key's seven notes cover the whole neck, dimmed, as a
// backdrop (its home tinted red); on top, what is looked at is drawn bold: the scale (or one of its modes), or
// the chord on display (its shape, or its triads on a string set), in the picked box or in all five. Notes are
// named by letter, with the interval beside it; an interval counts from the 1 of what is shown, drawn red: the mode's
// own root (D Dorian counts from D: 1 2 ♭3 4 5 6 ♭7) or the chord's root (G7: 1 3 5 ♭7, the other notes as
// tensions 9 11 13). The key's home, where it is not the 1, keeps a red ring. Beside the neck, the scale's
// table and its modes; in Advanced, a pane with the chord scale, avoid notes and upper triads.
import { mod } from '../core/cd';
import { chordScale, triadsOver, type ChordScale } from './chordScale';
import { parts, renderAdvanced, type ShapeEvents } from './chordShapes';
import type { TypedChord } from './chordText';
import { info } from './info';
import { boxIndex, FW, neckFrame, pcAt, X0 } from './neck';
import { H, S } from './svg';
import { INTERVALS, intervalNote, pcOf, pretty, spellUp } from './theory';
import type { Key } from './transitions';
import { boxes, boxVoicings, closeTriads, fretString, handMove, inBox, TUNING, type Voicing } from './voicings';

/** the triads inside a chord, each rising from its root (G7: G B D and B D F); a triad that is no stack of the
 *  scale's 3rds (a sus chord) is its own */
function triadsIn(c: TypedChord, sc: ChordScale) {
  const r = pcOf(c.root), own = triadsOver(c, sc).filter(t => t.inside).map(t => ({ name: t.name, pcs: t.notes.map(pcOf) }));
  const pcs = [...new Set(c.notes.map(pcOf))];
  if (!own.length && pcs.length === 3) own.push({ name: c.name, pcs: pcs.sort((a, b) => mod(a - r, 12) - mod(b - r, 12)) });
  return own;
}

// ---------------------------------------------------------------- what the dock remembers
type View = 'scale' | 'chord';
// a chord shows as its shape, its triads, or both laid over each other (never neither)
interface State { shape: boolean; triads: boolean; set: number; all: boolean; adv: boolean }
const STORE = 'harmonica-neck';
const st: State = { shape: true, triads: false, set: -1, all: false, adv: false };
try {
  const kept = JSON.parse(localStorage.getItem(STORE) ?? '{}');
  for (const k of Object.keys(st) as (keyof State)[]) if (typeof kept[k] === typeof st[k]) (st as unknown as Record<string, unknown>)[k] = kept[k];
  if (!st.shape && !st.triads) st.shape = true;
} catch { /* none kept */ }
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(st)); } catch { /* no storage */ } };
let view: View = 'scale';
/** what the neck shows: the scale, or the chord on display (a new chord shows itself) */
export const showOnNeck = (v: View) => { view = v; };

// ---------------------------------------------------------------- the scale and its modes
const MAJ = [0, 2, 4, 5, 7, 9, 11];
// the seven modes: the major scale's notes with home on each of its degrees in turn (the standard names, and what
// sets each apart, against the major or natural minor scale on the same root)
const MODES: [string, string][] = [
  ['Ionian', 'the major scale'], ['Dorian', 'minor with a major 6th'], ['Phrygian', 'minor with a ♭2'],
  ['Lydian', 'major with a ♯4'], ['Mixolydian', 'major with a ♭7'], ['Aeolian', 'the natural minor scale'],
  ['Locrian', 'diminished: ♭2 and ♭5'],
];
/** the modes by the triad on their home (the 1, 3 and 5 of each), brightest first: indices into MODES. Each
 *  differs from the next by one lowered note (Lydian ♯4 → Ionian → Mixolydian ♭7; Dorian → Aeolian ♭6 → Phrygian ♭2) */
const MODE_GROUPS: [string, number[]][] = [['Major', [3, 0, 4]], ['Minor', [1, 5, 2]], ['Diminished', [6]]];
let modeFor = '', modePick = 0;

/** the interval above home of the note k letters up, `acc` half steps off the major scale's: short (M3) and long */
function interval(k: number, acc: number, semis: number) {
  const perfect = k === 0 || k === 3 || k === 4, ORD = ['unison', '2nd', '3rd', '4th', '5th', '6th', '7th'];
  const q = perfect ? (acc === 0 ? 'P' : acc > 0 ? 'A' : 'd') : (acc === 0 ? 'M' : acc === -1 ? 'm' : acc > 0 ? 'A' : 'd');
  const long = { P: 'perfect', M: 'major', m: 'minor', A: 'augmented', d: 'diminished' }[q];
  return k === 0 ? { short: 'R', long: 'the root (home)', semis } : { short: q + (k + 1), long: `${long} ${ORD[k]}`, semis };
}
/** a note as a degree above a root, by letter and half steps against the major scale on the root: ♭3, ♯4.
 *  As a tension (over a chord), the 2nd, 4th and 6th are named an octave up: 9, 11, 13 */
export function degree(root: string, n: string, tension = false) {
  const s = mod('CDEFGAB'.indexOf(n[0]) - 'CDEFGAB'.indexOf(root[0]), 7), f = mod(pcOf(n) - pcOf(root), 12);
  const acc = mod(f - MAJ[s] + 6, 12) - 6;
  return (acc <= -2 ? '𝄫' : acc < 0 ? '♭' : acc >= 2 ? '𝄪' : acc > 0 ? '♯' : '') + (tension ? [1, 9, 3, 11, 5, 13, 7][s] : s + 1);
}

// ---------------------------------------------------------------- small controls
function seg<T extends string>(label: string, opts: readonly (readonly [T, string, string?])[], now: T, pick: (v: T) => void) {
  const g = H('div', { class: 'seg small', role: 'group', 'aria-label': label });
  for (const [v, l, tip] of opts) {
    const b = H('button', { type: 'button', 'aria-pressed': String(now === v), ...(tip ? { title: tip } : {}) }, l);
    b.addEventListener('click', () => pick(v));
    g.append(b);
  }
  return g;
}

// ---------------------------------------------------------------- the dock
export interface DockInput {
  T: string;                                  // the key's relative major, which spells its notes
  home: { name: string; minor: boolean };
  key: Key;
  keyName: string;
  chord: TypedChord | null;                   // the chord on display, if any
  ev: ShapeEvents;                            // an upper triad picked: shown on the map
  /** the Blues view: the same neck, with the blues' scales beside it and its own Advanced pane */
  blues?: { advanced(pane: HTMLElement, chord: TypedChord | null): void };
}

// the Blues view's scales, as frets above its root: what the text beside the neck offers in place of the modes
const BLUES_SCALES: [string, number[], string, Parameters<typeof info>[0]][] = [
  ['minor pentatonic', [0, 3, 5, 7, 10], 'the three roots and their ♭7s', 'pentatonic'],
  ['blues scale', [0, 3, 5, 6, 7, 10], 'the minor pentatonic and the ♭5', 'bluesScale'],
  ['major pentatonic', [0, 2, 4, 7, 9], 'the 3rds the minor lacks, no ♭7s', 'majorPentatonic'],
];
const BLUES_BACK = [0, 2, 3, 4, 5, 6, 7, 9, 10];     // the backdrop: both pentatonics and the ♭5
let bluesPick = 0;
let shapeFor = '', shapePick = 0, triadFor = '', triadPick = 0;
type Played = { name: string; pcs: number[]; bass: number };
let current = '', previous: Played | null = null, currentParts: Played | null = null;

export function renderDock(el: HTMLElement, o: DockInput) {
  const { T, home, key, keyName, chord: c } = o;
  const redraw = () => renderDock(el, o);
  const set = (f: () => void) => () => { f(); save(); redraw(); };
  const names = MAJ.map((f, i) => pretty(spellUp(T, i, f)));        // T major, from T: the key's seven notes
  const keyId = `${T}|${home.minor}`;
  if (modeFor !== keyId) { modeFor = keyId; modePick = home.minor ? 5 : 0; }
  const sc = c ? chordScale(c, key) : null;
  const chordMode = () => { const m = MAJ.findIndex((_, i) => sc!.name === `${names[i]} ${MODES[i][0]}`); if (m >= 0 && !o.blues) modePick = m; };
  if (c && `${c.name}|${keyId}` !== current) {     // the last chord, for how far the hand moves (Advanced)
    current = `${c.name}|${keyId}`; previous = currentParts;
    const p = parts(c); currentParts = { name: c.name, pcs: p.pcs, bass: p.bass };
    // a new chord whose scale is one of the key's modes (Em in C: E Phrygian) turns the table to that mode
    chordMode();
  }
  const v: View = c ? view : 'scale';
  const bl = o.blues;
  const modeRoot = bl ? home.name : names[modePick];
  const spell = (pc: number) => intervalNote(home.name, pc - pcOf(home.name));
  let scaleName: string, showPcs: number[], backPcs: number[], text: HTMLElement;
  if (bl) {
    // ---- the text, in the blues: the scale picked, from the blues' root, and the three scales
    const [nm, frets, what, id] = BLUES_SCALES[bluesPick];
    scaleName = `${modeRoot} ${nm}`; showPcs = frets.map(f => mod(pcOf(modeRoot) + f, 12)); backPcs = BLUES_BACK.map(f => mod(pcOf(modeRoot) + f, 12));
    const table = H('table', { class: 'smap', 'aria-label': `The notes of the ${scaleName}` },
      H('tbody', {},
        H('tr', {}, H('th', {}, 'Note'), ...frets.map((f, k) => H('td', { class: k ? '' : 'home' }, spell(pcOf(modeRoot) + f)))),
        H('tr', { class: 'iv' }, H('th', {}, 'Interval'), ...frets.map(f => H('td', {}, INTERVALS[f])))));
    const chip = (i: number) => {
      const b = H('button', { type: 'button', class: 'mode-chip', 'aria-pressed': String(v === 'scale' && i === bluesPick), title: `${modeRoot} ${BLUES_SCALES[i][0]}: ${BLUES_SCALES[i][2]}` },
        H('b', {}, modeRoot), ` ${BLUES_SCALES[i][0]}`);
      b.addEventListener('click', () => { bluesPick = i; view = 'scale'; redraw(); });
      return b;
    };
    text = H('div', { class: 'ds-text' },
      H('p', { class: 'ds-title' }, H('b', {}, scaleName[0].toUpperCase() + scaleName.slice(1)), ` · ${what}`, info(id)),
      table, H('p', { class: 'mg-head' }, 'Scales'), H('div', { class: 'modes blues' }, H('div', { class: 'mg-chips' }, ...BLUES_SCALES.map((_, i) => chip(i)))));
  } else {
    scaleName = `${modeRoot} ${MODES[modePick][0]}`; showPcs = names.map(pcOf); backPcs = showPcs;

    // ---- the text: the scale (or mode) from its home, and the modes
    const rows = MAJ.map((_, k) => {
      const f = mod(MAJ[(modePick + k) % 7] - MAJ[modePick], 12), acc = f - MAJ[k];
      const formula = (acc ? (acc < 0 ? '♭' : '♯') : '') + (k + 1);
      return { name: names[(modePick + k) % 7], deg: String(k + 1), formula, ...interval(k, acc, f) };
    });
    const table = H('table', { class: 'smap', 'aria-label': `The notes of ${modeRoot} ${MODES[modePick][0]} from home` },
      H('tbody', {},
        H('tr', {}, H('th', {}, 'Note'), ...rows.map((r, k) => H('td', { class: k ? '' : 'home' }, r.name))),
        H('tr', { class: 'iv' }, H('th', {}, 'Interval'), ...rows.map(r => H('td', { title: `${r.long}, ${r.semis} half step${r.semis === 1 ? '' : 's'} above ${modeRoot}` },
          r.formula, H('small', {}, r.short))))));
    const chip = (i: number) => {
      const b = H('button', { type: 'button', class: 'mode-chip', 'aria-pressed': String(i === modePick), title: `${names[i]} ${MODES[i][0]}: ${MODES[i][1]}` },
        H('b', {}, names[i]), ` ${MODES[i][0]}`);
      b.addEventListener('click', () => { modePick = i; view = 'scale'; redraw(); });
      return b;
    };
    const chips = H('div', { class: 'modes', role: 'group', 'aria-label': 'Mode' }, ...MODE_GROUPS.map(([g, is]) =>
      H('div', { class: 'mode-group', role: 'group', 'aria-label': `${g} modes` }, H('span', { class: 'mg-label' }, g), H('div', { class: 'mg-chips' }, ...is.map(chip)))));
    const isKey = modePick === (home.minor ? 5 : 0);
    text = H('div', { class: 'ds-text' },
      H('p', { class: 'ds-title' }, H('b', {}, `${modeRoot} ${MODES[modePick][0]}`), ` · ${isKey ? keyName : MODES[modePick][1]}`, info('keyNeck')),
      table, H('p', { class: 'mg-head' }, 'Modes', info('modes')), chips);
  }

  // ---- what is shown: the 1, each note's name and label, the notes drawn bold
  const all = boxes(pcOf(home.name), home.minor), bx = all[boxIndex()];
  const one = v === 'chord' ? c!.root : modeRoot;
  const onePc = pcOf(one), homePc = pcOf(home.name);
  const nameOf = (pc: number) => pretty((v === 'chord' ? c!.notes.find(n => pcOf(n) === pc) ?? sc!.notes.find(n => pcOf(n.name) === pc)?.name : undefined)
    ?? (bl ? spell(pc) : names.find(n => pcOf(n) === pc) ?? spell(pc)));
  const ivOf = (pc: number) => {
    if (v === 'scale') return degree(one, nameOf(pc));
    const i = c!.notes.findIndex(n => pcOf(n) === pc);
    if (i >= 0) return c!.formula[i];
    return sc!.notes.find(n => pcOf(n.name) === pc)?.label ?? degree(one, nameOf(pc), true);
  };
  const { svg, x, y } = neckFrame(bx, all, keyName, home.minor,
    `The ${keyName} neck: ${v === 'chord' ? c!.name : scaleName}, ${st.all ? 'all boxes' : `the ${bx.shape} box`}`,
    FW, { sp: 24, shade: !st.all, onPick: () => { if (st.all) { st.all = false; save(); } }, all: { on: st.all, pick: set(() => { st.all = true; }) } });
  const inside = (f: number, b = bx) => (f === 0 ? b.lo === 0 : f >= b.lo && f <= b.hi);
  const bold = new Map<string, number>();       // "string,fret" → pitch class
  const tri = new Set<string>();                // of those, the triads' notes not in the shape
  const under: SVGElement[] = [];               // drawn under the dots: triads' links, barres
  const muted: number[] = [];
  let caption: Node[] = [];

  if (v === 'scale') {
    for (let s = 0; s < 6; s++) for (let f = 0; f <= 15; f++) {
      const pc = pcAt(s, f);
      if (showPcs.includes(pc) && (st.all || inside(f))) bold.set(`${s},${f}`, pc);
    }
  }
  if (v === 'chord' && st.shape) {
    // the fullest shape in the box (one note per string), the fewest fingers first; in all boxes, each box's own
    const p = parts(c!);
    const fit = (b: typeof bx) => boxVoicings(p.pcs, p.bass, p.optional, b).sort((a, z) => z.midi.length - a.midi.length || a.fingers - z.fingers);
    const sel = `${c!.name}|${bx.lo}`;
    if (shapeFor !== sel) { shapeFor = sel; shapePick = 0; }
    const here = fit(bx), pickV = here[Math.min(shapePick, here.length - 1)] ?? null;
    const shown: Voicing[] = st.all ? all.map(b => fit(b)[0]).filter((q): q is Voicing => !!q) : pickV ? [pickV] : [];
    for (const w of shown) {
      w.frets.forEach((f, s) => { if (f !== null) bold.set(`${s},${f}`, mod(TUNING[s] + f, 12)); });
      if (w.barre !== null) {
        const ss = w.frets.map((f, s) => [f, s] as const).filter(([f]) => f !== null);
        const from = ss.find(([f]) => f === w.barre)![1], to = ss[ss.length - 1][1];
        under.push(S('line', { x1: x(w.barre), y1: y(from), x2: x(w.barre), y2: y(to), class: 'fd-barre' }));
      }
    }
    if (!st.all && pickV) pickV.frets.forEach((f, s) => { if (f === null) muted.push(s); });
    const prevVs = st.adv && previous && previous.name !== c!.name ? boxVoicings(previous.pcs, previous.bass, [], bx) : [];
    const moves = (w: Voicing) => (prevVs.length ? Math.min(...prevVs.map(u => handMove(u, w))) : null);
    const kind = (w: Voicing) => w.barre !== null ? `barre at fret ${w.barre}` : w.frets.some(f => f === 0) ? 'open' : `fret ${w.pos}`;
    const fmt = (d: number) => (d % 1 ? d.toFixed(1) : String(d));
    if (st.all) caption = [H('p', { class: 'cc-shape' }, `The fullest ${c!.name} shape in each box.`)];
    else if (!pickV) caption = [H('p', { class: 'cc-shape' }, `No ${c!.name} shape with ${pretty(c!.bass ?? c!.root)} in the bass fits this box; try the next one.`)];
    else {
      const m = moves(pickV);
      caption = [H('div', { class: 'alts', role: 'group', 'aria-label': 'Shapes in this box' },
        ...here.map((w, i) => {
          const d = moves(w);
          const b = H('button', { type: 'button', class: 'alt fs', 'aria-pressed': String(w === pickV),
            title: `${fretString(w)} · ${kind(w)}` + (d !== null ? ` · the hand moves ${fmt(d)} half steps from ${previous!.name}` : '') }, fretString(w));
          b.addEventListener('click', () => { shapePick = i; redraw(); });
          return b;
        }),
        H('span', { class: 'cc-shape' }, kind(pickV), ...(m !== null ? [H('span', { class: 'mv' }, ` · moves ${fmt(m)} from ${previous!.name}`)] : [])))];
    }
  }
  if (v === 'chord' && st.triads) {
    // the chord's triads in close position on a string set (or all four), every inversion; a chord of four
    // notes or more offers the triads inside it (G7: G and B°)
    const own = sc ? triadsIn(c!, sc) : [];
    if (own.length) {
      if (triadFor !== c!.name) { triadFor = c!.name; triadPick = 0; }
      const t = own[Math.min(triadPick, own.length - 1)];
      let n = 0;
      for (const tr of closeTriads(t.pcs)) {
        if ((st.set >= 0 && tr.set !== st.set) || (!st.all && !inBox(tr.frets, bx))) continue;
        n++;
        tr.frets.forEach((f, i) => {
          const at = `${tr.set + i},${f}`;
          if (!bold.has(at)) { bold.set(at, pcAt(tr.set + i, f)); if (st.shape) tri.add(at); }
        });
        under.push(S('polyline', { points: tr.frets.map((f, i) => `${x(f)},${y(tr.set + i)}`).join(' '), class: 'fd-link' }));
      }
      if (!n) caption.push(H('p', { class: 'cc-shape' }, `No ${t.name} triad on ${st.set >= 0 ? `strings ${['4–6', '3–5', '2–4', '1–3'][st.set]}` : 'any string set'} in this box; try another box or set.`));
      if (own.length > 1) caption.push(H('div', { class: 'alts' }, H('span', { class: 'cc-note' }, 'Triad:'),
        seg('Triad', own.map((q, i) => [String(i), q.name] as const), String(triadPick), q => { triadPick = +q; redraw(); })));
    } else caption.push(H('p', { class: 'cc-shape' }, `${c!.name} holds no triad.`));
  }

  // ---- the dots: the backdrop (the key's notes, small and dim), then the notes shown
  const label = nameOf;
  for (let s = 0; s < 6; s++) for (let f = 0; f <= 15; f++) {
    const pc = pcAt(s, f);
    if (bold.has(`${s},${f}`) || !backPcs.includes(pc) || (f === 0 && muted.includes(s))) continue;
    const cls = pc === homePc ? ' home' : '';
    svg.append(S('circle', { cx: x(f), cy: y(s), r: 7, class: 'sc-dot dim' + cls }),
      S('text', { x: x(f), y: y(s) + 3, class: 'sc-lab dim' + cls, 'text-anchor': 'middle' }, label(pc)));
  }
  svg.append(...under);
  for (const s of muted) { const cx = X0 - 14, cy = y(s); svg.append(S('path', { d: `M${cx - 3.5} ${cy - 3.5}l7 7M${cx + 3.5} ${cy - 3.5}l-7 7`, class: 'fd-x' })); }
  for (const [at, pc] of bold) {
    const [s, f] = at.split(',').map(Number);
    const cls = (pc === onePc ? ' one' : pc === homePc ? ' home' : '') + (tri.has(at) ? ' tri' : '');
    const g = S('g', { class: 'sc-note' + cls });
    g.append(S('title', {}, `${nameOf(pc)}: ${ivOf(pc)} from ${pretty(one)}${pc === homePc && pc !== onePc ? `; the key’s home` : ''} (string ${6 - s}, fret ${f})`),
      S('circle', { cx: x(f), cy: y(s), r: 9, class: 'sc-dot' + cls }),
      S('text', { x: x(f), y: y(s) + 3.8, class: 'sc-lab' + cls, 'text-anchor': 'middle' }, label(pc)),
      // the interval at the dot's upper right; on an open string at its upper left, clear of the nut
      S('text', f === 0 ? { x: x(f) - 10.5, y: y(s) - 5.5, class: 'sc-iv', 'text-anchor': 'end' } : { x: x(f) + 10.5, y: y(s) - 5.5, class: 'sc-iv' }, ivOf(pc)));
    svg.append(g);
  }

  // ---- the controls: one row over the neck; Simple/Advanced, which changes the whole dock, at its right
  const toggle = (k: 'shape' | 'triads', l: string, tip: string) => {
    const b = H('button', { type: 'button', 'aria-pressed': String(st[k]), title: tip }, l);
    b.addEventListener('click', set(() => { st[k] = !st[k]; if (!st.shape && !st.triads) st[k === 'shape' ? 'triads' : 'shape'] = true; }));
    return b;
  };
  const layers = v === 'chord' ? H('div', { class: 'seg small', role: 'group', 'aria-label': 'Show the chord as' },
    toggle('shape', 'Shape', 'The chord’s fullest shape in the box'),
    toggle('triads', 'Triads', 'Its triads in close position, every inversion, linked (over the shape: blue rings)'))
    : c ? H('button', { type: 'button', class: 'ds-back', title: `Show ${c.name} on the neck again` }, `Show ${c.name}`) : null;
  if (layers?.classList.contains('ds-back')) layers.addEventListener('click', () => { view = 'chord'; chordMode(); redraw(); });
  const strings = v === 'chord' && st.triads
    ? seg('Strings', [['-1', 'All'], ['3', '1–3'], ['2', '2–4'], ['1', '3–5'], ['0', '4–6']].map(([a, b]) => [a, b, a === '-1' ? 'Every string set' : `Strings ${b} (1 is high E)`] as const), String(st.set), q => set(() => { st.set = +q; })()) : null;
  const detail = seg('Detail', [['simple', 'Simple'], ['advanced', 'Advanced', 'Adds the chord scale, avoid notes and upper triads']] as const, st.adv ? 'advanced' : 'simple', q => set(() => { st.adv = q === 'advanced'; })());
  detail.classList.add('ds-detail');
  // what the neck shows, named: a kind tag (Chord or Scale), the name in bold, then how it is counted
  const cap = (t: string) => t[0].toUpperCase() + t.slice(1);
  const sub = H('p', { class: 'ds-what' }, H('span', { class: 'ds-kind' }, v === 'chord' ? 'Chord' : 'Scale'),
    H('b', {}, v === 'chord' ? c!.name : cap(scaleName)),
    H('span', { class: 'ds-how' }, v === 'chord' ? `its scale ${sc!.name} · counted from ${pretty(one)}` : `counted from ${pretty(one)}`));
  const tools = H('div', { class: 'ds-tools' }, ...[layers, strings].filter((q): q is NonNullable<typeof q> => !!q), detail);
  const neck = H('div', { class: 'ds-neck' }, tools, svg,
    H('div', { class: 'ds-foot' }, sub, ...(caption.length ? [H('div', { class: 'ds-row' }, ...caption)] : [])));

  const parts_: Node[] = [text, neck];
  if (st.adv) {
    const pane = H('div', { class: 'ds-adv-in' });
    if (bl) bl.advanced(pane, c); else renderAdvanced(pane, c, key, o.ev);
    parts_.push(H('div', { class: 'ds-adv', 'aria-label': 'Advanced' }, pane));
  }
  el.replaceChildren(H('div', { class: 'dock-scale' + (st.adv ? ' adv' : '') }, ...parts_));
}
