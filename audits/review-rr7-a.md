# Review RR7 (fresh, correctness), pass A: knowledge-base articles avoidNote to intervals

Date: 2026-12-14

## Method

**Read**, sentence by sentence, the 27 articles of `src/kb/` from `avoidNote.md` to `intervals.md`: avoidNote,
bends, blue3, bluesBasics, bluesChords, bluesGreats, bluesLeads, bluesMoves, bluesScale, bluesSubs, boxes, cents,
chordScale, chordText, chromatic, circle, closeTriads, color, comma, fit, function, fundamentals, halfSteps,
harmonic7, harmonics, harmonicsChords, intervals. Three of them (bluesGreats, bluesLeads, harmonicsChords) are
drafts: the loader leaves a draft out of the list, the links, the search and the address, so a user never reads
them; they hold one "Coming soon" line each and make no claim. That leaves 24 articles a user can open.

Every claim was checked by derivation against standard theory (pitch classes, letter spelling, ratios and cents,
harmonic numbers, bar numbers of the 12-bar form, fingerings), not against the app's other text. Nothing in
`audits/`, the logs, the task list or the git history was read.

**Swept by code** (a temporary vitest file, removed; the app's own functions):
- the five boxes of all 24 keys (120 boxes), and the shape G takes in each of C major's boxes;
- the chord reader on 67 inputs (every symbol and note list the chordText article names, and more), and the
  lattice step of all 15 intervals in that article's table;
- the half-step moves of 19 chords (90 moves), with the name the app gives each;
- the chord scale of 32 chords in C and A minor (every example in chordScale and avoidNote), and the avoid notes
  of all 12 dominant 7ths in all 24 keys (288);
- the fit marks of the minor pentatonic over I7, IV7 and V7 for all 12 blues roots (180 marks), the bends and
  moves the app lists in A, and the five chord moves and five substitutes in A;
- the live "Blues basics" block of the bluesBasics article, rendered for 6 roots (A, E, F♯, B♭, E♭, C);
- the color ranges, bands and dot levels the color article quotes, and the ring radii the circle article quotes.

**Level markers:** none of these articles has any, and the knowledge base is not switched by level: one text for
all three levels. Nothing to check there beyond the text itself.

**Browser:** not used; every claim in this slice was settled from the text and the functions.

## Summary

| ID | Severity | Finding |
|---|---|---|
| R7A1 | High | boxes: "The A, G and D boxes … each spans five frets" is false in every minor key (there it is the G, E and C boxes), and contradicts the article's own "E box … at frets 4–8" for A minor |
| R7A2 | Medium | fit: the article says a note fits only as harmonic 1, 3, 5, 7 or 9 and that "the rule stops at 9 on purpose", but the app also tells the user the 6 "fits: the 13th, a color tone" |
| R7A3 | Medium | chromatic: the hexatonic pole "is the farthest triad that a smooth voice leading reaches" is not true: D♭ and B are reached from C the same way (every voice a half step, no note kept) and lie farther on the map |
| R7A4 | Low | bends: "Nearly every blues bend starts on a note that fits the chord badly", yet one of its three staples (♭7 → 1 over I) starts on a chord tone; 4 of the app's own 13 bends in A start on a note it marks as fitting |
| R7A5 | Low | bluesMoves: in the V7 → I7 row the "guide tone" G♯ goes to A, the root of A7, not to one of A7's guide tones; the summary's "in each the two guide tones move by half steps" holds only loosely |
| R7A6 | Low (decision) | avoidNote: the half-step rule leaves out the one avoid note it does not produce, Dorian's 13 over a ii m7, which the Berklee list includes; a convention to choose and state |
| R7A7 | Low | avoidNote: "C over G (G B D) … turns G into Gsus4" while B still sounds; with the 3rd present it is G(add11), and the article's own next paragraph says sus4 is the note played instead of the 3rd |
| R7A8 | Low | chordText: C11 is given with both the 3rd and the 11 (C E G B♭ D F), the very clash the avoidNote article describes; players leave the 3rd out, and the article says so only for C13 |
| R7A9 | Low | intervals: "R" is listed under "the classical name"; the classical name of 0 half steps is the perfect unison, P1 |
| R7A10 | Low (decision) | function: VI is filed under subdominant in a minor key while vi is tonic in a major key, with no word that sources differ |
| R7A11 | Low (decision) | bluesBasics block: in B♭ and F the note labeled ♭5 is spelled E and B (an augmented 4th by letter), not F♭ and C♭ |
| R7A12 | Low | chordScale: "A dominant 7th off the key a half step above one of its roots" does not say whose roots; the meaning is "a half step above the root of a chord it resolves to" |

## Findings

### R7A1 (High): the five-fret boxes are named wrongly for minor keys

**Where:** `boxes` article, last paragraph, shown in every key:
"**Details:** each box holds an unbroken run of the scale from the low string to the high one. The A, G and D
boxes need a one-fret stretch for that: each spans five frets."

**Why it is wrong.** The claim is true for a major key. In C major the scale's run through each position is:
C box 0–3 (4 frets), A box 2–6 (5), G box 4–8 (5), E box 7–10 (4), D box 9–13 (5). Checked by hand, string by
string, and it matches the app.

The article then says, correctly, that a minor key names its boxes by the minor chord's shapes. The boxes are the
same places as the relative major's, under other names. A minor's are C major's:

| Frets | Name in C major | Name in A minor | Frets spanned |
|---|---|---|---|
| 0–3 | C | A | 4 |
| 2–6 | A | G | 5 |
| 4–8 | G | E | 5 |
| 7–10 | E | D | 4 |
| 9–13 | D | C | 5 |

So in a minor key the five-fret boxes are the **G, E and C** boxes, and the A and D boxes span four frets. The
sentence names two boxes wrongly (A, D) and leaves out two (E, C). The article contradicts itself one paragraph
earlier: "In A minor, box 1 is the E box … at frets 4–8", which is five frets.

**How many places:** all 12 minor keys (run through the app's box function: in each, away from the open position,
the G, E and C boxes span five frets and the A and D boxes four).

**Replace with:** "In a major key the A, G and D boxes need a one-fret stretch for that and span five frets; in a
minor key, where the same boxes carry other names, it is the G, E and C boxes." Or drop the names: "Three of the
five need a one-fret stretch and span five frets."

**Evidence:** derived by hand; run through the app's functions.

### R7A2 (Medium): the fit rule in the article is not the whole rule the app applies

**Where:** `fit` article, summary and "The math": "In this app a lead note fits a chord when its fret is that of
harmonic 1, 3, 5, 7 or 9 of the chord's root", "one of three marks", and "The rule stops at 9 on purpose: every
fret lies near some higher harmonic … so a rule with no limit would let every note fit."

**Why it misleads.** The app has a fourth mark. A note nine frets above the chord's root (the 6, e.g. F♯ over A7)
is none of harmonics 1, 3, 5, 7, 9, yet the note's panel in the Blues view says of it "fits: the 13th, a color
tone", in the same green as a fit. A reader who has just learned that the rule stops at 9 on purpose is then told
that a note outside the rule fits. Within the lead section itself (the five minor pentatonic notes) the article is
right: no pentatonic note is a 6 of I, IV or V, so only three marks appear there, and the counts 3, 4 and 2 of 5
hold for all 12 roots.

**Replace with:** either add the fourth mark to the article ("the chord's 6, its 13th, is a color tone: it is not
one of the five harmonics, and players use it freely over a dominant 7th"), or have the note panel not call it
"fits".

**How many places:** one article; the mark shows for the 6 of each of the three chords in all 12 roots.

**Evidence:** derived from code (the mark rule and the note panel's wording); the counts run through the app's
functions.

### R7A3 (Medium): the hexatonic pole is not "the farthest triad a smooth voice leading reaches"

**Where:** `chromatic` article, "The hexatonic pole": "C → A♭m: no note kept, yet every voice moves only a half
step (C → B, E → E♭, G → A♭). It is the farthest triad that a smooth voice leading reaches, three P–L steps away".

**Why it is wrong.** The first sentence and "three P–L steps" are right: C →P Cm →L A♭ →P A♭m. The superlative is
not. From C E G, moving every voice a half step also gives D♭ (C → D♭, E → F, G → A♭) and B (C → B, E → D♯,
G → F♯): no note kept, three half steps in all, the same as the pole. On the map both are farther than the pole:
C → D♭ takes at least four P, L, R steps (R, L, P, L: C → Am → F → Fm → D♭). So by the article's own two measures
(half steps moved, and steps on the map) the pole is not the farthest.

**Replace with** the standard statement (Cohn): "It is the far point of its hexatonic cycle, the six triads that
P and L alone connect: three steps away, yet each voice moves only a half step, two one way and one the other."

**How many places:** one sentence.

**Evidence:** derived.

### R7A4 (Low): "nearly every" bend, against the article's own staples

**Where:** `bends` article: "Nearly every blues bend starts on a note that fits the chord badly and glides onto one
that fits. The staples over the I chord are 4 → 5 (D up to E), ♭7 → 1 (G up to A) and the ♭3 curl".

**Why.** G is the ♭7 of A7, a chord tone, and by the `fit` article harmonic 7: it fits. So one of the three
staples starts on a fitting note. Of the 13 bends and curls the app lists in A (over A7, D7 and E7), 4 start on a
note it marks as fitting (G → A over A7; B → C♯ over A7, from the 9th; D → E over D7, from the root; D → E over
E7, from the ♭7), and two more start on the 6. The summary's "most blues bends" is true (9 of 13 start on a note
that is not a fit); "nearly every" is not.

**Replace with:** "Most blues bends start …", as the summary has it.

**Evidence:** run through the app's functions.

### R7A5 (Low): the V7 → I7 row does not land on a guide tone

**Where:** `bluesMoves` article, table row "E7 → A7 | 12 → 1 | G♯ → A, D → C♯", and the summary "in each the two
guide tones (3 and ♭7) move by half steps".

**Why.** A7's guide tones are C♯ and G. D → C♯ arrives on one; G♯ → A arrives on the root. The text below the
table gives both readings ("Blues players just as often let G♯ fall to G, A7's ♭7"), so nothing false is said, but
the article's own claim that the two guide tones "played alone … make the whole progression audible" needs the
G♯ → G reading: A and C♯ alone are an A major third, not A7. The other four rows are guide tone to guide tone.

**Replace with:** the row as "G♯ → G (or up to A, the root), D → C♯".

**Evidence:** derived; the app's move list has the same voices.

### R7A6 (Low, decision): Dorian's 13

**Where:** `avoidNote` article, summary: "An avoid note is a scale note a half step above a chord tone".

**Why.** That rule gives the list taught in chord-scale theory for six of the seven modes (Ionian 4; Phrygian ♭2
and ♭6; Lydian none; Mixolydian 4; Aeolian ♭6; Locrian ♭2). The Berklee list has one more: the 13 of Dorian over a
ii m7 (B over Dm7 in C), a whole step above the 5th, avoided because with the chord's ♭3 it makes the tritone of
the V7 that follows. Other standard sources (Levine) treat it as an available tension, the color of Dorian. The
app marks it as a plain tension (Dm7 in C: 13 not avoided). Either choice is defensible; the article does not say
a choice was made.

**Commonest form:** the half-step rule as the definition, with one line that some teaching also avoids the 13 on
a ii m7 heading to V.

**Evidence:** run through the app's functions; derived.

### R7A7 (Low): "turns G into Gsus4" with the 3rd still there

**Where:** `avoidNote` article, first paragraph: "C over G (G B D) sits on B, the 3rd, and turns G into Gsus4."

**Why.** Gsus4 is G C D: the 4th in place of the 3rd. C held over G B D is G(add11), with the B–C clash the
sentence is describing. The article's third paragraph makes exactly this distinction ("Played instead of the chord
tone, it does not rub: it makes a different chord").

**Replace with:** "… and blurs what the chord is: the ear hears a Gsus4 that has not let go of its 3rd."

**Evidence:** derived.

### R7A8 (Low): C11 with its 3rd

**Where:** `chordText` article: "C9 · Cmaj9 · Cm9 · C11 · C13: the 7th and the lower extensions come with them
(C13 leaves out the 11, Cm13 keeps it)".

**Why.** The reader gives C11 as C E G B♭ D F. As the stacked-thirds spelling that is the textbook one, but E and F
together are the avoid-note clash, and in practice the symbol C11 is played without the 3rd (C9sus4, or B♭/C). The
article notes the omission for C13 and is silent for C11.

**Replace with:** add "in practice C11 is played without its 3rd".

**Evidence:** run through the app's functions.

### R7A9 (Low): "R" as a classical interval name

**Where:** `intervals` article: "**The classical name:** a quality and a number. R is the root; P perfect …", and
the table's Interval row, which starts with R.

**Why.** R is a chord-diagram label. The classical name of the interval of 0 half steps is the perfect unison, P1
(the octave is P8).

**Replace with:** "P1 (the unison: the root itself, written R)".

**Evidence:** seen in the text.

### R7A10 (Low, decision): VI in a minor key

**Where:** `function` article: "Tonic chords (I, vi, iii)" in major; in minor "tonic i and III, subdominant iv, VI
and ii°".

**Why.** Both readings of VI are standard. Riemann's own system gives it two names: the parallel of the
subdominant (in A minor, F from Dm) and the tonic's leading-tone change (F from Am, one note moved). Classical
textbooks use VI as a tonic substitute in the deceptive cadence V → VI; jazz and pop teaching files ♭VI under
"subdominant minor". The article names Riemann as the source and gives one reading as fact, the opposite of the
one it gives the same degree in major.

**Commonest form:** keep subdominant, and add "VI also stands in for i (the deceptive cadence V → VI)".

**Evidence:** seen in the text; derived.

### R7A11 (Low, decision): the ♭5 spelled as a natural

**Where:** the live block in the `bluesBasics` article, the fret ruler and the blues scale. In B♭: "♭5 E"; in F
the scale reads F A♭ B♭ B C E♭; in E♭ "♭5 A"; in A♭ the ♭5 is D.

**Why.** By letter, E above B♭ is an augmented 4th (♯4); the ♭5 is F♭. In F it is C♭. The label says ♭5 and the
name is the ♯4's. In E♭ and A♭ the strict ♭5 is a double flat (B𝄫, E𝄫), and the plain name is the sensible one.
In B♭ and F, printed blues scales are found both ways (E and F♭, B and C♭); the natural is common in method books.

**Commonest form:** the plain name is what players read; if it is kept, the label could be "♭5 / ♯4" in those keys.

**How many places:** 4 of 12 roots (B♭, F, E♭, A♭).

**Evidence:** run through the app's functions.

### R7A12 (Low): an unclear sentence about the tritone substitute's scale

**Where:** `chordScale` article: "A dominant 7th off the key a half step above one of its roots takes Lydian
dominant".

**Why.** "Its roots" has no clear owner. What the app does (checked for D♭7, E♭7, G♭7 and A♭7 in C, each Lydian
dominant) is: a dominant 7th from outside the key whose root is a half step above the root of the chord it
resolves to.

**Evidence:** run through the app's functions.

## Checked and sound

- **Cents and ratios** (cents, comma, circle, blue3, bluesScale, fundamentals, harmonic7, harmonics, fit, bends,
  avoidNote, chordText): 41 numbers recomputed, all right to the digit shown. Among them 3/2 = 702.0, 4/3 = 498.0,
  5/4 = 386.3, 6/5 = 315.6, 7/4 = 968.8, 81/80 = 21.5, 3¹²/2¹⁹ = 23.5, 7/6 = 267, 11/9 = 347, 21/16 = 471,
  16/9 = 996.1, 9/5 = 1017.6, 32/15 = 1312, 19/16 = 297.5 (2.5 from the fret), 128/125 = 41; the gaps 14, 2 and 31
  against the frets; 27 and 49 between 7/4 and the two Gs on the map; the 69-cent bend from the 6 to 7/4;
  harmonics 4 : 5 : 6 : 7 of 110 Hz.
- **Lattice steps** (chordText table): all 15 intervals, ratio against (a, b), and against the app's own
  placement: 15 of 15 agree. The comma examples (the two Es, the two Ds 9/8 and 10/9, the two Fs 4/3 and 27/20)
  derive as written.
- **Circle geometry:** a + 4b fifths per lattice point; the straight-line condition 1/R_out + 1/R_in =
  2·cos 15°/R follows from three points on rays 15° apart; R_out = 1.6 R is what the app uses.
- **Chord reader** (chordText): 67 inputs, every symbol in the article read as the article says, including
  C13 without the 11 and Cm13 with it, the slash rules (C/E; a bass outside the chord is added), and note lists
  in inversion (E G C is C/E).
- **The 12-bar blues** (bluesMoves, bluesSubs, bluesChords, bluesScale, fundamentals): the five chord moves with
  their bar numbers and both guide-tone voices each (10 voices), the quick change, the five substitutes and the
  ten rows of the "other chords" table, each chord spelled and its bar and job checked against the standard blues
  and jazz-blues forms. The pentatonic as three roots and their ♭7s; the blues scale 1 ♭3 4 ♭5 5 ♭7.
- **Fit counts:** 3, 4 and 2 of 5 over I7, IV7 and V7 for all 12 roots (180 marks). The fit rule is labeled as
  the app's own, and the harmonic-series account of the dominant 7th is given as "one explanation" in every
  article that uses it (5 articles).
- **Blues basics block,** 6 roots: the 3rd-harmonic chain, the three chords' tones, the cents row, both
  pentatonics and what each holds and lacks of the chords, the major pentatonic's three borrowed notes. All right
  apart from R7A11.
- **Chord scales** (chordScale, avoidNote): all 12 named examples give the scale the article names (D Dorian and
  D Phrygian; E Phrygian dominant; A Mixolydian ♭13; B♭ Lydian and Lydian dominant; E♭ Lydian; G Dorian;
  A♭ Lydian; F Dorian; D♭ Lydian dominant), each checked note by note. The second convention (E♭ Ionian,
  G Phrygian) is named as a convention and is right. Over 288 dominant 7ths in 24 keys the only avoid note ever
  marked is the 11, never the ♭9 or ♭13, as the article says (146 have the 11; 142 take Lydian dominant, which has
  none).
- **Boxes:** the C major fret ranges, the A minor E box at 4–8, the numbering from the E box in CAGED order and
  its match with the minor pentatonic's box numbers, the root strings of the five shapes, G as its D shape in C's
  G box and its C shape in the E box, xx3211 as the top of the E shape, and the open-position rule in all 24 keys.
- **Half-step moves:** G7's seven moves and their names as in the table; the eight named kinds, each example
  checked by pitch class; the rare examples (Cmaj7 → Em6, Dm7 → D♭+maj7); Dm7 → F7 as F6 → F7; the °7 as a hub of
  four dominant 7ths. Of 90 moves over 19 chords the app names 66, so "most" holds. Douthett and Steinbach, and
  Childs, both 1998: "the late 1990s" is right.
- **Chromatic moves:** 3 triads keep two notes, 9 keep one, 11 keep none (counted); the four chromatic mediants
  and their two-step paths; the slide; P–L–P to the pole; the Neapolitan's and the German sixth's voice leading.
- **Function:** the three functions in major, Riemann as the source, the subtonic VII and the Aeolian cadence.
- **Intervals, close triads, harmonics:** the interval and formula table (12 columns), the ♭/m and ♭/d pairing,
  the three inversions and four string sets, the harmonic table (4 rows), overtone numbering.
- **Color:** four modes; TD₁₂ on [0, 12] with bands at 5.5 and 7.5, VL on [0, 6], no dots up to VL 2; tonal
  distance called the app's own measure.
