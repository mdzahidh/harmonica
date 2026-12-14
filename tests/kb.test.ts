import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { ARTICLES, GROUPS } from '../src/view/kbData';

const ids = new Set(ARTICLES.keys());
describe('the knowledge base', () => {
  it('every article has a title, a one-line summary and a known group', () => {
    for (const a of ARTICLES.values()) {
      expect(a.title, a.id).not.toBe(a.id);
      expect(a.summary.length, a.id).toBeGreaterThan(10);
      expect(a.summary, a.id).not.toMatch(/\n/);
      expect(GROUPS, a.id).toContain(a.group);
    }
  });
  it('every [[link]] and "see" names an article', () => {
    for (const a of ARTICLES.values()) {
      for (const m of a.body.matchAll(/\[\[([\w-]+)/g)) expect(ids, `${a.id} → ${m[1]}`).toContain(m[1]);
      for (const s of a.see) expect(ids, `${a.id} see ${s}`).toContain(s);
    }
  });
  it('every help card link and tip names an article, and no tip is said twice', () => {
    const g = readFileSync('src/view/guide.ts', 'utf8');
    for (const m of g.matchAll(/\[\s*'(\w+)',\s*'[^']*',\s*'(?:key|blues)'\]|kb: '(\w+)'/g)) expect(ids, m[1] ?? m[2]).toContain(m[1] ?? m[2]);
    const texts = [...g.matchAll(/text: '([^']*)'/g)].map(m => m[1]);
    expect(texts.length).toBeGreaterThan(30);
    expect(new Set(texts).size).toBe(texts.length);
  });
  it('every ⓘ and linked term in the app has its article', () => {
    const src = ['info', 'infoFacts', 'panel', 'notePanel', 'keyBasics', 'bluesPanel', 'chordShapes', 'neckDock', 'main', 'guide'].map(f => readFileSync(`src/view/${f}.ts`, 'utf8')).join('\n');
    const keys = new Set([...src.matchAll(/(?:info|term)\('(\w+)'/g), ...src.matchAll(/sec\(\s*(?:'[^']*'|`[^`]*`)\s*,\s*'(\w+)'/g)].map(m => m[1]));
    const entries = [...readFileSync('src/view/infoFacts.ts', 'utf8').matchAll(/^ {2}(\w+): [{n]/gm)].map(m => m[1]);
    expect(entries.length).toBeGreaterThan(30);           // the facts are read (they moved out of info.ts once)
    for (const k of [...keys, ...entries]) expect(ids, k).toContain(k);
  });
});

import { boxes, boxVoicings, shapeOf, TUNING } from '../src/view/voicings';
// RR1.5: every grip an article names (chord, frets, CAGED shape) is the app's, and the wrong phrases are gone.
// Frets low E first; the shape is read by the app's own shapeOf.
describe('the guitar facts in the articles agree with the voicing code', () => {
  const art = (id: string) => ARTICLES.get(id)!;
  const chart = (s: string) => (s.includes('-') ? s.split('-') : [...s]).map(c => (c === 'x' ? null : Number(c)));
  const pcs = (fr: (number | null)[]) => new Set(fr.flatMap((f, s) => (f === null ? [] : [(TUNING[s] + f) % 12])));
  // [article, chord's pitch classes (root first), frets as the article writes them, shape]
  const GRIPS: [string, number[], string, string][] = [
    ['keyNeck', [11, 2, 6], '799777', 'E'],                 // Bm, E shape (G major's C box)
    ['voicings', [7, 11, 2], '355433', 'E'],                // G, E shape (C major's A box)
    ['voicings', [7, 11, 2], 'x-10-12-12-12-10', 'A'],      // G, A shape (C major's D box)
    ['voicings', [0, 4, 7], 'x35553', 'A'],                 // C, the A-shape barre
  ];
  it('each grip named holds the chord’s notes, with the root in the bass, and is the shape the article says', () => {
    for (const [id, tones, frets, shape] of GRIPS) {
      expect(art(id).body, `${id}: ${frets}`).toContain(frets);
      const fr = chart(frets);
      expect([...pcs(fr)].sort(), frets).toEqual([...tones].sort());
      const low = fr.findIndex(f => f !== null);
      expect((TUNING[low] + fr[low]!) % 12, `${frets}: the bass`).toBe(tones[0]);
      expect(shapeOf({ frets: fr, midi: [], pos: 0, fingers: 0, barre: null }, tones[0]), frets).toBe(shape);
    }
  });
  it('the boxes they are placed in: Bm 799777 in G major’s C box, G 355433 in C major’s A box, x-10-12-12-12-10 in its D box', () => {
    const box = (tonic: number, minor: boolean, s: string) => boxes(tonic, minor).find(b => b.shape === s)!;
    const first = (tones: number[], b: ReturnType<typeof box>) => boxVoicings(tones, tones[0], [], b)[0].frets.map(f => f ?? 'x').join('-');
    expect(box(7, false, 'C')).toMatchObject({ lo: 7, hi: 10 });
    expect(first([11, 2, 6], box(7, false, 'C'))).toBe('7-9-9-7-7-7');
    expect(first([11, 2, 6], box(7, false, 'E'))).toBe('x-2-4-4-3-2');      // the A-shape Bm is in the E box
    expect(box(0, false, 'A')).toMatchObject({ lo: 2, hi: 6 });
    expect(first([7, 11, 2], box(0, false, 'A'))).toBe('3-5-5-4-3-3');
    expect(first([7, 11, 2], box(0, false, 'D'))).toBe('x-10-12-12-12-10');
  });
  it('the box frets `boxes` gives are the app’s: C major, A minor’s box 1, and which boxes span five frets', () => {
    const body = art('boxes').body, C = boxes(0, false);
    const line = body.match(/In C major: (.*)\./)![1];       // "the C shape at frets 0–3, A shape 2–6, …"
    for (const b of C) expect(line, b.shape).toContain(`${b.shape} shape ${b.shape === 'C' ? 'at frets ' : ''}${b.lo}–${b.hi}`);
    const am1 = boxes(9, true).find(b => b.shape === 'E')!;
    expect(body).toContain(`box 1 is the Am E shape at frets ${am1.lo}–${am1.hi}`);
    const wide = C.filter(b => b.hi - b.lo === 4).map(b => b.shape).sort().join('');
    expect(wide).toBe('ADG');
    expect(body).toContain('The A, G and D boxes need a one-fret stretch');
  });
  it('the wrong phrases are gone', () => {
    const gone: [string, RegExp][] = [
      ['keyNeck', /Bm is the A-shape barre/], ['bends', /full bend aims at the fret above/], ['upperTriads', /Am over D gives Dm9/],
      ['voicings', /G in C major's A shape is the barre at fret 3/], ['boxes', /Most guitar methods/],
      ['majorPentatonic', /three frets lower is the F♯ minor pentatonic\./], ['blue3', /400¢, the 3rd fret/],
    ];
    for (const [id, re] of gone) expect(art(id).body + art(id).summary, id).not.toMatch(re);
    expect(readFileSync('src/view/neckDock.ts', 'utf8')).not.toMatch(/C box is the A-shape barre/);
    // an avoid note: the summary names its subject; on a dominant 7th the ♭9 and ♭13 are tensions, the 11 is avoided
    expect(art('avoidNote').summary).toMatch(/^An avoid note is/);
    expect(art('avoidNote').body).toMatch(/dominant 7th\*\* the ♭9 and ♭13 are tensions in common use, not avoid notes/);
    expect(art('avoidNote').body).toMatch(/Its avoid note is the 11/);
  });
});
