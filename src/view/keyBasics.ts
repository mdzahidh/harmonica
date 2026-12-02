// The Key view's left panel: how a major scale is built, in steps, as the Blues basics builds the blues (and, in
// the dock under the map, the scale on the neck with its modes: renderScale).
// Three fundamentals a 3rd harmonic apart (IV ×3 → I ×3 → V); each with its 3rd and 5th harmonics, a major
// triad (4 : 5 : 6); the seven notes those make, in just intonation against the frets; the minor chords
// that fill in between, the comma that ii needs, the tritone. A minor home is the same seven notes with the
// star on vi. Drawn in the map's locked geometry, (a, b) = 3ᵃ·5ᵇ, spelled from the home's relative major.
import { fret, xy, type Pt } from '../core/cd';
import { info } from './info';
import { H, S } from './svg';
import { mod } from '../core/cd';
import { boxIndex, neckFrame, pcAt } from './neck';
import { pcOf, pretty, spellUp } from './theory';
import { boxes } from './voicings';

const sec = (title: string, key: Parameters<typeof info>[0], ...body: Node[]) =>
  H('section', { class: 'psec' }, H('h3', {}, title, info(key)), ...body);
const arrowSvg = () => {
  const s = S('svg', { viewBox: '0 0 28 12', width: 28, height: 12, 'aria-hidden': 'true' });
  s.append(S('path', { d: 'M1 6 H22 M17 1.5 L23 6 L17 10.5', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  return s;
};
const cents = (n: number, d: number) => 1200 * Math.log2(n / d);
const signed = (c: number) => Math.abs(c) < 0.5 ? '0¢' : `${c > 0 ? '+' : '−'}${Math.abs(c).toFixed(0)}¢`;

// the seven notes, as lattice steps from the tonic (the map's places: F C G D on the fifths, A E B a major
// 3rd above), with their just ratios; and D a comma lower (10/9), where ii takes it
type N = { deg: string; at: Pt; ratio: [number, number]; semis: number; steps: number };
const NOTES: N[] = [
  { deg: '1', at: [0, 0], ratio: [1, 1], semis: 0, steps: 0 }, { deg: '2', at: [2, 0], ratio: [9, 8], semis: 2, steps: 1 },
  { deg: '3', at: [0, 1], ratio: [5, 4], semis: 4, steps: 2 }, { deg: '4', at: [-1, 0], ratio: [4, 3], semis: 5, steps: 3 },
  { deg: '5', at: [1, 0], ratio: [3, 2], semis: 7, steps: 4 }, { deg: '6', at: [-1, 1], ratio: [5, 3], semis: 9, steps: 5 },
  { deg: '7', at: [1, 1], ratio: [15, 8], semis: 11, steps: 6 },
];
const D_LOW: Pt = [-2, 1];
const F_HIGH: Pt = [3, -1];         // 27/20: the F of vii° (B D F, two minor 3rds up from B), a comma above IV's 4/3          // 10/9: the D of ii (D F A), a syntonic comma (81/80, 22¢) under 9/8

/** a piece of the map: the given notes (the step's new ones drawn bold), its ▲ / ▼ triangles, home's star */
function miniLattice(T: string, o: { notes: Pt[]; fresh?: Pt[]; up?: Pt[]; dn?: Pt[]; home?: Pt; dim?: { at: Pt[]; label: string } }) {
  const P = (p: Pt): Pt => { const [x, y] = xy(p); return [x, -y]; };
  const all = o.notes, k = 44, R = 12, pad = R + 8;
  const ps = all.map(P), x0 = Math.min(...ps.map(p => p[0])), y0 = Math.min(...ps.map(p => p[1]));
  const W = (Math.max(...ps.map(p => p[0])) - x0) * k + 2 * pad, Hh = (Math.max(...ps.map(p => p[1])) - y0) * k + 2 * pad;
  const at = (p: Pt): Pt => { const [x, y] = P(p); return [(x - x0) * k + pad, (y - y0) * k + pad]; };
  // drawn at its own size, never stretched (a three-note row would otherwise fill the panel)
  const s = S('svg', { class: 'mini', viewBox: `0 0 ${W.toFixed(1)} ${Hh.toFixed(1)}`, role: 'img', 'aria-label': 'A piece of the map', style: `max-width:${W.toFixed(0)}px` });
  const has = new Set(all.map(p => p.join())), id = (p: Pt) => p.join();
  const tri = (k: 'up' | 'dn', [a, b]: Pt): Pt[] => k === 'up' ? [[a, b], [a, b + 1], [a + 1, b]] : [[a, b + 1], [a + 1, b], [a + 1, b + 1]];
  for (const [k, list, fill] of [['up', o.up ?? [], '#fbe0de'], ['dn', o.dn ?? [], '#dce8fb']] as const) for (const p of list) {
    const q = tri(k, p), c = q.map(at);   // the root is the first corner, ▲ or ▼
    s.append(S('polygon', { points: c.map(v => v.join()).join(' '), fill, stroke: '#1f2937', 'stroke-width': 1.6, 'stroke-linejoin': 'round' }));
    const cx = (c[0][0] + c[1][0] + c[2][0]) / 3, cy = (c[0][1] + c[1][1] + c[2][1]) / 3 + 4;
    s.append(S('text', { x: cx, y: cy, 'font-size': 11, 'font-weight': 700, 'text-anchor': 'middle', fill: '#111827' }, spellUp(T, ...STEP[fret(q[0])]) + (k === 'dn' ? 'm' : '')));
  }
  // the edges between notes present: 5ths and major 3rds solid, minor 3rds dotted (the map's code)
  for (const p of all) for (const [da, db, dot] of [[1, 0, 0], [0, 1, 0], [1, -1, 1]] as const) {
    const w: Pt = [p[0] + da, p[1] + db];
    if (!has.has(id(w))) continue;
    const [[x1, y1], [x2, y2]] = [at(p), at(w)];
    s.append(S('line', { x1, y1, x2, y2, stroke: '#2d3748', 'stroke-width': dot ? 2.2 : 1.2, 'stroke-linecap': 'round', ...(dot ? { 'stroke-dasharray': '0 6' } : {}) }));
  }
  // a diminished chord: its two minor 3rds as the map draws the key's vii°, a bold dotted line, and its name
  if (o.dim) {
    const c = o.dim.at.map(at);
    s.append(S('polyline', { points: c.map(v => v.join()).join(' '), fill: 'none', stroke: '#111827', 'stroke-width': 3.6, 'stroke-linecap': 'round', 'stroke-dasharray': '0 7' }));
    const [mx, my] = c[1];   // under the middle note, left of the line: the open space below the strip
    s.append(S('text', { x: mx - R + 2, y: my + R + 18, 'font-size': 11, 'font-weight': 700, fill: '#111827', 'text-anchor': 'end' }, o.dim.label));
  }
  const fresh = new Set((o.fresh ?? []).map(id));
  for (const p of all) {
    const [x, y] = at(p), f = fret(p), nm = spellUp(T, ...STEP[f]);
    s.append(S('circle', { cx: x, cy: y, r: R, fill: '#fff', stroke: fresh.has(id(p)) ? '#111827' : '#4a5568', 'stroke-width': fresh.has(id(p)) ? 2.8 : 1.4 }),
      S('text', { x, y: y + 4, 'font-size': 11, 'font-weight': 600, 'text-anchor': 'middle', fill: '#111827' }, nm));
    if (o.home && id(o.home) === id(p)) s.append(S('text', { x, y: y - R - 3, 'font-size': 13, 'text-anchor': 'middle', fill: '#d69e2e' }, '★'));
  }
  return s;
}
/** letter steps and half steps above the tonic for each pitch class above it (the major scale's spelling) */
const STEP: Record<number, [number, number]> = {
  0: [0, 0], 2: [1, 2], 4: [2, 4], 5: [3, 5], 7: [4, 7], 9: [5, 9], 11: [6, 11], 10: [6, 10], 1: [1, 1], 3: [2, 3], 6: [3, 6], 8: [5, 8],
};

/** the seven notes on the frets: each just note against its fret, the steps between them */
function scaleLine(T: string) {
  const W = 300, Y = 46, x = (c: number) => 14 + c * ((W - 28) / 1200);
  const s = S('svg', { class: 'between', viewBox: `0 0 ${W} 96`, width: W, height: 96, role: 'img', 'aria-label': 'The major scale in just intonation against the frets' });
  s.append(S('line', { x1: x(0) - 6, y1: Y, x2: x(1200) + 6, y2: Y, stroke: '#a0aec0', 'stroke-width': 1.2 }));
  for (let k = 0; k <= 12; k++) s.append(S('line', { x1: x(k * 100), y1: Y - 5, x2: x(k * 100), y2: Y + 5, stroke: '#4a5568', 'stroke-width': 1.2 }));
  const ns = [...NOTES, { deg: '1', ratio: [2, 1] as [number, number], semis: 12, at: [0, 0] as Pt, steps: 7 }];
  ns.forEach((n, i) => {
    const c = cents(...n.ratio), off = c - n.semis * 100;
    s.append(S('circle', { cx: x(c), cy: Y, r: 4, fill: '#1d4ed8' }),
      S('text', { x: x(n.semis * 100), y: Y + 18, 'font-size': 11, 'font-weight': 700, 'text-anchor': 'middle', fill: '#111827' }, spellUp(T, n.steps % 7, n.semis % 12)),
      S('text', { x: x(n.semis * 100), y: Y + 31, 'font-size': 9.5, 'text-anchor': 'middle', fill: '#718096' }, i === 7 ? '' : signed(off)));
    if (i < 7) {   // the step to the next note: 9/8 (204¢), 10/9 (182¢) or 16/15 (112¢)
      const nx = ns[i + 1], r = [n.ratio[1] * nx.ratio[0], n.ratio[0] * nx.ratio[1]], g = gcd(r[0], r[1]);
      s.append(S('text', { x: (x(n.semis * 100) + x(nx.semis * 100)) / 2, y: Y - 12, 'font-size': 9.5, 'font-weight': 600, 'text-anchor': 'middle',
        fill: r[0] / g === 16 ? '#b45309' : '#4a5568' }, `${r[0] / g}/${r[1] / g}`));
    }
  });
  return s;
}
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

/** the Key basics, for a home key: built on its relative major's three fundamentals */
export function renderKeyBasics(side: HTMLElement, T: string, home: { name: string; minor: boolean }) {
  const nm = (p: Pt) => spellUp(T, ...STEP[fret(p)]);
  const [F, C, G] = [[-1, 0], [0, 0], [1, 0]].map(p => nm(p as Pt));
  side.replaceChildren(H('div', { class: 'phead' }, H('h2', {}, 'Key basics')),
    H('p', { class: 'pkey' }, home.minor ? `${home.name} minor uses the notes of ${T} major; the steps below build those, then move home to ${home.name}.`
      : `How the ${T} major scale grows out of three notes, in steps.`));

  // 1. three fundamentals, each the 3rd harmonic of the one before
  const node = (n: string, num: string, role: string) => H('div', { class: 'fn' }, H('b', {}, n), H('small', {}, num), H('span', {}, role));
  const arrow = () => H('div', { class: 'farrow' }, H('small', {}, '×3'), arrowSvg());
  side.append(sec('1 · Three fundamentals', 'keyFundamentals',
    H('p', {}, 'A major key rests on three notes, a stack of 5ths: each the 3rd harmonic of the one before (×3: an octave and a fifth up):'),
    H('div', { class: 'fund' }, node(F, 'IV', `the parent: ${C} is its 3rd harmonic`), arrow(), node(C, 'I', 'home'), arrow(), node(G, 'V', `${C}’s 3rd harmonic`)),
    miniLattice(T, { notes: [[-1, 0], [0, 0], [1, 0]], fresh: [[-1, 0], [0, 0], [1, 0]], home: home.minor ? undefined : [0, 0] })));

  // 2. each with its 3rd and 5th harmonics: a major triad, 4 : 5 : 6
  const tri = (r: Pt) => [nm(r), nm([r[0], r[1] + 1]), nm([r[0] + 1, r[1]])];
  const rows: [string, string, Pt][] = [['IV', F, [-1, 0]], ['I', C, [0, 0]], ['V', G, [1, 0]]];
  const c5 = cents(5, 4) - 400, c3 = cents(3, 2) - 700;
  side.append(sec('2 · The scale', 'keyTriads',
    H('p', {}, 'On each fundamental, a stack of 3rds: its 5th harmonic (the major 3rd, ×5) and its 3rd harmonic (the 5th). Harmonics 4 : 5 : 6, which is effectively harmonics 1, 5, 3 (4 is 1 two octaves up, 6 is 3 an octave up): a major triad.'),
    H('p', { class: 'twist' }, H('b', {}, 'Brain twister: the numbers swap. '),
      'Harmonic 3 (×3) is the scale’s 5th, and harmonic 5 (×5) is its major 3rd. A harmonic counts multiples of the frequency; a degree counts steps up the scale.'),
    miniLattice(T, { notes: [...NOTES.map(n => n.at)], fresh: [[2, 0], [-1, 1], [0, 1], [1, 1]], up: [[-1, 0], [0, 0], [1, 0]], home: home.minor ? undefined : [0, 0] }),
    H('table', { class: 'harm' },
      H('thead', {}, H('tr', {}, H('th', {}, ''), ...['1', '3 (h5)', '5 (h3)'].map(h => H('th', {}, h)))),
      H('tbody', {},
        ...rows.map(([num, root, r]) => H('tr', {}, H('td', {}, H('b', {}, root), ' ', H('small', {}, num)), ...tri(r).map(t => H('td', {}, t)))),
        H('tr', { class: 'cents' }, H('td', {}, 'vs the fret'), ...[0, c5, c3].map(c => H('td', {}, signed(c)))))),
    H('p', { class: 'psub' }, `The new notes: ${nm([2, 0])}, ${G}’s 5th, and the three major 3rds ${[[-1, 1], [0, 1], [1, 1]].map(p => nm(p as Pt)).join(' ')}, a row above. Every major 3rd sits 14¢ under its fret.`),
    H('p', {}, H('b', {}, 'These 7 notes form the scale.'))));

  // 3. the seven notes, in just intonation, against the frets
  side.append(sec('3 · The seven notes', 'keyScale',
    H('p', {}, H('b', {}, NOTES.map(n => nm(n.at)).sort((a, b) => order(T, a) - order(T, b)).join(' ')),
      ': three fundamentals, their 5ths and their 3rds, put in order. Above the line, the step to the next note; below, each note against its fret.'),
    scaleLine(T),
    H('p', { class: 'psub' }, 'Three sizes of step: the major whole tone 9/8 (204¢), the minor whole tone 10/9 (182¢), and the half step 16/15 (112¢, amber), twice. 12-TET makes every whole tone 200¢ and every half step 100¢.')));

  // 4. the minor chords between, the comma, the tritone
  const Dlow = nm(D_LOW);
  side.append(sec('4 · The chords between', 'keyChords',
    H('p', {}, `Between the three major triads, two minor ones (▼) share their edges: ${nm([-1, 1])}m (vi) and ${nm([0, 1])}m (iii).`),
    miniLattice(T, { notes: [...NOTES.map(n => n.at), D_LOW, F_HIGH], up: [[-1, 0], [0, 0], [1, 0]], dn: [[-1, 0], [0, 0], [-2, 0]], fresh: [D_LOW, F_HIGH],
      home: home.minor ? [-1, 1] : [0, 0], dim: { at: [[1, 1], [2, 0], F_HIGH], label: `${nm([1, 1])}° (vii°)` } }),
    H('p', {}, `ii, ${Dlow}m, needs its ${Dlow} a major 3rd under ${nm([-1, 1])}: 10/9, a comma (81/80, 22¢) under ${G}’s 5th, 9/8. The map draws ${Dlow} twice, one for V and one for ii; on a fretboard they are the same fret.`),
    H('p', { class: 'psub' }, `${nm([1, 1])}–${nm([2, 0])}–${F}, two minor 3rds (the bold dotted line), is vii°, ${nm([1, 1])}°: its ends ${nm([1, 1])}–${F} are the scale’s one tritone, the pull inside V7 (the red band on the map, with Scale boundary on). Reached by minor 3rds, its ${F} sits a comma above IV’s (27/20 against 4/3), so the map draws ${F} twice too.`)));

  // (the scale on the neck, in the key's boxes, and its modes: the dock under the map, renderScale)

  // 5. a minor home: the same notes, home on vi
  const A = nm([-1, 1]);
  side.append(sec(`5 · ${home.minor ? `Home on ${A}` : `The relative minor, ${A}m`}`, 'keyRelative',
    H('p', {}, `The same seven notes with home on ${A}, the root of vi, make ${A} minor (natural minor): ${[A, ...['7', '1', '2', '3', '4', '5'].map(d => nm(NOTES.find(n => n.deg === d)!.at))].join(' ')}. Its i, iv and v are the three minor triads ${A}m, ${Dlow}m and ${nm([0, 1])}m; its III, VI and VII the three major ones.`),
    H('p', { class: 'psub' }, `Its 7th, ${G}, is a whole step under home and does not pull there; raised to ${spellUp(A, 6, 11)} it becomes a leading tone, which is why minor keys borrow V (${nm([0, 1])}) and V7.`)));
}
/** a note's place in the scale from the tonic, for sorting */
const order = (T: string, n: string) => ('CDEFGAB'.indexOf(n[0]) - 'CDEFGAB'.indexOf(T[0]) + 7) % 7;

// ---------------------------------------------------------------- 5. the scale on the neck, and its modes
const MAJ = [0, 2, 4, 5, 7, 9, 11];
// the seven modes: the major scale's notes with home on each of its degrees in turn (the standard names, and what
// sets each apart, against the major or natural minor scale on the same root)
const MODES: [string, string][] = [
  ['Ionian', 'the major scale'], ['Dorian', 'minor with a major 6th'], ['Phrygian', 'minor with a ♭2'],
  ['Lydian', 'major with a ♯4'], ['Mixolydian', 'major with a ♭7'], ['Aeolian', 'the natural minor scale'],
  ['Locrian', 'diminished: ♭2 and ♭5'],
];
/** the interval above home of the note k letters up, `acc` half steps off the major scale's: short (M3) and long */
function interval(k: number, acc: number, semis: number) {
  const perfect = k === 0 || k === 3 || k === 4, ORD = ['unison', '2nd', '3rd', '4th', '5th', '6th', '7th'];
  const q = perfect ? (acc === 0 ? 'P' : acc > 0 ? 'A' : 'd') : (acc === 0 ? 'M' : acc === -1 ? 'm' : acc > 0 ? 'A' : 'd');
  const long = { P: 'perfect', M: 'major', m: 'minor', A: 'augmented', d: 'diminished' }[q];
  return k === 0 ? { short: 'R', long: 'the root (home)', semis } : { short: q + (k + 1), long: `${long} ${ORD[k]}`, semis };
}
/** the modes by the triad on their home (the 1, 3 and 5 of each), brightest first: indices into MODES */
const MODE_GROUPS: [string, number[]][] = [['Major', [3, 0, 4]], ['Minor', [1, 5, 2]], ['Diminished', [6]]];
let modeFor = '', modePick = 0;

/** the dock's Scale tab: the scale's seven notes from home (note, degree, interval) and the modes, beside the neck:
 *  the notes in the picked box named, the rest dimmed; home (the mode's root, by default the key's tonic) in red */
/** what the neck shows: the scale, or the chord on display (its shape in the box over the key's notes) */
export type NeckView = 'scale' | 'chord';
let neckView: NeckView = 'scale';
export const showOnNeck = (v: NeckView) => { neckView = v; };
/** a chord on display, for the neck: its name, and its view in the picked box */
export interface NeckChord { name: string; draw(redraw: () => void): Node[] }

export function renderScale(el: HTMLElement, T: string, home: { name: string; minor: boolean }, chord: NeckChord | null = null) {
  const names = MAJ.map((f, i) => pretty(spellUp(T, i, f)));        // T major, from T
  const keyId = `${T}|${home.minor}`;
  if (modeFor !== keyId) { modeFor = keyId; modePick = home.minor ? 5 : 0; }
  const rootName = names[modePick], rootPc = pcOf(rootName), pcs = names.map(pcOf);
  const all = boxes(pcOf(home.name), home.minor), bx = all[boxIndex()];
  const keyName = `${home.name} ${home.minor ? 'minor' : 'major'}`;
  const { svg, x, y, inBox } = neckFrame(bx, all, keyName, home.minor, `The ${T} major scale on the neck, the ${bx.shape} box picked, ${rootName} ${MODES[modePick][0]} as home`);
  for (let st = 0; st < 6; st++) for (let f = 0; f <= 15; f++) {
    const pc = pcAt(st, f), k = pcs.indexOf(pc);
    if (k < 0) continue;
    const inside = inBox(st, f), root = pc === rootPc;
    const cls = (root ? ' home' : '') + (inside ? '' : ' dim');
    svg.append(S('circle', { cx: x(f), cy: y(st), r: inside ? 7.2 : 5.2, class: 'sc-dot' + cls }));
    if (inside) svg.append(S('text', { x: x(f), y: y(st) + 3.3, class: 'sc-lab' + cls, 'text-anchor': 'middle' }, names[k]));
  }
  // the modes: each degree as home
  // grouped by the chord on home (its triad: major, minor or diminished), brightest first in each group: each
  // mode differs from the next by one lowered note (Lydian ♯4 → Ionian → Mixolydian ♭7; Dorian → Aeolian ♭6 → Phrygian ♭2)
  const chip = (i: number) => {
    const m = MODES[i][0];
    const b = H('button', { type: 'button', class: 'mode-chip', 'aria-pressed': String(i === modePick),
      title: `${names[i]} ${m}: ${MODES[i][1]}` }, H('b', {}, names[i]), ` ${m}`);
    b.addEventListener('click', () => { modePick = i; neckView = 'scale'; renderScale(el, T, home, chord); });
    return b;
  };
  const chips = H('div', { class: 'modes', role: 'group', 'aria-label': 'Mode' }, ...MODE_GROUPS.map(([g, is]) =>
    H('div', { class: 'mode-group', role: 'group', 'aria-label': `${g} modes` }, H('span', { class: 'mg-label' }, g), H('div', { class: 'mg-chips' }, ...is.map(chip)))));
  // the picked mode's degrees against the major scale on its root
  // the seven notes from home: name, degree (against the major scale on home), interval above home
  const rows = MAJ.map((_, k) => {
    const f = mod(MAJ[(modePick + k) % 7] - MAJ[modePick], 12), acc = f - MAJ[k];
    // the formula: the degree with ♭ or ♯ against the major scale on home (♭3; a plain 3 where they agree), shown
    // under each interval, so both names musicians use are there for every note
    const formula = (acc ? (acc < 0 ? '♭' : '♯') : '') + (k + 1);
    return { name: names[(modePick + k) % 7], deg: String(k + 1), formula, ...interval(k, acc, f) };
  });
  const table = H('table', { class: 'smap', 'aria-label': `The notes of ${rootName} ${MODES[modePick][0]} from home` },
    H('tbody', {},
      H('tr', {}, H('th', {}, 'Note'), ...rows.map((r, k) => H('td', { class: k ? '' : 'home' }, r.name))),
      H('tr', {}, H('th', {}, 'Degree'), ...rows.map(r => H('td', {}, r.deg))),
      H('tr', { class: 'iv' }, H('th', {}, 'Interval'), ...rows.map(r => H('td', { title: `${r.long} (${r.formula}: ${r.formula === r.deg ? `as in the major scale on ${rootName}` : `the major scale’s ${r.deg}${r.formula[0] === '♭' ? ' lowered' : ' raised'} a half step`}), ${r.semis} half step${r.semis === 1 ? '' : 's'} above ${rootName}` },
        r.short, H('small', {}, `(${r.formula})`))))));
  // the neck: the scale, or (a chord on display) the chord in the same box, switched by a pair of buttons
  const redraw = () => renderScale(el, T, home, chord);
  const view = chord ? neckView : 'scale';
  const pick = H('div', { class: 'seg small', role: 'group', 'aria-label': 'Show on the neck' }, ...(chord ? ([['scale', `${rootName} ${MODES[modePick][0]}`], ['chord', chord.name]] as const).map(([v, l]) => {
    const b = H('button', { type: 'button', 'aria-pressed': String(view === v) }, l);
    b.addEventListener('click', () => { neckView = v; redraw(); });
    return b;
  }) : []));
  const neckSide: Node[] = [H('div', { class: 'ds-head' }, ...(chord ? [pick] : []),
    H('p', { class: 'psub' }, view === 'chord' ? `${chord!.name} in the box picked, over the key’s notes there.` : 'Pick a box: its notes are named, the rest dimmed; home is red.')),
    ...(view === 'chord' ? chord!.draw(redraw) : [svg])];
  const isKey = modePick === (home.minor ? 5 : 0);
  el.replaceChildren(H('div', { class: 'dock-scale' },
    H('div', { class: 'ds-text' },
      H('p', { class: 'ds-title' }, H('b', {}, `${rootName} ${MODES[modePick][0]}`), `: ${MODES[modePick][1]}`, isKey ? ` (the key’s own, ${keyName})` : '', info('keyNeck')),
      table,
      H('p', { class: 'psub' }, 'The modes: the same seven notes with home on another one. Pick one to move home:'),
      chips),
    H('div', { class: 'ds-neck' }, ...neckSide)));
}
