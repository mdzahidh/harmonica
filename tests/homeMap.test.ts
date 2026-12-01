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
