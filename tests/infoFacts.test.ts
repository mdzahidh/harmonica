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
