// A key and its relative minor share every note and chord, so they share one map: a minor home is
// drawn on its relative major's map, and only the stars (and the numbers measured from home) move.
//
// Why this is safe: SPEC §5 builds a minor home's key and neighborhood around M, its relative
// major's tonic, so core returns the same picture for C and Am, only on another lattice copy
// (shifted by the comma 81/80, or by a further 12 fifths for E/C♯m, F♯/E♭m and B/A♭m, which then
// spells C♯m as D♭♭…). Drawing the major's copy keeps the two maps identical, spelling included.
// Every number still comes from core: the minor home's rows are matched to the major map by chord.
import { fret, mod, names, pcTD, type Pt, type Row } from '../core/cd';
import { buildMap, type MapModel, type MapTriangle } from '../core/map';
import { plainName, spellUp, triadAt, type Triad } from './theory';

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
/** a key's own spellings: its seven notes, and a minor key's raised 7th (and raised 6th), by letter from the tonic */
export function keySpelled(r: number, k: '' | 'm'): string[] {
  const t = tonicName(r, k), L = 'CDEFGAB', steps = k ? [0, 2, 3, 5, 7, 8, 10, 9, 11] : [0, 2, 4, 5, 7, 9, 11];
  const deg = k ? [0, 1, 2, 3, 4, 5, 6, 5, 6] : [0, 1, 2, 3, 4, 5, 6];
  return steps.map((s, i) => {
    const letter = L[(L.indexOf(t[0]) + deg[i]) % 7], want = mod(r + s, 12), nat = [0, 2, 4, 5, 7, 9, 11][L.indexOf(letter)];
    const acc = mod(want - nat + 6, 12) - 6;
    return letter + (acc > 0 ? '♯'.repeat(acc) : '♭'.repeat(-acc));
  });
}
/** the one count's twelve degrees, by half steps above the tonic (decision 26) */
const ONE_COUNT = ['1', '♭2', '2', '♭3', '3', '4', '♭5', '5', '♭6', '6', '♭7', '7'];
/** the name a one-count degree spells from the tonic (♭3 of D is F, 3 of D is F♯) */
function spellDegree(d: string, r: number, k: '' | 'm'): string {
  const t = tonicName(r, k), L = 'CDEFGAB', n = +d.replace(/\D/g, '') - 1, letter = L[(L.indexOf(t[0]) + n) % 7];
  const want = mod(r + ONE_COUNT.indexOf(d), 12), acc = mod(want - [0, 2, 4, 5, 7, 9, 11][L.indexOf(letter)] + 6, 12) - 6;
  return letter + (acc > 0 ? '♯'.repeat(acc) : '♭'.repeat(-acc));
}
const THEORETICAL = /𝄪|𝄫|♯♯|♭♭|^[EB]♯|^[CF]♭/;
const PLAIN = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
const bare = (n: string) => n.replace(/ \(.*\)$/, '');
/** One name for a note in a key (RR6.6: R7E5, R7E6, R7E7): the key's own spelling where the note is the key's;
 *  else the map's, unless that is a theoretical name (C♭, F♭, E♯, B♯, a double sharp or flat), when the fret's plain
 *  name stands instead, as a player names it (B, not C♭, in C minor). Its degree is counted from the name kept. */
export function oneNoteName(names: string[], f: number, r: number, k: '' | 'm'): string {
  const own = keySpelled(r, k), cand = ordered(names).map(bare), semi = ONE_COUNT[mod(f - r, 12)];
  // (a name whose degree, counted by letter, is not one of the twelve of the one count (♭1, ♭4, ♯3, 𝄫7 …) gives way to
  // the name the degree spells (G♭ in D minor, a "♭4", is F♯, its 3); where that is theoretical too (E♯ in C♯ minor),
  // the plain name stands with the degree by half steps: F (3))
  const ok = (n: string) => !THEORETICAL.test(n) && keyDegree(n, f, r, k) === semi;
  const fromDegree = spellDegree(semi, r, k);
  const nm = cand.find(n => own.includes(n.replace(/𝄪/g, '♯♯').replace(/𝄫/g, '♭♭'))) ?? cand.find(ok) ?? (ok(fromDegree) ? fromDegree : null)
    ?? cand.find(n => !THEORETICAL.test(n)) ?? PLAIN[mod(f, 12)];
  return drawn(`${nm} (${own.includes(nm) ? keyDegree(nm, f, r, k) : semi})`);
}
/** the key's own spelling among a note's or chord's names (its root by the key's letters), or null */
export function keyNameIn(names: string[], r: number, k: '' | 'm'): string | null {
  const own = keySpelled(r, k);
  return names.find(n => { const root = bare(n).match(/^[A-G](?:♯♯|♭♭|𝄪|𝄫|[♯♭])?/)?.[0] ?? ''; return own.includes(root.replace(/𝄪/g, '♯♯').replace(/𝄫/g, '♭♭')); }) ?? null;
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

/** a triangle's triad as the map names it: the key's spelling for the key's own chords, the plain name where the
 *  lattice's root is theoretical (C𝄪m is drawn Dm). What the facts say about the chord picked is spelled from it (R7E8) */
export function shownTriad(t: MapTriangle, r: number, k: '' | 'm'): Triad {
  const tr = triadAt(...t.place), own = t.numeral && !t.faded ? keyNameIn(t.names, r, k) : null;
  const root = own ? own.replace(/m$/, '').replace(/𝄪/g, '♯♯').replace(/𝄫/g, '♭♭') : plainName(tr.names[0]);
  if (root === tr.names[0]) return tr;
  // the same pitches at the place on the lattice that spells them so (a step by (4,−1) or (0,3) changes a note's name,
  // not its pitch), so the flips and loops from it are spelled from the name shown too: from G, not A𝄫m (R7E8)
  const [tk, a, b] = t.place;
  for (const p of [-3, -2, -1, 1, 2, 3, 0]) for (const q of [-2, -1, 0, 1, 2]) {
    const at = triadAt(tk, a + 4 * p, b - p + 3 * q);
    if (at.names[0] === root.replace(/♯♯/g, '𝄪').replace(/♭♭/g, '𝄫')) return at;
  }
  return { ...tr, names: [root, spellUp(root, 2, tr.kind ? 3 : 4), spellUp(root, 4, 7)] };
}
