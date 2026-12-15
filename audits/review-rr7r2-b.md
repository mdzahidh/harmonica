# Review RR7.1 (fresh, second round), pass B: knowledge base `into` to `voicings`, the tips, the start page

Date: 2026-12-15 · Commit read: 60deeb9 (branch `key-story`) · Reviewer: one independent pass, in the musician's and
teacher's role. No code was changed.

## Method

- Read first: `docs/MUSICIAN_BRIEF.md`, `docs/GOALS.md`, CLAUDE.md (*Your role*, *What counts as correct*),
  `AUDIT.md` §1 and §2, and the decisions table in `docs/TASKS.md` (1 to 26). Not read: `audits/`, the feedback,
  batch and nightly logs, `ERRATA.md`, the git log.
- Slice, every sentence, table, example and number:
  - the 27 finished articles from `into.md` to `voicings.md`: into, inversion, keyBasics, keyChords,
    keyFundamentals, keyNeck, keyRelative, keyScale, keyTriads, keys, majorPentatonic, modes, moves, pentatonic,
    readingMap, readings, scale, sub, td, tensions, toAny, tritone, tuning, twelveBar, upperTriads, v7, vl,
    voicings. `kingdoms.md` is a draft (`draft: true`; `kbData.ts` leaves drafts out of `ARTICLES`, so it is not
    listed, linked, searched or opened) and was skipped; nothing in the slice links to a draft.
  - the live block the `keyBasics` article draws (`src/view/keyBasics.ts`), since it is that article's whole text;
  - every tip in `src/view/tips.ts`, with its Beginner wording, against `snapshots/tips.txt` (what each level is
    offered) and the Beginner word list in `audit.json`;
  - the start page (`drawStart` in `src/view/kb.ts`) and the three summaries it shows.
- Each claim was checked by derivation, not against the app's text: pitch classes and letter spelling by hand;
  ratios and cents recomputed (1200·log₂); every fingering placed on the fretboard string by string (standard
  tuning) and its fingers checked; history against what the standard sources say.
- Evidence type: all findings are *derived from the code and text*; nothing was run in a browser. The app's own
  numbers (VL, TD, TD₁₂) were compared with `golden/pairs.json` and `golden/constants.json`, as the model's
  definitions, not as theory.

## Findings

Count: 0 High, 3 Medium, 5 Low.

### RR2B1 · Medium · Two tips call the on-screen figure "TD"; the controls and decision 17 say TD₁₂

- **Where:** `src/view/tips.ts`, map tips, offered at Intermediate and Advanced:
  - "Turn on TD: every chord shows its tonal distance from home, the app's own measure of how far it lies."
  - "Color by TD or VL to paint every chord by its distance from home: dark blue is close, yellow is far."
- **What is wrong:** the controls these tips point at are labeled **TD₁₂** (the layer toggle and the color choice
  in `main.ts`), and the figure they put on the map is TD₁₂. Decision 17: "Every figure shown is labeled TD₁₂;
  plain 'TD' means the pure measure only." A third tip in the same card uses "TD" correctly for the pure measure
  ("Each edge of the map is drawn at its pure tonal distance (TD): C–G … 1.58"), so within one card "TD" means two
  different numbers.
- **Derivation:** the two differ by a lot where it matters. C → E: pure TD = log₂5 + log₂25 = 2.32 + 4.64 = 6.97;
  TD₁₂ = 2.37 + 2.37 = 4.74 (golden: 6.9658 and 4.7418). A user who turns the layer on after reading "Turn on TD"
  and then opens the `td` article finds 6.97 defined and 4.74 on screen: the confusion decision 17 was taken to
  remove.
- **Proposed:** "Turn on TD₁₂: every chord shows its tonal distance from home on the frets, the app's own
  measure." and "Color by TD₁₂ or VL …".
- **Requirement:** INFO-4 (a tip points at what the level shows), MODEL-5; contradicts decision 17.

### RR2B2 · Medium · A minor key's V is called "borrowed", and by the Scale boundary article "outside … color"

- **Where:**
  - `src/kb/keyRelative.md`: "so minor keys usually raise it (G♯ in A minor) to borrow a real V and V7."
  - `src/view/keyBasics.ts`, step 5: "raised to G♯ it becomes a leading tone, which is why minor keys borrow V (E)
    and V7."
  - `src/kb/scale.md`: "Inside the outline are the key's six major and minor chords: … i ♭III iv v ♭VI ♭VII in a
    natural minor key. … A chord outside the outline is a borrowed or outside chord, and you hear it as color".
- **What is wrong:** in standard harmony "borrowed chord" means modal mixture: a chord taken from the parallel key
  (iv or ♭VI in a major key). The V of a minor key is not that. The raised 7th is part of the minor mode as it is
  used (the harmonic minor scale exists to name it), and E or E7 in A minor is the key's own dominant, the
  commonest chord in the key after i. Decision 4 already says so ("the neck names it the key's V, never
  'Outside'") and requirement THEORY-2 too ("The V of a minor key is its dominant on the map, in the panel and on
  the neck alike"). The Scale boundary article is the sharper case: in A minor, E lies outside the outline it
  describes (the outline holds the six natural-minor chords), so the sentence tells the reader the key's dominant
  is "a borrowed or outside chord" heard "as color". A teacher would correct both.
- **Derivation:** A harmonic minor = A B C D E F G♯; its triad on 5 is E G♯ B. Nothing is taken from A major's
  harmony to get it; the scale's own 7th is raised. Mixture runs the other way in practice (major borrows from
  minor).
- **Proposed:**
  - keyRelative: "so minor keys usually raise it (G♯ in A minor, the harmonic minor's 7th) for their V and V7."
  - keyBasics step 5: "…raised to G♯ it becomes a leading tone: that is the key's V (E) and V7."
  - scale.md: after the six chords, add "A minor key also has its V on the raised 7th (E in A minor): the key's
    dominant, drawn just outside the outline because the outline follows the natural minor's notes." and limit
    "borrowed or outside … color" to the other chords.
  - Worth a look by whoever has the map: with the boundary on, a minor key's V is stepped back a shade with the
    outside chords (`mapView.ts`, "outside the scale boundary: one shade further back"). That is drawing, outside
    this slice, but it is the same statement made in ink.
- **Requirement:** KB-2, THEORY-2; contradicts decision 4.

### RR2B3 · Medium · "Every major 3rd sits 14¢ under its fret" contradicts the figure under it

- **Where:** `src/view/keyBasics.ts`, step 2 (the Key basics article): "The new notes: D, G's 5th, and the three
  major 3rds A E B, a row above. Every major 3rd sits 14¢ under its fret."
- **What is wrong:** read as written (a note against *its fret*), it holds only for E. The step 3 diagram directly
  below prints each note against its fret and shows A −16¢ and B −12¢. What is 14¢ is the interval: a pure major
  3rd is 14¢ narrower than a fretted one. A and B differ because their roots, F and G, are themselves 2¢ under
  and over their frets.
- **Derivation:** 5/4 = 386.3¢, so −13.7¢ against 400. A = 5/3 = 884.4¢, −15.6¢ against 900 (F is 498.0, −2.0;
  −2.0 − 13.7). B = 15/8 = 1088.3¢, −11.7¢ against 1100 (G is 702.0, +2.0; +2.0 − 13.7). `keyScale.md` has it
  right: "by 12 to 16 cents".
- **Proposed:** "Each pure major 3rd is 14¢ narrower than the fretted one." (The table row "vs the fret: 0, −14¢,
  +2¢" is sound as it stands: it is measured from each chord's own root.)
- **Requirement:** KB-2, KB-3.

### RR2B4 · Low · Reading the map: ×3/2 in the table, ×3 two paragraphs later, and octaves never mentioned

- **Where:** `src/kb/readingMap.md`: the table gives "one step right … 3/2" and "up the slant … 5/4"; then "Every
  note on the map is 3ᵃ·5ᵇ times home, so a step right multiplies by 3 and a step up the slant by 5".
  `keyFundamentals.md` and `keyTriads.md` say "each step → is ×3/2" and "↗ is ×5/4".
- **What is wrong:** both are true only with octaves set aside (3 = 3/2 × 2, 5 = 5/4 × 4), and the article that
  introduces the map never says that octaves are ignored. A technical reader meets two different multipliers for
  one step.
- **Proposed:** "Octaves aside, every note on the map is 3ᵃ·5ᵇ times home: a step right multiplies by 3 (a 5th
  and an octave), a step up the slant by 5 (a major 3rd and two octaves)."
- **Requirement:** KB-2 (clarity; nothing false once octaves are assumed).

### RR2B5 · Low · Modes: the sentence on what the half steps decide leaves out the notes its own table names

- **Where:** `src/kb/modes.md`, The math: "where they fall against home decides the mode's color: the 3rd above
  home major or minor, the 6th and 7th raised or lowered."
- **What is wrong:** incomplete rather than false. The table above gives Phrygian's color as its ♭2, Lydian's as
  its ♯4 and Locrian's as diminished (its ♭5); the sentence lists only the 3rd, 6th and 7th.
- **Proposed:** "…decides the mode's color: which of the 2nd, 3rd, 4th, 5th, 6th and 7th above home are raised or
  lowered against the major scale."
- **Requirement:** KB-2.

### RR2B6 · Low · Voicings: 8785xx is not a "half" of 875556

- **Where:** `src/kb/voicings.md`: "The whole G-form shape (C7 875556) is a stretch few hands make, so the box
  offers its two halves (8785xx, xxx556)."
- **What is wrong:** xxx556 (C E B♭) is the top of 875556. 8785xx is C E B♭ C: its 4th string is at fret 8 (B♭),
  where the full shape has fret 5 (G). It is a different, standard lower grip of the same form (the open G7
  played 3 2 3 0 x x, moved up), not a piece of the six-string shape. Both grips are sound and playable (frets 5
  to 8, fingers 3 2 4 1).
- **Proposed:** "…so the box offers the form's two smaller grips (8785xx on the low strings, xxx556 on the top)."
- **Requirement:** KB-2.

### RR2B7 · Low · Tip: "a raised 6th that keeps it from sounding sad"

- **Where:** `src/view/tips.ts`, neck lore, Intermediate and Advanced: "'Scarborough Fair' is a classic Dorian
  tune: minor, but with a raised 6th that keeps it from sounding sad."
- **What is wrong:** the tune is Dorian (true). "Keeps it from sounding sad" is an opinion stated as an effect,
  and of a song most listeners would call wistful; and "raised 6th" counts from the natural minor, where the app's
  one count (and the modes article, "minor with a major 6th") says 6.
- **Proposed:** "'Scarborough Fair' is a classic Dorian tune: minor, with a major 6th that brightens it."
- **Requirement:** INFO-4; decision 26 (one count).

### RR2B8 · Low · Start page: "Every term and idea the app uses, one page each"

- **Where:** `src/view/kb.ts`, `drawStart`.
- **What is wrong:** an overclaim. Terms the app uses have no page of their own (cadence, secondary dominant,
  Picardy third, Neapolitan are explained inside other articles or not at all), and five articles are hidden
  drafts. Not a theory error; a first sentence a careful reviewer can falsify.
- **Proposed:** "The terms and ideas the app uses, a page each. Pick one from the list or search for it, or begin
  here:"
- **Requirement:** KB-5 (say less).

## Checked and sound

Every item below was derived afresh and holds.

- **Numbers.** 3/2 = 702.0¢, 5/4 = 386.3¢, 6/5 = 315.6¢, 7/4 = 968.8¢ and the four "off by" figures in `tuning`;
  9/8, 10/9, 16/15 = 204, 182, 112¢ and the order of the seven steps (product 2); 81/80 = 21.5¢, 128/125 = 41¢,
  the Pythagorean comma 23.5¢; 32/27 = 294¢; 45/32 = 590¢, 64/45 = 610¢, 36/25 = 631¢ (and the F at 27/20, a
  comma over 4/3, which the Key basics block also states); ii as 10 : 12 : 15 on 10/9; the natural minor's ratios
  from 5/3; "12 to 16 cents" for the 3rd, 6th and 7th.
- **The torus.** 7a + 4b modulo 12; (4, −1) = 24 half steps, (0, 3) = 12; determinant 12, one point per note. The
  minor-3rd edge is drawn as long as the major 3rd (both log₂5), so "every edge at its true tonal distance" holds.
- **The app's own measures, labeled as its own.** `td`: the odd-limit rule and its four examples; C → G = 3.17 +
  1.58 = 4.75 pure, 4.77 on the frets; VL's pairing costing 7.08; C → E 6.97 against 4.74; Partch credited for
  the limits, the rest said to be the app's. `readingMap`: C → Fm VL 2 and TD₁₂ 8.07, C → G VL 3 and 4.77 (all as
  in `golden/pairs.json`). `vl`: the formula and both examples. The lore tip C–F♯ = 45/32, 5.49 (log₂45).
- **Theory.** The modes table, the brightness order and the Dorian step pattern; P, R, L (what each keeps, each
  its own inverse; Riemann, then Lewin, Hyer, Cohn); V7's tritone resolving to 1 and 3 (to ♭3 in minor); the
  tritone substitute and the 3rd ↔ 7th swap; a major chord in three major keys as I, IV, V and a minor one as ii,
  iii, vi; pivot-chord modulation; the inversion table, the cadential six-four exception, interval inversion
  (sum 9, 2/r); tensions, altered tensions, the avoid notes, and the Dorian 13 given as one school's rule; the
  minor-key numerals i ii° ♭III iv v ♭VI ♭VII with the classical count named as the other convention (decision
  26); the 12-bar form and the quick change; both pentatonics (notes, the chain of fifths, what they share, the
  9-note composite scale, the three-fret shift and the fourth-finger root); "four of five fit over IV" (A C D E
  over D7; G is the 11th).
- **On the guitar.** Every fingering in `voicings` and `keyNeck`, placed string by string: Esus4 022200, C9
  x3233x, B7 x21202, Bø7 x2323x and 7877xx, C7 875556, the drop-3 grips 3x343x, 3x443x, 3x333x, 7x776x (root,
  7th, 3rd, 5th; decision 9), A7 x02020, G 355433 and x-10-12-12-12-10, Bm 799777, F 133211 and its G form
  13-12-10-10-10-13, D9 x5455x, Cmaj7 875557 and xxx557, A6 x02222, and every finger pattern given for them.
  String numbering, the G–B major 3rd, CAGED as five open forms.
- **History and players.** Euler 1739; neo-Riemannian theory in the 1980s and 90s; "Creep" G B C Cm; "Oye Como
  Va" Am7 to D9; "Sweet Home Alabama" (both hearings given); B.B. King's vibrato and Lucille; Albert King's
  flipped guitar; Vaughan and Hendrix a half step down; the Hendrix chord's F𝄪.
- **Levels.** No Beginner tip uses a word on the Beginner list ("tritone" is replaced by the plain wording), none
  leads to `vl`, `td`, `color`, `comma` or `tuning`, and the mode and Dorian tips start at Intermediate. The
  numerals I and IV in two Beginner blues tips match the Blues view, which shows them at every level.
- **Coined terms (decision 7).** None of "fundamentals" (other than harmonic 1), "shadow tonic", "kingdoms",
  "cousins", "by ear" appears in the slice; the 7th-harmonic account is given as "one explanation" (decision 5).
- **Not verified here** (they need the running app, which this pass did not open): that Circle of 5ths puts the
  key's chords "at the top", and that the red band lies "inside" the outline, as two tips say.
