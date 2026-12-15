// A key and its relative minor share every note and chord, so they share one map: a minor home is
// drawn on its relative major's map, and only the stars (and the numbers measured from home) move.
//
// Why this is safe: SPEC §5 builds a minor home's key and neighborhood around M, its relative
// major's tonic, so core returns the same picture for C and Am, only on another lattice copy
// (shifted by the comma 81/80, or by a further 12 fifths for E/C♯m, F♯/E♭m and B/A♭m, which then
// spells C♯m as D♭♭…). Drawing the major's copy keeps the two maps identical, spelling included.
// Every number still comes from core: the minor home's rows are matched to the major map by chord.
import { fret, mod, names, pcTD, type Pt, type Row } from '../core/cd';
import { buildMap, type MapModel } from '../core/map';

const key = (r: Row) => `${r.root}|${r.kind}`;

/** the relative major's root: the one map a key and its relative minor share */
export const mapRoot = (r: number, k: '' | 'm') => k === '' ? r : mod(r + 3, 12);

/** a key's tonic as the map spells its home (and as players write it): D♭ major (5♭, not C♯'s 7♯), G♯ minor
 *  (5♯, not A♭'s 7♭), D♯ minor (6♯, on F♯ major's map, its relative) */
const MAJOR = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
const MINOR = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'B♭', 'B'];
export const tonicName = (r: number, k: '' | 'm') => (k === '' ? MAJOR : MINOR)[mod(r, 12)];
const MAJOR_STEPS = [0, 2, 4, 5, 7, 9, 11];
/** a note's degree (♭3, ♯4 …) in the key on root r, counted by letter from the tonic as tonicName spells it and
 *  numbered against the major scale in either mode, with no caret: A minor's own notes are 1 2 ♭3 4 5 ♭6 ♭7, the
 *  guitar and jazz convention (decision 2). (Core's degreeOf spells the root its own way, E♭ for D♯ minor.) */
export function keyDegree(nm: string, f: number, r: number, k: '' | 'm') {
  const L = (x: string) => 'CDEFGAB'.indexOf(x[0]);
  const d = mod(L(nm) - L(tonicName(r, k)), 7), diff = mod(f - (r + MAJOR_STEPS[d]) + 6, 12) - 6;
  return drawn((diff > 0 ? '♯'.repeat(diff) : '♭'.repeat(-diff)) + (d + 1));
}
/** a label as drawn: its degree without core's caret (2̂ → 2), and 𝄪 𝄫 for ♯♯ ♭♭ (decision 2: no carets; core's
 *  labels are locked and stay as they are, only what is drawn changes) */
export const drawn = (s: string) => s.replace(/\u0302/g, '').replace(/♯♯/g, '𝄪').replace(/♭♭/g, '𝄫');
/** a name the key spells this way: its degree carries no accidental (C𝄪 (7), the raised 7th of D♯ minor; F𝄪 (3), D♯
 *  minor's Picardy 3rd), so a double sharp is the key's own spelling, not a lattice detour */
export const keyOwn = (n: string) => /\(\d\u0302?\)$/.test(n);
/** a note's names in the order the map draws them, and as the note panel takes them: the name shown first (a fret's plain
 *  name before a spelling with a double sharp or flat, which the lattice reaches by a detour, unless that spelling is the
 *  key's own: finding RB1), then the other one */
export const ordered = (names: string[]) => names.length === 2 && /♯♯|♭♭|𝄪|𝄫/.test(names[0]) && !keyOwn(names[0]) ? [names[1], names[0]] : names;
/** the one name Beginner's map gives a chord (finding M3): the key's own spelling where the chord's root is a note of
 *  the key (E♭ in E♭ major, never "E♭ / D♯"), else the name players write (a plain name before E♯, C♭ or a double
 *  sharp or flat). The home key's notes are spelled by letter from its tonic */
export function oneChordName(chordNames: string[], r0: number, k0: '' | 'm', as?: string): string {
  // (as: the tonic's name where the view names it itself: a blues in E♭, whose minor key the key row calls D♯)
  const tonic = as ?? tonicName(r0, k0), LET = 'CDEFGAB', PC = [0, 2, 4, 5, 7, 9, 11];
  const t0 = LET.indexOf(tonic[0]), acc = (s: string) => [...s.slice(1)].reduce((n, ch) => n + (ch === '♯' ? 1 : ch === '♭' ? -1 : ch === '𝄪' ? 2 : ch === '𝄫' ? -2 : 0), 0);
  const tpc = mod(PC[t0] + acc(tonic), 12), steps = k0 ? [0, 2, 3, 5, 7, 8, 10] : MAJOR_STEPS;
  const spell = (i: number, semis: number) => { const l = (t0 + i) % 7, d = mod(tpc + semis - PC[l] + 6, 12) - 6; return LET[l] + (d > 0 ? '♯'.repeat(d) : '♭'.repeat(-d)); };
  const own = new Set(steps.map((s, i) => spell(i, s)));
  const root = (n: string) => n.match(/^[A-G][♯♭]*/)![0];
  // from outside the key: the name players write, so no E♯, B♯, F♭ or C♭ and no double sharp or flat where the fret has a plain name
  return chordNames.find(n => own.has(root(n))) ?? chordNames.find(n => !/^(E♯|B♯|F♭|C♭)|♯♯|♭♭/.test(n)) ?? chordNames[0];
}
export function shownNames(names: string[]): { name: string; alt?: string } {
  const [a, b] = ordered(names).map(n => drawn(n.replace(/ \(.*\)$/, '')));
  return b === undefined ? { name: a } : { name: a, alt: b };
}

/** below: rows of notes under the neighbourhood. The Key view adds one: it repeats the pitches three rows
 *  up, shifted along the fifths, so the map shows how its top continues (three major 3rds make an octave) */
export function homeMap(r0: number, k0: '' | 'm', below = 0): MapModel {
  const M = buildMap(mapRoot(r0, k0), '', 3, below);
  if (k0 === '') return M;
  const m = buildMap(r0, 'm');
  const own = new Map(M.neighbourhood.map(r => [key(r), r]));
  // the minor home's numbers (numeral, VL, TD from home), at the major map's place and spelling
  const rowOf = new Map(m.neighbourhood.map(r => {
    const o = own.get(key(r))!;
    return [key(r), { ...r, place: o.place, chord: o.chord, alt: o.alt }];
  }));
  const I = M.triangles.find(t => t.star)!.place;              // the major's home ▲
  const star = ['dn', I[1] - 1, I[2]].join();                  // vi: the relative minor's ▼
  const ra = I[1] - 1, rb = I[2] + 1;                          // its root, a major 6th above the major's
  return {
    ...M,
    name: m.name,
    neighbourhood: m.neighbourhood.map(r => rowOf.get(key(r))!),
    triangles: M.triangles.map(t => {
      const row = rowOf.get(key(t.row))!;
      // the major triad on the 5th is the key's V (harmonic minor's raised 7th is its leading tone): core counts the
      // natural minor and leaves it unnumbered; the map numbers it, as the panel and the neck do (decision 4)
      const V = !row.key && row.kind === '' && row.root === mod(r0 + 7, 12);
      return { ...t, row, numeral: V ? 'V' : row.key, home: row.home, star: t.place.join() === star,
        label: row.home ? 'home' : `${row.vl} | ${row.td12.toFixed(1)}` };
    }),
    notes: M.notes.map(n => {
      const p: Pt = [n.a, n.b], f = fret([n.a - ra, n.b - rb]);
      return { ...n, names: names(p).map(s => `${s} (${keyDegree(s, fret(p), r0, 'm')})`),
        vl: Math.min(f, 12 - f), td12: pcTD(f), root: n.a === ra && n.b === rb };
    }),
    tritone: { ...M.tritone, chord: `${M.tritone.row.chord} (${rowOf.get(key(M.tritone.row))!.key})`, row: rowOf.get(key(M.tritone.row))! },
  };
}

/** the label the map draws for the key's diminished chord: its root is the tritone's first note, which core spells
 *  from the key (E major: D♯ of D♯–A), with core's numeral. Core's own chord name (E♭° there) is locked by golden/
 *  and stays as it is; only the label drawn changes */
export const dimLabel = (t: MapModel['tritone']) => `${t.ends[0]}°${t.chord.slice(t.chord.indexOf('°') + 1)}`;
