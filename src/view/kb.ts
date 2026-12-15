// The knowledge base: one article per term or idea, written in Markdown under src/kb/ and bundled at build time.
// The app keeps its own text short and links here ("More" in an ⓘ popup, a [[link]] inside an article). It opens
// as a drawer over the app, so a look-up never loses what is on screen: search on top, the articles by group on
// the left, the article on the right; links inside it keep a back history.
import { H, S, closeButton } from './svg';

import { ARTICLES, GROUPS, type Article } from './kbData';
export { ARTICLES, GROUPS, article, type Article } from './kbData';

// ---------------------------------------------------------------- Markdown, the small part we use
// blocks: ## headings, paragraphs, "- " lists, | tables |; inline: **bold**, *italic*, `code`, [[id]] and
// [[id|text]] links to other articles
function inline(s: string, go: (id: string) => void): Node[] {
  const out: Node[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|`(.+?)`|\[\[([\w-]+)(?:\|(.+?))?\]\]/g;
  let at = 0, m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index > at) out.push(document.createTextNode(s.slice(at, m.index)));
    if (m[1] != null) out.push(H('b', {}, ...inline(m[1], go)));
    else if (m[2] != null) out.push(H('i', {}, ...inline(m[2], go)));
    else if (m[3] != null) out.push(H('code', {}, m[3]));
    else {
      const id = m[4], a = ARTICLES.get(id), text = m[5] ?? a?.title ?? id;
      if (a) {
        const l = H('a', { href: `?kb=${id}`, class: 'kb-link', title: a.summary }, text);
        l.addEventListener('click', e => { e.preventDefault(); go(id); });
        out.push(l);
      } else out.push(document.createTextNode(text));
    }
    at = re.lastIndex;
  }
  if (at < s.length) out.push(document.createTextNode(s.slice(at)));
  return out;
}
// a block {{name}}: a live piece of the app, drawn for what is on screen (the Key basics for the home key)
const widgets = new Map<string, (el: HTMLElement) => void>();
export const setWidget = (name: string, draw: (el: HTMLElement) => void) => { widgets.set(name, draw); };
export function markdown(text: string, go: (id: string) => void = open): Node[] {
  const out: Node[] = [];
  for (const block of text.split(/\n\s*\n/)) {
    const lines = block.split('\n').filter(l => l.trim());
    if (!lines.length) continue;
    const w = lines.length === 1 && lines[0].trim().match(/^\{\{(\w+)\}\}$/);
    if (w) { const el = H('div', { class: 'kb-widget' }); widgets.get(w[1])?.(el); out.push(el); continue; }
    const h = lines[0].match(/^(#{2,3})\s+(.*)$/);
    if (h && lines.length === 1) { out.push(H(h[1].length === 2 ? 'h3' : 'h4', {}, ...inline(h[2], go))); continue; }
    if (lines.every(l => l.startsWith('- '))) { out.push(H('ul', {}, ...lines.map(l => H('li', {}, ...inline(l.slice(2), go))))); continue; }
    if (lines.every(l => l.trim().startsWith('|'))) {
      const cells = (l: string) => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      const rows = lines.filter(l => !/^\|?\s*:?-{2,}/.test(l.trim().replace(/^\|/, '')));
      const [head, ...rest] = rows;
      out.push(H('div', { class: 'kb-table' }, H('table', {},
        H('thead', {}, H('tr', {}, ...cells(head).map(c => H('th', {}, ...inline(c, go))))),
        H('tbody', {}, ...rest.map(r => H('tr', {}, ...cells(r).map(c => H('td', {}, ...inline(c, go)))))))));
      continue;
    }
    out.push(H('p', {}, ...inline(lines.join(' '), go)));
  }
  return out;
}

// ---------------------------------------------------------------- the drawer
const svgIcon = (d: string, size = 18) => {
  const s = S('svg', { viewBox: '0 0 16 16', width: size, height: size, 'aria-hidden': 'true' });
  s.append(S('path', { d, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  return s;
};
/** an open book, in the text color */
export const bookIcon = (size = 18) => svgIcon('M8 4.2C6.6 3 4.4 2.6 1.8 2.8v9.6c2.6-.2 4.8.2 6.2 1.4 1.4-1.2 3.6-1.6 6.2-1.4V2.8C11.6 2.6 9.4 3 8 4.2zM8 4.2v9.6', size);

/** a term in the app's text, linked to its article: a click opens the knowledge base there */
export function term(id: string, text?: string) {
  const a = ARTICLES.get(id);
  const b = H('button', { type: 'button', class: 'kb-term', title: a ? `${a.title}: ${a.summary}` : '' }, text ?? a?.title ?? id);
  b.addEventListener('click', e => { e.stopPropagation(); open(id); });
  return b;
}

/** live context for an article: a sentence about what is on screen (the home key, the chord selected) */
let factFor: (id: string) => string = () => '';
export const setFacts = (f: (id: string) => string) => { factFor = f; };

const search = H('input', { type: 'search', class: 'kb-search', placeholder: 'Search the knowledge base', 'aria-label': 'Search the knowledge base' }) as HTMLInputElement;
const backBtn = H('button', { type: 'button', class: 'kb-icon', 'aria-label': 'Back', title: 'Back' }, svgIcon('M10 3 L5 8 L10 13'));
const closeBtn = closeButton('Close the knowledge base', 'Close (Esc)');
const list = H('nav', { class: 'kb-list', 'aria-label': 'Articles' });
const page = H('article', { class: 'kb-page' });
const drawer = H('aside', { class: 'kb', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Knowledge base', hidden: '' },
  H('div', { class: 'kb-head' }, backBtn, H('span', { class: 'kb-brand' }, bookIcon(20), 'Knowledge base'), search, closeBtn),
  H('div', { class: 'kb-main' }, list, page));
const scrim = H('div', { class: 'kb-scrim', hidden: '' });
document.body.append(scrim, drawer);

let history: string[] = [], current = '', opener: Element | null = null;
export const kbOpen = () => !drawer.hidden;

/** open the knowledge base at an article (none, or one not there: its start page, with the index) */
export function open(id?: string, push = true) {
  const fresh = drawer.hidden;
  if (fresh) { opener = document.activeElement; history = []; current = START; }
  const a = (id && ARTICLES.get(id)) || null, next = a ? a.id : START;
  if (push && !fresh && current !== next) history.push(current);
  current = next;
  drawer.hidden = false; scrim.hidden = false;
  document.documentElement.classList.add('kb-on');
  drawList(); if (a) drawPage(a); else drawStart();
  backBtn.hidden = !history.length;
  page.scrollTop = 0;
  (drawer.querySelector('.kb-page h2') as HTMLElement | null)?.focus({ preventScroll: true });
}
export function close() {
  drawer.hidden = true; scrim.hidden = true;
  document.documentElement.classList.remove('kb-on');
  (opener as HTMLElement | null)?.focus?.();
}
backBtn.addEventListener('click', () => { const id = history.pop(); if (id !== undefined) open(id, false); });
closeBtn.addEventListener('click', close);
scrim.addEventListener('click', close);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && kbOpen()) { e.stopImmediatePropagation(); close(); } }, true);
search.addEventListener('input', () => drawList());
search.addEventListener('keydown', e => {   // Enter opens the first match
  if (e.key !== 'Enter') return;
  const first = list.querySelector('button') as HTMLButtonElement | null;
  first?.click();
});

const ordered = () => [...ARTICLES.values()].sort((a, b) => (GROUPS.indexOf(a.group) + 1 || 99) - (GROUPS.indexOf(b.group) + 1 || 99) || a.order - b.order || a.title.localeCompare(b.title));
/** a search's matches: title first, then summary, then text */
function matches(q: string) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const score = (a: Article) => {
    const t = a.title.toLowerCase(), s = a.summary.toLowerCase(), b = a.body.toLowerCase();
    let n = 0;
    for (const w of words) { const k = t.includes(w) ? 3 : s.includes(w) ? 2 : b.includes(w) ? 1 : 0; if (!k) return 0; n += k; }
    return n;
  };
  return ordered().map(a => [a, score(a)] as const).filter(([, n]) => n > 0).sort((x, y) => y[1] - x[1]).map(([a]) => a);
}
function item(a: Article) {
  const b = H('button', { type: 'button', class: 'kb-item', 'aria-current': String(a.id === current) }, a.title);
  b.title = a.summary;
  b.addEventListener('click', () => open(a.id));
  return b;
}
function drawList() {
  const q = search.value.trim();
  if (q) {
    const found = matches(q);
    list.replaceChildren(...(found.length ? found.map(item) : [H('p', { class: 'kb-none' }, 'Nothing found.')]));
    return;
  }
  const groups = [...new Set(ordered().map(a => a.group))];
  list.replaceChildren(...groups.map(g => H('div', { class: 'kb-group' }, H('h4', {}, g), ...ordered().filter(a => a.group === g).map(item))));
}
/** the start page (RR6.5): what the knowledge base is, and three places to begin; the list beside it has the rest */
const START = '', FIRST = ['readingMap', 'keyBasics', 'bluesBasics'];
/** a summary without its opening "Title:" (the title is beside it) */
const lead = (t: string) => { const s = t.replace(/^[^:]{1,40}:\s*/, ''); return s.charAt(0).toUpperCase() + s.slice(1); };
function drawStart() {
  const first = FIRST.map(id => ARTICLES.get(id)).filter((x): x is Article => !!x);
  const row = (a: Article) => { const b = H('button', { type: 'button', class: 'kb-start-item' }, H('b', {}, a.title), H('span', {}, lead(a.summary)));
    b.addEventListener('click', () => open(a.id)); return b; };
  page.replaceChildren(
    H('h2', { tabindex: '-1' }, 'Start here'),
    H('p', { class: 'kb-summary' }, 'Every term and idea the app uses, one page each. Pick one from the list or search for it, or begin here:'),
    H('div', { class: 'kb-start' }, ...first.map(row)));
}
function drawPage(a: Article) {
  const fact = factFor(a.id);
  const see = a.see.map(id => ARTICLES.get(id)).filter((x): x is Article => !!x);
  const seeBtn = (s: Article) => { const b = H('button', { type: 'button', class: 'kb-chip', title: s.summary }, s.title); b.addEventListener('click', () => open(s.id)); return b; };
  page.replaceChildren(
    H('p', { class: 'kb-group-name' }, a.group),
    H('h2', { tabindex: '-1' }, a.title),
    H('p', { class: 'kb-summary' }, a.summary),
    ...(fact ? [H('div', { class: 'kb-fact' }, H('b', {}, 'Here: '), fact)] : []),
    ...markdown(a.body, id => open(id)),
    ...(see.length ? [H('div', { class: 'kb-see' }, H('h4', {}, 'See also'), H('div', {}, ...see.map(seeBtn)))] : []));
}
