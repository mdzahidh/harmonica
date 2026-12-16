// Part I's figures, Chapters 2 to 8 (docs/BOOK_FIGURES.md): the figure a chapter's ::figure line asks for, by id.
import type { Level } from '../book';
import type { BookState } from './state';
import { twoNotes } from './twoNotes';
import { roughnessFigure } from './roughness';
import { platformFigure } from './platform';
import { triadFamily } from './triadFamily';
import { foldTwos } from './foldTwos';
import { ruler } from './ruler';
import { openStrings } from './openStrings';
import { twelveTies } from './twelveTies';
import { tieSteps } from './tieSteps';
import { commaLoop } from './commaLoop';
import { priceList } from './priceList';
import { walk } from './walk';
import { mapPiece } from './mapPiece';
import { windowFigure } from './window';
import { intervalFigure } from './intervalTable';

export function partOne(id: string, st: BookState, p: Record<string, string>, level: Level): Element | null {
  switch (id) {
    case 'two-notes': return twoNotes(st, p, level);
    case 'roughness-curve': return roughnessFigure();
    case 'platform': return platformFigure(st, p);
    case 'triad-family': return triadFamily(st);
    case 'fold-twos': return foldTwos(st, p);
    case 'ruler': return ruler(st, p);
    case 'open-strings': return openStrings(st);
    case 'twelve-ties': return twelveTies(st);
    case 'tie-steps': return tieSteps(st, level);
    case 'comma-loop': return commaLoop(st, level);
    case 'price-list': return priceList(st);
    case 'walk': return walk(st, p, level);
    case 'map-piece': return mapPiece(st, p, level);
    case 'window': return windowFigure(st, level);
    case 'interval-table': return intervalFigure(st);
    default: return null;
  }
}
