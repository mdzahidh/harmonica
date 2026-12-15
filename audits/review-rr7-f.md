# Review RR7 (fresh, correctness), pass F: the Blues view, and the neck under the map

Date: 2026-12-14. Reviewed at commit 7052cfd. Correctness only, judged by derivation against standard theory and
playing practice; no earlier review, register or log was read.

Note: while this pass ran, another session was editing `src/kb/*.md` and `src/view/tips.ts` in the working tree
(uncommitted). Findings on tips are stated against the committed text (`snapshots/tips.txt`); where the working tree
already carried a rewording, the finding says so. Nothing in `src/view/blues*.ts`, `neck*.ts`, `voicings.ts`,
`grips.ts`, `chordShapes.ts` or `theory.ts` was changed during the pass, so every sweep below holds for both.

## Method

**Read:** CLAUDE.md (*Your role*, *What counts as correct*), AUDIT.md §1–2, docs/GOALS.md §1–3; the code that makes
the statements (`bluesPanel.ts`, `bluesContext.ts`, `bluesMoves.ts`, the blues part of `theory.ts`, `neck.ts`,
`neckDock.ts`, `voicings.ts`, `grips.ts`, `chordShapes.ts`, the blues part of `main.ts`); the knowledge-base
articles of the two areas (bends, blue3, bluesBasics, bluesChords, bluesMoves, bluesScale, bluesSubs, twelveBar,
pentatonic, majorPentatonic, fit, harmonic7, fundamentals, boxes, closeTriads, inversion, voicings, keyNeck, modes);
`snapshots/tips.txt` and the blues and neck entries of `snapshots/popups.txt`.

**Swept by code** (temporary vitest files `tests/zz-rr7-f-*.test.ts`, removed; each dump checked by a separate
script with its own spelling, interval and fretboard arithmetic, not the app's):

| Sweep | Size |
|---|---|
| Blues panel, real render: 12 roots × 3 levels × (no chord, I7, IV7, V7) | 144 panels |
| Blues basics (the live article): 12 roots | 24 renders |
| Blues note panel: 12 roots × 12 notes × 3 levels | 432 panels |
| Blues triad panel: every triad of each root's map | 288 panels |
| Neck, scale view, real render: 24 keys × 3 levels × 5 boxes, 24 keys × 7 modes, 12 blues roots × 3 scales × 5 boxes | 768 states, 12,022 notes |
| Chord shapes: 24 keys × every swept chord × 5 boxes, with and without drop-3; 12 roots × I7 IV7 V7 | 8,040 cells, 11,121 shapes |
| Neck, chord view, real render (shape, triads, inversion tags, captions): the same chords, Beginner and Advanced | 1,942 states, 32,345 notes, 15,481 inversion tags |
| Close triads: 12 roots × (major, minor, °, +, sus4), against an independent enumeration | 826 triads |
| Extra chord types typed (9, 11, 13, altered, slash, sus2, 5 …): 40 types × 12 roots; "holds no triad": 16 types × 16 roots × 24 keys | 480; 6,144 |

**Looked at in the browser** (`bin/shot`, Chromium and WebKit): the Blues view in E♭ (Advanced), and in A with the
F triad clicked (Advanced).

## Summary

| ID | Severity | Finding |
|---|---|---|
| R7F1 | High | Blues view: a triad clicked on the map is named, numbered and its notes labeled by the map's spelling, not from the blues' root: "G♭ · VI in a blues in A · G♭ 6 · B♭ ♭2 · D♭ 3", "D♯m · i in a blues in E♭". 82 of 288 triads; in E♭ and A♭ nearly every triad. |
| R7F2 | High | Under the neck: "C°7 holds no triad." A °7 chord holds four diminished triads. Shown for any chord whose scale in the key is not seven notes: 885 chord × key combinations of the 6,144 tried (°7, 7♭9, 7♯9, 7♯5, maj7♯5). |
| R7F3 | High | The box at the nut in five keys (B major, B minor, C♯ minor, F♯ minor, G♯ minor) says "frets 0–4, where its home chord takes the C shape" (D, G, A): the home chord cannot take that shape there, and the neck itself draws it in another. |
| R7F4 | High | Tip: "The 'quick change': many blues go to IV in bar 2 and back to I in bar 3, before the usual four bars of I." There are no four bars of I after bar 3. (Committed text; already reworded in the uncommitted working tree.) |
| R7F5 | Medium | Blues note panel: "It fits in N of the 12 bars" contradicts the table above it for the 2, the 3 and the 6 (F♯ in A: "fits" on all three rows, then "fits in 5 of the 12 bars"). 108 panels. |
| R7F6 | Medium | Blues note panel: the ♭6 has "no job in the blues", and the 7 is "only a leading tone … in passing", while the lead panel ranks moves on both (F → F♯ over IV7, F → E over V7, G → G♯ over V7) and the 7 is V7's 3rd. 72 panels. |
| R7F7 | Medium | Two numeral systems on one Blues screen: the map says "F (VI)", "C (III)", "G (VII)"; the panel for the same chords says ♭VI, ♭III, ♭VII. All 12 roots, Intermediate and Advanced. |
| R7F8 | Medium | Blues scale on the neck in E♭, F, A♭, B♭: the added note is labeled "♯4" in its dot and "♭5" in the table beside it and in the panel. |
| R7F9 | Medium, decision | Dominant 11th and minor 13th chords get no shape in any box ("no G11 shape … fits" in all five): the grips players use (3rd left out of an 11th) are refused. |
| R7F10 | Low | A sus4 triad's inversion with the 4th in the bass is tagged "1st inversion" while the legend says "root, 3rd or 5th in the bass". 12 chords. |
| R7F11 | Low | Shape names of a few hybrid voicings contradict the position they are in: C6 87798x "G shape" in the E position, C6 x32253 "C shape" in the A position. 70 shapes, 65 of them the box's label. |
| R7F12 | Low | Widely taught movable grips are captioned "a shape that fits", not "a standard grip": the C7 form x3231x (first shape in 260 cells), m6 x3121x, the maj7 top four xx(4)(3)(2)(1). Understated, not false. |
| R7F13 | Low | Spellings players would not expect: ♯iv°7 written on the ♭5's letter (G°7 in C♯, C°7 in F♯, F°7 in B); knowledge-base facts opened in D♯ minor or D♭ major read "a blues in D♯ … D♯7, G♯7, A♯7", "F𝄪", "F♭". |
| R7F14 | Low | Wording: "2.0¢ above the 5th fret" (the fret of the 5th is fret 7); "span at most 3 frets" (a four-fret window); "♭VII → IV → I is the rock ending"; the tuned-down tip gives "heavier strings" to Hendrix too (reworded in the working tree). |
| R7F15 | Low | Open-position boxes (0–4): one string carries a third pentatonic note, a pitch the next string already has, against "two notes on every string"; the article says so only for the major pentatonic. |

## Findings

### R7F1 (High): triads in the Blues view are spelled by the map, not from the blues' root

**Where.** Blues view, any level, a triad other than the three chords clicked on the map. The panel
(`renderBluesTriad`) takes the triad's name and notes from the lattice (the Key view's spelling of the minor key's
map) and computes the numeral and the interval labels from pitch classes alone. Examples, exact text:

- Blues in A: "G♭ · G♭ major · VI in a blues in A · G♭ 6 · B♭ ♭2 · D♭ 3 · As VI7, the V of ii: bar 8 of a jazz blues".
- Blues in A: "A♭ · A♭ major · VII from A", "D♭ · III from A", "D♯m · ♭v from A".
- Blues in A: "B · II in a blues in A · B 2 · D♯ ♭5 · F♯ 6".
- Blues in E♭ (the map is D♯ minor's): "D♯m · i in a blues in E♭", "G♯ = IV", "A♯ = V", "B = ♭VI", "E = ♭II".
  The map itself (seen, Advanced) prints "B (VI)" on the triangle whose notes it labels "C♭ (♭6) · E♭ (1) · G♭ (♭3)".
- Blues in A♭ (G♯ minor's map): "G♯m · i in a blues in A♭", "D♯ = V", "C♯ = IV".

**Why it is wrong.** A numeral and an interval name are counted by letter. From A, the VI is on the sixth letter,
F♯; G♭ is a diminished 7th above A (𝄫VII), and D♭ a diminished 4th, not a 3. G♭ major is not "the V of ii": the V
of Bm is F♯ (F♯ A♯ C♯, leading tone A♯ → B). In "B · D♯ ♭5", D♯ is the ♯4 of A (the 3rd of B, leading tone to E),
not a ♭5 (E♭). In a blues in E♭, D♯ is not "1", and the i chord is E♭m (E♭ G♭ B♭). The pitches are right on the
guitar; the names contradict each other and the notes printed on the same map, which are spelled from the root.

**Should be.** Spell a clicked triad from the blues' root, as the notes on the map are (F♯ as VI, C♯ as III, G♯ as
VII in A; E♭m as i in E♭; C♭ as ♭VI in E♭), and name each chord tone by its letter (the 3rd of II is ♯4).

**How many.** 82 of 288 triad panels have a name whose letter does not match the numeral shown (4 per root in ten
roots; 21 of 24 in E♭ and in A♭); 32 of them carry role text. In the 144 panels that list tones, 98 of 432 tones
(44 panels) are labeled against their letter. **Evidence:** run through the app's functions (the panel rendered
with the arguments `main.ts` passes), and seen (E♭, Advanced).

### R7F2 (High): "holds no triad" for chords that hold triads

**Where.** Neck under the map, a chord shown with Triads on (Intermediate, Advanced). Exact text: "C°7 holds no
triad." (C major); "F°7 holds no triad." (B major, the swept ♯iv°7).

**Why it is wrong.** C°7 = C E♭ G♭ B𝄫 holds C° (C E♭ G♭), E♭°, G♭° and A°: a diminished triad on every one of its
notes. The line appears whenever the chord's scale in the key is not a seven-note scale, so no triads are stacked
(`triadsOver` returns none) and the chord is not itself three notes. The same happens for C♯7♭9 in C (holds C♯
and E♯°), C♯7♯9 (holds C♯), E7♯5 (holds E+) and Emaj7♯5 (holds E+ and G♯). In keys where the scale is found the app
itself lists them (B°7 in C: "B°, D°"; E7♯9 in A minor: "E, G♯°").

**Should be.** List the triads found among the chord's own notes (stacked 3rds from each chord tone), whatever the
scale; say "holds no triad" only when that is true (7sus4, 7♭5).

**How many.** Of 16 chord types × 16 roots × 24 keys read (6,144), 885 show the false line: °7 199, 7♭9 122, 7♯9
146, 7♯5 236, maj7♯5 182 (7♭5, 384, is true and not counted). One in the standard sweep (F°7 in B major).
**Evidence:** run through the app's functions, and the caption seen in the real render (C°7 in C major, F°7 in B major).

### R7F3 (High): the open-position box is named for a shape the home chord cannot take there

**Where.** Neck, scale view, the box nearest the nut, its tooltip and accessible name. Exact text: "The C box of B
major, frets 0–4, where its home chord takes the C shape: box 3, numbered from the E box (root on the 6th string)".

**Why it is wrong.** B in its C shape is x-14-13-11-12-11 (root on the 5th string at fret 14, the shape reaching
down the neck). Twelve frets lower it would need fret −1. In frets 0–4 the B chord is x24442, the A shape, and the
neck says so itself when the chord is shown: "B in its A shape, in the C box (3), frets 0 to 4". The same in:

| Key | Box at 0–4 | Home chord there | Its real shape |
|---|---|---|---|
| B major | C (3) | x24442 | A |
| B minor | C (3) | x24432 | A |
| C♯ minor | D (2) | x42120 | C |
| F♯ minor | G (5) | 244222 | E |
| G♯ minor | A (4) | 42110x | G |

In these keys the 0–4 box also lies one fret from the next box (B major: C box 0–4, A box 1–5), while the true C
box of B major, frets 11–14, is inside the 15 frets drawn and is never offered. The scale notes in the box are
right; the name and its reason are not.

**Should be.** Either place such a box where its shape lies (B major's C box at 11–14) or call the nut position
what it is (the open position) and drop "where its home chord takes the C shape" there.

**How many.** 5 of the 120 boxes, in 5 of the 24 keys; in the other 115 the home chord's shape lies inside its box
(checked against the shapes' fret templates). The same positions in the Blues view (roots C♯, F♯, A♭, B); in A♭ the box numbered 4 there starts on the 6th
string with ♭7 and 1, box 5's notes, since box 4's lowest note would lie behind the nut.
**Evidence:** run through the app's functions (real render and `boxShapes`), derived on the fretboard.

### R7F4 (High): the quick-change tip misstates the form

**Where.** Tips, all three levels (`snapshots/tips.txt`): "The 'quick change': many blues go to IV in bar 2 and
back to I in bar 3, before the usual four bars of I."

**Why it is wrong.** A quick-change blues is I IV I I | IV IV I I | V IV I V: bar 2 replaces the second of the
first four bars. After bar 3 comes one bar of I, then IV in bar 5. As written, the tip puts four more bars of I
after bar 3, which no 12-bar form has. The panel and the twelveBar and bluesMoves articles state it rightly ("goes to IV in
bar 2 and back in bar 3").

**Should be.** "…go to IV in bar 2 and back to I for bars 3 and 4." The uncommitted working tree already reads so.
**How many:** one tip, three levels. **Evidence:** seen in the text snapshot.

### R7F5 (Medium): "fits in N of the 12 bars" disagrees with the table above it

**Where.** Blues note panel, every level. F♯ in a blues in A: table "A7 · 6 · fits: the 13th, a color tone", "D7 ·
3 · fits", "E7 · 2 · fits", then "It fits in 5 of the 12 bars." B: "fits" on all three rows, then "9 of the 12";
C♯: fits A7 and E7 (13th), "7 of the 12".

**Derivation.** The form is I ×7, IV ×3, V ×2. F♯ over A7 is the 13th (7 bars), over D7 the 3rd (3), over E7 the
9th (2): by the table, 12 bars. The count uses only harmonics 1, 3, 5, 7, 9 and leaves the 13th out (3 + 2 = 5).

**Should be.** One rule in both places: count the 13th ("fits in all 12 bars"), or mark it apart in the table
("color: the 13th") and say "fits in 5, colors 7". **How many:** the 2, 3 and 6 of each root: 3 × 12 × 3 levels =
108 panels. **Evidence:** run through the app's functions.

### R7F6 (Medium): the ♭6 and the 7 are denied the jobs the lead panel gives them

**Where.** Blues note panel. F in A: "♭6 from A: no job in the blues. It is in neither pentatonic and fits none of
the three chords." G♯ in A: "the major 7th · It rubs against I7's ♭7: only a leading tone into the root, in
passing."

**Why it misleads.** The same view's lead panel says, at every level, "Each chord has its own blue 3rd: C → C♯ over
A7, F → F♯ over D7, G → G♯ over E7", ranks "slide F → F♯ … D7's own blue-third move" (4th over IV7) and "slide F → E
… the turnaround cliché of bar 12" (4th over V7), and ranks "curl G → G♯ … E7's own blue 3rd" first over V7. F is
D7's ♭3, the note the app elsewhere marks "the blue note"; G♯ is E7's 3rd, a chord tone to land on over the V (the
panel's own table says "E7 · 3 · fits"). The text written for the ♭6 ("a passing note that falls to the 5") is
never shown, because the panel stops early.

**Should be.** ♭6: "IV7's blue 3rd, slid to its 3 (F → F♯ over D7); and a half step above V7's root". 7: "V7's 3rd:
land on it over the V; over I7 it rubs, a passing leading tone." **How many:** 2 notes × 12 roots × 3 levels = 72
panels. **Evidence:** run through the app's functions.

### R7F7 (Medium): two numeral conventions on one Blues screen

**Where.** Blues view, Intermediate and Advanced, every root. The map's triangles keep the minor key's numerals:
"F (VI)", "C (III)", "G (VII)", "Dm (iv)", "Em (v)" in A (seen). The panel for the same chords: "♭VI in a blues in
A", "♭III", "♭VII".

**Why it misleads.** Both are real conventions: III VI VII counted in the minor scale (classical), ♭III ♭VI ♭VII
counted against the major scale (jazz, rock, blues teaching). On one screen they read as two different chords, and
the Blues view's own rule is the second ("1 ♭3 4 5 ♭7 from the root"; the notes beside those triangles read "C
(♭3)", "F (♭6)").

**Should be.** One system in the Blues view: ♭III, ♭VI, ♭VII on the map as in the panel. **How many:** 3 major
triads on each of 12 maps (and the faded repeats). **Evidence:** seen, and derived from `mapView.ts` (the triangle
text is the Key view's numeral).

### R7F8 (Medium): the blue 5th is "♯4" on the neck and "♭5" beside it

**Where.** Blues view, neck, "blues scale", roots E♭, F, A♭, B♭. E♭: the table reads "Note E♭ G♭ A♭ A B♭ D♭ ·
Interval 1 ♭3 4 ♭5 5 ♭7"; the dot for A on the neck reads "A · ♯4" (title "A: ♯4 from E♭"). The panel: "slide A♭ →
A → B♭ · 4 → ♭5 → 5".

**Derivation.** The ♭5 of E♭ is B𝄫; the app writes A (the name players write), and A is by letter the ♯4. The
table and the panel then call it ♭5 by fret, and the neck labels it by letter. One note, two interval names on one
screen. (In the other eight roots the ♭5 has a plain name and the two agree.)

**Should be.** One name: "♭5" on the dot too (the app's stated per-fret convention for the blues), or "♯4/♭5".
**How many:** 4 roots; 41 dots in the swept boxes. **Evidence:** run through the app's functions (real render).

### R7F9 (Medium, decision): 11th and minor 13th chords have no shape anywhere on the neck

**Where.** Neck, chord typed. G11 in C major: all five boxes dimmed, "No G11 shape with G in the bass fits the …
box". Of 12 roots: 11 has no shape in any box for 10; m13 for 12; 7♯9♭13 for 9; maj13 and 13♭9 for 3 each.

**Why it matters.** The app keeps every chord tone but the 5th. A guitarist does not: over a dominant 11th the 3rd
is left out, because it rubs a half step under the 11 (G11 as 3x321x or 353533, F/G), and a m13 is played 1 ♭3 ♭7
13 (Gm13 3x335x). "No shape fits" is true of the app's rule and false of the instrument.

**Decision.** Which tones may be left out: the commonest practice is no 3rd in a dominant 11th (it is then the
9sus4 / 7sus4 grip, which the app does show: G9sus4 353535), and no 9 or 11 in a 13th. If the app keeps its rule,
the box should say why ("the app keeps the 3rd; players leave it out: see G9sus4"). **Evidence:** run through the
app's functions (`boxShapes` over C major's five boxes).

### R7F10 (Low): "1st inversion" of a sus4 triad

Neck, Advanced, Triads on a sus4 chord. Gsus4 with C lowest is tagged "1st" ("1st inversion: C D G from the bass"),
and the legend reads "R, 1st, 2nd: the triad's inversion (root, 3rd or 5th in the bass)". The bass is the 4th;
the set C D G is as readily Csus2. Say "4th in the bass" for a sus chord, or tag only R there. 12 sus4 chords in
the sweep. Evidence: real render.

### R7F11 (Low): shape names of hybrid voicings against their position

Named by which way the other notes lie from a lone root, some voicings get the neighbor's letter: C6 87798x is
labeled "G shape" though it sits in frets 7–9, C's E position (E shape 8-10-10-9-8-8; G shape 8-7-5-5-5-8), in C
major's E box; C6 x32253 "C shape" in the A position; F♯°7 x-9-10-8-10-x "A shape" in the C position. 70 of 5,786
named shapes, 65 of them the label on the box's button. A CAGED letter for such a voicing is a judgment call; when
the name disagrees with the box it is in, the box's own letter is the safer one. Evidence: run through the app's
functions, positions derived independently.

### R7F12 (Low): standard movable grips captioned "a shape that fits"

The caption under the neck calls x-10-9-10-8-x (G7, the C7 form x3231x moved) "a shape that fits"; it is one of the
first movable 7th grips taught, and the first shape offered in 260 of the swept cells. Likewise m6 x3121x (Cm6),
the maj7 top four xx-10-9-8-7 (its open form xx3210 is "a standard grip"), and the C-form major barre x87565. The
caption understates; nothing false is said. Evidence: run through the app's functions.

### R7F13 (Low): spellings players would not expect

- Blues substitutes: "G°7 → C♯7 (♯iv°7 → I7) … the bass climbs F♯ → G → G♯" (♯iv of C♯ is F𝄪; G is its ♭5 letter);
  "C°7 (♯iv°7)" in F♯, "F°7 (♯iv°7)" in B. The practical name is the usual chart spelling; the numeral and the
  name then sit on different letters. A convention: either is defensible, and the app could say "written G°7".
- Knowledge-base facts read in the Key view of D♯ minor, G♯ minor or D♭ major: "Take F♯ in a blues in D♯: over
  D♯7 … over A♯7", "In D♯ it lives between F♯ and F𝄪", "Take F♭ in a blues in D♭". The Blues view itself names
  these roots E♭, A♭ and C♯. Seen in `snapshots/popups.txt`.

### R7F14 (Low): wording

- fundamentals article: "3/2 = 702.0¢, 2.0¢ above the 5th fret". On a guitar the 5th fret is the perfect 4th;
  "2.0¢ above the fret of the 5th (fret 7)".
- voicings article: "the fretted notes span at most 3 frets" means a four-fret window (one finger per fret); say
  "lie within four frets".
- Blues triad panel and bluesChords article: "♭VII → IV → I is the rock ending": a common rock cadence (the double
  plagal), not "the" ending.
- Tip (committed text): "Stevie Ray Vaughan and Jimi Hendrix often tuned down a half step, to E♭: heavier strings,
  easier bends, a darker tone." Heavy strings were Vaughan's (.013 sets); Hendrix played light ones. Reworded in
  the working tree.

### R7F15 (Low): open-position pentatonic boxes carry a third note on one string

Blues view, minor pentatonic, roots C♯, E, F♯, A♭, B, box at frets 0–4: one string shows three notes, the third a
pitch the next open string already has (E blues, box 1: G string 0, 2, 4, the B at fret 4 beside the open B
string). The usual open box 1 of E minor pentatonic is 0-3, 0-2, 0-2, 0-2, 0-3, 0-3. The majorPentatonic article
says so for the major pentatonic ("the box at the nut takes one more on one string"); nothing says so for the
minor, whose tooltip reads "the same as minor pentatonic box 1". Evidence: real render, 5 roots.

### Outside this slice, seen in passing (for the pass that owns it)

- Under the neck, E7♯9 in A minor: "its scale, E F𝄪 G♯ A B C D, is the A minor scale with the chord's G♯ and F𝄪":
  the ♯9 has replaced F, so the set has no ♭9 or 9 and is no scale players name (E Phrygian dominant with the ♯9
  added, or the altered or half–whole scale, is what is taught).

## Checked and sound

- **The 12-bar form, the chords and numerals.** I I I I | IV IV I I | V IV I V in 12 roots; 36 chords, 144 chord
  tones spelled by letter (C♯ E♯ G♯ B; A♭ C E♭ G♭; G♯ B♯ D♯ F♯); guide tones "a tritone apart" (36).
- **The five moves** in 12 roots (60): guide-tone voice leading recomputed (I → IV both fall a half step, IV → I
  both rise, I → V both rise, V → IV both fall a whole step, V → I leading tone up and 7th down), common tones,
  bars (4 → 5; 6 → 7 and 10 → 11; 8 → 9 and 11 → 12; 9 → 10; 12 → 1), names (V7 of IV, plagal, retrogression,
  dominant resolution), and the Beginner wordings.
- **The five substitutes** in 12 roots (60): ♭II7 shares V7's tritone; ♯iv°7 in bar 6 with the bass IV → ♯IV → 5;
  v7 → I7 as the ii–V of IV in bar 4; ♭VI7 a half step above V7; ii7 → V7 in bar 9.
- **Scales.** Minor pentatonic as the three roots and their ♭7s, with the 5ths of I and IV and none of the 3rds;
  major pentatonic as the 3rds of I and IV and all three 5ths, sharing two notes with the minor (8 together, 9
  with the ♭5); the blues scale; all spelled right in 12 roots (flat roots keep C♭, F♭, G♭ where the letter
  needs them; the ♭5 apart, R7F8).
- **Fit over the chord:** 3 of 5 over I, 4 of 5 over IV, 2 of 5 over V in 12 roots; each mark (✓, ~, X, and the
  harmonic numbers at Advanced) against chord tones and the 9th; the blue note named as the chord's ♭3.
- **Bends and slides:** 18 moves × 12 roots (216): start, target, size in frets, the intervals from the key and
  from the chord, the reason tags, and the 7/4 stop at 69¢ above the 6.
- **Numbers:** harmonics 4 : 5 : 6 : 7 against the frets (0, −13.7, +2.0, −31.2¢); 7/6 = 267¢, 6/5 = 316¢, 11/9 =
  347¢, 21/16 = 471¢ against 4/3 = 498¢, 16/9 = 996.1¢, 9/5 = 1017.6¢ (27¢ and 49¢ above 7/4), 19/16 2.5¢ from
  the ♭3 fret, 440-550-660-770 Hz; the comma between the pentatonic's two runs on the map (81/80).
- **Note panels** (432): interval from the root, scale membership, interval over each chord, the bend offered (its
  size and target). **Triad panels:** the role texts (♭III and ♭VII of blues rock, i7 and iv7 of the minor blues,
  ♭VI7 in bar 9 of a minor blues, ii7, v7, VI7, iii7, vi7, ♭II7, II7) and the counts against the two pentatonics.
- **Blues lore in the tips:** B.B. King's vibrato and Lucille, Albert King's upside-down guitar, the open bass
  strings per key ("In A, all three roots are open bass strings").
- **The scale panel**, 24 keys: note names (12,022 dots: pitch, spelling, degree by letter, the 1 and the home
  star), the seven modes in every key (168 tables: names, parent key, formulas, interval qualities, half steps),
  the grouping Major / Minor / Diminished and "brightest first".
- **The five boxes**, 24 keys (120): five per key, the standard CAGED positions (C major: C 0–3, A 2–6, G 4–8, E
  7–10, D 9–13), an unbroken run of the scale in each, 2 to 3 notes a string, the home chord's shape inside its
  box in 115 (R7F3 for the rest). Numbering E 1, D 2, C 3, A 4, G 5 is one common convention and is said to be
  one; in minor keys it equals the standard minor pentatonic box numbers (6th-string notes 1 ♭3, ♭3 4, 4 5, 5 ♭7,
  ♭7 1 for boxes 1 to 5, two notes a string: 55 of the 60 boxes of the 12 roots exactly, the five at the nut with
  one note more, R7F15). Major pentatonic: two notes a string in 55 of 60 boxes, one more at the nut in 5.
- **Chord shapes** (11,121 in 8,040 cells): no wrong note, no bass other than the root, no missing 3rd or 7th (the
  5th left out only of chords of four notes or more, 2,376 times), none wider than four frets, none outside its
  box, none with fingers out of order, a finger on two frets, a barre across an open or lower string, or a reach
  past one fret a finger. The 207 distinct grip patterns read one by one as a player: all can be held.
- **Standard grips offered:** 415 checks of 46 open and barre grips (C A G E D, Am Em Dm, the open 7ths, maj7s,
  m7s, 6ths and sus chords, F 133211, Bm x24432, F♯m 244222, B♭ x13331 …) across the keys that hold them: all
  offered, each first on its bass string; the 18 not shown are open grips in D♭ major, F♯ major and their relative
  minors, whose boxes start at fret 1. E-form and A-form barres for major, minor, 7 and m7: 1,100 of 1,224
  offered; the rest lie at frets 11–14, an octave above the grip shown, or give way to the open grip on the same
  string (B7 x21202 for x24242).
- **Fingerings** of the taught grips (E 2 3 1, A 1 2 3, D 1 3 2, G 3 2 4, C 3 2 1, F 1 3 4 2 1 1, B7 2 1 3 4, the
  E-, A- and D-form barres and 7ths, Gm7 3x333x with the ring finger across).
- **Triads on adjacent strings:** 826 close triads identical to an independent enumeration (every set, every
  inversion, within four frets); 15,481 inversion tags right (root, 3rd or 5th lowest; R7F10 for sus4); the triads
  inside 7th chords (maj7: I and iii; m7: i and ♭III; 7: I and iii°; ø7: i° and ♭iii; m6: i and vi°; mMaj7: i and
  ♭III+).
- **Chord-shape labels:** 5,716 of 5,786 named shapes carry the CAGED letter of the position they lie in (G7 in C
  major: G, E, D, C, A shapes in the C, A, G, E, D boxes).
- **Articles** boxes, closeTriads, inversion, voicings, keyNeck, modes: every example recomputed (355433 and
  x-10-12-12-12-10 for G; 799777 for Bm in G major's C box; C7 875556 given as its halves; W W H W W W H; the
  inversion table and interval inversion).
