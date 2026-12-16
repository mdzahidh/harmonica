// The figures of Part V, the blues (Chapters 20 to 22; docs/BOOK_FIGURES-III-V.md): the figure a chapter's ::figure
// line asks for, by id.
import './figures5.css';
import type { Level } from '../book';
import type { BookState } from './state';
import { twelveBars } from './twelveBars';
import { bluesBox } from './bluesBox';
import { bluesFit } from './bluesFit';
import { guideTones } from './guideTones';

export function partFive(id: string, st: BookState, p: Record<string, string>, level: Level): Element | null {
  switch (id) {
    case 'twelve-bars': return twelveBars(st, p, level);
    case 'blues-box': return bluesBox(st, p, level);
    case 'blues-fit': return bluesFit(st, p, level);
    case 'guide-tones': return guideTones(st, p, level);
    default: return null;
  }
}
