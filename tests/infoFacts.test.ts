import { describe, expect, it } from 'vitest';
import { INFO, OPEN_ROOTS, type InfoContext } from '../src/view/infoFacts';
import { tonicName } from '../src/view/homeMap';
import { blues, pcOf, triadAt, triadName, type Triad } from '../src/view/theory';

const ctx = (home: [number, '' | 'm'], sel: Triad | null = null): InfoContext => ({
  home, homeName: tonicName(...home) + home[1], keyName: `${tonicName(...home)} ${home[1] ? 'minor' : 'major'}`, rows: [], sel, selRow: null,
});
const MAJOR_SCALE = [0, 2, 4, 5, 7, 9, 11];
const scale = (tonic: string) => new Set(MAJOR_SCALE.map(s => (pcOf(tonic) + s) % 12));
// the 24 major and minor triads, one of each
const TRIADS: Triad[] = [];
for (const k of ['up', 'dn'] as const) for (let a = -7; a <= 7; a++) {
  const t = triadAt(k, a, 0);
  if (!TRIADS.some(x => x.kind === t.kind && pcOf(x.names[0]) === pcOf(t.names[0]))) TRIADS.push(t);
}

// RR1.2 H1: Am is vi of C major and ii of G major; C and G differ by one note (F, F♯). The old fact named the keys
// where Am is ii and iii, G and F, which differ by two (F♯ and B against F and B♭).
describe('ⓘ facts: the keys a chord links', () => {
  it('for all 24 triads the two keys named both hold the triad and differ by exactly one note', () => {
    expect(TRIADS.length).toBe(24);
    for (const t of TRIADS) {
      const f = INFO.keys.fact(ctx([0, ''], t));
      const m = f.match(/^(\S+) is in (\S+) major and (\S+) major/);
      expect(m, f).not.toBeNull();
      expect(m![1]).toBe(triadName(t));
      const a = scale(m![2]), b = scale(m![3]);
      for (const n of t.names) { expect(a.has(pcOf(n)), `${f}: ${n}`).toBe(true); expect(b.has(pcOf(n)), `${f}: ${n}`).toBe(true); }
      expect([...a].filter(x => !b.has(x)).length, f).toBe(1);
    }
  });
  it('Am: C and G', () => expect(INFO.keys.fact(ctx([0, ''], triadAt('dn', -1, 0)))).toMatch(/^Am is in C major and G major/));
});

// RR1.2 H2: the open strings are E A D G B E. In A the roots D A E are all open bass strings; in E the roots are
// E, A and B, and B is not an open string.
describe('ⓘ facts: open bass strings in the blues', () => {
  const OPEN = new Set(['E', 'A', 'D'].map(pcOf));
  it('the count of open roots in A and E is what the facts say', () => {
    expect(blues('A').chords.filter(c => OPEN.has(pcOf(c.root))).length).toBe(3);
    expect(blues('E').chords.filter(c => OPEN.has(pcOf(c.root))).length).toBe(2);
    expect(OPEN_ROOTS).toBe('In A, all three roots are open bass strings. In E, two are, and B7 is an easy open chord.');
  });
  it('the 12-bar and the three roots say it, in every blues key, and never "A or E … all three"', () => {
    for (let r = 0; r < 12; r++) for (const id of ['twelveBar', 'fundamentals']) {
      const f = INFO[id].fact(ctx([r, 'm']));
      expect(f).toContain(OPEN_ROOTS);
      expect(f).not.toMatch(/A or E,? all three|in A and E|In E all three/);
    }
  });
});

// RR1.2 H3: a minor key is its relative major's seven notes counted from its own tonic. A minor = F C G D A E B:
// F is four fifths below A (F C G D A), B two above (A E B). Its neighbor clockwise is E minor, a 5th above.
describe('ⓘ facts: the circle of fifths in a minor key', () => {
  it('in all 12 minor keys the arc has the tonic 5th, and the neighbor clockwise is the minor key a 5th above', () => {
    for (let r = 0; r < 12; r++) {
      const f = INFO.circle.fact(ctx([r, 'm']));
      const arc = f.match(/is the arc ((?:\S+ ){6}\S+):/)![1].split(' ');
      expect(pcOf(arc[4]), f).toBe(r);
      expect(f).toContain('four fifths below the tonic to two above');
      const next = f.match(/One step clockwise is (\S+) minor, one step back (\S+) minor/)!;
      expect(pcOf(next[1]), f).toBe((r + 7) % 12);
      expect(pcOf(next[2]), f).toBe((r + 5) % 12);
    }
    expect(INFO.circle.fact(ctx([9, 'm']))).toMatch(/^A minor is the arc F C G D A E B: .* One step clockwise is E minor, one step back D minor/);
  });
  it('in the 12 major keys the arc runs from a fifth below the tonic, and clockwise is the key a 5th above', () => {
    for (let r = 0; r < 12; r++) {
      const f = INFO.circle.fact(ctx([r, '']));
      const arc = f.match(/is the arc ((?:\S+ ){6}\S+):/)![1].split(' ');
      expect(pcOf(arc[1]), f).toBe(r);
      expect(pcOf(f.match(/One step clockwise, (\S+) major/)![1]), f).toBe((r + 7) % 12);
    }
  });
});

import { readFileSync } from 'node:fs';
import { markOver, moves, moveTip } from '../src/view/theory';
import type { Row } from '../src/core/cd';
// RR1.8 (H7, H8, H9, B10): tooltips, facts and tips
describe('the P, R and L badges say what each move is, from the move itself', () => {
  // P keeps the root and swaps major and minor; R goes to the relative (C → Am, Am → C); L to the chord a major 3rd
  // up from a major one (C → Em), a major 3rd down from a minor one (Em → C)
  const STEP: Record<string, [number, number]> = { P: [0, 0], R: [9, 3], L: [4, 8] };
  it('for the 24 triads, each badge names its move and the two chords, and the move does what it says', () => {
    for (const t of TRIADS) for (const m of moves(t)) {
      const tip = moveTip(t, m), word = { P: 'parallel', R: 'relative', L: 'leading-tone exchange' }[m.key];
      expect(tip).toBe(`${m.key}: ${word} (${triadName(t)} → ${triadName(m.target)})`);
      expect(m.target.kind).not.toBe(t.kind);
      expect((pcOf(m.target.names[0]) - pcOf(t.names[0]) + 12) % 12, tip).toBe(STEP[m.key][t.kind ? 1 : 0]);
    }
    expect(moves(triadAt('up', 0, 0)).map(m => moveTip(triadAt('up', 0, 0), m)).sort())
      .toEqual(['L: leading-tone exchange (C → Em)', 'P: parallel (C → Cm)', 'R: relative (C → Am)']);
  });
});

describe('ⓘ facts and tips: the small errors are gone', () => {
  it('G7 → C in A minor is not "from outside the key": G7 (G B D F) is in A natural minor', () => {
    const C = triadAt('up', 0, 0), row = { key: 'III' } as Row;
    const f = INFO.v7.fact({ ...ctx([9, 'm'], C), selRow: row });
    expect(f).not.toMatch(/outside the key/);
    expect(f).toMatch(/G7 is the key’s own chord/);
    // in C major, A7 → Dm still brings C♯ from outside
    expect(INFO.v7.fact({ ...ctx([0, ''], triadAt('dn', -2, 0)), selRow: { key: 'ii' } as Row })).toMatch(/A7 → Dm borrows a dominant from outside the key/);
  });
  it('the blue note’s fact names the three marks the panel draws, in every blues key', () => {
    for (let r = 0; r < 12; r++) {
      const f = INFO.fit.fact(ctx([r, 'm'])), b = blues(tonicName(r, 'm')), n = b.note('♭3');
      expect(b.chords.map(ch => markOver(n, ch))).toEqual(['blue', 'fit', 'rub']);
      expect(f).toMatch(/is the blue note \(~\).*fits \(✓\).*rubs \(X\)/);
      expect(f).not.toMatch(/grinds/);
    }
  });
  it('the 7th harmonic: 69¢ above the 6th’s fret, 31¢ under the ♭7’s; no "Blues Bend", no beating that stops', () => {
    const h7 = 1200 * Math.log2(7 / 4), f = INFO.harmonic7.fact(ctx([9, 'm']));
    expect(f).toContain(`${Math.round(h7 - 900)}¢`);
    expect(f).toContain(`${Math.round(1000 - h7)}¢`);
    expect(f).not.toMatch(/Blues Bend|beating|true 7\/4/);
  });
  it('with a typed chord on show, "What leads here" gives no instruction to click', () => {
    expect(INFO.into.fact(ctx([0, '']))).toBe('');
  });
  it('the comma is 21.5¢ in every fact and tip; the doubtful tips are fixed; VL is half steps, not fingers', () => {
    const src = ['infoFacts', 'guide', 'tips', 'main'].map(f => readFileSync(`src/view/${f}.ts`, 'utf8')).join('\n');
    expect(src).not.toMatch(/\b22¢/);
    expect(src).not.toMatch(/Simpsons|Every movable chord shape|green fits the chord|where players look first|how far the fingers move/);
    expect(src).toContain('Every movable major chord shape');
    expect(src).toContain('usually heard as D Mixolydian');
    expect(src).toContain('✓ fits the chord, ~ is the blue note, X rubs');
    expect(src).toContain('Voice-leading distance (VL): how many half steps the notes move in all');
  });
});
