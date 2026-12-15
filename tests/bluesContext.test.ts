import { describe, expect, it } from 'vitest';
import { bluesNumeral, chordInBlues, noteInBlues } from '../src/view/bluesContext';

describe('a note in the blues', () => {
  it('C in A: the blue third, fits only over D7 as its ♭7', () => {
    const n = noteInBlues('A', 'C');
    expect(n.interval).toBe('♭3');
    expect(n.scales).toEqual(['minor pentatonic', 'blues scale']);
    expect(n.over.map(o => [o.chord.name, o.interval, o.harmonic, o.mark, o.bend && `+${o.bend.frets} ${o.bend.to}`]))
      .toEqual([['A7', '♭3', null, 'blue', null], ['D7', '♭7', 7, 'fit', null], ['E7', '♭6', null, 'rub', '+2 D']]);
    expect(n.bars).toBe(3);      // D7 in bars 5, 6 and 10
  });
  it('F♯ in A: the 6, a color tone over A7 (its 13th), not a rub', () => {
    expect(noteInBlues('A', 'F♯').over[0].mark).toBe('color');
  });
  it('E in A: the 5th, fits over all three, every bar', () => {
    const n = noteInBlues('A', 'E');
    expect(n.over.map(o => o.harmonic)).toEqual([3, 9, 1]);
    expect(n.bars).toBe(12);
  });
  it('a note in neither pentatonic', () => {
    expect(noteInBlues('A', 'F').scales).toEqual([]);
  });
});

describe('a chord in the blues', () => {
  it('names the numeral from the root, minor in lower case', () => {
    expect(chordInBlues('A', 'C', '', ['C', 'E', 'G']).numeral).toBe('♭III');
    expect(chordInBlues('A', 'B', 'm', ['B', 'D', 'F♯']).numeral).toBe('ii');
    expect(chordInBlues('A', 'C', 'm', ['C', 'E♭', 'G']).numeral).toBe('♭iii');
    expect(chordInBlues('A', 'C', 'm', ['C', 'E♭', 'G']).role).toBe('');
  });
  it('♭III: all three notes in the minor pentatonic', () => {
    const c = chordInBlues('A', 'C', '', ['C', 'E', 'G']);
    expect(c.tones.map(t => `${t.name} ${t.interval}`)).toEqual(['C ♭3', 'E 5', 'G ♭7']);
    expect(c.tones.every(t => t.minor)).toBe(true);
  });
});

// R7F7: one count on one Blues screen: the map's numerals as the panel writes them (♭III ♭VI ♭VII, against the major scale)
describe('the Blues map counts as its panel does', () => {
  it('III, VI, VII become ♭III, ♭VI, ♭VII; the rest stay', () => {
    expect(['i', 'III', 'iv', 'v', 'VI', 'VII', 'V', 'ii°', 'VII7'].map(bluesNumeral)).toEqual(['i', '♭III', 'iv', 'v', '♭VI', '♭VII', 'V', 'ii°', '♭VII7']);
  });
});
