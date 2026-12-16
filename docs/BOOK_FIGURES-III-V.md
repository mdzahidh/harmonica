# The book's figures and sounds, Parts III to V: specifications

The same shape as docs/BOOK_FIGURES.md, for Chapters 14 to 22 and Breakout B; to be merged into it. For each
figure a chapter asks for (`::figure <id>`) that is not yet built: what it shows, what the reader does with it,
every number it uses (derived), and the app code it can reuse. The sounds (`::listen <id>`) follow in one table.
Written 2026-12-15 with the chapters.

**Rules and conventions** are those of BOOK_FIGURES.md (drawn by the app's own code; numbers from tested pure
functions; a sound starts only on a click, is quiet, and ends; A4 = 440 Hz; "pure minus fret"). From Part II on a
figure is mostly a piece of the app itself (the map, the neck, the move diagram, the 12-bar strip) cut to what the
chapter names, so most of these specifications say which view, in which state, and what the reader may change.

**Figures of Part I and Part II used again here:** `map-piece` (14, 16), `platform` (14, 18, 20; three new presets
below), `chord-grids` (15, 16, 18, 19, 20; Part II's figure, with its `chords=` parameter, and here also `grips=`
for a grip that is not the app's first choice: a list of six-character grips, `x` for a string not played).

**The chapters name their notes** (C in Parts III and IV, A in Part V), so each figure opens on the key its
chapter names; following the key on screen waits on the same format change as in Part I.

---

## Chapter 14

### `flip` (14a) · interactive, a piece of the app's map

**Shows.** The chord named, as its triangle on a small piece of the map, with the three triangles that share an
edge with it drawn faintly. Under the map, the move diagram (`move-diagram`) of the last flip made.

**The reader** clicks an edge: the triangle turns over it (a short motion that ends), the new chord sounds, the
edge's letter (P, R or L) shows on it, and the move diagram redraws. A click on the same edge flips back. A
"start again" button returns to the chord the figure opened on.

**Parameters.** `key=C chord=C`.

**Numbers.** For a major chord with root r (frets above C, mod 12): P keeps r and r + 7 and moves r + 4 → r + 3
(1 fret); R keeps r and r + 4 and moves r + 7 → r + 9 (2 frets); L keeps r + 4 and r + 7 and moves r → r − 1
(1 fret). For a minor chord with root r: P moves r + 3 → r + 4; R moves r → r − 2; L moves r + 7 → r + 8.
From C: P → Cm (E → E♭), R → Am (G → A), L → Em (C → B). From Am: P → A (C → C♯), R → C (A → G), L → F (E → F).
The chain P, L, R from C: Cm, A♭, Fm. Each flip is its own reverse.

**Reuse.** `map-piece` for the drawing; the moves from `src/view/transitions.ts` (the P, R, L rows); the map's own
P, R, L badges.

### `move-diagram` (14b in part, 16b, and the outline's "move diagram for two chords") · still, the app's own

**Shows.** One chord change as the app's line diagram: the first chord's notes above, the second's below, on one
scale of half steps drawn to scale; a level line for each held note, an arrow for each note that moves, labeled
in frets (+2, −1).

**The reader** clicks it to hear the two chords (on the frets, close position), the held notes ringing through.

**Parameters.** `from=C to=Am`. A four-note chord is written as the app reads it (`from=A7 to=Dm`,
`from=G7 to=C`). `key=` is optional and adds the two numerals in that key.

**Numbers** (the pairing is VL's: the fewest frets in all, each note to a different note).

| from → to | Held | Moves | Frets in all |
|---|---|---|---|
| C → Am | C, E | G → A +2 | 2 |
| C → Cm | C, G | E → E♭ −1 | 1 |
| C → Em | E, G | C → B −1 | 1 |
| C → F | C | E → F +1, G → A +2 | 3 |
| C → G | G | C → B −1, E → D −2 | 3 |
| C → D | | C → D, E → F♯, G → A, +2 each | 6 |
| A7 → Dm (15) | A | C♯ → D +1, G → F −2, E → D −2 or E → F +1 | as the app draws it |
| G7 → C (15) | G | B → C +1, F → E −1, D → C −2 | |
| D♭7 → C (15) | | D♭ → C −1, F → E −1, C♭ → C +1, A♭ → G −1 | 4 |
| Fm → C (16) | C | F → E −1, A♭ → G −1 | 2 |
| C → A♭ (16) | C | E → E♭ −1, G → A♭ +1 | 2 |
| C → E (16) | E | C → B −1, G → G♯ +1 | 2 |
| C → A♭m (16) | | C → C♭ −1, E → E♭ −1, G → A♭ +1 | 3 |

**Reuse.** `src/view/lineDiagram.ts`, fed by `vl` (`src/core/cd.ts`) for triads and by the app's transitions for
four-note chords.

### `neck-triads` (14b, 18a) · interactive, the app's neck

**Shows.** The app's neck with the chords named drawn as close triads on one set of three neighboring strings,
each shape's notes joined.

**The reader** steps through the chords with next / back: the notes two neighbors share stay lit, and the note
that moves carries its arrow and its frets. With one chord only (`chords=C`), the steps are that chord's forms up
the neck (Chapter 18): each carries its lowest note's name and, from Intermediate, "root position", "1st
inversion", "2nd inversion". A click sounds the shape.

**Parameters.** `key=C chords=C,Am,F,Dm set=3-1` (the string set as the app names it: `6-4`, `5-3`, `4-2`,
`3-1`).

**Numbers.** Frets on strings 3, 2, 1 (G, B, E).
- Chapter 14, nearest the nut: C 0 1 0 (G C E); Am 2 1 0 (A C E); F 2 1 1 (A C F); Dm 2 3 1 (A D F). Moves: G → A
  +2 (R); E → F +1 (L); C → D +2 (R).
- Chapter 18, the forms of C: 0 1 0 (G C E, the 5th lowest); 5 5 3 (C E G, the root lowest); 9 8 8 (E G C, the
  3rd lowest); 12 13 12 (the first again, an octave up).
- Chapter 18, I, IV and V within four frets: C 5 5 3 (C E G); F 5 6 5 (C F A); G 4 3 3 (B D G). Frets 3 to 6.

**Reuse.** `closeTriads` (`src/view/voicings.ts`) and the neck's Triads layer (`src/view/neckDock.ts`).

---

## The sounds (`::listen`)

String tones (the book's tone), on the frets unless "pure" is said. Each is also drawn: by the figure nearest it,
or as a small strip under the button (the notes as bars; a moving note as a bar that steps).

| id | Chapter | What plays |
|---|---|---|
| `one-note-moves` | 14 | Three pairs, each pair twice, 1.5 s a chord, the two held notes not re-struck: G3 C4 E4 (196.00, 261.63, 329.63 Hz) → G3 C4 E♭4 (311.13): the top note moves; G3 C4 E4 → A3 C4 E4 (220.00): the bottom note moves; G3 C4 E4 → G3 B3 E4 (246.94): the middle note moves. |
