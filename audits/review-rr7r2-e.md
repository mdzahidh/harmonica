# Review RR7.1 (fresh, second round), pass E: the ⓘ popups, the map and what is written on it, the note panel

Date: 2026-12-15 · commit 60deeb9 (branch `key-story`) · read-only review, no code changed.

## Method

- Role and standard: `docs/MUSICIAN_BRIEF.md`, `AGENTS.md` (Your role), `docs/GOALS.md`, CLAUDE.md (What counts as
  correct, Locked), `AUDIT.md` §1–§2, the decisions table of `docs/TASKS.md`. No earlier review, register, log or
  commit message was read. The locked geometry and the numbers VL, TD, TD₁₂ were taken as definitions.
- Evidence is of two kinds, said per finding: **run** (the app's own pure functions, swept by scripts kept outside the
  repo) and **code** (derived from the source). Nothing was seen in a browser: layout, colors and what a hover
  actually lands on are not covered.
- Sweeps, all 24 keys:
  - the map's labels as `mapView.ts` composes them from `homeMap()`: every triangle (name, numeral, faded or not,
    Beginner's one name) and every note (names, degree, Beginner's one name), on the flat map and on the rings;
  - the diminished chord's label and the tritone's ends;
  - the Advanced hover (ratio, cents, fret) for every note, with the ratio recomputed as 3ᵃ·5ᵇ folded into the octave;
  - `purePitch()` for every used note (552 lines), cents recomputed by hand for C major and A minor;
  - `noteInKey()` and the note panel's heading logic for every used note (576 notes), at Beginner and Intermediate;
  - the popups' facts `moves`, `v7`, `toAny`, `readings`, `into`, `sub`, `keys` with **every** non-faded chord of
    the map picked, at Beginner and Advanced (8,064 sentences), beside `snapshots/popups.txt` (home chord only).
- Read in full: `snapshots/popups.txt` (answers at three levels; C major, C minor, D♯ minor, F♯ major closely, the
  rest by unique lines), `snapshots/tips.txt`, `info.ts`, `infoFacts.ts`, `homeMap.ts`, `notes.ts`, `notePanel.ts`,
  `rings.ts`, `guide.ts`, the label, tooltip and legend code of `mapView.ts` and `main.ts`.
- Derivations are by pitch class, letter spelling and just ratios (cents = 1200·log₂).

Counts: **0 High, 7 Medium, 9 Low.**

## Findings

### RR2E1 · Medium · Beginner's note panel carries Roman numerals

- **Where:** note panel, Beginner, every key (code: `notePanel.ts`, `chordRow` always appends
  `(${shownNumeral(numeral, key)})`; `notes.ts` `CHORD_TYPES[].use`).
- **Text:** C major, note F: "Chords in C major with F in them" → "F (IV)", "G7 (V7)", "Dm (ii)", "B° (vii°)".
  A minor, note G♯: "E (V)", "E7 (V7)". Under "Chords built on F": "Bright and stable: home in a major key, and its
  I, IV and V." and "The darker twin: home in a minor key, and ii, iii, vi in a major one."
- **What is wrong:** decision 25 (kept by 26, and the brief §3): Beginner has no Roman numerals in the panel; only
  the map keeps them, as marks. The chord panel obeys; the note panel does not. Nothing false is said, but it is at
  the wrong level and contradicts an agreed decision.
- **Proposed:** at Beginner drop the bracketed numeral from the rows, and give the two triads Beginner wording with
  no numerals ("Bright and stable: the home chord of a major key." / "The darker twin: the home chord of a minor
  key.").
- **Requirement:** LVL-3 (by decision 25); UXC (the two panels behave differently).

### RR2E2 · Medium · Beginner's map gives one fret two names in C♯, D♯, F♯ and G♯ minor

- **Where:** flat map, Beginner (run: `oneNoteName` over every used note).
- **Text:** C♯ minor: "B♯ (7)" in the upper rows and "C (7)" in the row below the key. F♯ minor: "E♯ (7)" and
  "F (7)". D♯ minor: "C𝄪 (7)" and "D (7)"; "B♯ (6)" and "C (6)". G♯ minor: "F𝄪 (7)" and "G (7)"; "E♯ (6)" and
  "F (6)". The other 20 keys give each fret one name.
- **What is wrong:** Beginner is promised one name per note (decisions 21 and 26, the brief). Here the same fret,
  with the same degree, reads two ways on one screen. The panels then disagree too: clicking "B♯" opens "The raised
  7th of C♯ minor … used in the key's V and V7"; clicking "C (7)" opens "Outside C♯ minor. It is not one of the
  key's seven notes." (the heading is computed by letter: C against C♯ is no 7th).
- **Derivation:** pitch class 0 in C♯ minor is the raised 7th; by the key's letters it is B♯ (G♯–B♯–D♯ is V). The
  second point's lattice name is C (a diminished octave from C♯), and the code keeps a name only if it is not
  "theoretical", so C wins there while the key's own B♯ wins above.
- **Proposed:** one rule for Beginner: where a fret is one of the key's own notes (the raised 6th and 7th included),
  every point on that fret takes the key's name, and its panel is the same panel.
- **Requirement:** LVL-3 (one name), THEORY-9 (heading and description agree), G9.

### RR2E3 · Medium · Degrees no musician uses on the map and in the note panel: ♭1, 𝄫7 (and ♭4)

- **Where:** flat map and note panel, Intermediate and Advanced, minor keys (run). The rings are clean.
- **Text:** "C (♭1)" in C♯ minor, "F (♭1)" in F♯ minor, "D (♭1)" and "C (𝄫7)" in D♯ minor, "G (♭1)" and "F (𝄫7)" in
  G♯ minor. Note panel: "Outside C♯ minor · degree ♭1", "♭1, the same pitch as 7: the raised 7th of harmonic
  minor…". Also "♭4" in ten minor keys ("D♭ (♭4) / C♯" in A minor, "F (♭4)" in C♯ minor, "A♭ (♭4) / G♯" in E minor).
- **What is wrong:** the labels are consistent by letter (C♮ against C♯ is a diminished unison), but "♭1" is not a
  scale degree anyone teaches, and 𝄫7 is a chord-tone name (the diminished 7th's), not a degree in a key. In F♯
  minor a player reads F♮ as the leading tone; Beginner's map says "F (7)" at the very point where Intermediate
  says "F (♭1)", so the higher level does not add, it contradicts. ♭4 is defensible (the diminished 4th; the altered
  scale has it) and is listed for completeness.
- **Proposed:** say less: where the letter count gives a degree outside 1 ♭2 2 ♭3 3 ♯4/♭5 5 ♯5/♭6 6 ♭7 7 (and ♯1 ♯2
  ♯6 in major), draw the note's name with no degree, as the map already does for the plain name over a
  double-sharp point, and let the panel say "the same fret as 7 (B♯)".
- **Requirement:** THEORY-9; LVL-2 in spirit (a higher level only adds).

### RR2E4 · Medium · Beginner names F major "E♯" and F minor "E♯m" in F♯ major and D♯ minor

- **Where:** Beginner map (flat and rings), then the panel and the ⓘ facts that follow the pick (run:
  `beginnerChordName`).
- **Text:** the triangles Intermediate draws as "F / E♯" and "Fm / E♯m" are "E♯" and "E♯m" at Beginner. The `into`
  popup then says "In F♯ major, the first chord that leads into E♯ is C7." and "…into E♯m is C7."; F♯ major's own
  loop adds "the first chord that leads into A♯ is E♯7".
- **What is wrong:** E♯ major is E♯–G𝄪–B♯. It is the right letter for V of iii in F♯ major, but it is not how a
  player names the chord, it puts a double sharp in a Beginner's panel, and it pairs with C7 from the other side
  (C–E–G–B♭ into E♯–G𝄪–B♯). The function's own rule is "never a root on E♯, B♯, F♭, C♭"; the key-scale shortcut
  runs first and bypasses it. Beginner ends up with the harder name than Intermediate.
- **Proposed:** apply the "no theoretical root, no double accidental in the chord" test before taking the key's
  letter for a chord that is not one of the key's own seven: F, Fm.
- **Requirement:** SPELL-2, LVL-3.

### RR2E5 · Medium · "TD" written where the figure is TD₁₂

- **Where and text:**
  - color key with Color = VL (`core/colour.ts` `levelText`): "Dots = tonal distance band" → "near (TD < 5.5)",
    "far (TD 5.5–7.5)", "remote (TD ≥ 7.5)";
  - tips, Intermediate and Advanced: "Turn on TD: every chord shows its tonal distance from home…", "Color by TD or
    VL to paint every chord…";
  - the `color` popup's answer, Intermediate and Advanced: "…or its distance from home (TD or VL)."
- **What is wrong:** decision 17: every figure on screen is TD₁₂, and plain "TD" means the pure measure only. The
  bands 5.5 and 7.5 are TD₁₂ thresholds; the buttons the tips point at are labeled "TD₁₂". C → E is 4.74 by TD₁₂
  and 6.97 by pure TD, so "TD < 5.5" names the wrong one of two different numbers. (The lore tip "Each edge … pure
  tonal distance (TD): C–G … 1.58; C–F♯ … 5.49" is the correct use: log₂3 = 1.585, log₂45 = 5.49.)
- **Proposed:** "near (TD₁₂ < 5.5)" etc.; "Turn on TD₁₂"; "Color by TD₁₂ or VL"; "(TD₁₂ or VL)".
- **Requirement:** MODEL-5.

### RR2E6 · Medium · The `into` popup: "secondary dominant" of a chord the key has no place for, and numerals that do not fit the names

- **Where:** `into` fact, Advanced (and Intermediate), any key, chord picked outside the key (run; the words are the
  panel's first row, quoted by the popup).
- **Text:**
  - "In C major, the first move that leads to G♭ is D♭7: secondary dominant." (348 of 576 key-and-chord pairs end
    "secondary dominant", most with no numeral);
  - "In C major, the first move that leads to B is F♯7 (V7/VII): secondary dominant." (one such in every major key);
  - "In C major, the first move that leads to D♯m is A♯7 (V7/♭iii)", "…to G♯m is D♯7 (V7/♭vi)".
- **What is wrong:**
  - A secondary (applied) dominant is the dominant of a chord of the key other than the tonic; that is what the
    slash numeral says. D♭7 → G♭ in C major tonicizes no degree of C: it is G♭'s own dominant. The popup's `v7`
    fact already says it correctly for the same pick ("D♭7 → G♭ works from anywhere").
  - "VII" for B major in C major is not in decision 23's list (diatonic, mixture, ♭II, applied chords, the mediants
    of I); an analyst reads B as V of iii. "V7/VII" is a numeral no analyst writes.
  - ♭iii of C is E♭m and its dominant is B♭7. "A♯7 (V7/♭iii)" pairs a flat numeral with sharp letters: A♯7 is
    A♯–C𝄪–E♯–G♯.
- **Proposed:** where the target has no numeral, the term is "its own dominant 7th" (no "secondary"); B major gets
  no numeral of its own, so F♯7 → B names its target only; where the numeral is ♭iii or ♭vi, spell the pair from
  the flat side (B♭7 → E♭m) or show no numeral.
- **Requirement:** THEORY-1, THEORY-3, INFO-2; decision 23.

### RR2E7 · Medium · Advanced: the lower "G♯ (7)" of a minor key is A♭ in its own tooltip, and its pure pitch is not the leading tone's

- **Where:** Advanced, flat map, the copy of the raised 7th in the row below the key, in C, D, E, F, G, A and B
  minor (run: 7 label and tooltip mismatches, no others in 24 keys).
- **Text (A minor):** label "G♯ (7)"; hover "A♭: 48/25 (3·5⁻² on the lattice) above A, 1129.3¢, octaves folded; its
  fret is 1100¢, +29.3¢ away". Note panel on the same point: "G♯ · note · also A♭", "The raised 7th of A minor ·
  degree 7", "E (V) its 3rd", then "Pure pitch: From A: 48/25 …, 1129.3¢ above A … the pure interval is +29.3¢".
- **What is wrong:** the label and the hover name the point differently, and the panel sets "the 3rd of V" beside a
  ratio that is not V's 3rd.
- **Derivation:** the 3rd of E is 3/2 × 5/4 = 15/8 = 1088.3¢, 11.7¢ under the fret (the upper G♯, which the app
  shows correctly). 48/25 = 2 ÷ 25/24, a chromatic semitone under the octave: a diminished octave, A♭ by letter,
  29.3¢ over the fret. Each sentence is true of something (the pitch class; the point), but together they say the
  leading tone is 29¢ sharp.
- **Proposed:** treat the point as the map treats a plain name over a double-sharp point: either keep the lattice
  name there at Intermediate and Advanced ("A♭ / G♯", no degree), or keep "G♯ (7)" and have the hover and the
  panel say "On the lattice this point is A♭ (48/25); the leading tone G♯ is 15/8, the point above."
- **Requirement:** THEORY-9, INFO-2, G9.

### RR2E8 · Low · The P–L loop names chords with a double accidental inside

- **Where:** `moves` fact, all levels (run: of 576 loops, 48 hold "A♯" major, 60 "D♯" major, 60 "D♭m", 48 "G♭m").
- **Text:** B♭ major: "B♭ → B♭m → G♭ → G♭m → D → Dm → B♭" (G♭m = G♭–B𝄫–D♭). F♯ major: "… → A♯ → A♯m → F♯" (A♯ =
  A♯–C𝄪–E♯). B major: "… → D♯ → D♯m → B" (D♯ = D♯–F𝄪–A♯). C major with Dm picked: "… F♯ → A♯m → A♯ → Dm".
- **What is wrong:** the cycle itself is right in every case (P keeps the root, L moves a major 3rd, six chords
  close). The loop must change spelling once; the rule checks only the root's name, so the pair lands on a root
  whose major or minor triad needs a double accidental, where the map says F♯m, B♭, E♭.
- **Proposed:** choose the pair's root so that both its triads are clean (F♯/F♯m, B♭/B♭m, E♭/E♭m, C♯/C♯m).
- **Requirement:** SPELL-2.

### RR2E9 · Low · A faded repeat reads "A♯ / C𝄫" in D♭ major and B♭ minor

- **Where:** Intermediate and Advanced, flat map, bottom row: the faded triangle and the faded note (run).
- **What is wrong:** every other label of that pitch on the same map is "B♭" (the key's 6th in D♭ major, its tonic
  in B♭ minor). The lattice name C𝄫 is right for the point; the plain name beside it should be B♭, not A♯.
- **Requirement:** SPELL-2, G9.

### RR2E10 · Low · "ii–V–I into Cm"

- **Where:** `sub` fact, a minor chord picked or a minor home (all levels).
- **Text:** "ii–V–I into Cm: Dø7 → G7 → Cm."
- **What is wrong:** the chords are right; the label is the major one. Into a minor chord it is iiø–V–i ("the minor
  ii–V–i", as the note panel's own half-diminished line calls it).
- **Requirement:** THEORY-1.

### RR2E11 · Low · The `keys` fact ties itself in a knot over G♭

- **Text:** "G♭ (written F♯ there) is in F♯ major and C♯ major (listed here as D♭ major), two of its keys that are
  neighbors … so F♯ can be the pivot…" (also E♭m, D♯m, F♯ picked).
- **What is wrong:** true, and confusing. The chord picked is named G♭, and G♭ is in G♭ major and D♭ major with no
  bracket needed. The sentence follows the key list's "F♯ major", then has to undo it twice.
- **Proposed:** name the two keys from the picked chord's own spelling where both are clean keys (G♭ major, D♭
  major); otherwise say less.
- **Requirement:** INFO-2 (clarity), G1 ("or to confuse").

### RR2E12 · Low · The Advanced hover's sign reads either way

- **Text:** "E: 5/4 (5 on the lattice) above C, 386.3¢, octaves folded; its fret is 400¢, −13.7¢ away".
- **What is wrong:** "−13.7¢" is the pure pitch against the fret, but it follows "its fret is 400¢", so it reads as
  the fret being 13.7¢ low. The note panel says it unambiguously ("the pure interval is −13.7¢ from it").
- **Proposed:** "…; its fret is 400¢: the pure note is 13.7¢ below it."
- **Requirement:** INFO-5.

### RR2E13 · Low · `keyFundamentals`: "Two of the three are the IV and V of every 12-bar blues in C"

- **Text (C major):** "In C major: F → C → G. Two of the three are the IV and V of every 12-bar blues in C." In C
  minor the same sentence speaks of "every 12-bar blues in E♭", while the Blues view for that home is a blues in C.
- **What is wrong:** all three are the blues' roots (I, IV, V); "two of the three" makes the reader look for the one
  that is not. In a minor home it points at a blues the app does not show.
- **Proposed:** "They are the I, IV and V of a 12-bar blues in C." and nothing about the blues in a minor home.
- **Requirement:** INFO-2.

### RR2E14 · Low · Coined or one-school terms given as the name

- "…leads to B♭ is A♭ (♭VI): Aeolian rise." (`into`, Advanced). "Aeolian rise" is the app's label; the standard
  term is the Aeolian cadence, ♭VI–♭VII–I. Said bare in the popup, it passes as a textbook term (MODEL-5).
- Note panel, ♭7 in a major key: "(♭VII → I, the Mixolydian cadence)". Some writers on rock harmony use it; it is
  not a settled name. "sometimes called the Mixolydian cadence" (SAY-4).

### RR2E15 · Low · Note panel, small things

- Beginner reads "Degrees count from the tonic, A, against the major scale." Beginner's word elsewhere is "home".
- A key's own note is titled with a second name: "C♯ · note · also D♭" for the tonic of C♯ minor, "F♯ · also G♭"
  for its 4. Decision 21 gives the key's own notes the key's spelling alone.
- "The key's chords on E" in A minor lists Em (v), Em7 (v7), E7 (V7) and leaves out E (V), which the list above it
  ("The key's chords that hold E") has.
- On C𝄪, F𝄪, B♯ (the raised 7ths of D♯, G♯, C♯ minor) the list "Chords with F𝄪 as the root" mixes "F𝄪 · A𝄪 · C𝄪"
  with a row renamed "G+". Correct spellings; one list, two roots.
- Advanced, the home note: "From C: 1/1 (1 on the lattice), 0.0¢ above C … the pure interval is +0.0¢ from it."
  True and empty; "Home: 1/1." would do.
- The note panel's text is in no snapshot (`snapshots/` holds the chord panels, popups and tips), so a change to
  these words is not caught the way the others are.

### RR2E16 · Low · Other small things

- Function legend at Beginner: "tonic: home: at rest", "dominant: tension: pulls home" (two colons in a row).
- Beginner `into` fact: "the first chord that leads into G♯m is E♭7" (C major, A minor): a dominant and its target
  spelled from two sides (E♭–G–B♭–D♭ into G♯–B–D♯). D♯7 has F𝄪, A♭m has C♭; one side should be chosen.
- The `keyChords` answer ("…with the comma in ii and the tritone") and the `sub` answer ("Tritone substitution…")
  have no Beginner wording, and "tritone" is on Beginner's word list. I did not establish whether either ⓘ is on
  screen at Beginner; if so it breaks LVL-3.
- `docs/REQUIREMENTS.md` THEORY-1 still specifies "classical minor-key numerals (III, VI, VII)"; decision 26
  replaced that, and the app follows the decision.

## Checked and sound

- **Map, chords (24 keys):** the numbered chords are exactly ii IV vi I iii V in major and iv ♭VI i ♭III v ♭VII
  plus the major V in minor, each under the key's spelling (G♯ (V) in C♯ minor, A♯ (V) in D♯ minor, D♯ (V) in G♯
  minor). No chord outside the key carries a numeral. The diminished chord's label is spelled from the key in every
  key (D♯° in E major, E♯° in F♯ major and D♯ minor, A♯° in B major and G♯ minor), vii° in major and ii° in minor,
  and the tritone's ends agree with it.
- **Map, notes:** the key's own notes carry the one count in every key (1 2 ♭3 4 5 ♭6 ♭7 in minor; the raised 6th
  and 7th as 6 and 7, by the key's letters: B♯, C𝄪, F𝄪, E♯). Chromatic degrees in major keys are right by letter
  (G is ♯4 of D♭). Beginner's chromatic notes read ♭2 ♭3 ♭5 ♭6 ♭7 throughout. The rings show no odd degree in any
  key.
- **Advanced hover and pure pitch:** every ratio equals 3ᵃ·5ᵇ folded into the octave for all notes of all 24 maps.
  Cents recomputed: 16/15 111.7, 10/9 182.4, 9/8 203.9, 6/5 315.6, 5/4 386.3, 4/3 498.0, 27/20 519.6, 45/32 590.2,
  64/45 609.8, 3/2 702.0, 25/16 772.6, 8/5 813.7, 5/3 884.4, 16/9 996.1, 9/5 1017.6, 15/8 1088.3, 48/25 1129.3,
  81/80 21.5, 128/125 41.1. The harmonic lines hold (G, E, D, B are harmonics 3, 5, 9, 15 of C; C is harmonic 3, 5,
  9, 15 of F, A♭, B♭, D♭). The key's two 2nds read 9/8 and 10/9.
- **Popups, answers:** the one-line answers for intervals, modes, VL, TD (the app's own, TD₁₂ named), scale, moves,
  V7, tritone substitution, function, blues scale (1 ♭3 4 ♭5 5 ♭7), both pentatonics, fit (said to be the app's
  rule), the blue third as a pitch area, the 7th harmonic off a 3-and-5 lattice, the three roots, harmonics 4:5:6,
  the relative minor, the avoid note (only the 11 on a dominant 7th).
- **Popups, facts:** VL counts (7 chords within 2 half steps; the far key chord at 5) checked by hand in C, C minor,
  F♯ and D♯ minor; the TD₁₂ minimum is unique (the relative, 3.17); 7 near triads, 3 outside. The tritone, the
  dominant 7th on it, and the slide to the next key with its one changed note (major: 4 → ♯4; minor: ♭6 → 6) in all
  24 keys, with "listed here as" where the key list differs. The circle's arcs. Every P–L loop is a true hexatonic
  cycle. `v7`: the applied dominant is called the key's own only where it is (♭VII7 → ♭III in minor). `sub`: the
  ii, the V7, its substitute and the bass line, into every chord. `keys`: the two keys are right for all 24 triads.
  Blues facts: the ♭3 over I, IV, V; open bass strings per root; 968.8¢, 31¢ and 69¢.
- **Legend and color key:** edge legend (5th: harmonic 3; major 3rd: harmonic 5; minor 3rd: not a harmonic); the
  minor key's dominant wording per level (decision 22); "Color = tonal distance (TD₁₂), the app's own measure";
  bands at 5.5 and 7.5.
- **Tips:** all checked and sound apart from RR2E5: 23.5¢ (Pythagorean comma), 14¢ (the tempered major 3rd), 31¢,
  Euler 1739, Riemann, "Creep", C → E as two steps with one note kept, the quick change, four of five pentatonic
  notes over IV, the Hendrix chord's F𝄪, the tuning in 4ths, Dorian and Mixolydian examples (the last hedged).
- **Note panel:** scale-degree names and tendencies in both modes; the off-scale lines (♭2, ♯1, ♭3, ♯4/♭5, ♭6/♯5,
  ♭7 in major; ♭2, 3, ♭5/♯4, 6, 7 in minor) with the right applied chords; the tritone facts (7–4; 2–♭6 and V7's
  7–4); the key's chords that hold a note and its part in each, in all 24 keys; the 19 chord types' formulas,
  spellings and one-line uses.
- **First-visit line and help cards:** the two example marks are the home chord and IV (iv) as the map draws them;
  the cards link only finished articles.
