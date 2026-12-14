import { describe, expect, it } from 'vitest';
import { NAMES, fret } from '../src/core/cd';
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
