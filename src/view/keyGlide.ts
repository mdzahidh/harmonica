// A key's window gliding over the plane (F39). Every key's map is drawn in the same lattice coordinates, so on a new
// key the old map and the new one can be shown together, each where it belongs. For the slide's length the bright
// window (the chords' colors, the names, the lines over the plane) is a clip that travels from the old home to the
// new one with the view (the same eased progress): the old map shows through it fading out, over the new one, and the
// plane (the halo, drawn under both windows meanwhile) stays underneath. Per frame only a transform and opacities
// change: nothing is drawn afresh. At the end one map is left, the new one, as it was drawn.
// (A clip, not a soft-edged mask: a mask repainted both maps each frame and halved the frame rate on a 4× slower
// processor; the clip keeps 60 a second there.)
import type { MapLayers } from './mapView';
import { S } from './svg';

type Box = [number, number, number, number];
/** the room past the window's notes, in lattice units (a note's radius, 0.4, and a little): the window is the notes'
 *  own extent, so mid-way neither map shows past its window */
const ROOM = 0.85;
/** the notes' extent across, from the map's box (mapBox: 0.5 left of the first note, 1.9 right of the last) */
const notesX = (b: Box): [number, number] => [b[0] + 0.5, b[0] + b[2] - 1.9];
let seq = 0;

/** the window's center on the way, from `from` to `to`, at the eased progress e (0 … 1) */
export const glideAt = (from: [number, number], to: [number, number], e: number): [number, number] =>
  [from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e];
/** an outgoing map's opacity, from where it stood when this slide began */
export const fadeOut = (o0: number, e: number) => o0 * (1 - e);

export interface KeyGlide {
  /** a new key: `prev` (the map shown till now, box `prevBox`) glides out, `next` in; under way, it retargets from
   *  where the window and the fading maps are */
  start(prev: MapLayers, prevBox: Box, next: MapLayers, nextBox: Box): void;
  /** the same key drawn again on the way (a pick): the window is put back on the new drawing */
  redraw(next: MapLayers): void;
  /** the eased progress of the view, 0 … 1 */
  frame(e: number): void;
  /** the slide is over: the old maps and the clip go, the new map is whole */
  end(): void;
  active(): boolean;
}

export function keyGlide(svg: SVGSVGElement): KeyGlide {
  let out: { root: SVGGElement; defs: SVGDefsElement; o0: number }[] = [];
  let cur: MapLayers | null = null, e = 0, from: [number, number] = [0, 0], to: [number, number] = [0, 0];
  let rect: SVGRectElement | null = null, rc: [number, number] = [0, 0], defs: SVGDefsElement | null = null, id = '';
  const center = (b: Box): [number, number] => [b[0] + b[2] / 2, b[1] + b[3] / 2];
  const at = () => glideAt(from, to, e);

  // the window's clip, sized to the new map's notes and moved by a transform
  function clip(box: Box) {
    defs?.remove();
    id = `glide-${++seq}`;
    const [x0, x1] = notesX(box);
    rect = S('rect', { x: x0 - ROOM, y: box[1] - 50, width: x1 - x0 + 2 * ROOM, height: box[3] + 100 });
    rc = center(box);
    const m = S('clipPath', { id, clipPathUnits: 'userSpaceOnUse' });
    m.append(rect);
    defs = S('defs'); defs.append(m);
  }
  // put everything on the drawing now in the svg: the clip, the outgoing maps over the new one, all clipped to the window
  function install(next: MapLayers) {
    cur = next;
    svg.append(defs!);
    for (const o of out) {
      svg.append(o.defs, o.root);
      o.root.setAttribute('clip-path', `url(#${id})`);
    }
    for (const g of next.content) g.setAttribute('clip-path', `url(#${id})`);
    place();
  }
  // a map going out is a picture only: nothing in it takes a click, and it answers to none of the map's names
  // (a chord, a note), so whatever looks for the map's parts finds the new map's alone
  function inert(root: SVGGElement) {
    root.setAttribute('pointer-events', 'none'); root.setAttribute('aria-hidden', 'true');
    const h = root.querySelector<SVGGElement>('g.halo'); if (h) h.style.display = 'none';   // (one plane: the new map's)
    for (const el of root.querySelectorAll('[class], [data-n], [tabindex], [role]')) {
      el.removeAttribute('class'); el.removeAttribute('data-n'); el.removeAttribute('tabindex'); el.removeAttribute('role');
    }
    root.removeAttribute('class');
  }
  function place() {
    const [x, y] = at();
    rect?.setAttribute('transform', `translate(${x - rc[0]} ${y - rc[1]})`);
    for (const o of out) o.root.style.opacity = String(fadeOut(o.o0, e));
  }
  return {
    start(prev, prevBox, next, nextBox) {
      if (cur) {                                      // retarget: from where the window is, the maps as they are
        const here = at();
        // (the drawing shown till now lay under the outgoing ones, whole: it goes under them again, so the picture
        // does not change in this frame, and all of them fade from here)
        out = [{ root: prev.root, defs: prev.defs, o0: 1 }, ...out.map(o => ({ ...o, o0: fadeOut(o.o0, e) }))];
        // (keys picked in a quick run: two maps going out at most, the rest dropped, so the page stays small)
        for (const o of out.slice(2)) { o.root.remove(); o.defs.remove(); }
        out = out.slice(0, 2).filter(o => o.o0 > 0.02);
        for (const g of prev.content) g.removeAttribute('clip-path');
        from = here;
      } else { out = [{ root: prev.root, defs: prev.defs, o0: 1 }]; from = center(prevBox); }
      inert(prev.root);
      to = center(nextBox); e = 0;
      clip(nextBox); install(next);
    },
    redraw(next) { if (cur) install(next); },
    frame(p) { if (!cur) return; e = p; place(); },
    end() {
      if (!cur) return;
      for (const o of out) { o.root.remove(); o.defs.remove(); }
      for (const g of cur.content) g.removeAttribute('clip-path');
      defs?.remove(); out = []; cur = null; rect = null; defs = null; e = 0;
    },
    active: () => !!cur,
  };
}
