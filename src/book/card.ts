// A term's card (decision 34: "a chapter links down"): a [[term:id]] in the book opens a small card in place, over the
// page, so the reader does not lose the thread: the term, its definition, the chapter that teaches it and, for an
// article, the way to the full entry. One card at a time; a click elsewhere, ✕ or Esc closes it.
import { H, closeButton } from '../view/svg';
import { chapterNo, storyOf } from './book';
import { term as lookup } from './lookup';

export interface CardNav {
  markdown(text: string): Node[];
  chapter(id: string): void;
  article(id: string): void;
  /** the chapter on the page (its own terms do not link back to it) */
  here(): string;
}
let open: { el: HTMLElement; anchor: HTMLElement } | null = null;

/** close the card, if one is open; true if one was */
export function closeCard(): boolean {
  if (!open) return false;
  const { el, anchor } = open; open = null;
  el.remove(); anchor.setAttribute('aria-expanded', 'false');
  return true;
}
document.addEventListener('pointerdown', e => { if (open && !open.el.contains(e.target as Node) && e.target !== open.anchor) closeCard(); }, true);

/** a term in the book's text: a button that opens its card (or plain text, if no entry has it) */
export function termButton(id: string, text: string | undefined, nav: CardNav): Node {
  const t = lookup(id);
  if (!t) return document.createTextNode(text ?? id);
  const b = H('button', { type: 'button', class: 'book-term', 'data-term': id, 'aria-expanded': 'false', 'aria-haspopup': 'dialog' }, text ?? t.title);
  b.addEventListener('click', e => { e.stopPropagation(); const was = open?.anchor === b; closeCard(); if (!was) showCard(b, id, nav); });
  return b;
}

function showCard(anchor: HTMLElement, id: string, nav: CardNav) {
  const t = lookup(id)!, page = anchor.closest('.kb-page') as HTMLElement | null;
  if (!page) return;
  const link = (label: string, go: () => void) => { const a = H('a', { href: '#', class: 'kb-link' }, label); a.addEventListener('click', e => { e.preventDefault(); closeCard(); go(); }); return a; };
  const foot: Node[] = [];
  if (t.taught && t.taught.id !== nav.here()) foot.push(H('span', {}, 'Taught in ', link(`${chapterNo(t.taught)}, ${t.taught.title}`, () => nav.chapter(t.taught!.id))));
  // (decision 39: an article a chapter absorbs is read there; one no chapter absorbs, in its own entry)
  if (t.from === 'article') foot.push(link(storyOf(id) ? 'Read it in the book' : 'The full entry', () => nav.article(id)));
  const x = closeButton('Close', 'Close (Esc)');
  x.addEventListener('click', () => { closeCard(); anchor.focus(); });
  const el = H('div', { class: 'book-card', role: 'dialog', 'aria-label': t.title },
    H('div', { class: 'book-card-head' }, H('b', {}, t.title), x),
    H('div', { class: 'book-card-def' }, ...nav.markdown(t.definition)),
    ...(foot.length ? [H('p', { class: 'book-card-foot' }, ...foot.flatMap((n, i) => (i ? [H('span', { class: 'book-sep', 'aria-hidden': 'true' }, ' · '), n] : [n])))] : []));
  page.append(el);
  // under the term, inside the page's width
  const pr = page.getBoundingClientRect(), ar = anchor.getBoundingClientRect();
  const left = Math.max(8, Math.min(ar.left - pr.left + page.scrollLeft, page.clientWidth - el.offsetWidth - 8));
  el.style.left = `${left}px`; el.style.top = `${ar.bottom - pr.top + page.scrollTop + 6}px`;
  anchor.setAttribute('aria-expanded', 'true');
  open = { el, anchor };
}
