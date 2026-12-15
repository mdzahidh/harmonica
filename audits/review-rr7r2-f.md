# Review RR7.1 (fresh, second round), pass F: the Blues view and the neck dock

Date: 2026-12-15 · commit 60deeb9 (branch `key-story`) · read-only review, nothing changed in the code.

Slice: (1) the Blues view in all 12 roots at the three levels; (2) the neck under the map in the Key view and the
Blues view: scales and modes, the five boxes, chord shapes and grips, triads, fingers, interval labels, the lines of
text under the neck.

## Method

- Read first: `docs/MUSICIAN_BRIEF.md`, `AGENTS.md` (Your role), `docs/GOALS.md`, CLAUDE.md (*Your role*, *What counts
  as correct*), `AUDIT.md` §1–2, the decisions table of `docs/TASKS.md`. Not read: `audits/` (earlier reviews, the
  register), the feedback, batch and nightly logs, `ERRATA.md`, git messages.
- Evidence is of two kinds, and each finding says which: **run** (the app's own pure functions called from scratch
  scripts outside the repo, the way `neckDock.ts` and `bluesPanel.ts` call them) and **code** (read from the source).
  Nothing was seen in a browser: this pass did not run the app, `bin/ui-check` or `bin/shot`.
- Judged by derivation in standard tuning (E A D G B E = MIDI 40 45 50 55 59 64): every fret recomputed to its pitch,
  every fingering held against what a hand does and what chord charts and methods give; CAGED names by where a shape's
  root and its other notes lie; blues practice as it is played and taught. The app's comments and tests were not used
  as evidence.
- Sweeps run:
  - `boxes()` in all 24 keys; the notes drawn per string (the dock's own rule, with `playedTwice`) for the major and
    natural minor scales, both pentatonics and the blues scale, in every box of every root: checked for a missing
    note, a pitch drawn twice, and the count per string.
  - `boxShapes()` + `fingersFor()` + `shapeOf()` (with the box's preferred name, as the dock passes it) for 39 chord
    types × 12 roots × 24 keys × 5 boxes (56 160 boxes): every distinct movable shape (160) and every open-string
    shape (236) read one by one for spelling and playability.
  - The diatonic triads and 7th chords of all 24 keys (and V, V7 in minor) in every box; the three blues chords of
    all 12 roots in every box.
  - About 110 chart grips (open chords, barre forms, shells, common jazz grips) put to `fingersFor()` and looked for
    among the shapes offered anywhere.
  - `blues()`, `bluesMoves()`, `practiceMoves()`, `noteInBlues()`, `chordInBlues()`, `bluesTriadNames()`,
    `bluesChordScale()`, `fitOver()`/`markOver()` in all 12 roots; the panel, legend and tip strings of
    `bluesPanel.ts`, `bluesContext.ts`, `bluesMoves.ts`, `neckDock.ts`, `neck.ts`, `chordShapes.ts` and the Blues
    part of `main.ts`; the knowledge-base articles those screens open (`fit`, `harmonic7`, `fundamentals`,
    `pentatonic`, `majorPentatonic`, `bluesScale`, `blue3`, `bends`, `twelveBar`, `bluesMoves`, `bluesSubs`,
    `bluesChords`, `boxes`, `keyNeck`, `voicings`, `closeTriads`), every number recomputed.

Counts: **3 High, 5 Medium, 9 Low.**

---

## Findings

### RR2F1 · High · A grip is named by the box it sits in, not by its form: E-form and A-form grips labeled "G shape" and "C shape"

**Where.** The small line under each box's name with a chord on the neck ("G shape"), its tooltip and aria label
("F♯m7 in its G shape, in A major's A box …"). Key view and Blues view, every key, Intermediate and Advanced (some
cases at Beginner too). Evidence: run (`shapeOf(v, root, minor, chordShapeIn(box, root, minor))`, the dock's call).

**What is shown.** Among the diatonic 7th chords of the 24 keys alone, 200 offered shapes carry another form's name,
134 of them the first shape the box draws. Examples (first shape shown unless noted):

| Key / view | Chord | Grip | Shown as | It is |
|---|---|---|---|---|
| A major, A box 0–4 (also D major, E major, C♯ minor) | F♯m7 (vi7) | 242222 | G shape | the E-form m7 barre |
| B major, C box 0–4 (its own tonic) · F♯ major, E box 1–4 | Bmaj7 | x24342 | C shape | the A-form maj7 barre |
| Blues in A, G box 2–6 · D minor, C box 2–6 | A7 (I7 / V7) | 5x565x | G shape | the E-form 7 (and the next box up calls the same grip "E shape") |
| C major, A box 2–6 | Am7 (vi7) | 5x555x | G shape | E form; "E shape" in the G box beside it |
| C major, E box 7–10 | Dm7 (ii7) | 10-x-10-10-10-x | G shape | E form; "E shape" in the D box |
| C major, C box 0–3 | Bm7♭5 | x2323x | C shape | A form; "A shape" in the A box |
| C major, G box 4–8 | Bm7♭5 | 7877xx | G shape | E form; "E shape" in the E box |
| C major, E box 7–10 | G9 | x-10-9-10-10-x | C shape | and "A shape" in the D box |
| Blues in E, E box 0–4 (shape 2) | E7 | xx2434 | E shape | the D7 form (xx0212 two frets up); "D shape" in the next box |

In the Blues view the drop-3 dominant 7th R-x-R-(R+1)-R-x is "G shape" in one box and "E shape" in the next for one
of the three chords in every one of the 12 roots (C7 8x898x, D7 10-x-10-11-10-x, B7 7x787x …).

**Why it is wrong.** A CAGED shape is told by where the other notes lie from the root. From a root on the 6th string
the E form lies at the root's fret and above it (022100, 020100, 020000); the G form lies below it (320003: the
other notes two and three frets toward the nut). 242222: F♯ at fret 2, everything else at frets 2 and 4, so it is Em7
020000 moved up two frets, the E form; F♯m7 in the G form would be 2-0-(−1)…, below the nut. From a root on the 5th
string the A form lies at and above the root (x02220, x02120), the C form below (x32010): x24342 is Amaj7 x02120 up
two frets. No player or method calls the A-form barre B7/Bmaj7 a "C shape", or 5x555x a "G shape". The app also
contradicts itself: one grip, two names in two neighboring boxes.

**Cause (code).** `shapeOf()` reads the shape from the strings its roots are on. A 7th chord's E-form barre has roots
on the 6th and 1st strings only (the 4th string holds the ♭7), which the E and the G shape share; the A form's one
root on the 5th string is shared with C; a root on the 4th string alone with D and E. With two candidates the function
returns `prefer`, the name `chordShapeIn()` gives the box, before the rule that settles it by which way the hand
reaches from the root (which is already in the function, a few lines further down, and gives the right answer).

**Standard proposed.** With two candidate shapes, decide first by where the grip's other notes lie from its lowest
root (at or above: E / A / D; below: G / C / E's top); use the box's name only when that still ties (xxx556, the notes
both shapes share). A test over the diatonic 7ths of all 24 keys: a grip that is a transposition of an open E, A or D
form is never named G or C, and one grip never has two names in one key.

**Requirement.** NECK-2 ("each box names the shape of the chord drawn in it, as guitarists name it").

---

### RR2F2 · High · The open Csus4 and Gsus4 every chart gives are refused; the box says no shape fits

**Where.** Typed `Csus4`, `Gsus4` (and the sus4 row of a chord's panel), Key view, every level. Evidence: run.

**What is shown.**
- C major, Csus4: the C box (0–3) is dimmed, "No Csus4 shape with C in the bass fits the C box (frets 0–3)". Shapes
  are offered only as barre forms at frets 3 and 8 (x35563, 8-10-10-10-8-8) and the D form at 10.
- G major, Gsus4 (the home chord's own sus4): the G box (0–4) is dimmed, no shape. G major, Csus4: no shape in three
  of five boxes, the nut included.

**Derivation.** x33011 = C F G C F (A3 C, D3 F, G0 G, B1 C, e1 F): Csus4, three fingers and a two-string index bar,
the Csus4 of every chord chart. 3x0013 / 330013 = G (C) D G C G: Gsus4, likewise standard. `fingersFor()` accepts all
of them (x33011 → – 3 4 – 1 1; 330013 → 2 3 – – 1 4), so the hand is not the reason.

**Cause (code).** `misvoiced()` counts any added note directly above the bass as badly voiced (the rule that prefers
Esus4 022200 to 002200), and `boxShapes()` drops a "misvoiced" shape unless it is on the list of taught grips. In
x33011 and 330013 the 4th is the note above the bass, and neither grip is on the list. The rule is sound for a 9 or a
13; for a sus4 the 4th over the root on the next string is how the chord is normally fingered at the nut.

**Standard proposed.** Offer x33011 for Csus4 and 3x0013 (or 330013) for Gsus4 first in the box at the nut, as
standard grips; exempt the suspended 4th (and 2nd) from the "not right above the bass" rule, or add the grips to the
taught list. Test: Csus4 in C major's C box, Gsus4 in G major's G box.

**Requirement.** VOIC-2 ("where a standard open or barre shape exists, it is offered, and first"); AUDIT §2 "a
standard one refused".

---

### RR2F3 · High · The A-form 6th chord (x35555) is on the app's own list of standard grips and can never be drawn

**Where.** Any major 6th chord away from the nut: C6, D6, B♭6 … (typed, or from the chord types), Key view and Blues
view, every level. Evidence: run.

**What is shown.** C6 in C major's A box (2–6): **x32253**, "a shape that fits", fingers – 2 1 1 4 3. D6 in the A
form's place: x54475; B♭6: x13033 at the nut. The grip players use there, x35555 (D6 x57777, B♭6 x13333), is never
offered in any key or box.

**Derivation.** x35555 = C G C E A (A3 C, D5 G, G5 C, B5 E, e5 A): C6, the A-shape barre with the ring (or little)
finger laid across the four top strings, 1 3 3 3 3; it is the movable form of the open A6 x02222, which the app does
offer. x32253 = C E A E G: the right notes, but the index across the 4th and 3rd strings at fret 2, the middle on the
5th string and the ring on the 1st string both at fret 3, and the little finger on the 2nd string at fret 5: no chart
gives it and a teacher would not.

**Cause (code).** `grips.ts` lists `[x, 0, 2, 2, 2, 2]` among the movable A forms, so `isStandard()` says yes; but
`fingersFor([x,3,5,5,5,5])` returns null (the fingering search knows only an index barre on the lowest fret, and four
notes two frets above it need four more fingers), and a shape with no fingering is discarded. The ring-finger barre
is already known to the app for other grips (Gm7 3x333x, C9 x32333) through the taught-fingers table; this form is
missing from it.

**Standard proposed.** x35555 with fingers 1 3 3 3 3 (ring barre), offered first as a standard grip; x32253 dropped or
placed after it. Test: C6 in C major's A box draws x35555; every template on the standard list has a fingering at
some fret.

**Requirement.** VOIC-2, VOIC-1; AUDIT §2 "a standard one refused".

---

### RR2F4 · Medium · The blues scale's boxes are not the blues-scale boxes players learn: an extra ♭5 in box 1, a missing one in boxes 2 and 4

**Where.** Blues view, the neck with **blues scale** picked, every root, Intermediate and Advanced. Evidence: run
(the dock's own rule for which notes are bold in a box).

**What is shown.** The scale's notes inside the band of the 7-note box. Blues in A:

| Box | Drawn (low E → high E) | The standard box |
|---|---|---|
| E (1), band 4–8 | 5 8 · 5 6 7 · 5 7 · 5 7 8 · **4** 5 8 · 5 8 | 5 8 · 5 6 7 · 5 7 · 5 7 8 · 5 8 · 5 8 |
| D (2), band 7–10 | 8 10 · 7 10 · 7 10 · 7 8 9 · 8 10 · 8 10 | the lower ♭5 too (6th string fret 11, or 5th string fret 6) |
| A (4), band 0–3 | 0 3 · 0 3 · 0 1 2 · 0 2 · 1 3 · 0 3 | the upper ♭5 too (2nd string fret 4) |

**Derivation.** 2nd string fret 4 = 59 + 4 = 63 = E♭4; 3rd string fret 8 = 55 + 8 = 63 = E♭4: the same pitch drawn
twice in box 1, and the first is outside the box every player knows as "box 1" (frets 5–8). In box 2 the run
C3 D3 **E♭3** E3 has no E♭ (it lies at fret 11 of the 6th string or fret 6 of the 5th, one fret outside the band); in
box 4 the upper E♭4 is at fret 4 of the 2nd string, one fret past the band. The same holds in all 12 roots (the E box
doubles the ♭5 in every root; the D and A boxes each lack one). The minor and major pentatonic boxes are right in all
12 roots (two notes a string, nothing doubled except at the nut), and so are the 7-note boxes in all 24 keys.

**Why it matters.** Box 1 of the blues scale is the first shape a blues guitarist checks; a dot at fret 4 of the 2nd
string is not in it. The band is the 7-note scale's (4–8 in A minor because of the B at the 3rd string's 4th fret);
the 6-note scale needs its own.

**Standard proposed.** The blues scale in a box = that box's minor pentatonic notes, plus each ♭5 once: on the string
where it lies between the box's 4 and 5 (box 1: 5th string and 3rd string), reaching one fret past the band where the
standard box does (box 2: 1st and 6th strings fret 11; box 4: 2nd string, one fret up). No pitch twice.

**Requirement.** NECK-1 ("each an unbroken run of the scale, in every key").

---

### RR2F5 · Medium · An 11th chord gets one strained grip in one box of five; the grip players use is filtered out (decision 24)

**Where.** Typed `C11`, `G11`, `D11`, also `C9sus4`; every level. Evidence: run.

**What is shown.** C11 in C major: four boxes dimmed ("no C11 shape … fits"), and in the E box 8-10-8-10-8-10, "a
shape that fits, without its 3rd", fingers 1 2 1 3 1 4.

**Derivation.** 8-10-8-10-8-10 = C G B♭ F G D: right notes, but three fingers each two frets above a six-string barre
(middle, ring and little on the 5th, 3rd and 1st strings), a grip seldom used and near the nut (F11 131313) barely
reachable. What players use for C11: **x3333x** (C F B♭ D: a one-finger bar, the B♭/C sound decision 24 names), also
x33333. The app can draw x3333x: it offers exactly that grip for F/G as
x-10-10-10-10-x.

**Cause (code).** `misvoiced()` rejects x3333x twice: the 11 is the note above the bass, and it lies below the ♭7. In
an 11th (sus) chord there is no 3rd for the 11 to clash under; the rule does not apply.

**Standard proposed.** x3333x (and x33333) offered for an 11th and a 9sus4 as the standard grip, first; the six-string
form after it or not at all. Decision 24 ("offer the grips players use, the 3rd left out, and say so") is then met;
today the saying is there and the grip is not.

**Requirement.** VOIC-2; contradicts decision 24's outcome.

---

### RR2F6 · Medium · `Cadd11` is drawn as Csus4: the 3rd that makes it an add chord is removed

**Where.** Typed `Cadd11`, `Dadd11`, `Aadd11`, `Eadd11` …; every level. Evidence: run and code (`partsOf`: any chord
whose formula holds "11" and "3" loses its major 3rd).

**What is shown.** Cadd11 in C major: no shape at the nut; elsewhere x35563, 8-10-10-10-8-8, x-x-10-12-13-13, each "a
standard grip, without its 3rd". Typed as `Cadd4` the same chord gets x32011 (C E G C F), with its 3rd.

**Derivation.** x35563 = C G C F G: that is Csus4, another chord. An added-note chord is defined by keeping its 3rd
(Cadd11 = C E G F); without it the symbol would be sus4. Decision 24's omission belongs to the dominant 11th (1 3 5 ♭7
9 11, where the 3rd rubs a ♭9 under the 11), not to add11. And one chord under two spellings (add4, add11) should not
get two different answers.

**Standard proposed.** The 3rd is dropped only when the chord has a 7th and an 11 (11, maj11); add11 keeps its 3rd
and is drawn as add4 is (x32011; 320013 for Gadd11).

**Requirement.** VOIC-1 ("every chord tone"), SAY/THEORY (a grip of another chord offered under this chord's name).

---

### RR2F7 · Medium · The 13th chord's everyday grip (3x345x) is on the standard list and never offered; two boxes say no G13 fits

**Where.** `G13`, `C13`, `B♭13` … typed or from the chord types; Intermediate and Advanced. Evidence: run.

**What is shown.** G13 in C major: 323030 at the nut, 353453 in the A box, x-10-12-10-12-12 in the D box; the G and E
boxes dimmed. C13 in C major: shapes in two boxes of five. 3x345x (G13), 8x8-9-10-x (C13), 6x678x (B♭13) are offered
nowhere.

**Derivation.** 3x345x = G F B E (1 ♭7 3 13): the 13th chord of jazz and blues comping, the grip most players mean
by "G13". `grips.ts` lists it as standard ("the 13 with the 5th string muted"), but a shape is built only from
adjacent strings, and the muted-5th-string exceptions (`SHELLS`) are four 7th-chord templates without this one, so
the list entry can never match anything.

**Standard proposed.** Add the 13th to the muted-5th-string grips offered from Intermediate (decision 9's set), first
in its box. Worth knowing in the same vein (Low): Cadd9 **x32033**, G **320033** and C9 **x32333** are on the standard
list and never drawn, because a box keeps one shape per bass string and x32030, 320003, x3233x win; x32033 is the
Cadd9 most players reach for.

**Requirement.** VOIC-2.

---

### RR2F8 · Medium · Fingers on the G-family open chords are not the taught ones

**Where.** The **Fingers** overlay, Key view and Blues view, every level. Evidence: run (`fingersFor`).

**What is shown.**

| Chord | Grip | Fingers shown (6th → 1st string) | Taught |
|---|---|---|---|
| Gmaj7 | 320002 | 3 1 – – – 2 | 2 1 – – – 3, or 3 2 – – – 1 |
| Gadd9 | 320203 | 3 1 – 2 – 4 | 2 1 – 3 – 4 |
| Gmaj9 | 320202 | 3 1 – 2 – 4 | 2 1 – 3 – 4 |
| G6/9 | 320200 | 3 1 – 2 – – | 2 1 – 3 – – |
| E7♭9 | 020101 | – 3 – 1 – 2 | – 2 – 1 – 3 (or 4) |

**Derivation.** Gmaj7 as shown: ring on the 6th string fret 3, index on the 5th string fret 2, and the middle finger
reaching across to the 1st string fret 2, between and under the other two. The hand's natural order (and every
method) puts the middle on the 6th string, the index on the 5th and the ring on the treble side. The cause is two
rules taken as absolute: "on one fret the lower string takes the lower finger" and "a higher finger never sits on a
lower fret". The G family breaks the second on purpose (G itself is most often taught 2 1 – – – 3; the app shows the
other common one, 3 2 – – – 4, which is fine).

**Standard proposed.** Taught fingerings for these grips in the table that already holds Dsus4 and G7♭9; or let a
finger sit one fret behind a lower-numbered one when it is three or more strings away on the treble side.

**Requirement.** VOIC-3 ("fingerings are the ones players use").

---

### RR2F9 · Low · A dimmed box still names a shape

With a chord on the neck, a box that has no shape is dimmed and its tooltip says so, but the line under its name
still reads "C shape" (code: `neckFrame` writes `${sh} shape` whether or not `none[i]` is set; e.g. Csus4 or B° in C
major's C box). Say nothing under a box that offers nothing.

### RR2F10 · Low · "It fits in 3 of the 12 bars" for the blue third

Blues note panel, the ♭3 (C in A), every root and level: the table rightly says over I7 "the blue note: rub it, or
curl it to C♯", then the line under it counts only the IV's bars: "It fits in 3 of the 12 bars." Read alone it tells
a learner the blues' most played note belongs in a quarter of the form. Same for the ♭7 over V7 (counted 7, with two
more bars as V7's blue note). Proposed: count the blue-note bars apart ("fits in 3 bars; the blue note in 7"), or
drop the count for a note that is some chord's blue note. (BLUES-2.)

### RR2F11 · Low · `fit` article: "That count is the 12-bar's tension and release"

The article opens honestly ("In this app a lead note fits …") and then states the count of fitting pentatonic notes
(3, 4, 2) as *the* form's tension and release. It is one reading, by the app's own rule; the textbook account is the
harmony's (V as the point of tension). Proposed: "one way to hear the 12-bar's tension and release". (MODEL.)

### RR2F12 · Low · Roman numerals in the Blues panel at Beginner, against the brief's wording of decision 25

At Beginner the Blues panel shows "A7 · I7", bars labeled I7 IV7 V7, rows "(I7 → IV7)", "to the IV", "up to the V".
The brief (§3) says Beginner has "no Roman numerals in the panel (decision 25)". As a teacher I would keep them:
"one, four, five" is how the blues is taught from the first lesson, and decision 25 was taken for the Key view's
minor-key degrees. Flagged so the exemption is written down rather than left as a contradiction.

### RR2F13 · Low · Blues chord panel: numerals no analyst writes, and A♯ counted as ♭2

- A chord with no job is headed by a numeral anyway: "♭v from A: no standard job in the blues", likewise ♭ii, ♭iii,
  ♭vi, ♭vii, vii, VII, ♭V (code: `chordInBlues`, `renderBluesTriad`). Decision 23 gives such chords a plain name and
  no numeral. Proposed: "E♭m: no standard job in the blues".
- VI in A (F♯ A♯ C♯): the notes line reads "A♯ ♭2". By letter A♯ over A is ♯1; the table used (`BY_LETTER`) has no
  ♯1 and falls back to the fret's flat name. Proposed: ♯1, or no number for that note.

### RR2F14 · Low · Two labels in the harmonics account

- The bend ruler prints "7/4" under the ring (6 → ♭7 over I7, 2 → ♭3 over IV7) where every sentence around it says
  "the 7th harmonic" (decision 5's wording). One name: "7th harmonic" (or "h7").
- Blues basics table, last row: "it, vs the fret" is hard to parse. Proposed: "harmonic vs fret" (the values, 0, −14,
  +2, −31 ¢, are right: 386.3 − 400, 702.0 − 700, 968.8 − 1000).

### RR2F15 · Low · Odd shapes offered as "a shape that fits"

All spell their chord; none is a grip a chart gives, and the fingers shown are a contortion: C6 87798x (2 1 1 4 3) as
the E box's first shape, ahead of the common x-x-10-9-10-8; A♭mMaj7 421003 (little finger on the 6th string, ring on
the 1st); F6/9 100011 (index on the 6th string, middle and ring on the 2nd and 1st, all at fret 1); G°7-type
3-4-2-3-2-x (2 4 1 3 1) where players mute the 5th string (3x232x). Proposed: rank a four-string grip with a clean
fingering above a five- or six-string one that needs a split hand; add the 6th-string-root °7 with the 5th string
muted to the Intermediate set.

### RR2F16 · Low · A minor chord's form is called "E shape", "A shape"

Am 577555 is "Am in its E shape", and the A minor box "where its home chord takes the E shape". Players say "Em
shape" (or "E-minor shape") for a minor chord; `boxes` explains the app's use, so this is a convention, but the
commonest form would be "Em shape" for the chord and keep "E box" for the place.

### RR2F17 · Low · Blues in C♯ rather than D♭

The root picker's C♯ gives C♯7 F♯7 G♯7 with E♯ and B♯ (all spelled correctly). Charts and players mostly write this
blues in D♭ (D♭7 G♭7 A♭7). A convention; the root names come from the locked core, so noted only.

---

## Checked and sound

**Blues view, all 12 roots.**
- The three chords and their spelling in every root (C♯: C♯ E♯ G♯ B, G♯ B♯ D♯ F♯; A♭: D♭ F A♭ C♭; F♯: C♯ E♯ G♯ B).
  The 12-bar form I I I I | IV IV I I | V IV I V, and the bars each move is rung on (4→5; 6→7, 10→11; 8→9, 11→12;
  9→10; 12→1).
- Minor pentatonic, blues scale and major pentatonic notes in every root (A♭: A♭ C♭ D♭ E♭ G♭). The ♭5 written as
  players write it where ♭5 would need F♭, C♭ or a double flat (A in E♭, B in F, D in A♭, E in B♭), still counted ♭5,
  and the article says it is a spelling convention.
- The guide-tone moves, recomputed in all roots: I7→IV7 both fall a half step; IV7→I7 both rise a half step and the
  root falls 4→3; I7→V7 both rise a half step; V7→IV7 both fall a whole step ("retrogression" is the standard term);
  V7→I7 leading tone up, 7th down, with the blues' own leading tone falling to the ♭7. Beginner's plain versions say
  the same with no listed jargon.
- Substitutes (Advanced): ♭II7 for V7 (shared tritone), ♯iv°7 in bar 6, v7–I7 into IV in bar 4, ♭VI7→V7, ii7–V7 in
  bar 9: standard jazz-blues practice, placed in the right bars, spelled plainly in every root (G°7 in C♯, E7 for ♭II7
  in E♭).
- The lead over each chord: over I7 3 of 5 fit, ♭3 the blue note, 4 rubs; over IV7 4 of 5, the key's ♭7 rubs (the
  chord's 4th); over V7 2 of 5, the ♭7 its blue note. The bends, curls and slides are ones players use, their
  intervals from the key and from the chord agree (F→F♯ is ♭6→6 in A, ♭3→3 of D7), and the ranking is said to be a
  convention in `bends`.
- The note panel's table for all 12 intervals: every "its …" interval, every fit, every bend target and every bar
  count recomputed (apart from RR2F10's wording). A note with no job says only that.
- The chord panel's jobs for ♭III, ♭VII, i, iv, ii, iii, v, vi, ♭II, II, ♭VI, VI: standard, in the right bars.
- The harmonics account is told as one explanation wherever it appears (Blues basics, `fundamentals`, `harmonic7`,
  `pentatonic`, `bluesScale`), with decision 5's sentence; blue notes are drawn and described as areas with no ratio
  at an edge. Numbers: 7/4 = 968.8 ¢, 31.2 ¢ under the fret; 5/4 13.7 ¢ under; 3/2 2.0 ¢ over; 16/9 = 996.1, 9/5 =
  1017.6 (27 and 49 ¢ above 7/4); 7/6 = 267, 11/9 = 347, 21/16 = 471, 19/16 2.5 ¢ from the ♭3 fret; the 6→♭7 bend to
  the 7th harmonic = 69 ¢. All correct.
- Under the neck: a dominant 7th's scale is its Mixolydian ("the D major scale from A"), with the plain advice that
  players mostly use the minor pentatonic and the blues scale over all three and the major pentatonic over the I; no
  avoid rings in the blues.

**The neck.**
- The five boxes in all 24 keys: names, order up the neck and frets recomputed (C major C 0–3, A 2–6, G 4–8, E 7–10,
  D 9–13; A minor A 0–3, G 2–6, E 4–8, D 7–10, C 9–13), the open position where a box would start behind the nut, and
  "played an octave up" where the home chord's shape cannot be held at the nut (B major's C box, C♯ minor's D box, F♯
  minor's G box, G♯ minor's A box, B minor's C box). Numbering E 1, D 2, C 3, A 4, G 5, said to be one common
  numbering; in a minor key it equals the minor pentatonic's box numbers (A minor box 1 at 5–8).
- The major and natural minor scale in every box of every key: complete, no pitch twice, two or three notes a
  string. Both pentatonics in every box of every root: two notes a string; the major pentatonic in the major key's
  own boxes.
- Modes: names, the note table from each mode's own root, formulas and interval qualities (Lydian ♯4 = A4, Locrian
  ♭2 ♭5), the brightest-first grouping.
- Every diatonic triad and 7th chord (and V, V7 in minor) has a shape in every box of all 24 keys (diminished triads
  aside, where the box honestly says none fits). Triads' shape names agree with the canonical CAGED shapes in every
  case (C major: G is the D shape in the G box and the C shape in the E box). Open chords come first at the nut with
  their chart fingerings (C, A, G, E, D, Am, Em, Dm, the open 7ths, B7 x21202, F 133211, the sus chords of D, A, E).
- All 160 movable and 236 open-string shapes spell their chord (bass lowest, every required tone present, omissions
  said under the neck: "without its 5th", "without its 9th and 11th"). Apart from the findings above none is
  unplayable.
- The muted-5th-string 7ths of decision 9 (3x343x, 3x443x, 3x333x with the ring-finger bar, 7x776x) from
  Intermediate only; decision 10's string set (3–1) first.
- Close triads: every inversion on every string set, recomputed for C and B° (root position 8-7-5, first inversion
  12-10-10, second 3-3-2 on 6–4; B° root position kept off the two low sets, as `closeTriads` says); inversion tags
  by the bass note; sus triads tagged by their bass, not as inversions.
- Interval labels: a chord's tones by its formula, other notes as 9, 11, 13, the scale by letter from its own root;
  the home star apart from the red 1.
- `boxes`, `keyNeck`, `voicings`, `closeTriads`: what they say of boxes, numbering, string sets and inversions holds
  (the claims about which grips are offered inherit RR2F1–RR2F3).
