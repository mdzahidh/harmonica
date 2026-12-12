import { describe, expect, it } from 'vitest';
import { bluesMoves } from '../src/view/bluesMoves';

// the guide tones (3 and ♭7) of each change in the 12-bar form, in A: computed from the chords, checked by hand
describe('the blues moves', () => {
  const { moves, subs } = bluesMoves('A');
  const get = (f: string, t: string) => moves.find(m => m.from.name === f && m.to.name === t)!;
  const line = (f: string, t: string) => get(f, t).voices.map(v => `${v.from}${v.frets > 0 ? '+' : ''}${v.frets}${v.to}`).sort().join(' ');
  it('names the five changes the form makes, at their bars', () => {
    expect(moves.map(m => `${m.from.name}>${m.to.name}:${m.bars.map(b => b.join('-')).join(',')}`)).toEqual(
      ['A7>D7:4-5', 'D7>A7:6-7,10-11', 'A7>E7:8-9,11-12', 'E7>D7:9-10', 'E7>A7:12-1']);
  });
  it('moves the guide tones by half steps, V → IV by whole steps', () => {
    expect(line('A7', 'D7')).toBe('C♯-1C G-1F♯');
    expect(line('D7', 'A7')).toBe('C+1C♯ F♯+1G');
    expect(line('A7', 'E7')).toBe('C♯+1D G+1G♯');
    expect(line('E7', 'D7')).toBe('D-2C G♯-2F♯');
    expect(line('E7', 'A7')).toBe('D-1C♯ G♯+1A');   // the tritone closing in
  });
  it('keeps the shared notes', () => {
    expect(get('A7', 'D7').held).toEqual(['A']);
    expect(get('E7', 'D7').held).toEqual(['D']);
  });
  it('spells the substitutes from the root', () => {
    expect(subs.map(s => s.chord)).toEqual(['B♭7', 'D♯°7', 'Em7 → A7', 'F7', 'Bm7']);
  });
});
