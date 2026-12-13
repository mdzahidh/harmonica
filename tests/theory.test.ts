import { describe, expect, it } from 'vitest';
import { cycle, dominantOf, keysOf, moves, spellUp, triadAt, triadName } from '../src/view/theory';

const C = triadAt('up', 0, 0), Am = triadAt('dn', -1, 0);

describe('spelling by interval', () => {
  it('spells by letter, not by fret', () => {
    expect(spellUp('C', 4, 7)).toBe('G');
    expect(spellUp('C', 1, 1)).toBe('D♭');
    expect(spellUp('C', 0, 11)).toBe('C♭');
    expect(spellUp('F♯', 6, 11)).toBe('E♯');
    expect(spellUp('G♯', 6, 11)).toBe('F𝄪');
  });
});

describe('triads on the lattice', () => {
  it('names the parts', () => {
    expect(C.names).toEqual(['C', 'E', 'G']);
    expect(Am.names).toEqual(['A', 'C', 'E']);
    expect(triadName(Am)).toBe('Am');
  });
});

describe('P, R, L are reflections across the three edges', () => {
  it('from C major', () => {
    const [P, R, L] = moves(C);
    expect([triadName(P.target), P.from, P.to, P.frets]).toEqual(['Cm', 'E', 'E♭', -1]);
    expect([triadName(R.target), R.from, R.to, R.frets]).toEqual(['Am', 'G', 'A', 2]);
    expect([triadName(L.target), L.from, L.to, L.frets]).toEqual(['Em', 'C', 'B', -1]);
    expect(P.keeps).toEqual(['C', 'G']);
  });
  it('from A minor', () => {
    const [P, R, L] = moves(Am);
    expect([triadName(P.target), P.from, P.to]).toEqual(['A', 'C', 'C♯']);
    expect([triadName(R.target), R.from, R.to]).toEqual(['C', 'A', 'G']);
    expect([triadName(L.target), L.from, L.to]).toEqual(['F', 'E', 'F']);
  });
  it('each is its own inverse', () => {
    for (const t of [C, Am]) for (const [i, m] of moves(t).entries())
      expect(moves(m.target)[i].target.place).toEqual(t.place);
  });
  it('alternating P and L walks the hexatonic cycle', () => {
    expect(cycle(0, '', ['P', 'L'])).toEqual(['C', 'Cm', 'A♭', 'A♭m', 'E', 'Em']);
  });
});

describe('dominant seventh and tritone substitute', () => {
  it('to C major', () => {
    const d = dominantOf(C);
    expect(d.v7).toBe('G7');
    expect(d.notes).toEqual(['G', 'B', 'D', 'F']);
    expect(d.resolves).toEqual([['B', 'C', 1], ['F', 'E', -1]]);
    expect([d.sub, d.subNotes]).toEqual(['D♭7', ['D♭', 'F', 'A♭', 'C♭']]);
  });
  it('to A minor: the 7th falls a whole step to ♭3', () => {
    const d = dominantOf(Am);
    expect(d.v7).toBe('E7');
    expect(d.notes).toEqual(['E', 'G♯', 'B', 'D']);
    expect(d.resolves).toEqual([['G♯', 'A', 1], ['D', 'C', -2]]);
    expect(d.sub).toBe('B♭7');
  });
});

describe('keys that contain a triad', () => {
  it('C major chord', () => {
    const k = keysOf(C);
    expect(k.major.map(x => x.key + ' ' + x.numeral)).toEqual(['C I', 'G IV', 'F V']);
    expect(k.minor.map(x => x.key + ' ' + x.numeral)).toEqual(['A III', 'E VI', 'D VII', 'F V']);
  });
  it('A minor chord', () => {
    const k = keysOf(Am);
    expect(k.major.map(x => x.key + ' ' + x.numeral)).toEqual(['G ii', 'F iii', 'C vi']);
    expect(k.minor.map(x => x.key + ' ' + x.numeral)).toEqual(['A i', 'E iv', 'D v']);
  });
  it('theoretical keys become their written twins', () => {
    const k = keysOf(triadAt('up', 8, 0));          // G♯ major: I of "G♯ major" is written A♭ major
    expect(k.major.map(x => x.key + ' ' + x.numeral)).toEqual(['A♭ I', 'E♭ IV', 'C♯ V']);
  });
});

describe('V7 voice table matches the book (Chapter 8)', () => {
  it('G7 → C and E7 → Am', () => {
    expect(dominantOf(C).voices.map(v => `${v.from}→${v.to} ${v.frets}`)).toEqual(['G→G 0', 'B→C 1', 'D→E 2', 'F→E -1']);
    expect(dominantOf(Am).voices.map(v => `${v.from}→${v.to} ${v.frets}`)).toEqual(['E→E 0', 'G♯→A 1', 'B→C 1', 'D→C -2']);
  });
});

import { BLUES_SCALE, COMPOSITE_EXTRA, blues, bendsOver, fitOver } from '../src/view/theory';
describe('the blues in A (Chapter 10)', () => {
  const b = blues('A'), scale = BLUES_SCALE.map(b.note), penta = scale.filter(n => n.degree !== '♭5');
  const comp = [...scale, ...COMPOSITE_EXTRA.map(b.note)];
  it('chords and form', () => {
    expect(b.chords.map(c => c.name)).toEqual(['A7', 'D7', 'E7']);
    expect(b.chords.map(c => c.tones.join(' '))).toEqual(['A C♯ E G', 'D F♯ A C', 'E G♯ B D']);
    expect(b.form.map(c => c.numeral).join(' ')).toBe('I7 I7 I7 I7 IV7 IV7 I7 I7 V7 IV7 I7 V7');
    expect(scale.map(n => n.name).join(' ')).toBe('A C D E♭ E G');
  });
  it('the fit count: 3 on I, 4 on IV, 2 on V', () => {
    expect(b.chords.map(c => penta.filter(n => fitOver(n, c) !== null).length)).toEqual([3, 4, 2]);
    expect(penta.map(n => fitOver(n, b.chords[1]))).toEqual([3, 7, 1, 9, null]);   // A C D E G over D7
  });
  it('the bends the book names', () => {
    const fmt = (i: number, ns = scale) => bendsOver(b.chords[i], ns).map(x => `${x.from.name}→${x.to}`);
    expect(fmt(0)).toEqual(['C→C♯', 'D→E', 'G→A']);
    expect(fmt(2)).toContain('G→G♯');
    expect(fmt(0, comp)).toContain('F♯→G');      // the Blues Bend over A7
    expect(fmt(1, comp)).toContain('B→C');       // over D7
    expect(fmt(2, comp)).toContain('C♯→D');      // over E7
  });
});

import { practiceMoves } from '../src/view/theory';
describe('moves as played, ranked (Chapter 10 and blues lessons)', () => {
  const show = (r: string, i: number) => practiceMoves(r, blues(r).chords[i]).map(x => `${x.kind} ${x.from}→${x.to} ${x.fromI}→${x.toI}${x.harmonic === null ? 'X' : x.harmonic}`);
  it('over A7', () => expect(show('A', 0)).toEqual(['curl C→C♯ ♭3→35', 'bend D→E 4→53', 'bend G→A ♭7→11',
    'slide D→E 4→53', 'slide G→A ♭7→11', 'bend F♯→G 6→♭77', 'bend B→C♯ 2→35', 'bend C→D ♭3→4X']));
  it('over D7: hold the C; the Blues Bend B → C', () => expect(show('A', 1)).toEqual(['bend G→A ♭7→13', 'hold C→C ♭3→♭37', 'bend D→E 4→59',
    'slide F→F♯ ♭6→65', 'bend B→C 2→♭37']));
  it('over E7', () => expect(show('A', 2)).toEqual(['curl G→G♯ ♭7→75', 'bend D→E 4→51', 'bend C→D ♭3→47', 'slide F→E ♭6→51', 'bend G→A ♭7→1X']));
  it('spells from the root in any key', () => expect(show('E♭', 0)[0]).toBe('curl G♭→G ♭3→35'));
});

describe('practiceMoves: intervals from the chord', () => {
  const ci = (k: number) => practiceMoves('A', blues('A').chords[k]).map(m => m.chordI && `${m.chordI.from}→${m.chordI.to}`);
  it('is the same count as the key over I7', () => expect(ci(0).every(x => x === null)).toBe(true));
  it('shows each chord’s own ♭3 → 3', () => {
    expect(ci(1)[3]).toBe('♭3→3');   // F → F♯ over D7
    expect(ci(2)[0]).toBe('♭3→3');   // G → G♯ over E7
  });
});

describe('practiceMoves: the main reason for each move', () => {
  const rs = (k: number) => practiceMoves('A', blues('A').chords[k]).map(m => m.reason);
  it('over A7', () => expect(rs(0)).toEqual(['blue 3rd', 'resolve', 'resolve', 'blue 5th', 'resolve', '7th harmonic', 'blue 3rd', 'tension']));
  it('over D7', () => expect(rs(1)).toEqual(['resolve', '7th harmonic', 'resolve', 'blue 3rd', '7th harmonic']));
  it('over E7', () => expect(rs(2)).toEqual(['blue 3rd', 'resolve', 'resolve', 'resolve', 'tension']));
});

describe('key tonics as the map spells them', () => {
  it('D♭ major, D♯ minor, G♯ minor', async () => {
    const { tonicName, keyDegree } = await import('../src/view/homeMap');
    expect([tonicName(1, ''), tonicName(3, 'm'), tonicName(8, 'm'), tonicName(10, 'm'), tonicName(6, '')]).toEqual(['D♭', 'D♯', 'G♯', 'B♭', 'F♯']);
    expect(keyDegree('B', 11, 3, 'm')).toBe('6̂'); expect(keyDegree('C♯', 1, 3, 'm')).toBe('7̂');   // not ♯♯5̂, ♯♯6̂
    expect(keyDegree('D♭', 1, 1, '')).toBe('1̂');
  });
});
