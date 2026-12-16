// rings (16a; docs/BOOK_FIGURES-III-V.md): the map for the key, every major and minor chord on it once, home picked. A
// stepper with four stops lights the chords by how many notes they keep of the home chord: the key's own six, then two
// notes kept, one, none; a lit chord shows the notes it keeps as filled corners. A click on a chord sounds home and
// then that chord, and draws the move under the map.
import { H, S } from '../../view/svg';
import { fret, mod, tri } from '../../core/cd';
import type { MapTriangle } from '../../core/map';
import { inKey } from '../../view/transitions';
import type { Level } from '../book';
import { choice, frame, readout } from './kit';
import { at, keyTriangles, lattice } from './lattice';
import { pcOfKey } from './mapPiece';
import { chordOf, moveOf } from './chords35';
import { movePanel } from './moveDiagram';
import type { BookState } from './state';

export type Ring = 'key' | '2' | '1' | '0';
/** how many pitch classes two triangles share */
export const kept = (a: MapTriangle, b: MapTriangle) => { const fa = new Set(tri(...a.place).map(fret)); return tri(...b.place).map(fret).filter(f => fa.has(f)).length; };
/** the 23 other major and minor chords by the notes they keep of home, and the key's own six */
export function ringsOf(key: string) {
  const r0 = mod(pcOfKey(key), 12), all = [...keyTriangles(r0).values()], home = all.find(t => t.home && t.place[0] === 'up') ?? keyTriangles(r0).get(key)!;
  const k = { tonic: key, kind: '' as const };
  const others = all.filter(t => t !== home);
  const own = all.filter(t => inKey(k, chordOf(t.chord).notes));
  return { home, all, own, by: (n: number) => others.filter(t => kept(home, t) === n) };
}

export function ringsFigure(st: BookState, p: Record<string, string>, level: Level): HTMLElement {
  const key = p.key ?? 'C', r0 = mod(pcOfKey(key), 12), R = ringsOf(key);
  const lat = lattice(`The map in ${key}: every major and minor chord, lit by how many notes it keeps of ${key}`, r0, tri(...R.home.place)[0], level);
  let ring: Ring = 'key';
  const under = H('div', {}), out = readout(), corners = S('g', { class: 'book-kept', 'pointer-events': 'none' });
  const pts = [...new Map(R.all.flatMap(t => tri(...t.place)).map(q => [q.join(), q])).values()];
  const lit = () => (ring === 'key' ? R.own : R.by(+ring));
  const draw = () => {
    lat.draw(pts, { tris: R.all, onTri: t => pick(t) });
    lat.fit(pts, 0.5);
    const on = new Set(lit().map(t => t.chord));
    lat.svg.querySelectorAll('g.tris > g.tri').forEach((g, i) => g.classList.toggle('book-ghost', !on.has(R.all[i].chord) && R.all[i] !== R.home));
    corners.replaceChildren();
    const hf = new Set(tri(...R.home.place).map(fret));
    for (const t of lit()) {
      const q = tri(...t.place), c = q.map(at), cx = (c[0][0] + c[1][0] + c[2][0]) / 3, cy = (c[0][1] + c[1][1] + c[2][1]) / 3;
      q.forEach((pt, i) => { if (hf.has(fret(pt))) { const [x, y] = c[i]; corners.append(S('circle', { cx: x + (cx - x) * 0.32, cy: y + (cy - y) * 0.32, r: 0.11, class: 'book-kept-dot' })); } });
    }
    lat.svg.append(corners);
    const names = lit().map(t => t.chord);
    out.textContent = ring === 'key' ? `The key's own six: ${names.join(', ')}.` : `${names.length} chord${names.length === 1 ? '' : 's'} keep${names.length === 1 ? 's' : ''} ${ring === '0' ? 'no note' : ring === '1' ? 'one note' : 'two notes'} of ${key}: ${names.join(', ')}.`;
  };
  const pick = (t: MapTriangle) => {
    if (t === R.home) return;
    const mv = moveOf(R.home.chord, t.chord), panel = movePanel(st, mv, `${R.home.chord} → ${t.chord}, ${kept(R.home, t)} kept:`);
    under.replaceChildren(panel.el); panel.play();
  };
  const seg = choice('Light', [['key', 'The key'], ['2', 'Two kept'], ['1', 'One kept'], ['0', 'None kept']], ring, v => { ring = v as Ring; draw(); });
  draw();
  return frame('book-fig-rings', lat.svg, H('div', { class: 'book-figbar' }, seg.el, H('span', { class: 'book-hint' }, 'Click a chord to hear it after home.')), out, under);
}
