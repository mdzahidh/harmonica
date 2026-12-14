# Review RR2, pass B: the map, the circle of fifths, the note panel, the test derivations

2026-12-14. Independent review of what changed between `rr2-start` and `HEAD` in the map, the circle, the note
panel and the comments in `tests/theory.test.ts` / `tests/notes.test.ts`. Judged against standard theory, by
derivation. Nothing was fixed.

How each finding was established: **RAN** = a sweep of the pure code over all 24 keys (flat map and circle model,
every note: names, degree, panel reading, pure pitch); **SAW** = the running app in WebKit and/or Chromium
(screenshot or the DOM text of the map and panel); **READ** = code only.

Summary: 1 High, 5 Medium, 4 Low, 3 convention questions. The numbers (ratios, cents, harmonics, fret offsets) are
right everywhere they were checked; the problems are in which name and degree a lattice point gets, and in what
the circle shows.

---

## High

### H1. D♯ minor and G♯ minor: the leading tone is drawn "D (♭1)" / "G (♭1)" and the panel calls it off the scale

- **Where.** `/#3m` (D♯ minor) and `/#8m` (G♯ minor), all three levels, flat map. The note a major 3rd above the
  root of the chord the map now labels **(V)** (A♯ in D♯ minor, D♯ in G♯ minor).
  - Map label: `D (♭1)` with `C𝄪` in italics under it (Beginner: `D (♭1)` only). G♯ minor: `G (♭1)` / `F𝄪`.
  - Panel, Intermediate (SAW, D♯ minor): "**D** note · also C𝄪", "Off the D♯ minor scale · degree ♭1",
    "♭1, the same pitch as 7: the raised 7th of harmonic minor…", "The key's chords that hold D: **A♯ (V) its 3rd**,
    A♯7 (V7) its 3rd".
  - Panel, Beginner (SAW, G♯ minor): "**G** note", "Off the G♯ minor scale", "It is not one of the key's seven
    notes.", "Chords in G♯ minor with G in them: D♯ (V), D♯7 (V7)".
  - In the ten other minor keys the same point reads `G♯ (7)` (A minor) and the panel says "The raised 7th of
    A minor · degree 7" / Beginner "Not in the plain minor scale: raised a half step, it is the leading tone, used
    in the key's V and V7" (SAW, A minor).
- **Why it is wrong.** A♯ major is A♯–C𝄪–E♯ (3rds by letter: A–C–E). A♯ up to D is a diminished 4th, not a 3rd, so
  "A♯ (V) · its 3rd" under "chords that hold D" is false as spelled. The leading tone of D♯ minor is C𝄪, degree 7
  (D♯ major: D♯ E♯ F𝄪 G♯ A♯ B♯ C𝄪). "♭1" is letter-correct for the name D but is not the function of this
  point: the lattice point is 15/8 above the tonic (1088.3¢), the major 7th; a ♭1 (diminished octave) is 48/25
  (1129.3¢), 41.1¢ (128/125) higher, and the map has that point too. So the key's own leading tone gets the degree
  of a different lattice point, and the "raised 7th" heading and Beginner sentence that every other minor key gets
  are lost in these two keys.
- **Cause (READ).** Where the lattice spelling has a double sharp the map puts the fret's plain name first, and the
  degree, the panel heading, the `raised` test (`/7/.test(mapDegree)`) and the off-scale reading all follow that
  first name.
- **Same cause, smaller effects (RAN, all on the flat map):**
  - D♯ minor Picardy 3rd: `G (♭4)` / `F𝄪`, panel "♭4, the same pitch as 3: the Picardy third" (the point is 5/4).
  - Sharp major keys: the point 25/16 (772.6¢, the augmented 5th) reads "**♭6**: borrowed from the parallel minor
    (iv, ♭VI). As ♯5, it leads up to 6" in F♯ major (`D (♭6)` / `C𝄪`, SAW at Advanced beside "From F♯: 25/16") and
    B major (`G (♭6)` / `F𝄪`); in C major the same point reads, correctly, "♯5: it leads up to 6: the 3rd of
    V7/vi". The minor 6th is 8/5 (813.7¢), another point of the map, 41.1¢ away.
- **What would be right.** For the degree and the panel's reading, follow the lattice point's own spelling (C𝄪 = 7,
  the raised 7th; F𝄪 = 3; C𝄪 in F♯ = ♯5), whatever name is drawn first for the guitar; or, if the plain name must
  lead, draw no degree beside it and still give the panel its "raised 7th" reading. Never "A♯ (V) · its 3rd: D".

---

## Medium

### M1. Circle of fifths, minor keys: the leading tone exists only as "♭1", in 11 of 12 keys

- **Where.** Circle of 5ths on, any minor key except B♭ minor, all levels (RAN all 12; SAW A minor DOM).
  A minor: the corner shared by the E major triangle is `A♭ (♭1)` / `G♯` (Beginner: `A♭ (♭1)`), and the Picardy
  3rd is `D♭ (♭4)` / `C♯`. No point on the circle reads `G♯ (7)` or `C♯ (3)`. In C♯, F♯, G♯ and D♯ minor there is
  no second name at all: `C (♭1)`, `F (♭1)`, `G (♭1)`, `D (♭1)`. Clicking it gives the panel of H1: "Off the
  A minor scale · degree ♭1 … The key's chords that hold A♭: E (V) its 3rd".
- **Why.** E major is E–G♯–B; G♯ is degree 7 of A minor, the note the app itself calls "the real pull home". On
  the circle each position has one first name, taken from the lattice copy that falls in the ring's window
  (8 fifths flatward to 3 sharpward of the tonic), so the leading tone (5 fifths sharpward) is always shown by
  its flat-side copy. The result: on the circle the key's dominant has a wrongly spelled 3rd and the leading tone
  is "not one of the key's seven notes" with no word about V at Beginner.
- **Right.** On the circle, name a position by its role in the home key first (G♯ (7), C♯ (3), F♯ (6) in A minor),
  the other spelling second.

### M2. Circle of fifths, minor keys: the major dominant has no numeral

- **Where.** Circle on, every minor key (RAN 12/12; SAW A minor, WebKit): the outer ring reads `F (VI)  C (III)
  G (VII)  D  A  E  B …`, `Dm (iv)  Am (i)  Em (v)`. `E` has no `(V)`. The flat map of the same key reads
  `E (V)`, and the note panel's own line says "…and V for the major dominant".
- **Why.** One chord, two answers, in the view whose whole subject is the dominant relation. With Color =
  function, the unnumbered E also gets no function color there (READ).
- **Right.** `E (V)` on the circle as on the map.

### M3. Circle of fifths, Advanced: "Pure pitch" is given for a point that stands for several pure pitches

- **Where.** Circle on, Advanced, click a note (SAW C major, outer-ring C): "From C: 160/81 (3⁻⁴·5 on the
  lattice), 1178.5¢ above C, octaves folded." / "Its fret is 0¢ above C: the pure interval is −21.5¢ from it."
  RAN, C major outer ring: D♭/C♯ "20480/19683 (3⁻⁹·5), 68.7¢"; A♭/G♯ "10240/6561, 770.7¢"; middle ring E
  "81/64, 407.8¢ … E is the 81st harmonic of C" beside outer-ring E "5/4".
- **Why.** Each number is correct for the lattice point named (1200·log₂(160/81) = 1178.5; 81/64 = 407.8). But the
  rings are closed by 12 fifths, which only 12-TET allows: a ring position is every (a + 12k, b), copies a
  Pythagorean comma (23.46¢) apart, and the app shows whichever copy lies in its window. The triangles that cross
  the seam show it: E major on the circle is drawn E–G♯–B with the G♯ corner at (−8, 1); the pure 3rd of that E
  (81/64 × 5/4 = 405/256, 794.1¢) is not the 770.7¢ the panel gives for the corner, it is 23.5¢ above it. So the
  circle offers one "pure pitch" for a point where pure tuning has no single value, and "1178.5¢ above C" for a
  note labelled C (1) will confuse rather than teach.
- **Right.** Say less: no Pure pitch section (and no ratio hover) on the circle, or one line saying the circle
  closes only in 12-TET and the pure pitches are on the map.

### M4. Advanced hover over a note: a ratio and a cent value that do not belong together

- **Where.** Advanced, flat map and circle, hover a note (SAW the `<title>` text, C, A minor, F♯): "G: pure ratio
  3 above C, 702.0¢; its fret is 700¢, +2.0¢ away"; "F: pure ratio 3⁻¹ above C, 498.0¢"; "D: pure ratio 3⁻²·5
  above C, 182.4¢"; "B: pure ratio 3·5 above C, 1088.3¢".
- **Why.** 1200·log₂3 = 1902.0¢, not 702.0; 3⁻¹ is 1902¢ *below* C, not 498¢ above; 3⁻²·5 = 5/9 is below C. The
  cents are those of the octave-folded ratio (3/2, 4/3, 10/9, 15/8) but the hover prints the unfolded lattice
  monomial as "pure ratio … above" and never says octaves are folded. The note panel says the same thing
  correctly: "From C: 10/9 (3⁻²·5 on the lattice), 182.4¢ above C, octaves folded."
- **Also (SAW).** The hover names the note by the lattice's first spelling while the map draws the plain one first:
  over `G (♭2)` in F♯ major the hover starts "F𝄪: pure ratio…", over `A` (a repeat) in C major "B𝄫: …". And on
  those notes the circle element carries two `<title>`s; a browser shows the first, so at Advanced the explanation
  "G on the guitar. On the lattice this point is F𝄪…" is never seen.
- **Right.** The panel's wording in the hover: "G: 3/2 above C (3 on the lattice), 702.0¢, octaves folded; its
  fret is 700¢, 2.0¢ below".

### M5. Note panel: "the key's chords that hold X" is by pitch class, beside a pure pitch that is by lattice point

- **Where.** A minor, click `A♭ (♭1)` (the point 3·5⁻² from A), Advanced (SAW): "The key's chords that hold A♭:
  E (V) its 3rd, E7 (V7) its 3rd" and, below, "Pure pitch: From A: 48/25 (3·5⁻² on the lattice), 1129.3¢".
  Beginner (SAW): "It is not one of the key's seven notes." then "Chords in A minor with A♭ in them: E (V),
  E7 (V7)". The same in every minor key for its ♭1 point (RAN).
- **Why.** E's 3rd is G♯, 15/8 above A (1088.3¢). The point clicked is 48/25: (48/25)/(15/8) = 128/125 = 41.1¢
  away, and it is A♭, a diminished 4th above E. The panel contradicts itself at Advanced and misspells at every
  level.
- **Lesser case, Low.** C major, click the D of ii (10/9) (SAW): "chords that hold D: G (V) its 5th, G7, Dm (ii) its
  root, B° its 3rd" above "From C: 10/9". G's 5th is the other D, 9/8, 21.5¢ higher. True of the fret, but the
  milestone's point was that the two Ds differ; the panel does not say which chords use this one.
- **Right.** List a chord only where the note as spelled is a chord tone (A♭: none of the key's chords), and for
  the comma case either mark the chords that use this point or leave the list to the pitch and say so.

---

## Low

### L1. Degrees no player uses appear on used notes: ♭1, ♭4, 𝄫7

- **Where (RAN, every minor key, flat map; SAW A minor at Beginner).** A minor: `A♭ (♭1)`, `D♭ (♭4)`. G♯ minor:
  `F (𝄫7)`, `C (♭4)`, `G (♭1)`. D♯ minor: `C (𝄫7)`, `G (♭4)`, `D (♭1)`. Panel: "Off the A minor scale · degree ♭1".
- **Why.** By letter they are right (A to A♭ is a diminished octave; G♯ to F a diminished 7th), so this is not an
  error apart from H1 and M1. But "♭1" is not a degree guitarists or textbooks use, and at Beginner it is the only
  thing written on the note. Better to say less: no degree on a point whose name is not one of the twelve usual
  degree names (1, ♭2, 2, ♭3, 3, 4, ♯4/♭5, 5, ♯5/♭6, 6, ♭7, 7).

### L2. Faded repeats put the stranger spelling first

- **Where (RAN; SAW C major).** C major: `F♭ | E`, `C♭ | B` on repeats of scale notes. D♭ major and B♭ minor:
  `A♯ | C𝄫` for the pitch B♭ (B♭ minor's own tonic). No degree is drawn and a click goes to the note's own copy,
  so nothing false is said; it only reads oddly. The key's spelling first would be consistent with the used notes.

### L3. Panel wording at a comma from the tonic

- "1178.5¢ above C … Its fret is 0¢ above C: the pure interval is −21.5¢ from it" (160/81; circle, see M3) and,
  for 81/80, "21.5¢ above A … fret 0¢". Correct arithmetic, awkward reading; "a comma (21.5¢) below/above the
  tonic" would say it.
- High harmonic numbers are true but teach nothing: "A♯ is the 225th harmonic of C", "F♯ is the 729th harmonic of
  C" (circle), "C is the 243rd harmonic of D♭". Consider stopping at 15 or so (3, 5, 9, 15).

### L4. Comments in `tests/theory.test.ts` that overstate

- **V7 → I.** "The table takes D → E, which reaches every note of C". With G held, D → C also gives every note
  (G C C E); D → E gives G C E E. Both are complete, so that is not a reason for D → E. The textbook preference
  stated next (D → C, root doubled) is right. For E7 → Am the comment does not note the same point: B → C (+1)
  doubles the 3rd with D → C; the textbook line is B → A (2 down to 1).
- **Same comment.** "its tritone resolves by half step inward (major) or by step (minor)": inward only when it is
  voiced as a diminished 5th (B below F → C–E); as an augmented 4th (F below B) it opens outward to E–C. In minor
  only the 7th moves a whole step (D → C); the leading tone still moves a half step (G♯ → A).
- **Moves.** "The moves themselves follow from the bends above (each lands on a chord tone)": the list the test
  pins includes `bend C→D ♭3→4` over A7 and `bend G→A ♭7→1` over E7, both marked `X` (not a chord tone: D is A7's
  4th, A is E7's 11th), and `bend D→E` over D7 lands on its 9th.
- None of these is shown to a user; the expected values themselves are sound.

---

## Convention questions (not errors)

- **C1. "Degrees count from the tonic, A, against the major scale."** This is the guitar and jazz numbering
  (1 2 ♭3 4 5 ♭6 ♭7 for natural minor); classical degree numbers call C the 3rd degree of A minor. The line says how
  the app counts but, unlike the numerals sentence beside it, does not call it a convention. At Beginner the heading
  "Note ♭3 of A minor" stands with only that line to explain it.
- **C2. Notes ♭3 ♭6 ♭7, chords III VI VII.** The panel states both and calls the numerals a convention; the
  off-scale lines are consistent with it (♭II for the Neapolitan in minor; i, ♭III, ♭VI as mixture in major). Sound,
  but it is two systems on one screen, and a teacher will be asked why C is "♭3" and its chord is "III".
- **C3. Two names on the key's own chords.** F♯ major draws `G♯m / A♭m (ii)`, `C♯ / D♭ (V)`, E major `F♯m / G♭m
  (ii)`. The first name is right; the second is not a chord of the key (the notes dropped the second name's degree
  this milestone for the same reason). Not changed in this milestone.

---

## Checked and found correct

- **Spelling and degrees of the key's own notes, 24 keys, flat map and circle (RAN).** Every used note that is a
  scale pitch is drawn with the key's spelling and its degree against the major scale (D♯ minor: D♯ 1, E♯ 2, F♯ ♭3,
  G♯ 4, A♯ 5, B ♭6, C♯ ♭7; F♯ major: E♯ 7; D♭ major: G♭ 4). The map's label degree, the panel heading's degree and
  the panel's own degree agree on every used note (0 mismatches). Second names carry no degree. No carets.
- **Tonic names** (D♭, F♯ major; C♯, D♯, G♯, B♭ minor) and the star on the tonic in all 24 keys.
- **Minor-key chord labels on the flat map (RAN 12, SAW A minor):** i, iv, v, III, VI, VII, ii° on the tritone
  label, and the major triad on the 5th as (V), spelled as the key spells it (E in A minor, A♯ in D♯ minor).
  Diminished labels: D♯° (E major), E♯° (F♯ major, D♯ minor), A♯° (B major, G♯ minor), not the flat spellings.
- **Pure pitch numbers (RAN, every note of every key, recomputed as 1200·log₂):** the folded ratio, its cents, the
  fret, and the offset all agree, e.g. 9/8 203.9 (+3.9), 10/9 182.4 (−17.6), 5/4 386.3 (−13.7), 6/5 315.6 (+15.6),
  4/3 498.0 (−2.0), 16/15 111.7, 45/32 590.2, 25/16 772.6, 27/20 519.6, 48/25 1129.3. Measured from the key's
  tonic in every key, minor included (A minor: C 6/5, F 8/5 and 81/50, D 4/3 and 27/20, G 9/5 and 16/9).
- **Harmonic lines:** "X is the nth harmonic of home" only where both steps are upward (n = 3ᵃ5ᵇ: G 3rd, E 5th,
  D 9th, B 15th), "home is the nth harmonic of X: X lies under home" only where both are downward (F 3rd, A♭ 5th,
  B♭ 9th, D♭ 15th); nothing claimed for mixed directions (10/9, 5/3, 6/5). Correct.
- **Off-scale reading lines (RAN, both spellings of each pitch, C, A minor, F♯, D♯ minor):** ♭2 Neapolitan /
  Phrygian; ♯1 = 3rd of V7/ii; ♭3 blue note and mixture; ♯4 Lydian, 3rd of V7/V; ♭5 blues passing note; ♭6 from
  iv, ♭VI; ♯5 = 3rd of V7/vi; ♭7 Mixolydian, ♭VII, 7th of V7/IV; in minor ♭2 (♭II), 3 Picardy, ♯4 = 3rd of V7/V,
  6 melodic/Dorian making IV, 7 leading tone making V and V7. Each holds by spelling; the note's own reading comes
  first and an unlisted spelling says "the same pitch as …".
- **"Worth knowing" facts:** major tritone 7–4 in V7 and vii°; natural minor tritone 2–♭6 in ii° and iiø7, V7's own
  7–4; ♭7 a whole step below home. Correct. No ratio or cents in the by-pitch-class facts any more.
- **Key's chords on a note:** triads and 7ths by stacked 3rds (Imaj7, ii7, V7, viiø7; in minor i7, iiø7, IIImaj7,
  iv7, v7, VImaj7, VII7, plus V7 "with the raised 7th (harmonic minor)"). Correct.
- **Circle of fifths, clicks (SAW, C major, WebKit and Chromium):** each of the 24 outer triangles, clicked at its
  center, opens its own chord's panel (the one miss, E♭m, was the neck dock lying over the bottom of the circle at
  1440×1000, not a neighbor's name catching the click).
- **Test derivations that hold:** K30 (E7 and A7 for F♭7 and B𝄫7, notes E G♯ B D and A C♯ E G); E7 → Am voices;
  the 12-bar form and blues scale in A; the fit counts 3 / 4 / 2 with the 11th as the avoid note; the bends and the
  6 → ♭7 of each chord; D♯ minor's ♭6 and ♭7; every ratio and cent value in `tests/notes.test.ts`. Code comments:
  ♭7 as 9/5 at (2, −1); 6/5 = (3/2)/(5/4) as harmonics 5 and 6 of a root a major 3rd below; 7/6 = 267¢.

## Not covered

- The chord panel and the neck (pass A). The Blues view's note panel beyond reading the diff. Firefox.
- Seen in passing, outside this scope: at 1440×1000 the neck dock covers the lower part of the circle, so its
  bottom chords cannot be clicked until the dock is moved or closed.
