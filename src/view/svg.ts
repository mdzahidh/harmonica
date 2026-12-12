export const NS = 'http://www.w3.org/2000/svg';
/** home's color, one red everywhere: the star on the map's home chord and note, the neck's 1 and home (CSS --home) */
export const HOME = '#c53030';
type Attrs = Record<string, string | number>;

export function S<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Attrs = {}, text?: string): SVGElementTagNameMap[K] {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  if (text != null) e.textContent = text;
  return e;
}

export function H<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Attrs = {}, ...kids: (Node | string)[]): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) k === 'class' ? (e.className = String(v)) : e.setAttribute(k, String(v));
  e.append(...kids);
  return e;
}
