// @vitest-environment happy-dom
// The upper-triad charts (src/view/chordShapes.ts): what each chart plays, said truly.
import { describe, expect, it } from 'vitest';
import { upperGroup } from '../src/view/chordShapes';
import { readChord } from '../src/view/chordText';

const rows = (name: string) => {
  const r = readChord(name); if (!r.ok) throw new Error(name);
  const g = upperGroup(r.chord, { tonic: 'C', kind: '' }, 'C major', { chord() {} });
  return [...g.querySelectorAll('.trow .mtxt')].map(b => b.textContent!.replace(/\s+/g, ' ').trim());
};

describe('G18: an upper-triad chart says when it leaves out the chord’s 3rd', () => {
  it('Dm7 in C: Am over D plays D A C E, without the 3rd F; F over D holds it and says nothing', () => {
    const rs = rows('Dm7');
    expect(rs.find(t => t.startsWith('Am over D'))).toMatch(/Without the 3rd, F/);
    expect(rs.find(t => t.startsWith('F over D'))).not.toMatch(/Without the 3rd/);
  });
  it('G7 in C: Dm over G leaves out B; Bdim over G holds it', () => {
    const rs = rows('G7');
    expect(rs.find(t => t.startsWith('Dm over G'))).toMatch(/Without the 3rd, B/);
    expect(rs.find(t => /^B° over G|^Bdim over G/.test(t)) ?? '').not.toMatch(/Without the 3rd/);
  });
});
