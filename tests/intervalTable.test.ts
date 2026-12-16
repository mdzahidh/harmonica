// @vitest-environment happy-dom
// The book's interval table (F37, docs/BOOK_FIGURES-F37.md): every cell of the spec's two tables from the figure's own
// row function, the nearest-point rule, the words' sense against the map's, the inversions, the voices played, and
// Chapter 5's own numbers.
import { describe, expect, it } from 'vitest';
import { fret, pcTD } from '../src/core/cd';
import { C4, PLAY, fold, fretSide, intervalRows, nearest, rowPoint, scaleMark } from '../src/book/intervals';
import { intervalTable, voices } from '../src/book/figures/intervalTable';

type Want = [string, string, string, [number, number] | null, string, number, [number, number], string, number, string, string, string];
// fret → degree, interval, over C, (a, b), ratio, cents, folded, mark, gap (unrounded where the spec gives it), the fret, TD₁₂, scale
const ROWS: Want[] = [
  ['1', 'perfect unison', 'C', [0, 0], '1/1', 0, [1, 1], 'the root', 0, 'exact', '0.00', 'both'],
  ['♭2', 'minor 2nd', 'D♭', [-1, -1], '16/15', 111.7, [15, 1], 'the root is its harmonic 15', 11.731, '11.7¢ flat', '4.04', ''],
  ['2', 'major 2nd', 'D', [2, 0], '9/8', 203.9, [1, 9], "the root's harmonic 9", 3.910, '3.9¢ flat', '3.17', 'both'],
  ['♭3', 'minor 3rd', 'E♭', [1, -1], '6/5', 315.6, [5, 3], 'harmonics 5 and 3 of a hidden note (A♭)', 15.641, '15.6¢ flat', '2.46', 'minor'],
  ['3', 'major 3rd', 'E', [0, 1], '5/4', 386.3, [1, 5], "the root's harmonic 5", -13.686, '13.7¢ sharp', '2.37', 'major'],
  ['4', 'perfect 4th', 'F', [-1, 0], '4/3', 498.0, [3, 1], 'the root is its harmonic 3', -1.955, '2.0¢ sharp', '1.60', 'both'],
  ['♯4 / ♭5', 'augmented 4th / diminished 5th (the tritone)', 'F♯ / G♭', [2, 1], '45/32', 590.2, [1, 45], "the root's harmonic 45", -9.776, '9.8¢ sharp', '5.24', ''],
  ['5', 'perfect 5th', 'G', [1, 0], '3/2', 702.0, [1, 3], "the root's harmonic 3", 1.955, '2.0¢ flat', '1.60', 'both'],
  ['♭6', 'minor 6th', 'A♭', [0, -1], '8/5', 813.7, [5, 1], 'the root is its harmonic 5', 13.686, '13.7¢ flat', '2.37', 'minor'],
  ['6', 'major 6th', 'A', [-1, 1], '5/3', 884.4, [3, 5], 'harmonics 3 and 5 of a hidden note (F)', -15.641, '15.6¢ sharp', '2.46', 'major'],
  ['♭7', 'minor 7th', 'B♭', [-2, 0], '16/9', 996.1, [9, 1], 'the root is its harmonic 9', -3.910, '3.9¢ sharp', '3.17', 'minor'],
  ['7', 'major 7th', 'B', [1, 1], '15/8', 1088.3, [1, 15], "the root's harmonic 15", -11.731, '11.7¢ sharp', '4.04', 'major'],
  ['8', 'perfect octave', 'C', [0, 0], '2/1', 1200.0, [1, 1], 'the root, an octave up', 0, 'exact', '0.00', 'both'],
];
type Sub = [number, [number, number] | null, string, number, [number, number], string, number, string];
// under, (a, b), ratio, cents, folded, mark, gap, the fret
const SUBS: Sub[] = [
  [2, [-2, 1], '10/9', 182.4, [9, 5], 'harmonics 9 and 5 of a hidden note (B♭)', -17.596, '17.6¢ sharp'],
  [6, [-2, -1], '64/45', 609.8, [45, 1], 'the root is its harmonic 45', 9.776, '9.8¢ flat'],
  [6, null, '7/5', 582.5, [5, 7], 'harmonics 5 and 7 of a hidden note (A♭)', -17.488, '17.5¢ sharp'],
  [10, [2, -1], '9/5', 1017.6, [5, 9], 'harmonics 5 and 9 of a hidden note (A♭)', 17.596, '17.6¢ flat'],
  [10, null, '7/4', 968.8, [1, 7], "the root's harmonic 7", -31.174, '31.2¢ sharp'],
];
const rows = intervalRows();
const ratio = (r: { ratio: [number, number] }) => r.ratio.join('/');

describe('F37 interval table: every cell of the rows', () => {
  it('has thirteen rows, frets 0 to 12', () => expect(rows.map(r => r.fret)).toEqual([...Array(13).keys()]));
  ROWS.forEach(([deg, name, note, pt, rat, cents, folded, mark, gap, words, td, scale], f) => it(`fret ${f}: ${rat}`, () => {
    const r = rows[f];
    expect(r.degree).toBe(deg);
    expect(r.interval).toBe(name);
    expect(r.note).toBe(note);
    expect(r.pt).toEqual(pt);
    expect(ratio(r)).toBe(rat);
    expect(Math.abs(r.cents - cents)).toBeLessThan(0.05);
    expect(Math.abs(r.gap - gap)).toBeLessThan(0.0006);
    expect(r.tie).toEqual([r.ratio[1], r.ratio[0]]);
    expect(r.folded).toEqual(folded);
    expect(r.mark).toBe(mark);
    expect(r.fretWords).toBe(words);
    expect(r.td12).toBe(td);
    expect(r.td12).toBe(pcTD(f).toFixed(2));
    expect(r.scale).toBe(scale);
  }));
  it('the scale mark is membership in the core\'s scale steps (major 0 2 4 5 7 9 11, natural minor 0 2 3 5 7 8 10)', () => {
    const M = [0, 2, 4, 5, 7, 9, 11], m = [0, 2, 3, 5, 7, 8, 10];
    for (let f = 0; f <= 12; f++) {
      const inM = M.includes(f % 12), inm = m.includes(f % 12);
      expect(scaleMark(f)).toBe(inM && inm ? 'both' : inM ? 'major' : inm ? 'minor' : '');
    }
  });
});

describe('F37 interval table: the sub-lines', () => {
  it('only frets 2, 6 and 10 carry them', () => expect(rows.filter(r => r.subs.length).map(r => [r.fret, r.subs.length])).toEqual([[2, 1], [6, 2], [10, 2]]));
  const by = (f: number) => rows[f].subs;
  const flat = [...by(2), ...by(6), ...by(10)];
  SUBS.forEach(([under, pt, rat, cents, folded, mark, gap, words], i) => it(`under ${under}: ${rat}`, () => {
    const s = flat[i];
    expect(rows[under].subs).toContain(s);
    expect(s.pt).toEqual(pt);
    if (pt) expect(fret(pt)).toBe(under);
    expect(ratio(s)).toBe(rat);
    expect(Math.abs(s.cents - cents)).toBeLessThan(0.05);
    expect(Math.abs(s.gap - gap)).toBeLessThan(0.0006);
    expect(s.folded).toEqual(folded);
    expect(s.mark).toBe(mark);
    expect(s.fretWords).toBe(words);
    expect(s.label.length).toBeGreaterThan(0);
  }));
  it('the two readings of a fret differ by a comma: 81/80 (21.5¢), 2048/2025 (19.6¢); against harmonic 7, 64/63 (27.3¢) and 225/224 (7.7¢)', () => {
    const c = (a: { cents: number }, b: { cents: number }) => Math.abs(a.cents - b.cents);
    expect(c(rows[2], by(2)[0])).toBeCloseTo(1200 * Math.log2(81 / 80), 9);
    expect(c(rows[10], by(10)[0])).toBeCloseTo(1200 * Math.log2(81 / 80), 9);
    expect(c(rows[6], by(6)[0])).toBeCloseTo(1200 * Math.log2(2048 / 2025), 9);
    expect(c(rows[10], by(10)[1])).toBeCloseTo(1200 * Math.log2(64 / 63), 9);
    expect(c(rows[6], by(6)[1])).toBeCloseTo(1200 * Math.log2(225 / 224), 9);
    expect(1200 * Math.log2(81 / 80)).toBeCloseTo(21.5, 1);
    expect(1200 * Math.log2(2048 / 2025)).toBeCloseTo(19.6, 1);
  });
});

describe('F37 interval table: the rules behind the cells', () => {
  it('the row\'s point is the nearest lattice point on its fret (|a| ≤ 6, |b| ≤ 3), unique but at the tritone', () => {
    for (let f = 0; f < 12; f++) {
      const ps = nearest(f);
      if (f === 6) expect(ps).toEqual(expect.arrayContaining([[2, 1], [-2, -1]]));
      else expect(ps).toHaveLength(1);
      if (f === 6) expect(ps).toHaveLength(2);
      expect(rows[f].pt).toEqual(rowPoint(f));
      expect(ps).toContainEqual(rows[f].pt);
    }
  });
  it('the lattice sub-lines are the next nearest points on their fret, at three steps', () => {
    for (const f of [2, 6, 10]) for (const s of rows[f].subs.filter(s => s.pt)) {
      expect(Math.abs(s.pt![0]) + Math.abs(s.pt![1])).toBe(3);
      expect(fret(s.pt!)).toBe(f);
    }
  });
  it('fold removes every factor 2, root first', () => {
    expect(fold(6, 5)).toEqual([5, 3]);
    expect(fold(8, 5)).toEqual([5, 1]);
    expect(fold(16, 15)).toEqual([15, 1]);
    expect(fold(45, 32)).toEqual([1, 45]);
    expect(fold(2, 1)).toEqual([1, 1]);
  });
  it('the words have the map\'s sense: "sharp" exactly when the pure note is below the fret (d < 0)', () => {
    for (const r of rows.flatMap(r => [r, ...r.subs])) {
      const below = r.gap < 0 && Math.abs(r.gap) >= 0.05;
      expect(r.fretWords.endsWith('sharp')).toBe(below);
      expect(fretSide(r.gap) === 'sharp').toBe(below);
      expect(r.fretWords.endsWith('flat')).toBe(r.gap >= 0.05);
      expect(r.gap).toBeCloseTo(r.cents - 100 * rows.find(x => x === r || x.subs.includes(r as never))!.fret, 9);
    }
  });
  it('the inversions agree, f = 1 … 11: ratios multiply to 2, gaps opposite, folds swapped, the same TD₁₂, sharp against flat', () => {
    for (let f = 1; f <= 11; f++) {
      const a = rows[f], b = rows[12 - f];
      if (f !== 6) expect((a.ratio[0] * b.ratio[0]) / (a.ratio[1] * b.ratio[1])).toBe(2);
      if (f !== 6) expect(a.gap).toBeCloseTo(-b.gap, 9);
      if (f !== 6) expect(a.folded).toEqual([...b.folded].reverse());
      expect(a.td12).toBe(b.td12);
      if (f !== 6) expect(fretSide(a.gap)).toBe(({ sharp: 'flat', flat: 'sharp', exact: 'exact' } as const)[fretSide(b.gap)]);
    }
    // the tritone is its own inversion: its row and its first sub-line
    const t = rows[6], u = t.subs[0];
    expect((t.ratio[0] * u.ratio[0]) / (t.ratio[1] * u.ratio[1])).toBe(2);
    expect(t.gap).toBeCloseTo(-u.gap, 9);
    expect(t.folded).toEqual([...u.folded].reverse());
  });
});

describe('F37 interval table: what is played', () => {
  const hz = (f: number, i?: number) => (i === undefined ? rows[f] : rows[f].subs[i]).hz;
  it('the root is C4 = 261.63 Hz; pure = root × p/q, fret = root × 2^(f/12)', () => {
    for (const r of rows.flatMap(r => [r, ...r.subs.map(s => ({ ...s, fret: r.fret }))])) {
      expect(r.hz.root).toBe(C4);
      expect(r.hz.pure).toBeCloseTo(C4 * r.ratio[0] / r.ratio[1], 9);
      expect(r.hz.fret).toBeCloseTo(C4 * 2 ** (r.fret / 12), 9);
    }
  });
  it('the spec\'s examples, to 0.02 Hz (it truncates where it should round: 327.04, 392.45, 465.12, 457.85)', () => {
    const near = (x: number, y: number) => expect(Math.abs(x - y)).toBeLessThan(0.02);
    near(hz(4).pure, 327.03); near(hz(4).fret, 329.63);
    near(hz(7).pure, 392.44); near(hz(7).fret, 392.00);
    near(hz(10).pure, 465.11); near(hz(10).fret, 466.16);
    near(hz(10, 1).pure, 457.84); near(hz(10, 1).fret, 466.16);
    near(hz(6).pure, 367.91); near(hz(6).fret, 369.99);
  });
  it('the voices are the root, the pure note in the first half and the fretted note after the gap', () => {
    for (const r of rows.flatMap(r => [r, ...r.subs])) {
      const [root, pure, fr] = voices(r);
      expect([root.f1, pure.f1, fr.f1]).toEqual([r.hz.root, r.hz.pure, r.hz.fret]);
      const len = (v: typeof root) => v.steps.reduce((s, x) => s + x.dur, 0);
      expect(len(root)).toBeCloseTo(2 * PLAY.half + PLAY.gap, 9);
      expect(len(pure)).toBeCloseTo(PLAY.half, 9);
      expect(len(fr)).toBeCloseTo(2 * PLAY.half + PLAY.gap, 9);
      expect(fr.steps[0].amps.every(a => a === 0)).toBe(true);
      expect(root.steps[1].amps.every(a => a === 0)).toBe(true);
    }
  });
  it('another root moves the notes and the pitch, not the numbers', () => {
    const e = intervalRows('E♭');
    expect(e[0].hz.root).toBeCloseTo(C4 * 2 ** (3 / 12), 9);
    expect(e.map(r => r.note)).toEqual(['E♭', 'F♭', 'F', 'G♭', 'G', 'A♭', 'A / B𝄫', 'B♭', 'C♭', 'C', 'D♭', 'D', 'E♭']);
    expect(e[3].hidden).toBe('C♭');
    expect(e.map(r => r.fretWords)).toEqual(rows.map(r => r.fretWords));
  });
});

describe('F37 interval table: Chapter 5\'s own numbers', () => {
  it('the tritone\'s three readings: 45/32 590.2 9.8¢ sharp; 64/45 609.8 9.8¢ flat; 7/5 582.5 17.5¢ sharp', () => {
    const t = [rows[6], ...rows[6].subs].map(r => [ratio(r), r.cents.toFixed(1), r.fretWords]);
    expect(t).toEqual([['45/32', '590.2', '9.8¢ sharp'], ['64/45', '609.8', '9.8¢ flat'], ['7/5', '582.5', '17.5¢ sharp']]);
  });
  it('the three worked folds: 3 is 4 : 5 → 1 : 5; 4 is 3 : 4 → 3 : 1; 6 is 3 : 5, under an F', () => {
    expect([rows[4].tie, rows[4].folded]).toEqual([[4, 5], [1, 5]]);
    expect([rows[5].tie, rows[5].folded]).toEqual([[3, 4], [3, 1]]);
    expect([rows[9].tie, rows[9].folded, rows[9].hidden]).toEqual([[3, 5], [3, 5], 'F']);
    expect([rows[10].tie, rows[10].folded]).toEqual([[9, 16], [9, 1]]);
  });
  it('the ♭3 reads 2.46, not 2.32 (log₂ 5)', () => {
    expect(rows[3].td12).toBe('2.46');
    expect(Math.log2(5).toFixed(2)).toBe('2.32');
  });
  it('the ♭3\'s parent: 261.63 ÷ 5 = 52.33 Hz, an A♭', () => {
    expect((C4 / rows[3].folded[0]).toFixed(2)).toBe('52.33');
    expect(rows[3].hidden).toBe('A♭');
  });
  it('the root\'s harmonics folded into the octave: 3 → 702.0, 5 → 386.3, 7 → 968.8, 9 → 203.9, 15 → 1088.3', () => {
    const at = (fr: number, i?: number) => (i === undefined ? rows[fr] : rows[fr].subs[i]).cents.toFixed(1);
    expect([at(7), at(4), at(10, 1), at(2), at(11)]).toEqual(['702.0', '386.3', '968.8', '203.9', '1088.3']);
  });
});

describe('F37 interval table: the figure', () => {
  it('builds 13 rows and 5 sub-lines, eight columns, a legend, and plays on a click', () => {
    const el = intervalTable();
    document.body.append(el);
    expect(el.querySelectorAll('tbody tr.it-row')).toHaveLength(13);
    expect(el.querySelectorAll('tbody tr.it-sub')).toHaveLength(5);
    expect([...el.querySelectorAll('thead th')].map(t => t.textContent)).toEqual(['Frets', 'Degree', 'Interval', 'Pure ratio', 'Tie', 'The fret', 'TD₁₂', 'Scale']);
    expect(el.querySelector('thead th.it-c7')!.getAttribute('title')).toMatch(/own measure/);
    expect(el.querySelector('tr[data-fret="6"] td[rowspan]')!.getAttribute('rowspan')).toBe('3');
    expect(el.querySelector('.it-legend')!.textContent).toMatch(/both.*major.*minor/);
    const row = el.querySelector<HTMLTableRowElement>('tr.it-row[data-fret="4"]')!;
    row.click();
    expect(row.getAttribute('aria-pressed')).toBe('true');
    expect(row.querySelector('.it-c4')!.classList.contains('it-lit')).toBe(true);
    expect(row.querySelector('.it-say')!.textContent).toBe('pure');
    row.click();
    expect(row.getAttribute('aria-pressed')).toBe('false');
    expect(row.querySelector('.it-lit')).toBeNull();
    el.dispose();
    el.remove();
  });
});
