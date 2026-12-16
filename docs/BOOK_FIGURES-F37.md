# The book's figures: `interval-table` (F37)

**Folded into docs/BOOK_FIGURES.md** (Chapter 5, after `twelve-ties`) when the figure was built, 2026-12-15; that copy is
the living one. This file is kept as the record of F37.

One figure, asked for by Chapter 5 (`::figure interval-table`) and by the lookup's entry "The intervals at a
glance" (`src/kb/intervalTable.md`, `{{intervalTable}}`), in the shape of docs/BOOK_FIGURES.md; its rules and
conventions (drawn by the app's own code, numbers from tested pure functions, what is heard is also drawn, a
sound only on a click, keyboard and touch, Safari and Chrome, the sizes of small controls) hold here unchanged.
It is kept in its own file because BOOK_FIGURES.md was being appended to when this was written (2026-12-15);
fold it into that file's Chapter 5 section, after `twelve-ties`, when the figure is built. Feedback F37
(docs/FEEDBACK_LOG.md): one table of every interval, with the one count beside it.

It replaces two hand-typed tables of Chapter 5 ("The twelve, named and measured" and F36's "Every tie, by
folding out the 2s"): one table, drawn from the core, never retyped.

---

## Chapter 5

### `interval-table` (not in the outline; F37) · new component, a table; no new sound source

**Shows.** Thirteen rows, the frets 0 to 12 above a root (C, the chapter's root), in eight columns. Three rows
(frets 2, 6 and 10) carry a compact sub-line for each further pure reading, in smaller type under the row, with
the same columns from "Pure ratio" on.

**The columns, left to right, and why in this order.** The order is the order of a player's questions: where
do I put my finger, what do I call it, what is it aiming at, why, how well does the fret hit it, how far is
it, where do I use it.

| # | Heading | What it holds | Why here |
|---|---|---|---|
| 1 | Frets | 0 to 12, frets above the root | what the hand does comes first; it is also the row's play button |
| 2 | Degree | 1 ♭2 2 ♭3 3 4 ♯4/♭5 5 ♭6 6 ♭7 7 8, the one count (decision 26) | what the player calls it |
| 3 | Interval | the standard name | what theory calls it; degree and name sit side by side, as one naming |
| 4 | Pure ratio | p/q, and its size in cents | what the fret stands for |
| 5 | Tie | root : note with the 2s folded out (F36), then the mark in words | why: read straight off the ratio beside it |
| 6 | The fret | "13.7¢ sharp", "2.0¢ flat", "exact" | how well the fret hits the ratio; needs column 4 just before it |
| 7 | TD₁₂ | the app's own distance, two decimals | one number for "how far", after the reasons it sums up; headed as the app's own |
| 8 | Scale | major, minor, both, or empty | where it is used; last, because the row's shading already says it across the whole row |

The numbers are right-aligned in tabular figures. On a narrow page the table scrolls sideways with columns 1
and 2 held in place; no column is dropped.

**The mark (column 5), from the folded pair a : b (root : note).** One rule, no list of cases:
- a = 1 and b = 1: "the root" (fret 0), "the root, an octave up" (fret 12);
- a = 1, b > 1: "the root's harmonic b";
- b = 1, a > 1: "the root is its harmonic a";
- neither is 1: "harmonics a and b of a hidden note", with the hidden note named over the chapter's root
  (root ÷ a, octaves aside: for 5 : 3, the A♭ under C; for 3 : 5, the F).

The harmonic's number is always shown, so the reader sees how remote it is: 3 and 5 are direct, 9 (3 × 3) and
15 (3 × 5) take two steps, 45 (3 × 3 × 5) takes three. Nothing is called "in" or "out" (Chapter 5, "The honest
limit").

**The fret against pure (column 6), in words, never a bare sign.** d = pure − fret in cents, the sign used
everywhere (BOOK_FIGURES.md, "Conventions"; `measure().dev` in `src/view/notes.ts`).
- |d| < 0.05: "exact";
- d < 0 (the pure note is below the fret): "the fret is |d|¢ **sharp**"; in the cell, "13.7¢ sharp";
- d > 0 (the pure note is above the fret): "|d|¢ **flat**".

One sense with the rest: the map's hover says "the pure note is 13.7¢ below it" for the same d = −13.7, the
book's signed tables say "pure minus fret −13.7", and the harmonic-7 texts say "the fretted ♭7 is 31¢ above
harmonic 7" (decision 5). The figure takes the words from one function shared with `againstFret` (notes.ts), so
"sharp" can never appear where the map says "above".

**Scale marks and shading (column 8).** From the core's scale steps (`STEPS` in `src/core/cd.ts`: major
0 2 4 5 7 9 11, natural minor 0 2 3 5 7 8 10; fret 12 as fret 0).
- both (frets 0, 2, 5, 7, 12): the strongest tint, the word "both";
- major only (4, 9, 11): one tint, "major";
- natural minor only (3, 8, 10): a second tint, "minor";
- neither (1, 6): no tint, an empty cell.

The tints are two quiet washes of the theme and their overlay, with enough contrast in light and dark; the word
is always there, so nothing is said by color alone. A legend line under the table names the three.

**The reader** clicks a row (or presses its play button in column 1; Enter or Space on a focused row): the
root with the **pure** note for 1.4 s, a short gap, then the root with the **fretted** note for 1.4 s. While
each sounds, the cell it comes from is lit ("Pure ratio", then "Frets") and a small label under the row says
"pure" or "fret". A sub-line is clicked the same way and plays its own ratio against the same fret. A second
click stops. Rows 0 and 12 play too (pure and fret are the same pitch: the label says "exact"). Nothing else
moves.

**Parameter.** `root=` (default `C`), the note the rows are named over. The chapter and the lookup both use the
default.

**How it is worked: from the core, never retyped.** Each row is a point (a, b) of the lattice, pitch 3ᵃ·5ᵇ.
- The row's point is the point on that fret with the fewest steps |a| + |b| from the root. This is the
  convention the chapter states ("the reading built from the fewest 3s and 5s"), and it gives the usual
  5-limit scale of just intonation. It is unique for every fret but the tritone, where (2, 1) and (−2, −1)
  tie at three steps; the row takes (2, 1), 45/32, the major scale's own tritone (its 4 up to its 7:
  15/8 ÷ 4/3 = 45/32), and (−2, −1) is the first sub-line.
- The sub-lines' lattice points: fret 2, (−2, 1); fret 10, (2, −1): the next nearest point on the fret, each
  at three steps. Two readings are not on the lattice (it has only 3s and 5s) and are given as ratios: 7/5
  (fret 6) and 7/4 (fret 10). These two ratios are the only numbers the figure is handed.
- Ratio p/q: `stepRatio([a, b])` (`src/view/theory.ts`); fret 12 is 2/1. Cents: 1200·log₂(p/q).
- Fret: `fret([a, b])` (core), 100¢ each. d = cents − 100·fret.
- Folded pair: q and p with every factor 2 removed (the tested function of `fold-twos`, BOOK_FIGURES-F36.md).
- TD₁₂: `pcTD(fret)` (`src/core/cd.ts`), the locked `etdFret` of `src/core/palette.ts`, shown to two decimals
  as the chord panel shows it. A sub-line has no TD₁₂ of its own: TD₁₂ belongs to the fret, not to one ratio,
  so the cell is the row's, spanning its sub-lines.
- Degree and note name: the app's degree labels and spelling (`src/view/notes.ts`, core `spell`), in the one
  count; fret 6 shows both, "♯4 / ♭5", and fret 12 shows 8.
- Scale marks: `STEPS`, as above.

**Numbers.** Pure tuning against 12 equal frets; root C4 = 261.63 Hz. Cents to 0.1¢.

| Frets | Degree | Interval | Over C | (a, b) | Pure ratio | Cents | Root : note | Folded | The mark | Pure − fret | The fret | TD₁₂ (`etdFret`) | Scale |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 1 | perfect unison | C | (0, 0) | 1/1 | 0.0 | 1 : 1 | 1 : 1 | the root | 0.0 | exact | 0.00 (0.0007) | both |
| 1 | ♭2 | minor 2nd | D♭ | (−1, −1) | 16/15 | 111.7 | 15 : 16 | 15 : 1 | the root is its harmonic 15 | +11.7 | 11.7¢ flat | 4.04 (4.0374) | |
| 2 | 2 | major 2nd | D | (2, 0) | 9/8 | 203.9 | 8 : 9 | 1 : 9 | the root's harmonic 9 | +3.9 | 3.9¢ flat | 3.17 (3.1718) | both |
| 3 | ♭3 | minor 3rd | E♭ | (1, −1) | 6/5 | 315.6 | 5 : 6 | 5 : 3 | harmonics 5 and 3 of a hidden note (A♭) | +15.6 | 15.6¢ flat | 2.46 (2.4552) | minor |
| 4 | 3 | major 3rd | E | (0, 1) | 5/4 | 386.3 | 4 : 5 | 1 : 5 | the root's harmonic 5 | −13.7 | 13.7¢ sharp | 2.37 (2.3709) | major |
| 5 | 4 | perfect 4th | F | (−1, 0) | 4/3 | 498.0 | 3 : 4 | 3 : 1 | the root is its harmonic 3 | −2.0 | 2.0¢ sharp | 1.60 (1.6022) | both |
| 6 | ♯4 / ♭5 | augmented 4th / diminished 5th (the tritone) | F♯ / G♭ | (2, 1) | 45/32 | 590.2 | 32 : 45 | 1 : 45 | the root's harmonic 45 | −9.8 | 9.8¢ sharp | 5.24 (5.2368) | |
| 7 | 5 | perfect 5th | G | (1, 0) | 3/2 | 702.0 | 2 : 3 | 1 : 3 | the root's harmonic 3 | +2.0 | 2.0¢ flat | 1.60 (1.6022) | both |
| 8 | ♭6 | minor 6th | A♭ | (0, −1) | 8/5 | 813.7 | 5 : 8 | 5 : 1 | the root is its harmonic 5 | +13.7 | 13.7¢ flat | 2.37 (2.3709) | minor |
| 9 | 6 | major 6th | A | (−1, 1) | 5/3 | 884.4 | 3 : 5 | 3 : 5 | harmonics 3 and 5 of a hidden note (F) | −15.6 | 15.6¢ sharp | 2.46 (2.4552) | major |
| 10 | ♭7 | minor 7th | B♭ | (−2, 0) | 16/9 | 996.1 | 9 : 16 | 9 : 1 | the root is its harmonic 9 | −3.9 | 3.9¢ sharp | 3.17 (3.1718) | minor |
| 11 | 7 | major 7th | B | (1, 1) | 15/8 | 1088.3 | 8 : 15 | 1 : 15 | the root's harmonic 15 | −11.7 | 11.7¢ sharp | 4.04 (4.0374) | major |
| 12 | 8 | perfect octave | C | (0, 0), × 2 | 2/1 | 1200.0 | 1 : 2 | 1 : 1 | the root, an octave up | 0.0 | exact | 0.00 (0.0007) | both |

The sub-lines (each begins with what the reading is, then the same columns):

| Under | Reading | (a, b) | Pure ratio | Cents | Root : note | Folded | The mark | Pure − fret | The fret |
|---|---|---|---|---|---|---|---|---|---|
| 2 | the 5th harmonic's route (F36's second D) | (−2, 1) | 10/9 | 182.4 | 9 : 10 | 9 : 5 | harmonics 9 and 5 of a hidden note (B♭) | −17.6 | 17.6¢ sharp |
| 6 | as ♭5, the row's inversion | (−2, −1) | 64/45 | 609.8 | 45 : 64 | 45 : 1 | the root is its harmonic 45 | +9.8 | 9.8¢ flat |
| 6 | with harmonic 7; not on the map | none | 7/5 | 582.5 | 5 : 7 | 5 : 7 | harmonics 5 and 7 of a hidden note (A♭) | −17.5 | 17.5¢ sharp |
| 10 | the 5th above the ♭3 | (2, −1) | 9/5 | 1017.6 | 5 : 9 | 5 : 9 | harmonics 5 and 9 of a hidden note (A♭) | +17.6 | 17.6¢ flat |
| 10 | harmonic 7; not on the map | none | 7/4 | 968.8 | 4 : 7 | 1 : 7 | the root's harmonic 7 | −31.2 | 31.2¢ sharp |

- The unrounded gaps, for the test's tolerance: 1.955 (5th, 4th), 3.910 (2, ♭7), 9.776 (tritone, both), 11.731
  (♭2, 7), 13.686 (3, ♭6), 15.641 (♭3, 6), 17.596 (10/9, 9/5), 17.488 (7/5), 31.174 (7/4).
- Inversions agree, as they must: a row at fret f and the row at 12 − f have ratios that multiply to 2, gaps
  equal and opposite, the folded pair swapped, the same TD₁₂ (`etdFret` is symmetric), and "sharp" against
  "flat".
- The 7/4 sub-line is labeled as decision 5 words it: one explanation of the blues' low ♭7; singers, slides and
  bends can reach it. No ratio is printed as a blue note's edge.
- The two readings of a fret differ by a comma where both are on the lattice: 9/8 ÷ 10/9 = 9/5 ÷ 16/9 = 81/80,
  21.5¢; 64/45 ÷ 45/32 = 2048/2025, 19.6¢. Against harmonic 7: 16/9 ÷ 7/4 = 64/63, 27.3¢; 45/32 ÷ 7/5 = 225/224,
  7.7¢.
- VL is not a column. The app's VL is the shorter way round, min(f, 12 − f): 0 1 2 3 4 5 6 5 4 3 2 1 0 for
  frets 0 to 12. Column 1 is "frets above the root", and the chapter's text (and the lookup entry) says the one
  line: the 7, eleven frets up, is VL 1.
- What is played, in hertz (root 261.63): pure = 261.63 × p/q, fret = 261.63 × 2^(f/12). The 3: 327.03 then
  329.63. The 5: 392.44 then 392.00. The ♭7: 465.11 then 466.16; its 7/4 sub-line: 457.84 then 466.16. The
  tritone: 367.91 then 369.99. String tones, as everywhere in the book.

**Where the F37 assessment is corrected.** Its text sorted 8/5 and 16/15 with "both sit on a hidden note". By
the fold they are not: 8/5 is 5 : 8 → 5 : 1 and 16/15 is 15 : 16 → 15 : 1, so the note holds the 1 and the root
is the note's harmonic (5, and 15). Only 6/5 and 5/3 (and, in the sub-lines, 10/9, 9/5 and 7/5) have no 1.

**Tests.**
- Every cell of the two tables above, from the figure's own row function: the ratio, the cents and the gap to
  0.05¢, the folded pair, the mark's words, "sharp" / "flat" / "exact", TD₁₂ equal to `pcTD(f).toFixed(2)`,
  the scale mark equal to membership in `STEPS`.
- The row's point is the nearest lattice point on its fret (searched over |a| ≤ 6, |b| ≤ 3), unique but at
  fret 6.
- The words agree with the map: for every row, "sharp" exactly when `againstFret` says "below".
- The inversion checks listed above, for f = 1 … 11.
- The voices played for a row are the two frequencies drawn (pure, then fret).
- Chapter 5's own numbers (the tritone table, the three worked folds, "the ♭3 reads 2.46, not 2.32") against
  the same function.

**The lookup.** `src/kb/intervalTable.md` ("The intervals at a glance", group *Scales and modes*) holds
`{{intervalTable}}`: the knowledge base's own block for a live piece of the app (`setWidget` in
`src/view/kb.ts`). The builder registers `intervalTable` to draw this same component, so the chapter and the
lookup open one table. No change to the book's format is needed. Until then the article is `draft: true`
(decision 13: hidden, and listed in `tests/kb.test.ts`); Chapter 5 absorbs it, so once it is shown it ends with
the line that leads to the chapter. When the figure is built: add `interval-table` to `FIGURES`, register the
widget, remove `draft: true` and take the id out of the test's list of drafts.

**For `fold-twos` (BOOK_FIGURES-F36.md).** Its "Chapter 5's eleven rows" are now this figure's rows (the same
function), and the tritone's first reading is 45/32 (1 : 45), with 64/45 (45 : 1) and 7/5 (5 : 7) behind its
switch.

**Reuse.** The fold function of `fold-twos`; `stepRatio`, `measure` and `againstFret` (`src/view/notes.ts`,
`theory.ts`); `pcTD`, `fret`, `spell`, `STEPS` (core); the book's string tone with two voices (BOOK_FIGURES.md,
"What the sound needs first"); the knowledge base's table styles for the frame.
