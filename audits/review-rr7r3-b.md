# Review RR7.1 (fresh, third round), pass B: the book, Chapters 2, 5, 6, 7 and 8, with their figures and sounds

Date: 2026-12-15 · Branch `key-story`, commit 674243a · Read-only review; no code changed.

## Method

**Read first:** CLAUDE.md, docs/MUSICIAN_BRIEF.md, AUDIT.md §1–§2, docs/GOALS.md (§1–§2), docs/BOOK_FORMAT.md. Not read:
audits/ (other passes), the feedback, batch and nightly logs, ERRATA.md, git messages, the deleted book.

**Slice:** `src/book/ch02-two-notes.md`, `ch05-family-ties.md`, `ch06-the-bargain.md`, `ch07-never-comes-home.md`,
`ch08-the-map-is-a-window.md`: every sentence, table, exercise and number, at each level; the figures they name
(`figures/twoNotes.ts`, `roughness.ts`, `pitchRows.ts`, `twelveTies.ts`, `intervalTable.ts`, `tieSteps.ts`,
`commaLoop.ts`, `priceList.ts`, `walk.ts`, `mapPiece.ts`, `window.ts`, `lattice.ts`) and the sounds (`listen.ts`), with
`tuning.ts`.

**How each claim was judged.**
- Ratios, cents (1200·log₂), beat rates, harmonic meetings, lattice steps (a, b) = 3ᵃ·5ᵇ, the loop, the commas, the
  proof, the determinant, the drift and the 70.04° angle: recomputed by hand and with a throwaway script
  (`$TMPDIR`, `npx tsx`) that calls `tuning.ts`.
- Chapter 2's roughness numbers: recomputed with `roughness` and `roughnessCurve` in `tuning.ts` (12-TET, six harmonics,
  strengths 1/k), at E2, F2, A2, C3, E3, A3, C4, A4, and with 1, 2, 4, 6, 8, 9 harmonics; the pure-tone curve
  (`pairRoughness`) for where it peaks; and once more with the product weighting of the two strengths, to see which
  statements depend on that choice.
- Fingerings and chimes: laid out string by string (E A D G B E), chime nodes as fractions of the string.
- What a figure shows or plays: read from its code, and for the map pieces, the slider's snap, the roughness figure's
  readout and the interval table's rows, run in a temporary happy-dom test (removed with `bin/tidy`). The app's TD and
  TD₁₂ for two notes: run through `td`, `td12`, `pcTD` in `src/core/cd.ts`; the map's window for C through `buildMap`.
- Theory and teaching: against common-practice teaching (Kostka–Payne, Aldwell–Schachter), Persichetti's
  *Twentieth-Century Harmony*, Plomp and Levelt (1965), Sethares (1993), Zwicker's critical bands, as I know them.

**What holds (checked and found right).** Every ratio, cents value and beat rate in the five chapters other than the
items below: Chapter 2's meeting table (880 … 7040 Hz), 10.4 / 0.9 / 5.2 beats, the chime experiment (0.37 Hz, one
swell in 2.7 s; 4.37 Hz), the 26 Hz half step at 440 Hz, 22.7 and 90.8 Hz for F–A, the model's 0.42 / 0.32 / 0.16 /
0.12 on middle C, the curve's peak at 90¢, its dips (316, 386, 498, 702, 884¢, the 5th deepest) and the rise at the
major 7th (1123¢); every fingering in Chapter 2 (B string 10 = A4, top string 12 = E5, 6 = B♭4, 7 = B4; F2/A2 and
F4/A4; A2 against B♭2 and B2 on the low E string). Chapter 5's degree and interval tables, every tie, the folded
pairs, the inversion table, the odd limits and their logs, harmonics 3 to 19 in cents, the tritone's three readings,
the drone exercise. Chapter 6's loop (80/81 after one lap, 107.5¢ after five; `LOOP` and its lattice points agree),
the two Ds, 32/27, 40/27 = 680.4¢, 5.4 beats on D3, the price table, the G-string numbers (15.6¢, 3.5 beats), the
comma shares (1.955, 7.820, 13.686, 15.641). Chapter 7's commas (23.460, 21.506, 41.059, 62.565, 1.954¢), the proof,
223.0 and 429.7 Hz, the chime tuning ((4/3)⁴ × 5/4 = 320/81, the top string 80/81 flat, 4.1 beats). Chapter 8's
edges and inversions, the fold (24 and 12 half steps), the determinant 12, the drift checks, the harmonic-7 table,
the angle. The ten sounds play what their captions say (one caption's wording aside, RR3B19).

**Not verified.** No source was opened (no network): the history and the citations are judged from memory and said so
below. "The app writes both, as in M3 (3)" (Chapter 5): the neck's table shows a degree with the short interval name
beside it, but I did not find that exact form on a screen. The running app's twin arrow (Chapter 8) was read from the
map's code, not clicked. Many of these chapters' key terms have no lookup entry yet (of Chapter 2's six, only `ratio`);
BOOK_FORMAT.md says the book's tests list those, so it is not raised as a finding.

**Result:** 1 High, 9 Medium, 15 Low.

## Findings

### RR3B1 · High · ch08-the-map-is-a-window.md: "every solid line" is false on the Beginner's map
**Text.** (story, every level) "So every solid line on the map joins a note to one of its two nearest relatives: its
harmonic 3 or its harmonic 5."
**What is wrong.** At Beginner the map draws all three kinds of edge solid; the minor-3rd edge is dotted only from
Intermediate (`mapView.ts`: `const dot = d3 && !beginner`). So for a Beginner the sentence is false for one side of
every triangle, in the figure directly under it.
**Derivation.** `map-piece key=C notes=C,G,E` drawn at Beginner: 3 edges, 0 dotted (Intermediate and Advanced: 3
edges, 1 dotted). The solid line E–G joins E to G, and G is neither E's harmonic 3 (B) nor its harmonic 5 (G♯): E and
G are siblings, harmonics 5 and 6 of C. The same holds for `chords=C,Am` (5 edges, 0 dotted at Beginner).
**Proposed.** "So a level line on the map joins a note to its harmonic 3, and a line up the slant joins it to its
harmonic 5: its two nearest relatives. A line slanting down joins those two relatives to each other, and closes the
triangle." (True at every level; the Intermediate section "The edges" then adds that this third line is drawn dotted.)
**Evidence:** run through `mapPiece` (happy-dom) at the three levels; read from `mapView.ts`. **Breaks:** KB-2

### RR3B2 · Medium · ch02-two-notes.md: "half step", "whole step", "the 4th" and the figure's P5 / m2 / TT reach the Beginner unexplained
**Text.** (story) 'High on the neck, "close" means about a half step.' · "And the half step is the roughest of the
twelve." · "there a whole step rubs as much as a half step." · "The simple intervals, the octave, the 5th, the 4th and
the 3rds". The figure `two-notes` labels its thirteen stops P1 m2 M2 m3 M3 P4 TT P5 m6 M6 m7 M7 P8.
**What is wrong.** A term reaches a level before it is explained. Neither the tour nor Chapter 1 uses "half step" or
"whole step"; "half step" is defined in Chapter 4 ("one **half step**, the step from one fret to the next"), "whole
step" is defined nowhere in Chapters 1 to 9, "the twelve" are first counted in Chapter 5, and the letters P, M, m are
explained in Chapter 5's Intermediate section. The Beginner is told "Set the figure to the 5th" and must find a button
marked P5; "the fret above the A" is marked m2; TT is explained nowhere in this slice.
**Derivation.** grep of `tour-from-a-string.md`, `ch01` to `ch09` for the two terms; `twoNotes.ts` `ABBR`.
**Proposed.** Line 24: "… B♭, the note one fret above A. One fret is a **half step**; two frets are a whole step." ·
Line 137: "And the half step is the roughest interval inside the octave." · Line 135: "The simple intervals, the
octave, the 5th and the major 3rd among them, are the ones where harmonics land together." · In the figure, label the
stops by fret count or by the words the chapter uses (5th, major 3rd, half step) at Beginner; keep P5, M3 from
Intermediate.
**Evidence:** derived; read from code. **Breaks:** KB-2

### RR3B3 · Medium · ch02-two-notes.md + twoNotes.ts: the figure cannot "nudge the upper note a hair off the 5th"
**Text.** "Now nudge the upper note a hair off the 5th. The meeting places split in two: pairs of harmonics that almost
agree. … They **beat**: the sound swells and fades, slowly, like breathing."
**What is wrong.** The slider snaps to a stop whenever it is within 12¢ of one (`settle`), so the smallest nudge the
reader can make is 12¢. There the first pair (A's harmonic 3, E's harmonic 2) beats 9.2 times a second and the next
two pairs 18 and 28 (the last labeled "rough"): a flutter, not a slow swell. The figure does not show what the text
says.
**Derivation.** `settle(702.1, true)` = 5th, `settle(713, true)` = 5th, `settle(714.1, true)` = none. At 12¢ off:
2 × 660 × (2^(12/1200) − 1) = 9.2 Hz. The slow swell the text wants is one click away: "On the frets" puts the E at
659.26 Hz, 2.0¢ low, and the three pairs beat 1.5, 3.0 and 4.5 times a second.
**Proposed.** "Now switch the figure to "On the frets". The E moves a hair off the pure 5th, and the meeting places
split in two: pairs of harmonics that almost agree." (Or narrow the snap to about 1¢ so that a small drag stays where
it is put.)
**Evidence:** run through `settle`; read from code. **Breaks:** KB-2

### RR3B4 · Medium · ch02-two-notes.md: Plomp and Levelt's listeners judged consonance, not roughness
**Text.** (story) "Hermann von Helmholtz gave this account of it in 1863, and Plomp and Levelt measured it in 1965."
(Advanced) "The pair was judged roughest when the tones were about a quarter of a **critical band** apart, and smooth
once they were more than a whole band apart."
**What is wrong.** A claim stronger than its evidence, in the one chapter that separates the two ideas ("Roughness is
one part of what listeners call dissonance"). Plomp and Levelt asked listeners to rate pairs of plain tones for
consonance; the paper's own words, quoted in the chapter's source note, are "the most dissonant intervals" and
"evaluated as consonant". That the judgment follows the roughness of the beats is their (and Helmholtz's) reading of
the result.
**Proposed.** Story: "… in 1863, and in 1965 Plomp and Levelt measured how far apart two plain tones must be before
listeners stop hearing them clash." Advanced: "The pair was judged least consonant when the tones were about a quarter
of a **critical band** apart, and consonant once they were more than a whole band apart. They put the clash down to
the roughness of the beats, as Helmholtz had."
**Evidence:** derived (from the paper's abstract as the chapter's own note quotes it, and from memory of the paper).
**Breaks:** KB-2

### RR3B5 · Medium · ch02-two-notes.md: "sharp" and "mild" are one author's terms, given as "harmony teaching" and as "the ear's sorting"
**Text.** (Intermediate) "{practice} No, and harmony teaching has names for the difference. It sorts the dissonances
by ear into two kinds." (Advanced) "Set the model beside the ear's sorting into sharp and mild dissonances … Within
each pair it agrees with the ear … Across the pairs it does not."
**What is wrong.** Sharp (minor 2nd, major 7th) and mild (major 2nd, minor 7th) dissonances are Vincent Persichetti's
classes (*Twentieth-Century Harmony*, 1961, ch. 1), taken up since in jazz and arranging teaching. The common-practice
textbooks the chapter has just leaned on (Kostka–Payne, Aldwell–Schachter) make no such division: there a dissonance
is a dissonance, treated by preparation and resolution. So one school's term is presented as the teaching (CLAUDE.md:
"do not present one school's term as the only one"), the person behind the idea is not named (G8), and in the Advanced
paragraph a composer's classroom sorting is called "the ear's", against which a model of hearing is then scored: that
reads as hearing research, which it is not. The classes themselves are stated correctly, the tritone included (he
calls it ambiguous).
**Proposed.** Intermediate: "{practice} No. The composer Vincent Persichetti, in a harmony book of 1961, sorted the
dissonances by ear into two kinds, and the names have stuck in jazz and arranging teaching." Advanced: "Set the model
beside Persichetti's sorting into sharp and mild dissonances … Among the 2nds, and among the 7ths, it agrees with him:
the sharp one is the rougher. Between a 2nd and a 7th it does not. The whole step, a mild dissonance, comes out twice
as rough as the major 7th, a sharp one."
**Evidence:** derived (from knowledge of the three textbooks; none opened). **Breaks:** KB-2

### RR3B6 · Medium · ch02-two-notes.md + roughness.ts: "Where the dips are does not [depend on the mix]" is contradicted by the figure's own readout
**Text.** "How deep each dip is depends on the mix of harmonics. Where the dips are does not." Caption: "Change the
number of harmonics and watch the dips deepen or fill in."
**What is wrong.** With the control the caption invites the reader to use, the dips move. A dip sits at p/q only if
the lower note has harmonic p and the upper has harmonic q; with fewer harmonics the curve's minima are just the
troughs between two rough zones, and they sit elsewhere. The figure marks them with a dot and prints them.
**Derivation.** `roughnessCurve(C4, n)`, local minima: n = 2: one dip, at 726¢ (no simple ratio: 3/2 needs the lower
note's harmonic 3); n = 4: 498, 702, **901**¢ (5/3 is 884¢ and needs harmonic 5); n = 6: 316, 386, 498, 702, 884;
n = 8: 232, 267, 316, 386, 498, 583, 702, 814, 884, 969. The figure's readout: "2 harmonics each, over middle C: dips
at 726¢."
**Proposed.** "How deep a dip is depends on the mix of harmonics. Where it is does not, so long as the two harmonics
that meet there are both in the sound: a 5th needs the lower note's harmonic 3, a major 6th its harmonic 5. Take those
away and the dip drifts off or fills in."
**Evidence:** run through `roughnessCurve` and `roughnessFigure`. **Breaks:** KB-2

### RR3B7 · Medium · roughness.ts: the curve is cut flat at the top on "Open A" and at 8 harmonics
**Text.** Caption of `roughness-curve`: "The ridge is highest beside the unison …"; Chapter 2: "On the lowest strings
… a whole step rubs as much as a half step."
**What is wrong.** The figure draws `Math.min(r, 0.45)`. The model exceeds 0.45 exactly where the chapter's
low-string claim would be seen, so the figure shows a flat plateau the model does not have, and a reader cannot read
which of the half step and the whole step is rougher there.
**Derivation.** `roughnessCurve`: open A, 6 harmonics: peak 0.490 at 193¢, drawn flat from 106¢ to 297¢; open A, 8
harmonics: peak 0.569 at 170¢, flat from 62¢ to 462¢ (a third of the octave); middle C, 8 harmonics: peak 0.478, flat
from 57¢ to 130¢.
**Proposed.** Scale the axis to the curve drawn (or set the top at 0.6, above every setting's peak: the largest is
0.569).
**Evidence:** run through `roughnessCurve`; read from code (`TOP = 0.45`). **Breaks:** KB-2

### RR3B8 · Medium · ch05-family-ties.md: the app's TD for the tritone is not log₂45
**Text.** (:::math) "| ♭5 | 1 and 45 | 45 | 5.492 |" … "The last column is exactly what the app's **tonal distance**
(TD) reads for two notes: log₂ of the odd limit."
**What is wrong.** For the tritone the app's TD reads 4.644, not 5.492. TD takes the cheapest of the lattice copies
of the second note (the copies a comma apart), and for six frets that is 25/18 (two 5ths down, two major 3rds up; odd
parts 9 and 25, odd limit 25, log₂25 = 4.644), not 45/32 (odd limit 45). So "exactly" fails on the last row. The other
ten rows agree.
**Derivation.** `td([[0,0]], [p])` in `src/core/cd.ts` for the eleven frets: 3.907, 3.170, 2.322, 2.322, 1.585,
**4.644**, 1.585, 2.322, 2.322, 3.170, 3.907. 25/18 = 568.7¢ is a 5-limit tritone on the map (the point (−2, 2)).
**Proposed.** "For the first five rows the last column is exactly what the app's **tonal distance** (TD) reads for
two notes: log₂ of the odd limit. For the tritone TD reads 4.644: it takes the simplest pure ratio on that fret, and
25/18 (odd limit 25) is simpler than 45/32."
**Evidence:** run through `td`. **Breaks:** KB-2

### RR3B9 · Medium · ch06-the-bargain.md: "Everything in the price list is a sum of those two numbers" is false for harmonic 7
**Text.** (:::math) "Everything in the price list is a sum of those two numbers: the minor 3rd is a 5th less a major
3rd, so it is off by 1.955 + 13.686 = 15.641¢."
**What is wrong.** The price list (the figure, and the table two sections up) has eight rows, and the last is
harmonic 7 (7/4), 31.2¢ from its fret. 7 is a prime the two commas do not contain, so 31.174¢ is no sum of 1.955 and
13.686.
**Derivation.** 1200·log₂(7/4) = 968.826; 1000 − 968.826 = 31.174. Every whole-number mix m·1.955 + n·13.686 comes from
a ratio 3ᵃ·5ᵇ; 7/4 is not one (Chapter 7's own argument).
**Proposed.** "Every row of the price list but the last is a sum of those two numbers: … Harmonic 7 is outside the
scheme: 7 is another prime, and its 31.2¢ comes from neither comma."
**Evidence:** derived. **Breaks:** KB-2

### RR3B10 · Medium · ch02-two-notes.md: the "In short" files a result of the chapter's model under {hearing research}
**Text.** "{hearing research} … so for notes with harmonics the simple ratios are the smooth ones and the half step is
the roughest; on the lowest strings a whole step matches it." Story: "On the lowest strings the ear's rough zone is
wider, and there a whole step rubs as much as a half step."
**What is wrong.** The first half is established (Plomp and Levelt's own curve for tones of six harmonics shows it).
"On the lowest strings a whole step matches it" is this chapter's computation: one fitted curve, strengths 1/k, six
harmonics, each pair weighted by the weaker partial. The exercise says so honestly ("in the chapter's model the two
are level"); the summary and the story state it as a fact about ears. It also leans on a choice the chapter's own
note marks unchecked: weight each pair by the product of the two strengths instead, and at the open A the whole step
leads by 24% (0.289 against 0.233), and at the low E the tritone (0.293) passes the half step (0.242), which would
also undo Chapter 5's "less rough than the half step at every pitch tried".
**Derivation.** `roughness`, min weighting: A2 0.443 / 0.490, E2 0.475 / 0.552 (half step / whole step). Product
weighting, same constants: A2 0.233 / 0.289, E2 0.242 / 0.310, tritone at E2 0.293.
**Proposed.** In short: "{hearing research} … the simple ratios are the smooth ones and the half step is the
roughest." and, as its own line, "{worked out} In the chapter's model the rough zone widens toward the low strings
until, on the two lowest, a whole step scores as high as a half step." Story: "On the lowest strings the ear's rough
zone is wider, and in this chapter's model a whole step there rubs as much as a half step."
**Evidence:** run through `roughness`, and a copy of it with product weighting. **Breaks:** KB-2

### RR3B11 · Low · ch02-two-notes.md: the printed products do not follow from the printed factors
**Text.** "5 × 261.63 = 1308.13 Hz", "4 × 329.63 = 1318.51 Hz", "3 × 261.63 = 784.88 Hz", "2 × 392.00 = 783.99 Hz".
**What is wrong.** A reader who multiplies gets 1308.15, 1318.52, 784.89 and 784.00. The products were taken from the
unrounded pitches. The beat rates (10.4, 0.9) are right either way.
**Proposed.** Print the products of the printed factors (1308.15, 1318.52, 784.89, 784.00), or write "≈".
**Evidence:** derived. **Breaks:** KB-2

### RR3B12 · Low · ch06-the-bargain.md: "2 × 217.53 = 435.05" and "2.0 + 13.7 = 15.6"
**Text.** "3 × 146.83 = 440.49 against 2 × 217.53 = 435.05." · "is then 2.0 + 13.7 = 15.6¢ narrow".
**What is wrong.** 2 × 217.53 = 435.06 (and unrounded, 435.059, which also rounds to 435.06). 2.0 + 13.7 = 15.7; the
true sum is 1.955 + 13.686 = 15.641, so 15.6 is the right answer to a sum the line does not show.
**Proposed.** "… against 2 × 217.53 = 435.06." · "is then 1.96 + 13.69 = 15.6¢ narrow" (or "2.0¢ and 13.7¢ together:
15.6¢ narrow").
**Evidence:** derived. **Breaks:** KB-2

### RR3B13 · Low · ch02-two-notes.md: "about half the half step's" is two fifths on the figure's own note
**Text.** "So this is the fainter rub: in the model, about half the half step's." Two paragraphs on: "the half step
0.42 … the major 7th 0.16".
**What is wrong.** 0.164 / 0.420 = 0.39 on middle C, the figure's note and the note of the numbers printed beside it
(0.47 an octave lower). "About half" is loose against 0.16 / 0.42.
**Proposed.** "in the model, about two fifths of the half step's."
**Evidence:** run through `roughness`. **Breaks:** KB-2

### RR3B14 · Low · ch02-two-notes.md: "pair" means two different things in two neighboring sections
**Text.** (Advanced) "Within each pair it agrees with the ear … Across the pairs it does not." (Intermediate, "Sharp
and mild") "Each row is one pair of notes turned over".
**What is wrong.** In the table a pair is a row (half step with major 7th). In the Advanced paragraph the pairs are
the 2nds and the 7ths, across the rows. Read with the table's meaning the Advanced sentence is false (within the sharp
row, 0.42 against 0.16).
**Proposed.** As in RR3B5: "Among the 2nds, and among the 7ths, … Between a 2nd and a 7th it does not."
**Evidence:** derived. **Breaks:** KB-2

### RR3B15 · Low · ch02-two-notes.md: "consonance (smooth) and dissonance (rough)" is the acoustic gloss, not the textbooks' definition
**Text.** (Intermediate) "The standard words for the result are **consonance** (smooth) and **dissonance** (rough)."
**What is wrong.** The harmony textbooks the next paragraph cites define the two by stability: a consonance can stand,
a dissonance wants to move on (which is how a 4th above the bass can be a dissonance while being smooth). The
Advanced section and the "In short" then say roughness is only one part of dissonance, which sits awkwardly on a
gloss that equates them.
**Proposed.** "The standard words are **consonance**, for intervals that sound smooth and at rest, and
**dissonance**, for those that sound rough or restless."
**Evidence:** derived. **Breaks:** KB-2

### RR3B16 · Low · ch02-two-notes.md: "sweet … 90.8 Hz apart" falls just short of the rule stated two sentences earlier
**Text.** "smooth once they were more than a whole band apart … roughly 100 Hz wide" then "sweet two octaves up
(349.23 and 440.00 Hz, 90.8 Hz apart)".
**What is wrong.** 90.8 Hz is less than the 100 Hz band just given, so by the stated rule the pair is not yet clear.
The conclusion is right (the model gives 0.144 against 0.474 for the low pair); the worked line overreaches a little.
**Proposed.** "… and are sweet two octaves up (349.23 and 440.00 Hz, 90.8 Hz apart, nearly a whole band)."
**Evidence:** derived; run through `roughness`. **Breaks:** KB-2

### RR3B17 · Low · ch05-family-ties.md: the VL sentence explains a column the table does not have; "the usual scale" (unsure)
**Text.** "The app's VL counts frets the shorter way round, so the 7, eleven frets up, is VL 1: one fret under the
octave ([[kb:vl]])." · "That choice is a convention: the usual scale of **just intonation**".
**What is wrong.** The interval table's columns are Frets, Degree, Interval, Pure ratio, Tie, The fret, TD₁₂, Scale:
no VL, so the sentence has nothing to point at. Second point, unsure: several twelve-note just scales are in use; the
commonest five-limit one takes 9/5 for the ♭7 where this table takes 16/9, so "the usual scale" claims a little much
if "that choice" is read as all three choices and not the tritone's alone.
**Proposed.** Drop the VL sentence here (it belongs where VL is on screen). · "That choice is a convention: 45/32 is
the tritone of the usual just major scale."
**Evidence:** run through `intervalRows`; derived (the second from memory: unsure). **Breaks:** KB-2

### RR3B18 · Low · ch06-the-bargain.md: with the higher D, D minor's 5th is sour too; "This is the loop's fault" has lost its subject
**Text.** "Choose the higher D and the G chord is pure, but D minor's ♭3 (D to F) is 32/27 … Either way one chord pays
the whole 21.5¢." · "The seventh 5th of the scale, B–F, is the key's tritone. This is the loop's fault, seen standing
still."
**What is wrong.** With D = 9/8, D minor is 9/8, 4/3, 5/3: its ♭3 is a comma narrow and so is its 5th (40/27), the
very 5th the story calls sour; naming only the ♭3 undersells it. In the second passage "This" follows the tritone
sentence and reads as if the tritone were the loop's fault.
**Proposed.** "… but D minor's ♭3 (D to F) is 32/27, 294.1¢, where a pure one is 6/5, 315.6¢, and its 5th (D to A) is
the sour 40/27." · Move the sentence up: "D–A is narrower than 3/2 by 81/80, the same 21.5¢: the loop's fault, seen
standing still. …" and end the section "The seventh 5th of the scale, B–F, is the key's tritone."
**Evidence:** derived. **Breaks:** KB-2

### RR3B19 · Low · ch07-never-comes-home.md: wording in three places
**Text.** (a) "It only moves a 3 or a 5 to the other side of the same sum." (b) Caption of `three-thirds`: "the place
you arrived, together with the octave of home: a rough near-octave." (c) "Every note name on it, every C and every E,
is really a whole family of slightly different pitches. The small gaps between members of a family have a name. They
are **commas**."
**What is wrong.** (a) It is a product, and in American usage a sum is an addition. (b) What sounds is 429.69 Hz with
440 Hz: two notes 41¢ apart, a near-unison; the arrival is a near-octave of home, the pair heard is not. (c) True of
the syntonic comma only. The Pythagorean comma, both dieses and the schisma, named in the next section, separate
notes of different names (from C: B♯, B♯, D𝄫, B♯), and the walk figure says so: from its home A, twelve steps right
reads "G𝄪 at (12, 0)". A reader who looks will see a comma between two different names.
**Proposed.** (a) "… to the other side of the same equation." (b) "… together with the octave of home: nearly the
same note, and rough." (c) After "They are **commas**": "A comma can also lie between two different names that share
a fret: twelve 5ths up from C is a B♯, a quarter of a fret above C."
**Evidence:** derived; (b) read from `listen.ts`; (c) run through `latticeName`. **Breaks:** KB-2

### RR3B20 · Low · ch08-the-map-is-a-window.md + window.ts: the text and its figure sign the drift opposite ways
**Text.** (:::math) "at the point (a, b) the fret is sharp of the pure pitch by 13.686·b − 1.955·a cents". The
figure's readout: "each point's drift from its fret, 1.955·a − 13.686·b cents from home", and its labels (E, one step
up, reads −13.7¢).
**What is wrong.** Both are right and each says which way it counts, but the reader sets +13.69 in the text beside
−13.7 in the figure for the same point. One thing, one sign (G9).
**Proposed.** Write the text the figure's way: "at the point (a, b) the pure pitch lies 1.955·a − 13.686·b cents above
its fret (below, where that is negative). Check: (4, −1) → 7.82 + 13.69 = 21.51: the fret is 21.5¢ flat. (0, 3) →
−41.06: the fret is 41.1¢ sharp. (12, 0) → 23.46: the fret is 23.5¢ flat."
**Evidence:** derived; read from code. **Breaks:** KB-2

### RR3B21 · Low · window.ts: in "Frets" a click plays the twins a comma apart
**Text.** Caption: "flip the switch from "pure pitches" to "frets" and watch which points turn out to be the same
note."
**What is wrong.** In the figure's "Frets" setting a click on a point plays it and its twins at their pure pitches
(`hz` does not look at the switch) and prints two different frequencies, in the setting whose point is that they are
one note.
**Proposed.** In "Frets", sound the one fretted pitch (once), and keep the two pure pitches for "Pure pitches".
**Evidence:** read from code. **Breaks:** KB-2

### RR3B22 · Low · ch08-the-map-is-a-window.md: a derived statement under {hearing research}
**Text.** "{hearing research} A triangle pointing up is Chapter 3's fused chord: a root with its harmonics 3 and 5."
**What is wrong.** That the triangle is a root with its harmonics 3 and 5 is worked out; only "fused" is hearing
research, and it is Chapter 3's. The label claims more than the line holds.
**Proposed.** "{worked out} A triangle pointing up is a root with its harmonics 3 and 5: the chord that Chapter 3
found to fuse." and "{hearing research} Nothing new: fusion is Chapter 3's."
**Evidence:** derived. **Breaks:** KB-2

### RR3B23 · Low · ch02-two-notes.md: Plomp and Levelt's own curve for string-like tones goes uncredited
**Text.** "Add up the roughness of every pair of harmonics in two string tones and you get one curve across the
octave."
**What is wrong.** Nothing false; the sum is theirs (the paper's closing section adds the simple-tone curve over the
pairs of partials of two tones of six harmonics, on 250 Hz, and gets the dips at the simple ratios), and the figure's
default of six harmonics repeats it. G8 asks that the people behind an idea be named. From memory of the paper; see
the verify notes.
**Proposed.** "Plomp and Levelt did the sum themselves: add up the clash of every pair of harmonics in two tones of
six harmonics each and you get one curve across the octave." (After the paper has been opened.)
**Evidence:** derived (from memory). **Breaks:** KB-2

### RR3B24 · Low · ch06-the-bargain.md: "onto the low E string's own harmonic 5" is an octave out
**Text.** "You have lowered its 3, the G♯, onto the low E string's own harmonic 5."
**What is wrong.** The G string's 1st fret is G♯3 (207.65 Hz); the low E's harmonic 5 is G♯4 (412.03 Hz). What goes
still is G♯3's harmonic 2 against it. Chapter 5 does say a harmonic keeps its name an octave down, so this is a
wording point.
**Proposed.** "You have lowered its 3, the G♯, until it sits an octave under the low E string's own harmonic 5."
**Evidence:** derived. **Breaks:** KB-2

### RR3B25 · Low · tuning.ts (comment): the roughness constants are cited to the wrong place
**Text.** "`RG = { b1: 3.5, b2: 5.75, dstar: 0.24, s1: 0.021, s2: 19 }` … (Sethares, Tuning, Timbre, Spectrum, Scale,
app. E)".
**What is wrong.** Not shown to a user. As I know the two sources, 3.5, 5.75, 0.24, 0.021, 19 are the 1993 paper's
figures, and the book's program has 3.51, 5.75, 0.24, 0.0207, 18.96; weighting a pair by the smaller strength is the
book's program, the product is the paper's. The code mixes the paper's constants with the book's weighting, which is
defensible, but the comment should say so. See RR3B10 for what turns on the weighting.
**Proposed.** Correct the comment once the sources are opened.
**Evidence:** read from code; from memory of the sources (unsure). **Breaks:** KB-2

## The verify notes

**ch02-two-notes.md**
- "Early medieval theory counted only the octave, the 5th and the 4th as consonances …": **confirmed from knowledge,
  not opened.** The Pythagorean consonances of Boethius are the octave, 5th and 4th (with the 12th and double octave);
  3rds are classed as imperfect consonances in 13th-century theory (Johannes de Garlandia); 6ths are accepted later
  (14th century). The printed sentence says no more than that.
- McDermott, Lehr and Oxenham (2010) and Harrison and Pearce (2020): **citations and findings confirmed from
  knowledge** (Current Biology 20, 1035–1041: the preference goes with harmonicity, not with beating; Psychological
  Review 127, 216–244: interference, harmonicity and familiarity together). Not opened. The text names neither, and its
  sentence is a fair summary.
- Sethares's constants: **could not check against the source.** From memory the split is as the note guesses (paper:
  3.5, 5.75, 0.24, 0.021, 19, product of the strengths; the book's program: 3.51, 5.75, 0.24, 0.0207, 18.96, the
  smaller strength). The rounding moves nothing; the weighting does move the low-string statements (RR3B10). Open the
  paper before "less rough at every pitch tried" and "a whole step matches it" are taken as settled.
- "Above 500 Hz the critical band is about a fifth of the center frequency" (Zwicker): **confirmed from knowledge**
  (the textbook approximation: 100 Hz below 500 Hz, 0.2·f above). Not printed; "wider above" is safe.
- That Plomp and Levelt themselves summed their curve over pairs of harmonics: **confirmed from knowledge, not
  opened** (their curve for two tones of six harmonics on 250 Hz). It could be credited (RR3B23).
- The constants behind `roughness-curve`: the same as Sethares's, above. The caption's numbers were **recomputed
  today and hold** with the constants in `tuning.ts` (peak 90¢; dips 316, 386, 498, 702, 884¢; the 5th deepest at
  0.049; the rise at 1123¢).
- The musician's review block (not a verify note): its table of values was **recomputed and matches to three places**
  (E2 … A4, the 9-against-8 values, the one-harmonic values, M2 / M7 = 1.97, M7 / m2 = 0.39 at C4 and 0.47 at C3). Its
  Persichetti attribution is right as I know the book; the printed text does not make it (RR3B5).

**ch06-the-bargain.md**
- The date of Stevin's manuscript: **could not check.** As I know it the manuscript is undated, usually put about
  1605, and was first printed in 1884; printing no date is right.
- Lutes and viols fretted in or near equal temperament from the 16th century: **could not check.** Vincenzo Galilei's
  18 : 17 rule for placing frets (1581) is the usual evidence, and meantone frettings are also documented; leaving it
  unprinted is right.
- "Singers and players of unfretted instruments tend to move toward pure intervals on a held chord": **could not
  check; consistent with what I know.** Measurements are mixed (string players lean Pythagorean or equal in melody,
  toward pure in sustained chords; barbershop tunes pure by design). As a hedged {practice} line ("tend to", "on a held
  chord") it does not overclaim.

**ch05, ch07, ch08:** no verify notes. Chapter 8's source note (Euler, *Tentamen novae theoriae musicae*, 1739;
Oettingen and Riemann in the 19th century) and Chapter 6's (Benedetti's letters to Cipriano de Rore, about 1563,
printed 1585; Zhu Zaiyu, 1584) agree with what I know; none opened.
