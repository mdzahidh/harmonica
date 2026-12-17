// What Part I's figures share: their controls (a play button, a two- or many-way switch, a stop button for a held
// tone, all drawn, at the app's sizes, with the pointer cursor), a readout, labels placed so none overlaps another,
// a pitch line on a log scale, a beat drawn as its swell, and the reader's wish for less motion.
import { H, S } from '../../view/svg';

/** the system asks for less motion: no animation, a still frame instead */
export const still = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** drawn icons, 16-unit box, in the text's color */
export const ICON = {
  play: 'M4.5 2.8 L13 8 L4.5 13.2 Z',
  stop: 'M3.5 3.5 H12.5 V12.5 H3.5 Z',
  reset: 'M3.2 8a4.8 4.8 0 1 0 1.5-3.5M3 2.5v3h3',
  right: 'M2.5 8h10M9 4.5 12.5 8 9 11.5',
  left: 'M13.5 8h-10M7 4.5 3.5 8 7 11.5',
  /** up the slant (a major 3rd) and down it: the map's ↗ at its true angle, about 70° */
  up: 'M5 13.5 9.6 2.8M5.6 5.4 9.6 2.8 11.6 6.6',
  down: 'M11 2.5 6.4 13.2M10.4 10.6 6.4 13.2 4.4 9.4',
  /** straight up and down: in the intervals table, the note is the root's harmonic n, or the root is the note's */
  rise: 'M8 13.5V2.8M4.5 6.3 8 2.8 11.5 6.3',
  fall: 'M8 2.5v10.7M4.5 9.7 8 13.2 11.5 9.7',
  minus: 'M3.5 8h9',
  plus: 'M3.5 8h9M8 3.5v9',
  x: 'M4 4l8 8M12 4l-8 8',
  drone: 'M2 8h2l1.5-4 2 8 2-8 2 8 1.5-4H15',
} as const;
const FILLED = new Set<string>([ICON.play, ICON.stop]);
export const icon = (d: string, size = 16) => {
  const s = S('svg', { viewBox: '0 0 16 16', width: size, height: size, 'aria-hidden': 'true', class: 'book-ic' });
  s.append(S('path', FILLED.has(d) ? { d, fill: 'currentColor' } : { d, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  return s;
};

/** a button with a drawn icon and a short word */
export function button(text: string, d: string | null, act: () => void, o: { label?: string; cls?: string } = {}) {
  const b = H('button', { type: 'button', class: 'book-btn' + (o.cls ? ` ${o.cls}` : ''), ...(o.label ? { 'aria-label': o.label, title: o.label } : {}) },
    ...(d ? [icon(d)] : []), ...(text ? [H('span', {}, text)] : []));
  b.addEventListener('click', act);
  return b;
}
/** a play button that turns into a stop while its sound lasts; `sync` redraws it from `on()` */
export function playButton(text: string, act: () => void, on: () => boolean, label?: string) {
  const b = button(text, ICON.play, act, { cls: 'book-btn-play', label });
  const sync = () => { const p = on(); b.setAttribute('aria-pressed', String(p)); b.querySelector('svg')!.replaceWith(icon(p ? ICON.stop : ICON.play)); };
  sync();
  return { el: b, sync };
}

/** a switch between a few choices, as one row of buttons (one pressed) */
export function choice<T extends string>(label: string, options: [T, string][], value: T, pick: (v: T) => void, show = false) {
  const g = H('div', { class: 'book-seg', role: 'group', 'aria-label': label });
  if (show) g.append(H('span', { class: 'book-seg-k', 'aria-hidden': 'true' }, label));
  const bs = options.map(([v, t]) => {
    const b = H('button', { type: 'button', 'data-v': v, 'aria-pressed': String(v === value) }, t);
    b.addEventListener('click', () => { set(v); pick(v); });
    return b;
  });
  const set = (v: T) => bs.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === v)));
  g.append(...bs);
  return { el: g, set };
}

/** a line of text that says what the figure shows now (read out to a screen reader as it changes) */
export const readout = () => H('p', { class: 'book-readout', 'aria-live': 'polite' });
/** the controls' row under (or over) a figure */
export const bar = (...kids: Node[]) => H('div', { class: 'book-figbar' }, ...kids);
/** a figure's frame: its drawing, its controls, its readout */
export const frame = (cls: string, ...kids: Node[]) => H('div', { class: `book-figbox ${cls}` }, ...kids);

/** a figure's drawing: an SVG of fixed proportions that the page scales, labeled for a screen reader */
export const svgBox = (w: number, h: number, label: string, cls = '') =>
  S('svg', { viewBox: `0 0 ${w} ${h}`, class: `book-figsvg ${cls}`.trim(), role: 'img', 'aria-label': label });

/** a text's width in the figure's units: about 0.58 of its size a character (the UI's sans) */
export const textW = (s: string, size: number) => [...s].length * size * 0.58;
/** place labels in lanes so that none overlaps another: each gets the first lane where it fits, or −1 (left out) */
export function lanes(items: { x: number; w: number }[], n: number, gap = 4): number[] {
  const ends: number[][] = Array.from({ length: n }, () => []);
  return items.map(it => {
    const a = it.x - it.w / 2 - gap, b = it.x + it.w / 2 + gap;
    for (let k = 0; k < n; k++) if (ends[k].every((_, i) => i % 2 || b <= ends[k][i] || a >= ends[k][i + 1])) { ends[k].push(a, b); return k; }
    return -1;
  });
}

/** a log-frequency axis from f0 to f1 across x0 … x1 */
export const logX = (f0: number, f1: number, x0: number, x1: number) => (f: number) => x0 + (Math.log2(f / f0) / Math.log2(f1 / f0)) * (x1 - x0);

/** a beat drawn as its swell: |cos(π·rate·t)| over `secs` seconds, across w, h tall, its middle at y */
export function swell(x: number, y: number, w: number, h: number, rate: number, secs: number) {
  const n = Math.max(40, Math.round(w)), top: string[] = [], bot: string[] = [];
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * secs, a = Math.abs(Math.cos(Math.PI * rate * t)) * h / 2, px = x + (i / n) * w;
    top.push(`${i ? 'L' : 'M'}${px.toFixed(1)} ${(y - a).toFixed(1)}`); bot.unshift(`L${px.toFixed(1)} ${(y + a).toFixed(1)}`);
  }
  return S('path', { d: top.join('') + bot.join('') + 'Z', class: 'book-swell' });
}

/** run f when the element has left the screen (a held tone stops then) */
export function whenHidden(el: Element, f: () => void): () => void {
  if (typeof IntersectionObserver !== 'function') return () => {};
  const io = new IntersectionObserver(es => { for (const e of es) if (!e.isIntersecting) f(); });
  io.observe(el);
  return () => io.disconnect();
}

/** keyboard: Enter or Space on an SVG element acts as a click */
export function pressable(el: SVGElement, label: string, act: () => void) {
  el.setAttribute('tabindex', '0'); el.setAttribute('role', 'button'); el.setAttribute('aria-label', label);
  el.classList.add('book-press');
  el.addEventListener('click', act);
  el.addEventListener('keydown', e => { const k = (e as KeyboardEvent).key; if (k === 'Enter' || k === ' ') { e.preventDefault(); act(); } });
}
