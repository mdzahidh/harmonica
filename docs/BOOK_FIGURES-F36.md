# The book's figures: `fold-twos` (F36)

**Folded into docs/BOOK_FIGURES.md** (Chapter 3, after `triad-family`) when the figure was built, 2026-12-15; that copy is the
living one. This file is kept as the record of F36.

One figure, asked for by Chapter 3 (`::figure fold-twos`), in the shape of docs/BOOK_FIGURES.md; its rules and
conventions (drawn by the app's own code, numbers from tested pure functions, what is heard is also drawn, a
sound only on a click, keyboard and touch, Safari and Chrome, the sizes of small controls) hold here unchanged.
It is kept in its own file because BOOK_FIGURES.md was being appended to when this was written (2026-12-15);
fold it into that file's Chapter 3 section, after `triad-family`, when the figure is built. Feedback F36
(docs/FEEDBACK_LOG.md): the step from a list of ratios to "which harmonic is each note" is shown, not skipped.

---

## Chapter 3

### `fold-twos` (not in the outline; F36) · new component, small; the planks of `platform`

**Shows.** Two to four notes in a row, lowest first, each a column. Under each note, three lines of numbers, one
for each step, appearing as the step is pressed:

0. the note's pure ratio to the lowest note (1, 5/4, 3/2), with its name and degree;
1. **Clear the fractions:** the multiplier (× 4) and the whole numbers (4 : 5 : 6). A strip of planks under the
   row (the pitch line of `platform`, planks 1 to 16, or to the highest number in use) lights the planks the
   notes stand on, and shows the bottom note's frequency as the greatest common divisor of the notes' (55 Hz);
2. **Fold out the 2s:** every even number halves, one halving at a time (4 → 2 → 1; 6 → 3), its marker dropping
   an octave along the strip at each halving and keeping its note name; odd numbers stay. The line ends at the
   odd parts (1 : 5 : 3);
3. **Find the 1:** the note whose odd part is 1 is ringed and named ("A holds the 1"), and every other note
   reads "A's harmonic 5", "A's harmonic 3". If no note holds the 1, an empty, dashed column appears at the left
   for the hidden note, named and with its odd part 1 ("F, not in the chord"), and each note reads "F's harmonic
   5", and so on. Under the row, one line for each pair whose odd parts divide: "15 ÷ 5 = 3: E is A's harmonic 3";
   and for the root's pairs that do not: "3 does not divide by 5: C is not among A's harmonics".

**The reader** presses the three steps in order (or *all*, which runs them one after another, each as the answer
to the press; with reduced motion the numbers change without the halving animation); picks the notes: a preset,
or any two to four of the twelve degrees over the root, each raised or lowered by an octave; presses a note to
hear it; presses *hidden note* (step 3, when there is one) to hear it under the chord. A degree with two pure
readings in Chapter 5's table (the 2, the ♭7, the ♭5) carries a small switch between them, and the steps run
again: the same fret, two answers (Chapter 6's point, on the figure).

**Parameter.** `preset=`: `major` (Chapter 3's first use), `minor` (its second), `fifth`, `inverted` (the major
chord with its 3rd lowest), `major7` (the minor chord with its hidden note sounded), `root-5-7` (Zahid's own
first example, 1, 3/2, 15/8).

**How it is worked: on exact ratios, never on fretted frequencies** (as `platform`; the same tested function
finds the bottom note, and the chapters' numbers are checked against it).
- Each note i has a ratio pᵢ/qᵢ to the lowest note, in lowest terms: the pure reading of its distance in frets
  from Chapter 5's table (octaves × 2).
- Step 1: L = the least common multiple of the qᵢ; nᵢ = pᵢ·L/qᵢ. The nᵢ then have no common factor (the lowest
  note is 1/1, so its number is L; a prime dividing every nᵢ would divide L, and the note whose qᵢ carries that
  prime's full power in L has nᵢ free of it). So the bottom note is the lowest note ÷ L, which in hertz is the
  greatest common divisor of the notes' frequencies.
- Step 2: oᵢ = nᵢ with every factor 2 removed (the odd part; nᵢ = 2^k·oᵢ, k halvings, k octaves).
- Step 3: the 1 is held by a note with oᵢ = 1 (an octave of the bottom note); if none, the bottom note is hidden.
  Note i is a harmonic of note j, octaves aside, exactly when oⱼ divides oᵢ; the harmonic is oᵢ ÷ oⱼ.
- The hidden note's name: the root is its harmonic o (the root's odd part), so it lies below the root by the
  interval of harmonic o, octaves aside: 3, a 5th; 5, a major 3rd; 9, a whole step; 15, a major 7th (or a half
  step above); 45, a tritone.

**Numbers.** Pure tuning throughout; root A3 = 220 Hz (the chapter's A).

| Preset | Ratios | × | Whole numbers | Odd parts | The 1 | Hz | Bottom note (the gcd) |
|---|---|---|---|---|---|---|---|
| `major` A C♯ E | 1, 5/4, 3/2 | 4 | 4 : 5 : 6 | 1 : 5 : 3 | A | 220, 275, 330 | 55 Hz, A, two octaves down |
| `minor` A C E | 1, 6/5, 3/2 | 10 | 10 : 12 : 15 | 5 : 3 : 15 | hidden: F | 220, 264, 330 | 22 Hz, F, three octaves and a major 3rd down |
| `fifth` A E | 1, 3/2 | 2 | 2 : 3 | 1 : 3 | A | 220, 330 | 110 Hz, A |
| `inverted` C♯ E A | 1, 6/5, 8/5 | 5 | 5 : 6 : 8 | 5 : 3 : 1 | A | 275, 330, 440 | 55 Hz, A |
| `major7` F A C E | 1, 5/4, 3/2, 15/8 | 8 | 8 : 10 : 12 : 15 | 1 : 5 : 3 : 15 | F | 176, 220, 264, 330 | 22 Hz, F |
| `root-5-7` A E G♯ | 1, 3/2, 15/8 | 8 | 8 : 12 : 15 | 1 : 3 : 15 | A | 220, 330, 412.5 | 27.5 Hz, A, three octaves down |

- The divisibility lines. `minor`: 15 ÷ 5 = 3, E is A's harmonic 3; 3 does not divide by 5, C is not among A's
  harmonics; 15 ÷ 3 = 5, E is C's harmonic 5. `root-5-7`: 15 ÷ 3 = 5, G♯ is E's harmonic 5. `major7`: 15 ÷ 5 = 3
  and 15 ÷ 3 = 5.
- The halvings, as sound and as markers on the strip. `major`: plank 4, 220 → 110 → 55 Hz; plank 6, 330 → 165 Hz;
  plank 5, 275 Hz, stays. `minor`: plank 10, 220 → 110 Hz (plank 5 of 22 Hz); plank 12, 264 → 132 → 66 Hz (plank
  3); plank 15, 330 Hz, stays.
- The hidden note is played in the octave nearest 110 Hz, as a string tone: F under A C E, 22 × 4 = 88 Hz (the
  fretted F is 87.31 Hz, 13.7¢ lower, since the pure F is a pure major 3rd under A).
- Two notes, for the reader's own picks (Chapter 5's table): 4th 3 : 4 → 3 : 1; major 3rd 4 : 5 → 1 : 5; minor
  3rd 5 : 6 → 5 : 3, hidden note the root ÷ 5; major 6th 3 : 5 → 3 : 5, hidden note the root ÷ 3; ♭7 9 : 16 →
  9 : 1; ♭2 15 : 16 → 15 : 1; ♭5 45 : 64 → 45 : 1.
- The switch on a degree with two readings. The 2: 9/8 gives 8 : 9 → 1 : 9 (the root holds the 1); 10/9 gives
  9 : 10 → 9 : 5 (hidden note the root ÷ 9, a whole step under it: B♭ under C). The two are 9/8 ÷ 10/9 = 81/80
  apart, 1200·log₂(81/80) = 21.5¢. The ♭7: 16/9 → 9 : 1; 9/5 → 5 : 9. The ♭5: 64/45 → 45 : 1; as ♯4, 45/32 →
  1 : 45; as 7/5 → 5 : 7.
- With four notes the numbers can grow: C E G B♭ with the ♭7 as 16/9 is 36 : 45 : 54 : 64 → 9 : 45 : 27 : 1 (the
  B♭ holds the 1); with 9/5 it is 20 : 25 : 30 : 36 → 5 : 25 : 15 : 9 (hidden note the root ÷ 20, an A♭). The
  strip then shows only the planks in use, on a broken scale; the numbers are never rounded.

**Tests.** The function's output for every preset equals the table above and the numbers printed in Chapters 3,
5 and 6 (4 : 5 : 6 → 1 : 5 : 3; 10 : 12 : 15 → 5 : 3 : 15; 5 : 6 : 8 → 5 : 3 : 1; 3 : 4 : 5 → 3 : 1 : 5;
45 : 54 : 64 → 45 : 27 : 1; 16 : 20 : 25 → 1 : 5 : 25; Chapter 5's eleven rows); the voices played at each
halving are the frequencies drawn.

**Reuse.** `platform`'s planks, pitch line and bottom-note function; `figures/harmonicRows.ts` for the strip;
the app's degree labels (`src/view/notes.ts`); the sound with several voices (BOOK_FIGURES.md, "What the sound
needs first").
