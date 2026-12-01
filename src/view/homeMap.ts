// A key and its relative minor share every note and chord, so they share one map: a minor home is
// drawn on its relative major's map, and only the stars (and the numbers measured from home) move.
//
// Why this is safe: SPEC §5 builds a minor home's key and neighborhood around M, its relative
// major's tonic, so core returns the same picture for C and Am, only on another lattice copy
// (shifted by the comma 81/80, or by a further 12 fifths for E/C♯m, F♯/E♭m and B/A♭m, which then
// spells C♯m as D♭♭…). Drawing the major's copy keeps the two maps identical, spelling included.
// Every number still comes from core: the minor home's rows are matched to the major map by chord.
import { degreeOf, fret, mod, names, pcTD, type Pt, type Row } from '../core/cd';
import { buildMap, type MapModel } from '../core/map';

const key = (r: Row) => `${r.root}|${r.kind}`;

/** the relative major's root: the one map a key and its relative minor share */
export const mapRoot = (r: number, k: '' | 'm') => k === '' ? r : mod(r + 3, 12);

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
      return { ...t, row, numeral: row.key, home: row.home, star: t.place.join() === star,
        label: row.home ? 'home' : `${row.vl} | ${row.td12.toFixed(1)}` };
    }),
    notes: M.notes.map(n => {
      const p: Pt = [n.a, n.b], f = fret([n.a - ra, n.b - rb]);
      return { ...n, names: names(p).map(s => `${s} (${degreeOf(s, fret(p), r0, 'm')})`),
        vl: Math.min(f, 12 - f), td12: pcTD(f), root: n.a === ra && n.b === rb };
    }),
    tritone: { ...M.tritone, chord: `${M.tritone.row.chord} (${rowOf.get(key(M.tritone.row))!.key})`, row: rowOf.get(key(M.tritone.row))! },
  };
}
