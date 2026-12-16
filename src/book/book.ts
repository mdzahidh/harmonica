// The book (F30): its chapters, src/book/<id>-*.md, bundled at build time and read into blocks. No DOM here: the
// chapter page is drawn by render.ts, inside the knowledge-base drawer.
//
// A chapter is Markdown with a front matter (`key: value` lines between `---`) and four kinds of directive line,
// each followed by an indented `> caption` line:
//   ::figure <id>                 an interactive figure (FIGURES)
//   ::listen <id> "<label>"       a play button (LISTENS)
//   ::show map key=A chord=A      "Show me on the map": the app in that key, with that chord picked
// and two folded layers, `:::closer <title>` … `:::` and `:::math <title>` … `:::`. A directive the app does not know
// is an error, so a chapter cannot ask for a figure that is silently left out.

/** the figures the book can draw (src/book/figures/) */
export const FIGURES = ['string', 'harmonic-rows', 'spectrogram', 'plate'] as const;
/** the sounds the book can play (listen.ts) */
export const LISTENS = ['build-up', 'touch-12', 'solo-3', 'pluck-point'] as const;
export type FigureId = typeof FIGURES[number];
export type ListenId = typeof LISTENS[number];
export type Layer = 'closer' | 'math';

export type Block =
  | { kind: 'md'; text: string }
  | { kind: 'figure'; id: FigureId; caption: string }
  | { kind: 'listen'; id: ListenId; label: string; caption: string }
  | { kind: 'show'; view: 'map'; key: string; chord: string; caption: string }
  | { kind: 'fold'; layer: Layer; title: string; blocks: Block[] };

export interface Chapter {
  id: string; title: string; part: string; order: number; question: string; summary: string;
  /** the chapter after this one (shown only if it exists) */
  next: string;
  /** the reference articles whose story this chapter tells: each gains a line "The story: …" */
  absorbs: string[];
  blocks: Block[];
}

const unquote = (s: string) => s.replace(/^"(.*)"$/, '$1');

/** a chapter file read into its front matter and blocks; an unknown directive throws */
export function parseChapter(text: string): Chapter {
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error('a chapter starts with its front matter');
  const meta: Record<string, string> = {};
  for (const line of m[1].split('\n')) { const i = line.indexOf(':'); if (i > 0) meta[line.slice(0, i).trim()] = unquote(line.slice(i + 1).trim()); }
  if (!meta.id || !meta.title) throw new Error('a chapter needs an id and a title');
  const body = m[2].replace(/<!--[\s\S]*?-->/g, '');
  return { id: meta.id, title: meta.title, part: meta.part ?? '', order: meta.order ? +meta.order : 99, question: meta.question ?? '',
    summary: meta.summary ?? '', next: meta.next ?? '', absorbs: (meta.absorbs ?? '').replace(/^\[|\]$/g, '').split(',').map(s => s.trim()).filter(Boolean),
    blocks: parseBlocks(body.split('\n'), meta.id) };
}

function parseBlocks(lines: string[], where: string): Block[] {
  const out: Block[] = [];
  let md: string[] = [];
  const flush = () => { const t = md.join('\n').trim(); if (t) out.push({ kind: 'md', text: t }); md = []; };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i], t = line.trim();
    if (t.startsWith(':::')) {
      // (the new format's marked sections, docs/BOOK_FORMAT.md, read as the old layers until the page is rebuilt)
      const g = t.match(/^:::(closer|math|intermediate|advanced)\s+([^|]+?)(?:\s*\|.*)?$/);
      const f = g && [g[0], g[1] === 'intermediate' || g[1] === 'advanced' ? 'closer' : g[1], g[2]];
      if (!f) throw new Error(`${where}: unknown layer "${t}"`);
      let j = i + 1;
      while (j < lines.length && lines[j].trim() !== ':::') j++;
      if (j >= lines.length) throw new Error(`${where}: the layer "${f[2]}" is not closed with :::`);
      flush();
      out.push({ kind: 'fold', layer: f[1] as Layer, title: f[2].trim(), blocks: parseBlocks(lines.slice(i + 1, j), where) });
      i = j; continue;
    }
    if (t.startsWith('::')) {
      // the caption: the next line, indented, starting with ">"
      const c = (lines[i + 1] ?? '').match(/^\s+>\s?(.*)$/);
      const caption = c ? c[1].trim() : '';
      let b: Block | null = null, g: RegExpMatchArray | null;
      if ((g = t.match(/^::figure\s+([\w-]+)$/))) {
        if (!(FIGURES as readonly string[]).includes(g[1])) throw new Error(`${where}: unknown figure "${g[1]}"`);
        b = { kind: 'figure', id: g[1] as FigureId, caption };
      } else if ((g = t.match(/^::listen\s+([\w-]+)\s+"([^"]+)"$/))) {
        if (!(LISTENS as readonly string[]).includes(g[1])) throw new Error(`${where}: unknown sound "${g[1]}"`);
        b = { kind: 'listen', id: g[1] as ListenId, label: g[2], caption };
      } else if ((g = t.match(/^::show\s+map\s+key=([A-G][♯♭]?m?)\s+chord=([A-G][♯♭]?m?)$/))) {
        b = { kind: 'show', view: 'map', key: g[1], chord: g[2], caption };
      } else throw new Error(`${where}: unknown directive "${t}"`);
      flush(); out.push(b);
      if (c) i++;
      continue;
    }
    md.push(line);
  }
  flush();
  return out;
}

// (Chapter 1 only until the page reads the new format: the chapters Fable is writing name figures not built yet)
const FILES = import.meta.glob('./ch01-*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
/** the chapters, in reading order */
export const CHAPTERS: Chapter[] = Object.values(FILES).map(parseChapter).sort((a, b) => a.order - b.order);
export const chapter = (id: string) => CHAPTERS.find(c => c.id === id);
/** the chapter that tells an article's story, if one does */
export const storyOf = (article: string) => CHAPTERS.find(c => c.absorbs.includes(article));
/** "Chapter 1" */
export const chapterNo = (c: Chapter) => `Chapter ${c.order}`;
