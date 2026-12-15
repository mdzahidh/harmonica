export const NS = 'http://www.w3.org/2000/svg';
/** home's color, one red everywhere: the star on the map's home chord and note, the neck's 1 and home (CSS --home) */
export const HOME = '#c53030';
type Attrs = Record<string, string | number>;

/** a design token's value in the theme shown ('var(--map-ink)' → '#111827'), read once and kept until the theme
 *  changes (forgetTokens) */
const tokens = new Map<string, string>();
export function token(v: string): string {
  let t = tokens.get(v);
  if (t === undefined) {
    const name = v.slice(4, -1).trim();
    t = getComputedStyle(document.documentElement).getPropertyValue(name).trim() || v;
    tokens.set(v, t);
  }
  return t;
}
export const forgetTokens = () => tokens.clear();

export function S<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Attrs = {}, text?: string): SVGElementTagNameMap[K] {
  const e = document.createElementNS(NS, tag);
  // (a theme's token, var(--map-ink), is resolved to its value once per theme: SVG presentation attributes take no
  // var(), and a style per element slowed the map's redraw; F15)
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, typeof v === 'string' && v.startsWith('var(') ? token(v) : String(v));
  if (text != null) e.textContent = text;
  return e;
}

export function H<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Attrs = {}, ...kids: (Node | string)[]): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) k === 'class' ? (e.className = String(v)) : e.setAttribute(k, String(v));
  e.append(...kids);
  return e;
}

/** the warning mark (a triangle with "!"), drawn in the text's colour: a chord or note outside the key */
export const warnIcon = (size = 15) => {
  const s = S('svg', { viewBox: '0 0 16 16', width: size, height: size, 'aria-hidden': 'true' });
  s.append(S('path', { d: 'M8 1.8 L15 14.2 H1 Z', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.6, 'stroke-linejoin': 'round' }),
    S('path', { d: 'M8 6.2 V9.6 M8 11.9 V12', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round' }));
  return s;
};
