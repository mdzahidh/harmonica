// Moves out of and into a chord, named and ranked in the home key (src/view/transitions.ts).
import { describe, expect, it } from 'vitest';
import { NAMES, POS } from '../src/core/cd';
import { triadAt, type Triad } from '../src/view/theory';
import { degreeIn, inKey, interpretation, movesIn, outsideReadings, movesOut, movesToAnyKey, numeralOf, sameAsAnyKey, voiceMoves, type Key } from '../src/view/transitions';
import notes from '../reference/key-story/data/transitions.json';

/** a triad with its root on row 0 at the root's line-of-fifths place: a major chord is the up-triangle there;
 *  a minor chord (root (a, 0), ♭3rd (a+1, −1), 5th (a+1, 0)) is the down-triangle at (a, −1) */
const major = (pc: number) => triadAt('up', POS[pc], 0);
const minor = (pc: number) => triadAt('dn', POS[pc], -1);
const name = (t: Triad) => t.names[0] + t.kind;
const C: Key = { tonic: 'C', kind: '' }, G: Key = { tonic: 'G', kind: '' }, Am: Key = { tonic: 'A', kind: 'm' };

describe('the helpers', () => {
  it('triads', () => { expect(name(minor(9))).toBe('Am'); expect(name(major(7))).toBe('G'); });
  it('numerals: classical minor (III VI VII, raised 7th unmarked), accidentals against the key', () => {
    expect(['C', 'D', 'E', 'F', 'G', 'A'].map((r, i) => numeralOf(C, r, ['', 'm', 'm', '', '', 'm'][i] as '' | 'm'))).toEqual(['I', 'ii', 'iii', 'IV', 'V', 'vi']);
    expect(numeralOf(Am, 'G', '')).toBe('VII');
    expect(numeralOf(Am, 'E', '7')).toBe('V7');
    expect(numeralOf(Am, 'G♯', '°7')).toBe('vii°7');
    expect(numeralOf(Am, 'G♯', 'm')).toBe('♯vii');            // the L of V; vii is the minor chord on ♭7
    expect(numeralOf(Am, 'G', 'm')).toBe('vii');
    expect(numeralOf(Am, 'B♭', '7')).toBe('♭II7');
    expect(numeralOf(C, 'E♭', '')).toBe('♭III');
  });
  it('voice leading pairs one to one, the fewest frets: G7 → C', () => {
    const v = voiceMoves(['G', 'B', 'D', 'F'], ['C', 'E', 'G']);
    expect(v.held).toEqual(['G']);
    expect(v.moves.reduce((s, m) => s + Math.abs(m.frets), 0)).toBe(4);
    expect(v.moves.find(m => m.from === 'B')).toMatchObject({ to: 'C', frets: 1 });
  });
});

describe('the key changes the story, not the moves', () => {
  const g = major(7);
  it('the same three moves out of G in any key', () => {
    const t = (k: Key) => movesOut(k, g).map(o => name(o.move.target));
    expect(t(C)).toEqual(t(Am));
    expect(movesOut(C, g).map(o => `${o.from}→${o.to}`)).toEqual(['V→v', 'V→iii', 'V→vii']);
    expect(movesOut(Am, g).map(o => `${o.from}→${o.to}`)).toEqual(['VII→vii', 'VII→v', 'VII→ii']);
  });
  it('into G: home in G major, the dominant in C major, the passing step in A minor', () => {
    expect(movesIn(G, g).slice(0, 2).map(i => `${i.chord} ${i.term}`)).toEqual(['D7 Authentic cadence', 'D Authentic cadence (V, no 7th)']);
    expect(movesIn(C, g)[0]).toMatchObject({ chord: 'Dm', numeral: 'ii' });
    expect(movesIn(C, g).find(i => i.chord === 'D7')?.numeral).toBe('V7/V');
    expect(movesIn(Am, g)[0]).toMatchObject({ chord: 'Am', term: 'Down a whole step' });
  });
  it('into Am in A minor: E7 first, then iv; B♭7 as the tritone substitute', () => {
    const ins = movesIn(Am, minor(9));
    expect(ins.map(i => i.chord)).toEqual(['E7', 'E', 'Dm', 'G', 'G♯°7', 'B♭7', 'Em']);
    expect(ins[2].story).toBe('soft, plagal: ♭6 falls to 5');
  });
  it('out of Am in A minor: L is i → VI, "the parent revealed"', () =>
    expect(movesOut(Am, minor(9)).find(o => o.move.key === 'L')).toMatchObject({ to: 'VI', story: 'the parent revealed: 5 rises to ♭6' }));
  it('into F in C, in the order the notes give: I, V7/IV, vi, V, iii, subV7/IV', () =>
    expect(movesIn(C, major(5)).map(i => `${i.chord} ${i.numeral}`)).toEqual(['C I', 'C7 V7/IV', 'Am vi', 'G V', 'Em iii', 'G♭7 subV7/IV']));
  it('the tonic in the other mode keeps the key’s own V7, V and ♭II7 (A in A minor, Cm in C major)', () => {
    const picardy = movesIn(Am, major(9));
    expect(picardy.map(i => `${i.chord} ${i.numeral} ${i.term}`)).toEqual(['E7 V7 Authentic cadence', 'E V Authentic cadence (V, no 7th)', 'B♭7 ♭II7 Tritone substitute']);
    expect(picardy[0].moves).toContainEqual({ from: 'D', to: 'C♯', frets: -1 });      // into major: the 7th falls a half step
    expect(movesIn(Am, minor(9))[0].moves).toContainEqual({ from: 'D', to: 'C', frets: -2 });   // into minor: a whole step
    expect(movesIn(C, minor(0)).map(i => `${i.chord} ${i.numeral}`)).toEqual(['G7 V7', 'G V', 'D♭7 ♭II7']);
  });
  it('a chord outside the key gets its secondary dominant and substitute, spelled as players write them', () =>
    expect(movesIn(C, major(6)).map(i => `${i.chord} ${i.numeral}`)).toEqual(['C♯7 V7/♯IV', 'G7 subV7/♯IV']));
  it('a chord borrowed from the parallel minor gets the moves that lead to it in the key', () =>
    expect(movesIn(C, major(3)).map(i => `${i.chord} ${i.numeral}`)).toEqual(['C I', 'B♭ ♭VII', 'E7 subV7/♭III']));
});

describe('moves to a chord in any key', () => {
  it('G: its V7, the tritone substitute, and its three neighbors, each moving back by one voice', () => {
    const any = movesToAnyKey(major(7));
    expect(any.map(a => `${a.kind} ${a.chord}`)).toEqual(['V7 D7', 'sub A♭7', 'P Gm', 'R Em', 'L Bm']);
    expect(any.slice(2).map(a => a.moves.length)).toEqual([1, 1, 1]);
    expect(any.find(a => a.kind === 'R')!.term).toBe('Relative major');
  });
  it('the same list in every key; the ranking marks which of its rows repeat it', () => {
    const any = movesToAnyKey(major(7)), inC = movesIn(C, major(7));
    expect(inC.filter(i => sameAsAnyKey(i, any)).map(i => i.chord)).toEqual(['D7', 'A♭7']);
    expect(movesIn(G, major(7)).filter(i => sameAsAnyKey(i, any)).map(i => i.chord)).toEqual(['D7', 'A♭7']);
  });
});

describe('every chord in every key', () => {
  const NOTE = /(^|[\s(·—→,])[A-G][♯♭]?(m|7)?(?=$|[\s)·—→,:;])/;
  it('has ranked moves in, and every quoted line from the notes names no note', () => {
    for (let k = 0; k < 12; k++) for (const kind of ['', 'm'] as const) for (let pc = 0; pc < 12; pc++) for (const t of [major(pc), minor(pc)]) {
      const key = { tonic: NAMES[k], kind }, ins = movesIn(key, t), outs = movesOut(key, t);
      expect(ins.length).toBeGreaterThanOrEqual(2);
      expect(ins.map(i => i.rank)).toEqual(ins.map((_, j) => j + 1));
      for (const s of [...ins.map(i => i.story), ...outs.map(o => o.story)]) if (s) expect(s).not.toMatch(NOTE);
      expect(ins.some(i => i.chord === name(t))).toBe(false);
    }
  });
});

describe('in step with the notes (reference/key-story/data/transitions.json)', () => {
  // the diatonic triads of C major and A minor (with A minor's borrowed V), which the notes cover
  const chords: [Key, Triad][] = [
    ...[[0, 0], [2, 1], [4, 1], [5, 0], [7, 0], [9, 1]].map(([pc, m]) => [C, m ? minor(pc) : major(pc)] as [Key, Triad]),
    ...[[9, 1], [0, 0], [2, 1], [4, 1], [4, 0], [5, 0], [7, 0]].map(([pc, m]) => [Am, m ? minor(pc) : major(pc)] as [Key, Triad]),
  ];
  const app = new Set(chords.flatMap(([k, t]) => {
    const here = numeralOf(k, t.names[0], t.kind), kk = k.kind ? 'minor' : 'major';
    return [...movesOut(k, t).map(o => `${kk} out ${o.from}>${o.to}`), ...movesIn(k, t).map(i => `${kk} in ${i.numeral}>${here}`)];
  }));
  const theirs = new Set((notes as { moves: { key: string; kind: string; from: string; to: string }[] }).moves.map(m => `${m.key} ${m.kind} ${m.from}>${m.to}`));
  it('every move in the notes is a move the app shows', () => expect([...theirs].filter(x => !app.has(x))).toEqual([]));
  // moves the app added since the last round, whose lines are asked of Newton (ERRATA R4)
  const PENDING = new Set(['major in V>I', 'minor in V>i']);
  it('every move the app shows has a line from the notes (or is asked for)', () =>
    expect([...app].filter(x => !theirs.has(x) && !PENDING.has(x))).toEqual([]));
});

describe('both directions of every transition have a line', () => {
  it('degrees against the tonic major scale; key membership', () => {
    expect(['C', 'E♭', 'F♯', 'B♭', 'C♯'].map(n => degreeIn(C, n))).toEqual(['1', '♭3', '♯4', '♭7', '♯1']);
    expect(degreeIn(Am, 'A♭')).toBe('♭1');
    expect(inKey(Am, ['E', 'G♯', 'B'])).toBe(true);           // V, with the raised 7th
    expect(inKey(C, ['A', 'C♯', 'E'])).toBe(false);
  });
  it('the notes where they have one, else the app\'s line in the same voice', () => {
    const outA = movesOut(C, minor(9)), P = outA.find(o => o.move.key === 'P')!;
    expect(P.story).toBe('vi turns major: its 3rd, ♯1, leads up to 2');
    expect(P.backStory).toBe('VI darkens to vi: ♯1 falls to 1, back inside the key');
    for (const key of [C, G, Am])
      for (let pc = 0; pc < 12; pc++)
        for (const t of [major(pc), minor(pc)])
          for (const o of movesOut(key, t)) { expect(o.story).toBeTruthy(); expect(o.backStory).toBeTruthy(); }
  });
});

describe('in the key: only what the key adds', () => {
  it('a transition is shown only when the notes give it a meaning there', () => {
    const outs = movesOut(Am, major(0));                    // C in A minor: III
    const shown = outs.filter(o => interpretation(o)).map(o => o.move.key);
    expect(shown).toEqual(['P', 'R']);                      // L III ↔ v: "two notes stay, ♭3 falls to 2" both ways
    const am = movesOut(C, minor(9)), L = interpretation(am.find(o => o.move.key === 'L')!)!;
    expect(L.fwd).toBeUndefined();                          // "two notes stay, 3 rises to 4": nothing to add
    expect(L.back).toMatch(/shadow tonic/);
  });
  it('an outside chord: why it may still matter, or nothing', () => {
    const heads = (k: Key, t: Triad) => outsideReadings(k, t, false, 0, '').map(r => r.head);
    expect(heads(Am, major(4))).toEqual(['The minor key’s dominant']);    // E in A minor
    expect(heads(Am, major(9))).toEqual(['Picardy third', 'V of iv']);     // A in A minor
    expect(heads(C, major(2))).toEqual(['V of V']);
    expect(heads(C, major(10))).toEqual(['Borrowed ♭VII']);
    expect(heads(C, minor(5))).toEqual(['Minor iv']);
    expect(heads(C, major(1))).toEqual(['Neapolitan']);
    expect(heads(C, minor(3))).toEqual([]);                                // D♯m: far, nothing to say
  });
});

describe('the dominant 7th: its tritone', () => {
  it('names the tritone, each note’s step, and that it resolves into both modes', () => {
    const [v7, sub] = movesToAnyKey(minor(9));                // Am
    expect(v7.why).toMatch(/tritone, G♯–D/);
    expect(v7.why).toMatch(/closing to A–C/);
    expect(v7.points!.map(p => p.split(':')[0])).toEqual(['G♯ → A (+1)', 'D → C (−2)', 'The rest only supports', 'E alone, without the 7th, pulls too']);
    expect(v7.also!.head).toBe('Pulls to A major as well');
    expect(v7.also!.text).toMatch(/D falls a half step \(−1\) to C♯/);
    expect(v7.tritone).toEqual({ lt: 'G♯', sev: 'D', root: 'A', third: 'C', to3rd: 3 });
    expect(sub.also!.head).toBe('Pulls to A major as well');
    expect(sub.why).toMatch(/D and A♭ \(A♭ is G♯ written from B♭\)/);
    const [g7] = movesToAnyKey(major(0));                     // C
    expect(g7.points![1]).toMatch(/^F → E \(−1\)/);
    expect(g7.also!.head).toBe('Pulls to C minor as well');
    expect(g7.also!.text).toMatch(/F falls a whole step \(−2\) to E♭/);
  });
});
