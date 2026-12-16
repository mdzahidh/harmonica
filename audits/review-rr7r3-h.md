# Review RR7.1 (fresh, third round), pass H: the app outside the book

Date: 2026-12-15 · Branch `key-story`, commit badf7e6 at the start, 674243a at the end (in this slice the only change between them is one caption, "Ranked for C major: the moves most used in this key first.") · Read-only review; no code changed.

## Method

**Read first:** CLAUDE.md, docs/MUSICIAN_BRIEF.md, AUDIT.md §1–§2, the brief. Not read: other audits, the feedback, batch and nightly logs, ERRATA.md, commit messages, the deleted book.

**Slice:** what the chord panel, the note panel, the map's tooltips, the ⓘ popups, the tips, the Blues view and the neck dock say, in all 24 keys at the three levels; the shapes the dock and the panel offer; every link from the app into the book.

**How each claim was judged.**
- *Text.* `snapshots/` read (tips whole; popups for C major and C minor whole, then the key-dependent lines of F♯, B, D♭ major and D♯, G♯, B♭ minor; notes for C, C♯m, D♯m). The panel snapshot holds only four keys, so the real panel (`renderChordPanel`) was run in-process in all 24 keys at three levels over the swept chords plus 52 typed chords a key (slash chords, sus, add, °, °7, +, ø7, 6, 6/9, 9, 11, 13, altered dominants, mMaj7, power chords): 2,016 panels a level. Every distinct sentence of that dump (177 Beginner, 359 Intermediate, 558 Advanced templates) was read and judged by derivation.
- *Notes and numbers, by an independent script (my own pitch arithmetic, not the app's).* Every header (note against its degree label, by letter and half steps; symbol against pitch classes); every voice-leading line ("keeps C · E → F (+1)": the notes belong to the two chords, the size and sign are right); every Roman numeral against the root's distance from the tonic (624 job lines); the note panel's ratios, lattice exponents and cents (1200·log₂, 30 distinct values) by hand. Result: no error in any of them.
- *Shapes.* `boxShapes` + `fingersFor` run for 33 chord kinds on each of the seven scale roots of all 24 keys in every box (62,532 shapes, 441 distinct fingered patterns), `closeTriads` for every triad, and the 12,670 upper-triad charts of the Advanced panels. Each checked string by string against E A D G B E: sounded notes ⊆ the chord, lowest note the stated bass, missing notes named, span ≤ 4 frets, one fret a finger, bars not over open strings; the 185 movable patterns and the open shapes of C, D, E, F, G, A, B roots then read by hand, and the list of "standard grips" in `grips.ts` laid out note by note. Result: every shape spells its chord and can be held; findings H9 and H18 are about comfort, not correctness.
- *Blues.* `bluesPanel.ts`, `bluesContext.ts`, `bluesMoves.ts` and the blues part of `theory.ts` read in full; `renderBlues`, `renderBluesNote`, `renderBluesTriad` run for roots A, E♭, F♯, C♯, A♭, B♭, F.
- *Links.* `resolve()` run for all 53 article ids (38 with an ⓘ); the section each lands on read against what the popup or tip promises.

**Not verified:** the app in a browser (no ui-check run: drawing, colors, wiring, sound); VL, TD and TD₁₂ values (locked, pinned by `golden/`; taken as the app's definitions); the history in the tips was judged from memory of the standard accounts, not looked up.

**Result:** 0 High, 3 Medium, 15 Low.

## Findings

### RR3H1 · Medium · src/view/chordScale.ts, chordShapes.ts: an upper triad over a 7th chord is named as a 7th chord though its chart has no 7th
**Text.** G7 in C major (Advanced): "Am over G → G13(11) · A · C · E · 9 11 13 · 3xx210 · Without the 3rd, B"; "C over G → G7(11, 13) · 3xx010 · Without the 3rd, B"; "Em over G → G7(13) · E · G · B · 13 1 3 · 3xx000" (no note at all). Dm7: "Em over D → Dm13 · xx0000 · Without the 3rd, F"; "B° over D → Dm7(13) · x5343x". E♭maj7: "Cm over E♭ → E♭maj7(13) · x6x543". The same in every key, for the triads on the 9, 11 and 13 of any 7th chord.
**What is wrong.** The row says "the chord it makes" and the popup says "the key's triads played over a chord's root in the bass, and the chord each one makes". The chart is the root and the triad only. Where the triad has no 7th, the chord it makes has none, yet the name keeps it. The row owns up to the missing 3rd and is silent on the missing 7th.
**Derivation.** 3xx000 = G2, G3, B3, E4 = G B E: that is G6 (Em/G), no F. 3xx210 = G, A, C, E = Am7/G: no B, no F; a 13th chord by definition holds the ♭7 (the book's own table in Chapter 19: with the 9 "and no 7th" the chord is add9, not a 9th). xx0000 = D G B E: no F, no C. x6x543 = E♭ C E♭ G = E♭6.
**Proposed.** Say every chord note the chart leaves out, as the dock's caption already does ("without its 3rd and 5th"): "Without the 3rd and ♭7, B and F" for Am over G; "Without the ♭7, F" for Em over G; "Without the 3rd and ♭7, F and C" for Em over D. (Or name the row by what sounds: "Em over G → G6; with G7 under it, G7(13)".)
**Evidence:** run through `renderChordPanel` (12,670 charts read back to notes); read from code (`triadsOver` adds the triad to the chord's own notes; `upperGroup` notes only the 3rd). **Breaks:** KB-2

### RR3H2 · Medium · src/view/panel.ts ("on its own, in any key"): a tritone substitute resolves to "D♯", "G♯", "A♯"
**Text.** Advanced, E7 on its own: "V7 → ♭VI · F · Deceptive cadence to ♭VI · ♭II7 → I · D♯ · Tritone substitute". A7: "V7 → ♭VI · B♭ … ♭II7 → I · G♯". B7: "♭II7 → I · A♯". D7: "♭II7 → I · C♯". In every key (40 panels each in the sweep).
**What is wrong.** The target is spelled a letter below the 7th chord, which gives major chords on D♯, G♯ and A♯: roots nobody writes for a major chord (the keys would have 9, 8 and 10 sharps). The same list writes the ♭VI with flats, so A7 shows B♭ and G♯ side by side.
**Derivation.** A tritone substitute stands for the V7 a tritone away: E7 for B♭7, so it resolves to E♭ (E7 is the plain name of F♭7, ♭II7 of E♭). A7 → A♭, B7 → B♭, D7 → D♭ (the key list's own name, not C♯).
**Proposed.** Name the target as the key list does: "♭II7 → I · E♭", "A♭", "B♭", "D♭" (G7 → F♯ and C♯7 → C stay).
**Evidence:** run through `renderChordPanel`. **Breaks:** KB-2 (the panels' own rule that no row names a chord on a root players do not write)

### RR3H3 · Medium · src/view/notePanel.ts: a note titled B♯ or C𝄪 lists "Chords built on C" / "on D", and Beginner names such notes two ways
**Text.** Beginner, D♯ minor: "B♯ · note · Outside D♯ minor · … · Chords built on C · C major C · E · G"; "C𝄪 · note · The raised 7th of D♯ minor · … · Chords built on D". Beginner, C♯ minor: "B♯ · The raised 7th of C♯ minor · Chords built on C". Intermediate: "Note C𝄪 … Any key · Chords with D as the root". Against these, Beginner titles the 3 of D♯ minor "G" (not F𝄪) and the 3 of C♯ minor "F" (not E♯), yet the 6 of D♯ minor "B♯" (not C). At Intermediate the E♯ panel lists "Chords with E♯ as the root" (E♯, E♯7 … E♯13: E♯ · G𝄪 · B♯) while the B♯ panel lists C's.
**What is wrong.** The panel changes the note's name between its title and its chord list and never says they are one fret; a Beginner meets "B♯" and then "Chords built on C". And the plain-name rule is applied to F𝄪 and E♯ but not to B♯ outside the key.
**Derivation.** B♯ and C, C𝄪 and D are one fret (pitch classes 0 and 2). A raised 7th keeps its letter because the key's V needs it (G♯ B♯ D♯; A♯ C𝄪 E♯): right. A 6 outside the key has no such claim at Beginner, where the level's rule is one name, the plain one.
**Proposed.** Beginner, the 6 of D♯ minor: title "C". For a raised 7th at every level, one clause on the list's heading: "Chords built on D (the same fret as C𝄪)". At Intermediate and Advanced treat E♯ as B♯ is treated: "Chords with F as the root (the same fret as E♯)".
**Evidence:** read from `snapshots/notes-*.txt`. **Breaks:** KB-2 (decision 26, one name; G2)

### RR3H4 · Low · src/view/infoFacts.ts: one key, two names between the Key view's popup and the blues popups
**Text.** D♭ major: "keyFundamentals: In D♭ major: G♭ → D♭ → A♭. They are the IV, I and V of a 12-bar blues in D♭." and, in the same set, "fundamentals: In C♯ the three roots are F♯ ← C♯ → G♯."; "blue3: In C♯ it lives between E and E♯". G♯ minor: "blues in A♭ … between C♭ and C". D♯ minor: "blues in E♭".
**What is wrong.** Each statement is true; together they tell the reader about a blues "in D♭" and then show it as C♯7, F♯7, G♯7. **Derivation.** C♯ and D♭ are one key by ear; players call that blues D♭ far more often (C♯'s V7 needs B♯). **Proposed.** Name the blues in keyFundamentals as the Blues view names it ("…of a 12-bar blues in C♯"), or let the Blues view take D♭; one name either way.
**Evidence:** read from `snapshots/popups.txt`. **Breaks:** KB-2

### RR3H5 · Low · src/view/infoFacts.ts: the "Function" popup's fact names no function
**Text.** Lead: "A chord's function is its job in the key: tonic (home), subdominant (away) or dominant (pulling back home)." Here: "In C major: C (I), Am (vi), Em (iii), F (IV), G (V), Dm (ii)." In D major the order is "D (I), Bm (vi), F♯m (iii), A (V), G (IV), Em (ii)"; in C♯ minor "…G♯m (v), G♯ (V), F♯m (iv)…".
**What is wrong.** The list does not say which job each chord has, and its order (the map's distance order) changes from key to key. At Beginner it is also the one place in the panel's popups where bare numerals stand with nothing said about them.
**Proposed.** "In C major: tonic C, Am, Em · subdominant F, Dm · dominant G, B°." (Beginner: "home C, Am, Em · away F, Dm · tension G, B°".)
**Evidence:** read from the snapshot and `INFO.function.fact`. **Breaks:** KB-2

### RR3H6 · Low · src/view/infoFacts.ts: the "Here:" fact for the 7th harmonic is always in A
**Text.** In every key: "Bend the 6th (F♯ over A7) up about 69¢, two thirds of a half step, and it reaches A's 7th harmonic, 7/4, 31¢ under the fretted ♭7 (G)."
**What is wrong.** The numbers are right (968.8 − 900 = 68.8; 1000 − 968.8 = 31.2), but under "Here:" with a blues in E♭ on screen it talks of A7. **Proposed.** Name the blues on screen ("…the 6th (C over E♭7)… D♭"), as blue3 and fit already do.
**Evidence:** read from the snapshot. **Breaks:** KB-2

### RR3H7 · Low · src/kb/fit.md summary against src/view/bluesPanel.ts: "fits" is defined without the 13th, then counts it
**Text.** ⓘ: "In this app a lead note fits a chord when its fret is that of harmonic 1, 3, 5, 7 or 9 of the chord's root". Note panel, the 6 over I7: "fits: the 13th, a color tone", and "It fits in 12 of the 12 bars."
**What is wrong.** By the definition the 6 fits in 5 bars (IV7 and V7), not 12. **Proposed.** Add to the summary: "…or 9 of the chord's root; the 6th, its 13th, counts as a color tone that fits."
**Evidence:** run through `renderBluesNote`. **Breaks:** KB-2

### RR3H8 · Low · src/view/chordText.ts: "C7alt" is not read
**Text.** "Can't read "alt" after "C7"." (Also "C^7".)
**What is wrong.** 7alt is a standard lead-sheet symbol (the altered dominant: 1 3 ♭7 with ♭9, ♯9, ♭5/♯11, ♭13). The refusal is honest, but a jazz player will type it. **Proposed.** Either read it (notes 1 3 ♭7 ♭9 ♯9 ♭13, scale: the altered scale) or say so: "The app does not read "alt": write the alterations (C7♯9♭13)."
**Evidence:** run through `readChord`. **Breaks:** KB-2

### RR3H9 · Low (unsure) · src/view/chordShapes.ts: upper-triad charts with two muted strings inside the shape
**Text.** "Dm over G → G9 · 3xx231", "F over G · 3xx211", "E° over B♭ · 6xx353" (2,067 of the 12,670 charts).
**What is wrong.** They spell the chord and lie under the hand, but two silent strings between the bass and the triad cannot be strummed; they are plucked (thumb and three fingers). The dock's own rule allows one muted inner string. Unsure because players do play triads over a bass note this way. **Proposed.** Say so once under the list ("pluck these: the strings between are silent"), or prefer the form with the root on the 5th or 4th string where one exists.
**Evidence:** run through `renderChordPanel`. **Breaks:** KB-2

### RR3H10 · Low · src/view/plainWords.ts: Beginner has two "the tension chord"s
**Text.** G in C: "In C major: the 5 chord · The tension chord: it pulls you home." B° in C: "In C major: the chord on the 7th degree · The tension chord: it pulls you home." Dm → B°: "The run-up to the tension chord".
**Proposed.** B° and Bø7: "A tension chord too: like the 5 chord, it pulls you home." Dm → B°: "On to a tension chord".
**Evidence:** run through `renderChordPanel`. **Breaks:** KB-2

### RR3H11 · Low · src/view/notePanel.ts: Beginner meets "leading tone" and "natural minor scale" unexplained
**Text.** "Not in the natural minor scale: raised a half step, it is the leading tone, the 3rd of the key's major chord on the 5th."
**Proposed.** "Not one of the key's seven notes: the key's 7th note raised a half step, so that it sits one fret under home and leads up to it. It is the 3rd of the key's major chord on the 5th."
**Evidence:** read from `snapshots/notes-beginner.txt`. **Breaks:** KB-2 (G2)

### RR3H12 · Low · src/view/tips.ts: four tips
1. "Lead over the chord marks every pentatonic note: ✓ fits the chord (at Advanced, its harmonic number), ~ is the blue note, X rubs." A level explained inside another level's text (decision 26: no bridge). Proposed: Intermediate "✓ fits the chord, ~ is the blue note, X rubs"; Advanced "a number is the chord root's harmonic the note fits, ~ the blue note, X rubs".
2. "In an inversion the 3rd or the 5th is the lowest note". True of a triad; a 7th chord also has its 7th lowest (G7/F, which the dock draws). Proposed: "In an inversion a chord note other than the root is the lowest: the 3rd, the 5th, or in a 7th chord the 7th."
3. "Each edge of the map is drawn at its pure tonal distance (TD)". TD is the app's own measure and this tip does not say so (the TD₁₂ tip does). The numbers hold: log₂3 = 1.585, log₂45 = 5.492. Proposed: "…at its pure tonal distance (TD, the app's own measure)…".
4. "a bar is one finger across strings" beside "a full barre chord" in another tip: one spelling. (Unsure, no change proposed: "Every movable major chord shape on the guitar is one of five open chords" is the CAGED teaching as usually said; small triads are parts of those five.)
**Evidence:** read from `snapshots/tips.txt`; derived. **Breaks:** KB-2

### RR3H13 · Low · src/view/transitions.ts, keyBasics.ts: the minor v "pulls weakly" and "moves without pulling" in one row
**Text.** "No leading tone, so its pull home is weak and modal: a succession more than a cadence." then, in the same row, "natural minor's own v: its ♭7 is a whole step below 1, so it moves without pulling". Key basics: "Its 7th, G, is a whole step under home and does not pull there".
**What is wrong.** Two strengths of one claim side by side; and "Its 7th, G" where the app's one count says ♭7. **Proposed.** "natural minor's own v: its ♭7 is a whole step below 1, so the pull is weak"; "Its ♭7, G, is a whole step under home and pulls there only weakly; raised to G♯…".
**Evidence:** run through `renderChordPanel`; read from code. **Breaks:** KB-2

### RR3H14 · Low (unsure) · src/view/transitions.ts: ♭VI → V described as three voices falling together
**Text.** "Every voice falls a half step: A♭ to G, C to B (the leading tone), E♭ to D. A predominant borrowed from the parallel minor."
**What is wrong.** As pitch classes it is exact, and on a guitar it is how the change is played (the shape slides). As part-writing it is parallel 5ths and octaves; the panel is careful about part-writing at ii°–V ("In part-writing A♭ falls to G…") and not here. **Proposed.** Add "(on the guitar the shape slides down a fret; in part-writing the upper voices move against the bass)".
**Evidence:** run through `renderChordPanel`. **Breaks:** KB-2

### RR3H15 · Low · src/view/chordScale.ts: a major scale described as a patched minor scale
**Text.** Cmaj13 in C minor: "C Ionian (major) · the C minor scale with the chord's E and B and A". Cmaj9 in C minor: "C Ionian (major) · the C major scale (borrowed from the parallel key)".
**What is wrong.** C minor with E, A and B is C major; the Cmaj9 line says it plainly. **Proposed.** The Cmaj9 wording for both.
**Evidence:** run through `renderChordPanel`. **Breaks:** KB-2

### RR3H16 · Low · src/view/guide.ts, tips.ts: a tip's "More" and the name of where it goes
**Text.** The tips' More button: "Read more in the knowledge base"; the popup's: "More in the book"; the drawer's head: "Knowledge base".
**What is wrong.** One place, two names. And nine lore tips link to a section that does not hold their fact (Creep, the Hendrix chord, Oye Como Va, Scarborough Fair, Sweet Home Alabama, B.B. King's vibrato, Lucille, Albert King, Vaughan's tuning): the reader who presses More finds the topic, not the story. **Proposed.** One name ("the book"); hide More on a lore tip whose section does not mention it.
**Evidence:** read from code; `resolve()` run. **Breaks:** KB-2

### RR3H17 · Low · src/view/voicings.ts: two shapes that fit but few would choose
**Text.** F° in C major's C box: "12310x" (fingers 1 2 3 1): the index bars strings 6 to 3 while the B string rings open. C7/B♭: "635353" (4 1 2 1 3 1): the little finger on the 6th string at the top of a four-fret span. Both are captioned "a shape that fits", not "a standard grip".
**What is wrong.** Both spell the chord (F B F A♭ B; B♭ C G B♭ E G) and can be held; both are awkward enough that a teacher would offer another (xx3101 is listed second for F°). **Proposed.** Rank a shape whose bar stops short of an open inner string, or whose 4th finger is on the 6th string above a bar, after the others.
**Evidence:** run through `boxShapes` and `fingersFor`. **Breaks:** KB-2

### RR3H18 · Low · src/view/chordText.ts: a typed chord on an unwritten root gets no plain name unless the key holds it
**Text.** "E♯ … In C major it is written F (F A C)." but "C♭ · major · C♭ · E♭ · G♭ · Outside C major" and "B♯m · Outside C major · Home, turned minor" with no "written B" / "written Cm".
**Proposed.** The same line for every chord on E♯, B♯, F♭, C♭ or a double accidental: "Usually written B (B D♯ F♯)."
**Evidence:** run through `renderChordPanel`. **Breaks:** KB-2

## What held (for the record)

- **Chord panel, 24 keys × 3 levels.** No wrong note, degree, numeral, cadence name or voice-leading figure in 6,048 panels. The awkward spellings are right where the key owns them (E♯° and A♯m in F♯ major; A♯7 = A♯ C𝄪 E♯ G♯, E♯ø7 and C𝄪° in D♯ minor; F𝄪 in G♯ minor) and plain where it does not (A, not B𝄫, for ♭VI of D♭, with the voice-leading line dropping its "keeps" instead of claiming C♯ = D♭). The one count holds (♭III ♭VI ♭VII in minor; no bare III/VI/VII). Convention is called convention where it matters ("sometimes called the Mixolydian cadence"; the German 6th "Heard as A♭7, but spelled A♭ C E♭ F♯"; TD₁₂ "the app's own measure").
- **Chord scales.** Mode and scale names are standard and correct: Phrygian dominant for V7 of a minor chord, Lydian dominant for a 7th off the key, Lydian for ♭II and ♭VII, Ultralocrian on a harmonic-minor vii°, Locrian 𝄫7 for ♯iv°7 in major, "jazz minor" for mMaj7. Avoid notes follow the stated rule.
- **Note panel.** All ratios, exponents and cents recomputed (64/45 = 609.8¢, 27/20 = 519.6¢, 50/27 = 1066.8¢, 225/128 = 976.5¢, 128/75 = 925.4¢, 135/128 = 92.2¢ …): all right, as are the "pure note is x¢ above/below its fret" lines.
- **Popups.** Every key-dependent fact recomputed in eight keys: the seven chords within VL 2, the hexatonic loop, the fifths arc, the tritone and its V7, the ii–V–I and its substitute, the relative key, the comma (81/80, 21.5¢), the 7th harmonic (31¢), the pentatonic as the minor scale without its tritone.
- **Tips.** The numbers hold (23.5¢, 14¢, 31¢, 1.58, 5.49) and the history is as the standard accounts give it (Euler 1739; Riemann and the neo-Riemannian revival; Creep; B.B. King, Albert King, Vaughan and Hendrix; Lucille; Oye Como Va as A Dorian; the hedge on Sweet Home Alabama).
- **Blues.** The five changes and their guide tones, the five substitutes, every practice move and its count from the chord's root, the fit marks and bar counts, the chord roles (jazz blues bars 4, 6, 8, 9, 12; the minor blues' ♭VI7; ♭VII–IV–I): all right, in all seven roots tried, C♭ and F♭ spelled where the chord needs them.
- **Shapes.** 62,532 dock shapes, every close triad on every string set, 12,670 upper-triad charts: each spells its chord with the stated bass, names what it leaves out, and can be held. The grips on the "standard" list (`grips.ts`) are all grips methods teach.
- **Links.** All 53 ids land on a section that exists and says what the ⓘ promises (for example keyScale → Chapter 9 "Whole steps and half steps", whose Advanced and maths parts give the pure scale and each fret's error; keyChords → Chapter 10; voicings → Chapter 18 "How the app chooses shapes"; harmonic7 → Chapter 20 "The fret misses, and the blues reaches"). No dead link; the one gap is the lore tips of RR3H16.

## The verify notes

None: there is no `<!-- verify -->` comment in `src/view/` or `snapshots/`.
