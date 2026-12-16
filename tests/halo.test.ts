// F32: the lattice goes on past the map's window, fading out (MAP-10)
import { describe, expect, it } from 'vitest';
import { haloLattice, HALO_FIFTHS, HALO_ROWS } from '../src/view/mapView';
import { homeMap } from '../src/view/homeMap';

const flat = homeMap(0, '', 1), win = flat.notes.map(n => [n.a, n.b] as [number, number]);
const id = (p: number[]) => p.join(','), inWin = new Set(win.map(id));
const halo = haloLattice(win);

describe('the halo past the map (F32)', () => {
  it('repeats none of the window\'s points or edges', () => {
    expect(halo.dots.some(d => inWin.has(id(d.p)))).toBe(false);
    for (const l of halo.lines) expect(inWin.has(id(l.from)) && inWin.has(id(l.to))).toBe(false);
  });
  it('reaches about three fifths across and two rows up and down, and no further', () => {
    const as = (b: number) => win.filter(p => p[1] === b).map(p => p[0]);
    const bs = win.map(p => p[1]), b0 = Math.min(...bs), b1 = Math.max(...bs), mid = Math.round((b0 + b1) / 2);
    const row = halo.dots.filter(d => d.p[1] === mid).map(d => d.p[0]);
    expect(Math.min(...as(mid)) - Math.min(...row)).toBe(3);
    expect(Math.max(...row) - Math.max(...as(mid))).toBe(3);
    const hb = halo.dots.map(d => d.p[1]);
    expect(Math.min(...hb)).toBe(b0 - Math.floor(HALO_ROWS));
    expect(Math.max(...hb)).toBe(b1 + Math.floor(HALO_ROWS));
    expect(HALO_FIFTHS).toBeGreaterThan(3);
  });
  it('fades smoothly from the window\'s edge to nothing', () => {
    for (const d of [...halo.dots, ...halo.lines]) { expect(d.o).toBeGreaterThan(0); expect(d.o).toBeLessThanOrEqual(1); }
    const mid = win.find(p => p[1] === 0)!, row = halo.dots.filter(d => d.p[1] === 0).sort((a, b) => a.p[0] - b.p[0]);
    const right = row.filter(d => d.p[0] > mid[0]).map(d => d.o);
    for (let i = 1; i < right.length; i++) expect(right[i]).toBeLessThan(right[i - 1]);
    expect(right[0]).toBeGreaterThan(0.6);
    expect(right[right.length - 1]).toBeLessThan(0.1);
  });
  it('draws the three edge directions: fifths, major thirds and minor thirds', () => {
    expect(new Set(halo.lines.map(l => l.kind))).toEqual(new Set([5, 4, 3]));
  });
  it('has nothing to continue from an empty window', () => {
    expect(haloLattice([])).toEqual({ dots: [], lines: [] });
  });
});
