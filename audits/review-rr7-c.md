# Review RR7 (fresh, correctness), pass C: the chord panel at Beginner, all 24 keys

Date: 2026-12-14. Correctness only: is every statement the Beginner chord panel makes true against standard
theory and playing practice, at that level, and honest about convention? Judged by derivation (pitch classes,
letters, root motion, function), never against the app's own text, comments or tests.

## Method

**Read.** `snapshots/panels-beginner.txt` (C, A minor, E♭, F♯ minor: every swept chord), line by line for C and
A minor, by sample for the other two. The code that makes the statements: `src/view/chordPanel.ts`,
`chordRead.ts`, `plainWords.ts`, `transitions.ts`, `resolutions.ts`, `halfSteps.ts`, `chordText.ts`, `notes.ts`
(the type table), and the numeral code in `transitions.ts`.

**Swept by code.** A temporary vitest file (removed) rendered the real panel (`renderChordPanel`, happy-dom) at
Beginner and read the same chord through `readIn`, in all 24 keys, for:

- every triangle of each key's map, opened as a click opens it at Beginner: 30 a key, **720 panels**;
- typed chords: 17 root spellings (C, C♯, D♭ … B) × 40 symbols (the app's 19 chord types, and 7sus4, mMaj7, +7,
  7♭5, m11, 11, 7♯9, 7♯11, 7♭13, m7♭9, maj13, m13, 9sus4, 5, maj7♯5, maj7♯11, 6/9, madd9, dim7, aug, m7♭5), and
  12 roots × 13 slash forms (inversions on the 3rd, 5th and 7th; a bass a 2nd, a 4th and a tritone above the
  root): 836 a key, **20,064 panels**. Every one was read (0 refused).

**20,784 panels, 73,244 move rows.** Each was checked by independent arithmetic written for this review:

- the notes of each chord, spelled by letter from the root (18,744 panels of the 35 types I tabled);
- the numeral in brackets and the numerals in each row: degree by pitch and by letter, case against the 3rd
  (19,344 heads, 62,656 row ends, 9,215 "V7 of …" and "vii°7 of …");
- the plain degree ("the 4 chord", "the chord on the ♭7") against the major-scale count from the tonic (2,094);
- inside or outside the key, and the count of borrowed notes (3,162);
- each row's voice line: every interval, that held notes are in both chords, that every note is accounted for;
- each row's plain name against the two chords' pitch classes: root motion, notes shared, notes moving and by
  how much, whether it lands on the tonic chord or on V (one rule per phrase, 49 phrases, no row left unchecked);
- the P, R, L badges against the transform (3,696 rows);
- the Beginner word list of `audit.json`, and a longer list of my own, over every line.

**Looked at in the browser.** One picture, to confirm a finding in the running app: `F/G` typed at Beginner in
C major (WebKit and Chromium), `.ui-check/shots/rr7c-FG-*.png`.

Beginner shows no chord scale, no "Color it", no "Stands in for" and no "Keys with this chord" (0 panels with
any of them, 0 mentions of a scale): there was nothing of those to check at this level.

## Summary

| ID | Severity | Finding |
|---|---|---|
| R7C1 | High | In C, D, F, G and B♭ minor the chord a major 6th above the tonic (A in C minor) is numbered ♭VII / ♭vii; rows read "♭VII → VII: Up a half step" |
| R7C2 | High | "The 3rd lifts: a note left hanging" on a minor chord going to its sus2, where the 3rd falls a half step |
| R7C3 | High | A slash chord whose bass is not a chord note is named as another chord type: F/G "added 9th", C/A "major 6th: a sweet major chord" (it is Am7), Cm/A and Am/F♯ "minor 6th" |
| R7C4 | Medium | "A held note settles" on Gsus4 → Cm and Csus2 → G: under the names shown, the note that moves is not the suspended one |
| R7C5 | Medium | The tonic chord with a color note from outside (Am6 in A minor) is headed "Outside A minor", while its rows call it home |
| R7C6 | Medium | "Borrowed from A major" said of D7 in A minor, "Borrowed from C minor" of B♭maj7 and Gm6 in C: the chord is not a chord of that scale |
| R7C7 | Medium | The ♭II chord of a minor key: "the most natural first" lists ♭II → VI and ♭II → III and leaves out ♭II → V, which Intermediate ranks first |
| R7C8 | Medium | "Leans toward home, without the strong pull of V": a numeral in a Beginner sentence, in keys where both E and Em are "the 5 chord" |
| R7C9 | Medium | "Keep most fingers where they are and move one note": true of the notes, false of the hand for most of the pairs listed |
| R7C10 | Medium | A row names a chord in one spelling and its notes in the other: B → E♭m "keeps D♯–F♯ · B → B♭"; D♭7 → C♯7sus4 "F → F♯" |
| R7C11 | Medium (decision) | In a minor key the plain degree and the numeral beside it count from different scales: G is "the chord on the ♭7 (VII)" and G♭ is "(♭VII)" |
| R7C12 | Medium | Numerals with no standing in practice, on the map at Beginner: "♭I" (C in C♯ minor), "♭IV"; typed roots give "♯♯VI", and rows show a raw "V7/♯♯I" |
| R7C13 | Low | A °7 typed from another of its notes (D°7 in C minor) is "Outside … uses notes from outside the key", though its four pitches are the key's own vii°7; borrowed notes are counted by spelling (C♯ in C "borrows three") |
| R7C14 | Low | "Restful: home, or a stand-in for it" under iii, vi and III, which are never home; iii as tonic is one convention |
| R7C15 | Low | ♭VI7 → V (F7 → E in A minor) is "A jazz pull": it is also classical harmony's augmented 6th; "Rises a 5th: a soft, light move" on the move to the dominant |

Three High. Everything else the panel says at Beginner held (last section).

---

## R7C1 (High): a wrong numeral in five minor keys

**Where.** Keys C, D, F, G and B♭ minor, every level (the numeral code has no level). At Beginner it is the
grey numeral in the head and in the rows. Picked on the map or typed. Example, A in C minor:

> A · major · Outside C minor **(♭VII)** …
> B♭ · **♭VII → VII** · Up a half step · A → B♭ (+1), C♯ → D (+1), E → F (+1)
> E7 · **V7 of ♭VII → ♭VII** · Its own pull chord

and A7 in C minor: "A♭ · ♭VII7 → VI · A jazz pull from a half step above".

**Why it is wrong.** The app numbers a minor key against natural minor: in C minor VI is A♭ and VII is B♭. A is
the 6th letter above C, a major 6th: the raised 6th degree, **♯VI** in this frame (the app itself writes ♯VI
for F♯ in A minor, ♯III for E in C minor, ♯VII for B). ♭VII would be B𝄫 major, a diminished 7th above C, which
A never stands for in C minor. The row "♭VII → VII: Up a half step" then says that the chord on the flat 7th
and the chord on the 7th are a half step apart with the flat one on A.

**Cause (derived from code).** `numeralOf` renumbers a sharp degree as the flat degree one letter up whenever
that letter would need a double flat (written for a major key, where A in D♭ is B𝄫, the ♭VI). In these five
minor keys the raised 6th meets the same test (A = B𝄫, B = C♭, D = E𝄫, E = F♭, G = A𝄫).

**Should say.** ♯VI, ♯vi, ♯VI7 (C minor: A, Am, A7), and rows "♯VI → VII", "V7 of ♯VI → ♯VI".

**Reach.** 225 panels of the sweep (10 picked on the map: A, Am in C minor; B, Bm in D minor; D, Dm in F
minor; E, Em in G minor; G, Gm in B♭ minor) and 280 rows.
**Evidence.** Run through the app's functions; the real panel rendered.

## R7C2 (High): "The 3rd lifts" where the 3rd falls

**Where.** Beginner, "Smoothest moves", every key: a minor triad typed with its 3rd or 5th in the bass
(Am/C, Am/E), and a minor triad the key's map does not hold. Example, Am/C in C major (and Am typed in
C minor):

> Asus2 · **The 3rd lifts: a note left hanging** · keeps A–E · C → B (−1)

**Why.** Am is A C E; Asus2 is A B E. The 3rd, C, goes **down** a half step to B. The name is right for the
other suspension, major to sus4 (C → Csus4: E → F, +1, 1,712 rows, all correct). `plainMove` gives the one
name to any move onto a sus chord, whichever way the 3rd goes. The line under it contradicts it (−1).

**Should say.** "The 3rd drops: a note left hanging", or one name that gives no direction.

**Reach.** 728 rows: 576 on inverted minor triads (12 roots × 2 inversions × 24 keys) and 152 on minor triads
off the map. (A minor triad picked on the map shows P, R, L only, so it never shows this row.)
**Evidence.** Run through the app's functions.

## R7C3 (High): a slash chord named as a chord it is not

**Where.** Beginner (the type name is the same at every level), any key. Typed, seen in the running app:

> **F/G** · **added 9th** · F · A · C · G · bass G · A major chord with one added note, the 9th: shimmering pop
> guitar. · In C major

> **C/A** · **major 6th** · C · E · G · A · bass A · A sweet major chord: swing endings and old pop. · In C major

> **Cm/A** · minor 6th · … A minor chord with an added 6th: bittersweet, a jazz sound.
> **Am/F♯** · minor 6th · …

And the notes typed from the bottom, G F A C: "Fadd9/G … In C major: the 4 chord (IVadd9) · Moves away from
home", with IV's moves.

**Why.** The type is found from the pitch classes with the foreign bass counted as a chord note, so a triad
over a bass a 2nd above its root matches "add9", and over a bass a 6th above matches "6".

- F/G is G in the bass under F A C: against G these are the ♭7, the 9 and the 11 (the 4th), with no 3rd.
  That is G9sus4 (G11), the sus dominant of C, which goes to C. An added-9th chord is a major triad on its
  own root with the 9th in an upper voice (Fadd9: F in the bass). The line "shimmering pop guitar" describes
  Fadd9, not this chord, and "the 4 chord … moves away from home" gives a dominant the subdominant's job.
- C/A is A C E G with A lowest: Am7 in root position, a minor chord. "A sweet major chord" is false of it.
- Cm/A is A C E♭ G = Aø7 (Am7♭5); Am/F♯ is F♯ A C E = F♯ø7. Neither is a minor 6th chord in use: a 6th
  chord has its root in the bass.

The panel already says less where no type matches (Dm/G, C/F, G/C: "chord", notes only), and C/B♭ as a
dominant 7th and C/B as Cmaj7 are right (the bass is the chord's own 7th). Only these matches are wrong.

**Should say.** For a bass that is not a note of the chord named: the notes and "chord", as for Dm/G, with no
type name and no type line; or the standard reading (F/G: "G9sus4, a sus chord on G"; C/A: "the notes of Am7").

**Reach.** 288 panels in the sweep (every root over the note a whole step above it, 24 keys), all "added 9th";
the 6th-in-the-bass forms shown by probe in C (C/A, Cm/A, Am/F♯).
**Evidence.** Seen in the running app (F/G, WebKit and Chromium); run through the app's functions.

## R7C4 (Medium): "A held note settles" where the suspended note stays

**Where.** Beginner, "Smoothest moves", every sus4 and sus2 chord in every key:

> Gsus4 in C: Cm · **A held note settles** · keeps G–C · D → E♭ (+1)
> Csus2 in C: G · **A held note settles** · keeps D–G · C → B (−1)
> Esus4 in A minor: Am · A held note settles · keeps E–A · B → C (+1)

**Why.** In Gsus4 (G C D) the suspended note is C, the 4th; the type line above says so: "Its 4th usually falls
a half step". In the row to Cm, C stays and D, the 5th, moves. The row is true only if Gsus4 is re-read as
Csus2 (C D G), whose 2nd rises to the minor 3rd; Intermediate is told that ("Csus2 → Cm"), Beginner is not.
Under the names on the row, no held note settles: the 5th moves and the chord changes root.

**Should say.** At Beginner, "One note moves a half step" (true of both rows), or leave the row to Intermediate.

**Reach.** 816 rows (408 sus4 → the minor chord a 4th up; 408 sus2 → the major chord a 5th up). The 1,344
rows on one root (Gsus4 → G, Csus2 → C, Csus2 → Cm, G7sus4 → G7) are right.
**Evidence.** Run through the app's functions.

## R7C5 (Medium): the home chord called "Outside" the key

**Where.** Beginner, minor keys: the tonic chord as m6, m13 or m7♭9; major keys: maj7♯11. Am6 in A minor:

> Am6 · minor 6th · **Outside A minor** (i6) · It uses notes from outside the key.
> E7 · V7 → i6 · **Home: the strongest ending**
> Dm · i6 → iv · **Leaving home**

**Why.** Am6 (A C E F♯) is the tonic chord of A minor with the raised 6th of melodic minor: the standard
minor tonic in jazz, written i6. One of its four notes is outside natural minor; the chord is still home, and
the panel's own rows say so. The head (with the warning mark) says the opposite. AmMaj7, with the raised 7th,
is headed "Home chord", so the two color tones of the same scale are treated in opposite ways.

**Should say.** "Home chord", then "one note, F♯, is from outside the key".

**Reach.** 48 panels as players spell them (12 keys × m6, m13, m7♭9; 12 × maj7♯11).
**Evidence.** Run through the app's functions.

## R7C6 (Medium): "Borrowed from" a scale that does not hold the chord

**Where.** Beginner job line, outside chords.

> D7 in A minor: Outside A minor (IV7) · **Borrowed from A major**: it borrows a note from outside the key.
> B♭maj7 in C: Outside C major (♭VIImaj7) · **Borrowed from C minor**: it borrows a note from outside the key.
> Gm6 in C: (v6) · Borrowed from C minor …

**Why.** A major is A B C♯ D E F♯ G♯; its 7th chord on D is Dmaj7 (D F♯ A C♯). D7 has C♮, which A major
lacks: D7 is the IV7 of A Dorian (and of melodic minor), and V7 of G. The triad D is in A major, and for it
the line holds (145 panels checked). In the same way C natural minor has A♭, so B♭maj7 (A♮) and Gm6 (E♮) are
not chords of C minor: they are Mixolydian's and Dorian's. The line is written for the triad and shown for
every chord built on it. What does hold is the count ("it borrows a note"), which is right in each case.

**Should say.** For a chord with a note the named scale lacks: only "It borrows a note from outside the key"
(the app's own fallback), or "Its root chord, D, is borrowed from A major".

**Reach.** In the sweep 160 panels say "Borrowed from T major" (IV7, IV9, IV11, IV13 and altered forms, minor
keys) and 199 say "Borrowed from T minor" (♭VIImaj7, ♭VIImaj9, v6, v9, v11, v13, iv7♭9 and altered ♭VII7s) of
a chord that scale does not hold; 863 other "Borrowed from" lines hold.
**Evidence.** Run through the app's functions.

## R7C7 (Medium): the Neapolitan's own resolution is missing from "the most natural first"

**Where.** Beginner, the ♭II triad in each of the 12 minor keys (on the map). B♭ in A minor:

> Where it goes · The chords B♭ likes to move to, **the most natural first.**
> F · ♭II → VI · Rises a 5th: a soft, light move
> C · ♭II → III · Up a whole step

**Why.** The ♭II chord of a minor key is a predominant: its textbook move is to V (B♭ → E: B♭ falls to G♯, F
to E). The app knows it: at Intermediate the same list opens with "E · ♭II → V · Neapolitan to dominant". The
row is held back from Beginner by level, and the two generic root motions that remain are then presented as
the most natural. A list that claims an order has to keep its first item.

**Should say.** Show ♭II → V at Beginner in plain words ("On to the tension chord", which the table already
has), or drop the claim of order where the list is cut.

**Reach.** 12 keys (33 panels with the map's repeats and the typed form). In a major key the ♭II shows no
"Where it goes" at Beginner, which is sound (nothing claimed).
**Evidence.** Run through the app's functions; Intermediate compared by probe.

## R7C8 (Medium): a numeral in a Beginner sentence

**Where.** Beginner job line of a minor key's v and VII (Em and G in A minor), 12 keys:

> In A minor: the 5 chord (v) · **Leans toward home, without the strong pull of V.**

**Why.** Beginner is given plain degrees ("the 5 chord"), with numerals only as grey labels; the project's own
rule for this level keeps numerals out of sentences. Here the sentence cannot be read without one, and the
plain name does not help: in A minor both Em and E are "the 5 chord", so "the pull of V" has nothing to point
at. The statement itself is true (no leading tone).

**Should say.** "Leans toward home, without the strong pull of E" (the major 5 chord, named), built from the key.

**Reach.** 226 panels in the sweep. No other row or line at Beginner holds a numeral in its words (0 of 73,244
rows), and no term of the `audit.json` list appears in any of the 20,784 panels.
**Evidence.** Run through the app's functions.

## R7C9 (Medium): "Keep most fingers where they are"

**Where.** Beginner, the line under "Smoothest moves", every panel that has the section (720 map, 10,428
typed):

> Keep most fingers where they are and move one note.

**Why.** The rows are voice leading: two notes of three are common and one moves, which the arithmetic bears
out on every row. On the guitar that is not what the fingers do. With the open shapes a beginner has:
C (x32010) → Am (x02210) keeps two fingers, and E → Em, Am → A, Dm → D keep theirs; but C → Em (022000) keeps
none, C → Cm is a new barre shape, G (320003) → Bm and G → Gm keep none, Am → F and E → C♯m likewise. The
sentence promises the hand something only a few of the rows deliver. Intermediate's line is about the notes
("one note moves, the rest stay").

**Should say.** "Most notes stay the same and one moves."

**Evidence.** Seen (snapshot text); the shapes derived.

## R7C10 (Medium): one row, two spellings

**Where.** Beginner rows whose far chord is renamed to the name players write, while the voice line keeps
the spelling it was worked out in.

> B in C major: **E♭m** · Swap one note: a close neighbor · keeps **D♯–F♯ · B → B♭** (−1)
> A♭ in C: G♯m · Same root (A♭ = G♯), other mood · keeps A♭–E♭ · C → B (−1)
> D♭7 in C: **C♯7sus4** · The 3rd lifts: a note left hanging · keeps D♭–A♭–C♭ · **F → F♯** (+1)
> A♭7 in C: G♯m7 · One note moves a half step · keeps A♭–E♭–G♭ · C → B (−1)
> F♯m in C (map): D♭7 · V7 of ♯iv → ♯iv · Its own pull chord · keeps C♯ · F → F♯ (+1) …

**Why.** B major's leading-tone exchange is D♯ minor: B falls to A♯, D♯ and F♯ stay. Named E♭m, the chord is
E♭ G♭ B♭: the row then keeps two notes the chord named does not have and writes the moving half step as one
letter altered (B → B♭), which reads as a chromatic change, not a step to a neighbor note. In D♭7 → "C♯7sus4"
the chord keeps its root and changes its name with no word of it, and the 4th of D♭ is written F♯ (it is G♭);
D♭7sus4 would need no change of name. The parallel-mode rows do say "(A♭ = G♯)"; the others do not.

**Should say.** One spelling on a row: either the chord's notes as the chord named spells them (E♭m: keeps
E♭–G♭ · B → B♭, with "D♯ = E♭" said), or the name that matches the notes. A chord on the same root keeps the
root's name (D♭7sus4).

**Reach.** Map-picked chords: 372 of 5,085 rows carry a note spelled unlike the chord named. Typed chords:
4,103 same-root rows change the root's name without saying so. The pitches and the intervals are right in
every one.
**Evidence.** Seen (snapshot) and run through the app's functions.

## R7C11 (Medium, decision): two countings in one minor-key panel

**Where.** Beginner, minor keys, on the map. In A minor:

> G · In A minor: **the chord on the ♭7** (VII)
> G♭ · Outside A minor **(♭VII)**
> C♯m · Outside A minor (♯iii)

**Why.** The plain degree counts from the major scale on the tonic (1 2 ♭3 4 5 ♭6 ♭7), as agreed for guitar
contexts; the numeral in brackets counts from natural minor (III, VI, VII with no flat). Inside the key the
two sit side by side and can be learned as a pair. Outside it they collide: "♭7" is G, and "♭VII" is G♭, a
half step lower; "♯iii" is the chord on what the plain counting calls the 3. A beginner who has just learned
that G is "the ♭7" will read (♭VII) as G.

**Standard forms.** Both are in use. Classical texts number minor against natural minor (III, VI, VII). Jazz,
pop and guitar teaching number every key against the major scale (i, ♭III, iv, v, ♭VI, ♭VII), which is the
plain counting the app already uses. The commonest form for this audience is the second. A convention to
choose: either the Beginner numeral follows the plain degree (♭III, ♭VI, ♭VII in a minor key), or outside
chords show no numeral at Beginner.

**Reach.** 46 map-picked panels across the 12 minor keys carry an outside numeral on degrees 3, 6 or 7 whose
accidental differs between the two countings.
**Evidence.** Run through the app's functions.

## R7C12 (Medium): numerals no one uses

**Where.** Beginner, grey numerals.

- On the map, minor keys: **"♭I"** for the major chord a half step below the tonic (C in C♯ minor, D in D♯
  minor: 9 keys), "♭i" (5), **"♭IV"** (F in C♯ minor: 8 keys), "♭iv" (4). 26 map panels.
- Typed with the other name of a black key: A♯ in C minor "(♯♯VI)", G♭ in A major "(♭♭VII)": 1,406 typed
  panels, 1,840 rows; and 592 rows show the slash form raw, "V7/♯♯I → ♯♯I", which Beginner otherwise reads as
  "V7 of …".

**Why.** Each is consistent by letter (D is a diminished octave above D♯), but there is no chord function
"♭I" or "♭IV" in any textbook: the names come from numbering a root that was respelled for readability
(D for C𝄪), so the numeral describes the respelling, not the chord. The goals ask that a chord is never
dressed "in a numeral … that makes no sense".

**Should say.** No numeral where it would need ♭I, ♭IV or a doubled accidental: "Outside D♯ minor" is enough
(the panel already shows none for a foreign bass).

**Evidence.** Run through the app's functions.

## R7C13 (Low): outside by spelling only

- D°7, F°7 and A♭°7 typed in C minor are D F A♭ C♭ and so on: the four pitches of B°7, the key's own
  leading-tone 7th. The head says "Outside C minor … It uses notes from outside the key", and the first row
  says "vii°7 → i · Every note moves a step: it leads into home". Intermediate explains the respelling;
  Beginner gets the contradiction. 120 panels (minor keys).
- The borrowed-note count goes by letter: C♯ typed in C major "borrows three notes" (C♯ E♯ G♯), though E♯ is
  the key's F; D7♯9 in C "borrows two" (F♯, E♯). 752 typed panels where the count includes a pitch the key has.
  Honest to the spelling typed, but a beginner counts frets.

**Evidence.** Run through the app's functions.

## R7C14 (Low): "home, or a stand-in for it"

"Restful: home, or a stand-in for it." is the job line of Em and Am in C major and of C in A minor (303
panels), and of an inverted tonic (C/E: "the 1 chord … home, or a stand-in for it"). Em is never home: for
iii, vi and III the true half is "a stand-in for home". That iii is a tonic-function chord is a convention
(many texts call it weak or dominant-leaning: it holds the leading tone); the row "Home to a stand-in for it"
(I → iii) states it as fact.

## R7C15 (Low): one school's name; a characterisation

- ♭VI7 → V (F7 → E in A minor, A♭7 → G in C) is named "A jazz pull from a half step above" (340 rows). The same
  move is classical harmony's augmented 6th resolving to V, older than jazz; "A pull from a half step above"
  would be true of both.
- "Rises a 5th: a soft, light move" is also the name of the move from a tonic-rooted chord to a minor key's
  major V (A → E, Am7 → E in A minor, 243 rows): the root motion is right, but the move onto the dominant with
  its leading tone is not what "soft, light" describes. In the same key Am → E is "Straight to the tension
  chord".

---

## Checked and sound

Counts are rows or panels of the sweep (24 keys) that passed an independent check.

| What the panel says | Checked | Result |
|---|---|---|
| The chord's notes, spelled by letter from the root (35 chord types, 17 root spellings) | 18,744 panels | all right, double sharps and flats included |
| The type name and the plain type line (19 types): each line true of the type in any key | 19 lines read; 20,784 panels matched | sound |
| Unnamed notes (C D♭ D; E A D G B): notes and intervals only, no role | probed | sound, intervals right |
| Inside or outside the key; "Home chord" only on the tonic triad with its own 3rd and 5th | 20,784 | right (but see R7C5, R7C13) |
| The plain degree: "the 2 chord" … "the ♭6 chord", "the chord on the ♭7", "on the raised 7th", "on the 7th degree" | 2,094 | all match the major-scale count |
| The numeral in brackets: degree by pitch, case by the 3rd | 19,344 | right in pitch and case everywhere; by letter wrong only in R7C1 |
| Row numerals, both ends; "V7 of N" a 5th above N; "vii°7 of N" holding N's leading tone | 62,656 + 9,215 | right, bar R7C1 |
| "it borrows a note / two / three / four notes" | 3,162 | every count right by spelling |
| "The pull chord of X": a major or dominant chord a 5th above a chord of the key, with its leading tone | 1,362 | all right; letters a 5th apart on every map-picked chord |
| "Home, turned minor / major"; "A half step above home"; "The minor key's tension chord"; "The tension chord of C, the relative major" | 300 + 186 + 47 + 70 | all right |
| The job lines by function: I, iii, vi restful; ii, IV away; V, vii° tension; minor iv, ii°, VI away; V, vii° tension | 1,270 | match the standard three functions |
| The voice line: every interval in half steps, held notes in both chords, every note accounted for | 73,244 rows | no arithmetic error |
| "Falls a 5th" / "Rises a 5th" / "Up, Down a half, whole step" / "Up a 4th" | 4,181 / 2,272 / 2,463 / 39 | root motion right on every row |
| "Home: the strongest ending" (V, V7 → the tonic chord); "A strong pull: the tension resolves" | 1,039 / 744 | right |
| "The “amen” ending" (IV or iv → home) and "“amen” move" | 681 / 291 | right |
| "Surprise: you expect home and get X instead" (the key's V → vi or ♭VI, X named) | 828 | right |
| "Surprise: it steps up instead" (a dominant 7th up a whole step to a minor chord or a half step to a major one) | 1,842 | every one a true deceptive resolution |
| "Its own pull chord" / "X is Y's own pull chord" | 10,565 | a 5th above its target on every row |
| "A jazz pull from a half step above" (a dominant 7th a half step above its target) | 10,455 | arithmetic right (name: R7C15) |
| "The run-up to the tension chord"; "Straight to the tension chord"; "Same job, one more chord …" | 1,593 / 362 / 290 | land on V or vii°; from ii, IV, iv, ii° or home |
| "Leaving home"; "Home to a stand-in for it"; "Back home, gently"; "The rock way home"; "The back way home"; "Down to the 4 chord, the rock way" | 717 / 145 / 70 / 290 / 41 / 110 | start and land where they say |
| "Same root, other mood" (P), "Its relative: most notes shared" (R), "Swap one note" (L), and the three badges | 3,696 badged, 1,468 unbadged | transform and name agree on every row |
| "One note moves a half step" | 19,231 | exactly one note, one fret, on every row |
| "A close neighbor: two / three notes shared"; "Other mood: N notes shared" | 953 / 282 | every count right |
| "Every note moves a step: it leads into home / the next chord"; "Steps up into home / the next chord" | 1,768 / 525 | nothing held, no leap; "home" only onto the tonic chord |
| "A move from Pachelbel's Canon" (vi → iii, iii → IV of a major key: Bm → F♯m, F♯m → G in the Canon's D) | 260 | right |
| "Turns minor"; "To a darker chord, borrowed from the minor"; "To a chord from outside the key" | 129 / 327 / 248 | right |
| "Pulls home, with one note pushed up" (V+ → I, i); "Home, from the sus chord" | 52 / 39 | right |
| The "home" tag: only on a row that lands on the key's tonic chord | 3,005 | right |
| Beginner's words: the `audit.json` list, and my own list of 34 further terms, over every line | 20,784 panels | none found (the one numeral in a sentence is R7C8) |
| The order of "Where it goes" for the key's own chords (I: IV, V, vi; V: I, vi, IV; minor i: iv, V, VI …) | read in 4 keys | the standard progressions, commonest first |
