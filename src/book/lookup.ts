// The lookup (decision 34): one store of entries with two doors, the A–Z (the knowledge base's own list) and "Reading
// the symbols" (src/book/symbols.md). No DOM here.
//
// The source of truth for a term is one place, never two (docs/ARCH.md): a term id names either a knowledge-base
// article (src/kb/<id>.md: its title and summary are the card) or an entry of symbols.md (`### ♯ {#sharp}` and the
// paragraph under it). The book's tests fail if an id is in both, or in neither. Where a term is taught is not
// written anywhere: it is the first chapter, in reading order, that lists it in its `terms`.
import { ARTICLES } from '../view/kbData';
import { CHAPTERS, type Chapter } from './book';

export interface SymbolEntry { id: string; symbol: string; body: string }
export interface SymbolGroup { title: string; entries: SymbolEntry[] }
export interface Symbols { title: string; intro: string; groups: SymbolGroup[] }

/** symbols.md: a front matter with its title; an intro; `## Group` headings; under each, `### <symbol> {#id}` entries,
 *  each followed by its Markdown (the first paragraph is what the card shows) */
export function parseSymbols(text: string): Symbols {
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const title = m?.[1].match(/^title:\s*(.+)$/m)?.[1].trim().replace(/^"(.*)"$/, '$1') ?? 'Reading the symbols';
  const body = (m ? m[2] : text).replace(/<!--[\s\S]*?-->/g, '');
  const groups: SymbolGroup[] = [], intro: string[] = [];
  let entry: SymbolEntry | null = null;
  for (const line of body.split('\n')) {
    const g = line.match(/^##\s+(.+)$/), s = line.match(/^###\s+(.+?)\s*\{#([\w-]+)\}\s*$/);
    if (g) { groups.push({ title: g[1].trim(), entries: [] }); entry = null; }
    else if (s) {
      if (!groups.length) throw new Error(`symbols.md: "${s[1]}" comes before any ## group`);
      entry = { id: s[2], symbol: s[1], body: '' }; groups[groups.length - 1].entries.push(entry);
    } else if (/^###\s/.test(line)) throw new Error(`symbols.md: an entry needs its id: "${line.trim()} {#id}"`);
    else if (entry) entry.body += line + '\n';
    else if (!groups.length) intro.push(line);
  }
  for (const g of groups) for (const x of g.entries) x.body = x.body.trim();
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
