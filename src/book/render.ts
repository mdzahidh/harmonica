// A chapter page, drawn in the knowledge-base drawer: its head (part, title, question), the story with its figures and
// play buttons, the two folded layers (open by default by level, always openable), "Show me on the map", and the
// next chapter if it is written. Returns a function that stops everything the page runs (sound, motion).
import { H, S } from '../view/svg';
import { chapter as chapterById, chapterNo, type Block, type Chapter } from './book';
import { BookState } from './figures/state';
import { stringFigure } from './figures/string';
import { harmonicRows } from './figures/harmonicRows';
import { spectrogram } from './figures/spectrogram';
import { plateFor } from './figures/plate';

export type Level = 'beginner' | 'intermediate' | 'advanced';
export interface ChapterHooks {
  markdown(text: string): Node[];
  level: Level;
  /** close the book on the app: this key, this chord picked */
  show(key: string, chord: string): void;
  /** open another chapter */
  go(id: string): void;
}
/** is a layer open when the page loads? A closer look from Intermediate, the math at Advanced */
export const openAt = (layer: 'closer' | 'math', level: Level) => layer === 'closer' ? level !== 'beginner' : level === 'advanced';

const icon = (d: string, fill = false, size = 16) => {
  const s = S('svg', { viewBox: '0 0 16 16', width: size, height: size, 'aria-hidden': 'true' });
  s.append(S('path', fill ? { d, fill: 'currentColor' } : { d, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  return s;
};
const PLAY = 'M4.5 2.8 L13 8 L4.5 13.2 Z', STOP = 'M4 4 H12 V12 H4 Z';

export function renderChapter(page: HTMLElement, c: Chapter, hooks: ChapterHooks): () => void {
  const st = new BookState();
  const head = [
    H('p', { class: 'kb-group-name' }, [c.part, chapterNo(c)].filter(Boolean).join(' · ')),
    H('h2', { tabindex: '-1' }, c.title),
    H('p', { class: 'book-question' }, c.question),
    // (a professional sees at a glance what the chapter holds)
    ...(hooks.level === 'advanced' && c.summary ? [H('p', { class: 'book-gist' }, c.summary)] : []),
  ];
  const caption = (t: string) => H('figcaption', {}, ...hooks.markdown(t).flatMap(n => [...n.childNodes]));
  const block = (b: Block): Node[] => {
    switch (b.kind) {
      case 'md': return hooks.markdown(b.text);
      case 'figure': {
        let fig: Element | null = null;
        if (b.id === 'string') fig = stringFigure(st);
        else if (b.id === 'harmonic-rows') fig = harmonicRows(st);
        else if (b.id === 'spectrogram') fig = spectrogram(st);
        else if (b.id === 'plate') {
          const url = plateFor(c.id);
          if (!url) return [];   // no recording supplied: say less
          fig = H('div', { class: 'book-plate' }, H('span', { class: 'book-rec' }, 'Recording'), H('img', { src: url, alt: 'A recorded spectrogram of one plucked note on a guitar' }));
        }
        return fig ? [H('figure', { class: `book-fig book-fig-${b.id}`, 'data-fig': b.id }, fig, caption(b.caption))] : [];
      }
      case 'listen': {
        const btn = H('button', { type: 'button', class: 'book-listen', 'data-listen': b.id, 'aria-pressed': 'false' }, H('span', { class: 'book-play' }), H('span', {}, b.label));
        const sync = () => {
          const on = st.event?.listen === b.id;
          btn.setAttribute('aria-pressed', String(on));
          btn.dataset.sounding = String(on && st.event!.handle.sounding);
          btn.title = on ? 'Stop' : 'Play';
          btn.firstElementChild!.replaceChildren(icon(on ? STOP : PLAY, true));
        };
        btn.addEventListener('click', () => st.listen(b.id));
        st.watch(sync); sync();
        return [H('div', { class: 'book-listenbox' }, btn, H('p', { class: 'book-cap' }, ...hooks.markdown(b.caption).flatMap(n => [...n.childNodes])))];
      }
      case 'show': {
        const btn = H('button', { type: 'button', class: 'book-show', 'data-key': b.key, 'data-chord': b.chord },
          icon('M2 8h10M8.5 4.5 12 8l-3.5 3.5'), 'Show me on the map');
        btn.addEventListener('click', () => { st.dispose(); hooks.show(b.key, b.chord); });
        return [H('div', { class: 'book-showbox' }, btn, H('p', { class: 'book-cap' }, ...hooks.markdown(b.caption).flatMap(n => [...n.childNodes])))];
      }
      case 'fold': {
        const d = H('details', { class: `book-fold book-${b.layer}` }, H('summary', {}, b.title), ...b.blocks.flatMap(block));
        d.open = openAt(b.layer, hooks.level);
        return [d];
      }
    }
  };
  const next = c.next ? chapterById(c.next) : undefined;
  const nextBtn = next && H('button', { type: 'button', class: 'kb-chapter book-next' }, H('b', {}, `Next: ${chapterNo(next)}, ${next.title}`), H('span', {}, next.question));
  nextBtn?.addEventListener('click', () => hooks.go(next!.id));
  page.replaceChildren(...head, ...c.blocks.flatMap(block), ...(nextBtn ? [nextBtn] : []));
  page.classList.add('book-page');
  st.changed();
  return () => { st.dispose(); page.classList.remove('book-page'); };
}
