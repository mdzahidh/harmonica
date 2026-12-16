// A play button's own drawing where a strip of bars would not say it (Part II): Breakout A's twelve 5ths drawn as
// thirteen marks round a ring, the note sounding lit, the thirteenth landing on the first. Drawn from the same steps
// the sound plays; any other sound keeps the strip (strip.ts).
import { H, S } from '../../view/svg';
import type { ListenId } from '../book';
import type { Step } from '../listen';
import type { BookState } from './state';

const R = 62, CX = 320, CY = 92;
/** the ring's marks: each step's note, at its place on the circle of 5ths (C at the top, a 5th clockwise each step) */
export function ringMarks(steps: Step[]) {
  const c0 = steps[0].voices![0].f;
  return steps.map((s, i) => {
    const f = s.voices![0].f, k = Math.round(12 * Math.log2(f / c0)), pos = (((k * 7) % 12) + 12) % 12;
    const a = (pos / 12) * 2 * Math.PI - Math.PI / 2;
    return { i, pos, x: CX + R * Math.cos(a), y: CY + R * Math.sin(a), name: (s.label ?? '').split(':')[0] };
  });
}

export function stripFor(st: BookState, id: ListenId, steps: Step[]): HTMLElement | null {
  if (id !== 'around-the-circle') return null;
  const svg = S('svg', { viewBox: '120 0 400 184', class: 'book-strip book-ring-strip', 'aria-hidden': 'true' });
  svg.append(S('circle', { cx: CX, cy: CY, r: R, class: 'book-ringline' }));
  const marks = ringMarks(steps.slice(0, 13)), dots: SVGElement[] = [];
  for (const m of marks.slice(0, 12)) {
    const out = 1 + 20 / R;
    svg.append(S('text', { x: CX + (m.x - CX) * out, y: CY + (m.y - CY) * out + 4.5, 'text-anchor': 'middle', class: 'book-small' }, m.name.replace(/\d$/, '')));
  }
  for (const m of marks) { const d = S('circle', { cx: m.x, cy: m.y, r: m.i === 12 ? 9 : 6, class: 'book-ringdot' + (m.i === 12 ? ' back' : '') }); dots.push(d); svg.append(d); }
  const say = H('p', { class: 'book-steplabel', 'aria-live': 'polite' });
  const box = H('div', { class: 'book-stripbox', 'data-strip': id }, svg, say);
  const draw = (now: number) => {
    const s = st.event?.listen === id ? st.now(now) : null;
    dots.forEach((d, i) => d.classList.toggle('now', !!s && (s.i === i || (s.i === 13 && (i === 0 || i === 12)))));
    dots.forEach((d, i) => d.classList.toggle('done', !!s && i < s.i));
    const text = s ? s.step.label ?? '' : 'C, G, D … F, C: thirteen notes, twelve 5ths';
    if (say.textContent !== text) say.textContent = text;
  };
  st.add({ el: box, draw });
  return box;
}
