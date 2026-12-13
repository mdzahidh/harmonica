import { describe, expect, it } from 'vitest';
import { readChord } from '../src/view/chordText';
import { resolutions } from '../src/view/resolutions';

const res = (n: string) => { const r = readChord(n); if (!r.ok) throw new Error(n); return resolutions(r.chord).map(x => `${x.numerals}: ${x.chord.name}`); };

describe('resolutions', () => {
  it('a dominant 7th: authentic first, then minor, deceptive, the tritone sub', () => {
    expect(res('G7')).toEqual(['V7 → I: C', 'V7 → i: Cm', 'V7 → vi: Am', 'V7 → ♭VI: A♭', '♭II7 → I: F♯']);
    expect(res('D♭7')[4]).toBe('♭II7 → I: C');
    expect(res('E7')[0]).toBe('V7 → I: A');
  });
  it('ii goes to V (a 7th to a 7th), the half-diminished to the dominant 7th', () => {
    expect(res('Dm7')[0]).toBe('ii → V7: G7');
    expect(res('Dm')[0]).toBe('ii → V: G');
    expect(res('Bø7')[0]).toBe('iiø7 → V7: E7');
  });
  it('leading-tone chords step up a half step; suspensions settle', () => {
    expect(res('G♯°7')[0]).toBe('vii°7 → i: Am');
    expect(res('B°')[0]).toBe('vii° → I: C');
    expect(res('Gsus4')[0]).toBe('Vsus4 → V: G');
    expect(res('G7sus4')[0]).toBe('V7sus4 → V7: G7');
  });
  it('major chords: V → I, then the plagal IV → I', () => {
    expect(res('G').slice(0, 2)).toEqual(['V → I: C', 'IV → I: D']);
    expect(res('F♯')[0]).toBe('V → I: B');
  });
});

import { chromaticMoves } from '../src/view/resolutions';
describe('chromatic moves', () => {
  const ch = (n: string) => { const r = readChord(n); if (!r.ok) throw new Error(n); return chromaticMoves(r.chord).map(x => `${x.term}: ${x.chord.name}`); };
  it('from C: the four mediants, the slide, the hexatonic pole', () =>
    expect(ch('C')).toEqual(['Chromatic mediant (major 3rd up): E', 'Chromatic mediant (major 3rd down): A♭', 'Chromatic mediant (minor 3rd up): E♭',
      'Chromatic mediant (minor 3rd down): A', 'Slide: C♯m', 'Hexatonic pole: A♭m']));
  it('from Am: minor mediants, the slide down to A♭, the pole C♯', () =>
    expect(ch('Am')).toEqual(['Chromatic mediant (major 3rd up): C♯m', 'Chromatic mediant (major 3rd down): Fm', 'Chromatic mediant (minor 3rd up): Cm',
      'Chromatic mediant (minor 3rd down): F♯m', 'Slide: A♭', 'Hexatonic pole: C♯']));
  it('only for plain triads', () => expect(ch('G7')).toEqual([]));
});
