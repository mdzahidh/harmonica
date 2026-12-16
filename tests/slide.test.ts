// F34: a new key slides the window across the plane, and on the circle of fifths turns the circle (MAP-11)
import { describe, expect, it } from 'vitest';
import { slideMs } from '../src/view/panzoom';
import { fadeOut, glideAt } from '../src/view/keyGlide';
import { ringGeometry, ringTurnDeg, turnedRings } from '../src/view/rings';
import { homeMap } from '../src/view/homeMap';

describe('a new key slides the window (F34)', () => {
  it('draws every key on one plane: C at the origin, each tonic one fifth along per fifth up', () => {
    for (const [r, a] of [[0, 0], [7, 1], [2, 2], [5, -1], [6, 6], [1, -5]] as const) {
      const n = homeMap(r, '', 1).notes.find(x => x.root)!;
      expect([n.a, n.b]).toEqual([a, 0]);
    }
    // and a minor key on its relative major's map: the same window, nothing to slide
    expect(homeMap(9, 'm', 1).notes.map(n => [n.a, n.b])).toEqual(homeMap(0, '', 1).notes.map(n => [n.a, n.b]));
  });
  it('is quick, longer for a longer way, from 0.45 s to at most 0.8 s (F39)', () => {
    expect(slideMs(0)).toBe(450);
    expect(slideMs(0.4)).toBeLessThanOrEqual(600);
    expect(slideMs(0.2)).toBeGreaterThan(slideMs(0.1));
    expect(slideMs(5)).toBe(800);
  });
  it('turns the circle the short way, a fifth for each 30°', () => {
    expect(ringTurnDeg(0, 1)).toBe(30);
    expect(ringTurnDeg(0, -1)).toBe(-30);
    expect(ringTurnDeg(0, 11)).toBe(-30);
    expect(ringTurnDeg(-5, 6)).toBe(-30);       // D♭ to F♯: one fifth, the long way round the plane
    expect(Math.abs(ringTurnDeg(0, 6))).toBe(180);
  });
  it('turned, the new circle starts where the old one stood', () => {
    const box: [number, number, number, number] = [-10, -6, 20, 12];
    const old = ringGeometry(box, 0), next = turnedRings(ringGeometry(box, 2), ringTurnDeg(0, 2));
    for (const p of [[0, 0], [3, 1], [-2, -1], [5, 0]] as [number, number][]) {
      const [x0, y0] = old.P(p), [x1, y1] = next.P(p);
      expect(x1).toBeCloseTo(x0, 9); expect(y1).toBeCloseTo(y0, 9);
    }
    expect(turnedRings(old, 0)).toBe(old);
  });
  it('glides the window with the view, the old map fading out (F39)', () => {
    expect(glideAt([0, 0], [10, 0], 0)).toEqual([0, 0]);
    expect(glideAt([0, 0], [10, 0], 0.5)).toEqual([5, 0]);
    expect(glideAt([0, 0], [10, 0], 1)).toEqual([10, 0]);
    expect(fadeOut(1, 0)).toBe(1); expect(fadeOut(1, 1)).toBe(0); expect(fadeOut(0.4, 0.5)).toBeCloseTo(0.2);
  });
});
