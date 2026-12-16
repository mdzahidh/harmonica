// The book's contents (decisions 35, 38): its five parts and every chapter planned, written or not, in reading order,
// as docs/BOOK_OUTLINE.md §2 lists them. A chapter's own file, once written, supplies its title and question; this
// list names the ones still to come, which the contents shows quietly and does not open. No DOM here.
export interface Entry {
  /** the chapter's id, the stem of its file: ch01 … ch22, brA, brB */
  id: string;
  /** its number as printed: 1 … 22, or A, B for the breakouts */
  no: string;
  title: string;
  /** the question it answers, short (the written chapter's own replaces it); none yet for the breakouts A and B */
  question: string;
}
export interface Part { no: string; title: string; chapters: Entry[] }

const e = (n: number | string, title: string, question: string): Entry =>
  ({ id: typeof n === 'number' ? `ch${String(n).padStart(2, '0')}` : `br${n}`, no: String(n), title, question });

/** the unnumbered tour that opens the book, above Part I, under "Start here" (decision 40): src/book/tour-*.md */
export const TOUR: Entry = { id: 'tour', no: '', title: 'The tour', question: '' };
export const START_HERE = 'Start here';

export const CONTENTS: Part[] = [
  { no: 'I', title: 'Why notes agree', chapters: [
    e(1, 'One string, many notes', 'Where does the chime over the 12th fret come from?'),
    e(2, 'When two notes agree', 'Why do some pairs of notes sound like one thing, and others fight?'),
    e(3, 'Many strings, one note', 'Why does a full E chord sound like one huge note?'),
    e(4, 'Where the frets go', 'Why do the frets crowd together as they climb?'),
    e(5, 'Every interval’s family tie', 'Which of the twelve intervals come from the root’s own harmonics?'),
    e(6, 'The bargain in every fret', 'Why isn’t my guitar built to play pure intervals?'),
    e(7, 'Breakout: the grid that never comes home', 'Don’t pure 5ths, far enough, bring you back?'),
    e(8, 'The map is a window', 'What am I looking at when I open this app?'),
  ] },
  { no: 'II', title: 'A key', chapters: [
    e(9, 'Three chords make a key', 'Why do so many songs get by on three chords?'),
    e(10, 'The chords between, and the other home', 'Where do a key’s minor chords come from?'),
    e('A', 'The circle of fifths is the map rolled up', ''),
    e(11, 'Home, away, and the pull back', 'Why does one chord sound like arriving?'),
    e(12, 'The fourth note', 'What does the 7 in a chord name add?'),
    e(13, 'The key with two movable notes', 'Why does A minor keep borrowing a G♯?'),
  ] },
  { no: 'III', title: 'Moving between chords', chapters: [
    e(14, 'The smallest moves', 'How do I change chords with the least motion?'),
    e(15, 'Being pulled', 'How do I make any chord sound like a destination?'),
    e(16, 'Color from outside the key', 'Where do the chords that are not in the key come from?'),
    e('B', 'Two rulers (the app’s own)', ''),
  ] },
  { no: 'IV', title: 'The neck', chapters: [
    e(17, 'The key under your hand', 'How do I see seven notes in a whole neck?'),
    e(18, 'Chords you can hold', 'Which strings?'),
    e(19, 'A chord’s own scale', 'Which notes can I add to this chord?'),
  ] },
  { no: 'V', title: 'The blues', chapters: [
    e(20, 'Twelve bars, three chords', 'Why does the blues sound settled on a 7th chord?'),
    e(21, 'One scale over three chords', 'Why do some of the five notes sting?'),
    e(22, 'Beyond three chords', 'What makes a blues change sound like a change?'),
  ] },
];
