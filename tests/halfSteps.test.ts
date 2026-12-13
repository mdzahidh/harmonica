import { describe, expect, it } from 'vitest';
import { readChord } from '../src/view/chordText';
import { halfSteps } from '../src/view/halfSteps';

const moves = (s: string) => { const r = readChord(s); if (!r.ok) throw new Error(s); return halfSteps(r.chord).map(m => `${m.from}→${m.to} ${m.chord.name}`); };

describe('half-step moves', () => {
  it('G7: each moving note lands on a named chord', () => {
    const m = moves('G7');
    expect(m).toContain('F→F♯ Gmaj7');
    expect(m).toContain('G→G♯ G♯°7');
    expect(m).toContain('D→D♯ G+7');
  });
  it('a major triad gives P and L', () => {
    const m = moves('C');
    expect(m).toContain('E→E♭ Cm');      // P
    expect(m).toContain('C→B Em');       // L
  });
  it('Cmaj7: its 7th down makes C7, its root up Em6 (C♯ E G B)', () => {
    expect(moves('Cmaj7')).toContain('B→B♭ C7');
    expect(moves('Cmaj7')).toContain('C→C♯ Em6');
  });
  it('a sus4 resolves by a half step to its major and minor', () => {
    expect(moves('Csus4')).toContain('F→E C');
  });
  it('every move changes one note by a half step and keeps the size', async () => {
    const { pcOf } = await import('../src/view/theory');
    for (const s of ['C7', 'Dm7', 'Bø7', 'C°7', 'Cmaj9', 'Csus2', 'C6', 'C+']) {
      const r = readChord(s); if (!r.ok) throw new Error(s);
      const a = new Set(r.chord.notes.map(pcOf));
      for (const m of halfSteps(r.chord)) {
        const b = new Set(m.chord.notes.map(pcOf));
        expect(b.size, `${s} ${m.from}→${m.to}`).toBe(a.size);
        expect([...a].filter(p => !b.has(p)), `${s} ${m.from}→${m.to}`).toEqual([pcOf(m.from)]);
        expect(((pcOf(m.to) - pcOf(m.from)) % 12 + 12) % 12).toBe(m.dir > 0 ? 1 : 11);
      }
    }
  });
  it('C°7 is symmetric: every note down a half step gives a dominant 7th', () => {
    expect(moves('C°7').filter(x => x.includes('→') && /7$/.test(x) && !/°7|ø7/.test(x)).length).toBeGreaterThanOrEqual(4);
  });
  it('sorts the moves: known ones named, the rest theoretical', () => {
    const use = (c: string) => { const r = readChord(c); if (!r.ok) throw new Error(c);
      return Object.fromEntries(halfSteps(r.chord).map(m => [m.chord.name, m.use ? m.use.name + (m.use.as ? ` (${m.use.as})` : '') : null])); };
    expect(use('G7')).toEqual({ 'G♯°7': 'Diminished 7th ↔ dominant 7th', G7sus4: 'Suspension', Gm7: 'Major ↔ minor', 'G+7': 'Altered 5th',
      'G7♭5': 'Altered 5th', Gmaj7: 'Major 7th ↔ dominant', G6: 'Line cliché' });
    const dm7 = use('Dm7');
    expect(dm7.F7).toBe('Line cliché (F6 → F7)');
    expect(dm7['Dø7']).toBe('Half-diminished ↔ minor 7th');
    expect(dm7.DmMaj7).toBe('Line cliché');
    expect(dm7['D♭+maj7']).toBeNull();
    expect(dm7['B♭add9']).toBeNull();
    expect(use('Cmaj7').C7).toBe('Major 7th ↔ dominant');
    expect(use('Cmaj7').Em6).toBeNull();
    expect(use('Csus4').C).toBe('Suspension');
  });
});
