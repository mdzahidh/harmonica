# Review RR7 (fresh, correctness), pass D: the chord panel at Intermediate and Advanced, all 24 keys

Date: 2026-12-14. Correctness only: every statement the chord panel makes at Intermediate and Advanced, for a
chord picked on the map or typed in the Chord box, judged by derivation (pitch classes, intervals, spelling by
letter, function in the key) against standard theory and playing practice. No earlier audit, register, log or
test was read as evidence.

## Method

**Read.** CLAUDE.md (*Your role*, *What counts as correct*), AUDIT.md §1–§2, GOALS.md §1–§3. The opening of
`snapshots/panels-advanced.txt`. All of `src/view/chordPanel.ts`, `chordRead.ts`, `transitions.ts`,
`resolutions.ts`, `halfSteps.ts`, `chordScale.ts`, `chordText.ts`, `theory.ts`, `notes.ts` (the tables of
terms and lines were read entry by entry and each derived), and the Advanced section's renderer in
`chordShapes.ts` and `panel.ts`.

**Swept by code** (temporary vitest files `tests/zz-rr7-d-*.test.ts`, removed with `bin/tidy`; nothing else
in the tree was touched):

1. *The real panel, rendered in-process*, in all 24 keys at Intermediate and Advanced: the 38 (major) or 26
   (minor) swept chords of each key, and every triangle of each key's map (720 triangles). 2,976 panels.
   Each panel's text was reduced to key-relative pitches and compared, line by line, with the same chord
   in C major or A minor: any line that differs between keys was read (this is how the key-dependent
   findings R7D2, R7D3, R7D8 and R7D14 were found).
2. *The panel's data (`readIn`, `chordScale`, `triadsOver`, `resolutions`)* for the same chords plus a typed
   sweep: 51 chord symbols (the 19 types of the app, and mMaj7, 7sus4, +7, 7♭5, maj7♯11, 7♯9, 7♯11, 7♭13,
   m11, 11, 6/9, 5, maj7♯5, add4, madd9, 9sus4, 13♭9, m13, maj13, 7♯5♯9, m7♭5, dim7, aug, 7♭9♯11, and eight
   slash chords) on 17 roots (both names of each black key) in 24 keys: about 44,000 readings,
   **289,988 rows** of "Where it goes", "What leads here", "Smoothest moves", "Chromatic moves" and "Stands
   in for", and 22,296 Advanced chord-scale sections.
   - Every row was verified mechanically by an independent derivation: each held note is in both chords,
     each moving voice's signed half steps equal the pitch difference, the total is the least possible
     (brute force), every note of the target is reached, a half-step row moves exactly one note by one
     half step onto the chord it names.
   - Every row was grouped by its term and its sentence (note names masked) with the numerals and the
     key-relative chords it is said of: 365 distinct statements, all read, each checked by derivation
     against the contexts it appears in.
   - Count claims in sentences ("two notes stay", "one note kept", "no note is shared", "none is held",
     "every voice falls a half step") were checked against the voices of the row they stand on.
   - Every numeral shown (the chord's own and each row's) was tabulated by key kind, pitch above the tonic,
     chord type and spelling, and read.
   - Every chord-scale result was tabulated by key kind, degree and chord type (mode name, derivation line,
     avoid notes, tensions), and every upper-triad result by chord type and triad.
3. *VL*: the figure shown for each of the 720 map triangles against the least total motion from home,
   computed independently.

**Browser.** Not used: every claim in this slice is text, and the in-process panel is the same renderer.

Evidence kinds below: *run* = run through the app's functions (the sweeps above), *seen* = read in the
rendered panel text, *code* = derived from the source.

## Summary

| ID | Severity | Finding |
|---|---|---|
| R7D1 | High | "I → ♭VI … the bass falls a major 3rd, **two notes stay**": one note stays (C major and A♭ major share only C). All 12 major keys. |
| R7D2 | High | In C, D, F, G and B♭ minor a chord on the raised 6th (A, Am, A7 in C minor) is numbered **♭VII / ♭vii**; in the other minor keys the same chord is ♯VI / ♯vi. ♭VII in C minor reads as B♭. Shown on map-picked chords and in rows ("V7 → ♭vii"). |
| R7D3 | High | Rows of a minor key's own V and I carry senseless numerals where the target is respelled for the player: **"V → ♭i"**, **"V → ♭iv"**, "I → ♭iv" (C♯, D♯, F♯, G♯ minor). |
| R7D4 | High | A chord typed under the other name of a key note is numbered by its letter and called outside: C♯ in D♭ major is "Outside D♭ major · **♯VII**", with rows "♯VII → IV: Home to the subdominant"; G♭ in F♯ is "♭♭II"; Fdim in F♯ is "♭i°". |
| R7D5 | High | A slash chord whose bass sits on a chord tone's letter (C7/C♯, Am/C♯) gets a chord scale that lacks one of the chord's own notes (for C7/C♯: no C), and its bass is labeled "?" (also C/A♯). |
| R7D6 | Medium | Added-6th chords are numbered "I6", "V6", "iv6" beside the figured-bass "I–vii°6–I6", where 6 means first inversion: one symbol, two meanings, in one row. |
| R7D7 | Medium | In every minor key the row iv → I (onto the Picardy chord) says "**The borrowed iv**": in a minor key iv is the key's own; the borrowed chord is the major I. |
| R7D8 | Medium | The same borrowed chord gets a different chord scale by key and spelling: ♭VI is "A♭ Lydian (borrowed from the parallel key)" in C, but "A Ionian · no scale of D♭ major fits it" in D♭ (also E♭, A♭; ♭III, ♭VII, ♭II), under a heading that says "Borrowed ♭VI". |
| R7D9 | Medium | A secondary-dominant triad the panel names "V of ii" / "V of iii" (A, B in C) gets "A Ionian · no scale of C major fits it", with G♯ as an available tension; A7 in the same key gets A Mixolydian ♭13. Triad and 7th disagree (also B and B7 in A minor; avoid notes of V and V7). |
| R7D10 | Medium | Upper-triad results are named with a bare "7" that means the major 7th: "C(7, 9, 11)" (= Cmaj11), "C6(7)", "E♭m(7)" (= E♭mMaj7). In a chord symbol 7 reads as ♭7. |
| R7D11 | Medium | A seven-note set no one teaches is shown under "Chord scale" where the key's notes and the chord's make no known scale (G7♯9 in C: "G A♯ B C D E F"), each extra note titled "an available tension". |
| R7D12 | Medium | A half-step row's label spells the moving note differently from the chord it names and from its own voice line: D♭7 → D♭7sus4 is labeled "F → F♯" above "F → G♭". |
| R7D13 | Medium | A sharp-typed outside chord shows a sharp numeral beside a flat reading: "Outside C major · ♯I" then "Neapolitan: ♭II"; "♯V" then "Borrowed ♭VI". |
| R7D14 | Medium (decision) | Chromatic rows and far map chords carry numerals no musician uses, and they change with the key: the Slide from I is "♯i" in C and "♭ii" in D♭; C♭ in C minor is "♭I", F♭ is "♭IV". |
| R7D15 | Medium | Lines written for a triad stand on rows where they are false or misleading: "The 5th rises a half step and two notes stay" on i → VImaj7 (three stay, no voice rises); "none is held" on vii°7 → i9; "no note is shared" on Cadd4 → Dm; DmMaj7 → G as "ii(maj7) → V: The ii–V". |
| R7D16 | Low | Wording: "Plagal cadence … the root is held"; "IV–♭VII–I … falling by fifths into home from a step below"; "Descending fifth" for VI–ii° (a diminished 5th); the Mixolydian cadence illustrated by the Aeolian one; others listed. |
| R7D17 | Low (decision) | Function labels stated without saying they are one school's: iii "tonic"; a minor key's III "tonic", VI "subdominant", VII "dominant". "♭vii°" for the diminished triad on the subtonic. |
| R7D18 | Low | "Close by: TD₁₂ 4.74 from C, as low as some of the key's own chords" gives the app's own measure as a reason without calling it the app's; the label is only behind the ⓘ. |
| R7D19 | Low | "On its own" numerals carry a note name for a slash chord: "Imaj7/G → vi7". |

---

## High

### R7D1. "two notes stay" for I → ♭VI: one note stays

**Where.** Any major key, Intermediate and Advanced, the ♭VI chord (A♭ in C), section "What leads here":

> C · I → ♭VI · Borrowed ♭VI · "Home to the parallel minor's ♭VI: the bass falls a major 3rd, **two notes
> stay**." · keeps C · E → E♭ (−1), G → A♭ (+1)

**Why it is wrong.** C major is C E G; A♭ major is A♭ C E♭. The pitch classes in common are {C}: one note.
E falls to E♭ and G rises to A♭. The row's own voice line says so ("keeps C"), and the panel's other row for
the same pair says "Two major chords a major 3rd apart share one note". Two notes are shared only by the L
and R relations (C–Em, C–Am), not by a chromatic mediant.

**Should say.** "…the bass falls a major 3rd, one note stays (the tonic)."

**How many.** 12 of 12 major keys. In the sweep 423 rows carry the sentence with one note held: 111 between
two triads (map-picked ♭VI included), 312 onto ♭VI7, ♭VI6, ♭VIadd9 and the like. (Onto ♭VImaj7 two notes do
stay, C and G.) Source: `transitions.ts`, the `':♭VI'` rule. **Evidence:** run, seen.

### R7D2. A chord on the raised 6th of five minor keys is numbered ♭VII / ♭vii

**Where.** C, D, F, G and B♭ minor, both levels. The A minor triad picked on the C minor map:

> Am · minor · "Outside C minor · **♭vii**" … E7 · "V7 of ♭vii → ♭vii" · Secondary dominant

and in rows of the key's own chords: G7 in C minor, "Am · V7 → ♭vii · Deceptive resolution"; Cmaj7 in C
minor, "Imaj7 → ♭vii7". A, A7, Amaj7, Am7 typed in C minor read ♭VII, ♭VII7, ♭VIImaj7, ♭vii7.

**Why it is wrong.** The app numbers a minor key against natural minor (i ii° III iv v VI VII). In C minor
VI is A♭ and VII is B♭. A is the *raised* 6th (the Dorian and melodic-minor 6th): by the app's own rule it is
♯VI / ♯vi, and that is what the same chord gets in A, E, B, F♯ and C♯ minor (F♯m in A minor: "♯vi"). ♭VII in
C minor names a chord a half step below B♭, that is B𝄫: the same fret as A, but no musician reads "♭vii in
C minor" as A minor; they read B♭ minor. The cause is in `numeralOf`: a root whose flat twin needs a double
flat or C♭/F♭ (A = B𝄫, B = C♭ in D minor) is renumbered as the flat degree. That is right for a major key's
borrowed ♭II, ♭III, ♭VI, ♭VII (A in D♭ major is ♭VI); in a minor key ♯VI → ♭VII is not a borrowed degree.

**Should say.** ♯VI / ♯vi (the app's convention, as in the other seven minor keys), or the raised-6th chord's
function where it has one (the Dorian IV's relative; ii of the relative major's dominant).

**How many.** The chord's own numeral: 5 of 12 minor keys, every chord type on that root (the map-picked
minor triad, 10 panels in the map sweep; all typed chords on A in C minor, B in D minor, D in F minor, E in
G minor, G in B♭ minor). In rows: 7 minor keys (also D♯ and G♯ minor, where the target is respelled B♯m → Cm,
E♯m → Fm and renumbered), e.g. "I → ♭vii", "IV → ♭vii", "V → ♭vii" on the key's Picardy I, Dorian IV and V.
**Evidence:** run (the cross-key comparison), seen (Am in C minor).

### R7D3. "V → ♭i", "V → ♭iv": senseless numerals on the rows of a minor key's own chords

**Where.** C♯, D♯, F♯ and G♯ minor, both levels, the key's own V picked on the map. G♯ in C♯ minor,
"Smoothest moves":

> R · Fm · **V → ♭iv** · Relative minor · "Two notes shared, same key signature…" · keeps G♯–B♯ · D♯ → F (+2)
> L · Cm · **V → ♭i** · Leading-tone exchange · … · keeps B♯–D♯ · G♯ → G (−1)

Also "I → ♭iv" on the Picardy I of C♯, D♯ and G♯ minor, and "♭iv", "♭IV" among their chromatic moves.

**Why it is wrong.** The relative minor of G♯ major is E♯ minor (E♯ G♯ B♯), the minor triad on the raised
3rd of C♯ minor: ♯iii by the app's rule, and "♯iii" is what A minor shows for the same move (E → C♯m,
"V → ♯iii"). The L move of G♯ lands on B♯ minor, on the raised 7th: ♯vii in A minor ("V → ♯vii"). The panel
renames the targets for the player (E♯m → Fm, B♯m → Cm), which is defensible for a name, and then reads the
numeral again from the new letter: F against C♯ minor's F♯ is "♭iv", C against C♯ is "♭i". A "flat one" or
"flat four" chord is not a degree of any key; the row then keeps "G♯–B♯" in a chord it calls Fm (F A♭ C),
and calls Fm G♯'s "Relative minor … same key signature".

**Should say.** The numeral of the degree the chord is on (♯iii, ♯vii), whatever name the chord is shown
under; or no numeral where none is sound (see R7D14).

**How many.** "V → ♭i": 4 minor keys; "V → ♭iv": 3; "I → ♭iv": 3; each at both levels, on map-picked chords
of the key. **Evidence:** run (cross-key comparison), seen (G♯ in C♯ minor).

### R7D4. A chord typed under the other name of a key note is "outside", with a numeral by letter

**Where.** The Chord box, any level. C♯ typed in D♭ major (the home chord's own pitches):

> C♯ · major · C♯ 1 · E♯ 3 · G♯ 5 · "**Outside D♭ major · ♯VII**" · Where it goes: "G♭ · ♯VII → IV · Tonic to
> subdominant · Home to the subdominant: the first move of I–IV–V–I." … What leads here: "A♭7 · V7 → ♯VII ·
> Authentic cadence"

G♭ typed in F♯ major: "Outside F♯ major · **♭♭II**", "♭♭II → IV · Home to the subdominant". F♯ in D♭ (its
IV): "♯III". Fdim in F♯ (its vii°): "♭i° → I". D♯ in C minor (its III): "♯II". F in D♯ minor (its II, a swept
chord): "♭III".

**Why it is wrong.** C♯ E♯ G♯ and D♭ F A♭ are the same three frets: on a guitar the chord typed is the key's
home chord. The panel says it is outside the key, numbers it "sharp seven", and in the next rows treats it
as home ("Home to the subdominant", "Authentic cadence" onto it). A numeral with a double flat, or ♯VII,
♭I, ♭IV, ♯III in a major key, names no degree a musician uses; and the header contradicts the rows under it.
The app already renames chords for the player elsewhere (its one spelling rule gives a root on a pitch of the
key the key's letter); a typed root is not given the same reading. GOALS G1: the app "never dresses such a
chord in a numeral, a role or a resolution that makes no sense".

**Should say.** Read a typed root on a pitch of the key as that note of the key (C♯ in D♭ major is D♭: "Home
chord"), saying once that it is the same chord under another name; for a root off the key, the commonest
function's spelling.

**How many.** In the typed sweep the chord's own numeral is of this kind in 8,878 of about 41,000 typed
readings: a double accidental 3,196; ♭I-type 1,452; ♭IV-type 1,258; ♯III in a major key 490; ♯VII in a major
key 392; an accidental on a pitch of a minor key's own scale 2,090. 436 rows say "Home to …" under a
numeral that is not I. It needs only a flat key and a sharp typed, or the reverse: D♭, E♭, A♭, B♭, F♯ major
and their relatives are all affected. **Evidence:** run, seen (C♯ in D♭, G♭ in F♯).

### R7D5. A slash chord with its bass on a chord tone's letter: a chord scale without the chord's note, and "?"

**Where.** Chord box, Advanced. C7/C♯ in C major:

> C7/C♯ · dominant 7th ♭9 · C 1 · E 3 · G 5 · B♭ ♭7 · **C♯ ?** · bass C♯ … Chord scale: "**C♯ D E F G A B♭** ·
> the C major scale with the chord's B♭ and C♯" … "C♯° over C · in the chord · C♯ · E · G · ? 3 5"

Am/C♯ in C: "Chord scale: A B C♯ D E F G · the C major scale with the chord's C♯" (the chord's own C, its
♭3, is gone, and C♯ is labeled "3"). C/A♯ in C: "A♯ ?".

**Why it is wrong.** A chord scale holds the chord's notes: the scale shown for C7/C♯ has no C, the root of
the chord it is the scale of. The scale is built one note per letter, and a bass spelled on the letter of a
chord tone replaces that tone. "?" is shown as the interval of a note the app has just read: C–C♯ is an
augmented unison (the ♭9 as typed), C–A♯ an augmented 6th (the ♭7 as typed).

**Should say.** For a bass outside the chord, the chord's notes and the bass, and no scale the notes do not
fit (the panel already says less here for the numeral and the moves); the bass by its interval, or by the
chord tone it is the other name of (C/A♯: "A♯ = B♭, the ♭7").

**How many.** Every X7/♯1 chord of the sweep: 408 of 408 Advanced panels with a scale lacking a chord note,
816 panels (both levels) with "?". Rare inputs, but ones the box accepts. **Evidence:** run, seen.

---

## Medium

### R7D6. "I6", "V6", "iv6" for added-6th chords, beside "I–vii°6–I6"

**Where.** C6 in C major, both levels: "F · **I6 → IV** · Tonic to subdominant", "G · I6 → V", "G7 · V7 → I6 ·
Authentic cadence", and in the same panel "B° · **I6 → vii°** · Passing chord · **I–vii°6–I6**: a passing
chord between two positions of home, the bass walking up by step." Likewise "V6 → I", "iv6 → i", "ii → V6".

**Why.** In Roman-numeral analysis a 6 after a numeral is figured bass: I6 is I in first inversion, and the
app uses it so in "I–vii°6–I6". In the row's header the same "I6" means C6, the chord with an added 6th
(C E G A). One row shows both meanings. Jazz writing does use "I6" for the added-6th chord, so it is a
convention, but the two cannot share a panel unmarked.

**Should say.** Keep one: write the passing-chord line without figures ("I–vii° (first inversion)–I (first
inversion)"), or write the added 6th as "I(add6)" / "I⁶" consistently.

**How many.** Numerals of this form on 911 rows of the swept chords (all 24 keys) and 7,271 rows of the
typed sweep. **Evidence:** run, seen.

### R7D7. "The borrowed iv" in a minor key

**Where.** Every minor key, both levels, the key's own iv (map-picked Fm in C minor): "C · iv → I · Minor
plagal cadence · **The borrowed iv**: its ♭3 (the key's ♭6) sinks a half step to the 5th. A wistful 'Amen'."

**Why.** In C minor, Fm is the diatonic iv; nothing is borrowed. What is from the parallel key in this move
is its target, the major I (the Picardy chord). The line was written for a major key (Fm → C in C major)
and is shown wherever the target is the tonic's major triad.

**Should say.** In a minor key: "iv to the major I (a Picardy close): the key's ♭6 sinks a half step to 5."

**How many.** 12 of 12 minor keys; 108 rows on map-picked and swept chords (iv, iv7), 316 in the typed
sweep. **Evidence:** run.

### R7D8. One borrowed chord, two chord scales, by key and spelling

**Where.** Advanced, chord scale. The ♭VI of a major key, typed as players write it:

- C major, A♭: "**A♭ Lydian** · the C minor scale from A♭ (borrowed from the parallel key)".
- D♭ major, A: header "Outside D♭ major · ♭VI · Borrowed ♭VI: From the parallel minor…", then "**A Ionian
  (major)** · the usual one over a major chord (**no scale of D♭ major fits it**)", with "11 (D): a half
  step above the 3" as its avoid note.

**Why.** The chord has one function in both keys (the panel says so) and one chord scale by the app's own
rule: the parallel minor's notes from its root, Lydian. In D♭ that is A B C♯ D♯ E F♯ G♯ (B𝄫 Lydian, written
on A). The panel gives A Ionian instead, whose D♮ is in neither D♭ major nor D♭ minor, and says no scale
fits, one line after saying where the chord is borrowed from. The cause is spelling: the scale is built by
letter from a root (A) that is the player's name for B𝄫.

**Should say.** The same scale in every key, spelled from the root shown.

**How many.** Among the swept chords: ♭VI in D♭, E♭, A♭; ♭III in D♭, A♭; ♭VII in D♭; the Neapolitan in D♭,
E♭, A♭, B♭ major and B♭ minor (11 panels). In the typed sweep 243 more (G♯, D♯, A♯, C♯ typed in C and other
keys: "G♯ Ionian · no scale of C major fits it" under "Borrowed ♭VI"). These chords also lose their P, R, L
rows, "Keys with this chord" and the VL / TD line that the same chord has in other keys. **Evidence:** run
(cross-key comparison), seen (A in D♭).

### R7D9. A secondary-dominant triad given "Ionian, no scale of the key fits"; triad and 7th disagree

**Where.** Advanced. A picked on the C major map: "Outside C major · VI · **V of ii**: A secondary dominant:
its 3rd, C♯, is a leading tone to D…", then "Chord scale: **A Ionian (major)** · the usual one over a major
chord (**no scale of C major fits it**)", chips "F♯ 13", "G♯ 7 (an available tension)". B in C ("V of iii")
likewise. A7 in C: "A Mixolydian ♭13 · the C major scale with the chord's C♯".

**Why.** By the derivation the app states (the chord's notes, and on every other letter the key's), A in C
is A B C♯ D E F G: Mixolydian ♭13, the standard chord scale of V/ii, and the app gives exactly that to A7.
For the triad it gives A Ionian, whose G♯ is the major 7th of a chord just named a dominant (its 7th in the
key is G), and says no scale of C major fits. The same rule gives E in C "E Phrygian dominant" and D
"D Mixolydian", so three secondary dominants of one key get three treatments. Related, same cause (a
dominant scale is refused to a triad unless one note changed):
- B in A minor (V of V): "B Mixolydian · the A major scale with the chord's D♯" (C♯ and G♯ in an A minor
  context); B7 in A minor: "B Phrygian dominant" (A minor's C and G).
- E in A minor (the key's V): ♭9, 11 and ♭13 are all marked avoid; on E7 the ♭9 and ♭13 are "available
  tensions" and only the 11 is avoided.

**Should say.** The triad takes the scale its 7th chord takes (A in C: A Mixolydian ♭13), or the panel says
less for the triad.

**How many.** V/ii and V/iii triads in all 12 major keys (70 Advanced map panels); 134 typed panels. **Evidence:** run, seen (A in C; B in A minor).

### R7D10. Upper-triad results named with a bare "7" for the major 7th

**Where.** Advanced, "Upper triads". C in C: "B° over C → **C(7, 9, 11)**" (notes C E G B D F: Cmaj11);
"Dm over C → C(9, 11, 13)". C6 in C: "Em over C → **C6(7)**". E♭m in C: "G♭+ over E♭ → **E♭m(7)**"
(E♭ G♭ B♭ D: E♭mMaj7). Csus4: "Em over C → Csus4(3, 7)".

**Why.** The parenthesis uses the app's degree labels, where 7 is the major 7th and ♭7 the minor. But the
result is written as a chord symbol, and in a chord symbol "7" is the minor 7th: "C(7, 9, 11)" reads as a
C11 (with B♭), "E♭m(7)" as E♭m7. Where the app has a type it names the chord rightly (Em over C → "Cmaj7";
on Cmaj7, B° → "Cmaj11"); these rows are the remainder. "Csus4(3, 7)" names a sus chord with its 3rd.

**Should say.** "maj7" in a chord name (C(maj7, 9, 11), or Cmaj11; CmMaj7), or show only the degree row
("7 9 11") and no chord name where the app has none.

**How many.** 6,714 upper-triad rows of the sweep; 689 on plain major triads (all 24 keys: the I of every
major key shows "X(7, 9, 11)"), 981 on 6 chords, 102 on minor triads as "Xm(7)". **Evidence:** run, seen.

### R7D11. An unnamed seven-note set shown as the chord scale

**Where.** Advanced. G7♯9 in C: "Chord scale: **G A♯ B C D E F** · the C major scale with the chord's A♯",
chips "C 11", "E 13" (titled "an available tension"). G7♭9 in C: "G A♭ B C D E F". C+ in C: "C D E F G♯ A B".
C° in A minor: "C D E♭ F G♭ A B".

**Why.** The line is an honest account of how the notes were got, and the app gives the set no name. But the
section is headed "Chord scale" and each non-chord note is offered as an available tension, so the user is
told this is the scale to play: G A♯ B C D E F (no 2nd, two notes a half step either side of B) is not a
scale anyone teaches over G7♯9 (the altered scale, the half–whole diminished scale or the blues scale are).
Some of these sets are known scales the app does not name (G A♭ B C D E F is Mixolydian ♭9, the 5th mode of
harmonic major; C D E F G♯ A B is Ionian ♯5), others are not scales in use.

**Should say.** Say less: the chord's notes alone, as the panel already does when two notes share a fret
("not a scale of C major: its notes alone"), and the scale players use where there is one.

**How many.** 1,303 of 22,296 Advanced chord-scale sections in the sweep (7♭9♯11, 13♭9, 7♭13, 7♯5♯9, +7, 7♭9,
7♯9, maj7♯5, augmented and off-key diminished chords). **Evidence:** run, seen (G7♯9 in C).

### R7D12. A half-step row's label spelled against its chord and its own voice line

**Where.** Both levels, "Smoothest moves". D♭7 in C: "↑ · D♭7sus4 · **F → F♯** · Suspension · keeps D♭–A♭–C♭ ·
**F → G♭** (+1)". G♭ picked on the C map: "↑ · G♭sus4 · B♭ → B · … · B♭ → C♭ (+1)". A♯ in D: "A♯m · D → D♭ · … ·
D → C♯".

**Why.** The 4th of D♭ is G♭; F♯ is not a note of D♭7sus4, and a 3rd moving to a 4th changes letter. The
label is spelled by direction (sharp going up, flat going down) before the chord is named; the voice line
under it is spelled from the chord. Two spellings of one move in one row, the first wrong for the chord.

**Should say.** The label spelled as the voice line is.

**How many.** 823 rows on map-picked chords and 543 on swept chords (24 keys), 19,031 in the typed sweep.
**Evidence:** run.

### R7D13. A sharp numeral beside a flat reading

**Where.** Chord box, both levels. C♯ in C: "Outside C major · **♯I**" then "**Neapolitan: ♭II**: a
predominant a half step above home…" and "G♯7 · V7 of ♯I → ♯I". G♯ in C: "♯V" then "Borrowed ♭VI"; D♯: "♯II"
then "Borrowed ♭III"; A♯: "♯VI" then "Borrowed ♭VII".

**Why.** The header keeps the typed spelling (♯I), the reading under it is the flat degree's (♭II). One of
the two is not what the chord is. In D♭, E♭, A♭ and B♭ major the same typed chord is renumbered ♭II, so the
header also changes with the key. (Same root cause as R7D4; here the pitch is off the key.)

**Should say.** One reading: where the panel says "Neapolitan", the numeral ♭II and the name D♭, noting it
is the chord typed as C♯.

**How many.** The four sharp-typed roots in C, D, F, G, A major (and the Neapolitan in five minor keys).
**Evidence:** run, seen (C♯ in C).

### R7D14. Numerals on chromatic rows and far map chords that no one uses, changing with the key (decision)

**Where.** Advanced, "Chromatic moves", and the far chords of the map. The Slide from the home chord:
"C♯m · **♯i**" in C, D, F, G and A major; "Dm · **♭ii**" in D♭ (and E♭, E, F♯, A♭, B♭, B). The Slide from A minor's
home: "A♭ · **♭I**". Chromatic mediants in minor keys: "♯III", "♭IV". Map chords in C minor: C♭ "♭I", F♭ "♭IV".

**Why.** These are literal readings of the spelling, so none is false by letter, but ♯i, ♭I, ♭IV and ♭i are
not degrees used in analysis, and the same move gets two numerals in two keys. Neo-Riemannian moves (slide,
hexatonic pole) are named by the transformation, not by a Roman numeral; chromatic mediants have standard
numerals only for the common ones (III, ♭III, VI, ♭VI).

**Decision.** Commonest practice: no numeral on a slide or hexatonic-pole row; for mediants, the numeral
only where it is one of ♭II, ♭III, III, ♭VI, VI, ♭VII (and their minor forms); for far map chords, say less.

**How many.** The slide's numeral differs in 7 of 12 major keys; "♭I"-type on 33 map panels and "♭IV"-type
on 32 (12 minor keys). **Evidence:** run.

### R7D15. Lines written for a triad, standing on rows where they do not hold

All **run**; each is the row's sentence against its own voices.

- **i → VImaj7** (12 minor keys, 96 rows; A♭maj7 in C minor, "What leads here"): "Cm · i → VImaj7 ·
  Leading-tone exchange · **The 5th rises a half step and two notes stay.**" · keeps C–E♭–G. A♭maj7 is
  A♭ C E♭ G: all three notes of Cm stay and no voice rises (G is the chord's 7th). True only onto the triad.
- **vii°7 → i9, i11, i13** (12 minor keys, 72 rows): "…every voice moves into i and **none is held**" ·
  keeps D (or D–F). True onto i, i7, i6; not onto a chord that holds the 9th or 11th.
- **Xadd4 up a whole step** (237 rows): "The root rises a whole step: **no note is shared**, every voice
  moves." · keeps F (Cadd4 → Dm).
- **A minor-major 7th read as ii**: DmMaj7 in C, "G · **ii(maj7) → V · The ii–V** · …the first step of
  ii–V–I, the backbone of jazz". A minor-major 7th is a tonic minor chord (i of melodic or harmonic minor);
  its C♯ is outside C major. It is no ii.
- **vii° → I7**: "Leading-tone chord · …its root, the leading tone, rises a half step **to the tonic**", onto
  C7, which the panel elsewhere says is not home (V7/IV).
- **A6 → D in A minor**: "Up a 4th · **Home** to the subdominant" (A6 is not the key's home).

**Should say.** Each line only where its premise holds (the panel already does this for several), or built
from the two chords' notes as the "Note by note" lines are.

---

## Low

### R7D16. Wording

- "Plagal cadence · The 'amen': **the root is held** as a common tone." The note held is the tonic (the root
  of I, the 5th of IV); under a row headed F, "the root" reads as F, which is not held. Say "the tonic".
- "Descending fifth · **IV–♭VII–I: a rock move, falling by fifths into home from a step below**." IV → ♭VII
  falls a fifth; ♭VII → I rises a whole step. The sentence runs the two together.
- "Descending fifth · VI–ii°": the root falls a diminished 5th (F to B in A minor); it is a step of the
  diatonic fifths sequence, which is what the line means.
- "Mixolydian cadence · From a whole step below, **as in rock (♭VI–♭VII–I)**": the example is the progression
  the app itself calls the Aeolian cadence; ♭VII–I alone (or I–♭VII–IV–I) is the Mixolydian one.
- "Plagal cadence · …the root rises a 5th to home, and **the 4th falls to the 3rd**": the key's 4th and 3rd
  are meant; on "IVadd4 → I" it reads as the chord's added 4th.
- "Major 7th ↔ dominant · The 7th drops a half step: **Imaj7 becomes V7 of IV**" is shown for any maj7 chord
  (IVmaj7 → IV7 in C is not V7 of IV).
- A power chord's chord scale lists the 3rd as a tension ("E: the 3, an available tension", C5 in C).
- Upper triads that are simply another chord get a parenthesis name: "G over B → B°(♭13)" (B D F G is G7
  over B).

### R7D17. Function labels (decision)

"iii in C major · tonic"; in a minor key "III · tonic", "VI · subdominant", "VII · dominant" (with the
honest note "No leading tone: a weak, modal pull home. It is also V of III"). These are Riemann's function
theory (Tp, tP, sP, dP), one school; other textbooks give iii a dominant side and call a minor key's VII
the subtonic chord with no function of its own in the key. **Decision:** the commonest classroom form in
English-language texts is tonic / predominant / dominant with iii and the minor VII marked as weak or
ambiguous; say that the label is one convention (the ⓘ on "function" may already; it is outside this
slice). Also "♭vii°" for the diminished triad on a minor key's subtonic (G° in A minor): it keeps "vii°"
for G♯°, which is right, but "♭vii°" reads as G♭°.

### R7D18. TD₁₂ given as a reason, unlabeled in the sentence

"Close by: TD₁₂ 4.74 from C, as low as some of the key's own chords" (a reading of an outside chord), and
"From C: VL 3 · TD₁₂ 7.69". The figures carry an ⓘ whose answer says "this app's own measure"; the "Close
by" sentence itself offers the app's measure as the reason a chord matters without that word. One word
("by this app's TD₁₂") would do.

### R7D19. A note name inside a numeral

"On its own, in any key" for a slash chord: "**Imaj7/G → vi7**", "Imaj7/B → IVmaj7". A numeral with a
literal bass note mixes two notations; drop the bass or write the inversion.

---

## Checked and sound

| What | How checked | Count | Result |
|---|---|---|---|
| Voice lines ("keeps C–E · G → A (+2)") | each held note in both chords; each move's signed half steps = the pitch difference; total = the least possible; every target note reached | 289,988 rows | no arithmetic error (spelling: R7D12) |
| VL from home | least total motion, computed independently | 720 map triangles, 24 keys | all agree |
| P, R, L | by definition: P keeps root and 5th, 3rd ±1; R keeps the major 3rd, the other voice ±2 (C ↔ Am); L keeps the minor 3rd, the other voice ±1 (C ↔ Em); each its own inverse | every "Smoothest moves" row of the map sweep | all correct, with their sentences |
| Slide, hexatonic pole, the four chromatic mediants | C ↔ C♯m keeps E, two voices ±1; C ↔ A♭m no note kept, all ±1; same quality a 3rd apart shares exactly one note | 24 rule entries; counts verified on every row | all correct (numerals: R7D14) |
| Cadence and move names | authentic (V, V7 → I, i; either mode), plagal and minor plagal, deceptive (V → vi; V → VI / ♭VI), half cadence (said of stopping on V), backdoor (♭VII7 → I; iv–♭VII7–I), Mixolydian / subtonic, Aeolian (♭VI–♭VII–I), Andalusian (i–VII–VI–V), Picardy third, Neapolitan to V, German sixth = subV7/V, tritone substitute, secondary dominant, deceptive resolution of a secondary dominant, sus dominant, augmented dominant, leading-tone triad / 7th / diminished 7th, common-tone diminished, minor ii–V, line cliché, Pachelbel steps, rock V–IV (bars 9–10 of the 12-bar) | 365 distinct statements read with their contexts | sound except the findings above |
| The dominant's tritone lines | 3rd up a half step to the root, 7th down a half step (major) or a whole step (minor); the substitute's tritone is the same two notes with roles swapped, named in both spellings | all dom-7th rows; `tritoneLine` on 17 roots | correct |
| Secondary dominants and substitutes | V7/x a 5th above x, subV7/x a half step above x, x a major or minor triad of the key (never a diminished one); in a minor key II is V of the major V | all "leads" rows | correct |
| Diminished 7th read by where its notes lead | vii°7 of each chord a half step above one of its four notes; named from that leading tone | 3,584 rows | correct |
| Numerals of the key's own chords and the usual borrowed ones | case by quality; ♭II ♭III ♭VI ♭VII in major; III VI VII, ♯-forms and V, vii° in minor (natural-minor convention, stated in the app) | tabulated over all rows | correct except R7D2–R7D4, R7D6, R7D13, R7D14 |
| "Keys with this chord" | major triad: I, IV, V of three major keys; III, VI, VII of three minor keys; V of a fourth; minor triad: ii, iii, vi and i, iv, v | 13 relations, every map triad | correct |
| Mode names | interval pattern of each of the 22 names against its definition (the seven modes; harmonic minor's and melodic minor's modes; Locrian 𝄫7 of harmonic major) | 22 | correct |
| Chord scales of the key's chords and the common outside ones | I Ionian, ii Dorian, iii Phrygian, IV Lydian, V Mixolydian, vi Aeolian, vii Locrian; V7/IV, V7/V Mixolydian; V7/ii Mixolydian ♭13; V7/iii, V7/vi and a minor key's V7 Phrygian dominant; IV7, ♭VII7 and tritone substitutes Lydian dominant; ♭II, ♭III, ♭VI, ♭VII Lydian; iiø7 Locrian, ø7 on 6 and ♯4 Locrian ♮2 / Locrian; vii°7 Ultralocrian (+ the diminished scale); i(maj7) harmonic minor | table of key kind × degree × type | sound except R7D8, R7D9, R7D11 |
| Avoid notes | a scale note a half step above a chord tone; on a dominant 7th only the 11; the 3rd over a sus chord | every chord-scale result | consistent with the stated rule (its being one convention is the ⓘ's to say) |
| Upper triads | notes are the scale's stacked 3rds; where the result has a name the app reads, its notes equal chord + triad | 331 named result forms | all match (names without a type: R7D10) |
| Half-step moves and their pattern names | major ↔ minor, suspension, line cliché (also under the other name of the chord: Dm7 → F7 as F6 → F7), maj7 ↔ 7, altered 5th, ø7 ↔ m7, ø7 ↔ °7, ° ↔ m, °7 ↔ 7 | every row lands on the chord it names by one half step | correct (label spelling: R7D12) |
| "Stands in for" | same function and two or more notes shared, counted | all rows | counts correct |
| VL and TD₁₂ called the app's own | the panel's figures carry the ⓘ; its answer says "this app's own measure" | — | labeled (one sentence: R7D18) |
