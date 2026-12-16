# Review RR7.1 (fresh, third round), pass C: the book's Chapters 9, 10, 11 and Breakout A

Date: 2026-12-15 · Branch `key-story`, commit badf7e6 · Read-only review; no code changed.

## Method

**Read first:** CLAUDE.md, docs/MUSICIAN_BRIEF.md, AUDIT.md §1–§2, docs/GOALS.md, docs/BOOK_FORMAT.md, the decisions table of docs/TASKS.md. Not read: audits/ (other than this file), the feedback, batch and nightly logs, ERRATA.md, git messages, the deleted book.

**Slice:** `src/book/ch09-three-chords-make-a-key.md`, `ch10-the-chords-between.md`, `ch11-home-away-and-the-pull-back.md`, `brA-the-circle-of-fifths.md`: every sentence, table, exercise and number at every level; the figures they name (`key-build`, `scale-string`, `chord-grids` ×3, `key-chords`, `platform preset=diminished`, `two-homes`, `functions`, `move`) and the sounds (`three-chords`, `twins`, `dim-on-g`, `two-rests`, `three-jobs`, `three-endings`, `around-the-circle`).

**How each claim was judged.**
- Every pitch class, spelling, ratio, cents value and lattice point recomputed by hand (1200·log₂; (a, b) = 3ᵃ·5ᵇ). All of the printed numbers hold: the pure scale and its steps (9/8, 10/9, 16/15; 203.9, 182.4, 111.7¢), the fret offsets (3.9, 13.7, 2.0, 2.0, 15.6, 11.7¢), (9/8)³(10/9)²(16/15)² = 2, the Pythagorean 27/16, 81/64, 243/128 (each 81/80 above the chords' notes), 10/9 and 32/27 (294.1¢) and 40/27 (680.4¢), 5 : 6 : 7 and 45 : 54 : 64 and 25 : 30 : 36 with 7/6 (266.9¢), 7/5 (582.5¢), 64/45 (609.8¢), 45/32 (590.2¢), 10/7 (617.5¢), 36/25 (631.3¢), 27/20, 64/63 (27.3¢), 31.2¢, 64/45 ÷ (16/15)² = 5/4, the natural minor's 1, 9/8, 6/5, 4/3, 3/2, 8/5, 9/5, the step table of the twelve frets (12, 6, 4, 3, 12, 2), place a + 4b modulo 12, the two folds, 23.5¢ and 41.1¢, and the collinearity rule 1/R_out + 1/R_in = 2·cos 15°/R (derived, and it is the rule `src/view/rings.ts` uses).
- Fingerings laid out string by string: xx3211, x32010, 320003, 320001, x02210, xx0231, 022000, xxx431 (B D F), xxx212 (A C F♯), the B-string scale (1 3 5 6 8 10 12 13), the one-finger walk of the circle on the A and low E strings (lands on A string fret 15 = C after twelve steps). All correct and holdable.
- Function, cadence and numeral statements against common-practice and jazz teaching.
- The figures and sounds: run through the app's own functions and the figures' code in a temporary happy-dom test (`buildSteps`, `chordSteps`, `homesOf`, `functionsOf`, `moveWords`, `featured`, `gridsOf`, `scaleOnString`, `PROGRAMS[...]`, and `partTwo(...)` at the three levels with its buttons clicked), removed afterwards with `bin/tidy`. The circle of fifths looked at in the running app (`bin/shot`, Chromium and WebKit, with and without Scale boundary).

**Not verified:** the sounds were checked as numbers (notes, order, lengths), not by ear. The figures were read as DOM text in happy-dom, not looked at in a browser, except the app's circle. The `::show` links were checked against the code that draws the views, not clicked. History is from memory of the published sources; no source was opened.

**What holds (no finding):** all three listed levels of each chapter are otherwise true on their own; the one count is kept (i ii° ♭III iv v ♭VI ♭VII; the figures print the same numerals: `Am i · B° ii° · C ♭III · Dm iv · Em v · F ♭VI · G ♭VII`); conventions are called conventions; the map's own boundary and the app's labels are called the app's; every `[[chNN]]` cross-reference lands on a chapter that says what is promised (ch03 planks and 10 : 12 : 15; ch05 the degrees and the tritone "less rough"; ch06 the two Ds and the sour 5th; ch07 the comma; ch08 the folds (4, −1), (0, 3) and 7a + 4b); every sound plays exactly what its caption says.

**Result:** 0 High, 6 Medium, 15 Low.

## Findings

### RR3C1 · Medium · ch10 + figures/platformTwo.ts: the platform figure does not show the key's F "a little above plank 7"
**Text.** Caption: "B, D and F on the series of a low G. B and D stand on planks 5 and 6. Plank 7 is drawn where G's harmonic 7 really is; the F stands a little above it. Switch between "the key's F" and "the fret's F" to see how far." Then: "The key's own F is a little over a quarter of a fret above plank 7". Try it: "**Figure** In the platform figure, read how far the key's F is from plank 7. *(Intermediate)*"
**What is wrong.** The figure opens on "F as harmonic 7" with the F exactly on plank 7 (readout "Planks 5 : 6 : 7 of 98.00 Hz"). "The key's F" does not keep G's platform: it redraws the whole chord on a new one, "Planks 45 : 54 : 64 of 10.89 Hz (folded 45 : 27 : 1)", so B and D now stand on planks 45 and 54, G's plank 7 is gone, and 27.3¢ is nowhere on screen. Only "The fret's F" says a distance ("31.2¢ above plank 7"). The exercise cannot be answered from the figure, and at Beginner the reader is shown 45 : 54 : 64, which the chapter explains only in an Advanced section.
**Derivation.** 16/9 ÷ 7/4 = 64/63 = 27.3¢ is right; the figure just never draws it. Its variant `key` is given as ratios 5, 6, 64/9, and `ratioPlatform` finds the lowest common series (F), where the text wants the F drawn against G's series.
**Proposed.** Draw "The key's F" as "The fret's F" is drawn: on G's platform (planks 5 : 6 : 7), the F at 16/9 of G, with the readout "The key's F is 27.3¢ above plank 7." (The 45 : 54 : 64 platform can stay behind "Find the platform", for the Advanced section.) Caption: "B, D and F on the series of a low G. B and D stand on planks 5 and 6, and the figure opens with F on plank 7, G's harmonic 7. Switch to "The key's F" and "The fret's F" to see how far above it each one stands."
**Evidence:** run through `partTwo('platform', {preset:'diminished'})` at all three levels, each button clicked. **Breaks:** KB-2

### RR3C2 · Medium · ch10 + figures/keyMaps.ts: "Play I–IV–V–I" with A minor as home plays i–iv–v–i
**Text.** The `two-homes` figure's button reads "Play I–IV–V–I" in both positions of the switch.
**What is wrong.** With the switch on "A minor" it plays Am, Dm, Em, Am and the readout says "Am, Dm, Em, Am: home is A minor." Chapter 9 teaches "A capital numeral means a major chord" and this chapter "A minor chord's numeral is written small"; the figure's own line under the map reads "Am i · … · Dm iv · Em v". The button's numerals are wrong for what it plays. (By AUDIT §2's letter a wrong numeral is High; it is a control's label, not a statement about a chord, so it is filed Medium.)
**Proposed.** The label follows the switch: "Play I–IV–V–I" on C major, "Play i–iv–v–i" on A minor.
**Evidence:** read from code (`twoHomes`, `cadence`), and run. **Breaks:** KB-2 (the one count, decision 26)

### RR3C3 · Medium · brA + listenTwo.ts: the row of 5ths is spelled C♯ G♯ D♯ A♯ and then F
**Text.** "**C G D A E B F♯ C♯ G♯ D♯ A♯ F C**"; the sound's labels read the same (C♯4, G♯4, D♯4, A♯4, F4).
**What is wrong.** A♯ to F is not a 5th by name (a 5th above A♯ is E♯; A♯–F is a diminished 6th), so the row breaks its own rule "a 5th to the right at every step" at the eleventh step. It is also not the app's spelling: the circle the reader is sent to shows F♯/G♭, D♭, A♭, E♭, B♭, F (flats first, the sharp name second), the key picker reads F♯ D♭ A♭ E♭ B♭ F, and this breakout's own table of keys reads F, B♭, E♭, A♭, D♭, G♭.
**Proposed.** "**C G D A E B F♯ D♭ A♭ E♭ B♭ F C**", and after "you are back on C": "(At F♯ the names change sides: on the frets F♯ and G♭ are one note, and the row goes on from G♭ in flats.)" The sound's labels: F♯4, D♭4, A♭4, E♭4, B♭4, F4.
**Evidence:** derived; the app's spelling seen in the running app (`bin/shot`) and read from `plainCircle`. **Breaks:** KB-2 (SPELL)

### RR3C4 · Medium · brA: the outline and the red line are not on the circle the reader opens
**Text.** "the key's six chords sit together at the top, outlined, with their numerals." … "The key's diminished chord is the straight red line on the right."
**What is wrong.** The `::show` opens the map and tells the reader to press "Circle of 5ths". On that circle no chord is outlined and nothing is red: B–D–F is a faint dotted black line. The outline and the red band are the Scale boundary layer, which is off unless the reader turns it on, and the breakout never says to. With it on, the description is exact (the band runs from B at about one o'clock through D to the inner F: upper right).
**Proposed.** "Turn on **Scale boundary** as well: the key's six chords sit together at the top, inside the outline, with their numerals." … "The key's diminished chord is the straight red band at the upper right, from B through D to F."
**Evidence:** seen in the running app, Chromium and WebKit, with the layer off and on. **Breaks:** KB-2

### RR3C5 · Medium · ch11: "Rest is a fused chord on the key's middle root" is stronger than the chapter's own account
**Text.** "So fusion is not rest. Rest is a fused chord *on the key's middle root*: the place the key's notes are gathered around, and the place the music keeps returning to. The physics says which chords are stable. The key says which stable chord is home."
**What is wrong.** Stated as the definition of rest, with no label. Chapter 10 has just taught a home that is not this: A minor, "the music now rests on a minor chord", a chord Chapter 10 calls "less firmly one note", in a key whose more fused chords (C, F, G) are not home. This chapter's own "In a minor key" section and its {practice} lines ("They are what that music does with its chords"; Chapter 9: "Which chord a song treats as home is decided by the song") say the sound thing. A reader who takes the italic sentence as the rule will conclude a minor chord cannot be home.
**Derivation.** I, IV and V fuse equally (4 : 5 : 6 each), so fusion cannot pick among them: correct. What picks is the music (where phrases end, the tritone's resolution, the cadence): practice, not geometry. In A minor home is 10 : 12 : 15.
**Proposed.** "So fusion is not rest. In a major key, rest is the fused chord on the middle root: the place the key's notes are gathered around. {practice} What makes it home is that the music keeps returning to it; in a minor key the music does the same with a minor chord, which fuses less (Chapter 10). The physics says how stable a chord is. The music says which chord is home."
**Evidence:** derived; read against ch09, ch10 and this chapter's own minor section. **Breaks:** KB-2

### RR3C6 · Medium · ch11, Advanced "One chord, still or pulling": "there fusion wins" said flatly
**Text.** "In a key, V7 is heard by its tritone, and it pulls. In the blues, a 7th chord is home, and there fusion wins ([[ch20]])."
**What is wrong.** Point 1 of the same section says the fretted F is 31.2¢ above harmonic 7, "at the edge of what the ear absorbs": that is equally true of a blues I7 on a guitar, so "fusion wins" contradicts the section's own first point. Decision 5 settled this as *one explanation*, hedged, and Chapter 20 keeps to that ("tuned there it fuses… that this chord is home is the blues' own" practice).
**Proposed.** "In the blues a 7th chord is home. One explanation is that it is close to harmonics 4 : 5 : 6 : 7 of its root, which singers, slides and bends can reach; that it is home is the blues' own practice ([[ch20]])."
**Evidence:** derived; decision 5. **Breaks:** KB-2

### RR3C7 · Low · ch09: "the blues" among the songs whose three chords "hold every note of the key"
**Text.** "Folk songs, hymns, the blues, most of early rock and roll. … Those three chords hold every note of the key the song is in."
**What is wrong.** True of a song in a major key harmonized with I, IV and V. A blues puts 7th chords on the three roots and sings ♭3 and ♭7 against them: its notes are not the major key's seven (Chapters 20–21 say so).
**Proposed.** "Folk songs, hymns, most of early rock and roll. (The blues too, though it bends the rule: Chapter 20.)" or simply drop "the blues".
**Evidence:** derived. **Breaks:** KB-2

### RR3C8 · Low · brA, Intermediate "Sharps and flats, counted": true of major keys only
**Text.** "How many sharps does a key have? As many as its steps clockwise from C."
**What is wrong.** The reader has just learned the relative minor, and the breakout's own exercise puts A three steps clockwise of C. A minor has no sharps; A major has three.
**Proposed.** "How many sharps does a major key have? As many as its home's steps clockwise from C. … (A minor key has its relative major's.)"
**Evidence:** derived. **Breaks:** KB-2

### RR3C9 · Low · brA: "are the same six frets"
**Text.** "At the bottom of the circle, F♯ with six sharps and G♭ with six flats are the same six frets."
**What is wrong.** Unclear, and as read, wrong in number: a key has seven notes. What is meant is that the two keys are the same notes on the frets.
**Proposed.** "…F♯ with six sharps and G♭ with six flats are the same seven frets under two sets of names."
**Evidence:** derived. **Breaks:** KB-2

### RR3C10 · Low · ch11, In short: arithmetic under the hearing-research label
**Text.** "{hearing research} … The tritone is less rough than the half step (Chapters 2 and 5); what marks it is that it reads the same from both ends." (And the story: "Its trouble is that it sits exactly in the middle of the octave".)
**What is wrong.** That a tritone is its own inversion is worked out; that this is its "trouble" is an interpretation, not a finding of hearing research.
**Proposed.** Keep the roughness sentence under {hearing research}; move "It is the one interval that is its own inversion on the frets" to {worked out}. Story: "What sets it apart is that…".
**Evidence:** derived. **Breaks:** KB-2

### RR3C11 · Low · ch11: "G7 was this book's first chord of four notes"
**What is wrong.** Chapter 3 already sounded and named "a major 7th chord, 8 : 10 : 12 : 15 (F A C E)", and Chapter 10's Advanced section uses F A C E and C E G B.
**Proposed.** "G7 is the first chord of four notes this book has put to work."
**Evidence:** read from ch03 and ch10. **Breaks:** KB-2

### RR3C12 · Low · ch09: "the three triangles you found at the end of [[ch08]]"
**What is wrong.** They are in Chapter 8's worked example, mid-chapter; its end is about the folds and the app.
**Proposed.** "…the three triangles of Chapter 8's worked example."
**Evidence:** read from ch08. **Breaks:** KB-2

### RR3C13 · Low · ch10: wording that can be misread
**Text.** (a) "The G in v is two frets under home, with nothing to lead up to it." (b) In short: "its notes are planks 5, 6 and 7 of the key's 5, with the F above plank 7." (c) Math: "The key's notes over C are 1, 9/8, …" then a table whose D is 4/3 of A, which needs 10/9.
**What is wrong.** (a) "it" reads as the G. (b) says the F is on plank 7 and above it. (c) the list given is not the list divided; the explanation comes only after the table.
**Proposed.** (a) "The G in v is two frets under home: the key has no note one fret under A to lead up to it." (b) "its B and D are planks 5 and 6 of the key's 5, and its F is close to plank 7, a little above it." (c) "…over C are 1, 9/8 (or 10/9, the two Ds), 5/4, …; take D = 10/9, divide each by A = 5/3…".
**Evidence:** derived. **Breaks:** KB-2

### RR3C14 · Low · ch09: the chords of G listed in one order and spelled in another
**Text.** ""One, four, five" in G is G, C and D, built the same way: C E G, G B D and D F♯ A."
**Proposed.** "…is G, C and D, built the same way: G B D, C E G and D F♯ A."
**Evidence:** derived. **Breaks:** KB-2

### RR3C15 · Low · ch09, ch10, ch11: "the open … F" chord
**Text.** "You need the open C, F and G chords." (and ch10, ch11 likewise).
**What is wrong.** The F the figure draws is xx3211, which has no open string; players call it "the small F" or count it among the first-position chords.
**Proposed.** "You need the first-position C, F and G chords."
**Evidence:** run through `gridsOf`. **Breaks:** KB-2

### RR3C16 · Low · brA, Try it: which E string
**Text.** "A string fret 3 (C), E string fret 3 (G), …"
**Proposed.** "low E string fret 3 (G)", and "each step is a 5th by name: on the neck it goes up a 5th or down a 4th".
**Evidence:** laid out on the neck. **Breaks:** KB-2

### RR3C17 · Low · ch11, minor jobs: ♭VII is called a dominant and is not in the Pull row
**Text.** Table: "Pull (dominant) | V, on the borrowed leading tone; v | E, Em"; then "♭VII … is a dominant without a leading tone."
**What is wrong.** The prose and the app (`functionsOf('Am')`: dominant = Em v, G ♭VII) file ♭VII with the dominants; the table leaves it out, so the reader cannot tell whether it has a job.
**Proposed.** Add to the Pull row: "; ♭VII, without a leading tone | E, Em, G".
**Evidence:** run through `functionsOf`. **Breaks:** KB-2

### RR3C18 · Low · ch10, Advanced: "the standard textbook reading"
**Text.** "{practice} Reading vii° as V7 without its root is the standard textbook reading."
**What is wrong.** It is a standard reading (Riemann's dominant 7th with the root omitted; Piston's "incomplete dominant seventh"); other textbooks treat vii°6 as its own chord, a passing chord of dominant function. "The" overstates.
**Proposed.** "…is a standard textbook reading."
**Evidence:** from the standard sources, by memory. **Breaks:** KB-2

### RR3C19 · Low · ch11, Advanced: "fuse onto G as a major chord does" (unsure)
**Text.** "Tuned exactly there, the four notes fuse onto G as a major chord does, and the chord can sit still."
**What is wrong.** Unsure: it follows from the series arithmetic and from barbershop practice, and no listening study for the four-note case is cited (the chapter's own verify note says so). "As a major chord does" claims equality.
**Proposed.** "Tuned exactly there, the four notes fit G's series, as a major chord's three do, and the chord can sit still."
**Evidence:** derived. **Breaks:** KB-2

### RR3C20 · Low · the four chapters' key terms: 24 of 28 have no lookup entry
**What is wrong.** `term(id)` finds only `roman-numeral`, `minor-chord`, `diminished-chord` and `tritone`. No entry: key, major-scale, whole-step, half-step, tonic, subdominant, dominant, pythagorean-tuning, relative-minor, parallel-minor, natural-minor, numerals-in-minor, dominant-7th, leading-tone, cadence, authentic-cadence, plagal-cadence, deceptive-cadence, half-cadence, predominant, circle-of-fifths, key-signature, pythagorean-comma, torus. BOOK_FORMAT allows it ("shows as plain text … still to write"), so nothing is broken; but the "Key terms" of these chapters are doorways with nothing behind them. (Beside the slice: `symbols.md` gives `minor-chord` as first taught in ch06, while the first `terms` list that carries it is ch10's.)
**Evidence:** run through `term`. **Breaks:** KB-2 (DEEP: a hook whose answer is not there)

### RR3C21 · Low · ch10, Beginner: the `key-chords` and `platform` readouts speak above the level
**What is wrong.** At Beginner the platform figure can show "Planks 45 : 54 : 64 of 10.89 Hz (folded 45 : 27 : 1)" (see RR3C1), a reading the chapter gives only at Advanced. (The `key-chords` figure is right to keep its comma lines from Beginner.)
**Proposed.** Fixed by RR3C1.
**Evidence:** run. **Breaks:** KB-2

## The verify notes

- **ch09, "Which came first" names no person and no date:** confirmed as printed. What is printed is right: the seven notes long predate chords; a chain of pure 5ths gives 9/8, 81/64, 4/3, 3/2, 27/16, 243/128; the three differ from the chords' notes by 81/80. Nothing unprinted needs a source.
- **ch09, "subdominant" as "the dominant below":** confirmed. It is the sense of Rameau's *sous-dominante* (the 5th under the tonic, as the dominant is the 5th over it) and what most textbooks give; "the note under the dominant" is the folk reading. No name or date is printed, rightly.
- **ch09 sources (Roman numerals; Weber 1817–21, capitals and small letters):** confirmed from memory of the standard histories (Vogler in the 1770s, Weber's *Versuch*). "Late 18th century" and "usually credited" are safe.
- **ch10, "the diminished chord has the least certain root" not printed:** nothing to check; right not to print it without a source.
- **ch10, "vii° as V7 without its root is the standard textbook reading":** confirmed as *a* standard reading; "the" overstates (RR3C18).
- **ch11, "the Amen at the end of a hymn" for IV–I:** confirmed; every harmony textbook says it.
- **ch11, "at the edge of what the ear absorbs into one note (Chapter 3)":** confirmed against Chapter 3 as it stands (31.2¢ = 1.8 %, inside Moore, Glasberg and Peters's 1–3 %); Chapter 3 says there that carrying it to a chord's notes is the book's own extension, and Chapter 11 cites Chapter 3, so it stands. Could not check the paper itself.
- **ch11, a dominant 7th tuned 4 : 5 : 6 : 7 "fuses onto G as a major chord does":** could not check against a listening study; it follows from the series, and "as a major chord does" should be softened (RR3C19; and RR3C6 for the blues sentence).
- **ch11 sources (Riemann, *Vereinfachte Harmonielehre*, 1893; T, S, D; "predominant" in English-language textbooks; "Mixolydian" and "Aeolian" cadence from rock analysis):** confirmed from memory. "rock cadence (V–IV–I)" is the app's own lower-case label (`src/view/transitions.ts`), as the chapter says.
- **brA sources (Diletsky's *Grammatika*, 1670s; Heinichen, 1728):** confirmed from memory; "the 1670s" covers both dates given for the Diletsky. "Some three centuries old" is fair (nearer three and a half).
