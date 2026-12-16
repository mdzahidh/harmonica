// A play button's own drawing, for a sound of several voices (Chapters 2 to 8): time across, pitch up (log), each
// voice a bar for as long as it sounds (a glide slopes), each step's beat drawn as its swell at the true rate under
// it, and the step sounding now lit, its label read under the strip. Drawn from the same steps the sound plays.
import { H, S } from '../../view/svg';
import type { ListenId } from '../book';
import { length, voicesOf, type Step } from '../listen';
import { still, swell } from './kit';
import type { BookState } from './state';

const W = 640, HT = 70, X0 = 4, X1 = 636, Y0 = 8, Y1 = 50;

export function listenStrip(st: BookState, id: ListenId, steps: Step[]): HTMLElement {
  const total = length(steps), fs = steps.flatMap(s => voicesOf(s).flatMap(v => [v.f, v.to ?? v.f]));
  const lo = Math.log2(Math.min(...fs)) - 0.15, hi = Math.log2(Math.max(...fs)) + 0.15, span = Math.max(hi - lo, 0.6);
  const X = (t: number) => X0 + (t / total) * (X1 - X0), Y = (f: number) => Y1 - ((Math.log2(f) - lo) / span) * (Y1 - Y0);
  const svg = S('svg', { viewBox: `0 0 ${W} ${HT}`, class: 'book-strip', 'aria-hidden': 'true' });
  const cols: SVGGElement[] = [];
  let t0 = 0;
  for (const s of steps) {
    const g = S('g', { class: 'book-step' });
    g.append(S('rect', { x: X(t0) + 1, y: 2, width: Math.max(1, X(t0 + s.dur) - X(t0) - 2), height: HT - 4, rx: 4, class: 'book-stepbg' }));
    for (const v of voicesOf(s)) {
      const a = X(t0 + (v.at ?? 0)) + 3, b = X(t0 + (v.until ?? s.dur)) - 3;
      // (a late glide, the curl: level, then the rise, then held)
      if (v.bend && v.to !== undefined) { const b0 = X(t0 + (v.at ?? 0) + v.bend.at), b1 = X(t0 + (v.at ?? 0) + v.bend.at + v.bend.dur);
        g.append(S('path', { d: `M${a} ${Y(v.f)}L${b0} ${Y(v.f)}L${b1} ${Y(v.to)}L${b} ${Y(v.to)}`, class: 'book-vbar', fill: 'none' })); }
      else g.append(S('line', { x1: a, y1: Y(v.f), x2: b, y2: Y(v.to ?? v.f), class: 'book-vbar' }));
    }
    if (s.beat) g.append(swell(X(t0) + 4, HT - 9, X(t0 + s.dur) - X(t0) - 8, 8, s.beat, s.dur));
    svg.append(g); cols.push(g);
    t0 += s.dur;
  }
  const cursor = S('line', { x1: X0, y1: 2, x2: X0, y2: HT - 2, class: 'book-cursor' });
  svg.append(cursor);
  const say = H('p', { class: 'book-steplabel', 'aria-live': 'polite' });
  const rest = steps.map(s => s.label).filter(Boolean);
  const box = H('div', { class: 'book-stripbox', 'data-strip': id }, svg, say);
  const draw = (now: number) => {
    const s = st.event?.listen === id ? st.now(now) : null;
    cols.forEach((c, i) => c.classList.toggle('now', !!s && s.i === i));
    cursor.style.display = s && !still() ? '' : 'none';
    if (s) { const x = X(Math.min(total, s.t)).toFixed(1); cursor.setAttribute('x1', x); cursor.setAttribute('x2', x); }
    const text = s ? s.step.label ?? '' : rest.length > 3 ? `${rest[0]} … ${rest[rest.length - 1]}` : rest.join(' · ');
    if (say.textContent !== text) say.textContent = text;
  };
  st.add({ el: box, draw });
  return box;
}
