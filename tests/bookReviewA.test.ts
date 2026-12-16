// @vitest-environment happy-dom
// Review RR7.1 round 3, pass A (audits/review-rr7r3-a.md): the tour and Chapters 1, 3 and 4. What the text states as
// a number is computed here and compared with the text as written, and what a caption says a figure does is done to
// the figure.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import * as T from '../src/book/tuning';
import { pluck, snapTouch } from '../src/book/modes';
import { platformOf } from '../src/book/figures/platform';
import type { Step } from '../src/book/listen';

const text = (file: string) => readFileSync(`src/book/${file}`, 'utf8').replace(/<!--[\s\S]*?-->/g, '');
const CH3 = text('ch03-many-strings.md'), CH4 = text('ch04-where-the-frets-go.md');

describe('Chapter 4: frets against simple fractions (RR3A1, RR3A6)', () => {
  // the table's rows as written: | fret | 0.2063 | 1/5 = 0.2000 | 13.7 |
  const rows = [...CH4.matchAll(/^\| (\d+) \| (0\.\d{4}) \| (\d)\/(\d) = (0\.\d{4}) \| ([\d.]+) \|$/gm)].map(m => ({ fret: +m[1], at: m[2], p: +m[3], q: +m[4], simple: m[5], gap: m[6] }));
  /** a fret at the fraction p/q of the string, against fret k: the gap in cents */
  const gap = (p: number, q: number, k: number) => Math.abs(T.ct(q / (q - p)) - 100 * k);
  it('each row is the computed one: the fret’s place, the simple fraction, the gap in cents', () => {
    expect(rows.map(r => r.fret)).toEqual([4, 5, 7, 12, 19, 24]);
    for (const r of rows) {
      expect((T.fretX(r.fret) / T.L_MM).toFixed(4), `fret ${r.fret}`).toBe(r.at);
      expect((r.p / r.q).toFixed(4), `fret ${r.fret}`).toBe(r.simple);
      const g = gap(r.p, r.q, r.fret); expect(g < 0.05 ? '0' : g.toFixed(1), `fret ${r.fret}`).toBe(r.gap);
    }
  });
  it('only the half and the three-quarter point are called exact; the quarter is 2.0¢ off fret 5', () => {
    const exact = rows.filter(r => gap(r.p, r.q, r.fret) < 1e-9).map(r => `${r.p}/${r.q}`);
    expect(exact).toEqual(['1/2', '3/4']);
    expect(gap(1, 4, 5)).toBeCloseTo(2.0, 1); expect(gap(1, 3, 7)).toBeCloseTo(2.0, 1); expect(gap(2, 3, 19)).toBeCloseTo(2.0, 1); expect(gap(1, 5, 4)).toBeCloseTo(13.7, 1);
    expect(CH4).not.toMatch(/quarters are exact/i);
    expect(CH4).toContain('The half and the three-quarter point are exact');
    expect(CH4).toContain('The third, the two-thirds and the quarter miss by a fiftieth of a fret');
    // every sentence that says "exact" in the section names no point but those two
    const sec = CH4.slice(CH4.indexOf(':::intermediate Frets against simple fractions'), CH4.indexOf(':::advanced One fact, seen twice'));
    for (const s of sec.split(/(?<=[.:])\s+/).filter(x => /\bexact\b/.test(x))) expect(s, s).not.toMatch(/quarter(?!s? point)|third|fifth/i);
  });
  it('the ruler says a gap as a part of a fret, with the cents beside it', () => {
    expect(T.fretGapWords(T.centsFromFret(T.L_MM / 3))).toBe('0.02 of a fret (2.0¢) above');
    expect(T.fretGapWords(T.centsFromFret(T.L_MM / 5))).toBe('0.14 of a fret (13.7¢) below');
    expect(T.fretGapWords(T.centsFromFret(T.L_MM / 4))).toBe('0.02 of a fret (2.0¢) below');
    expect(T.fretGapWords(T.centsFromFret(T.L_MM / 2))).toBe('exactly on');
    expect(CH4).toContain('(0.02 of a fret: a fiftieth.)');
  });
  it('the ruler’s readout, drawn: at the 7th fret, exactly on it', async () => {
    const { BookState } = await import('../src/book/figures/state');
    const { ruler } = await import('../src/book/figures/ruler');
    const st = new BookState(), el = ruler(st, {}); document.body.append(el);
    expect(el.querySelector('.book-readout')!.textContent).toContain('exactly on fret 7.');
    st.dispose(); el.remove();
  });
});

describe('Chapter 3: what the text says its figures do (RR3A4, RR3A5, RR3A7)', () => {
  it('the Advanced table’s diminished and augmented chords, and the other reading the platform figure shows', () => {
    const say = (xs: number[]) => xs.join(' : ');
    expect(CH3).toContain(say(T.platform([[1, 1], [6, 5], [64, 45]]).planks)); expect(say(T.platform([[1, 1], [6, 5], [64, 45]]).planks)).toBe('45 : 54 : 64');
    expect(CH3).toContain(say(T.platform([[1, 1], [5, 4], [25, 16]]).planks)); expect(say(T.platform([[1, 1], [5, 4], [25, 16]]).planks)).toBe('16 : 20 : 25');
    const dim = say(platformOf(-12, [0, 3, 6]).planks), aug = say(platformOf(-12, [0, 4, 8]).planks);
    expect(dim).toBe('160 : 192 : 225'); expect(aug).toBe('20 : 25 : 32');
    expect(CH3).toContain(`${dim} for the diminished chord and ${aug} for the augmented`);
    expect(T.ratioText(T.pureOfFrets(6))).toBe('45/32'); expect(T.ratioText(T.pureOfFrets(8))).toBe('8/5');
    expect(CH3).toContain('six frets as 45/32, eight as 8/5');
    // the exercise sends the reader to the figure only with the chords it reads as the text does
    expect(CH3).not.toContain('set any chord and guess');
    for (const fr of [[0, 4, 7], [0, 3, 8], [0, 5, 9]]) expect(platformOf(-12, fr).planks.map(n => T.oddPart(n).odd).sort((a, b) => a - b)).toEqual([1, 3, 5]);
    for (const fr of [[0, 3, 7], [0, 4, 9], [0, 5, 8]]) expect(platformOf(-12, fr).planks.map(n => T.oddPart(n).odd).sort((a, b) => a - b)).toEqual([3, 5, 15]);
  });
  it('fold-twos, step 3: the note that holds the 1 is played, as the caption says; a hidden note waits for its button', async () => {
    const { BookState } = await import('../src/book/figures/state');
    const { foldTwos } = await import('../src/book/figures/foldTwos');
    expect(CH3).toContain('the note that holds the 1 is named and played');
    const run = (preset: string) => {
      const heard: Step[][] = [], st = new BookState();
      st.voice = (steps: Step[]) => { heard.push(steps); return { stop() {}, mask() {}, sounding: false }; };
      const el = foldTwos(st, { preset }); document.body.append(el);
      const bs = [...el.querySelectorAll<HTMLButtonElement>('.book-figbar .book-btn')]; bs[0].click(); bs[1].click();
      const before = heard.length; bs[2].click();
      const out = { el, played: heard.slice(before).map(s => s.map(x => x.voices!.map(v => +v.f.toFixed(2)))) };
      st.dispose(); el.remove(); return out;
    };
    const maj = run('major');
    expect(maj.el.querySelector('.book-readout')!.textContent).toBe('A holds the 1.');
    expect(maj.played).toEqual([[[220]]]);
    expect(run('inverted').played).toEqual([[[440]]]);   // C♯ E A: the A on top holds the 1
    expect(run('minor').played).toEqual([]);
  });
  it('on the frets the 3rd’s meeting places beat about 9 and 15 times a second', () => {
    const A = 220, C = T.fretHz(-8), E = T.fretHz(-5);
    expect(Math.round(Math.abs(5 * A - 4 * C))).toBe(9); expect(Math.round(Math.abs(6 * C - 5 * E))).toBe(15);
    expect(CH3).toContain('open into beats, about 9 and 15 a second'); expect(CH3).not.toContain('slow beats');
  });
  it('step 3 on the guitar: the chime of harmonic 5 against the fretted G♯’s harmonic 2, about three a second', () => {
    const chime = 5 * T.OPEN[0].hz, fretted = T.fretHz(T.OPEN[3].n + 1);
    expect(2 * fretted - chime).toBeCloseTo(3.3, 1); expect(chime / fretted).toBeGreaterThan(1.9);
    expect(CH3).not.toContain('also G♯');
  });
});

describe('Chapter 1: a pluck let go beside a node lands on it (RR3A13)', () => {
  it('near the middle is the middle, and bars 2, 4, 6 and 8 are then nothing', () => {
    expect(snapTouch(0.492)).toBe(0.5);
    expect(pluck(snapTouch(0.492)).filter((_, i) => i % 2 === 1)).toEqual([0, 0, 0, 0]);
    expect(pluck(snapTouch(0.34))[2]).toBe(0); expect(pluck(snapTouch(0.255)).filter((_, i) => (i + 1) % 4 === 0)).toEqual([0, 0]);
  });
});
