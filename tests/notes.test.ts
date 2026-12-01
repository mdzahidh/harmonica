// A note on its own: chords built on it, and what it is in a key (src/view/notes.ts).
import { describe, expect, it } from 'vitest';
import { fret } from '../src/core/cd';
import { CHORD_TYPES, chordOn, noteInKey } from '../src/view/notes';
import { pcOf } from '../src/view/theory';
import type { Key } from '../src/view/transitions';

const C: Key = { tonic: 'C', kind: '' }, Am: Key = { tonic: 'A', kind: 'm' };
const on = (root: string, sym: string) => chordOn(root, CHORD_TYPES.find(c => c.sym === sym)!);

describe('chords on a root', () => {
  it('spells each chord from its root', () => {
    expect(on('C', '7').notes).toEqual(['C', 'E', 'G', 'B♭']);
    expect(on('C', '°7').notes).toEqual(['C', 'E♭', 'G♭', 'B𝄫']);
    expect(on('A', 'ø7').notes).toEqual(['A', 'C', 'E♭', 'G']);
    expect(on('E', '7♭9').notes).toEqual(['E', 'G♯', 'B', 'D', 'F']);
    expect(on('C', '13').formula).toEqual(['1', '3', '5', '♭7', '9', '13']);
  });
  it('each tone’s lattice step lands on its pitch class (fifths → 7, major 3rds ↗ 4)', () => {
    for (const c of CHORD_TYPES) for (const root of ['C', 'F♯', 'B♭']) {
      const x = chordOn(root, c);
      x.shape.forEach((p, i) => expect(fret(p)).toBe(((pcOf(x.notes[i].replace('𝄫', '♭♭')) - pcOf(root)) % 12 + 12) % 12));
    }
  });
  it('lists the common chords first', () => expect(CHORD_TYPES.slice(0, 5).map(c => c.sym)).toEqual(['', 'm', '7', 'maj7', 'm7']));
});

describe('a note in a key', () => {
  it('C in A minor: ♭3, on the scale, in Am, F and C, with C and Cmaj7 on it', () => {
    const k = noteInKey(Am, 'C');
    expect(k).toMatchObject({ degree: '♭3', onScale: true, ratio: [6, 5], cents: 316 });
    expect(k.role).toMatch(/^away: the note that makes the key minor/);
    expect(k.inChords.map(c => `${c.chord} ${c.numeral} ${c.part}`)).toEqual(['Am i 3rd', 'F VI 5th', 'C III root']);
    expect(k.onIt.map(c => `${c.chord} ${c.numeral}`)).toEqual(['C III', 'Cmaj7 IIImaj7']);
  });
  it('G♯ in A minor: off the natural-minor scale, the leading tone of harmonic minor, in V and V7', () => {
    const k = noteInKey(Am, 'G♯');
    expect(k.onScale).toBe(false);
    expect(k.off).toMatch(/raised 7th of harmonic minor/);
    expect(k.inChords.map(c => `${c.chord} ${c.numeral} ${c.part}`)).toEqual(['E V 3rd', 'E7 V7 3rd']);
  });
  it('F in C major: 4, one end of the tritone, the 7th of G7, with F and Fmaj7 on it', () => {
    const k = noteInKey(C, 'F');
    expect(k.role).toBe('leans down to 3 or asserts 4 as its own root');            // the notes' F, restated as its degree
    expect(k.pedigree).toBe('NOT an overtone of 1; 1 is the 3rd harmonic of 4');
    expect(k.facts.some(f => /tritone \(7–4\)/.test(f))).toBe(true);
    expect(k.inChords.map(c => `${c.chord} ${c.part}`)).toEqual(['F root', 'G7 7th', 'Dm 3rd', 'B° 5th']);
    expect(k.onIt.map(c => `${c.chord} ${c.numeral}`)).toEqual(['F IV', 'Fmaj7 IVmaj7']);
  });
  it('B♭ in C major: off the scale, the Mixolydian ♭7', () => {
    const k = noteInKey(C, 'B♭');
    expect(k).toMatchObject({ degree: '♭7', onScale: false });
    expect(k.off).toMatch(/Mixolydian/);
    expect(k.onIt).toEqual([]);
  });
});
