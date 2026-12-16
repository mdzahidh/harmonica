// Part II's figures, Chapters 9 to 13 and Breakout A (docs/BOOK_FIGURES.md, Part II): the figure a chapter's ::figure
// line asks for, by id. Tried before Part I's, so that a Part II preset of the platform is drawn here.
import './figuresTwo.css';
import type { Level } from '../book';
import type { BookState } from './state';
import { addSeventh, functionsFigure, keyBuild, keyChords, twoHomes } from './keyMaps';
import { scaleString } from './scaleString';
import { chordGrids } from './chordGrids';
import { moveFigure } from './moveFigure';
import { twoSwitches } from './twoSwitches';
import { platformTwo } from './platformTwo';

/** the key a chapter names its notes in, where its figure line does not say (BOOK_FIGURES.md: C, and A minor in Chapter 13) */
export const chapterKey = (chapter: string) => (chapter === 'ch13' ? 'Am' : 'C');

export function partTwo(id: string, st: BookState, p: Record<string, string>, level: Level, chapter = ''): Element | null {
  switch (id) {
    case 'key-build': return keyBuild(st, p, level);
    case 'scale-string': return scaleString(st, p);
    case 'chord-grids': return chordGrids(st, p, chapterKey(chapter));
    case 'key-chords': return keyChords(st, p, level);
    case 'two-homes': return twoHomes(st, p, level);
    case 'functions': return functionsFigure(st, p, level);
    case 'move': return moveFigure(st, p);
    case 'add-seventh': return addSeventh(st, p, level);
    case 'two-switches': return twoSwitches(st, p);
    case 'platform': return platformTwo(st, p);
    default: return null;
  }
}
