# Review RR7.1 (fresh, third round), pass G: the book's Part V, the blues (Chapters 20, 21, 22), with their figures and sounds

Date: 2026-12-15 · Branch `key-story`, commit badf7e6 · Read-only review; no code changed.

## Method

**Read first.** CLAUDE.md, docs/MUSICIAN_BRIEF.md, AUDIT.md §1–§2, docs/BOOK_FORMAT.md, and docs/GOALS.md as the brief summarizes it. Not read: audits/ (other than this file), the feedback, batch and nightly logs, ERRATA.md, git log messages, the deleted book.

**Slice.** `src/book/ch20-twelve-bars-three-chords.md`, `ch21-one-scale-over-three-chords.md`, `ch22-beyond-three-chords.md`: every sentence, table, exercise and number at each level; the figures they call (`chord-grids`, `twelve-bars`, `platform preset=dominant-7th`, `blues-box` with `marks=build` and `marks=bends`, `blues-fit`, `guide-tones`, `move-diagram from=A7 to=D7`); the five sounds (`seventh-pure-fret`, `seven-and-its-fret`, `curl`, `guide-tones-alone`, `same-shape-two-basses` in `src/book/listen35.ts`); and what the chapters say the Blues view shows (`::show blues`).

**How each claim was judged.**
- Pitch classes, spellings, chord tones, degrees over each chord, guide tones and their moves: by hand.
- Every grip, box position and bend laid out string by string in standard tuning (E A D G B E): x02020, xx0212, 020100, the box at the 5th fret (12 positions), the three bends, the ♭5's two places, the major pentatonic's box at the 2nd fret, 07678x, the guide-tone pairs on strings 4 and 3, 5x56xx, x545xx, x767xx, 6x67xx. All are the notes the text names, and all are playable.
- Every number recomputed (1200·log₂): 7/4 = 968.83¢; 16/9 = 996.09¢; 9/5 = 1017.60¢; the differences 27.26, 31.17 and 48.77¢; 31.17¢ = 1.82 %; 554.37, 659.26, 783.99 Hz and their 13.69, −1.96, 31.17¢; 7/5 = 582.51¢; 12·log₂(7/6) = 2.669 frets (0.675 of the way from fret 2 to fret 3 by distance); 19/16 = 297.51¢; 4/3 = 498.04¢; 21/16 = 470.78¢; 783.99 − 770 = 13.99 beats a second. All agree with the text.
- The figures and sounds: run through the app's own functions in a temporary test (`blues`, `markOf`, `bendsOver`, `boxOne`, `bendsDrawn`, `fitsOver`, `openGrip`, `bluesForm`, `guidePair`, `subOf`, `gripOf`, `moveOf`, `moveWords`, `PROGRAMS_35`), removed afterwards; the rest read from the figure code.
- The Blues view: read from code (`src/view/main.ts`, `bluesPanel.ts`, `bluesMoves.ts`, `mapView.ts`, `neckDock.ts`).
- Blues practice (form, turnaround, quick change, bends, substitutes, added chords): against how the blues and the jazz blues are commonly played and taught, from my own knowledge.

**What was not verified.** Nothing was seen in a running browser: what a figure draws and what the Blues view shows are read from code and from the pure functions. No outside source was opened (no network). No sound was listened to; the programs' pitches and timings were read.

**Sound as it stands (checked, no finding).** The form and the bar counts ("seven of the twelve"); the three open grips in the chord-grids and twelve-bars figures; the 4 : 5 : 6 : 7 table and the math; the chime's place and its fret (A string, 770 Hz, against the 15th fret of the high E string); the slide exercise; the scale as three roots plus three ♭7s; the fit table (3, 4 and 2 of 5) and each note's mark, as `markOf` gives them; the degree table over the three chords; the three bends, their strings and frets; the blues scale's two E♭s in the box; the major pentatonic and its box; E7♯9; the two Ds; the guide-tone tables and the five changes, with their bars; the substitutes and their numerals; B♭7 on E7's two notes; every sound's pitches against its caption. The 13 hyphenated key terms of the three chapters (`twelve-bar-blues`, `guide-tone`, `blue-note` and so on) have no lookup entry yet and show as plain text, which docs/BOOK_FORMAT.md allows; no finding.

**Result:** 1 High, 6 Medium, 13 Low.

## Findings

### RR3G1 · High · ch22: "their notes are already in the scale" is false for ♭VII
**Text.** (Advanced, "Other chords in the blues") "♭III and ♭VII are [[ch16]]'s borrowed chords. In a blues they are hardly borrowed at all: their notes are already in the scale the lead is playing." And in the table: "a riff like A, C, D is the lead's own notes as chords".
**What is wrong.** It holds for ♭III and not for ♭VII. The 3rd of the ♭VII chord is not in the minor pentatonic, nor in the blues scale.
**Derivation.** In A the minor pentatonic is A C D E G (blues scale: plus E♭). ♭III is C E G: all three in the scale. ♭VII is G B D: G and D are in the scale; B, the 2 of A, is not. In the riff A, C, D only the roots are the lead's notes: the A chord has C♯ and the D chord has F♯, neither in the scale.
**Proposed.** "♭III and ♭VII are [[ch16]]'s borrowed chords. In a blues they are hardly borrowed at all: both roots are notes of the scale the lead is playing, and all three notes of ♭III are." In the table: "so a riff like A, C, D puts chords on the lead's own notes".
**Evidence:** derived. **Breaks:** KB-2

### RR3G2 · Medium · ch20: the map does not draw the ♭7 "at the nearest point it has", and at Beginner the line is not dotted
**Text.** (story) "The map draws each blues chord's ♭7 at the nearest point it has, at the end of a dotted line: a stand-in for a note it cannot show." (Advanced table) "the map's ♭7, two 5ths down | 16/9 | 996.1 | 27.3¢" and "the map's other ♭7 | 9/5 | 1017.6 | 48.8¢".
**What is wrong.** The sentence follows "Harmonic 7 is … the one the map has no place for", so "nearest" reads as nearest to harmonic 7. The Blues map draws the ♭7 at 9/5, which is the farther of the map's two ♭7s from harmonic 7, by the chapter's own table. The table then calls 16/9 "the map's ♭7" and 9/5 "the other", the reverse of what the reader sees in the Blues view. And the story is read at every level, but at Beginner the map draws every line solid, so there is no dotted line to find.
**Derivation.** `mapView.ts` places each blues chord's ♭7 at (a + 2, b − 1) from its root: 3²·5⁻¹ = 9/5, 1017.6¢, 48.8¢ above 7/4. The other candidate, (a − 2, b) = 16/9, is 27.3¢ above. The Blues panel says the same: "The dotted line is the map's minor 3rd, as everywhere: it reaches the grid's ♭7, 9/5." The legend at Beginner reads "the line out to the ♭7" (solid).
**Proposed.** Story: "The map draws each blues chord's ♭7 at a point it does have, one step out from the chord's 5th: a stand-in for a note it cannot show." Table rows: "the map's ♭7 two 5ths down | 16/9 …" and "the ♭7 the Blues map draws, a minor 3rd above the 5th | 9/5 …".
**Evidence:** read from code (`mapView.ts` blues layer, `bluesPanel.ts`, `main.ts` legend); the cents derived. **Breaks:** KB-2

### RR3G3 · Medium · ch21: the fit marks are not on the neck in the Blues view
**Text.** (`::show blues` caption) "Opens the Blues view in A. Click a bar of the twelve, and the neck marks each of the five notes for that bar's chord." (Try it) "**Map** In the Blues view, click bar 5 and read the marks on the neck. Which note rubs? (G.)"
**What is wrong.** The Blues view's neck carries no fits, blue or rubs marks. They are in the panel, under "The lead over D7" (five chips, ✓ ~ X, at every level), and on the map only from Intermediate with "Lead over the chord" switched on (off by default, hidden at Beginner). A reader sent to the neck finds nothing to read.
**Derivation.** `neckDock.ts` has no use of `markOf`, `markOver` or `fitOver`; `bluesPanel.ts` `leadSection` draws the chips; `main.ts` draws the map's marks only when `settings.lead && level !== 'beginner'`.
**Proposed.** Caption: "Opens the Blues view in A. Click a bar of the twelve: under "The lead over" the panel marks each of the five notes for that bar's chord." Exercise: "**Map** In the Blues view, click bar 5 and read "The lead over D7" in the panel. Which note rubs? (G.)"
**Evidence:** read from code; not seen in the running app. **Breaks:** KB-2

### RR3G4 · Medium · ch22: the Blues view does not show guide-tone moves the way the text says, and not at all at Beginner
**Text.** (`::show blues` caption, story) "Click a bar, then the bar after it: the panel shows how the guide tones move between the two chords." (Try it, no level mark) "**Map** In the Blues view, click bar 12 and then bar 1. Which way do the guide tones move? (Down one fret each.)"
**What is wrong.** Clicking a second bar only picks that bar's chord. The panel then lists the moves "Out of A7" and "Into A7"; the answer is one row there (E7 → A7: "G♯ → G (−1), D → C♯ (−1)"), not the result of clicking two bars. At Beginner the rows carry no notes at all and the words "guide tones" do not appear, so a Beginner cannot answer the exercise from the view.
**Derivation.** `main.ts` `bar: i => …` sets the bar and its chord and redraws; `bluesPanel.ts` shows the voices line only when not Beginner, and the "Its guide tones …" note only from Intermediate.
**Proposed.** Caption: "Opens the Blues view in A. Click a bar: the panel lists the moves into and out of its chord." Exercise, marked *(Intermediate)*: "**Map** In the Blues view, click bar 1 and find E7 → A7 under "Into A7". Which way do the two notes move? (Down one fret each.)"
**Evidence:** read from code; not seen in the running app. **Breaks:** KB-2

### RR3G5 · Medium · ch20: one cause given for bends and slides, stronger than the chapter's own evidence
**Text.** (story, "What this changes") "And you know why blues guitar is full of bends and slides. The frets are a third of a fret away from one of the notes the style is built on." Also (story) "A singer, a slide and a bent string can all go between them, and can reach down toward that low 7th."
**What is wrong.** The Beginner is told the low 7th is the reason for bends. The same chapter's Advanced section reports that on early recordings the ♭7 was more often placed high, near 9/5, above the fret, and ends "It is not the only place it goes". Chapter 21 then teaches that full and half bends aim at a fret's pitch and that the between-the-frets note is the blue 3rd. So the higher level and the next chapter take back what the story asserts. Also, a bend only raises pitch (Chapter 21 says so): a bent string cannot "reach down" from the fretted ♭7; it reaches the low 7th from the fret below, the 6, pushed up about two thirds of a fret.
**Derivation.** 7/4 is 968.8¢; the 6's fret is 900¢, so the bend is 68.8¢ up. The fretted ♭7, 1000¢, can only go higher under a bend.
**Proposed.** "And you know one reason blues guitar bends and slides: one of the notes the style can reach for lies a third of a fret under its fret. Chapter 21 has the rest." And: "A singer and a slide can go between them, and a string bent up from the fret below can too: all three can reach that low 7th."
**Evidence:** derived; compared with the chapter's own Advanced text and ch21. **Breaks:** KB-2

### RR3G6 · Medium · ch22: the 3 and the 7 do not tell all of Chapter 12's kinds apart
**Text.** (Intermediate, "Guide tones") "The 3 and the 7. Together they tell you which of Chapter 12's kinds of seventh chord you are hearing."
**What is wrong.** Chapter 12 teaches four kinds, the half-diminished chord among them. A minor 7th and a half-diminished chord on the same root have the same 3 and 7; only the 5 tells them apart. Chapter 12's own shell section says so ("The half-diminished chord is the exception. Its lowered 5 is what makes it what it is").
**Derivation.** Am7 = A C E G; Aø7 = A C E♭ G. Guide tones C and G in both, a 5th apart.
**Proposed.** "The 3 and the 7. Together they tell a dominant 7th, a major 7th and a minor 7th apart. (The half-diminished chord has a minor 7th chord's 3 and 7, and needs its ♭5 as well: Chapter 12.)"
**Evidence:** derived. **Breaks:** KB-2

### RR3G7 · Medium · ch21: what is unusual about the blues lead is misstated
**Text.** (story) "The band goes from A7 to D7 to E7, and the lead keeps the same five notes all the way through. That is unusual. In most music the notes you choose change when the chord does."
**What is wrong.** In most tonal music a melody stays in the key's one scale while the chords change; Chapter 17, which this chapter needs, teaches exactly that. Keeping one scale over I, IV and V is the norm. What is unusual in the blues is that the one scale is a minor pentatonic over major and dominant chords, so it disagrees with the chords' 3rds. A teacher would correct the sentence, and it hides the real point two paragraphs before the chapter makes it.
**Derivation.** Over C, F and G the C major scale holds every chord's notes. Over A7, D7 and E7 the A minor pentatonic holds none of the three 3rds (C♯, F♯, G♯), and its C and G lie a half step under two of them.
**Proposed.** "The band goes from A7 to D7 to E7, and the lead keeps the same five notes all the way through. One scale over three chords is ordinary. What is unusual is that this scale does not agree with the chords: none of their 3rds is in it."
**Evidence:** derived. **Breaks:** KB-2

### RR3G8 · Low · ch20: the figure and the sound stand on 55 Hz, the worked example on 110 Hz
**Text.** Figure caption: "A low A's platform, with four notes on planks 4, 5, 6 and 7". Worked example, straight after: "A7, on a low A of 110 Hz. | 4 | 440 Hz | A …".
**What is wrong.** The figure's readout says "On planks 4, 5, 6, 7 of 55.00 Hz" and the sound's strip says "harmonics 4, 5, 6, 7 of 55 Hz: 220.00 + 275.00 + 330.00 + 385.00 Hz". The reader then meets the same planks as 440 to 770 Hz of 110 Hz. Nothing is false; the two "low A"s are an octave apart with no word on it.
**Derivation.** `PRESETS['dominant-7th']`: base 55, planks 4–7; `seventh-pure-fret`: `[4,5,6,7].map(k => 55 * k)`.
**Proposed.** Either move the worked example to 55 Hz (220, 275, 330, 385 Hz; the fretted G 392.00 Hz), keeping 110 Hz for the chime, or open it with "A7 again, an octave higher than the figure: on the A string's own 110 Hz."
**Evidence:** run through `PROGRAMS_35`; read from code. **Breaks:** KB-2

### RR3G9 · Low · ch20: "inside that range" and "at the edge" for the same 1.8 %; the extension carries the research label in In short
**Text.** (Advanced) "At 1.8 % the fretted ♭7 is inside that range: near enough to lean on the plank, far enough to be heard as itself." (In short) "{hearing research} … On the frets its ♭7 is 1.8 % off, at the edge of what Chapter 3's tolerance allows."
**What is wrong.** Two readings of one number. 1 % to 3 % is the spread of thresholds across listeners and conditions, so 1.8 % means some would hear the note out and some not; it is neither inside a tolerance nor at its edge. And applying a single-partial threshold to a chord note is the book's extension (Chapter 3 says so); In short gives it the hearing-research label with no such word.
**Proposed.** Advanced: "At 1.8 % the fretted ♭7 falls among those thresholds: by this extension it is a borderline case, neither clearly absorbed nor clearly apart." In short: "{hearing research} Tuned to those four harmonics the chord fits one series and fuses, like a major chord with one more plank filled." then "{worked out} On the frets its ♭7 is 1.8 % off, among the thresholds Chapter 3 quotes for one mistuned harmonic; applying them to a chord is this book's extension."
**Evidence:** derived. **Breaks:** KB-2

### RR3G10 · Low · ch20: "turnaround" is given one meaning; usage is wider (convention)
**Text.** (Intermediate) "Bar 12's V7 is the **turnaround**: it leads back to bar 1."
**What is wrong.** Players use the word for the end of the form that leads back to the top, most often the last two bars (11 and 12), and for the lick played there. Naming only bar 12's chord is one narrow use, given as the definition.
**Proposed.** "Bar 12's V7 turns the form round to bar 1. Players call the end of the form the **turnaround**: usually the last two bars, and the lick played over them."
**Evidence:** practice (convention). **Breaks:** KB-2

### RR3G11 · Low · ch22: the move diagram shows a third arrow the caption does not mention
**Text.** "A7 to D7. G falls one fret to F♯, and C♯ falls one fret to C. A is held: it is the root of one chord and the 5th of the other."
**What is wrong.** The figure pairs all four notes and also draws E → D, down 2; its readout says "C♯ → C, down 1; E → D, down 2; G → F♯, down 1; A held. 4 frets in all." In a section headed "They move one fret" the reader meets an unexplained two-fret arrow.
**Proposed.** Add to the caption: "The chord's 5th, E, steps down two frets to D, the new root: the notes that say least move most."
**Evidence:** run through `moveOf('A7', 'D7')` and `moveWords`. **Breaks:** KB-2

### RR3G12 · Low · ch21: the blues-box figure is labeled "the box at the 4th fret"
**Text.** The chapter and both captions say "the box at the 5th fret". The bends figure's accessible label reads "The box at the 4th fret with the bends over A7".
**What is wrong.** The label is built from the box's lowest fret in the app's box table (4), not from the lowest fret the five notes use (5). A screen-reader user is told a different fret from the text.
**Derivation.** `boxOne('A').box` is `{ shape: 'E', lo: 4, hi: 8 }`; the twelve dots are at frets 5, 7 and 8.
**Proposed.** Label it from the lowest dot: "The box at the 5th fret with the bends over A7".
**Evidence:** run through `boxOne`. **Breaks:** KB-2

### RR3G13 · Low · ch21: the story's "Rubs" is narrower than the app's mark, and there is a fourth mark
**Text.** (story) "The app marks every lead note three ways over each chord. … **Rubs:** it is a half step above a chord note."
**What is wrong.** The app marks as rubbing every note that neither fits, nor is the ♭3, nor is the 6. For the five notes over the three chords the two agree. For the blues scale's ♭5 they do not: over A7 the app marks E♭ as rubbing, and E♭ is a half step under the 5th, not above a chord note. And "every lead note" has four marks, since the 6 is marked apart (said only in the math section).
**Derivation.** `markOf(6)` = rub; over A7 (A C♯ E G) the note a half step below E♭ is D, not a chord note. `markOf(9)` = color.
**Proposed.** "The app marks each of the five notes three ways over each chord." and "**Rubs:** any other note. For these five it is always a half step above a chord note."
**Evidence:** run through `markOf`. **Breaks:** KB-2

### RR3G14 · Low · ch21: the ♭5's spelling rule leaves out the double flats
**Text.** (Intermediate, "The blues scale") "Where that spelling would need an F♭ or a C♭, the app writes the same fret's plain name: E in a blues in B♭."
**What is wrong.** The app also does it where the ♭5 would be a double flat: A in a blues in E♭ (for B𝄫), D in A♭ (for E𝄫), G in D♭ (for A𝄫).
**Derivation.** `blues(k).note('♭5')` gives E in B♭, B in F, A in E♭, D in A♭, G in D♭; `flatFive` tests for a double flat, F♭ or C♭.
**Proposed.** "Where that spelling would need an F♭, a C♭ or a double flat, the app writes the same fret's plain name: E in a blues in B♭, A in a blues in E♭."
**Evidence:** run through `blues`. **Breaks:** KB-2

### RR3G15 · Low · ch21: "the roughest spacing two notes can have", without the twelve
**Text.** "{hearing research} A half step is the roughest spacing two notes can have ([[ch02]])." (also the summary and In short: "the roughest spacing")
**What is wrong.** Stronger than Chapter 2 and Chapter 5, which say the roughest of the twelve, and that on the low strings the whole step matches it. By Plomp and Levelt's result the roughest spacing is about a quarter of a critical band, which is near a half step in the middle of the neck, wider than one low down and narrower than one high up.
**Proposed.** "{hearing research} Of the twelve fret spacings the half step is the roughest ([[ch02]])."
**Evidence:** derived from the result Chapter 2 quotes. **Breaks:** KB-2

### RR3G16 · Low · ch20 and ch21: "slide" means two things
**Text.** ch20: "A singer, a slide and a bent string can all go between them". ch21: "A slide runs along the string and passes through every fret on the way."
**What is wrong.** The first is the bottleneck on the finger, which sounds every pitch between the frets; the second is a fretting finger sliding, which sounds only fret pitches. A Beginner meets one word for a thing that goes between the frets and a thing that cannot.
**Proposed.** ch20: "A singer, a bottleneck slide and a bent string …". ch21: "A finger slide runs along the string and passes through every fret on the way."
**Evidence:** derived. **Breaks:** KB-2

### RR3G17 · Low (unsure) · ch22: "three fingers" free
**Text.** "you can play it that way, which leaves three fingers and four strings free for everything else."
**What is wrong.** The fretting hand has four fingers as guitarists count them (1 to 4). Two are on the shape, so two are free, not three. Unsure: the count is right if the thumb, which blues players do hook over the 6th string, is meant.
**Proposed.** "which leaves two fingers and four strings free for everything else."
**Evidence:** derived. **Breaks:** KB-2

### RR3G18 · Low · ch22: "[[ch15]]'s shared tritone" reads as if A7 and D7 shared one
**Text.** (story) "The two notes trade jobs at every move of a 5th. That is [[ch15]]'s shared tritone, working one fret at a time."
**What is wrong.** Chapter 15's shared tritone belongs to two dominant 7ths a tritone apart. A7 and D7 share no tritone: G and C♯ against F♯ and C. The link is real but two steps long, and the sentence gives neither.
**Derivation.** A7's pair is E♭7's with the jobs traded (Chapter 15). D7 is E♭7 one fret lower. So A7 to D7 is "trade jobs, then slide down a fret".
**Proposed.** "The two notes trade jobs at every move of a 5th. [[ch15]] showed why: A7's two notes are also E♭7's, with the jobs traded, and D7 is E♭7 one fret down."
**Evidence:** derived. **Breaks:** KB-2

### RR3G19 · Low (unsure) · ch21: "there is none to print" is stronger than the evidence
**Text.** (Advanced) "This book prints no ratio for it, because there is none to print: players and singers place it differently from phrase to phrase."
**What is wrong.** That no single ratio defines the blue 3rd is sound. "There is none to print" goes further than the writer's own note, which records a study reporting a center near 6/5 on early recordings. Unsure, since that study was not opened by the writer or by me.
**Proposed.** "This book prints no ratio for it, because no single one defines it: players and singers place it differently from phrase to phrase."
**Evidence:** derived from the chapter's own verify note. **Breaks:** KB-2

### RR3G20 · Low · ch20 and ch22: two small wordings
**Text.** ch20 (Advanced): "So A7's C♯ does not rise to D: it falls to C. The leading tone is never treated as one." ch22 (Intermediate): "A quick-change blues goes to D7 in bar 2 and back in bar 3: the first two rows, earlier."
**What is wrong.** "Never" is too strong: C♯ to D is played over this change all the time, in bass lines and melodies; the point is that the chord's 3 need not resolve up. And "the first two rows, earlier" is hard to parse.
**Proposed.** "So A7's C♯ need not rise to D: in the chords it falls to C. The style does not treat it as a leading tone." And: "A quick-change blues goes to D7 in bar 2 and back in bar 3: the moves of the first two rows, made earlier."
**Evidence:** practice. **Breaks:** KB-2

## The verify notes

**Chapter 20**
- Cutting (2019), what was measured and the wording of the two "locations": could not check (no network). The citation (Empirical Musicology Review 13 (1–2), 84–99) and the two places, 7/4 and 9/5, agree with what I know of the paper's summary. The chapter claims no more than that summary, which is the right limit.
- "The song starts on A7, keeps coming back to A7 and ends on A7" and "the last time through, players stay on I7 and end there": confirmed as common practice; the final chorus ends on the I chord, not on the turnaround's V. "Seven of the twelve bars": confirmed by count (bars 1 to 4, 7, 8, 11).
- The slide exercise: confirmed by derivation, not on an instrument. The target is 385 Hz = 7/2 × 110 Hz; its second harmonic, 770 Hz, meets the open A string's harmonic 7. Over the 3rd fret the G is 392.00 Hz and the pair beats at 2 × 392.00 − 770 = 14 a second, slowing to none about a third of a fret toward the nut. The note's "harmonic 7 of 55 Hz" is also right (7 × 55 = 385).

**Chapter 21**
- "Singers and harmonica players hover in the same place": confirmed as common knowledge of the style (harmonica players bend the draw reeds into the same area); no source opened.
- "A quarter tone … is the target guitar lessons usually give for the curl": confirmed as a teaching convention, and the chapter calls it one.
- Cutting's lowered 3rd "center at 6/5 (316 cents)": could not check. If it holds, see RR3G19; the Advanced section could then add that on those recordings the note sat nearer its fret than half way.
- E7♯9 as 07678x and "seven sharp nine": confirmed. Low E open; A string 7 = E; D string 6 = G♯; G string 7 = D; B string 8 = G. It is the standard grip. It was not compared with the app's voicings.

**Chapter 22**
- The substitutes' bars (Em7 then A7 in bar 4, D♯°7 in bar 6, F♯7 in bar 8, Bm7 and E7 in bars 9 and 10) and the "Other chords" uses: confirmed as standard jazz-blues teaching, each derived (ii–V of IV; ♯iv°7 between IV7 and I7 over its 5th; VI7 as V7 of ii; ii–V–I; ♭VI7 a half step above V7; ♭II7 the tritone substitute). The one wrong statement in that section is RR3G1.
- "Common-practice harmony avoids V going to IV": confirmed; the harmony textbooks treat V to IV as a retrogression, rare with both chords in root position.
- `bluesGreats` absorbed by "Learning it from the players": confirmed harmless today. The article is a draft and no ⓘ in the app links to it (`guide.ts` leaves it out), so no link promises named players and lands there.
