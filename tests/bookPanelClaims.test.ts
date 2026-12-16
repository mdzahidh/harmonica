// @vitest-environment happy-dom
// What Chapters 15 to 17 say the app's panels do, held against the panel itself (review RR7.1 round 3, pass E:
// RR3E1 to RR3E3 and RR3E6). The chapter may name a section of the chord panel only if the panel has it, and what it
// says is listed there is what is listed there.
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { renderChordPanel } from '../src/view/chordPanel';
import { readChord } from '../src/view/chordText';
import { homeMap } from '../src/view/homeMap';
import { triadAt, triadName } from '../src/view/theory';

const text = (f: string) => readFileSync(`src/book/${f}`, "utf8");
const ev = { preview() {}, close() {}, upper: { chord() {} } };
/** the chord panel in C major for a triad picked on the map: its sections, each with the chords of its rows */
function panel(name: string, lv: 'beginner' | 'intermediate' | 'advanced') {
  const model = homeMap(0, ''), t = model.triangles.find(x => !x.faded && triadName(triadAt(...x.place)) === name)!;
  const triad = triadAt(...t.place), c = readChord(name);
  if (!c.ok) throw new Error(name);
  const box = document.createElement('aside');
  renderChordPanel(box, c.chord, { key: { tonic: 'C', kind: '' }, keyName: 'C major', homeName: 'C', triad, row: t.row }, lv, ev);
  const secs = new Map([...box.querySelectorAll('section')].map(s => [s.querySelector('h3')?.textContent!.trim() ?? '',
    [...s.querySelectorAll('.mrow')].map(x => x.querySelector('.mhead b')!.textContent!.trim())] as const));
  return { secs, folds: [...box.querySelectorAll('details > summary')].map(s => s.textContent!.trim()), all: box.textContent! };
}

describe('Chapters 15 to 17 say of the panels only what the panels do', () => {
  const ch15 = text('ch15-being-pulled.md'), ch16 = text('ch16-color-from-outside.md'), ch17 = text('ch17-the-key-under-your-hand.md');
  it('RR3E1: no list of what leads to a chord "in any key" is claimed; the panel has none, and "in any key" is the Advanced fold on where the chord goes', () => {
    expect(ch15).not.toMatch(/Under "in any key"/);
    expect(ch15).not.toMatch(/in any key" it lists/);
    for (const lv of ['beginner', 'intermediate', 'advanced'] as const) {
      const p = panel('Dm', lv);
      expect([...p.secs.keys()].filter(h => /any key/i.test(h)), lv).toEqual([]);
      expect(p.folds.filter(f => /in any key/.test(f)), lv).toEqual(lv === 'advanced' ? ['Dm on its own, in any key'] : []);
    }
  });
  it('every panel section the chapters name in quotes is a section of the panel', () => {
    const heads = new Set(['Dm', 'G', 'D♭'].flatMap(n => [...panel(n, 'advanced').secs.keys()]));
    const quoted = [...(ch15 + ch16).matchAll(/under "([^"]+)"/gi)].map(m => m[1]);
    expect(quoted.sort()).toEqual(['Smoothest moves', 'Where it goes']);
    for (const q of quoted) expect(heads.has(q), q).toBe(true);
  });
  it('RR3E1: the three flips are under "Smoothest moves" at every level', () => {
    for (const lv of ['beginner', 'intermediate', 'advanced'] as const)
      expect(panel('Dm', lv).secs.get('Smoothest moves')!.slice(0, 3).sort(), lv).toEqual(['B♭', 'D', 'F']);
  });
  it('RR3E2, RR3E3: "What leads here" has the key’s chords and the chord’s own dominant 7th; the tritone substitute at Advanced only; the dominant 7th is not first', () => {
    expect(ch15).toMatch(/At Advanced it adds the tritone substitute\./);
    expect(ch15).toMatch(/Beginner shows only the first three rows/);
    expect(panel('Dm', 'beginner').secs.get('What leads here')).not.toContain('A7');
    expect(panel('Dm', 'beginner').all).toMatch(/1 more in Intermediate/);
    expect(ch15).not.toMatch(/strongest or most common first: its dominant 7th/);
    expect(ch15).not.toMatch(/lists the moves with the strongest first/);
    for (const [chord, dom, sub] of [['Dm', 'A7', 'E♭7'], ['Em', 'B7', 'F7'], ['F', 'C7', 'G♭7'], ['G', 'D7', 'A♭7'], ['Am', 'E7', 'B♭7']]) {
      for (const lv of ['beginner', 'intermediate', 'advanced'] as const) {
        const leads = panel(chord, lv).secs.get('What leads here')!;
        // (Beginner shows the first three rows, and says how many more the next level has: the chapter says so)
        if (lv === 'beginner') expect(leads.length, chord).toBeLessThanOrEqual(3);
        else expect(leads.indexOf(dom), `${chord} ${lv}`).toBeGreaterThan(0);
        expect(leads.includes(sub), `${chord} ${lv}`).toBe(lv === 'advanced');
      }
    }
  });
  it('RR3E6: Chapter 17 names no switch the app’s neck lacks (its bold dots always carry the degree)', () => {
    expect(ch17).not.toMatch(/Turn on the neck's intervals/);
    const dock = text('../view/neckDock.ts');
    expect(dock).toMatch(/class: 'sc-iv'/);   // the interval, drawn in every bold dot
    expect(dock).not.toMatch(/['"`]Intervals['"`]/);   // and no control by that name
  });
});
