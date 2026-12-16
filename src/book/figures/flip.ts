// flip (14a, docs/BOOK_FIGURES-III-V.md): the chord named as its triangle on a small piece of the app's map, the three
// triangles that share an edge with it drawn faintly. The reader clicks an edge (or a faint triangle): the triangle
// turns over it, the move sounds (the held notes ringing through), the edge's letter shows, and the move diagram of
// the last flip is drawn under the map. "Start again" returns to the chord the figure opened on. The flips are the
// app's own (theory.ts moves: P, R, L as reflections on the lattice).
import { S, H } from '../../view/svg';
import { fret, mod, tri, type Pt } from '../../core/cd';
import type { MapTriangle } from '../../core/map';
import { moves, triadAt, triadName, type Move, type Triad } from '../../view/theory';
import type { Level } from '../book';
import { ICON, bar, button, frame, pressable, readout, still } from './kit';
import { at, keyTriangles, lattice } from './lattice';
import { pcOfKey } from './mapPiece';
import { moveOf } from './chords35';
import { movePanel } from './moveDiagram';
import type { BookState } from './state';

/** a triad's triangle as the map draws it: the key's own triangle for that chord, moved to the triad's place */
export function triangleOf(t: Triad, r0: number): MapTriangle {
  const own = [...keyTriangles(r0).values()].find(x => fret(tri(...x.place)[0]) === fret(t.root) && (x.place[0] === 'dn') === !!t.kind)!;
  return { ...own, place: t.place, names: [triadName(t)], chord: triadName(t) };
}
/** the chord a figure opens on: its triangle where the key's map has it */
export function triadIn(r0: number, name: string): Triad {
  const own = keyTriangles(r0).get(name);
  if (!own) throw new Error(`no ${name} on the map`);
  return triadAt(own.place[0] as 'up' | 'dn', own.place[1], own.place[2]);
}
const BADGE: Record<string, string> = { P: 'parallel', R: 'relative', L: 'leading-tone exchange' };

export function flip(st: BookState, p: Record<string, string>, level: Level): HTMLElement {
  const key = p.key ?? 'C', r0 = mod(pcOfKey(key), 12), first = triadIn(r0, p.chord ?? 'C');
  let cur = first, last: { from: Triad; m: Move } | null = null;
  const lat = lattice(`A piece of the map in ${key}: ${triadName(first)} and the three chords that share an edge with it`, r0, first.root, level);
  const under = H('div', { class: 'book-flip-move' }), out = readout();
  const edges = S('g', { class: 'book-edges' });
  const draw = (moved = false) => {
    const ms = moves(cur), all = [cur, ...ms.map(m => m.target)];
    const pts = [...new Map(all.flatMap(t => tri(...t.place)).map(q => [q.join(), q as Pt])).values()];
    lat.draw(pts, { ownSpelling: true, tris: all.map(t => triangleOf(t, r0)), onTri: t => { const m = ms.find(x => x.target.place.join() === t.place.join()); if (m) go(m); } });
    lat.fit(pts, 0.45);
    lat.svg.querySelectorAll('g.tris > g.tri').forEach((g, i) => { g.classList.toggle('book-ghost', i > 0); if (i === 0 && moved && !still()) g.classList.add('book-flipin'); });
    // each edge of the chord: a wide target, and its letter at its middle
    edges.replaceChildren();
    for (const m of ms) {
      const [a, b] = m.edge.map(at), g = S('g', { class: 'book-edge' });
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      g.append(S('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: 'book-edge-hit' }), S('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: 'book-edge-line' }),
        S('circle', { cx: mx, cy: my, r: 0.15, class: 'book-edge-badge' }), S('text', { x: mx, y: my + 0.065, 'text-anchor': 'middle', class: 'book-edge-key' }, m.key));
      g.dataset.move = m.key;
      pressable(g, `Flip over the edge ${m.keeps.join(" to ")}: ${m.key}, ${BADGE[m.key]}, to ${triadName(m.target)}`, () => go(m));
      edges.append(g);
    }
    lat.svg.append(edges);
    if (last) {
      const mv = moveOf(triadName(last.from), triadName(cur));
      under.replaceChildren(movePanel(st, mv, `${last.m.key}${level === 'beginner' ? '' : ` (${BADGE[last.m.key]})`}:`).el);
    } else under.replaceChildren();
    out.textContent = last ? '' : `${triadName(cur)}: click an edge, or a faint triangle, to flip.`;
    reset.disabled = cur === first;
  };
  const go = (m: Move) => {
    last = { from: cur, m }; cur = m.target; draw(true);
    const panel = under.querySelector('.book-move') as HTMLElement | null; panel?.click();   // (the move sounds)
  };
  const reset = button('Start again', ICON.reset, () => { cur = first; last = null; st.quiet(); draw(); });
  draw();
  return frame('book-fig-flipbox', lat.svg, bar(reset), out, under);
}
