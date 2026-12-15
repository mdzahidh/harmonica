import { describe, expect, it } from 'vitest';
import { NAMES, fret, tri } from '../src/core/cd';
import { buildMap } from '../src/core/map';
import { homeMap } from '../src/view/homeMap';

const pic = (m: ReturnType<typeof homeMap>) => JSON.stringify({ w: m.window, r: m.rows, t: m.triangles.map(t => [t.chord, t.place, t.faded]), n: m.notes.map(n => [n.a, n.b, n.used]) });

describe('a key and its relative minor share one map', () => {
  for (let r = 0; r < 12; r++) {
    const rel = (r + 9) % 12, M = homeMap(r, ''), m = homeMap(rel, 'm'), core = buildMap(rel, 'm');
    it(`${NAMES[r]} and ${NAMES[rel]}m: the same picture, the stars moved`, () => {
      expect(pic(m)).toBe(pic(M));
      const st = m.triangles.filter(t => t.star);
      expect(st.length).toBe(1);
      expect(st[0].row.root).toBe(rel); expect(st[0].row.kind).toBe('m');
      const root = m.notes.filter(n => n.root);
      expect(root.length).toBe(1); expect(fret([root[0].a, root[0].b])).toBe(rel);
    });
    it(`${NAMES[rel]}m keeps its own numbers from core`, () => {
      const want = new Map(core.neighbourhood.map(x => [`${x.root}|${x.kind}`, [x.key, x.vl, x.td12, x.order, x.home]]));
      for (const x of m.neighbourhood) expect([x.key, x.vl, x.td12, x.order, x.home]).toEqual(want.get(`${x.root}|${x.kind}`));
      const note = new Map(core.notes.map(n => [fret([n.a, n.b]), [n.vl, n.td12]]));
      for (const n of m.notes) expect([n.vl, n.td12]).toEqual(note.get(fret([n.a, n.b])));
    });
  }
});

import { dimLabel, tonicName } from '../src/view/homeMap';
// RR1.4 (M1): the key's diminished chord is built on the key's own scale note: vii° of E major is D♯ F♯ A (D♯°;
// E♭° would be E♭ G♭ B𝄫), ii° of C♯ minor is D♯ F♯ A. The label's root is the tritone's first note, spelled from
// the key, the 7th letter of a major key and the 2nd of a minor one.
describe('the key’s diminished chord, spelled from the key', () => {
  it('in all 24 keys the label drawn has the tritone label’s first note as its root, a letter of the key', () => {
    for (const k of ['', 'm'] as const) for (let r = 0; r < 12; r++) {
      const t = homeMap(r, k).tritone, label = dimLabel(t), tonic = tonicName(r, k);
      expect(label.startsWith(`${t.ends[0]}° (`), `${tonic}${k}: ${label}`).toBe(true);
      const letters = ('CDEFGAB'.indexOf(t.ends[0][0]) - 'CDEFGAB'.indexOf(tonic[0]) + 7) % 7;
      expect(letters, `${tonic}${k}: ${label}`).toBe(k ? 1 : 6);
      expect(label).toMatch(k ? /\(ii°\)$/ : /\(vii°\)$/);
    }
  });
  it('E major: D♯° (vii°); F♯ major: E♯°; C♯ minor: D♯° (ii°)', () => {
    expect(dimLabel(homeMap(4, '').tritone)).toBe('D♯° (vii°)');
    expect(dimLabel(homeMap(6, '').tritone)).toBe('E♯° (vii°)');
    expect(dimLabel(homeMap(1, 'm').tritone)).toBe('D♯° (ii°)');
  });
});

describe('K37: a minor key’s V on the map (decision 4)', () => {
  it('the major triad on the 5th has the numeral V and the dominant color, in all 12 minor keys; v keeps its own', async () => {
    const { functionOf } = await import('../src/view/theory');
    for (let r = 0; r < 12; r++) {
      const m = homeMap(r, 'm'), five = (r + 7) % 12;
      const V = m.triangles.filter(t => t.row.root === five && t.row.kind === '' && !t.faded);
      expect(V.length, `${NAMES[r]}m`).toBeGreaterThan(0);
      for (const t of V) { expect(t.numeral, `${NAMES[r]}m: ${t.chord}`).toBe('V'); expect(functionOf(t.numeral)).toBe('dominant'); }
      const v = m.triangles.filter(t => t.row.root === five && t.row.kind === 'm' && !t.faded);
      for (const t of v) expect(t.numeral, `${NAMES[r]}m: ${t.chord}`).toBe('v');
    }
  });
});

describe('N3, N4, N2: a note is named as it was clicked, and numbered one way (decision 2)', () => {
  it('in all 24 keys, every note drawn: the panel’s name is the map’s first line, and its heading and description give one degree', async () => {
    const { shownNames, ordered, keyDegree, tonicName, drawn } = await import('../src/view/homeMap');
    const { noteInKey } = await import('../src/view/notes');
    const bad: string[] = [];
    for (let r = 0; r < 12; r++) for (const k of ['', 'm'] as const) {
      const key = { tonic: tonicName(r, k), kind: k }, m = homeMap(r, k);
      for (const n of m.notes.filter(x => x.used)) {
        const shown = shownNames(n.names), first = drawn(ordered(n.names)[0]).replace(/ \(.*\)$/, '');
        if (shown.name !== first) bad.push(`${key.tonic}${k}: the map shows ${first}, the panel ${shown.name}`);
        const d = keyDegree(shown.name, fret([n.a, n.b]), r, k), nk = noteInKey(key, shown.name);
        if (/̂/.test(d) || nk.degree !== d) bad.push(`${key.tonic}${k} ${shown.name}: heading ${d}, panel ${nk.degree}`);
        if (nk.off && !nk.off.startsWith(`${d}:`) && !nk.off.startsWith(`${d}, the same pitch as `)) bad.push(`${key.tonic}${k} ${shown.name} (${d}): "${nk.off.slice(0, 40)}"`);
        // the label drawn carries the same degree, with no caret
        const lab = drawn(ordered(n.names)[0]).match(/\((.*)\)$/)?.[1];
        if (lab && lab !== d) bad.push(`${key.tonic}${k} ${shown.name}: the map says (${lab}), the panel ${d}`);
      }
    }
    expect([...new Set(bad)].slice(0, 10)).toEqual([]);
  });
  it('the lattice’s spelling is the "also" line, not the title: G in E major (not F𝄪), C♯ / D♭ as drawn', async () => {
    const { shownNames } = await import('../src/view/homeMap');
    expect(shownNames(['F♯♯ (♯♯2̂)', 'G (♭3̂)'])).toEqual({ name: 'G', alt: 'F𝄪' });
    expect(shownNames(['C♯ (♯1̂)', 'D♭ (♭2̂)'])).toEqual({ name: 'C♯', alt: 'D♭' });
    expect(shownNames(['C♯ (3)'])).toEqual({ name: 'C♯' });
  });
  it('a minor key’s notes are numbered against the major scale: A minor is 1 2 ♭3 4 5 ♭6 ♭7, its raised 7th 7', async () => {
    const { keyDegree } = await import('../src/view/homeMap');
    expect(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'G♯'].map(n => keyDegree(n, ({ A: 9, B: 11, C: 0, D: 2, E: 4, F: 5, G: 7, 'G♯': 8 } as Record<string, number>)[n], 9, 'm')))
      .toEqual(['1', '2', '♭3', '4', '5', '♭6', '♭7', '7']);
  });
});

import { keyDegree as kd, shownNames as sn } from '../src/view/homeMap';
describe('SPELL-1: a double sharp the key spells is its first name (the fresh read of RR2, RB1)', () => {
  // the leading tone is 15/8 above the tonic (3·5: one fifth and one major 3rd up), the Picardy 3rd 5/4 (one major 3rd up).
  // D♯ minor's are C𝄪 (A♯ major, its V, is A♯ C𝄪 E♯) and F𝄪; "D (♭1)" would name 48/25 and "G (♭4)" 32/25
  const at = (r: number, da: number, db: number) => {
    const m = homeMap(r, 'm', 1), t = m.notes.find(n => n.root)!, n = m.notes.find(x => x.a === t.a + da && x.b === t.b + db)!;
    const s = sn(n.names); return `${s.name} ${kd(s.name, fret([n.a, n.b]), r, 'm')}`;
  };
  it('D♯ minor and G♯ minor: the leading tone is C𝄪 and F𝄪, degree 7; D♯ minor’s Picardy 3rd is F𝄪, degree 3', () => {
    expect([at(3, 1, 1), at(3, 0, 1), at(8, 1, 1)]).toEqual(['C𝄪 7', 'F𝄪 3', 'F𝄪 7']);
  });
  it('in every minor key the leading tone is named as the 7th and the Picardy 3rd as the 3rd', () => {
    for (let r = 0; r < 12; r++) {
      expect(at(r, 1, 1).split(' ')[1], `key ${r}m`).toBe('7');
      expect(at(r, 0, 1).split(' ')[1], `key ${r}m`).toBe('3');
    }
  });
});

import { mapBox, ringGeometry, ringModel, tonicK } from '../src/view/rings';
describe('THEORY-1, SPELL-1: the circle of fifths in minor keys (the fresh read of RR2, RR2.25)', () => {
  const ring = (r: number) => { const flat = homeMap(r, 'm', 1), g = ringGeometry(mapBox(flat), tonicK(flat), 1); return ringModel(flat, r, 'm', g); };
  it('RB2: in every minor key the leading tone on the circle is named as the 7th, the Picardy 3rd as the 3rd', () => {
    for (let r = 0; r < 12; r++) {
      const m = ring(r), lt = (r + 11) % 12, p3 = (r + 4) % 12;
      const at = (pc: number) => m.notes.filter(n => fret([n.a, n.b]) === pc).map(n => n.names[0]);
      expect(at(lt).some(n => / \(7\)$/.test(n)), `key ${r}m: ${at(lt)}`).toBe(true);
      expect(at(lt).some(n => / \(♭1\)$/.test(n)), `key ${r}m: ${at(lt)}`).toBe(false);
      expect(at(p3).some(n => / \(♭4\)$/.test(n)), `key ${r}m: ${at(p3)}`).toBe(false);
    }
  });
  it('RB3: in every minor key the circle numbers the major dominant V, as the flat map does', () => {
    for (let r = 0; r < 12; r++) {
      const V = ring(r).triangles.find(t => !t.faded && t.place[0] === 'up' && fret(tri(...t.place)[0]) === (r + 7) % 12);
      expect(V?.numeral, `key ${r}m`).toBe('V');
    }
  });
});

// RR5.3 (M3): Beginner's map gives a chord one name
import { oneChordName } from '../src/view/homeMap';
import { pcOf as pc5, spellUp as up5 } from '../src/view/theory';
describe('LVL-3: one name per chord on Beginner’s map (M3)', () => {
  const rootOf = (n: string) => n.match(/^[A-G][♯♭]*/)![0];
  it('in all 24 keys a chord of the key is named by the key’s own spelling: E♭, never "E♭ / D♯"', () => {
    for (let r = 0; r < 12; r++) for (const k of ['', 'm'] as const) {
      const tonic = tonicName(r, k), scale = (k ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11]).map((s, i) => up5(tonic, i, s));
      for (const t of homeMap(r, k, 1).triangles) {
        const n = oneChordName(t.names, r, k);
        expect(t.names, `${tonic}${k}`).toContain(n);                          // one of the chord's own names, so the same chord
        expect(n).not.toMatch(/ \/ /);
        if (t.numeral && !t.faded) expect(scale, `${tonic}${k}: ${t.names.join(' / ')} (${t.numeral}) → ${n}`).toContain(rootOf(n));
        // where both spellings are on offer and one is a note of the key, that one is taken
        const own = t.names.filter(x => scale.includes(rootOf(x)));
        if (own.length) expect(n).toBe(own[0]);
      }
    }
    expect(oneChordName(['E♭', 'D♯'], 3, '')).toBe('E♭');
    expect(oneChordName(['A♭', 'G♯'], 3, '')).toBe('A♭');
  });
  it('a chord from outside the key gets the name players write: no C♭, F♭, B♯, and no double sharp or flat where a plain name exists', () => {
    const odd: string[] = [];
    for (let r = 0; r < 12; r++) for (const k of ['', 'm'] as const) {
      const tonic = tonicName(r, k), scale = (k ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11]).map((s, i) => up5(tonic, i, s));
      for (const t of homeMap(r, k, 1).triangles) {
        const n = oneChordName(t.names, r, k);
        if (/^(E♯|B♯|F♭|C♭)|♯♯|♭♭/.test(n) && !scale.includes(rootOf(n))) odd.push(`${tonic}${k}: ${t.names.join(' / ')} → ${n}`);
        expect(pc5(rootOf(n))).toBe(pc5(rootOf(t.names[0])));
      }
    }
    expect(odd).toEqual([]);
    expect(oneChordName(['F♭', 'E'], 3, '')).toBe('E');            // E♭ major: the chord on ♭2 is E
    expect(oneChordName(['F♯♯m', 'Gm'], 6, '')).toBe('Gm');        // F♯ major
  });
});

// RR5.5 (RSB1, RSA3): the Blues view names its root itself (E♭, A♭); its Beginner map is spelled from that name
describe('SPELL-1: Beginner’s Blues map is spelled from the blues’ root, in all 12 roots', () => {
  it('the i chord is named from the root as the view names it, and a flat blues has no sharp chord name', () => {
    for (let r = 0; r < 12; r++) {
      const root = NAMES[r], names = homeMap(r, 'm').triangles.map(t => ({ t, n: oneChordName(t.names, r, 'm', root) }));
      const i = names.find(x => x.t.numeral === 'i' && !x.t.faded)!;
      expect(i.n, root).toBe(`${root}m`);
      if (root.includes('♭')) for (const x of names) if (x.t.numeral) expect(x.n, `${root}: ${x.t.names.join(' / ')}`).not.toMatch(/♯/);
      for (const x of names) expect(x.n, root).not.toMatch(/^(E♯|B♯|F♭)|♯♯|♭♭/);
    }
    // E♭: the chord the panel calls G♭ major is G♭ on the map, not F♯; F major is F, not "E♯"
    const eb = homeMap(3, 'm').triangles.map(t => oneChordName(t.names, 3, 'm', 'E♭'));
    expect(eb).toEqual(expect.arrayContaining(['E♭m', 'A♭m', 'B♭m', 'G♭', 'D♭', 'F']));
    expect(eb.filter(n => /^(D♯|G♯|A♯|E♯)/.test(n))).toEqual([]);
  });
});
