// The dock under the map: one fretboard for the key. The key's seven notes cover the whole neck, dimmed, as a
// backdrop; on top, what is looked at is drawn bold: the scale (or one of its modes), or
// the chord on display (its shape, or its triads on a string set), in the picked box or in all five. Notes are
// named by letter, with the interval beside it; an interval counts from the 1 of what is shown, drawn red: the mode's
// own root (D Dorian counts from D: 1 2 ♭3 4 5 6 ♭7) or the chord's root (G7: 1 3 5 ♭7, the other notes as
// tensions 9 11 13). The key's home is marked by a red star at each of its dots. Beside the neck, the scale's
// table and its modes. The chord scale, avoid notes and upper triads are in the right panel (chordShapes.ts).
import { saysLess } from './chordRead';
import { mod } from '../core/cd';
import { isStandard } from './grips';
import { bluesChordScale, chordScale, triadsIn, triadsOver, type ChordScale } from './chordScale';
import { parts } from './chordShapes';
import type { TypedChord } from './chordText';
import { info } from './info';
import { bandX, boxIndex, copyOf, FW, neckFrame, pcAt, X0 } from './neck';
import { H, S, warnIcon, starPath } from './svg';
import { INTERVALS, intervalNote, pcOf, pretty, spellUp } from './theory';
import type { Key } from './transitions';
import { bluesInBox, boxes, boxShapes, chordShapeIn, closeTriads, fingersFor, fretString, inBox, LAST_FRET, scaleInBox, shapeOf, TUNING, type Box, type Voicing } from './voicings';



// ---------------------------------------------------------------- what the dock remembers
type View = 'scale' | 'chord';
// a chord shows as its shape, its triads, or both laid over each other (never neither)
// set: the triads' string set, 0 the three low strings (6–4) … 3 the three high (3–1), −1 all. It opens on the top
// three, where triads are first taught and where players comp (decision 10); kept as "triadSet", so a choice made
// before that gives way to it
interface State { shape: boolean; triads: boolean; set: number; all: boolean; fingers: boolean }
const STORE = 'harmonica-neck';
const st: State = { shape: true, triads: false, set: 3, all: false, fingers: false };
try {
  const kept = JSON.parse(localStorage.getItem(STORE) ?? '{}');
  kept.set = kept.triadSet;
  for (const k of Object.keys(st) as (keyof State)[]) if (typeof kept[k] === typeof st[k]) (st as unknown as Record<string, unknown>)[k] = kept[k];
  if (!st.shape && !st.triads) st.shape = true;
} catch { /* none kept */ }
const save = () => { try { localStorage.setItem(STORE, JSON.stringify({ ...st, set: undefined, triadSet: st.set })); } catch { /* no storage */ } };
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

/** the triads' string sets by index (0: the three low strings), named from the low E, 6, as players count them */
const SETS = ['6–4', '5–3', '4–2', '3–1'];
/** a close triad by its bass: the root, the 3rd or the 5th lowest */
const INV = ['root position', '1st inversion', '2nd inversion'], INV_TAG = ['R', '1st', '2nd'];
const STRETCH = 'a five-fret stretch near the nut, easier higher up';
/** a close triad's tag and its title, by the note in the bass: R, 1st, 2nd; a sus triad, with no 3rd to invert on,
 *  names its bass note, 4th (or 2nd) and 5th (R7F10) */
export function invTag(pcs: number[], inv: number): [string, string] {
  const third = mod(pcs[1] - pcs[0], 12), sus = third === 5 ? '4th' : third === 2 ? '2nd' : null;
  if (!sus || !inv) return [INV_TAG[inv], INV[inv]];
  const tag = inv === 1 ? sus : '5th';
  return [tag, `the ${tag} in the bass`];
}
/** a chord tone's label as a word: 1 the root, 5 the 5th, ♭7 the ♭7th, 11 the 11th */
const ordinal = (l: string) => l === '1' ? 'root' : l.replace(/\d+$/, n => n + (/1\d$/.test(n) ? 'th' : n.endsWith('1') ? 'st' : n.endsWith('2') ? 'nd' : n.endsWith('3') ? 'rd' : 'th'));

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
  /** the Blues view: the same neck, with the blues' scales beside it */
  blues?: boolean;
  /** the learner's level: Beginner sees the key's notes and the chord's shape; Advanced adds inversions and avoid notes */
  level?: 'beginner' | 'intermediate' | 'advanced';
  /** a move on show: its two chords, source first, each in its color on the map (the selection near-black, the
   *  other chord blue); the one pressed is on the neck, and a click turns the neck to the other */
  pair?: { items: { name: string; role: 'sel' | 'other' }[]; on: number; pick(i: number): void };
}

// the Blues view's scales, as frets above its root: what the text beside the neck offers in place of the modes
const BLUES_SCALES: [string, number[], string, Parameters<typeof info>[0]][] = [
  ['minor pentatonic', [0, 3, 5, 7, 10], 'the three roots and their ♭7s', 'pentatonic'],
  ['blues scale', [0, 3, 5, 6, 7, 10], 'the minor pentatonic and the ♭5', 'bluesScale'],
  ['major pentatonic', [0, 2, 4, 7, 9], 'the 3rds of the I and the IV, no ♭7s', 'majorPentatonic'],
];
const BLUES_BACK = [0, 2, 3, 4, 5, 6, 7, 9, 10];     // the backdrop: both pentatonics and the ♭5
let bluesPick = 0;
let shapeFor = '', shapePick = 0, triadFor = '', triadPick = 0;

// the neck's legend: open at first (F62), then as the reader left it, remembered
/** the open legend card's placing, kept for the one observer below (the neck is drawn afresh on every change) */
let placeLegend = () => {};
new ResizeObserver(() => requestAnimationFrame(() => placeLegend())).observe(document.body);
/** the map has a new view (the panels fitted again): the neck's legend card finds its place again */
export const placeNeckLegend = () => requestAnimationFrame(() => placeLegend());
let nkLegendOpen = (() => { try { return localStorage.getItem('harmonica-neck-legend') !== '0'; } catch { return true; } })();
/** the legend's mark, as the map's: a key's marks in a column */
const legendIcon = () => {
  const g = S('svg', { viewBox: '0 0 20 20', width: 18, height: 18, 'aria-hidden': 'true' });
  g.append(S('path', { d: 'M3.2 6.2 L5.2 2.8 L7.2 6.2 Z M3.2 9.2 L7.2 9.2 L5.2 12.6 Z', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linejoin': 'round' }),
    S('path', { d: 'M3.2 16 H7.2 M10 4.8 H17 M10 10.4 H17 M10 16 H17', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round' }));
  return g;
};

/** a chart as written ('x32010', 'x-10-12-12-12-10') back to frets */
const chartFrets = (c: string) => (c.includes('-') ? c.split('-') : [...c]).map(x => (x === 'x' ? null : Number(x)));

export function renderDock(el: HTMLElement, o: DockInput) {
  const { T, home, key, keyName, chord: c } = o;
  const beginner = o.level === 'beginner', advanced = o.level === 'advanced';
  // Beginner: the key's own scale (no modes to turn to), the chord's shape alone (no triads), one box at a time
  if (beginner && !o.blues) modePick = home.minor ? 5 : 0;
  const triadsOn = st.triads && !beginner, shapeOn = st.shape || beginner, allOn = st.all && !beginner;
  const redraw = () => renderDock(el, o);
  const set = (f: () => void) => () => { f(); save(); redraw(); };
  const names = MAJ.map((f, i) => pretty(spellUp(T, i, f)));        // T major, from T: the key's seven notes
  const keyId = `${T}|${home.minor}`;
  if (modeFor !== keyId) { modeFor = keyId; modePick = home.minor ? 5 : 0; }
  // in the blues a dominant 7th's own scale is its Mixolydian; another chord there gets no scale line (G7)
  const blSc = o.blues && c ? bluesChordScale(c) : null, blDom = !!blSc;
  const sc = c ? blSc ?? chordScale(c, key) : null;
  // notes the app cannot name (C D♭ D) have no chord scale and no avoid notes: their notes and numbers only (SAY-1)
  const less = !!c && (saysLess(c) || (!!o.blues && !blDom));
  // the chord's scale as one of the key's modes (Em in C: E Phrygian), or -1 (E7 in A minor: E Phrygian dominant).
  // The table beside the neck never follows the chord by itself: the reader turns it, from the chips or the caption
  // (the chord scale's name may carry a gloss, "C Ionian (major)": the mode is the name before it)
  const chordModeIx = sc && !o.blues ? MAJ.findIndex((_, i) => sc.name.replace(/ \(.*\)$/, '') === `${names[i]} ${MODES[i][0]}`) : -1;
  const keyMode = home.minor ? 5 : 0;
  const v: View = c ? view : 'scale';
  const bl = o.blues;
  const modeRoot = bl ? home.name : names[modePick];
  const spell = (pc: number) => intervalNote(home.name, pc - pcOf(home.name));
  let scaleName: string, showPcs: number[], backPcs: number[], text: HTMLElement;
  if (bl) {
    // ---- the text, in the blues: the scale picked, from the blues' root, and the three scales (Beginner: the
    // minor pentatonic, by its notes)
    if (beginner) bluesPick = 0;
    const [nm, frets, what, id] = BLUES_SCALES[bluesPick];
    scaleName = `${modeRoot} ${nm}`; showPcs = frets.map(f => mod(pcOf(modeRoot) + f, 12)); backPcs = BLUES_BACK.map(f => mod(pcOf(modeRoot) + f, 12));
    const table = H('table', { class: 'smap', 'aria-label': `The notes of the ${scaleName}` },
      H('tbody', {},
        H('tr', {}, H('th', {}, 'Note'), ...frets.map((f, k) => H('td', { class: k ? '' : 'home' }, spell(pcOf(modeRoot) + f)))),
        ...(beginner ? [] : [H('tr', { class: 'iv' }, H('th', {}, 'Interval'), ...frets.map(f => H('td', {}, INTERVALS[f])))])));
    const chip = (i: number) => {
      const b = H('button', { type: 'button', class: 'mode-chip', 'aria-pressed': String(v === 'scale' && i === bluesPick), title: `${modeRoot} ${BLUES_SCALES[i][0]}: ${BLUES_SCALES[i][2]}` },
        H('b', {}, modeRoot), ` ${BLUES_SCALES[i][0]}`);
      b.addEventListener('click', () => { bluesPick = i; view = 'scale'; redraw(); });
      return b;
    };
    text = H('div', { class: 'ds-text' },
      H('p', { class: 'ds-title' }, H('b', {}, scaleName[0].toUpperCase() + scaleName.slice(1)), ` · ${what}`, info(id)),
      table, ...(beginner ? [] : [H('p', { class: 'mg-head' }, 'Scales'), H('div', { class: 'modes blues' }, H('div', { class: 'mg-chips' }, ...BLUES_SCALES.map((_, i) => chip(i))))]));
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
      // the key's own scale (A Aeolian in A minor) wears the home's red ring, picked or not
      const b = H('button', { type: 'button', class: 'mode-chip' + (i === keyMode ? ' key' : ''), 'aria-pressed': String(i === modePick),
        title: `${names[i]} ${MODES[i][0]}: ${MODES[i][1]}${i === keyMode ? `; the scale of ${keyName}, the key you picked` : ''}` },
        H('b', {}, names[i]), ` ${MODES[i][0]}`);
      b.addEventListener('click', () => { modePick = i; view = 'scale'; redraw(); });
      return b;
    };
    const chips = H('div', { class: 'modes', role: 'group', 'aria-label': 'Mode' }, ...MODE_GROUPS.map(([g, is]) =>
      H('div', { class: 'mode-group', role: 'group', 'aria-label': `${g} modes` }, H('span', { class: 'mg-label' }, g), H('div', { class: 'mg-chips' }, ...is.map(chip)))));
    const isKey = modePick === (home.minor ? 5 : 0);
    text = beginner
      ? H('div', { class: 'ds-text' }, H('p', { class: 'ds-title' }, H('b', {}, `The notes of ${keyName}`), info('keyNeck')),
        H('table', { class: 'smap', 'aria-label': `The notes of ${keyName}` }, H('tbody', {},
          H('tr', {}, H('th', {}, 'Note'), ...rows.map((r, k) => H('td', { class: k ? '' : 'home' }, r.name))))))
      : H('div', { class: 'ds-text' },
        H('p', { class: 'ds-title' }, H('b', {}, `${modeRoot} ${MODES[modePick][0]}`), ` · ${isKey ? keyName : MODES[modePick][1]}`, info('keyNeck')),
        table, H('p', { class: 'mg-head' }, 'Modes', info('modes')), chips);
  }

  // ---- what is shown: the 1, each note's name and label, the notes drawn bold
  // the major pentatonic in its own five boxes, those of the minor pentatonic three frets below (A major
  // pentatonic: F♯ minor's, A major's), two notes on every string (G14)
  const majPent = bl && v === 'scale' && BLUES_SCALES[bluesPick][0] === 'major pentatonic';
  const all = boxes(pcOf(home.name), home.minor && !majPent), bx = all[boxIndex()];
  // the lowest box comes again 12 frets up (F35), the 12th fret its new nut: picking it lights both, and what is drawn
  // at the nut is drawn there note for note
  const copy = copyOf(bx, all), lowCopy = all[0].again ?? null;
  const inPicked = (frets: (number | null)[]) => inBox(frets, bx) || (!!copy && inBox(frets, copy));
  const one = v === 'chord' ? c!.root : modeRoot;
  const onePc = pcOf(one), homePc = pcOf(home.name);
  // a chord tone as the chord spells it; any other note of the key as the key does (F, not G♯ Dorian's E♯); the rest
  // as the chord's scale does
  const keyNote = (pc: number) => (bl ? undefined : names.find(n => pcOf(n) === pc));
  const nameOf = (pc: number) => pretty((v === 'chord' ? c!.notes.find(n => pcOf(n) === pc) ?? keyNote(pc) ?? sc!.notes.find(n => pcOf(n.name) === pc)?.name : undefined)
    ?? (bl ? spell(pc) : names.find(n => pcOf(n) === pc) ?? spell(pc)));
  const ivOf = (pc: number) => {
    // (a blues scale's note by the blues' own count, as its table and panel give it: the added note is the ♭5, also
    // where it is written A in E♭, not B𝄫: R7F8)
    if (v === 'scale') return bl ? INTERVALS[mod(pc - onePc, 12)] : degree(one, nameOf(pc));
    const i = c!.notes.findIndex(n => pcOf(n) === pc);
    if (i >= 0) return c!.formula[i];
    return sc!.notes.find(n => pcOf(n.name) === pc)?.label ?? degree(one, nameOf(pc), true);
  };
  // ---- what the chord has in each box: its shapes, its triads. A box with nothing to show is dimmed, its name
  // saying why; a string set with no triad in the box is dimmed in the row over the neck
  const p = v === 'chord' ? parts(c!) : null;
  const fit = (b: typeof bx) => boxShapes(p!.pcs, p!.bass, p!.optional, b, p!.voice, !beginner);     // drop-3 voicings from Intermediate (decision 9)
  const shapesIn = v === 'chord' && shapeOn ? all.map(b => fit(b)) : null;
  // the chord's triads (a chord of four notes or more offers the triads inside it, G7: G and B°); where the set
  // picked has none here, the first that has one is shown (the pick itself is kept for the next chord)
  const own = v === 'chord' && sc ? triadsIn(c!, sc) : [];
  if (own.length && triadFor !== c!.name) { triadFor = c!.name; triadPick = 0; }
  const triT = own.length ? own[Math.min(triadPick, own.length - 1)] : null;
  const triAll = triT ? closeTriads(triT.pcs, LAST_FRET) : [];
  const here = triAll.filter(tr => allOn || inPicked(tr.frets));
  const hasSet = SETS.map((_, k) => here.some(tr => tr.set === k));
  const setNow = st.set < 0 ? (here.length ? -1 : null) : hasSet[st.set] ? st.set : (k => k >= 0 ? k : null)(hasSet.indexOf(true));
  // the shape picked belongs to this chord in this box: a new chord or box starts from its first
  if (v === 'chord' && shapeOn) { const sel = `${c!.name}|${bx.lo}`; if (shapeFor !== sel) { shapeFor = sel; shapePick = 0; } }
  const minorChord = v === 'chord' && c!.formula.includes('♭3') && !c!.formula.includes('3');
  // the shape in the copy: the one drawn at the nut moved 12 frets, its open strings fretted at the 12th (the open C
  // x32010 becomes x-15-14-12-13-12), where a hand holds it there; else the copy's own first shape. Where the home
  // chord's shape would need frets below the nut (B major's C shape, R7F3), that shape is drawn up here: it starts
  // on the 11th fret, a fret under the copy (x-14-13-11-12-11)
  const copyShapes = shapesIn && lowCopy ? fit(lowCopy) : null;
  const octaveOf = (w: Voicing | null, b: Box): Voicing | null => {
    if (!w) return null;
    const fr = w.frets.map(f => (f === null ? null : f + 12));
    return inBox(fr, b) && fingersFor(fr) ? { ...w, frets: fr, midi: w.midi.map(m => m + 12), pos: w.pos + 12, barre: null } : null;
  };
  const shownIn = (i: number) => { const q = shapesIn?.[i]; return q?.length ? q[allOn || all[i] !== bx ? 0 : Math.min(shapePick, q.length - 1)] : null; };
  const ownUp = (): Voicing | null => {
    // (the home chord only: its shape is the box's own, the one `up` sends up the neck, within the box's true
    // frets an octave up, 11–15)
    if (!all[0].up || !lowCopy || onePc !== homePc || minorChord !== home.minor) return null;
    const want = all[0].shape;
    return fit({ shape: all[0].shape, lo: lowCopy.lo - 1, hi: lowCopy.lo + 3 }).find(w => shapeOf(w, onePc, minorChord, want) === want) ?? null;
  };
  // (the shape in the copy, said under its button too)
  const copyV = shapesIn && lowCopy ? ownUp() ?? octaveOf(shownIn(0), lowCopy) ?? copyShapes![0] ?? null : null;
  const why = v === 'chord' ? all.map((b, i) => {
    const shapeOn = !!shapesIn, triOn = triadsOn && !!triT;
    const c2 = i === 0 ? lowCopy : null;
    const noShape = shapeOn && !shapesIn![i].length && !(c2 && copyShapes!.length), noTri = triOn && !triAll.some(tr => inBox(tr.frets, b) || (!!c2 && inBox(tr.frets, c2)));
    if ((shapeOn && !noShape) || (triOn && !noTri) || (!shapeOn && !triOn)) return null;
    const bass = pretty(c!.bass ?? c!.root);
    return [noShape ? `no ${c!.name} shape with ${bass} in the bass fits` : '', noTri ? `no ${triT!.name} triad lies in` : '']
      .filter(Boolean).join(', and ').replace(/^n/, 'N') + ` the ${b.shape} box (frets ${b.lo}–${b.hi})`;
  }) : undefined;
  const { svg, x, y } = neckFrame(bx, all, keyName, home.minor && !majPent,
    `The ${keyName} neck: ${v === 'chord' ? c!.name : scaleName}, ${allOn ? 'all boxes' : `the ${bx.shape} box${copy ? ', and again 12 frets up' : ''}`}`,
    FW, { sp: 30, shade: !allOn, frames: allOn, onPick: () => { if (st.all) { st.all = false; save(); } }, ...(beginner ? {} : { all: { on: allOn, pick: set(() => { st.all = true; }) } }),
      // a chord other than the tonic takes another shape in each box (G in C's G box is its D shape): name that
      // (named from the voicing drawn there, where one is: Bm in G major's C box, frets 7–10, is the Em-shape barre 799777)
      // (each label from the shape drawn in its box: the one picked in the box on show, the first elsewhere and
      // with all boxes on, never a pick left from another chord or box, G12)
      // (a box where no shape of the chord fits names none: RR2F9)
      chord: v === 'chord' ? { name: c!.name, shapes: all.map((b, i) => !shapesIn ? chordShapeIn(b, onePc, minorChord)
        : shapesIn[i].length ? shapeOf(shownIn(i)!, onePc, minorChord, chordShapeIn(b, onePc, minorChord)) || chordShapeIn(b, onePc, minorChord) : ''),
        // (a minor chord with its perfect 5th, m, m6, m7, m(maj7), m9…, is in its "Em shape" (decision 28); a
        // diminished or half-diminished chord keeps the letter: players have no one name for its form)
        minor: minorChord && c!.formula.includes('5'),
        ...(lowCopy ? { again: copyV ? shapeOf(copyV, onePc, minorChord, chordShapeIn(all[0], onePc, minorChord)) || '' : !shapesIn ? chordShapeIn(all[0], onePc, minorChord) : '' } : {}) } : undefined,
      none: why });
  const inside = (f: number, b = bx) => (f === 0 ? b.lo === 0 : (f >= b.lo && f <= b.hi) || (b === bx && !!copy && f >= copy.lo && f <= copy.hi));
  const bold = new Map<string, number>();       // "string,fret" → pitch class
  const tri = new Set<string>();                // of those, the triads' notes not in the shape
  const again = new Set<string>();              // of those, the ones in the lowest box's copy 12 frets up (F35)
  const under: SVGElement[] = [];               // drawn under the dots: triads' links, barres
  const invTags: SVGElement[] = [];             // over them (Advanced): each triad's inversion
  const tagged: { set: number; frets: number[]; inv: number }[] = [];
  const starEls: SVGElement[] = [], linked: { set: number; frets: number[] }[] = [];
  let avoidSeen = false;                        // an avoid note ringed (Advanced): the key under the neck says what it is
  const muted: number[] = [];
  let mutedFar: number[] | null = null;          // past the last fret, where the copy's shape differs (F35)
  const fingerAt = new Map<string, number>();     // "string,fret" → the finger on it (the overlay), once per barre
  let caption: Node[] = [];

  if (v === 'scale') {
    // (in the box at the nut a pitch is played once: the B on the G string's 4th fret is the open B string, so the
    // open E box is 0-3, 0-2, 0-2, 0-2, 0-3, 0-3, two notes a string, as taught: R7F15; but a string keeps two notes,
    // so A major pentatonic's G string keeps its B: 0-2, 0-2-4, 2-4, 2-4, 0-2, 0-2)
    // (the blues scale in one box: the box's minor pentatonic and each ♭5 once, beside the 4 below it, as players
    // learn its boxes: RR2F4)
    const notes: [number, number][] = allOn
      ? [0, 1, 2, 3, 4, 5].flatMap(s => [...Array(LAST_FRET + 1).keys()].filter(f => showPcs.includes(pcAt(s, f))).map(f => [s, f] as [number, number]))
      : (nut => [...nut, ...(copy ? nut.map(([s, f]) => { again.add(`${s},${f + 12}`); return [s, f + 12] as [number, number]; }) : [])])(
        bl && BLUES_SCALES[bluesPick][0] === 'blues scale' ? bluesInBox(pcOf(modeRoot), bx) : scaleInBox(showPcs, bx));
    for (const [s, f] of notes) bold.set(`${s},${f}`, pcAt(s, f));
  }
  const alts: [string, boolean, () => void][] = [];     // [frets, shown, pick]
  let gripNow: Voicing | null = null;                     // the one shape drawn, said under the neck (RNA4)
  if (v === 'chord' && shapeOn) {
    // the first shape in the box (boxShapes' order); in all boxes, each box's own
    const inThis = shapesIn![all.indexOf(bx)], pickV = shownIn(all.indexOf(bx));
    if (!allOn) gripNow = pickV;
    // (and in the lowest box's copy, the same shape an octave up: with that box picked, and with all boxes on)
    const upV = allOn || copy ? copyV : null;
    const shown: Voicing[] = [...(allOn ? all.map((_, i) => shownIn(i)).filter((q): q is Voicing => !!q) : pickV ? [pickV] : []), ...(upV ? [upV] : [])];
    for (const w of shown) {
      w.frets.forEach((f, s) => { if (f !== null) { bold.set(`${s},${f}`, mod(TUNING[s] + f, 12)); if (w === upV) again.add(`${s},${f}`); } });
      // the hand on it: a barre where the index lies across strings (F 133211, and xx3211's two top strings)
      const g = fingersFor(w.frets) ?? [], on1 = g.flatMap((k, s) => (k === 1 ? [s] : []));
      if (on1.length > 1) {
        const bf = w.frets[on1[0]]!;
        under.push(S('line', { x1: x(bf), y1: y(on1[0]), x2: x(bf), y2: y(on1[on1.length - 1]), class: 'fd-barre' }));
      }
      if (st.fingers && !allOn) g.forEach((k, s) => { if (k !== null && !(k === 1 && s !== on1[0])) fingerAt.set(`${s},${w.frets[s]}`, k); });
    }
    // (a muted string's mark at the nut is the shape's there; past the last fret, the copy's, which is next to it)
    if (!allOn && pickV) pickV.frets.forEach((f, s) => { if (f === null) muted.push(s); });
    if (!allOn && upV) { mutedFar = upV.frets.flatMap((f, s) => (f === null ? [s] : [])); if (!pickV) muted.push(...mutedFar); }
    // the neck shows the shape; under it only what it cannot: that no shape fits here
    // (no shape here: its box is dimmed, its name saying why.) The other shapes this box holds: numbered beside
    // Chord Shape in the row over the neck
    if (!allOn && inThis.length > 1) inThis.forEach((w, i) => alts.push([fretString(w), w === pickV, () => { shapePick = i; }]));
  }
  if (v === 'chord' && triadsOn) {
    // the chord's triads in close position on a string set (or all four), every inversion
    if (triT) {
      const t = triT, drawn: typeof here = [];
      for (const tr of here) {
        if (setNow === null || (setNow >= 0 && tr.set !== setNow)) continue;
        tr.frets.forEach((f, i) => {
          const at = `${tr.set + i},${f}`;
          if (!bold.has(at)) { bold.set(at, pcAt(tr.set + i, f)); if (shapeOn) tri.add(at); }
          if (!allOn && copy && inBox(tr.frets, copy) && !inBox(tr.frets, bx)) again.add(at);
        });
        const ln = S('polyline', { points: tr.frets.map((f, i) => `${x(f)},${y(tr.set + i)}`).join(' '), class: 'fd-link' });
        ln.append(S('title', {}, INV[tr.inv] + (tr.stretch ? `: ${STRETCH}` : ''))); under.push(ln);
        linked.push(tr); if (advanced) tagged.push(tr);       // its inversion tagged once every dot is placed (below)
        drawn.push(tr);
      }
      // (a root-position diminished triad on a low set is drawn, and said to be a stretch: decision 29)
      if (drawn.some(tr => tr.stretch)) caption.push(H('p', { class: 'cc-note' }, `Root position on strings ${[...new Set(drawn.filter(tr => tr.stretch).map(tr => SETS[tr.set]))].join(' and ')}: ${STRETCH}.`));
      if (own.length > 1) caption.push(H('div', { class: 'alts' }, H('span', { class: 'cc-note' }, 'Triad:'),
        seg('Triad', own.map((q, i) => [String(i), q.name] as const), String(triadPick), q => { triadPick = +q; redraw(); })));
    } else caption.push(H('p', { class: 'cc-shape' }, `${c!.name} holds no triad.`));
  }

  // (a string a triad shown plays is not muted: the shape's x marks only what nothing on the neck plays, so with the
  // triads on 5–3 over a shape on the top four strings, the 5th string carries the triad's note and no x; Zahid,
  // 2026-12-15)
  if (linked.length) {
    const plays = new Set(linked.flatMap(tr => tr.frets.map((_, i) => tr.set + i)));
    const keep = (xs: number[]) => xs.filter(st => !plays.has(st));
    muted.splice(0, muted.length, ...keep(muted));
    if (mutedFar) mutedFar = keep(mutedFar);
  }
  // ---- the dots: the backdrop (the key's notes, small and dim), then the notes shown
  const label = nameOf;
  // the key's home note: the map's mark, a red star, at the dot's upper left (clear of the finger badge and the
  // inversion tag at its right); red rings are the avoid notes', a red fill the 1
  let homeSeen = false;
  const homes: [number, number, number][] = [];     // [x, y, the dot's radius]: each star placed once all is drawn
  const homeStar = (cx: number, cy: number, r: number) => { homeSeen = true; homes.push([cx, cy, r]); };
  for (let s = 0; s < 6; s++) for (let f = 0; f <= LAST_FRET; f++) {
    const pc = pcAt(s, f);
    if (bold.has(`${s},${f}`) || !backPcs.includes(pc) || (f === 0 && muted.includes(s))) continue;
    // Advanced: the chord scale's avoid notes ringed red (a half step over a chord tone, they clash if held); not in
    // the blues, where the 4 over I7 is a staple
    // (only for a chord of the key, whose scale is one of the key's modes: an outside chord has no context to clash
    // with; and only where the chord is shown, its box, as its shape)
    const av = advanced && v === 'chord' && !bl && sc && !less && !sc.outside && (allOn || inside(f)) ? sc.notes.find(n => n.avoid && pcOf(n.name) === pc) : undefined;
    const cls = (pc === homePc ? ' home' : '') + (av ? ' avoid' : '');
    const dot = S('circle', { cx: x(f), cy: y(s), r: 7, class: 'sc-dot dim' + cls });
    if (av) { dot.append(S('title', {}, `${pretty(av.name)}, the ${av.label}: an avoid note over ${c!.name}`)); avoidSeen = true; }
    svg.append(dot,
      S('text', { x: x(f), y: y(s) + 3, class: 'sc-lab dim' + cls, 'text-anchor': 'middle' }, label(pc)));
    if (pc === homePc) homeStar(x(f), y(s), 7);
  }
  svg.append(...under);
  // a muted string: a red x at both its ends, by the nut and past the last fret, so it reads from anywhere on the neck
  // and its line dotted (the frame draws the six strings low E first)
  const strs = svg.querySelectorAll('.fd-str');
  const far = mutedFar ?? muted;
  for (const s of muted) if (far.includes(s)) strs[s]?.classList.add('muted');
  const xMark = (cx: number, s: number) => { const cy = y(s); svg.append(S('path', { d: `M${cx - 3.5} ${cy - 3.5}l7 7M${cx + 3.5} ${cy - 3.5}l-7 7`, class: 'fd-x' })); };
  for (const s of new Set([...muted])) xMark(X0 - 14, s);
  for (const s of new Set([...far])) xMark(X0 + FW * LAST_FRET + 11, s);
  for (const [at, pc] of bold) {
    const [s, f] = at.split(',').map(Number);
    const cls = (pc === onePc ? ' one' : pc === homePc ? ' home' : '') + (tri.has(at) ? ' tri' : '') + (again.has(at) ? ' again' : '');
    const g = S('g', { class: 'sc-note' + cls });
    g.append(S('title', {}, `${nameOf(pc)}: ${ivOf(pc)} from ${pretty(one)}${pc === homePc && pc !== onePc ? `; the key’s home` : ''} (string ${6 - s}, fret ${f})`),
      // the note's name over its interval, both in the dot
      S('circle', { cx: x(f), cy: y(s), r: 12.5, class: 'sc-dot' + cls }),
      S('text', { x: x(f), y: y(s) - 0.5, class: 'sc-lab' + cls, 'text-anchor': 'middle' }, label(pc)),
      S('text', { x: x(f), y: y(s) + 8.5, class: 'sc-iv' + cls, 'text-anchor': 'middle' }, ivOf(pc)));
    const k = fingerAt.get(at);
    if (k) {     // the finger, a dark badge on the string at the dot's right, clear of every other note of the
      // shape (one note a string, the next string's 30px off); a barre's once, on its lowest string
      const bx_ = x(f) + 18, by = y(s);
      g.append(S('circle', { cx: bx_, cy: by, r: 7, class: 'fd-finger' }),
        S('text', { x: bx_, y: by + 3.5, class: 'fd-finger-n', 'text-anchor': 'middle' }, String(k)));
      g.querySelector('title')!.textContent += `; finger ${k}`;
    }
    if (pc === homePc) homeStar(x(f), y(s), 12.5);
    svg.append(g);
  }
  // Advanced: each triad's inversion (R, 1st, 2nd: the bass, on its lowest string, decides), by its middle note, in
  // the clearest of the spots around it: away from every dot, finger badge, triad line and other tag
  {
    const obst: [number, number, number][] = [];           // [x, y, radius]
    for (let s_ = 0; s_ < 6; s_++) for (let f = 0; f <= LAST_FRET; f++) {
      const at = `${s_},${f}`;
      if (bold.has(at)) obst.push([x(f), y(s_), 12.5]);
      else if (backPcs.includes(pcAt(s_, f))) obst.push([x(f), y(s_), 7]);
      const k = fingerAt.get(at);
      if (k) obst.push([x(f) + 18, y(s_), 7]);
    }
    const segs: [number, number, number, number][] = linked.flatMap(t => t.frets.slice(1).map((f, i) =>
      [x(t.frets[i]), y(t.set + i), x(f), y(t.set + i + 1)] as [number, number, number, number]));
    segs.push([X0, y(0), X0, y(5)]);                           // the nut
    if (!allOn) {                                              // the box's outline
      for (const b of [bx, ...(copy ? [copy] : [])]) {
        const [bx1, bx2] = bandX(b), t0 = y(5) - 9, t1 = y(0) + 9;
        segs.push([bx1, t0, bx2, t0], [bx1, t1, bx2, t1], [bx1, t0, bx1, t1], [bx2, t0, bx2, t1]);
      }
    }
    const segDist = (px: number, py: number, [ax, ay, bx2, by2]: [number, number, number, number]) => {
      const dx = bx2 - ax, dy = by2 - ay, l2 = dx * dx + dy * dy, t = l2 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2)) : 0;
      return Math.hypot(px - ax - t * dx, py - ay - t * dy) - 3;
    };
    const OFFS: [number, number][] = [[22, 0], [-22, 0], [20, -15], [-20, -15], [20, 15], [-20, 15], [0, -17], [0, 17]];
    for (const tr of tagged) {
      const mx = x(tr.frets[1]), my = y(tr.set + 1), R = 8;
      // on the fretboard: not out past the nut among the string names
      const clear = ([dx, dy]: [number, number]) => mx + dx < x(0) - 6 ? -Infinity : Math.min(...obst.map(([ox, oy, r]) => Math.hypot(mx + dx - ox, my + dy - oy) - r),
        ...segs.map(sg => segDist(mx + dx, my + dy, sg))) - R;
      const [dx, dy] = OFFS.reduce((b, o) => (clear(o) > clear(b) + 0.5 ? o : b), OFFS[0]);
      // (a sus triad has no 3rd to invert on: its tag names the note in the bass, the 4th or the 2nd, R7F10)
      const [tag, long] = invTag(triT?.pcs ?? [0, 4, 7], tr.inv);
      const t = S('text', { x: mx + dx, y: my + dy + 4, class: 'inv-tag', 'text-anchor': 'middle' }, tag);
      t.append(S('title', {}, `${long}: ${tr.frets.map((f, i) => pretty(nameOf(pcAt(tr.set + i, f)))).join(' ')} from the bass`));
      invTags.push(t); obst.push([mx + dx, my + dy, R]);
    }
    // the home stars, at the corner of their dot clearest of the rest (the dot itself aside)
    for (const [hx, hy, r] of homes) {
      const k = r * 0.95, sr = r > 10 ? 5.5 : 4.6;
      const corners: [number, number][] = [[-k, -k], [k, -k], [-k, k], [k, k]];
      const clear = ([dx, dy]: [number, number]) => Math.min(
        ...obst.filter(([ox, oy]) => ox !== hx || oy !== hy).map(([ox, oy, rr]) => Math.hypot(hx + dx - ox, hy + dy - oy) - rr),
        ...segs.map(sg => segDist(hx + dx, hy + dy, sg)));
      const [dx, dy] = corners.reduce((b, o) => (clear(o) > clear(b) + 0.5 ? o : b), corners[0]);
      starEls.push(S('path', { d: starPath(hx + dx, hy + dy, sr), class: 'home-star' }));
      obst.push([hx + dx, hy + dy, sr]);
    }
  }
  svg.append(...starEls);
  svg.append(...invTags);
  // the key to what Advanced marks on the neck, only what is drawn
  const neckKey = () => {
    const rootSeen = [...bold.values()].includes(onePc);
    if (!homeSeen && !rootSeen && !avoidSeen && !invTags.length) return null;
    const sw = (...k: SVGElement[]) => { const g = S('svg', { class: 'sw', viewBox: '0 0 28 16', width: 28, height: 16, 'aria-hidden': 'true' }); g.append(...k); return g; };
    const item = (k: SVGElement, t: string) => H('span', { class: 'item' }, k, H('span', {}, t));
    const items = [
      ...(homeSeen ? [item(sw(S('path', { d: starPath(14, 8, 7), class: 'home-star' })), `home: ${pretty(home.name)}, the key’s home note`)] : []),
      ...(rootSeen ? [item(sw(S('circle', { cx: 14, cy: 8, r: 7, class: 'key-root' })),
        `the 1: ${pretty(one)}, the ${v === 'chord' ? 'chord’s root' : 'scale’s first note'}`)] : []),
      ...(avoidSeen ? [item(sw(S('circle', { cx: 14, cy: 8, r: 6.5, class: 'key-avoid' })),
        `avoid note: a half step above a chord tone, it rubs if held over ${c!.name}`)] : []),
      ...(invTags.length ? [item(sw(S('text', { x: 14, y: 12.5, class: 'inv-tag', 'text-anchor': 'middle' }, 'R')),
        triT && [2, 5].includes(mod(triT.pcs[1] - triT.pcs[0], 12)) ? 'R, 4th or 2nd, 5th: the triad’s note in the bass (a sus triad has no 3rd)'
          : 'R, 1st, 2nd: the triad’s inversion (root, 3rd or 5th in the bass)')] : []),
    ];
    // as the map's legend: a round button that opens or folds a card, at the neck's top right; the card floats
    // beside it, so it takes no room of its own; open at first, then remembered
    const card = H('div', { class: 'legend nk-card up' }, H('div', { class: 'keys' }, ...items));
    const btn = H('button', { type: 'button', class: 'lg-btn', 'aria-label': 'Legend of the neck' }, legendIcon());
    // open, the card goes where it hides least: beside the button over the text, or over the neck beside the button
    // or at its far end, scored by how much of the text column, the box and the active dots it would cover
    // (F62: the card opens upward from the neck's top right, over the map's corner, so the neck itself is never covered)
    const place = () => {
      if (!wrap.isConnected) return;
      // the button: right of the "All boxes" pill, level with it (F62: in the room the neck keeps at its right, so
      // it takes no height of its own)
      const pill = svg.querySelector('.boxlab.all') ?? [...svg.querySelectorAll('.boxlab')].pop(), host0 = wrap.parentElement;
      if (pill && host0) {
        const p = pill.getBoundingClientRect(), n = host0.getBoundingClientRect();
        wrap.style.top = `${Math.round(p.top + p.height / 2 - n.top - 12)}px`;
      }
      if (card.hidden) { document.documentElement.style.setProperty('--nk-card-h', '0px'); return; }
      card.classList.toggle('up', matchMedia('(min-width: 1101px)').matches);   // (narrow: the neck is under the map, the card beside its button)
      card.style.top = '';
      if (card.classList.contains('up')) {   // placed on the window, above the button: the dock clips what leaves it
        // above the dock, in the map's column of legends (under the map's own, which gives it the room), so it lies
        // over neither the neck nor the key's chords
        const b = btn.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight;
        const top = (wrap.closest('.dock')?.getBoundingClientRect().top ?? b.top) - h - 6;
        // in the map's column of legends at its right, or else at its left: wherever it covers fewer of the key's own
        // chords (their names carry a numeral) and its diminished chord
        const col = document.querySelector('.mapwrap > .mapside')?.getBoundingClientRect(), mw = document.querySelector('.mapwrap')?.getBoundingClientRect();
        const own = [...document.querySelectorAll('.mapwrap svg g.tri text, .mapwrap svg g.dimlab')]
          .filter(e => e.matches('g.dimlab') || /\([ivIV]+°?\)/.test(e.textContent ?? '')).map(e => e.getBoundingClientRect());
        const covers = (l: number) => own.filter(r => r.left < l + w && r.right > l && r.top < top + h && r.bottom > top).length;
        const right = col && col.width ? col.right - w : b.right - w, leftSide = (mw?.left ?? 0) + 10;
        const left = covers(leftSide) < covers(right) ? leftSide : right;
        document.documentElement.style.setProperty('--nk-card-h', `${Math.round(h + 8)}px`);
        card.style.left = `${Math.max(8, left)}px`; card.style.top = `${Math.max(8, top)}px`;
        return;
      }
      const host = wrap.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight, nk = svg.getBoundingClientRect();
      const lefts = [-(w + 6), 34, nk.right - host.left - w];
      const avoid: [DOMRect, number][] = [
        ...[...(wrap.closest('.dock-scale')?.querySelectorAll('.ds-text > *') ?? [])].map(e => [e.getBoundingClientRect(), 3] as [DOMRect, number]),
        ...[...svg.querySelectorAll('.fd-box')].map(e => [e.getBoundingClientRect(), 1] as [DOMRect, number]),
        ...[...svg.querySelectorAll('circle:not(.dim)')].map(e => [e.getBoundingClientRect(), 2] as [DOMRect, number])];
      const cost = (l: number) => avoid.reduce((sum, [r, k]) => {
        const x = Math.max(0, Math.min(r.right, host.left + l + w) - Math.max(r.left, host.left + l)),
          y = Math.max(0, Math.min(r.bottom, host.top + h) - Math.max(r.top, host.top));
        return sum + k * x * y;
      }, 0) + (host.left + l < 0 || host.left + l + w > innerWidth ? 1e9 : 0);
      card.style.right = 'auto';
      card.style.left = `${lefts.reduce((b, l) => cost(l) < cost(b) ? l : b)}px`;
    };
    const sync = () => { card.hidden = !nkLegendOpen; btn.setAttribute('aria-expanded', String(nkLegendOpen)); btn.title = nkLegendOpen ? 'Hide the legend' : 'Show the legend'; requestAnimationFrame(place); };
    btn.addEventListener('click', () => { nkLegendOpen = !nkLegendOpen; try { localStorage.setItem('harmonica-neck-legend', nkLegendOpen ? '1' : '0'); } catch { /* none */ } sync(); });
    const wrap = H('div', { class: 'nk-legend' }, btn, card);
    placeLegend = place;
    sync();
    return wrap;
  };

  // ---- the controls: one row over the neck, the same in every state (what does not apply is dimmed): the shape;
  // the triads with their strings, the low strings first, as players look for them; the fingers on the shape
  const pressed = (l: string, on: boolean, tip: string, go: () => void, off = false) => {
    const b = H('button', { type: 'button', 'aria-pressed': String(on), title: tip, ...(off ? { 'aria-disabled': 'true', class: 'off' } : {}) }, l);
    b.addEventListener('click', () => { if (!off) set(go)(); });
    return b;
  };
  const either = (k: 'shape' | 'triads') => () => { if (beginner) return; st[k] = !st[k]; if (!st.shape && !st.triads) st[k === 'shape' ? 'triads' : 'shape'] = true; };
  let groups: HTMLElement[] = [];
  if (v === 'chord') {
    const g = (label: string, ...bs: HTMLElement[]) => H('div', { class: 'seg small', role: 'group', 'aria-label': label }, ...bs);
    groups = [
      // a grip players are taught is named as one; any other shape only as a shape that fits (RR3.5: say less)
      g('Chord shape', pressed('Chord Shape', st.shape, 'A shape of the chord in the box: a standard grip first, where one fits', either('shape')),
        ...alts.map(([fr, on, go], i) => pressed(String(i + 1), on, `Shape ${i + 1} of ${alts.length} in this box: ${fr}${isStandard(chartFrets(fr)) ? ', a standard grip' : ''}`, go))),
      g('Triads', pressed('Triads', st.triads, 'Its triads in close position, every inversion, linked (over the shape: blue rings)', either('triads')),
        ...[0, 1, 2, 3, -1].map(k => {
          const none = !!triT && (k < 0 ? !here.length : !hasSet[k]);
          return pressed(k < 0 ? 'All' : SETS[k], st.triads && setNow === k,
            none ? `No ${triT!.name} triad on ${k < 0 ? 'any string set' : `strings ${SETS[k]}`} in ${st.all ? 'any box' : 'this box'}`
              : k < 0 ? 'Triads on every string set' : `Triads on strings ${SETS[k]} (6 is the low E)`, () => { st.set = k; st.triads = true; }, none);
        })),
      g('Fingers', pressed('Fingers', st.fingers && shapeOn && !allOn, shapeOn && !allOn ? 'The fingers to play the shape with: 1 index, 2 middle, 3 ring, 4 little'
        : 'Fingers show on the chord shape in one box', () => { st.fingers = !st.fingers; }, !shapeOn || allOn)),
    ];
    groups[1].classList.add('sets');
    if (!st.triads) groups[1].classList.add('idle');
    // Beginner: the shape and its fingers; the triads come later
    if (beginner) groups.splice(1, 1);
  } else if (c) {
    const back = H('button', { type: 'button', class: 'ds-back', title: `Show ${c.name} on the neck again` }, `Show ${c.name}`);
    back.addEventListener('click', () => { view = 'chord'; redraw(); });
    groups = [back];
  }
  // what the neck shows, named, in one line the same way every time: its kind (Chord or Scale), its name, what
  // its numbers count from, and its scale as the key's scale from another note (or another key's)
  const cap = (t: string) => t[0].toUpperCase() + t.slice(1);
  // the chord's scale, named: where it is one of the key's modes, a chip like theirs that turns the table to it
  const scaleRef = () => {
    const b = H('button', { type: 'button', class: 'mode-chip inline' + (chordModeIx === keyMode ? ' key' : ''), 'aria-pressed': 'false',
      title: `Show ${names[chordModeIx]} ${MODES[chordModeIx][0]} on the neck and beside it` }, H('b', {}, names[chordModeIx]), ` ${MODES[chordModeIx][0]}`);
    b.addEventListener('click', () => { modePick = chordModeIx; view = 'scale'; redraw(); });
    return b;
  };
  // a move on show: its two chords in the line under the neck, in place of the chord's name; a click turns the
  // neck from one to the other
  let pairEl: HTMLElement | null = null;
  if (o.pair) {
    const pr = o.pair;
    const bs = pr.items.map((it, i) => {
      const b = H('button', { type: 'button', class: `pc ${it.role}`, 'aria-pressed': String(view === 'chord' && pr.on === i),
        title: `Show ${it.name} on the neck` }, it.name);
      b.addEventListener('click', () => { view = 'chord'; if (pr.on === i) redraw(); else pr.pick(i); });
      return b;
    });
    const arrow = S('svg', { viewBox: '0 0 16 16', width: 16, height: 16, class: 'pc-arrow', 'aria-hidden': 'true' });
    arrow.append(S('path', { d: 'M2 8h11M9 4l4 4-4 4', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
    pairEl = H('span', { class: 'pair', role: 'group', 'aria-label': 'The move’s two chords on the neck' }, bs[0], arrow, bs[1]);
  }
  // the grip drawn, and whether players are taught it or it is only a shape that fits (RNA4)
  // (and the chord's notes it leaves out, said: C11 without its 3rd, Cm13 without its 5th and 11: decision 24)
  const sounded = gripNow ? new Set(gripNow.frets.flatMap((f, s) => (f === null ? [] : [pcAt(s, f)]))) : new Set<number>();
  const left = gripNow && c ? c.formula.filter((_, i) => !sounded.has(pcOf(c.notes[i]))) : [];
  const grip = gripNow ? [' · ', H('span', { class: 'ds-grip' }, `${fretString(gripNow)}, ${isStandard(gripNow.frets) ? 'a standard grip' : 'a shape that fits'}${left.length ? `, without its ${left.map(ordinal).join(' and ')}` : ''}`)] : [];
  const sub = v === 'chord' && beginner
    // Beginner: the chord, its notes, and its place in the key in plain words
    ? H('p', { class: 'ds-what' }, ...(pairEl ? [pairEl] : [H('span', { class: 'ds-kind' }, 'Chord'), ' ', H('b', {}, c!.name)]), ...grip, ` · ${c!.notes.map(pretty).join(' ')}`,
      ...(sc!.outside && !bl ? [' ', H('span', { class: 'warn' }, '(', warnIcon(), `Outside ${keyName})`)] : [` · in ${keyName}`]))
    : v === 'chord'
    ? H('p', { class: 'ds-what' }, ...(pairEl ? [pairEl] : [H('span', { class: 'ds-kind' }, 'Chord'), ' ', H('b', {}, c!.name)]), ...grip, ...(grip.length ? [' ·'] : []),
      ...(sc!.outside && !bl ? [' ', H('span', { class: 'warn' }, '(', warnIcon(), `Outside ${keyName})`)] : []),
      ' ', H('span', { class: 'ds-how' }, ...(less ? [`numbered from ${pretty(one)}`]
        // (the major pentatonic's 3rd of the I rubs the IV's ♭7: over all three only the minor pentatonic and the
        // blues scale, RNB4)
        : blDom ? [`numbered from ${pretty(one)} · its chord scale, ${sc!.name.replace(/ \(.*\)$/, '')}, ${sc!.how}; over all three chords players mostly use the minor pentatonic and the blues scale, the major pentatonic over the I`]
        : [`numbered from ${pretty(one)} · its scale`, ...(chordModeIx < 0 ? [`, ${sc!.name}, `] : [' ', scaleRef(), ' ']), `is ${sc!.how}`])))
    // (Beginner: the key's scale by its plain name, and no word of numbers the neck does not show there, G16)
    : H('p', { class: 'ds-what' }, ...(pairEl ? [pairEl, ' '] : []), H('span', { class: 'ds-kind' }, 'Scale'), ' ', H('b', {}, cap(beginner && !bl ? `the ${keyName} scale` : scaleName)),
      ...(beginner ? [] : [' ', H('span', { class: 'ds-how' }, `numbered from ${pretty(one)}` + (bl || modePick === (home.minor ? 5 : 0) ? '' : ` · the ${keyName} scale from ${pretty(modeRoot)}`))]));
  const tools = H('div', { class: 'ds-tools' }, ...groups);
  const legendEl = neckKey();
  const neck = H('div', { class: 'ds-neck' }, tools, svg, ...(legendEl ? [legendEl] : []));
  // what the neck shows, in words: under it where the dock stacks; beside it, over the key's column, where they sit
  // side by side (a laptop's window: the neck keeps the height, F33)
  const foot = H('div', { class: 'ds-foot' }, sub, ...(caption.length ? [H('div', { class: 'ds-row' }, ...caption)] : []));

  el.replaceChildren(H('div', { class: 'dock-scale' }, text, neck, foot));
}
