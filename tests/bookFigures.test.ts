// @vitest-environment happy-dom
// Part I's figures and sounds (Chapters 2 to 8, docs/BOOK_FIGURES.md): every number a figure shows or a sound plays,
// against its derivation and the spec's tables; each figure drawn in a page, its main control answering, and what it
// plays the numbers it draws.
import { describe, expect, it } from 'vitest';
import * as T from '../src/book/tuning';
import { PROGRAMS, folded, program, voicesOf, type Step } from '../src/book/listen';
import { shares } from '../src/book/sound';
import { LOW, settle, twoVoices, upperAt } from '../src/book/figures/twoNotes';
import { dips } from '../src/book/figures/roughness';
import { notesHz, onPlank, platformOf, plankOf } from '../src/book/figures/platform';
import { triad } from '../src/book/figures/triadFamily';
import { FOLD, reading, working } from '../src/book/figures/foldTwos';
import { at as rulerAt, settleMm, wires } from '../src/book/figures/ruler';
import { tieRows } from '../src/book/figures/twelveTies';
import { STEPS } from '../src/book/figures/tieSteps';
import { loopChords } from '../src/book/figures/commaLoop';
import { arrival, walkHz } from '../src/book/figures/walk';
import { piece } from '../src/book/figures/mapPiece';
import { twins, windowOf } from '../src/book/figures/window';
import { rowPairs } from '../src/book/figures/pitchRows';
import { gridFret } from '../src/book/tuning';

const near = (a: number, b: number, d = 0.01) => expect(Math.abs(a - b), `${a} vs ${b}`).toBeLessThanOrEqual(d);
const fs = (s: Step) => voicesOf(s).map(v => +v.f.toFixed(2));

describe('Chapter 2: two notes', () => {
  it('the stops, pure: ratio and cents', () => {
    const want: Record<string, number> = { unison: 0, 'half-step': 111.7, M2: 203.9, m3: 315.6, M3: 386.3, '4th': 498.0, tritone: 590.2, '5th': 702.0, m6: 813.7, M6: 884.4, m7: 996.1, M7: 1088.3, octave: 1200 };
    for (const s of T.STOPS) near(T.ct(T.val(s.ratio)), want[s.id], 0.05);
    // the slider settles on a stop within 12¢: pure, or on its fret
    expect(settle(705, true)?.id).toBe('5th'); expect(settle(705, false)?.id).toBe('5th'); expect(settle(650, true)).toBeNull();
  });
  it('a ratio p/q: the upper note’s harmonic q is the lower note’s p; at the 5th 330, 660 and 990 Hz are lit', () => {
    const up = upperAt(T.STOPS[7], true), ps = T.pairs(LOW, 9, up, 8);
    expect(ps.filter(p => p.lit).map(p => Math.round(p.f1))).toEqual([330, 660, 990]);
    expect(ps.filter(p => p.lit).map(p => [p.i, p.j])).toEqual([[3, 2], [6, 4], [9, 6]]);
  });
  it('on the frets, the table of beats over A2', () => {
    const rows: [string, number, number, number, number][] = [['m3', 130.81, 6, 5, 5.9], ['M3', 138.59, 5, 4, 4.4], ['4th', 146.83, 4, 3, 0.5], ['5th', 164.81, 3, 2, 0.4], ['m6', 174.61, 8, 5, 6.9], ['M6', 185.0, 5, 3, 5.0]];
    for (const [id, hz, i, j, beat] of rows) {
      const up = upperAt(T.STOPS.find(s => s.id === id)!, false); near(up, hz, 0.005);
      const p = T.pairs(LOW, 9, up, 8).find(x => x.i === i && x.j === j)!;
      expect(p.lit).toBe(false); near(p.beat, beat, 0.05);
    }
  });
  it('the half step, pure: no harmonic within 60¢ of another below the figure’s top; one harmonic each: plain tones', () => {
    expect(T.pairs(LOW, 9, upperAt(T.STOPS[1], true), 8)).toEqual([]);
    expect(15 * LOW * 16 / 15).toBeCloseTo(16 * LOW, 9); expect(16 * LOW).toBe(1760);
    expect(twoVoices(165, true).map(v => v.amps)).toEqual([[1], [1]]);
    expect(twoVoices(165, false).map(v => v.amps.length)).toEqual([9, 8]);
  });
  it('the roughness curve: the spec’s table at C4 with six harmonics, its peak, dips and last rise', () => {
    const want: Record<string, number> = { 'half-step': 0.413, M2: 0.319, m3: 0.211, M3: 0.176, '4th': 0.120, tritone: 0.159, '5th': 0.049, m6: 0.137, M6: 0.079, m7: 0.122, M7: 0.159, octave: 0.004 };
    for (const s of T.STOPS) if (want[s.id] !== undefined) near(T.roughness(T.C4, T.val(s.ratio), 6), want[s.id], 0.0006);
    const c = T.roughnessCurve(T.C4, 6), top = c.indexOf(Math.max(...c));
    expect(top).toBe(90); near(c[top], 0.42, 0.005);
    expect(dips(c)).toEqual([316, 386, 498, 702, 884]);
    const last = c.slice(1000).indexOf(Math.max(...c.slice(1000))) + 1000; expect(last).toBe(1123); near(c[last], 0.17, 0.005);
    // on the frets; and what the text may claim: the tritone is less rough than the half step, at C4 and at A2
    const fret = (k: number, f = T.C4, n = 6) => T.roughness(f, 2 ** (k / 12), n);
    near(fret(4), 0.189, 0.001); near(fret(7), 0.056, 0.001); near(fret(6), 0.158, 0.001); near(fret(1), 0.420, 0.001); near(fret(11), 0.164, 0.001);
    for (const f of [T.C4, 110]) for (const n of [6, 8]) expect(fret(6, f, n)).toBeLessThan(fret(1, f, n));
  });
});

describe('Chapter 3: the platform, the triad’s family, the 2s folded out', () => {
  it('the bottom note is found on exact ratios: the presets', () => {
    const p = (id: string) => platformOf(T.PRESETS[id].low, T.PRESETS[id].frets);
    expect(p('major').planks).toEqual([4, 5, 6]); near(p('major').base, 55);
    expect(p('open-e').planks).toEqual([2, 3, 4, 5, 6, 8]); near(p('open-e').base, 41.2, 0.01);
    expect(p('open-em').planks).toEqual([10, 15, 20, 24, 30, 40]); near(p('open-em').base, 8.24, 0.005);
    expect(p('minor').planks).toEqual([10, 12, 15]); near(p('minor').base, 22);
    expect(p('no-fundamental').planks).toEqual([1]); near(p('no-fundamental').base, 110);
    // the inversions of the major chord: the same bottom note
    expect(T.platform([[1, 1], [6, 5], [8, 5]]).planks).toEqual([5, 6, 8]); expect(T.platform([[1, 1], [4, 3], [5, 3]]).planks).toEqual([3, 4, 5]);
    // the bottom note's octave nearest 110 Hz
    near(T.nearA2(41.2034), 82.41, 0.01); near(T.nearA2(22), 88); near(T.nearA2(8.2407), 131.85, 0.01);
  });
  it('open E on its platform: each string’s plank and pure minus fret; the G of E minor at plank 4.8', () => {
    const pre = T.PRESETS['open-e'], fret = notesHz(pre.low, pre.frets, false), { base } = platformOf(pre.low, pre.frets);
    const want: [number, number][] = [[2, 0], [3, 2.0], [4, 0], [5, -13.7], [6, 2.0], [8, 0]];
    fret.forEach((f, i) => { near(plankOf(f, base), want[i][0], 0.05); near(T.ct(want[i][0] * base / f), want[i][1], 0.05); });
    const em = notesHz(pre.low, [0, 7, 12, 15, 19, 24], true);
    near(plankOf(em[3], base), 4.8, 1e-9); expect(onPlank(4.8 * 5)).toBe(true); expect(onPlank(4.8 * 4)).toBe(false);
    // major: planks filled 4, 5, 6, 8, 10, 12, 15, 16 … (six harmonics each); the holes below 12
    const lit = new Set([4, 5, 6].flatMap(n => [1, 2, 3, 4, 5, 6].map(m => n * m)));
    expect([...Array(11)].map((_, i) => i + 1).filter(n => !lit.has(n))).toEqual([1, 2, 3, 7, 9, 11]);
  });
  it('the triad: pure 220, 275, 330 Hz; on the frets its meeting places beat 8.7, 0.7 and 15.0 a second', () => {
    expect(triad(true)).toEqual([220, 275, 330]);
    const [r, t, f] = triad(false), rows = [{ f, n: 6, name: 'E', y: 0 }, { f: t, n: 6, name: 'C♯', y: 0 }, { f: r, n: 6, name: 'A', y: 0 }];
    const ps = rowPairs(rows, [{ a: 2, b: 1 }, { a: 2, b: 0 }, { a: 1, b: 0 }]);
    const beat = (a: number, i: number, b: number, j: number) => ps.find(p => p.a === a && p.i === i && p.b === b && p.j === j)!.beat;
    near(beat(2, 5, 1, 4), 8.7, 0.05); near(beat(2, 3, 0, 2), 0.7, 0.05); near(beat(1, 6, 0, 5), 15.0, 0.05);
    expect(rowPairs(rows.map((x, i) => ({ ...x, f: [330, 275, 220][i] })), [{ a: 2, b: 1 }, { a: 2, b: 0 }, { a: 1, b: 0 }]).every(p => p.lit)).toBe(true);
  });
  it('fold out the 2s: every preset as the table gives it, the gcd in hertz', () => {
    const want: Record<string, [number, number[], number[], number | null, number[], number]> = {
      major: [4, [4, 5, 6], [1, 5, 3], 0, [220, 275, 330], 55], minor: [10, [10, 12, 15], [5, 3, 15], null, [220, 264, 330], 22],
      fifth: [2, [2, 3], [1, 3], 0, [220, 330], 110], inverted: [5, [5, 6, 8], [5, 3, 1], 2, [275, 330, 440], 55],
      major7: [8, [8, 10, 12, 15], [1, 5, 3, 15], 0, [176, 220, 264, 330], 22], 'root-5-7': [8, [8, 12, 15], [1, 3, 15], 0, [220, 330, 412.5], 27.5],
    };
    for (const [id, [mult, whole, odds, one, hz, gcd]] of Object.entries(want)) {
      const w = working(FOLD[id].map(d => ({ d, alt: 0 })));
      expect([w.mult, w.whole, w.odds, w.one], id).toEqual([mult, whole, odds, one]);
      w.notes.forEach((n, i) => near(n.hz, hz[i], 1e-9)); near(w.gcdHz, gcd, 1e-9); near(T.hzGcd(hz), gcd, 1e-9);
    }
    expect(working(FOLD.minor.map(d => ({ d, alt: 0 }))).hiddenName).toBe('F');
    expect(working(FOLD.major.map(d => ({ d, alt: 0 }))).notes.map(n => n.name)).toEqual(['A', 'C♯', 'E']);
    // the chapters' other foldings
    const f = (rs: T.Ratio[]) => T.foldTwos(rs).odds;
    expect(f([[1, 1], [4, 3], [5, 3]])).toEqual([3, 1, 5]); expect(f([[1, 1], [6, 5], [64, 45]])).toEqual([45, 27, 1]); expect(f([[1, 1], [5, 4], [25, 16]])).toEqual([1, 5, 25]);
    // the divisibility: minor 15 ÷ 5 = 3; 3 does not divide by 5; 15 ÷ 3 = 5
    const m = working(FOLD.minor.map(d => ({ d, alt: 0 }))), tie = (i: number, j: number) => m.ties.find(t => t.i === i && t.j === j)!.harmonic;
    expect([tie(2, 0), tie(1, 0), tie(2, 1)]).toEqual([3, null, 5]);
    // a degree's two readings: the 2 as 9/8 (1 : 9) or 10/9 (9 : 5), 21.5¢ apart; the ♭7 as 16/9 or 9/5
    expect(working([{ d: 0, alt: 0 }, { d: 2, alt: 0 }]).odds).toEqual([1, 9]); expect(working([{ d: 0, alt: 0 }, { d: 2, alt: 1 }]).odds).toEqual([9, 5]);
    near(T.ct((9 / 8) / (10 / 9)), 21.5, 0.01);
    expect(working([{ d: 0, alt: 0 }, { d: 10, alt: 0 }]).odds).toEqual([9, 1]); expect(working([{ d: 0, alt: 0 }, { d: 10, alt: 1 }]).odds).toEqual([5, 9]);
    expect(reading({ d: 6, alt: 0 }).r).toEqual([45, 32]); expect(reading({ d: 6, alt: 1 }).r).toEqual([64, 45]);
  });
});

describe('Chapter 4: the ruler, the open strings', () => {
  it('the frets, the still points and the equal wires', () => {
    const mm: [number, number][] = [[1, 36.4], [2, 70.7], [3, 103.1], [4, 133.7], [5, 162.5], [7, 215.5], [9, 262.7], [12, 324.0], [16, 390.8], [19, 431.8], [24, 486.0]];
    for (const [k, x] of mm) near(T.fretX(k), x, 0.05);
    near(T.fretX(1), 36.4, 0.05); near(T.fretX(13) - T.fretX(12), 18.2, 0.05); near(2 ** (1 / 12), 1.05946, 1e-5); near(2 ** (-1 / 12), 0.94387, 1e-5); near(1 / (1 - 2 ** (-1 / 12)), 17.817, 1e-3);
    const still: [number, number, number, number][] = [[1, 2, 12.00, 0], [1, 3, 7.02, 2.0], [1, 4, 4.98, -2.0], [1, 5, 3.86, -13.7], [1, 6, 3.16, 15.6]];
    for (const [p, q, fr, c] of still) { const a = rulerAt(T.L_MM * p / q); near(a.frets, fr, 0.005); near(a.cents, c, 0.05); }
    for (const [p, q, fr] of [[2, 3, 19.02], [2, 5, 8.84], [3, 5, 15.86]]) near(rulerAt(T.L_MM * p / q).frets, fr, 0.005);
    near(T.L_MM / 3, 216.0, 0.05); near(T.L_MM / 4, 162.0, 0.05); near(T.L_MM / 5 - T.fretX(4), -4.1, 0.05);
    // the finger settles on a fret, or a still point, within 2.5 mm
    near(settleMm(214, false), T.fretX(7), 1e-9); near(settleMm(130.5, false), 129.6, 1e-9);
    // equal lengths: wire k at k·36.37 mm; the totals in cents; the octave at k = 8.9
    near(T.WIRE, 36.37, 0.005); expect(wires(true).length).toBe(17);
    [100.0, 206.1, 319.2, 440.2, 570.2, 710.9, 863.9, 1031.9, 1217.9].forEach((c, i) => near(T.wireCents(i + 1), c, 0.05));
    [100, 106, 113, 121, 130, 141, 153, 168, 186].forEach((c, i) => near(T.wireCents(i + 1) - T.wireCents(i), c, 0.6));
    near(324 / T.WIRE, 8.9, 0.01);
  });
  it('the open strings: E2 to E4 and 5 + 5 + 5 + 4 + 5 = 24 frets, two octaves', () => {
    expect(T.OPEN.map(s => +s.hz.toFixed(2))).toEqual([82.41, 110, 146.83, 196, 246.94, 329.63]);
    expect(T.OPEN_GAPS).toEqual([5, 5, 5, 4, 5]); near(T.OPEN[0].hz * 4, T.OPEN[5].hz, 1e-9);
  });
});

describe('Chapter 5: the twelve ties and their steps', () => {
  it('each fret’s pure ratio, cents and pure minus fret', () => {
    const want = [[111.7, 11.7], [203.9, 3.9], [315.6, 15.6], [386.3, -13.7], [498.0, -2.0], [609.8, 9.8], [702.0, 2.0], [813.7, 13.7], [884.4, -15.6], [996.1, -3.9], [1088.3, -11.7]];
    T.TIES.forEach((t, i) => { near(T.ct(T.val(t.ratio)), want[i][0], 0.05); near(T.pureMinusFret(t.ratio, t.fret), want[i][1], 0.05); });
    near(T.pureMinusFret([45, 32], 6), -9.8, 0.05); near(T.ct(7 / 4), 968.8, 0.05); near(T.pureMinusFret(T.H7.ratio, 10), -31.2, 0.05);
    near(T.pureMinusFret([10, 9], 2), -17.6, 0.05); near(T.pureMinusFret([9, 5], 10), 17.6, 0.05); near(T.pureMinusFret([7, 5], 6), -17.5, 0.05);
  });
  it('a tie’s rows: the two harmonics lit, and the parent where there is one', () => {
    const fifth = T.TIES[6], { rows, cmp } = tieRows(fifth, true, true), ps = rowPairs(rows, cmp);
    expect(ps.every(p => p.lit)).toBe(true); expect(ps.map(p => [p.i, p.j])).toEqual([[3, 2], [2, 1], [3, 1]]);
    near(rows[2].f, T.C4 / 2);
    const parents = Object.fromEntries(T.TIES.filter(t => T.parentOf(t.ratio)).map(t => [t.degree, T.parentOf(t.ratio)]));
    expect(parents).toEqual({ '♭3': 5, '3': 4, '4': 3, '5': 2, '♭6': 5, '6': 3 });
    // on the frets the 3rd's tie opens into a beat: C's harmonic 5 against E's 4
    const p3 = rowPairs(...Object.values(tieRows(T.TIES[3], false, false)).slice(0, 2) as [never, never])[0];
    expect(p3.lit).toBe(false); near(p3.beat, Math.abs(5 * T.C4 - 4 * T.C4 * 2 ** (4 / 12)), 1e-9);
  });
  it('the steps: (a, b) is 3ᵃ·5ᵇ, octaves folded, and lands on the degree’s fret', () => {
    const frets: Record<string, number> = { '1': 0, '5': 7, '3': 4, '2': 2, '7': 11, '4': 5, '♭6': 8, '♭7': 10, '6': 9, '♭3': 3, '♭2': 1, '♭5': 6 };
    for (const s of STEPS) { expect(gridFret(...s.p), s.degree).toBe(frets[s.degree]); if (s.also) expect(gridFret(...s.also)).toBe(frets[s.degree]); }
    expect(T.gridRatio(-1, -1)).toEqual([16, 15]); expect(T.gridRatio(2, 1)).toEqual([45, 32]); expect(T.gridRatio(-2, 1)).toEqual([10, 9]); expect(T.gridRatio(1, -1)).toEqual([6, 5]);
  });
});

describe('Chapter 6: the comma loop, the price list', () => {
  it('lap 1’s frequencies, home after n laps and the needle', () => {
    const l1 = loopChords(1, true).map(c => c.map(f => +f.toFixed(2)));
    expect(l1[0]).toEqual([261.63, 327.03, 392.44]); expect(l1[1]).toEqual([218.02, 261.63, 327.03]);
    expect(l1[2]).toEqual([218.02, 290.7, 348.83]); expect(l1[3]).toEqual([290.7, 387.59, 484.49]); expect(l1[4][0]).toBe(258.4);
    // each chord holds a note of the one before
    for (let i = 1; i < 5; i++) expect(l1[i].some(f => l1[i - 1].includes(f)), `chord ${i}`).toBe(true);
    [258.40, 255.21, 252.05, 248.94, 245.87].forEach((h, n) => near(T.homeAfter(n + 1), h, 0.005));
    [-21.5, -43.0, -64.5, -86.0, -107.5].forEach((c, n) => near(T.needle(n + 1), c, 0.05));
    near(loopChords(2, true)[0][0], T.homeAfter(1), 1e-9);
    expect(loopChords(3, false)[4].map(f => +f.toFixed(2))).toEqual([261.63, 329.63, 392]);
  });
  it('the price list, and the two sums', () => {
    const want = [[1200, 0], [702.0, 2.0], [498.0, -2.0], [386.3, -13.7], [315.6, 15.6], [884.4, -15.6], [813.7, 13.7], [968.8, -31.2]];
    T.PRICES.forEach((p, i) => { near(T.ct(T.val(p.ratio)), want[i][0], 0.05); near(T.pureMinusFret(p.ratio, p.frets), want[i][1], 0.05); });
    near(T.PYTH, 23.460, 5e-4); near(T.PYTH / 12, 1.955, 5e-4); near(T.SYNT, 21.506, 5e-4); near(T.SYNT - 4 * T.PYTH / 12, 13.686, 5e-4);
    near(400 - T.ct(5 / 4), 13.686, 5e-4);
  });
});

describe('Chapter 7 and 8: the walk, the window, a piece of the map', () => {
  it('the dial at the named commas, and the points within 25¢ of home', () => {
    near(T.dial(12, 0), 23.46, 0.005); near(T.dial(0, 3), -41.06, 0.005); near(T.dial(4, -1), 21.51, 0.005); near(T.dial(4, -4), 62.57, 0.005); near(T.dial(8, 1), 1.95, 0.005);
    expect(T.gridRatio(12, 0)).toEqual([531441, 524288]); expect(T.gridRatio(0, 3)).toEqual([125, 64]);   // (125/128 against the octave above: the lesser diesis)
    expect(T.gridRatio(4, -1)).toEqual([81, 80]); expect(T.gridRatio(4, -4)).toEqual([648, 625]); expect(T.gridRatio(8, 1)).toEqual([32805, 32768]);
    const close = T.closeToHome(25).map(p => `${p.a},${p.b}`).sort();
    expect(close).toEqual(['-12,-3', '-12,0', '-4,-2', '-4,1', '-8,-1', '12,0', '12,3', '4,-1', '4,2', '8,1'].sort());
    for (const [a, b, d] of [[4, 2, -19.55], [12, 3, -17.60], [-8, -1, -1.95]] as const) near(T.dial(a, b), d, 0.005);
    expect(T.closeToHome(1e-6)).toEqual([]);
  });
  it('heard from A3: twelve 5ths and three 3rds, folded, and where they arrive', () => {
    const twelve = Array.from({ length: 12 }, (_, k) => walkHz(220, k + 1, 0));
    expect(twelve.map(f => +f.toFixed(1))).toEqual([330.0, 247.5, 371.3, 278.4, 417.7, 313.2, 234.9, 352.4, 264.3, 396.4, 297.3, 223.0]);
    const a = arrival(220, [12, 0]); near(a.f, 223.0, 0.05); near(a.beats, 3.0, 0.05); near(a.against, 220);
    const t = arrival(220, [0, 3]); near(t.f, 429.69, 0.005); near(t.against, 440); near(t.beats, 10.3, 0.05);
    expect(arrival(220, [12, 0], false).f).toBeCloseTo(220, 9);
    // two Ds over C4
    near(walkHz(T.C4, 2, 0), 294.33, 0.005); near(walkHz(T.C4, -2, 1), 290.70, 0.005); near(T.ct(walkHz(T.C4, 2, 0) / walkHz(T.C4, -2, 1)), 21.5, 0.01);
  });
  it('the window: folds, drift and twins', () => {
    expect(7 * 4 + 4 * -1).toBe(24); expect(7 * 0 + 4 * 3).toBe(12); expect(Math.abs(4 * 3 - -1 * 0)).toBe(12);
    near(T.drift(4, -1), 21.51, 0.005); near(T.drift(0, 3), -41.06, 0.005); near(T.drift(12, 0), 23.46, 0.005);
    near(Math.acos(Math.log2(3) / (2 * Math.log2(5))) * 180 / Math.PI, 70.04, 0.005);
    const { pts } = windowOf(); expect(pts.length).toBeGreaterThan(12);
    // C's two Ds in the window are twins: the same fret, 21.5¢ apart
    expect(twins([2, 0], pts).some(q => q[0] === -2 && q[1] === 1)).toBe(true);
  });
  it('a piece of the map: the notes and triangles asked for, at the locked places', () => {
    const n = piece('C', ['C', 'G', 'E'], []); expect(n.pts.map(p => p.join())).toEqual(['0,0', '1,0', '0,1']);
    const c = piece('C', [], ['F', 'C', 'G']); expect(c.tris.map(t => t.chord)).toEqual(['F', 'C', 'G']);
    expect(c.pts.map(p => p.join()).sort()).toEqual(['-1,0', '-1,1', '0,0', '0,1', '1,0', '1,1', '2,0'].sort());
    const am = piece('C', [], ['C', 'Am']); expect(am.pts.length).toBe(4);
  });
});

describe('the sounds: their frequencies, and the peak', () => {
  it('every sound’s frequencies, as the spec lists them', () => {
    const f = (id: keyof typeof PROGRAMS) => program(id).map(fs);
    expect(f('beat-slow')).toEqual([[330, 331], [330, 332], [330, 330]]);
    expect(f('third-pure-fret')).toEqual([[261.63, 327.03], [261.63, 329.63]]); near(program('third-pure-fret')[1].beat!, 10.4, 0.05);
    expect(program('draw-apart')[0].voices!.map(v => [v.f, v.to])).toEqual([[440, undefined], [440, 580]]); expect(program('draw-apart')[0].dur).toBe(20);
    expect(program('missing-fundamental').map(s => s.voices![0].amps.map((a, i) => (a ? i + 1 : 0)).filter(Boolean))).toEqual([[1, 2, 3, 4, 5, 6, 7, 8], [2, 3, 4, 5, 6, 7, 8], [3, 4, 5, 6, 7, 8]]);
    const sc = program('series-to-chord'), partials = (s: Step) => voicesOf(s).flatMap(v => v.amps.flatMap((a, i) => (a ? [+(v.f * (i + 1)).toFixed(2)] : []))).sort((a, b) => a - b);
    expect(partials(sc[0])).toEqual([220, 275, 330, 440, 550, 660]); expect(partials(sc[1])).toEqual(partials(sc[0]));
    expect(f('chord-with-root')).toEqual([[164.81, 206.02, 247.22], [82.41, 164.81, 206.02, 247.22], [164.81, 197.78, 247.22], [131.85, 164.81, 197.78, 247.22]]);
    expect(f('octaves')).toEqual([[110], [220], [440]]);
    expect(program('equal-length-scale').map(s => +s.voices![0].f.toFixed(1))).toEqual([110.0, 116.5, 123.9, 132.3, 141.8, 152.9, 165.9, 181.2, 199.6, 222.3, 110.0, 116.5, 123.5, 130.8, 138.6, 146.8, 155.6, 164.8, 174.6, 185.0]);
    expect(f('with-parent')).toEqual([[261.63, 436.04], [174.42, 261.63, 436.04]]); near(T.C4 * 2 / 3 / 2, 87.21, 0.005);
    expect(f('two-tensions')).toEqual([[261.63, 277.18], [261.63, 369.99]]);
    expect(f('home-after-five')).toEqual([[261.63], [245.87], [261.63, 245.87]]);
    expect(f('sour-fifth')).toEqual([[146.83, 220.25], [146.83, 217.53]]); near(program('sour-fifth')[1].beat!, 5.4, 0.05);
    const tf = f('twelve-fifths'); expect(tf.slice(0, 12).flat().map(x => +x.toFixed(1))).toEqual([330.0, 247.5, 371.3, 278.4, 417.7, 313.2, 234.9, 352.4, 264.3, 396.4, 297.3, 223.0]);
    expect(tf[12]).toEqual([223, 220]); near(program('twelve-fifths')[12].beat!, 3.0, 0.05);
    expect(f('three-thirds')).toEqual([[220], [275], [343.75], [429.69], [429.69, 440]]); near(program('three-thirds')[4].beat!, 10.3, 0.05);
    expect(f('twins')).toEqual([[294.33], [290.7], [294.33, 290.7], [293.66]]); near(program('twins')[2].beat!, 3.6, 0.05);
    near(folded(220, 1.5, 12), 223.0, 0.005);
  });
  it('several voices share the peak: all their partials sum to at most the gain', () => {
    for (const id of Object.keys(PROGRAMS) as (keyof typeof PROGRAMS)[]) for (const s of program(id)) {
      const sum = shares(voicesOf(s), 1).flat().reduce((x, a) => x + Math.abs(a), 0);
      expect(sum, id).toBeLessThanOrEqual(1 + 1e-12);
      const under = shares(voicesOf(s), 0.65).flat().reduce((x, a) => x + Math.abs(a), 0); expect(under).toBeLessThanOrEqual(0.65 + 1e-12);
    }
  });
});

describe('the figures in a page: drawn, answering, playing what they draw', () => {
  const hooks = { markdown: (t: string) => { const p = document.createElement('p'); p.textContent = t; return [p]; }, level: 'beginner' as const, show() {}, go() {} };
  it('Chapters 2 to 8 are finished: every figure drawn, no placeholder; the page’s stop ends everything', async () => {
    const { renderChapter } = await import('../src/book/render');
    const { CHAPTERS, DRAFT_CHAPTERS } = await import('../src/book/book');
    for (const id of ['ch01', 'ch02', 'ch03', 'ch04', 'ch05', 'ch06', 'ch07', 'ch08']) {
      expect(DRAFT_CHAPTERS.map(c => c.id), id).not.toContain(id);
      const c = CHAPTERS.find(x => x.id === id)!, page = document.createElement('article'); document.body.append(page);
      const stop = renderChapter(page, c, hooks);
      expect(page.querySelector('.book-missing'), id).toBeNull();
      for (const f of page.querySelectorAll('figure.book-fig')) expect(f.children.length, `${id} ${f.getAttribute('data-fig')}`).toBeGreaterThan(0);
      stop(); page.remove();
    }
  });
  it('fold-twos: the three steps, the 1 found or hidden, the divisibility lines', async () => {
    const { BookState } = await import('../src/book/figures/state');
    const { foldTwos } = await import('../src/book/figures/foldTwos');
    const run = (preset: string) => { const st = new BookState(), el = foldTwos(st, { preset }); document.body.append(el);
      const bs = [...el.querySelectorAll<HTMLButtonElement>('.book-figbar .book-btn')]; bs[0].click(); bs[1].click(); bs[2].click(); return { el, st }; };
    const maj = run('major');
    expect(maj.el.querySelector('.book-readout')!.textContent).toBe('A holds the 1.');
    expect([...maj.el.querySelectorAll('.col .book-small')].map(t => t.textContent)).toEqual(['holds the 1', 'A’s harmonic 5', 'A’s harmonic 3']);
    const min = run('minor');
    expect(min.el.querySelector('.book-readout')!.textContent).toBe('No note holds the 1: it belongs to a hidden note, F, 22 Hz.');
    expect([...min.el.querySelectorAll('.book-divides li')].map(l => l.textContent)).toEqual(expect.arrayContaining([
      '15 ÷ 5 = 3: E is A’s harmonic 3', '3 does not divide by 5: C is not among A’s harmonics', '15 ÷ 3 = 5: E is C’s harmonic 5']));
    maj.st.dispose(); min.st.dispose();
  });
  it('what a figure plays is what it draws: the twelve ties, the price list, the comma loop', async () => {
    const { BookState } = await import('../src/book/figures/state');
    const { twelveTies } = await import('../src/book/figures/twelveTies');
    const { priceList } = await import('../src/book/figures/priceList');
    const { commaLoop } = await import('../src/book/figures/commaLoop');
    const heard: Step[][] = [], st = new BookState();
    st.voice = (steps: Step[]) => { heard.push(steps); return { stop() {}, mask() {}, sounding: false }; };
    const ties = twelveTies(st); document.body.append(ties);
    ties.querySelector<SVGElement>('.book-deg[data-fret="4"]')!.dispatchEvent(new MouseEvent('click'));
    expect(heard.at(-1)![0].voices!.map(v => +v.f.toFixed(2))).toEqual([261.63, 327.03]);
    expect(ties.querySelector('.book-readout')!.textContent).toContain('5/4, 386.3¢; pure minus fret −13.7¢');
    const prices = priceList(st); document.body.append(prices);
    prices.querySelectorAll<SVGElement>('.book-price')[1].dispatchEvent(new MouseEvent('click'));
    expect(heard.at(-1)!.map(s => s.voices!.map(v => +v.f.toFixed(2)))).toEqual([[261.63, 392.44], [261.63, 392]]);
    const loop = commaLoop(st, 'beginner'); document.body.append(loop);
    loop.querySelector<HTMLButtonElement>('.book-btn-play')!.click();
    expect(heard.at(-1)!.map(s => s.voices!.map(v => +v.f.toFixed(2)))).toEqual(loopChords(1, true).map(c => c.map(f => +f.toFixed(2))));
    st.dispose();
  });
});

describe('Chapter 5: the intervals at a glance (F37)', () => {
  it('every row, from the core: degree, ratio, cents, tie, the fret in words, TD₁₂, the scales', async () => {
    const { intervalRows, nearest, fretWords } = await import('../src/book/figures/intervalTable');
    const { pcTD, STEPS: S } = await import('../src/core/cd');
    const { againstFret } = await import('../src/view/notes');
    const rows = intervalRows();
    const want: [string, string, string, number, string, string, string, string][] = [
      ['1', 'perfect unison', '1/1', 0.0, '1 : 1', 'the root', 'exact', 'both'],
      ['♭2', 'minor 2nd', '16/15', 111.7, '15 : 1', 'the root is its harmonic 15', '11.7¢ flat', ''],
      ['2', 'major 2nd', '9/8', 203.9, '1 : 9', 'the root’s harmonic 9', '3.9¢ flat', 'both'],
      ['♭3', 'minor 3rd', '6/5', 315.6, '5 : 3', 'harmonics 5 and 3 of a hidden note (A♭)', '15.6¢ flat', 'minor'],
      ['3', 'major 3rd', '5/4', 386.3, '1 : 5', 'the root’s harmonic 5', '13.7¢ sharp', 'major'],
      ['4', 'perfect 4th', '4/3', 498.0, '3 : 1', 'the root is its harmonic 3', '2.0¢ sharp', 'both'],
      ['♯4 / ♭5', 'augmented 4th / diminished 5th (the tritone)', '45/32', 590.2, '1 : 45', 'the root’s harmonic 45', '9.8¢ sharp', ''],
      ['5', 'perfect 5th', '3/2', 702.0, '1 : 3', 'the root’s harmonic 3', '2.0¢ flat', 'both'],
      ['♭6', 'minor 6th', '8/5', 813.7, '5 : 1', 'the root is its harmonic 5', '13.7¢ flat', 'minor'],
      ['6', 'major 6th', '5/3', 884.4, '3 : 5', 'harmonics 3 and 5 of a hidden note (F)', '15.6¢ sharp', 'major'],
      ['♭7', 'minor 7th', '16/9', 996.1, '9 : 1', 'the root is its harmonic 9', '3.9¢ sharp', 'minor'],
      ['7', 'major 7th', '15/8', 1088.3, '1 : 15', 'the root’s harmonic 15', '11.7¢ sharp', 'major'],
      ['8', 'perfect octave', '2/1', 1200.0, '1 : 1', 'the root, an octave up', 'exact', 'both'],
    ];
    rows.forEach((r, f) => {
      const [deg, name, ratio, cents, folded, mark, fret, scale] = want[f];
      expect([r.degree, r.name, r.ratio.join('/'), r.folded.join(' : '), r.mark, r.fret, r.scale], `fret ${f}`).toEqual([deg, name, ratio, folded, mark, fret, scale]);
      near(r.cents, cents, 0.05); expect(r.td).toBe(pcTD(f % 12).toFixed(2));
      expect(r.scale === 'both' || r.scale === 'major').toBe(S[''].includes(f % 12));
      // "sharp" exactly where the map's hover says the pure note is below the fret
      expect(r.fret.endsWith('sharp')).toBe(againstFret(r.dev).includes('below'));
    });
    expect(rows.map(r => r.td)).toEqual(['0.00', '4.04', '3.17', '2.46', '2.37', '1.60', '5.24', '1.60', '2.37', '2.46', '3.17', '4.04', '0.00']);
    // the sub-lines
    const subs = rows.flatMap(r => r.subs.map(s => [r.f, s.ratio.join('/'), +s.cents.toFixed(1), s.folded.join(' : '), s.mark, s.fret]));
    expect(subs).toEqual([[2, '10/9', 182.4, '9 : 5', 'harmonics 9 and 5 of a hidden note (B♭)', '17.6¢ sharp'],
      [6, '64/45', 609.8, '45 : 1', 'the root is its harmonic 45', '9.8¢ flat'], [6, '7/5', 582.5, '5 : 7', 'harmonics 5 and 7 of a hidden note (A♭)', '17.5¢ sharp'],
      [10, '9/5', 1017.6, '5 : 9', 'harmonics 5 and 9 of a hidden note (A♭)', '17.6¢ flat'], [10, '7/4', 968.8, '1 : 7', 'the root’s harmonic 7', '31.2¢ sharp']]);
    // a row's point is the nearest on its fret; inversions agree
    expect(nearest(6)).toEqual([2, 1]); expect(nearest(2)).toEqual([2, 0]); expect(nearest(10)).toEqual([-2, 0]);
    // (the tritone is its own inversion: its row takes 45/32 both ways, and 45/32 × 64/45, its sub-line, is 2)
    near(45 / 32 * 64 / 45, 2, 1e-12);
    for (let f = 1; f <= 11; f++) { if (f === 6) continue; const a = rows[f], b = rows[12 - f]; near(a.ratio[0] / a.ratio[1] * b.ratio[0] / b.ratio[1], 2, 1e-12); near(a.dev, -b.dev, 1e-9); expect(a.td).toBe(b.td); }
    expect(fretWords(0.01)).toBe('exact');
  });
  it('a row plays the root with the pure note, then with the fretted one', async () => {
    const { rowSteps } = await import('../src/book/figures/intervalTable');
    const s = rowSteps(T.C4 * 5 / 4, T.C4 * 2 ** (4 / 12));
    expect(s.map(x => x.voices.map(v => +v.f.toFixed(2)))).toEqual([[261.63, 327.03], [], [261.63, 329.63]]);
  });
});
