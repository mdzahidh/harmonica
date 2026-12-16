// @vitest-environment happy-dom
// The neck under the map (src/view/neckDock.ts), rendered in-process: what it draws in a box, and what it names.
import { describe, expect, it, vi } from 'vitest';
import { renderDock, showOnNeck } from '../src/view/neckDock';
import { pickBox } from '../src/view/neck';
import { readChord } from '../src/view/chordText';
import { boxes, TUNING } from '../src/view/voicings';
import { pcOf } from '../src/view/theory';

const ROOTS = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
/** the bold dots drawn, as [string (0 the low E), fret], from each note's title "… (string 6, fret 5)"; in the box at
 *  its lowest place, or (`again`) in the lowest box's copy an octave up (F35) */
const dots = (el: HTMLElement, again = false) => [...el.querySelectorAll(`g.sc-note${again ? '.again' : ':not(.again)'} > title`)].map(t => {
  const m = /\(string (\d), fret (\d+)\)/.exec(t.textContent!)!;
  return [6 - Number(m[1]), Number(m[2])] as [number, number];
});
/** the Blues view's neck in a box, with the blues scale picked */
const bluesNeck = (root: string, box: number) => {
  const el = document.createElement('div');
  pickBox(box);
  showOnNeck('scale');
  renderDock(el, { T: root, home: { name: root, minor: true }, key: { tonic: root, kind: 'm' }, keyName: `${root} blues`, chord: null, blues: true, level: 'intermediate' });
  (el.querySelectorAll('.mode-chip')[1] as HTMLElement).click();     // the blues scale
  return el;
};

describe('RR2F4: the blues scale in a box, as players learn its boxes', () => {
  it('in all 12 roots and all five boxes: the box’s minor pentatonic, each ♭5 once, a fret above a 4 on its string, no pitch twice', () => {
    const bad: string[] = [];
    for (const root of ROOTS) for (let i = 0; i < 5; i++) {
      const el = bluesNeck(root, i), ds = dots(el), r = pcOf(root), at = `${root} box ${i}`;
      const pitch = ([s, f]: [number, number]) => TUNING[s] + f, rel = (d: [number, number]) => (pitch(d) - r + 120) % 12;
      // (no pitch twice; at the nut the pentatonic may keep a string's second note, the open string's twin: the
      // minor pentatonic's own rule, R7F15; never a ♭5)
      const nut = boxes(r, true)[i].lo === 0, ps = ds.filter(d => !nut || rel(d) === 6).map(pitch);
      if (new Set(ps).size !== ps.length) bad.push(`${at}: a pitch drawn twice`);
      for (const d of ds.filter(x => rel(x) === 6)) if (!ds.some(([s, f]) => s === d[0] && f === d[1] - 1 && rel([s, f]) === 5)) bad.push(`${at}: ♭5 at ${d} not above a 4`);
      for (const d of ds.filter(x => rel(x) === 5)) if (d[1] < 15 && !ds.some(x => rel(x) === 6 && pitch(x) === pitch(d) + 1)) bad.push(`${at}: no ♭5 above the 4 at ${d}`);
      if (ds.some(d => ![0, 3, 5, 6, 7, 10].includes(rel(d)))) bad.push(`${at}: a note off the blues scale`);
    }
    expect(bad).toEqual([]);
  });
  it('A blues: box 1 (frets 5–8) and box 2 (7–10) as the charts give them', () => {
    const chartOf = (el: HTMLElement) => [0, 1, 2, 3, 4, 5].map(s => dots(el).filter(d => d[0] === s).map(d => d[1]).sort((a, b) => a - b).join(' ')).join(' · ');
    const order = boxes(9, true).map(b => b.shape);                  // nut first: A G E D C
    expect(chartOf(bluesNeck('A', order.indexOf('E')))).toBe('5 8 · 5 6 7 · 5 7 · 5 7 8 · 5 8 · 5 8');
    expect(chartOf(bluesNeck('A', order.indexOf('D')))).toBe('8 10 11 · 7 10 · 7 10 · 7 8 9 · 8 10 · 8 10 11');
    expect(chartOf(bluesNeck('A', order.indexOf('A')))).toBe('0 3 · 0 3 · 0 1 2 · 0 2 · 1 3 4 · 0 3');
    // (and the box at the nut again an octave up, F35: its open strings at the 12th, the ♭5 past fret 15 not drawn)
    const upOf = (el: HTMLElement) => [0, 1, 2, 3, 4, 5].map(s => dots(el, true).filter(d => d[0] === s).map(d => d[1]).sort((a, b) => a - b).join(' ')).join(' · ');
    expect(upOf(bluesNeck('A', order.indexOf('A')))).toBe('12 15 · 12 15 · 12 13 14 · 12 14 · 13 15 · 12 15');
    expect(upOf(bluesNeck('A', order.indexOf('E')))).toBe(' ·  ·  ·  ·  · ');
  });
});

describe('RR2F9: a box where no shape of the chord fits names no shape', () => {
  it('in all 24 keys, for chords with boxes that hold no shape, a dimmed box has no shape under its name', () => {
    const bad: string[] = [];
    let dimmed = 0;
    for (let k = 0; k < 12; k++) for (const minor of [false, true]) for (const name of ['Cadd11', 'B°', 'G13', 'C11', 'F♯ø7']) {
      const r = readChord(name); if (!r.ok) throw new Error(name);
      const tonic = ROOTS[k], el = document.createElement('div');
      pickBox(0); showOnNeck('chord');
      renderDock(el, { T: tonic, home: { name: tonic, minor }, key: { tonic, kind: minor ? 'm' : '' }, keyName: `${tonic} ${minor ? 'minor' : 'major'}`, chord: r.chord, level: 'intermediate' });
      for (const g of el.querySelectorAll('g.boxlab')) {
        if (g.classList.contains('all')) continue;
        const sh = g.querySelector('text.sh')?.textContent ?? '';
        if (g.classList.contains('none')) { dimmed++; if (sh) bad.push(`${name} in ${tonic}${minor ? 'm' : ''}: “${sh}” under a dimmed box`); }
      }
    }
    expect(dimmed).toBeGreaterThan(0);
    expect(bad).toEqual([]);
  });
});

describe('decision 28 (RR2F16): a minor chord’s form is the “Em shape”, the box keeps its letter', () => {
  it('in all 24 keys: a minor chord with its 5th names its shapes “Xm shape”; major, ° and ø keep the letter; boxes keep theirs', () => {
    const bad: string[] = [];
    for (let k = 0; k < 12; k++) for (const minor of [false, true]) for (const name of ['Am', 'Am7', 'Am6', 'Am(maj7)', 'Am9', 'C', 'G7', 'B°', 'Bø7']) {
      const r = readChord(name); if (!r.ok) throw new Error(name);
      const tonic = ROOTS[k], el = document.createElement('div'), want = /^Am/.test(name) ? /^[CAGED]m shape$/ : /^[CAGED] shape$/;
      pickBox(0); showOnNeck('chord');
      renderDock(el, { T: tonic, home: { name: tonic, minor }, key: { tonic, kind: minor ? 'm' : '' }, keyName: `${tonic} ${minor ? 'minor' : 'major'}`, chord: r.chord, level: 'intermediate' });
      for (const g of el.querySelectorAll('g.boxlab:not(.all)')) {
        const sh = g.querySelector('text.sh')?.textContent ?? '', box = g.querySelector('tspan.l')?.textContent ?? '';
        if (sh && !want.test(sh)) bad.push(`${name} in ${tonic}${minor ? 'm' : ''}: “${sh}”`);
        if (!/^[CAGED]$/.test(box)) bad.push(`${name} in ${tonic}${minor ? 'm' : ''}: box “${box}”`);
      }
    }
    expect(bad).toEqual([]);
  });
  it('Am 577555 in A minor: “Am in its Em shape, in the E box”; the box’s title says the home chord takes its Em shape', () => {
    const r = readChord('Am'); if (!r.ok) throw new Error('Am');
    const el = document.createElement('div');
    pickBox(0); showOnNeck('chord');
    renderDock(el, { T: 'A', home: { name: 'A', minor: true }, key: { tonic: 'A', kind: 'm' }, keyName: 'A minor', chord: r.chord, level: 'intermediate' });
    const labels = [...el.querySelectorAll('g.boxlab:not(.all)')].map(g => g.getAttribute('aria-label') ?? '');
    expect(labels.some(l => l.startsWith('Am in its Em shape, in the E box (1)'))).toBe(true);
    const scale = document.createElement('div');
    showOnNeck('scale');
    renderDock(scale, { T: 'A', home: { name: 'A', minor: true }, key: { tonic: 'A', kind: 'm' }, keyName: 'A minor', chord: null, level: 'intermediate' });
    const titles = [...scale.querySelectorAll('g.boxlab:not(.all) > title')].map(t => t.textContent ?? '');
    expect(titles.some(t => /The E box of A minor, frets 4–8, where its home chord takes the Em shape/.test(t)), titles.join(' | ')).toBe(true);
  });
});

describe('decision 29 (RR2A4): the root-position diminished triad on the low sets is drawn, with its stretch said', () => {
  it('B° in C major, all four sets along the whole neck: drawn at 7–5–3 and 14–12–10, the caption and the line’s title say it is a stretch', async () => {
    localStorage.setItem('harmonica-neck', JSON.stringify({ shape: false, triads: true, triadSet: -1, all: true }));
    vi.resetModules();
    const dock = await import('../src/view/neckDock'), text = await import('../src/view/chordText');
    const r = text.readChord('B°'); if (!r.ok) throw new Error('B°');
    const el = document.createElement('div');
    dock.showOnNeck('chord');
    dock.renderDock(el, { T: 'C', home: { name: 'C', minor: false }, key: { tonic: 'C', kind: '' }, keyName: 'C major', chord: r.chord, level: 'intermediate' });
    expect(el.textContent).toContain('Root position on strings 6–4 and 5–3: a five-fret stretch near the nut, easier higher up.');
    const titles = [...el.querySelectorAll('polyline.fd-link > title')].map(t => t.textContent);
    expect(titles.filter(t => t === 'root position: a five-fret stretch near the nut, easier higher up').length).toBe(2);
    localStorage.removeItem('harmonica-neck');
  });
});
