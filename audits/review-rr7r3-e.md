# Review RR7.1 (fresh, third round), pass E: Chapters 15, 16, 17 and "Reading the symbols"

Date: 2026-12-15 · Branch `key-story`, commit badf7e6 · Read-only review; no code changed.

## Method

**Read first:** CLAUDE.md, docs/MUSICIAN_BRIEF.md, AUDIT.md §1–§2, docs/BOOK_FORMAT.md. Not read: other files in
`audits/`, the feedback, batch and nightly logs, ERRATA.md. (One slip: a `git log --oneline -3` on `symbols.md`
printed three commit subjects; nothing in them was used.)

**Slice:** `src/book/ch15-being-pulled.md`, `ch16-color-from-outside.md`, `ch17-the-key-under-your-hand.md`,
`symbols.md`; the figures they name (`move-diagram`, `dominant-of`, `shared-tritone`, `chord-grids`, `rings`,
`five-boxes`, `neck-box`) and the sounds (`with-its-dominant`, `tritone-swap`, `borrowed-loop`, `borrowed-ending`,
`phrase-home`).

**How each claim was judged.**
- Pitch classes, spellings, chord tables, numerals, flips (P, R, L), common tones and the 3 / 9 / 11 count of
  Chapter 16: by hand.
- Cents: 1200·log₂(7/5) = 582.51, 1200·log₂(10/7) = 617.49, 702.0 − 700, 386.3 − 400: recomputed.
- Every grip laid out string by string in standard tuning: x32010, x02020, xx0231, 320001, x4342x (D♭ F C♭ D♭),
  133211, 133111, 466544, 688766, 8-10-10-9-8-8, 022100, x35553, 87555x, xx-10-12-13-12, 577555, x02210, 07678x,
  and the C box's table (17 places). All sound what the text says and all are playable.
- The figures and sounds: run through the figures' own pure functions in a temporary test (removed):
  `moveOf`, `dominantFor`, `sixOf`, `tritoneSides`, `resolveOf`, `ringsOf`, `kept`, `boxesOf`, `boxes`,
  `boxShapes`, `shapeNo`, `PROGRAMS_35`, `gripOf`; the numbers of `symbols.md` through `vl`, `td`, `td12`, `group`.
- What the chapters say the app does: `readIn` (the chord panel's reading) for 14 chords in C major and 2 in
  A minor at the three levels; `halfSteps`; the code of `chordPanel.ts`, `neckDock.ts`, `transitions.ts`.
- "First taught" in `symbols.md`: a script found, for each mark, the first chapter and level whose text holds it.

**Confirmed by running, no finding:** the five secondary dominants and their borrowed notes; V7/x as the figure
writes it; the rings (3 / 9 / 11; C minor shares an edge with home, E, A, E♭, A♭ and F minor one corner, B♭ none);
the nine VL values of Chapter 16's table; the six boxes of C (0–3, 2–6, 4–8, 7–10, 9–13, 12–15) and the shape lit in
each; the numbering E 1, D 2, C 3, A 4, G 5 and A minor's box 1 at frets 4–8 with 577555; VL C→Am 2, C→G 3; TD₁₂
C→G 4.77, C→Fm 8.07; TD C→G 4.75; G near, Dm remote; every sound plays the chords its caption names.

**Not verified:** the pages in a browser (no screenshot taken; the figures were run as functions, not looked at);
`::show` targets were read from the code, not clicked; history was checked against memory of the published sources,
none opened.

**Result:** 1 High, 5 Medium, 13 Low.

## Findings

### RR3E1 · High · ch15-being-pulled.md: "Under 'in any key' it lists what leads to the chord": the app has no such list
**Text.** (Intermediate, "The list, read") "Under "in any key" it lists what leads to the chord whatever the key:
its own dominant 7th, the tritone substitute, and the three flips of [[ch14]], which work in both directions."
**What is wrong.** Nothing in the app shows that list. The only place the panel says "in any key" is the fold
"<chord> on its own, in any key", which is shown at Advanced only and holds "Resolves to": where the chord *goes*,
read from its own root. That is the opposite direction. The function that builds the list the text describes
(`movesToAnyKey`) is called only by an ⓘ fact (`toAny`) that no section of the panel uses. An Intermediate reader
sent to look for it finds nothing; an Advanced reader finds a list that says something else.
**Derivation.** `chordPanel.ts`: the sections are "Where it goes", "What leads here", "Smoothest moves", "Chromatic
moves", "Stands in for", "Color it", "Keys with this chord", and at Advanced the fold above with `resolveSection`.
`grep movesToAnyKey src`: `transitions.ts` (definition) and `infoFacts.ts` (the unused fact) only.
**Proposed.** Delete the sentence. If the three flips are wanted here: "The three flips of [[ch14]] are listed
apart, under "Smoothest moves": each works in both directions, in any key."
**Evidence:** read from code; run through `readIn`. **Breaks:** KB-2

### RR3E2 · Medium · ch15-being-pulled.md: the story says the panel lists the tritone substitute; it does so at Advanced only
**Text.** (story, "What leads into a chord") "Pick any chord in the app and the panel lists what leads there,
strongest or most common first: its dominant 7th, the tritone substitute, the chords of the key that usually come
before it."
**What is wrong.** The story is read at every level. At Beginner and Intermediate the panel leaves the tritone
substitute out (`chordRead.ts`: `!adv && /^Tritone substitute/`). For D minor in C the list is Am, C, F, A7 at
Beginner and Intermediate, and Am, C, F, A7, E♭7 at Advanced. The sentence also reads as an order, and the order is
the reverse: the chords of the key come first, the dominant 7th after them, the substitute last.
**Proposed.** "Pick any chord in the app and the panel lists what leads there: the chords of the key that usually
come before it, and its own dominant 7th. At Advanced it adds the tritone substitute."
**Evidence:** run through `readIn` (Dm, Em, F, G, Am in C major, three levels). **Breaks:** KB-2

### RR3E3 · Medium · ch15-being-pulled.md: the order the app is said to list moves in is not the order it lists them in
**Text.** (Intermediate) "The app lists the moves with the strongest first: a root falling a 5th and a leading
tone's half step, then moves by step, then moves that keep two notes." And the story: "A chord's own dominant is the
strongest way into it."
**What is wrong.** Run in C major:
- into Am: G7 (deceptive cadence, a step), C (keeps two notes), Em (root falls a 5th), E7;
- into Em: C (keeps two notes), Am (root rises a 5th), B7;
- into Dm: Am (falls a 5th), C (step), F (keeps two), A7;
- into G: Dm (falls a 5th), F (step), C, D7.
Only two of the four follow the stated rule, and in every list the chord's own dominant 7th, the one move with both
a root falling a 5th and a leading tone's half step, and the one the story calls strongest, stands below the steps
and the two-note moves. The reader who checks the text against the panel finds them at odds.
**Proposed.** Say less: "The app lists first the moves most used in the key, then the chord's own dominant 7th.
The order is a guide to practice, not a measure of strength." (Or reorder the panel so the secondary dominant is
first; that is a teaching choice for Zahid.)
**Evidence:** run through `readIn`; read from `transitions.ts` (the `IN` tables). **Breaks:** KB-2

### RR3E4 · Medium · ch15-being-pulled.md: the shared-tritone caption says both roots arrive at C; in the figure G is held
**Text.** "Step each chord on to C and watch the shared pair close in by one fret each, while the two roots arrive
from different sides."
**What is wrong.** "Resolve G7" in the figure moves B → C (+1), D → C (−2), F → E (−1) and *holds G*, as the 5th of
C. Only D♭7's root arrives (D♭ → C, −1). The reader watches for two roots arriving and sees one stay put. (In a
band the bass does take G to C; the figure draws the smallest moves, and the same chapter's worked example says
"A is held: it is the 5th of D minor".)
**Derivation.** `resolveOf(['G','B','D','F'], ['C','E','G'])` → held G; `resolveOf(['D♭','F','A♭','C♭'], …)` → all
four move one fret.
**Proposed.** "Step each chord on to C and watch the shared pair close in by one fret each. G7 keeps its root, as
the 5th of C; every note of D♭7 moves one fret."
**Evidence:** run through `tritoneSides`, `resolveOf`. **Breaks:** KB-2

### RR3E5 · Medium · ch16-color-from-outside.md: "Two" classical outside chords lead to V
**Text.** (Advanced, "Two classical predominants") teaser "Which outside chords does classical harmony use to lead
to V?", answer "Two, each with notes that close in on V by half steps."
**What is wrong.** A claim stronger than the facts. Classical harmony's chromatic chords before V include the
Neapolitan, three augmented sixths (Italian, French, German), and V7/V and vii°7/V; Chapter 15 itself gives D7 as
the outside chord that leads to G. "Two" is this section's selection, not the count. Also, of the Neapolitan's
notes only A♭ closes on V by a half step; D♭ falls two frets (a diminished 3rd) to B.
**Proposed.** Teaser: "Which two outside chords does classical harmony favor before V, besides V's own dominant?"
Opening: "Two stand out: the Neapolitan and the augmented sixth, shown here in its German form (the Italian and
French forms differ by one note). Each has a note a half step above V's root."
**Evidence:** derived. **Breaks:** KB-2

### RR3E6 · Medium · ch17-the-key-under-your-hand.md: "Turn on the neck's intervals": there is nothing to turn on
**Text.** (Intermediate, "A degree on every dot") "Turn on the neck's intervals and every dot of the box carries its
degree, with the 1 filled red."
**What is wrong.** The app's neck has no such switch: its bold dots always carry the interval under the letter
(`neckDock.ts`; the controls are Chord Shape, Triads, the string sets and Fingers). The chapter's own figure has a
switch, but it is named "Dots: Names / Degrees", and it replaces the letter. The rest of the paragraph ("With a
chord on screen …") is about the app, so the reader looks for an "intervals" control in the app.
**Proposed.** "On the app's neck every bold dot carries its degree under its letter, with the 1 filled red. (In the
figure above, switch Dots to Degrees.)"
**Evidence:** read from code. **Breaks:** KB-2

### RR3E7 · Low · ch15-being-pulled.md: "the two notes that move by step are its 3 and its ♭7"
**Text.** "In every dominant 7th, the two notes that move by step are its 3 and its ♭7."
**What is wrong.** The 5th moves by step too, and the chapter's own figures show it: D → C in G7 → C, E → F in
A7 → Dm. What sets the 3 and the ♭7 apart is that they are the pair a tritone apart, each next to a note of the
target. **Proposed.** "In every dominant 7th, the two notes that carry the pull are its 3 and its ♭7."
**Evidence:** run through `moveOf`. **Breaks:** KB-2

### RR3E8 · Low · ch15-being-pulled.md: the A7 → Dm caption leaves out a move the figure draws
**Text.** "A7 to D minor. C♯ rises one fret to D. G falls two frets to F. A is held: it is the 5th of D minor."
**What is wrong.** The figure draws three moves and says "4 frets in all": E → F, up 1, is not in the caption or
the worked example. **Proposed.** Add "E rises one fret to F." **Evidence:** run through `moveOf('A7','Dm')`.
**Breaks:** KB-2

### RR3E9 · Low · ch16-color-from-outside.md: "Chapter 13 built a minor key on A"
**Text.** "Chapter 13 built a minor key on A. Build one on C the same way". **What is wrong.** The natural minor key
on A, which is what the table below it builds on C, is Chapter 10's (Chapter 13 opens "[[ch10]] found A minor
inside C major"); Chapter 13 is about its two movable notes. **Proposed.** "Chapter 10 found a minor key on A.
Build one on C the same way: the minor scale's steps, starting from C." Unsure: Chapter 13 does set the natural
minor beside its other settings. **Evidence:** read from the chapters. **Breaks:** KB-2

### RR3E10 · Low · ch16-color-from-outside.md: the exercise's answer is "A♭ minor"; the figure names that chord G♯m
**Text.** (Try it, Advanced) "Find the chord that keeps no note of home and moves every note one fret. (A♭ minor.)"
**What is wrong.** The rings figure lists and labels the chord G♯m (`ringsOf('C').by(0)`: … F♯m, G♯m, B, D♯m), and
its move panel reads C → B, E → D♯, G → G♯. Same frets, other name. **Proposed.** "(A♭ minor; the map writes it
G♯ minor.)" **Evidence:** run through `ringsOf`. **Breaks:** KB-2

### RR3E11 · Low · ch16-color-from-outside.md: the first C of "C, A♭, B♭, C" has no grip
**Text.** "C, A♭, B♭, C with one barre shape: 466544, 688766, then the same shape at the 8th fret."
**Proposed.** "C, A♭, B♭, C with one barre shape: 8-10-10-9-8-8, 466544, 688766, and back to the 8th fret." (The
sound plays exactly that.) **Evidence:** run through `PROGRAMS_35['borrowed-loop']`. **Breaks:** KB-2

### RR3E12 · Low · ch17-the-key-under-your-hand.md: "a couple of dozen dots"
**Text.** "A box is easy to lose your place in: it is a couple of dozen dots." **What is wrong.** The boxes of C
hold 17, 16, 17, 17 and 17 places (`boxesOf('C')`), and the worked example says "seventeen". **Proposed.** "it is
sixteen or seventeen dots." **Evidence:** run through `boxesOf`. **Breaks:** KB-2

### RR3E13 · Low · ch17-the-key-under-your-hand.md: "xx-10-12-13-12" is not written as the book's own rule says
**Text.** "the open D's form: xx-10-12-13-12". **What is wrong.** `symbols.md`: "a grip with a fret above 9: the
frets are separated by hyphens"; the figure's readout writes x-x-10-12-13-12 (and the book's own reader of grips,
`gripFrets`, would reject the chapter's form: five parts). **Proposed.** "x-x-10-12-13-12".
**Evidence:** run through `fretText`. **Breaks:** KB-2

### RR3E14 · Low · ch17-the-key-under-your-hand.md: the two phrases are not "runs down"
**Text.** "Two short runs down the C box. The first ends G, E, D, C". **What is wrong.** Each phrase is E F G G E D
C (or … C D): three notes up, then down. **Proposed.** "Two short phrases in the C box, up to G and back."
**Evidence:** run through `PROGRAMS_35['phrase-home']`. **Breaks:** KB-2

### RR3E15 · Low · symbols.md: six "First taught" cells name the wrong place
By the page's own rule ("the chapter that reads the mark aloud for the first time"):
- **♭**: given as Chapter 5, story. Chapter 1, Intermediate reads it ("♭ reads "flat""), and B♭ is in Chapter 2's
  story. Proposed: "[[ch01]], Intermediate; [[ch05]], story".
- **C/E** and the note on inversions: given as Chapter 18, Intermediate. Chapter 3, Intermediate ("Root, bass and
  virtual root") has the table "first inversion | E G C | C/E". Proposed: "[[ch03]], Intermediate; played in
  [[ch18]]".
- **VL, TD₁₂, TD**: given as Chapter 14 and Breakout B. Chapter 5, Intermediate and The math define all three
  ("TD₁₂ is the app's own measure …", "The app's VL counts frets the shorter way round"). Proposed: "[[ch05]],
  Intermediate, for one note; [[ch14]] / [[brB]] for chords".
- **4 : 5 : 6 : 7**: "(Chapter 12 has the ratio first, in its Advanced section)". Chapter 11's Advanced section
  has it first. Proposed: "Chapter 11".
- **+2.0¢, −13.7¢**: given as Chapter 1, Intermediate. No chapter writes the signed form; Chapter 1 says
  "13.7¢ sharp". The signed form is in the figures' readouts ("pure minus fret"), first in Chapter 2's.
  Proposed: "the figures' readouts, from [[ch02]]; in words in [[ch01]], Intermediate".
- **add9, 6/9**: given as Chapter 19, Intermediate; both are in Chapter 18's Intermediate table of chord names.
**Evidence:** a script over the chapters' text by level. **Breaks:** KB-2

### RR3E16 · Low · symbols.md: the Blues view's X is not always "a half step above a chord note"
**Text.** "✓, ~, X … a note of the chord (or its 9); the chord's ♭3; a half step above a chord note."
**What is wrong.** True of the minor pentatonic's five notes. The app's rule (`markOf`) is "everything else rubs",
and there is a fourth mark, for the 6 (the 13, "color"). With the blues scale, the ♭5 over I7 (E♭ over A7) is
marked X and is a half step *below* the 5, a whole step above the 3. **Proposed.** "… X: any other note; among the
minor pentatonic's notes, always one a half step above a chord note." Unsure how the view shows the ♭5; not opened
in a browser. **Evidence:** read from `theory.ts`. **Breaks:** KB-2

### RR3E17 · Low · symbols.md: why the ♯9 is a 9 (unsure)
**Text.** "The note is named a raised 9 because it sits above the 7th". **What is wrong.** The usual reason is that
the chord already has a 3, and a chord takes each letter once, so the second "3rd" is counted as an altered 9
(strictly F𝄪 over E, written G in practice). Where it sits is the voicing, not the name. **Proposed.** "The note is
named a raised 9, not a ♭3, because the chord already has its 3." Unsure: Chapter 21 says the same thing, and
"tensions are counted above the 7th" is a defensible reading. **Evidence:** derived. **Breaks:** KB-2

### RR3E18 · Low · ch15, ch16, ch17: nine key terms have no lookup entry
`tonicization`, `modulation`, `pivot-chord` (ch15), `modal-mixture`, `slide`, `hexatonic-pole` (ch16), `position`,
`caged`, `mode` (ch17) are in `terms` and have neither a `src/kb/` article nor a `symbols.md` row, so the chapter's
Key terms show them as plain text. Each is explained in its chapter; worth knowing, not wrong.
**Evidence:** read from `src/kb/`, `symbols.md`, `lookup.ts`. **Breaks:** KB-2

### RR3E19 · Low · ch15-being-pulled.md: the app's "Keys with this chord" ⓘ lands on "Visiting, or moving in"
`absorbs: keys@keys` sends the panel's "Keys with this chord" link to a section about tonicization and modulation.
Its third paragraph does answer (a major chord is I, IV and V of three major keys), but only for major keys, and
the panel lists minor keys too. **Proposed.** Add one sentence: "Each also belongs to three minor keys: C is ♭III
in A minor, ♭VI in E minor and ♭VII in D minor." **Evidence:** derived; read from code. **Breaks:** KB-2

## The verify notes

- ch15, "subV7" as the usual written form: **confirmed** from memory of the Berklee texts (Nettles and Graf write
  SubV7; Mulholland and Hojnacki subV7); ♭II7 for the one that leads home is standard. No source opened.
- ch15, the tritone "fits two series equally well" as hearing research: **could not check**. The chapter is right
  to give only the arithmetic (582.5¢ and 617.5¢ either side of 600¢, recomputed) and to claim nothing heard.
- ch16, sources: the slide (Lewin 1987, C major and C♯ minor) and the hexatonic pole (Cohn, "Uncanny Resemblances:
  Tonal Signification in the Freudian Age", JAMS 57/2, 2004): **confirmed** from memory.
- ch16, chromatic mediants in film music and in Schubert and Liszt: **confirmed** as standard teaching (Lehman,
  Hollywood Harmony, 2018; Kopp, Chromatic Transformations in Nineteenth-Century Music, 2002). No source opened.
- ch16, the "often heard as" column (IV, iv, I; ♭VII in rock; I, ♭III, IV in blues rock): **confirmed** as standard
  teaching; no source opened.
- ch16, the held note as "the usual explanation": **confirmed** as the usual account (common-tone retention), and
  the text gives it as an explanation, not a measurement.
- ch17 and symbols.md: no verify notes.
