// The Key Story model against the data in reference/key-story (read from disk, as the app fetches it).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { majorDiagram, minorDiagram, noteName, spellFrom, type MajorData, type MinorData, type Theme } from '../src/core/keyStory';

const load = <T>(f: string): T => JSON.parse(readFileSync(new URL(`../reference/key-story/data/${f}`, import.meta.url), 'utf8'));
const major = load<MajorData>('major.json'), minor = load<MinorData>('minor.json'), theme = load<Theme>('theme.json');

describe('one lattice, one spelling with the Tonnetz view', () => {
  it('every major note is spelled from its ratio as the Tonnetz spells it', () =>
    major.notes.forEach(n => expect(spellFrom(major.tonicPc, n.ratio)).toBe(n.name)));
  it('every minor note, and G♯, too', () =>
    [...minor.notes, minor.harmonicMinor.note].forEach(n => expect(spellFrom(minor.tonicPc, n.ratio)).toBe(n.name)));
});

describe('the major diagram', () => {
  const m = majorDiagram(major, theme);
  it('dynasty F → B, the chord roots coloured by their chord', () => {
    expect(m.dynasty.nodes.map(n => n.name).join('')).toBe('FCGDAEB');
    expect(m.dynasty.nodes.map(n => n.role)).toEqual(['away', 'home', 'engine', 'neutral', 'neutral', 'neutral', 'neutral']);
    expect(m.dynasty.nodes.filter(n => n.note).map(n => n.name)).toEqual(['F', 'B']);
    expect(m.dynasty.step).toBe('×3/2');
  });
  it('the diagram pulls only, each from its own box into home; 7→1 the one strongest', () => {
    expect(m.pulls.map(p => p.from + p.to)).toEqual(['BC', 'DC', 'FE', 'AG']);
    expect(m.pulls.filter(p => p.strongest).map(p => p.color)).toEqual([theme.arrows.strongest.color]);
    const home = m.boxes.findIndex(b => b.id === 'I');
    m.pulls.forEach(p => expect(p.toBox).toBe(home));
  });
  it('ghosts: C in IV, G in V, each in its own family colour, with its note', () => {
    const g = m.boxes.flatMap(b => b.members.filter(x => x.ghost).map(x => ({ at: b.id + x.name, role: x.role, caption: x.caption })));
    expect(g).toEqual([{ at: 'IVC', role: 'home', caption: '1 (lives here)' }, { at: 'VG', role: 'home', caption: '3/2 (shared)' }]);
    expect(m.ghostRole).toBe('home');
  });
  it('every arrow colour is a theme key, 7→1 gold', () =>
    expect(m.pulls.find(p => p.strongest)!.color).toBe(theme.arrows.strongest.color));
  it('section headings come from the data', () => expect(m.sections.map(x => x.title)).toEqual(major.sections.map(x => x.title)));
});

describe('the minor diagram', () => {
  const m = minorDiagram(minor, theme);
  it('virtual root of 10:12:15 under A440 is F1 at 44 Hz, as the data says', () => {
    expect(m.rootless.divisor).toBeCloseTo(10, 12);
    expect(m.rootless.rootHz).toBeCloseTo(minor.rootlessFmaj7.virtualRoot.hzForA440, 9);
    expect(m.rootless.rootName).toBe(minor.rootlessFmaj7.virtualRoot.name + '1');
    expect(noteName(440)).toBe('A4');
  });
  it('five worlds (no ♭VII), home between its two ways in, its two ways out below', () => {
    expect(m.worlds.map(w => `${w.row}${w.id}`)).toEqual(['0iv', '0i', '0V7', '1bVI', '1III']);
    expect(m.exits.map(e => `${e.from}>${e.to}`)).toEqual(['iv>i', 'V7>i', 'i>bVI', 'i>III']);
  });
});
