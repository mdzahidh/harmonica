// The app's way into the book (F47). The main screen needs only this: a term linked to its article, the book's icon,
// and "open the book here". The book itself (its chapters, figures, sound and reader: kb.ts and src/book/) is a
// chunk of its own. It starts loading in the background once the map is drawn, so it never holds up the first view;
// a click that comes before it has arrived shows a spinner until it has. What the app registers for the book (its
// live widgets, the facts about the screen, the level and "show me") is kept here and handed over when it arrives.
import { H, S } from './svg';
import { ARTICLES } from './kbData';
import type { ChapterHooks, Level } from '../book/render';

export { ARTICLES, GROUPS, article, type Article } from './kbData';

type Book = typeof import('./kb');
let book: Book | null = null, loading: Promise<Book> | null = null;
const widgets: [string, (el: HTMLElement) => void][] = [];
let facts: ((id: string) => string) | null = null;
let hooks: { level: () => Level; show: ChapterHooks['show'] } | null = null;
let float: (() => DOMRect | null) | null = null, panelBox: (() => DOMRect | null) | null = null;

/** load the book once (the background preload and a first click share one load) */
export function loadBook(): Promise<Book> {
  loading ??= import('./kb').then(m => {
    for (const [n, d] of widgets) m.setWidget(n, d);
    if (facts) m.setFacts(facts);
    if (hooks) m.setBook(hooks);
    if (float) m.setFloat(float);
    if (panelBox) m.setPanelBox(panelBox);
    book = m;
    return m;
  });
  return loading;
}
/** start loading the book when the browser is idle (after the first view is drawn) */
export function preloadBook() {
  const go = () => { loadBook().catch(() => { loading = null; }); };
  const idle = (window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => void }).requestIdleCallback;
  if (idle) idle(go, { timeout: 2000 }); else setTimeout(go, 300);
}

export const setWidget = (name: string, draw: (el: HTMLElement) => void) => { widgets.push([name, draw]); book?.setWidget(name, draw); };
export const setFacts = (f: (id: string) => string) => { facts = f; book?.setFacts(f); };
export const setBook = (h: { level: () => Level; show: ChapterHooks['show'] }) => { hooks = h; book?.setBook(h); };
/** where the book floats on a wide screen: the map's box (F62), or null for the full drawer */
export const setFloat = (f: () => DOMRect | null) => { float = f; book?.setFloat(f); };
/** where a pinned book goes where there is no room for its column (a laptop, F62): the right panel's box, under its tabs */
export const setPanelBox = (f: () => DOMRect | null) => { panelBox = f; book?.setPanelBox(f); };

// the spinner while the book arrives (one spinning ring with a short label: the app's busy sign)
let wait: HTMLElement | null = null;
function busy(on: boolean) {
  if (on && !wait) {
    wait = H('div', { class: 'busy busy-over', role: 'status', 'aria-live': 'polite' }, H('span', { class: 'spin', 'aria-hidden': 'true' }), 'Opening the book…');
    document.body.append(wait);
  } else if (!on && wait) { wait.remove(); wait = null; }
}
/** open the book at an address or an article; before the book has arrived, a spinner shows until it has */
/** open the book floating beside the app (F62: the map's book icon) */
export function openFloating(id?: string) {
  if (book) { book.openFloating(id); return; }
  busy(true);
  loadBook().then(m => { busy(false); m.openFloating(id); }, () => { busy(false); loading = null; });
}
/** close the book (the map's book icon, a second click) */
export const closeBook = () => { book?.close(); };
export function open(id?: string) {
  if (book) { book.open(id); return; }
  busy(true);
  loadBook().then(m => { busy(false); m.open(id); }, () => {
    busy(false); loading = null;
    wait = H('div', { class: 'busy busy-over', role: 'alert' }, 'The book could not be loaded. Check the connection and try again.');
    document.body.append(wait); setTimeout(() => busy(false), 4000);
  });
}

export const svgIcon = (d: string, size = 18) => {
  const s = S('svg', { viewBox: '0 0 16 16', width: size, height: size, 'aria-hidden': 'true' });
  s.append(S('path', { d, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  return s;
};
/** a closed book: its cover, its spine's band at the foot and a title line, in the text color */
export const closedBookIcon = (size = 18) => svgIcon('M3.5 3.5a1.2 1.2 0 0 1 1.2-1.2h7.8v9.4H4.7a1.2 1.2 0 0 0-1.2 1.2zM3.5 12.9a1.2 1.2 0 0 0 1.2 1.2h7.8v-2.4M6.4 5.4h3.6', size);
/** an open book, in the text color */
export const bookIcon = (size = 18) => svgIcon('M8 4.2C6.6 3 4.4 2.6 1.8 2.8v9.6c2.6-.2 4.8.2 6.2 1.4 1.4-1.2 3.6-1.6 6.2-1.4V2.8C11.6 2.6 9.4 3 8 4.2zM8 4.2v9.6', size);

/** a term in the app's text, linked to its article: a click opens the book where it is told */
export function term(id: string, text?: string) {
  const a = ARTICLES.get(id);
  const b = H('button', { type: 'button', class: 'kb-term', 'data-kb': id, title: a ? `${a.title}: ${a.summary}` : '' }, text ?? a?.title ?? id);
  b.addEventListener('click', e => { e.stopPropagation(); open(id); });
  return b;
}
