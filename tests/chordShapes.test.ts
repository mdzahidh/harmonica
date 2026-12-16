// @vitest-environment happy-dom
// The upper-triad charts (src/view/chordShapes.ts): what each chart plays, said truly.
import { describe, expect, it } from 'vitest';
import { upperGroup } from '../src/view/chordShapes';
import { readChord } from '../src/view/chordText';

const rows = (name: string) => {
  const r = readChord(name); if (!r.ok) throw new Error(name);
  const g = upperGroup(r.chord, { tonic: 'C', kind: '' }, 'C major', { chord() {} });
  return [...g.querySelectorAll('.trow .mtxt')].map(b => b.textContent!.replace(/\s+/g, ' ').trim());
};

describe('G18: an upper-triad chart says when it leaves out the chord’s 3rd', () => {
  it('Dm7 in C: Am over D plays D A C E, without the 3rd F; F over D holds it and says nothing', () => {
    const rs = rows('Dm7');
    expect(rs.find(t => t.startsWith('Am over D'))).toMatch(/Without the 3rd, F/);
    expect(rs.find(t => t.startsWith('F over D'))).not.toMatch(/Without the 3rd/);
  });
  it('G7 in C: Dm over G leaves out B; Bdim over G holds it', () => {
    const rs = rows('G7');
    expect(rs.find(t => t.startsWith('Dm over G'))).toMatch(/Without the 3rd, B/);
    expect(rs.find(t => /^B° over G|^Bdim over G/.test(t)) ?? '').not.toMatch(/Without the 3rd/);
  });
});

describe('RR3H1: an upper-triad chart says every chord note it leaves out, so its row’s name is not taken for the chart', () => {
  it('G7 in C: Em over G sounds G B E, without the 7th; Am and C over G leave out the 3rd and the 7th', () => {
    const rs = rows('G7'), row = (t: string) => rs.find(x => x.startsWith(t + ' over G'))!;
    expect(row('Em')).toMatch(/G7\(13\).*Without the 7th, F$/);
    expect(row('Am')).toMatch(/G13\(11\).*Without the 3rd and 7th, B and F/);
    expect(row('C')).toMatch(/Without the 3rd and 7th, B and F/);
    expect(row('B°')).not.toMatch(/Without/);          // B D F over G is all of G7
  });
  it('Dm7: Em over D leaves out F and C; E♭maj7 in E♭: Cm over E♭ leaves out the 7th, D', () => {
    expect(rows('Dm7').find(t => t.startsWith('Em over D'))).toMatch(/Dm13.*Without the 3rd and 7th, F and C/);
    const r = readChord('E♭maj7'); if (!r.ok) throw new Error('E♭maj7');
    const g = upperGroup(r.chord, { tonic: 'E♭', kind: '' }, 'E♭ major', { chord() {} });
    const cm = [...g.querySelectorAll('.trow .mtxt')].map(b => b.textContent!).find(t => t.startsWith('Cm over E♭'))!;
    expect(cm).toMatch(/Without the 7th, D/);
  });
  it('every row, every 7th chord of C major: a row named as a chord with a 3rd or 7th the chart lacks says so', () => {
    for (const name of ['Cmaj7', 'Dm7', 'Em7', 'Fmaj7', 'G7', 'Am7', 'Bø7', 'G9', 'C6']) {
      const r = readChord(name); if (!r.ok) throw new Error(name);
      const g = upperGroup(r.chord, { tonic: 'C', kind: '' }, 'C major', { chord() {} });
      for (const b of g.querySelectorAll('.trow')) {
        const txt = b.querySelector('.mtxt')!.textContent!, tri = b.querySelector('.mtxt small')!.textContent!.split(' ').filter(x => /^[A-G]/.test(x));
        const sounded = new Set([r.chord.root, ...tri]);
        for (const [i, n] of r.chord.notes.entries()) {
          if (r.chord.formula[i] === '5' || sounded.has(n)) continue;
          expect(txt.match(/Without the .*$/)?.[0] ?? '', `${name}: ${txt}`).toContain(n);
        }
      }
    }
  });
});
