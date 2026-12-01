// The Key Story model against the data in reference/key-story (read from disk, as the app fetches it).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { noteName, spellFrom, type MajorData, type MinorData } from '../src/core/keyStory';

const load = <T>(f: string): T => JSON.parse(readFileSync(new URL(`../reference/key-story/data/${f}`, import.meta.url), 'utf8'));
const major = load<MajorData>('major.json'), minor = load<MinorData>('minor.json');

describe('one lattice, one spelling with the Tonnetz view', () => {
  it('every major note is spelled from its ratio as the Tonnetz spells it', () =>
    major.notes.forEach(n => expect(spellFrom(major.tonicPc, n.ratio)).toBe(n.name)));
  it('every minor note, and G♯, too', () =>
    [...minor.notes, minor.harmonicMinor.note].forEach(n => expect(spellFrom(minor.tonicPc, n.ratio)).toBe(n.name)));
});

it('noteName: 44 Hz is F1 (the Am virtual root), 440 Hz is A4', () => {
  expect(noteName(44)).toBe('F1');
  expect(noteName(440)).toBe('A4');
});
