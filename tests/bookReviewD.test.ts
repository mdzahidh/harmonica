// Review RR7.1 round 3, pass D (audits/review-rr7r3-d.md): what Chapters 12 to 14 and Breakout B say, held to the code
// that computes it. Breakout B's numbers come from src/core/cd.ts (vl, td, td12, etdFret); the grips from the tuning.
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { chord, etdFret, fret, group, kees, mod, td, td12, vl, type Kind, type Pt } from '../src/core/cd';
import { GRIPS, gripOf, holdable, parseGrip } from '../src/book/keyTheory';
import { TUNING } from '../src/view/voicings';
import { gridsOf } from '../src/book/figures/chordGrids';

const read = (f: string) => readFileSync(`src/book/${f}`, 'utf8');
const brB = read('brB-two-rulers.md'), ch12 = read('ch12-the-fourth-note.md'), ch13 = read('ch13-the-key-with-two-movable-notes.md'), ch14 = read('ch14-the-smallest-moves.md');
const PC: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const pts = (name: string): Pt[] => {
  const m = /^([A-G])([♭♯]?)(m|°)?$/.exec(name)!;
  return chord(mod(PC[m[1]] + (m[2] === '♭' ? -1 : m[2] === '♯' ? 1 : 0), 12), (m[3] ?? '') as Kind);
};
const C = pts('C'), f2 = (x: number) => x.toFixed(2);

describe('Breakout B: the two rulers, as the core computes them (RR3D1, RR3D2, RR3D3, RR3D17)', () => {
  it('RR3D1: a standard account does put E nearer than G (voice leading), and shared notes do not put G first', () => {
    expect(brB).not.toMatch(/None does/);
    expect(brB).not.toMatch(/By all of those/);
    expect(vl(C, pts('E')).total).toBe(2); expect(vl(C, pts('G')).total).toBe(3);
    expect(brB).toContain('E major is 2 frets from C and G is 3');
    const shared = (n: string) => pts(n).map(fret).filter(x => C.map(fret).includes(x)).length;
    expect([shared('G'), shared('E'), shared('Am'), shared('Em')]).toEqual([1, 1, 2, 2]);
    // the keys: G's scale shares six of C's seven notes, E's three; on the circle G is one 5th off, E four
    const scale = (r: number) => [0, 2, 4, 5, 7, 9, 11].map(s => mod(r + s, 12)), common = (r: number) => scale(r).filter(x => scale(0).includes(x)).length;
    expect([common(7), common(4)]).toEqual([6, 3]);
    const fifths = (r: number) => Math.min(mod(r * 7, 12), 12 - mod(r * 7, 12));
    expect([fifths(7), fifths(4)]).toEqual([1, 4]);
    expect(brB).toContain('shares six of C\'s seven notes, and the key of E shares three');
    expect(brB).toContain('G is one step from C and E is four');
    // C, E and A♭: each two flips (VL 2) from the next
    expect([vl(C, pts('A♭')).total, vl(pts('E'), pts('A♭')).total]).toEqual([2, 2]);
    expect(f2(td12(C, pts('E')).total)).toBe('4.74'); expect(f2(td12(C, pts('G')).total)).toBe('4.77');
  });
  it('every row of the table, and the price list, are the core’s numbers', () => {
    const rows = [...brB.matchAll(/^\| ([A-G][♭♯]?m?) \| (\d) \| (\d+\.\d\d) \|/gm)];
    expect(rows.map(r => r[1])).toEqual(['Am', 'Cm', 'Em', 'E', 'A♭', 'F', 'G', 'Dm', 'Fm', 'B♭']);
    for (const [, name, v, t] of rows) {
      expect(String(vl(C, pts(name)).total), name).toBe(v);
      expect(f2(td12(C, pts(name)).total), name).toBe(t);
    }
    const prices = [...brB.matchAll(/^\| (?:nothing[^|]*|a [^|]+) \| (\d(?:\.\d\d)?) \|$/gm)].map(m => m[1]);
    expect(prices).toEqual(['0', ...[5, 4, 3, 2, 1, 6].map(k => f2(etdFret[k]))]);
    for (const k of [1, 2, 3, 4, 5]) expect(etdFret[k]).toBeCloseTo(etdFret[12 - k], 9);
  });
  it('RR3D2: TD₁₂ prices the pairing chosen on pure ratios; the list alone would give other totals', () => {
    // what the page must not say: that the cheapest pairing is found on the price list
    expect(brB).not.toMatch(/Priced on the frets, the total is/);
    expect(brB).toContain('The list prices the moves; it does not choose them.');
    expect(brB).toContain('TD₁₂ keeps TD\'s pairing and reprices its moves');
    const perms = (a: number[]): number[][] => (a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(r => [x, ...r])));
    const byList = (name: string) => Math.min(...perms(pts(name).map(fret)).map(P => C.map(fret).reduce((s, x, i) => s + (x === P[i] ? 0 : etdFret[mod(P[i] - x, 12)]), 0)));
    // by the list alone D minor would be near, F minor and B♭ far; the core calls all three remote
    expect(f2(byList('Dm'))).toBe('4.81'); expect(f2(3 * etdFret[5])).toBe('4.81');
    expect([byList('Dm'), byList('Fm'), byList('B♭')].map(t => group(0, t).split(', ')[1])).toEqual(['near', 'far', 'far']);
    for (const n of ['Dm', 'Fm', 'B♭']) expect(group(0, td12(C, pts(n)).total), n).toBe('smooth, remote');
    // td12 is td's moves, each priced by its frets
    for (const n of ['Am', 'Cm', 'Em', 'E', 'A♭', 'F', 'G', 'Dm', 'Fm', 'B♭', 'B°']) {
      const t = td(C, pts(n)), t12 = td12(C, pts(n));
      expect(t12.moves.map(m => `${m.from}${m.to}`), n).toEqual(t.moves.map(m => `${m.from}${m.to}`));
      expect(t12.total, n).toBeCloseTo(t.moves.reduce((s, m) => s + etdFret[mod(m.toF - m.fromF, 12)], 0), 9);
    }
    // C to D minor, as the math section tells it. Pure D minor with F and A pure 4ths over C and E: D = 10/9, i.e.
    // (a, b) = (-2, 1); G = (1, 0). G to that D is 3^-3 · 5: odd limit 27.
    const L3 = Math.log2(3), fourths = kees(-1, 0) * 2 + kees(-3, 1), steps = td(C, pts('Dm'));
    expect(kees(-3, 1)).toBeCloseTo(3 * L3, 9);
    expect(f2(fourths)).toBe('7.92'); expect(f2(steps.total)).toBe('7.92'); expect(fourths).toBeCloseTo(steps.total, 9);
    expect(steps.held).toBe(0);
    expect(steps.moves.map(m => `${m.from}→${m.to} ${m.limit}`).sort()).toEqual(['C→D 9', 'E→A 3', 'G→F 9']);
    expect(f2(td12(C, pts('Dm')).total)).toBe('7.95');
    expect([kees(-1, 0), kees(-3, 1), kees(2, 0)].map(f2)).toEqual(['1.58', '4.75', '3.17']);
    for (const s of ['three moves at 1.60, 4.81 in all', '1.58 + 1.58 + 4.75 = 7.92', '3.17 + 1.58 + 3.17 = 7.92', 'on the frets, 7.95', '40/27', 'odd limit 27, t = 4.75'])
      expect(brB, s).toContain(s);
    // C to F minor: two 4ths and E to A♭ = 32/25 (5^-2: odd limit 25) tie with two half steps (odd limit 15); C held wins
    const fm = td(C, pts('Fm')), alt = 2 * kees(-1, 0) + kees(0, -2);
    expect(alt).toBeCloseTo(fm.total, 9); expect(f2(fm.total)).toBe('7.81'); expect(fm.held).toBe(1);
    expect(fm.moves.map(m => `${m.from}→${m.to} ${m.limit}`)).toEqual(['E→F 15', 'G→A♭ 15']);
    expect([kees(0, -2), kees(-1, -1)].map(f2)).toEqual(['4.64', '3.91']);
    expect(f2(td12(C, pts('Fm')).total)).toBe('8.07');
    for (const s of ['32/25 (odd limit 25, t = 4.64)', '7.81 in all', 'two half steps at 3.91', 'on the frets, 8.07', 'at 4.04 each: 8.07 in all'])
      expect(brB, s).toContain(s);
    expect(brB).not.toContain('4.04 + 4.04 = 8.07');
  });
  it('RR3D3: the chords of the key that TD₁₂ calls remote are D minor and B°, both 7.95', () => {
    const own = ['Dm', 'Em', 'F', 'G', 'Am', 'B°'];
    const remote = own.filter(n => td12(C, pts(n)).total > 7.5);
    expect(remote).toEqual(['Dm', 'B°']);
    expect(remote.map(n => f2(td12(C, pts(n)).total))).toEqual(['7.95', '7.95']);
    expect(own.filter(n => td12(C, pts(n)).total < 5.5)).toEqual(['Em', 'F', 'G', 'Am']);
    for (const n of remote) {
      expect(pts(n).map(fret).filter(x => C.map(fret).includes(x)), n).toEqual([]);
      expect(td(C, pts(n)).moves.filter(m => m.limit === 9).length, n).toBe(2);
    }
    expect(brB).toContain('D minor and B°, chords of the key, are remote at 7.95');
    expect(brB).toContain('(D minor and B°, both 7.95.)');
    expect(brB).not.toMatch(/Find the chord of the key that TD₁₂ calls remote/);
  });
});

describe('Chapters 12 to 14 (RR3D4, RR3D5, RR3D6, and the Lows)', () => {
  const midi = (g: string) => parseGrip(g).flatMap((f, s) => (f === null ? [] : [TUNING[s] + f]));
  it('RR3D4: in the exercise’s three shells, one of the 3 and the 7 stays and the other falls one fret', () => {
    const line = /Play Dm7, G7, Cmaj7 as three-note grips: (\S+) \(D F C\), (\S+) \(G F B\) and (\S+) \(C E B\)/.exec(ch12)!;
    const grips = line.slice(1, 4);
    expect(grips).toEqual(['x535xx', '3x34xx', 'x324xx']);
    for (const g of grips) expect(holdable(parseGrip(g)), g).toBe(true);
    const [dm7, g7, c7] = grips.map(midi);
    expect(dm7.map(m => m % 12)).toEqual([2, 5, 0]); expect(g7.map(m => m % 12)).toEqual([7, 5, 11]); expect(c7.map(m => m % 12)).toEqual([0, 4, 11]);
    // the upper two notes (the 3 and the 7), on strings 4 and 3: F3 C4 → F3 B3 → E3 B3
    expect([dm7, g7, c7].map(x => x.slice(1))).toEqual([[53, 60], [53, 59], [52, 59]]);
    for (const g of grips) expect(parseGrip(g).slice(2, 4).every(f => f !== null), g).toBe(true);
    expect(ch12).not.toContain('x5x56x');
  });
  it('RR3D5: the C6 that "sus-and-six" strums has all four of its notes, the same four as Am7', () => {
    const pcs = (n: string) => [...new Set(gripOf(n).midi.map(m => m % 12))].sort((a, b) => a - b);
    expect(pcs('C6')).toEqual([0, 4, 7, 9]); expect(pcs('Am7')).toEqual(pcs('C6'));
    expect(gripOf('C6').names.join(' ')).toBe('C3 G3 C4 E4 A4'); expect(gripOf('C6').midi[0] % 12).toBe(0); expect(gripOf('Am7').midi[0] % 12).toBe(9);
    expect(holdable(gripOf('C6').frets)).toBe(true);
    expect(GRIPS.C6).toBe('x35555');
    expect(ch12).toContain('Then C6, and the same four notes with A in the bass: Am7.');
  });
  it('RR3D6, RR3D11: the minor settings’ chord table counts the 6 and the 7 the one way, and marks every chord a switch changes', () => {
    expect(ch13).toContain('| Setting | On the 1 | 2 | ♭3 | 4 | 5 | ♭6 or 6 | ♭7 or 7 |');
    expect(ch13).not.toContain('| 5 | 6 | 7 |');
    const row = (n: string) => new RegExp(`^\\| ${n} \\| (Am, i \\|.*)\\|$`, 'm').exec(ch13)![1].split('|').map(s => s.trim());
    const nat = row('natural'), bold = (n: string) => row(n).map((c, i) => (c.startsWith('**') ? i : -1)).filter(i => i >= 0);
    const differs = (n: string) => row(n).map((c, i) => (c.replace(/\*\*/g, '') !== nat[i] ? i : -1)).filter(i => i >= 0);
    for (const n of ['harmonic', 'melodic', 'Dorian']) expect(bold(n), n).toEqual(differs(n));
    expect(differs('harmonic')).toEqual([2, 4, 6]); expect(differs('Dorian')).toEqual([1, 3, 5]);
  });
  it('RR3D9, RR3D12: a chord-grids row can show names without numerals', () => {
    expect(gridsOf(['C', 'C7'], [], 'C').map(r => r.numeral)).toEqual(['I', 'I7']);
    expect(gridsOf(['C', 'C7'], [], 'C', false).map(r => r.numeral)).toEqual(['', '']);
    expect(ch12).toContain('::figure chord-grids chords=C,Cmaj7,C7,Am,Am7 marks=C>B>B♭>A>G numerals=off');
    expect(ch13).toContain('::figure chord-grids chords=Am,AmMaj7,Am7,Am6,Fmaj7 marks=A>G♯>G>F♯>F numerals=off');
  });
  it('RR3D7, RR3D15: the folded series with the key’s own F; a smooth change holds at least one note', () => {
    const fold = (r: number[]) => r.map(n => { while (n % 2 === 0) n /= 2; return n; }).join(' : ');
    expect(fold([36, 45, 54, 64])).toBe('9 : 45 : 27 : 1'); expect(fold([45, 54, 64, 80])).toBe('45 : 27 : 1 : 5');
    expect(ch12).toContain('9 : 45 : 27 : 1 and 45 : 27 : 1 : 5');
    // VL ≤ 2 between three-note chords: at most two notes move, so at least one is held
    for (let r = 0; r < 12; r++) for (const k of ['', 'm'] as Kind[]) {
      const v = vl(C, chord(r, k));
      if (v.total <= 2) expect(v.pairs.filter(([a, b]) => a === b).length, `${r}${k}`).toBeGreaterThanOrEqual(1);
    }
    expect(vl(C, pts('E')).pairs.filter(([a, b]) => a === b).length).toBe(1);
    expect(ch14).not.toContain('most of the chord is held');
  });
});
