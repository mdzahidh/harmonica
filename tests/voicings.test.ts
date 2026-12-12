import { describe, expect, it } from 'vitest';
import { boxes, chordShapeIn } from '../src/view/voicings';

// C major's boxes, nut first: C 0–3, A 2–6, G 4–8, E 7–10, D 9–13
const C = boxes(0, false);
const shapes = (root: number, minor: boolean) => C.map(b => chordShapeIn(b, root, minor)).join('');

describe('the shape a chord takes in a box', () => {
  it('the tonic takes the box’s own shape', () => {
    expect(C.map(b => b.shape).join('')).toBe('CAGED');
    expect(shapes(0, false)).toBe('CAGED');
  });
  it('G in C: open G, A shape, D shape (xx5787), C shape (x-10-9-7-8-7), A shape at 10', () =>
    expect(shapes(7, false)).toBe('GEDCA'));
  it('F in C: E shape at the nut (133211), D (xx3565), C (x87565), A, G', () => expect(shapes(5, false)).toBe('EDCAG'));
  it('Am in C: open Am (A shape), G, E (577555), D, C, as A minor names its boxes', () => {
    expect(shapes(9, true)).toBe('AGEDC');
    expect(boxes(9, true).map(b => b.shape).join('')).toBe('AGEDC');
  });
  it('B♭ in C, off the key: the A shape at the nut (x13331)', () => expect(shapes(10, false)[0]).toBe('A'));
});

import { fingersFor } from '../src/view/voicings';
// a chart as written, low E first ('x' muted), and the fingers guitar methods teach for it ('-' none)
const chart = (s: string) => (s.includes('-') ? s.split('-') : [...s]).map(c => (c === 'x' ? null : Number(c)));
const fingers = (s: string) => (fingersFor(chart(s)) ?? []).map(g => g ?? '-').join('');
describe('fingers on a shape, as guitarists play it', () => {
  const cases: [string, string, string][] = [
    ['C', 'x32010', '-32-1-'], ['A', 'x02220', '--123-'], ['G', '320003', '32---4'], ['E', '022100', '-231--'],
    ['D', 'xx0232', '---132'], ['Am', 'x02210', '--231-'], ['Em', '022000', '-23---'], ['Dm', 'xx0231', '---231'],
    ['C7', 'x32310', '-3241-'], ['G7', '320001', '32---1'], ['B7', 'x21202', '-213-4'], ['E7', '020100', '-2-1--'],
    ['Fmaj7', 'xx3210', '--321-'], ['Cmaj7', 'x32000', '-32---'],
    ['F (E-shape barre)', '133211', '134211'], ['Fm', '133111', '134111'], ['F7', '131211', '131211'],
    ['Bm (Am-shape barre)', 'x24432', '-13421'], ['C (A-shape barre)', 'x35553', '-12341'], ['Am (E-shape)', '577555', '134111'],
    ['F, small', 'xx3211', '--3211'], ['C, E-shape barre', '8-10-10-9-8-8', '134211'], ['G, D shape', 'xx5787', '---1243'.slice(1)],
    ['G, C shape', 'x-10-9-7-8-7', '-43121'],
    ['C, G shape without the top', '8-7-5-5-5-x', '43111-'], ['C, G shape without the bass', 'x-x-5-5-5-8', '--1114'],
    ['C, C-shape barre', 'x-8-7-5-6-5', '-43121'],
  ];
  for (const [name, frets, want] of cases) it(`${name} ${frets}: ${want}`, () => expect(fingers(frets)).toBe(want));
});

describe('shapes no hand holds', () => {
  it('the whole G-shape barre: two notes three frets past the barre', () => {
    expect(fingersFor(chart('8-7-5-5-5-8'))).toBeNull();
    expect(fingersFor(chart('13-12-10-10-10-13'))).toBeNull();
  });
  it('so F, in the box at frets 9–13 (C major’s D box, F’s G shape), leads with 13-12-10-10-10-x (4 3 1 1 1)', async () => {
    const { boxes, boxVoicings, fretString } = await import('../src/view/voicings');
    const g = boxes(0, false).find(b => b.lo === 9)!;
    const vs = boxVoicings([5, 9, 0], 5, [], g).sort((a, z) => z.midi.length - a.midi.length || a.fingers - z.fingers);
    expect(vs.map(fretString)).not.toContain('13-12-10-10-10-13');
    expect(fretString(vs[0])).toBe('13-12-10-10-10-x');
  });
});
