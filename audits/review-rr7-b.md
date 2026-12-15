# Review RR7 (fresh, correctness), pass B: knowledge base `into` to `voicings`, and the tips

Date: 2026-12-14

## Method

- **Read, every sentence, table, example and number:** the 30 articles `src/kb/` from `into.md` to `voicings.md`
  (into, inversion, keyBasics, keyChords, keyFundamentals, keyNeck, keyRelative, keyScale, keyTriads, keys,
  kingdoms, majorPentatonic, modes, moves, pentatonic, readingMap, readings, scale, scaleBuilt, sub, td, tensions,
  toAny, tritone, tuning, twelveBar, upperTriads, v7, vl, voicings); the 52 tips in `src/view/tips.ts` with their
  Beginner wordings, and `snapshots/tips.txt` for what each level is offered (32 / 52 / 52).
- **Judged by derivation only:** pitch classes, letter spelling, ratios and cents recomputed by hand, fingerings
  fretted string by string against standard tuning, history from standard knowledge. No earlier audit, register,
  log, test or code comment was read as evidence.
- **Swept by code** (two temporary vitest files, removed):
  - the locked functions `td`, `td12`, `vl`, `etdFret` for the three chord pairs the articles quote (C→G, C→E,
    C→Fm), with the pairing each uses;
  - `boxes` for C, G, A major and A minor; `boxShapes`, `chordShapeIn`, `shapeOf`, `fingersFor` for 19 chords in
    each of C major's five boxes (95 box lists) plus the three box examples the articles name; `fingersFor` for
    the 16 fingerings the voicings article quotes;
  - the *Key basics* widget (the body of `keyBasics.md`, drawn by code) rendered in happy-dom in all 24 keys,
    its text read in full for C, A minor, F♯ and F♯ minor and its key-dependent lines in the rest;
  - the blues marks over I7, IV7 and V7 for the tip that counts them.
- **Browser:** not used; nothing in the slice needed a picture to settle. One app-behaviour sentence
  (`majorPentatonic.md`: "the box at the nut takes one more on one string") was therefore **not verified**.
- `kingdoms.md` and `scaleBuilt.md` are drafts (`draft: true`); the app leaves drafts out of the article list.
  Their one-line placeholders were read and are sound.

## Summary

| ID | Severity | Finding |
|---|---|---|
| R7B1 | High | `td.md`: "G → G♯ is 25/16 … its fret step, 8 frets". G–G♯ is one fret (25/24); the voice that moves 25/16 and 8 frets is C → G♯. |
| R7B2 | High | Tip (all levels): the quick change goes "to IV in bar 2 and back to I in bar 3, before the usual four bars of I". There are no four bars of I after it; the quick change is inside the first four bars. |
| R7B3 | Medium | `vl.md` summary and `readingMap.md`: VL sends "each [note] to its nearest note in the next chord". False in general (C → F♯: nearest-note sum 4, VL 6); VL is the cheapest one-to-one pairing. |
| R7B4 | Medium | Tip (Intermediate, Advanced): "Turn on TD: every chord shows how far it sounds from home." The app's model stated as what is heard; `td.md` itself says TD is "not a measure of what listeners report". |
| R7B5 | Medium | `moves.md`: neo-Riemannian transformations "developed by Richard Cohn". The theory starts with David Lewin (1982, 1987) and Brian Hyer (1989); Cohn (1996–97) is one of three. |
| R7B6 | Low | Tip (Intermediate, Advanced): "Lead over the chord marks every pentatonic note: ✓ fits the chord". At Advanced the mark is the harmonic number, not ✓. |
| R7B7 | Low | Tip (all levels): "a bar is the index across strings". The app's own fingerings bar with the ring finger too (Gm7 3x333x: 2 x 3 3 3; C9 x3233x: 2 1 3 3). |
| R7B8 | Low | Tip (Intermediate, Advanced): E7♯9 "holds both G♯ (the 3rd) and G (the ♯9)". By letter the ♯9 of E is F𝄪; G is the ♭3 (♭10). The app elsewhere insists on naming by letter. |
| R7B9 | Low | Tip (all levels): Vaughan **and Hendrix** tuned to E♭: "heavier strings, easier bends, a darker tone". Heavier strings is true of Vaughan (.013s), not of Hendrix (light, about .010–.038). |
| R7B10 | Low | `voicings.md`: "The whole G-form barre (C7 875556) plays but comes after its parts." In C major's G box the app lists only 8785xx and xxx556; 875556 is not offered there. |
| R7B11 | Low | `inversion.md`: "the quality flips: … a perfect 4th a perfect 5th". Perfect does not flip; major ↔ minor and augmented ↔ diminished do. |
| R7B12 | Low | `keyTriads.md`: harmonics 4, 5, 6 are "why a major chord sounds like one rich note", stated as the cause; the tip on the same fact says "One reason". |
| R7B13 | Low | Tip (Intermediate, Advanced): "Turn on VL: every chord shows how many frets the hand moves". VL counts the voices' half steps between pitch classes, not the travel of a hand on the neck. |
| R7B14 | Low | Key basics widget in a minor home key, and `readingMap.md` / `scale.md`: the diminished chord is called vii° without saying "of the relative major"; in the minor key on screen it is ii°. |
| R7B15 | Low, decision | `tensions.md`: the avoid notes listed for minor 7ths are "the ♭13". Sources differ on the natural 13 over a ii (Dorian) chord: Berklee texts avoid it, Levine does not. |
| R7B16 | Low | `readings.md`: "L from IV to vi turns the subdominant into the relative minor". vi is the tonic's relative minor, not IV's (that is ii). |

## Findings

### R7B1 (High): `td.md` names the wrong voice in its own worked example

- **Where:** article *Tonal distance (TD and TD₁₂)*, second paragraph, all levels that open it:
  "C → E is TD 6.97 but TD₁₂ 4.74, because G → G♯ is 25/16 as spelled (log₂25 = 4.64) while its fret step, 8
  frets, is priced with the simpler 8/5 in view (2.37)."
- **Derivation:** C major = C E G, E major = E G♯ B. G to G♯ is a chromatic half step: one fret, ratio
  (25/16) ÷ (3/2) = 25/24. It is neither 25/16 nor 8 frets. The interval that is 25/16 (two pure major 3rds,
  5/4 × 5/4) and 8 frets is **C → G♯**. Run through `td` and `td12`: the pairing is E held, G → B (5/4, 2.32 pure,
  2.37 on the frets), C → G♯ (odd limit 25, 4.64 pure, 2.37 on the frets): 6.97 and 4.74. So the totals are right
  and the voice named is wrong.
- **Should read:** "because C → G♯ is 25/16 as spelled (two major 3rds, log₂25 = 4.64) while its fret step, 8
  frets, …".
- **Places:** 1. **Evidence:** read; run through the app's functions.

### R7B2 (High): the quick-change tip describes a form that does not exist

- **Where:** tip, Blues view, Beginner, Intermediate and Advanced: "The “quick change”: many blues go to IV in
  bar 2 and back to I in bar 3, before the usual four bars of I."
- **Derivation:** the standard 12 bars are I I I I | IV IV I I | V IV I V. The quick change replaces bar 2:
  I **IV** I I | IV IV I I | … . After bar 3 there is one more bar of I and then IV in bar 5. "Before the usual
  four bars of I" says four bars of I follow, which would push the IV to bar 7 or 8. The quick change happens
  inside the first four bars and takes the place of one of them.
- **Should read:** "The “quick change”: many blues go to IV in bar 2 and back to I for bars 3 and 4, instead of
  four straight bars of I."
- **Places:** 1 tip, shown at 3 levels. **Evidence:** read (`snapshots/tips.txt`).

### R7B3 (Medium): VL defined as "each to its nearest note"

- **Where:** `vl.md` summary (also the one-line ⓘ answer for VL): "counts the half steps the notes move in all,
  each to its nearest note in the next chord"; the same words in `readingMap.md`, *Two distances*.
- **Derivation:** C major {0, 4, 7} → F♯ major {6, 10, 1}. Nearest notes: C → C♯ 1, E → F♯ 2, G → F♯ 1, sum 4,
  with two voices on F♯ and none on A♯. VL as the article's own body defines it (the cheapest one-to-one pairing)
  is C → C♯ 1, E → F♯ 2, G → A♯ 3 = 6. The summary and the body disagree whenever two notes share a nearest note.
- **Should read:** "counts the half steps the notes move in all, paired one to one the cheapest way."
- **Places:** 2 (plus the ⓘ answer drawn from the summary). **Evidence:** derived by hand; body of `vl.md`.

### R7B4 (Medium): TD tip passes the app's model off as what is heard

- **Where:** tip, Key view, Intermediate and Advanced: "Turn on TD: every chord shows how far it sounds from home."
- **Why:** TD is the app's own measure (log₂ of the odd limit, summed over a pairing). `td.md` says so and adds
  that it is "not a measure of what listeners report". The tip asserts the opposite. Example of the gap: by TD₁₂
  C → Fm (8.07) is farther than C → E (4.74), which is not a claim about perception any textbook makes.
- **Should read:** "Turn on TD: every chord shows its tonal distance from home, the app's own measure of how
  simple the ratios between the chords are."
- **Places:** 1 tip, 2 levels. **Evidence:** read.

### R7B5 (Medium): neo-Riemannian theory credited to Cohn alone

- **Where:** `moves.md`, *The math*: "These are the neo-Riemannian transformations (after Hugo Riemann; developed
  by Richard Cohn)."
- **Why:** the transformations were introduced by David Lewin ("A Formal Theory of Generalized Tonal Functions",
  1982; *Generalized Musical Intervals and Transformations*, 1987), reduced to P, L, R and set on the Tonnetz by
  Brian Hyer (dissertation 1989; "Reimag(in)ing Riemann", 1995), and developed by Richard Cohn (1996, 1997). The
  tip on the same subject is right ("theorists revived them in the 1980s and 90s").
- **Should read:** "(after Hugo Riemann; developed by David Lewin, Brian Hyer and Richard Cohn in the 1980s and
  90s)".
- **Places:** 1. **Evidence:** read.

### R7B6 (Low): the lead-marks tip does not match Advanced

"Lead over the chord marks every pentatonic note: ✓ fits the chord, ~ is the blue note, X rubs." At Advanced a
fitting note carries its harmonic number (1, 3, 5, 7, 9), not ✓ (derived from the legend code in `main.ts`). Give
Advanced its own wording or say "✓ (its harmonic number at Advanced)". 1 tip, wrong at 1 level.

### R7B7 (Low): "a bar is the index across strings"

Tip, all levels. `fingersFor` returns ring-finger bars for shapes the app offers: 3x333x → 2 x 3 3 3,
x3233x → 2 1 3 3, x5455x → 2 1 3 3; `voicings.md` says so itself ("a ring-finger barre"). Should read "a bar is
one finger across several strings, most often the index". 1 tip, 3 levels. Evidence: run through the app's
functions.

### R7B8 (Low): the ♯9 of E named G

Tip: "The “Hendrix chord”, E7♯9, holds both G♯ (the 3rd) and G (the ♯9)". E7♯9 is E G♯ B D F𝄪: a 9th above E is an
F of some kind, so ♯9 = F𝄪, which is the G fret. Players do say G, and the tip's point (major and minor 3rd at
once) is sound, but `keyNeck.md` teaches "Intervals are named by letter". Should read "G♯ (the 3rd) and the G
fret (the ♯9, written F𝄪)". 1 tip, 2 levels.

### R7B9 (Low): heavier strings, said of Hendrix

Tip: "Stevie Ray Vaughan and Jimi Hendrix often tuned down a half step, to E♭: heavier strings, easier bends, a
darker tone." Both tuned to E♭. Vaughan did it with heavy strings (.013 sets); Hendrix used light ones (about
.010–.038), and is usually said to have tuned down for his voice and the feel. Drop "heavier strings", or give
it to Vaughan alone. 1 tip, 3 levels.

### R7B10 (Low): 875556 "comes after its parts" but is not listed

`voicings.md`: "The whole G-form barre (C7 875556) plays but comes after its parts." Run through `boxShapes`:
C major's G box (frets 4–8) lists C7 as 8785xx and xxx556 only. The shape exists and fingers (4 3 1 1 1 2), so
"plays" holds; "comes after" does not, since it is never offered in that box. Either list it last or say "is left
to its parts". 1 place. Evidence: run through the app's functions (C major only).

### R7B11 (Low): "the quality flips"

`inversion.md`: "The numbers add to 9 and the quality flips: a major 3rd becomes a minor 6th, a perfect 4th a
perfect 5th". Standard rule: major ↔ minor, augmented ↔ diminished, perfect stays perfect. The example is right;
the rule as worded is not. 1 place.

### R7B12 (Low): one cause stated as the cause

`keyTriads.md`: "Harmonics 4, 5 and 6 are C E G, the C major chord, which is why a major chord sounds like one
rich note." Harmonic fusion is one accepted account, not the whole one; the tip says it correctly ("One reason a
major chord sounds like one thing"). Should read "which is one reason …". 1 place.

### R7B13 (Low): "how many frets the hand moves"

Tip: "Turn on VL: every chord shows how many frets the hand moves to reach it from home." VL is the sum of the
voices' half steps between pitch classes, the short way round, whatever the octave or string. C → G is VL 3, yet
between two real grips the hand may move not at all or five frets. Should read "how many half steps its notes
move in all". 1 tip, 2 levels.

### R7B14 (Low): vii° in a minor home key

In a minor key the Key basics widget labels the diminished chord "B° (vii°)" (A minor) and says "is vii°"; it does
say at the top that the steps build the relative major, so it is not wrong, but in the key on screen B° is ii°.
`readingMap.md` ("its diminished chord vii°") and `scale.md` ("the diminished triad vii°") say the same with no
major-key qualifier. Should read "vii° of C major (ii° in A minor)" where the home is minor. 12 minor keys in the
widget, 2 article sentences. Evidence: widget rendered in 24 keys.

### R7B15 (Low, decision): the natural 13 over a minor 7th

`tensions.md`: avoid notes are "the 11 over a major chord (C over G), the ♭13 over a minor 7th". Right by the
half-step rule the app uses. Sources differ on one more: the natural 13 over a ii chord (B over Dm7, a tritone
with the ♭3, hinting at G7). Berklee chord-scale texts (Nettles and Graf) list it as avoided; Levine lists no
avoid note in Dorian. Commonest in guitar teaching: Dorian's 6 is its color note and is played. If the app keeps
the half-step rule, the article could say that this is the rule it uses and that some texts also avoid the 13 on
ii.

### R7B16 (Low): "the relative minor" of what

`readings.md`: "L from IV to vi turns the subdominant into the relative minor." F → Am in C: correct move, and Am
is the key's (the tonic's) relative minor. Read literally the subdominant's relative minor is Dm (ii). Should read
"into the key's relative minor, vi". 1 place.

## Checked and sound

Counts are statements or values checked by derivation.

- **Ratios and cents (41 values):** 3/2 = 702.0¢, 5/4 = 386.3¢, 6/5 = 315.6¢, 7/4 = 968.8¢ and their offsets from
  the frets (−2.0, +13.7, −15.6, +31.2); 9/8 204¢, 10/9 182¢, 16/15 112¢ and their order in the just major scale
  (product 2); the scale's offsets 0, +4, −14, −2, +2, −16, −12¢ and "12 to 16 cents" for the 3rd, 6th and 7th;
  32/27 = 294¢; 81/80 = 21.5¢; 128/125 = 41¢; Pythagorean comma 23.5¢; 45/32 = 590¢, 64/45 = 610¢, 36/25 = 631¢;
  ii as 10 : 12 : 15 on 10/9; natural minor 1, 9/8, 6/5, 4/3, 3/2, 8/5, 9/5 from the major's 5/3; inversion 2/r.
- **The map's geometry and wrap (9):** edges 5th, major 3rd, minor 3rd and their right-to-left inversions; the
  minor-3rd edge's length equals log₂5; (4, −1) = 24 half steps and (0, 3) = 12; determinant 12, so 12 points;
  the band's F at (3, −1) is 27/20, a comma above 4/3; the tip's C–F♯ as three edges, log₂45 = 5.49.
- **TD, TD₁₂ and VL numbers (14):** log₂3, 5, 9, 15, 25; C → G 4.75 / 4.77 with its pairing and the 7.08 of VL's
  pairing; C → E 6.97 / 4.74; C → Fm VL 2, TD₁₂ 8.07; 8 frets priced 2.37; VL C → G = 3; the VL formula. All
  agree with `td`, `td12`, `vl`. TD and TD₁₂ are labelled as the app's own in `td.md` and `readingMap.md`, with
  Partch credited only for the limit idea (*Genesis of a Music*, 1949: correct).
- **Scales, modes, degrees (22):** the seven modes' formulas, their grouping and brightness order; W W H W W W H
  and Dorian's rotation; minor pentatonic 1 ♭3 4 5 ♭7 (A C D E G) as three roots and their ♭7s; major pentatonic
  1 2 3 5 6, its chain of fifths, its two notes shared with the minor, the 8 and 9-note unions, the shape three
  frets lower with the root under the fourth finger; D Dorian from D; relative minor spelled in all 12 keys by the
  widget, including D♯ minor with C𝄪 and V = A♯.
- **Harmony and function (24):** primary triads and their harmonic chain; vi and iii between, ii and the comma;
  the scale's one tritone and its resolution; V7's 7̂ and 4̂ to 1̂ and 3̂ (♭3̂ in minor); tritone substitution
  (D♭7 for G7, A♭7 for D7) and the 3rd ↔ 7th swap; secondary dominant D7 → G; P, R, L and what each keeps;
  G's neighbors Gm, Em, Bm; chord membership of three major keys; pivot chord; Picardy third; authentic and
  plagal cadences; the 12-bar form; tensions 9 11 13 over G7; altered tensions; Am over Dm7 = Dm9; inversions
  and their slash names.
- **Fingerings and shapes (34):** every shape quoted, fretted out: Esus4 022200, C9 x3233x, B7 x21202, Bø7 x2323x
  and 7877xx and 7x776x, C7 875556, drop-3 3x343x / 3x443x / 3x333x (root, 7th, 3rd, 5th: confirmed as drop 3 of
  the 3rd-inversion close voicing), A7 x02020, A6 x02222, Cmaj7 x32000 and 875557 and xxx557, F 133211 and xx3211
  and the G-form 13-12-10-10-10-(13), Dm7 xx0211, Dsus4 xx0233, D xx0232, D9 x5455x, B♭ x10331, G 355433 and
  x-10-12-12-12-10, Bm 799777; the 16 fingerings quoted all match `fingersFor`; the three box examples (G major's
  C box 7–10, C major's A box 2–6 and D box) match `boxes` and `boxShapes`.
- **History and repertoire (14):** Euler 1739; Riemann and the 1980s–90s revival (tip); "Creep" G B C Cm and the
  P move; C → E as two map steps with one note kept; "Oye Como Va" Am7–D9, A Dorian; "Scarborough Fair" Dorian;
  "Sweet Home Alabama" D C G with both hearings named; B.B. King's vibrato and Lucille; Albert King's flipped
  guitar; E♭ tuning; CAGED; G–B tuned a major 3rd; barbershop thirds; the 7th harmonic 31¢ under the ♭7 fret.
- **Level fit:** each of the 32 Beginner tips points at a control Beginner has (P/R/L badges, Scale boundary,
  Circle of 5ths, Chord box, boxes, Chord Shape numbers, Fingers) and none leads to vl, td, color, comma or
  tuning; the Beginner wordings of the tritone, 7th-harmonic and neck tips are true. "Four of the five pentatonic
  notes fit over the IV" holds by derivation (over D7: A, C, D, E fit; G is the 11 against F♯) and by the app's
  marks.
