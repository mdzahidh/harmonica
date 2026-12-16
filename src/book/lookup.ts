// The lookup (decision 34): one store of entries with two doors, the A–Z (the knowledge base's own list) and "Reading
// the symbols" (src/book/symbols.md). No DOM here.
//
// The source of truth for a term is one place, never two (docs/ARCH.md): a term id names either a knowledge-base
// article (src/kb/<id>.md: its title and summary are the card) or an entry of symbols.md (a table row whose symbol ends
// `{#id}`). The book's tests fail if an id is in both, or in neither. Where a term is taught is not
// written anywhere: it is the first chapter, in reading order, that lists it in its `terms`.
import { ARTICLES } from '../view/kbData';
import { CHAPTERS, type Chapter } from './book';

export interface SymbolEntry { id: string; symbol: string; body: string }
/** a group of marks (`## On a note`): its Markdown as written (tables and notes), and the rows that carry an id */
export interface SymbolGroup { title: string; body: string; entries: SymbolEntry[] }
export interface Symbols { title: string; intro: string; groups: SymbolGroup[] }

/** a table row's cells */
export const cells = (l: string) => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
/** a symbol cell's id, written at its end: `¢ {#cent}` */
export const ROW_ID = /^(.*?)\s*\{#([\w-]+)\}$/;
const sentence = (t: string) => { const x = t.trim().replace(/\.$/, ''); return x ? x.charAt(0).toUpperCase() + x.slice(1) + '.' : ''; };

/** symbols.md (docs/BOOK_FORMAT.md, "The lookup"): a front matter with its title; an intro; `## Group` headings;
 *  under each, Markdown: tables whose first column is the symbol, and notes. A row whose symbol ends `{#id}` is a
 *  term's entry: its card reads "Read it" and "What it means" (and the example) from the row's own cells. */
export function parseSymbols(text: string): Symbols {
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const title = m?.[1].match(/^title:\s*(.+)$/m)?.[1].trim().replace(/^"(.*)"$/, '$1') ?? 'Reading the symbols';
  const body = (m ? m[2] : text).replace(/<!--[\s\S]*?-->/g, '');
  const groups: SymbolGroup[] = [], intro: string[] = [];
  let head: string[] | null = null;
  for (const line of body.split('\n')) {
    const g = line.match(/^##\s+(.+)$/);
    if (g) { groups.push({ title: g[1].trim(), body: '', entries: [] }); head = null; continue; }
    if (/^###\s/.test(line)) throw new Error(`symbols.md: a mark is a table row, not a ### heading: "${line.trim()}"`);
    if (!groups.length) { intro.push(line); continue; }
    const grp = groups[groups.length - 1];
    grp.body += line + '\n';
    const t = line.trim();
    if (!t.startsWith('|')) { head = null; continue; }
    if (/^\|?\s*:?-{2,}/.test(t.replace(/^\|/, ''))) continue;
    const c = cells(t);
    if (!head) { head = c.map(x => x.toLowerCase()); continue; }
    const id = c[0].match(ROW_ID);
    if (!id) continue;
    const col = (name: string) => c[head!.indexOf(name)] ?? '';
    const read = col('read it'), means = col('what it means') || c[1] || '', ex = col('example');
    grp.entries.push({ id: id[2], symbol: id[1], body: [read ? `Read ${/^["“]/.test(read) ? read : `“${read}”`}.` : '', sentence(means), ex ? `For example: ${sentence(ex)}` : ''].filter(Boolean).join(' ') });
  }
  for (const g of groups) g.body = g.body.trim();
  return { title, intro: intro.join('\n').trim(), groups };
}

const FILE = import.meta.glob('./symbols.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
/** the symbols page, once it is written */
export const SYMBOLS: Symbols | null = Object.values(FILE)[0] ? parseSymbols(Object.values(FILE)[0]) : null;
const SYMBOL = new Map((SYMBOLS?.groups ?? []).flatMap(g => g.entries.map(x => [x.id, x] as const)));

export interface Term {
  id: string;
  /** the name shown: the article's title, or the symbol */
  title: string;
  /** the definition, Markdown: the article's summary, or the entry's first paragraph */
  definition: string;
  /** where it lives: an article (with more to read) or the symbols page */
  from: 'article' | 'symbol';
  /** the chapter that teaches it, if one is written */
  taught?: Chapter;
}
/** a term by its id, or undefined if no entry has it */
export function term(id: string): Term | undefined {
  const taught = CHAPTERS.find(c => c.terms.includes(id));
  const a = ARTICLES.get(id);
  if (a) return { id, title: a.title, definition: a.summary, from: 'article', taught };
  const s = SYMBOL.get(id);
  if (s) return { id, title: s.symbol, definition: s.body.split(/\n\s*\n/)[0].trim(), from: 'symbol', taught };
  return undefined;
}
/** the ids both stores hold: none may (the tests) */
export const clashes = () => [...SYMBOL.keys()].filter(id => ARTICLES.has(id));
