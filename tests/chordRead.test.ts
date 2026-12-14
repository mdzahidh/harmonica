// What the chord panel claims about a chord in the home key (src/view/chordRead.ts): swept over every chord,
// key and level, so a statement is checked wherever it can be shown.
import { describe, expect, it } from 'vitest';
import { readChord, type TypedChord } from '../src/view/chordText';
import { LEVELS, readIn, saysLess, type ChordCtx } from '../src/view/chordRead';

const read = (s: string): TypedChord => { const r = readChord(s); if (!r.ok) throw new Error(`${s}: ${r.error}`); return r.chord; };
const ctx = (tonic: string, kind: '' | 'm'): ChordCtx => ({ key: { tonic, kind }, keyName: `${tonic} ${kind ? 'minor' : 'major'}`, homeName: tonic + kind, triad: null, row: null });
const KEYS = [ctx('C', ''), ctx('A', 'm')];
const claims = (c: TypedChord, k: ChordCtx, lv: (typeof LEVELS)[number]) => {
  const r = readIn(c, k, lv);
  return [r.job ? `numeral ${r.job.num}` : '', ...[...r.goes, ...r.leads, ...r.smooth, ...r.steps, ...r.rare, ...r.chroma, ...r.subs].map(m => m.term),
    ...r.colors.map(x => x.name)].filter(Boolean);
};

describe('SAY-1: notes that spell no named chord get their notes and intervals only (K38)', () => {
  // every 3- and 4-note set on C, from the twelve pitch classes
  const NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  const sets: string[][] = [];
  for (let a = 1; a < 12; a++) for (let b = a + 1; b < 12; b++) {
    sets.push(['C', NAMES[a], NAMES[b]]);
    for (let d = b + 1; d < 12; d++) sets.push(['C', NAMES[a], NAMES[b], NAMES[d]]);
  }

  it('every 3- and 4-note set on C with no named type, in any inversion, claims no numeral, role or move', () => {
    let unnamed = 0;
    const bad: string[] = [];
    for (const s of sets) {
      const c = read(s.join(' '));
      if (c.type) continue;
      unnamed++;
      expect(saysLess(c), s.join(' ')).toBe(true);
      for (const k of KEYS) for (const lv of LEVELS) { const x = claims(c, k, lv); if (x.length) bad.push(`${s.join(' ')} in ${k.keyName} (${lv}): ${x.slice(0, 3).join('; ')}`); }
    }
    expect(bad.slice(0, 5)).toEqual([]);
    // 55 three-note and 165 four-note sets on C; the named ones (C E G, C E♭ G, C F G, A C E as Am …) are read in full
    expect(unnamed).toBeGreaterThan(150);
  });

  it('the audit’s examples: C D♭ D, the open strings, C F♯ B F', () => {
    for (const s of ['C Db D', 'E A D G B', 'C F# B F']) {
      const c = read(s);
      expect(c.type, s).toBeUndefined();
      for (const k of KEYS) for (const lv of LEVELS) expect(claims(c, k, lv), `${s} in ${k.keyName} (${lv})`).toEqual([]);
    }
  });

  it('notes that do spell a named chord, in any inversion, are read in full', () => {
    for (const s of ['C E G', 'E G C', 'G B D F', 'B D F A', 'A C E G']) {
      const c = read(s);
      expect(saysLess(c), s).toBe(false);
      expect(readIn(c, KEYS[0], 'intermediate').job?.num, s).toBeTruthy();
    }
  });
});
