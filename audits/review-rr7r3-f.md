# Review RR7.1 (fresh, third round), pass F: the book's Chapters 18 and 19 (chords you can hold; a chord's own scale)

Date: 2026-12-15 · Branch `key-story`, commit 674243a · Read-only review; no code changed.

## Method

**Read first:** CLAUDE.md, docs/MUSICIAN_BRIEF.md, AUDIT.md §1–§2, docs/BOOK_FORMAT.md, docs/GOALS.md (skimmed). Not read: audits/, the feedback, batch and nightly logs, ERRATA.md, git log messages, the deleted book.

**Slice:** `src/book/ch18-chords-you-can-hold.md` and `src/book/ch19-a-chords-own-scale.md`, every sentence, table, caption, exercise and number, at every level; the figures they name (`neckTriads.ts`, `neckSixths.ts`/`sixths.ts`, `gripsFig.ts`, `chordScaleFig.ts`, `addedNote.ts`, the `inversions` preset in `tuning.ts`) and the sounds (`listen35.ts`).

**How each claim was judged.**
- Every grip and fret table was laid out by hand, string by string (E2 A2 D3 G3 B3 E4), and then each grip was run through the app's `fingersFor`: all 23 grips of the two chapters have a fingering (x32010, 032010, 332010, 320003, 320001, 022000, 022100, x20003, x02210, 3x321x, 3x0211, 3x343x, 10 9 12 12 / 10 / 13 on the top four strings, x32000, x32430, x32001, x32005, 355433, xx5787, x-10-9-7-8-7, x-10-12-12-12-10). The triad forms, the I–IV–V set, the 6ths and 3rds tables and the five first inversions are all right note for note.
- Ratios, planks and cents were recomputed (1200·log₂): all of the chapters' numbers hold (386.3, 813.7, 315.6, 884.4, 702.0, 498.0, 111.7, 70.7, 203.9, 182.4, 1311.7, 840.5, 968.8, 551.3; 10 : 12 : 15 and its inversions; 32/15; the Hz values 329.63, 659.26, 698.46, 39.2, 261.63, 523.25, 587.33, 64.1).
- Roughness was recomputed with `tuning.ts` `roughness` (12-TET, six harmonics, strengths 1/k): E4+F5 0.1476, C4+D5 0.0922 (ratio 1.60), E3+F4 0.1727, C3+D4 0.1639. The text's four numbers hold. The figure's own function (`addedRoughness`) gives the same.
- What the text says of the app and the figures was run through the code in a temporary test (`formsOn`, `closeTriads`, `sixthsOf`, `boxGripsOf`, `upperTriadsOf`, `scaleOf`, `chordScale`, `readChord`, `boxShapes`, `PROGRAMS_35`), since removed with `bin/tidy`. The eight sounds play exactly the grips and notes their captions say.
- Inversions, the six-four, parallel six-threes, fauxbourdon, slash chords, the sus dominant, the avoid-note table (all seven chords), tensions, the ♭9 rule and the two borrowed-chord schools were checked against common-practice and jazz chord-scale teaching by derivation.

**Not verified.** The three YouTube videos were not watched and their titles could not be fetched (no network): only the sentences were judged. Nothing was looked at in a browser; what the app shows at each level was read from `neckDock.ts` and `chordPanel.ts`. No source book was opened; the verify notes are answered from knowledge of the standard texts.

**Result:** 1 High, 7 Medium, 11 Low.

## Findings

### RR3F1 · High · ch19, "Two schools": the app does not use the first school throughout
**Text.** "The app uses the first throughout, so that one rule holds for every borrowed chord."
**What is wrong.** It does not, and no one rule can. For two of the commonest borrowed chords the app takes the second column, the scale of the key the chord was borrowed from.
**Derivation.** First school, chord tones plus the home key's notes, in C: Fm gives F G A♭ B C D E, and A♭ gives A♭ B C D E♭ F G. Each has an augmented 2nd, A♭ to B, and neither is a scale players name. Run through `chordScale`: `Fm` in C is "F Dorian · the C minor scale from F (borrowed from the parallel key)"; `Ab` in C is "A♭ Lydian · the C minor scale from A♭ (borrowed from the parallel key)". The table's three rows (B♭, E♭, Gm) are the ones where the first school works, and the app does give B♭ Lydian, E♭ Lydian and G Dorian there.
**Proposed.** "The app uses the first wherever it gives a scale players name, as in all three rows. Where it gives none, it takes the second: Fm and A♭ in C would keep the key's B beside the chord's A♭, so they take C minor's notes, F Dorian and A♭ Lydian."
**Evidence:** derived; run through `chordScale`. **Breaks:** KB-2

### RR3F2 · Medium · ch19, "What this changes": the test is offered for "any chord in any key"
**Text.** "You have a test you can run on any chord in any key. Find the notes in the gaps. A whole step above a chord note: add it. A half step above: pass through it."
**What is wrong.** The test is exact for the seven chords of a major key (the Intermediate table). It fails on the dominant of a minor key, and the Advanced section then says so ("except over a dominant 7th, which … takes ♭9, ♯9, ♯11 and ♭13"): a higher level correcting the story.
**Derivation.** E7 in A minor (E G♯ B D; gaps F, A, C from A harmonic minor). F is a half step above E, A above G♯, C above B: the story's test says pass through all three. Jazz teaching and the app avoid only A, the 11; F and C are the ♭9 and ♭13, the standard colors of a minor-key dominant (E7♭9). `chordScale('E7', A minor)` marks only A.
**Proposed.** "You have a test you can run on every chord of a major key. Find the notes in the gaps. A whole step above a chord note: add it. A half step above: pass through it."
**Evidence:** derived; run through `chordScale`. **Breaks:** KB-2

### RR3F3 · Medium · ch18, "The bass and the root": the teaser's "why" is not answered, and the table points the other way
**Text.** Teaser: "The second inversion has the smallest numbers of the three, 3 : 4 : 5. Why is it the least stable?" Then the table of the bass's harmonics 3 and 5, and "In root position the bass's harmonics are the chord. In the inversions they lie a step from it."
**What is wrong.** By this count the first inversion clashes more than the second, yet the next paragraph (rightly) calls the first inversion the one "used freely". The count also fails for a minor chord in root position. So the arithmetic does not rank the forms, and the teaser promises that it does.
**Derivation.** Bass E: B against C is 16/15 (111.7¢) and G♯ against G is 25/24 (70.7¢), two half steps. Bass G: B against C is 16/15, D against E is 10/9 (182.4¢) and against C 9/8, one half step and a whole step. A minor, root lowest: A's harmonic 5 is C♯, 25/24 from the chord's C, and that form is the stable one. What makes the six-four unstable in common practice is the 4th above the bass treated as a dissonance, a rule of the style, as the section's last line says.
**Proposed.** Teaser: "Where do the bass's own harmonics fall in each form?" And after the table: "By this count the first inversion rubs at least as much as the second: two half steps, against a half step and a whole step. Practice ranks them the other way. So the count shows where each form rubs, and does not say which is less stable."
**Evidence:** derived. **Breaks:** KB-2

### RR3F4 · Medium · ch18, "Typing a chord": C13 does not bring the 11
**Text.** "C9, C11, C13 | the 7th and the lower added notes come with them"
**What is wrong.** For C13 the app, like practice, leaves the 11 out: the 11 is the avoid note over a dominant (Chapter 19 says so). The row tells the reader a 13th chord holds it.
**Derivation.** `readChord('C13')` gives C E G B♭ D A (1 3 5 ♭7 9 13); `Cm13` keeps the 11; `C11` is 1 3 5 ♭7 9 11.
**Proposed.** "C9, C11, C13 | the 7th comes with them, and the 9; a 13th leaves out the 11 unless the chord is minor"
**Evidence:** run through `readChord`. **Breaks:** KB-2

### RR3F5 · Medium · ch18, the closing "Show me" and one exercise: a Beginner has no triads on the app's neck
**Text.** "Opens the neck in the key of C with the C chord. Switch the neck from the chord's shape to its triads, pick the string set 3–1, and step through the three forms." And in Try it, unmarked: "Then open the neck and step through its three forms."
**What is wrong.** Both are in the story, which every level reads. At Beginner the app's neck has no Triads control at all (`neckDock.ts`: "Beginner: the shape and its fingers; the triads come later"; the group is removed and `triadsOn` is false). The reader is sent to a control that is not there. At the other levels the neck draws all the forms on the set at once; there is nothing to "step through".
**Proposed.** Caption: "Opens the neck in the key of C with the C chord. From Intermediate, switch the neck from the chord's shape to its triads and pick the string set 3–1: the forms are drawn up the neck." Mark the exercise *(Intermediate)* and end it "…open the neck and find its three forms." (Or let Beginner have the triads on the neck; that is a teaching decision.)
**Evidence:** read from code (`neckDock.ts` lines 141–143, 541, 562). **Breaks:** KB-2

### RR3F6 · Medium · ch19, the closing "Show me": the scale line and the panel are not there below Advanced
**Text.** "Opens the neck in the key of C with Cmaj7 shown. The line under the neck names its scale. The panel beside it lists the chord scale, with the avoid note marked, and the key's triads over this root."
**What is wrong.** In the story, for every level. The chord scale and upper triads are in the panel only at Advanced (`chordPanel.ts`: "Advanced: the chord scale and upper triads"); the line under the neck names the chord's scale only from Intermediate (the Beginner line gives the chord, its grip and its notes).
**Proposed.** "Opens the neck in the key of C with Cmaj7 shown. From Intermediate the line under the neck names its scale; at Advanced the panel beside it lists the chord scale, with the avoid note marked, and the key's triads over this root."
**Evidence:** read from code (`neckDock.ts` 598–607, `chordPanel.ts` 173–175). **Breaks:** KB-2

### RR3F7 · Medium · ch18, "Is C anywhere among E's harmonics?": "the nearest is harmonic 13" needs its range
**Text.** Teaser "Which harmonic of E comes nearest to C, and how near?"; "The nearest is harmonic 13: 13/8, 840.5¢."
**What is wrong.** True only of the low harmonics. Odd numbers over powers of 2 come as near to 8/5 as you like, so with no limit there is no nearest.
**Derivation.** Harmonic 25: 25/16 = 772.6¢, 27.4¢ under the fretted C (nearer than 13's 40.5¢). Harmonic 51: 51/32 = 806.9¢, within 7¢ of both the fretted and the pure C. Through harmonic 24 the nearest is 13 (17: 105.0, 19: 297.5, 21: 470.8, 23: 628.3).
**Proposed.** Teaser: "Which of E's first sixteen harmonics comes nearest to C, and how near?" Text: "Among the first sixteen, the ones a string sounds strongly enough to matter, the nearest is harmonic 13: 13/8, 840.5¢."
**Evidence:** derived. **Breaks:** KB-2

### RR3F8 · Medium · ch18, "How the app chooses shapes": the chapter's own F/G grip is not among the app's shapes
**Text.** "the strings played are neighbors (from Intermediate, also a grip with one inner string muted by a fretting finger, such as 3x343x for G7)"; and in the story, "In the app, type any chord and the neck shows the shapes a hand can hold".
**What is wrong.** The rule as written admits any grip with one inner string muted. The app admits only six fixed forms on the 6th string (the drop-3 7th chords, the 13th and the °7). The chapter's own grips for the sus dominant, F/G 3x321x and Dm7/G 3x0211, both standard, are never offered: for F/G in C the app shows 3332xx, 333565, xx5565 and x-10-10-10-10-x at every level.
**Proposed.** Text: "(from Intermediate, also the 7th-chord grips with the root on the 6th string and the 5th string muted, such as 3x343x for G7)". And for the neck's owner: add 3x321x and 3x0211 to the taught grips, so that the grip the book teaches is one the app shows.
**Evidence:** run through `boxShapes` (with and without shells); read from code (`SHELLS`, `blocks`). **Breaks:** KB-2

### RR3F9 · Low · ch18, "The forms in ratios and cents": a major chord has no hidden note
**Text.** "Doubling a plank stays on the platform, so each row has one hidden note: C for the major chord, F for the minor ([[ch03]])."
**What is wrong.** Chapter 3 keeps "hidden note" for a bottom note that is not in the chord ("name the hidden note when there is one"). C is the major chord's own root.
**Proposed.** "Doubling a plank stays on the platform, so each row has one bottom note: C, the chord's own root, for the major chord; F, a hidden note, for the minor ([[ch03]])."
**Evidence:** derived; read from ch03. **Breaks:** KB-2

### RR3F10 · Low · ch18, "A chord over another bass": why the A is called the 9
**Text.** "A is the note a whole step above the root, called the 9 when it is voiced above the 7th ([[ch19]])"
**What is wrong.** The name does not depend on the voicing. Chapter 19 gives the standard reason: chords are counted in 3rds, so past the 7 the 2 is the 9.
**Proposed.** "A is the note a whole step above the root, counted as the 9 in a chord with a 7th ([[ch19]])"
**Evidence:** derived. **Breaks:** KB-2

### RR3F11 · Low · ch18 and ch19: F/G's C is "the 4" in one chapter and "11" in the other; Dm7/G's notes are out of order
**Text.** ch18 table: "F/G | G F A C | 1 ♭7 9 4" and "Dm7/G | G D F A C | 1 5 ♭7 9 4 | 3x0211". ch19 table: "F/G | F A C | ♭7 9 11 | G9sus4".
**What is wrong.** 3x0211 sounds G D A C F, low to high; the F/G row is in played order and this one is not. And the same C is the 4 in ch18 and the 11 in ch19, in a chord both call sus4.
**Proposed.** ch18: "Dm7/G | G D A C F | 1 5 9 4 ♭7". ch19: "F/G | F A C | ♭7 9 4 | G9sus4: the sus dominant of [[ch18]]".
**Evidence:** derived. **Breaks:** KB-2

### RR3F12 · Low · ch18, "Counting from the new lowest note": which pairs turn over
**Text.** "Every pair whose lower note went up an octave has turned over."
**What is wrong.** In the second inversion C and E both went up, and C–E is still a 3.
**Proposed.** "A pair turns over when one of its notes moves an octave past the other."
**Evidence:** derived. **Breaks:** KB-2

### RR3F13 · Low · ch18, "The bass and the root": "the old names"
**Text.** "'Six-three' and 'six-four' are the old names of the two inversions, from the intervals above the bass."
**What is wrong.** They are the figured-bass names, and classical teaching still uses them.
**Proposed.** "'Six-three' and 'six-four' are the figured-bass names of the two inversions, from the intervals above the bass."
**Evidence:** derived. **Breaks:** KB-2

### RR3F14 · Low · ch19, "The rub explains; the style rules": the dominant's exception reads as lifting the 11 too
**Text.** "a note a half step above a chord tone is avoided, except over a dominant 7th, which is tense already and takes ♭9, ♯9, ♯11 and ♭13 as colors."
**What is wrong.** The Intermediate section has just said the 11 is the dominant's one avoid note; this sentence can be read as taking that back. And only the ♭9 and the ♭13 lie a half step above a chord tone (the ♯9 and ♯11 lie a half step under the 3rd and the 5th).
**Proposed.** "a note a half step above a chord tone is avoided, except the ♭9 and the ♭13 of a dominant 7th, which is tense already; its 11 stays the avoid note. With the ♯9 and the ♯11 they are the dominant's altered tensions, and a dominant with them is written G7alt."
**Evidence:** derived. **Breaks:** KB-2

### RR3F15 · Low · ch19, Try it: three triads add the 9
**Text.** "In the upper-triads figure, find the triad that adds the 9 to a C in the bass. (G: its notes are the 5th, the 7th and the 9.)"
**What is wrong.** The figure shows G (5 7 9), B° (7 9 11) and Dm (9 11 13); the last two are marked for the avoid note.
**Proposed.** "…find the triad that adds the 9 to a C in the bass and no avoid note."
**Evidence:** run through `upperTriadsOf`. **Breaks:** KB-2

### RR3F16 · Low · ch19, "Upper triads, written": the app reads a typed Dm/G another way
**Text.** "Dm/G | D F A | 5 ♭7 9 | G9 without its 3rd"
**What is wrong.** Nothing in the reading itself. But a reader who types Dm/G into the app gets a D minor chord with G added as its 4 and D Dorian as its scale, while F/G and Dm7/G are read from G. Worth one rule for all three.
**Evidence:** run through `readChord` and `chordScale`. **Breaks:** KB-2

### RR3F17 · Low (unsure) · ch18, the 3rds video
**Text.** "**Watch it played:** [Playing scales in 3rds](…RmX9fmw96o4), a scale walked in 3rds"
**What is wrong.** Not watched. "Playing scales in 3rds" is also the usual name of a single-note exercise (1 3, 2 4, 3 5, one note at a time). The section is about two notes sounded together. If the video is the single-note pattern, it does not show what the section describes. Zahid to confirm by eye.
**Evidence:** derived from the wording only. **Breaks:** KB-2

### RR3F18 · Low · ch18, "How the app chooses shapes": two clauses say more than the code does
**Text.** "every note of the chord is there, except that a chord with many notes may leave out its 5th" and "a badly voiced one is not offered at all."
**What is wrong.** The app also leaves out the 9 of a 13th, the 11 of a minor 13th and the 3rd of an 11th (`partsOf`). And a badly voiced shape is still offered when it is a taught grip (`boxShapes`: `!misvoiced || standardness > 0`).
**Proposed.** "…may leave out its 5th (and a 13th its 9, an 11th its 3rd)"; "a badly voiced one is offered only if it is a taught grip."
**Evidence:** read from code. **Breaks:** KB-2

### RR3F19 · Low · ch18, "C over E, beside E minor" and the chord-scale caption: two words
**Text.** Teaser: "Is it an E minor chord with a note sharpened?" ch19 caption: "the chord's four notes outlined, the three in the gaps plain."
**What is wrong.** B to C is a new letter, a ♭6 and not a ♯5, which the chapter's own note calls a misspelling: "raised a fret" says it without implying a sharp. In the figure the avoid note's chip is drawn apart from the two tensions (class `avoid`), not plain.
**Proposed.** "Is it an E minor chord with one note raised a fret?" and "…the chord's four notes outlined, the gap notes plain, an avoid note marked."
**Evidence:** derived; read from code (`chordScaleFig.ts`). **Breaks:** KB-2

## The verify notes

- ch18, "with the root lowest it sounds most settled … at rest / lighter / hanging", given as practice: **confirmed** as the standard textbook description (root position the most stable, the six-four the least and treated as a dissonance). Labeled practice, rightly. That the bass-harmonics table is "arithmetic only" is not how the section reads: see RR3F3.
- ch18, "one of the guitar's most used sounds" for the 6ths walk: **confirmed** as playing practice (soul, country and R&B fills and intros); a judgment, not a countable fact.
- ch18, the three listen-refs (videos): **could not check**; not watched. See RR3F17 for the one whose wording raises a doubt.
- ch18, the F44 note (derivations for C/E against Em): **confirmed** by recomputation, every number. "Em(♭6)" as chart usage: **confirmed** from knowledge, no chart opened.
- ch19, "the reason usually given for the 4 over a major chord" (Nettles and Graf; Levine): **confirmed** in substance from knowledge of both texts (a half step above the 3rd, it clouds the chord's quality); not opened.
- ch19, "some texts list the 13 over ii as an avoid note" (Berklee): **confirmed** from knowledge (Nettles and Graf list the Dorian 13 as avoided on IIm7 for its tritone with the ♭3; Levine uses it freely); not opened.
- ch19, the ♭9-interval rule (Pease and Pullig) and the major 7th chord voiced as a 6 chord under its root: **confirmed** from knowledge; not opened.
- ch19, the F45 note and the two "checked" notes (roughness numbers, whole-grip sums 0.50, 0.72, 0.71 and 1.83, 1.82, 2.07; C3+B3 0.203, G3+A♭4 0.166): **confirmed**, recomputed with `tuning.ts`.
- `tuning.ts`, the roughness constants marked "verify against the source": **confirmed** from knowledge of Sethares's fit (0.24; 0.021 and 19 for his 0.0207 and 18.96; 3.5 and 5.75; the smaller of the two amplitudes); not opened.
