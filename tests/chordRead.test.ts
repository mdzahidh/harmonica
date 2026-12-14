// What the chord panel claims about a chord in the home key (src/view/chordRead.ts): swept over every chord,
// key and level, so a statement is checked wherever it can be shown.
import { describe, expect, it } from 'vitest';
import { readChord, type TypedChord } from '../src/view/chordText';
import { LEVELS, jobIn, readIn, saysLess, type ChordCtx } from '../src/view/chordRead';
import { pcOf, spellUp } from '../src/view/theory';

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

describe('SAY-3: a role is shown only where its premises hold (K40, K42)', () => {
  // every kind of symbol the Chord box reads: the panel's types, their common alterations and extensions, chords the
  // panel has no type for, and slash chords over a chord tone and over a note outside the chord
  const SYMS = ['', 'm', '7', 'maj7', 'm7', 'sus4', 'sus2', '6', 'm6', 'add9', '°', 'ø7', '°7', '+', '9', 'maj9', 'm9', '7♭9', '13',
    '5', '7sus4', 'mMaj7', '69', 'm11', 'maj13', '7♯9', '7♭5', '7♯5', '+7', 'maj7♯5', 'maj7♯11', '9♯11', '13♭9', '7♯9♯5',
    'maj7♯5♭9♯11', 'add4', 'm7♭5', '7no3', 'sus4add9', '7/3', '/5', 'm7/♭7', '7/♯4', '/2', 'm/♯4', 'maj7/♭2'];
  const ROOTS = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
  // a slash part written as a degree above the root ('7/3' is C7/E), so the sweep moves with the root
  const STEP: Record<string, [number, number]> = { '3': [2, 4], '5': [4, 7], '♭7': [6, 10], '♯4': [3, 6], '2': [1, 2], '♭2': [1, 1] };
  const sym = (root: string, s: string) => { const [q, b] = s.split('/'); return root + q + (b ? '/' + spellUp(root, ...STEP[b]) : ''); };
  const has = (c: TypedChord, d: string) => c.formula.includes(d);
  /** what each role needs the chord to have */
  const needs = (head: string): ((c: TypedChord) => boolean) => {
    if (/^V of /.test(head)) return c => has(c, '3') && !has(c, '7');                         // a dominant: a major 3rd, no major 7th
    if (/^(Parallel minor|Minor iv|Mixolydian v)/.test(head)) return c => has(c, '♭3') && has(c, '5');   // a minor triad
    if (/^(Borrowed|Neapolitan|Picardy|Dorian IV|The minor key’s dominant)/.test(head)) return c => has(c, '3') && has(c, '5');  // a major triad
    return () => true;
  };
  const chords: TypedChord[] = [];
  for (const r of ROOTS) for (const s of SYMS) { const x = readChord(sym(r, s)); if (!x.ok) throw new Error(`${sym(r, s)}: ${x.error}`); chords.push(x.chord); }
  /** a bass note that is not one of the chord's own notes: read the chord without its slash and look */
  const foreignBass = (c: TypedChord) => !!c.bass && !read(c.name.replace(/\/[^/]+$/, '')).notes.some(n => pcOf(n) === pcOf(c.bass!));

  it('no role line names a quality the chord lacks, in C major and A minor, at every level', () => {
    const bad: string[] = [];
    for (const c of chords) for (const k of KEYS) for (const lv of LEVELS) {
      const j = jobIn(c, k, lv);
      for (const w of j?.why ?? []) if (!needs(w.head)(c)) bad.push(`${c.name} in ${k.keyName} (${lv}): "${w.head}"`);
    }
    expect([...new Set(bad)].slice(0, 8)).toEqual([]);
  });

  it('a chord the panel has no type for gets no role from its root’s triad (Cmaj7♯5♭9♯11 is no secondary dominant)', () => {
    const bad: string[] = [];
    for (const c of chords) {
      if (c.type || c.bass) continue;
      const dominant = has(c, '3') && has(c, '♭7'), minor7 = has(c, '♭3') && has(c, '5') && has(c, '♭7');
      if (dominant || minor7) continue;    // a 7th chord with tensions is read as its family: C7♯9 is a dominant 7th
      for (const k of KEYS) { const j = jobIn(c, k, 'advanced'); if (j?.why.length || j?.role) bad.push(`${c.name} in ${k.keyName}: ${j.why.map(w => w.head).join(', ') || j.role?.role}`); }
    }
    expect(bad.slice(0, 8)).toEqual([]);
    expect(readIn(read('Cmaj7♯5♭9♯11'), KEYS[0], 'advanced').job?.why).toEqual([]);
  });

  it('a bass note outside the chord removes the role and the moves written for the plain chord (G7/C♯ is not V7 → I)', () => {
    const g = read('G7/C♯');
    for (const lv of LEVELS) {
      const r = readIn(g, KEYS[0], lv);
      expect(r.job?.why, lv).toEqual([]);
      expect(r.job?.role, lv).toBeUndefined();
      expect(r.job?.num, lv).toBe('');
      expect([...r.goes, ...r.leads].map(m => m.term), lv).toEqual([]);
    }
    const bad: string[] = [];
    let n = 0;
    for (const c of chords) if (foreignBass(c) && ++n)
      for (const k of KEYS) { const r = readIn(c, k, 'advanced'); if (r.job?.why.length || r.job?.num || r.goes.length || r.leads.length) bad.push(`${c.name} in ${k.keyName}`); }
    expect(bad.slice(0, 8)).toEqual([]);
    expect(n).toBe(4 * 12);
    // a bass that is a chord tone keeps them: G7/B is V7 in first inversion
    expect(readIn(read('G7/B'), KEYS[0], 'intermediate').goes.length).toBeGreaterThan(0);
  });

  it('absence is shown as absence: the panel never says "no standard role"', async () => {
    const { readFileSync } = await import('node:fs');
    for (const f of ['src/view/chordPanel.ts', 'src/view/chordRead.ts', 'src/view/transitions.ts']) expect(readFileSync(f, 'utf8'), f).not.toMatch(/no standard role|leads here naturally/i);
  });
});
