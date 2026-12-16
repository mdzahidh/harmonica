// The knowledge base: one article per term or idea, written in Markdown under src/kb/ and bundled at build time.
// The app keeps its own text short and links here ("More" in an ⓘ popup, a [[link]] inside an article). It opens
// as a drawer over the app, so a look-up never loses what is on screen: search on top, the articles by group on
// the left, the article on the right; links inside it keep a back history.
import { H, S, closeButton } from './svg';

import { ARTICLES, GROUPS, type Article } from './kbData';
import { chapter, chapterNo, entry, marksOf, readLink, storyOf, type Chapter, type Link, type Mark } from '../book/book';
import { CONTENTS, type Entry } from '../book/contents';
import { renderChapter, tag, type ChapterHooks, type Level } from '../book/render';
import { closeCard, termButton, type CardNav } from '../book/card';
import { SYMBOLS } from '../book/lookup';
import { isMuted, onMute, setMuted, stopAll } from '../book/sound';
export { ARTICLES, GROUPS, article, type Article } from './kbData';

// ---------------------------------------------------------------- Markdown, the small part we use
// blocks: ## headings, paragraphs, "- " and "1. " lists, | tables |; inline: **bold**, *italic*, `code`, and links,
// each with an optional |text: [[id]] or [[kb:id]] to an article, [[ch05]] to a chapter of the book, [[term:id]] to a
// term's card (the book's lookup)
function inline(s: string, go: (id: string) => void): Node[] {
  const out: Node[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|`(.+?)`|\[\[([\w:-]+)(?:\|(.+?))?\]\]/g;
  let at = 0, m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index > at) out.push(document.createTextNode(s.slice(at, m.index)));
    if (m[1] != null) out.push(H('b', {}, ...inline(m[1], go)));
    else if (m[2] != null) out.push(H('i', {}, ...inline(m[2], go)));
    else if (m[3] != null) out.push(H('code', {}, m[3]));
    else out.push(link(readLink(m[4]), m[5], go));
    at = re.lastIndex;
  }
  if (at < s.length) out.push(document.createTextNode(s.slice(at)));
  return out;
}
/** a link: a chapter not yet written, or an article not there, is its text alone */
function link(l: Link, text: string | undefined, go: (id: string) => void): Node {
  if (l.to === 'term') return termButton(l.id, text, cardNav);
  if (l.to === 'chapter') {
    const c = chapter(l.id), name = text ?? `${chapterNo({ id: l.id })}, ${c?.title ?? entry(l.id)?.title ?? l.id}`;
    if (!c) return document.createTextNode(name);
    const a = H('a', { href: `?kb=${BOOK}${c.id}`, class: 'kb-link', title: c.question }, name);
    a.addEventListener('click', e => { e.preventDefault(); open(BOOK + c.id); });
    return a;
  }
  const a = ARTICLES.get(l.id);
  if (!a) return document.createTextNode(text ?? l.id);
  const el = H('a', { href: `?kb=${l.id}`, class: 'kb-link', title: a.summary }, text ?? a.title);
  el.addEventListener('click', e => { e.preventDefault(); go(l.id); });
  return el;
}
const cardNav: CardNav = { markdown: t => markdown(t), chapter: id => open(BOOK + id), article: id => open(id), here: () => chapterAt(current)?.id ?? '' };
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
    if (lines.every(l => /^\d+\.\s/.test(l))) { out.push(H('ol', {}, ...lines.map(l => H('li', {}, ...inline(l.replace(/^\d+\.\s+/, ''), go))))); continue; }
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
/** a speaker, drawn; muted, crossed out */
const speaker = (muted: boolean) => svgIcon('M2.5 6H5l3.5-3v10L5 10H2.5z' + (muted ? 'M11 6l4 4M15 6l-4 4' : 'M11 5.5c1.2 1.4 1.2 3.6 0 5M13 3.8c2.1 2.4 2.1 6 0 8.4'), 20);
/** the book's one mute, in the same place on every chapter page */
const muteBtn = H('button', { type: 'button', class: 'kb-icon kb-mute', hidden: '' });
const syncMute = (m: boolean) => { muteBtn.replaceChildren(speaker(m)); muteBtn.setAttribute('aria-pressed', String(m));
  muteBtn.setAttribute('aria-label', m ? 'Sound off: turn the book’s sound on' : 'Sound on: mute the book'); muteBtn.title = m ? 'Sound off (click to turn on)' : 'Sound on (click to mute)'; };
syncMute(isMuted()); onMute(syncMute);
muteBtn.addEventListener('click', () => setMuted(!isMuted()));
const list = H('nav', { class: 'kb-list', 'aria-label': 'Articles' });
const page = H('article', { class: 'kb-page' });
const drawer = H('aside', { class: 'kb', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Knowledge base', hidden: '' },
  H('div', { class: 'kb-head' }, backBtn, H('span', { class: 'kb-brand' }, bookIcon(20), 'Knowledge base'), search, muteBtn, closeBtn),
  H('div', { class: 'kb-main' }, list, page));
const scrim = H('div', { class: 'kb-scrim', hidden: '' });
document.body.append(scrim, drawer);

let history: string[] = [], current = '', opener: Element | null = null;
export const kbOpen = () => !drawer.hidden;

/** what the book needs from the app: the level, and a way to close the book on the app in a given state */
let bookHooks: { level: () => Level; show: ChapterHooks['show'] } = { level: () => 'intermediate', show: () => {} };
export const setBook = (h: typeof bookHooks) => { bookHooks = h; };
/** a chapter's address in the drawer's history and in ?kb=: "book:ch01" */
const BOOK = 'book:';
const chapterAt = (id?: string) => (id?.startsWith(BOOK) ? chapter(id.slice(BOOK.length)) : undefined);
/** the lookup's second door, "Reading the symbols": book:symbols */
const SYMBOLS_AT = BOOK + 'symbols';
/** the chapter on the page stops its sound and motion when the page changes */
let leave = () => {};

/** open the knowledge base at an article (none, or one not there: its start page, with the index) */
export function open(id?: string, push = true) {
  const fresh = drawer.hidden;
  if (fresh) { opener = document.activeElement; history = []; current = START; }
  const sym = id === SYMBOLS_AT && SYMBOLS ? SYMBOLS_AT : null;
  const c = chapterAt(id), a = (!c && id && ARTICLES.get(id)) || null, next = c ? BOOK + c.id : a ? a.id : sym ?? START;
  if (push && !fresh && current !== next) history.push(current);
  current = next;
  drawer.hidden = false; scrim.hidden = false;
  document.documentElement.classList.add('kb-on');
  leave(); leave = () => {}; closeCard();
  drawList(); if (c) drawChapter(c); else if (a) drawPage(a); else if (sym) drawSymbols(); else drawStart();
  muteBtn.hidden = !c;
  backBtn.hidden = !history.length;
  page.scrollTop = 0;
  (drawer.querySelector('.kb-page h2') as HTMLElement | null)?.focus({ preventScroll: true });
}
export function close() {
  leave(); leave = () => {}; stopAll(); closeCard();
  drawer.hidden = true; scrim.hidden = true;
  document.documentElement.classList.remove('kb-on');
  (opener as HTMLElement | null)?.focus?.();
}
backBtn.addEventListener('click', () => { const id = history.pop(); if (id !== undefined) open(id, false); });
closeBtn.addEventListener('click', close);
scrim.addEventListener('click', close);
// (Esc closes a term's card first, then the drawer)
document.addEventListener('keydown', e => { if (e.key === 'Escape' && kbOpen()) { e.stopImmediatePropagation(); if (!closeCard()) close(); } }, true);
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
  const symbols = SYMBOLS && (() => { const b = H('button', { type: 'button', class: 'kb-start-item', 'data-symbols': '' }, H('b', {}, SYMBOLS.title),
    H('span', {}, 'The marks on the page, found by how they look: on a note, a chord, a numeral, the map, the neck.'));
    b.addEventListener('click', () => open(SYMBOLS_AT)); return b; })();
  page.replaceChildren(
    H('h2', { tabindex: '-1' }, 'Start here'),
    H('h3', {}, 'The book'), contents(), H('h3', {}, 'The reference'),
    H('p', { class: 'kb-summary' }, 'The terms and ideas the app uses, a page each. Pick one from the list or search for it, or begin here:'),
    H('div', { class: 'kb-start' }, ...first.map(row), ...(symbols ? [symbols] : [])));
}
/** the book's contents (decision 35): its parts and every chapter planned, each with its question; a chapter written
 *  opens, one still to come is listed quietly; the marks say which levels' sections a chapter holds */
function contents() {
  const row = (e: Entry) => {
    const c = chapter(e.id), marks = c ? [...marksOf(c)].filter((m): m is Exclude<Mark, 'math'> => m !== 'math') : [];
    const no = e.no, q = c?.question ?? e.question;
    const kids = [H('span', { class: 'book-toc-no' }, no), H('span', { class: 'book-toc-main' },
      H('span', { class: 'book-toc-title' }, H('b', {}, c?.title ?? e.title), ...(['intermediate', 'advanced'] as const).filter(m => marks.includes(m)).map(tag)),
      ...(q ? [H('span', { class: 'book-toc-q' }, q)] : []))];
    if (!c) return H('li', { class: 'book-toc-row unwritten', 'data-chapter': e.id, title: 'Still to be written' }, ...kids);
    if (c.draft) kids[1].firstElementChild!.append(H('span', { class: 'book-tag', 'data-mark': 'draft' }, 'Draft'));   // (development only)
    const b = H('button', { type: 'button', class: 'book-toc-row', 'data-chapter': e.id }, ...kids);
    b.addEventListener('click', () => open(BOOK + e.id));
    return H('li', {}, b);
  };
  return H('div', { class: 'book-toc' }, ...CONTENTS.map(p => H('section', { class: 'book-toc-part' },
    H('h4', {}, `Part ${p.no} · ${p.title}`), H('ol', {}, ...p.chapters.map(row)))));
}
/** "Reading the symbols" (decision 34): the lookup's second door, src/book/symbols.md */
function drawSymbols() {
  const s = SYMBOLS!;
  page.replaceChildren(
    H('p', { class: 'kb-group-name' }, 'The lookup'),
    H('h2', { tabindex: '-1' }, s.title),
    ...markdown(s.intro),
    ...s.groups.flatMap(g => [H('h3', {}, g.title), H('dl', { class: 'book-symbols' }, ...g.entries.flatMap(x => [
      H('dt', { id: `sym-${x.id}`, 'data-term': x.id }, x.symbol), H('dd', {}, ...markdown(x.body))]))]));
}
function drawChapter(c: Chapter) {
  leave = renderChapter(page, c, { markdown: t => markdown(t, id => open(id)), level: bookHooks.level(), go: id => open(BOOK + id),
    show: (view, key, chord) => { close(); bookHooks.show(view, key, chord); } });
}
/** an entry whose story a chapter tells ends with one line that leads to it */
function story(a: Article): Node[] {
  const c = storyOf(a.id);
  if (!c) return [];
  const l = H('a', { href: `?kb=${BOOK}${c.id}`, class: 'kb-link' }, `${chapterNo(c)}, ${c.title}`);
  l.addEventListener('click', e => { e.preventDefault(); open(BOOK + c.id); });
  return [H('p', { class: 'kb-story' }, H('b', {}, 'The story: '), l)];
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
    ...story(a),
    ...(see.length ? [H('div', { class: 'kb-see' }, H('h4', {}, 'See also'), H('div', {}, ...see.map(seeBtn)))] : []));
}
