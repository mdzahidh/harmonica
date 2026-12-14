# Review audit RR2, pass A: the chord panel and the neck

2026-12-14. Independent review of what the chord panel and the neck's chord-scale line show, after milestone RR2.
Judged against standard theory and playing practice (CLAUDE.md, *What counts as correct*). Nothing was fixed.

**How it was checked.** A sweep of the pure code (`readChord`, `readIn`, `chordScale`) over all 24 keys and three
levels: every root (both spellings of each note outside the key) with 16 chord types, plus slash chords, note lists
and odd symbols in C major, A minor, D♭ major and E major. Every voice move was checked by machine (the note is in
the chord it leaves, the note it reaches is in the chord it lands on, the fret count is the pitch distance): no
failures. Five screens were looked at in WebKit and Chromium. Each finding says **SAW** (screenshot), **RAN** (sweep)
or **READ** (code only).

Counts: 7 High, 11 Medium, 7 Low, 5 convention questions.

---

## High

### A1. A7 in C major is called a German augmented 6th (all 12 major keys, Advanced) — SAW
- **Where:** C major, Advanced, type `A7`. "Where it goes": **G · Ger+6 → V · German augmented 6th (= subV7/V)** ·
  "Heard as A7, but its G is spelled F♯: the augmented 6th A–F♯ spreads outward by half steps onto the octave G, the
  dominant…"
- **Why wrong:** the German 6th sits on ♭6: A♭ C E♭ F♯, where A♭–F♯ is an augmented 6th (10 half steps) opening to
  the octave G–G. A7 is on the natural 6th: A–F♯ is a major 6th (9 half steps), G is not F♯, and A does not fall a
  half step to G. A7 in C is V7/ii, as the same panel says two lines above. The rule meant for a minor key's VI7
  (F7 in A minor) also fires on a major key's VI7.
- **Right:** no such row for VI7 in a major key.
- **Same row, three more keys (RAN):** where ♭VI is respelled, the sentence is nonsense. D♭ major, `A7`: "its G is
  spelled G: the augmented 6th A–G" (A–G is a minor 7th). E♭ major, `B7`: "its A is spelled A: the augmented 6th
  B–A". A♭ major, `E7`: "its D is spelled D: the augmented 6th E–D". The augmented 6th there is B𝄫–G, C♭–A, F♭–D:
  it is the root that is respelled, not the 7th.

### A2. An "authentic cadence" onto a diminished chord (every key, every level) — SAW
- **Where:** C major, type `C°7` (also `C°`, `Cø7`; A minor: `A°`, `A°7`, `Aø7`). "What leads here":
  **G7 · V7 → i°7 · Authentic cadence** · "The dominant fits either mode: its leading tone rises to the root and its
  7th falls to the 3rd…"; **G · V → i°7 · Authentic cadence (V, no 7th)**; **D♭7 · ♭II7 → i°7 · Tritone substitute**.
- **Why wrong:** a cadence closes on a stable triad. A diminished chord has no perfect 5th and is no "mode" of the
  tonic. The row's own voice line contradicts the text (F → G♭, up a half step, not "the 7th falls to the 3rd").
- **Right:** no "What leads here" for a diminished chord on the tonic's root (the code already withholds a secondary
  dominant from an unstable chord; the tonic-root case slips past it).

### A3. The tritone substitute of VII is misspelled in 9 of 12 minor keys — SAW (A minor), RAN (the rest)
- **Where:** a minor key, Intermediate up, the key's VII (G in A minor), "What leads here", row *subV7/VII → VII*:

  | Key | Shown | Should be |
  |---|---|---|
  | A minor | G♯7 (G♯ B♯ D♯ F♯) | A♭7 |
  | E minor | D♯7 (D♯ F𝄪 A♯ C♯) | E♭7 |
  | B minor | A♯7 (A♯ C𝄪 E♯ G♯) | B♭7 |
  | D minor | C♯7 | D♭7 |
  | G minor | F♯7 | G♭7 |
  | F♯ minor | E♯7 (E♯ G𝄪 B♯ D♯) | F7 |
  | C♯ minor | B♯7 (B♯ D𝄪 F𝄪 A♯) | C7 |
  | G♯ minor | F𝄪7 (F𝄪 A𝄪 C𝄪 E♯) | G7 |
  | D♯ minor | C𝄪7 (C𝄪 E𝄪 G𝄪 B♯) | D7 |

  (C, F and B♭ minor are right: B7, E7, A7.)
- **Why wrong:** a tritone substitute sits a half step above its target, one letter up (A♭7 → G), which is the
  app's own stated rule. The new spelling rule moves any root on the leading tone's pitch onto the leading tone's
  letter, which is right for vii° and vii°7 only. Nobody can read F𝄪7.
- **Also from the same cause (RAN):** major and minor chords on that pitch in the Chromatic rows (A minor: F's
  chromatic mediant "a 3rd away" is shown as G♯, an augmented 2nd from F; C♯ minor: B♯ major, B♯ D𝄪 F𝄪).

### A4. The neck says "the A harmonic minor scale" for a scale that is not it, and drops the Outside mark — SAW (B°7), RAN
- **Where:** A minor, any level, type `B°7`. Neck: "its scale, B Locrian 𝄫7, is the A harmonic minor scale from B",
  with no "Outside A minor", while the panel beside it says "Outside A minor · ii°7".
- **Why wrong:** A harmonic minor is A B C D E F G♯; from B that is B C D E F G♯ A. The scale shown and drawn is
  B C D E F G A♭: it has G natural, and no A. The check compares pitch only, so A♭ passes as the raised 7th, but the
  scale is then built by letter and keeps the key's G.
- **Same in all 12 minor keys (RAN, 93 cases)** for any chord whose only foreign note is the leading tone's pitch
  spelled as a flat: `Fm`, `Fm6`, `FmMaj7` ("F G A♭ B C D E … the A harmonic minor scale from F", not outside),
  `D°`, `Dø7`, `G7♭9`, `A♭+`.
- **Right:** for B°7 (the key's vii°7 respelled) the true harmonic minor from B; for Fm, D° and Dø7 in A minor, which
  are not chords of A harmonic minor, "Outside" and no such claim.

### A5. The neck lists a "scale" in which two names are the same pitch — SAW (C°7 in C), RAN (494 cases)
- **Where:** C major, type `C°7`. Neck: "its scale, C D E♭ F G♭ A B𝄫, is the C major scale with the chord's E♭ and
  G♭ and B𝄫". A and B𝄫 are one pitch: six notes shown as seven.
- **More:** A minor `D°7` (the key's own vii°7 on another root): "D E F G A♭ B C♭" (B = C♭). C major `E♭°7`:
  "E♭ F G♭ A B𝄫 C D𝄫" (two pairs). C major `E+`: "E F G♯ A B♯ C D" (B♯ = C). Every key; diminished triads, °7,
  augmented triads, 7♭9.
- **Right:** where the notes make no seven-note scale, say less: the diminished scale for a °7, the whole-tone
  scale for an augmented triad, or no scale line.

### A6. B°7 in A minor is called a predominant (all 12 minor keys, every level) — SAW
- **Where:** A minor, type `B°7`. "What leads here": **Dm · iv → ii°7 · Within the predominant** ("they share two
  notes and the same job before V"); **F · VI → ii°7**; **Am · i → ii°7 · Departure** · "Home to the predominant,
  on the way to V."
- **Why wrong:** B D F A♭ is G♯ B D F, the key's vii°7 in inversion: E7♭9 without its root, a dominant. The same
  panel's "Where it goes" says so ("vii°7 → i … As G♯°7"). The rows are read from the root's triad, B°, which is ii°.
- **Right:** no ii° rows for a °7 chord.

### A7. "vii in natural and in harmonic minor" (every key, Intermediate up) — SAW. *Not changed in RR2 (halfSteps)*
- **Where:** any °7 or ø7 chord, "Smoothest moves", rows named *Half- ↔ fully diminished*: "The 7th moves: vii in
  natural and in harmonic minor."
- **Why wrong:** the chord on natural minor's 7th degree is a major triad or dominant 7th (G, G7 in A minor). The
  half-diminished 7th is vii of the **major** key (Bø7 in C) and ii of the minor key; the diminished 7th is vii of
  harmonic minor.
- **Right:** "The 7th moves: vii of a major key (ø7) and of harmonic minor (°7)."

---

## Medium

### A8. A role read from the triad is given to a 7th chord it does not describe — RAN (all keys)
- C major `D♭7`: "Neapolitan: ♭II: a predominant … on its way to V." D♭7 is the tritone substitute going to I, as
  its own row says; the Neapolitan is a major triad. Beginner sees "Neapolitan: it borrows three notes…".
- A minor `A7`: "Picardy third: … a minor piece that ends on it closes bright." No piece ends on A7; it is V7/iv
  (which the second bullet says).
- A minor `Emaj7`: "The minor key's dominant … V → i is the authentic cadence." A major 7th chord is no dominant.
- C major `A♭7`, `E♭7`: "Borrowed … from the parallel minor." G♭ and D♭ are not in C minor.
- **Right:** these headings only for the plain triad (and 7ths the heading still fits, such as ♭VImaj7).

### A9. A sus or augmented chord on the tonic is read as the home chord — RAN (isHome, rows), READ (Beginner line)
- `Csus4` in C: "Home chord", Beginner "Where the music rests." A suspension is the opposite of rest.
- Its resolution, **C · Isus4 → I · Suspension**, is the 7th row, behind "Departure", "Passing chord" and four more:
  Beginner (3 rows) and Intermediate (6 rows) never see it. It should be first. Same for `Csus2`.
- **G7 · V7 → Isus4 · Authentic cadence** · "the 7th falls to the 3rd": there is no 3rd; the voice line keeps F.
- `C+`: "I+ → IV · Departure · Home to the subdominant", "I+ → vii° · Passing chord · I–vii°6–I6": C+ is not home.
- `C7` in C: "V7 → I7 · Authentic cadence · The strongest close: the leading tone rises to the root" while the
  voice line shows B → B♭; also "Plagal cadence", "Mixolydian cadence" onto C7. A dominant 7th closes nothing.
- **Right:** cadence rows only into a chord that holds the triad and no ♭7; a sus chord's first row is its resolution.

### A10. The ♭VI rows say false things when the chord is not the plain triad — RAN (all 12 major keys)
- `A♭+` in C: "Every voice falls a half step: A♭ to G, C to B, E to D" (E to D is a whole step); "A♭ falls to G and
  E rises to E"; "borrowed from C minor" (E natural is not in C minor).
- `A♭sus4`: "C to B (the leading tone)" but the chord has no C; "Two major chords … share one note, the tonic C".
- `A♭maj7`: "Every voice falls a half step" while G is kept; "share one note" while two are kept. (Low.)
- **Right:** these three rows for the major triad (and its maj7, reworded) only.

### A11. B♭7 in C: the backdoor resolution is missing; the first row is a tritone substitute to Am — RAN
- "Where it goes", every level: **Am · ♭VII7 → vi · Tritone substitute**, then Cm, E♭. No B♭7 → C, though the role
  line above says "with a 7th, ♭VII7 → I, jazz's backdoor". Beginner sees only "A jazz pull from a half step above".
- **Right:** ♭VII7 → I, backdoor cadence, first. All major keys.

### A12. VII7's tritone substitute is numbered ♭IV7 or ♯III7 — RAN (12 minor keys, Advanced)
- A minor `G7`, "Stands in for": **D♭7 · ♭IV7**. In C, F, G and B♭ minor the same chord is "♯III7".
- **Why wrong:** neither is a numeral anyone uses, and they differ by key. It substitutes for V7/III and resolves
  to III: **subV7/III**, the app's own convention.

### A13. A maj7♯5 chord called a secondary dominant — RAN
- C major `Cmaj7♯5`: **F · Imaj7♯5 → IV · Secondary dominant**. With a major 7th (B, the ♯4 of F) it is no dominant;
  the panel applies this very rule elsewhere. Only an augmented triad or 7♯5 qualifies.

### A14. An "augmented 2nd" that the app's own respelling created — RAN
- D♭ major `D` (♭II) → A♭: "F♯ → E♭ is an augmented 2nd: three frets, written as a step." The Neapolitan is E𝄫 G♭
  B𝄫; the voice is G♭ → E♭, a minor 3rd. Same in E♭ (G♯ → F), A♭ (C♯ → B♭), B♭ major and B♭ minor (D♯ → C);
  E♭ major `Bmaj7`: "A♭ → B is an augmented 2nd" (A♭ → C♭, a minor 3rd).
- **Right:** no augmented-2nd line when one end of the move is a respelled chord.

### A15. A °7 that is the key's own vii°7 on another root is marked Outside — SAW
- A minor `B°7`, `D°7`, `F°7`: "Outside A minor · ii°7 / iv°7 / vi°7"; Beginner: "It uses notes from outside the
  key." All three are G♯ B D F. The row below says "vii°7 → i".
- Also: for `B°7` the row to C (vii°7 of III) is listed above the row home to Am. Home should be first.
- **Right:** "vii°7 of A minor, on another of its notes", not outside; the tonic first.

### A16. C7sus4 in C gets C Aeolian, "borrowed from the parallel key" — RAN (all major keys)
- Neck: "its scale, C Aeolian (natural minor), is the C minor scale (borrowed from the parallel key)", E♭ and A♭
  marked to avoid.
- **Why wrong:** a 7sus4 chord takes Mixolydian, here the C major scale with the chord's B♭ (one note changed, not
  three). The chord has no 3rd, so nothing makes it minor; it usually resolves to C7 and F.

### A17. vii° → I: the text and the voice line disagree — RAN (every key)
- C major `B°` → C: "the tritone closes onto the root and 3rd" (B → C, F → E), but the voice line reads "B → C,
  D → E, F → G". Also ii° → III in minor keys. Either the line follows the resolution or the sentence is dropped.

### A18. G♯° in A minor: A major is listed above Am — RAN (Intermediate, Advanced)
- "Where it goes": **A · vii° → I** first, **Am · vii° → i (home)** second, under "the strongest and commonest first".

---

## Low

- **A19. Sentences written for triads shown on 7th chords (RAN).** A minor, Am → Fmaj7: "The 5th rises a half step
  and two notes stay" beside "keeps A–C–E" (nothing moves). Dm → Bø7: "they share two notes" beside "keeps D–F–A".
- **A20. Mixed spelling inside one ♭VI row (RAN).** D♭ major, `A` → A♭: text "D♭ to C (the leading tone)", voice
  line "C♯ → C". "Borrowed from D♭ minor" beside notes A C♯ E; "the parallel minor" would do. Same in E♭ and A♭.
- **A21. The minor key's v and VII contradict themselves (SAW, G).** Em: "a weak, modal pull home" against the
  row's "it does not pull home: a succession, not a cadence". G: "dominant … a weak, modal pull home" against "Key
  role: passing step (… leans away from home …)".
- **A22. Major-key wording in minor-key rows (RAN).** E → F in A minor: numerals "V → VI", text "steps up … to ♭VI".
  G → A: "VII → I", text "as in ♭VI → ♭VII → I", "to home". E → A, D → A: "to home" for A major in A minor.
- **A23. D (Dorian IV) in A minor (RAN):** lists D → A major, "Plagal cadence … to home", but not D → Am, the i–IV
  vamp its own role line names.
- **A24. Root-motion rows under "What the ear expects next" for outside chords (RAN).** A minor, Beginner, `B♭`
  (Neapolitan): only "F: rises a 5th" and "C: one step along"; the row to V starts at Intermediate. C major,
  Beginner, `C°` → F: "The run-up to the tension chord" (F is IV).
- **A25. Slash chords (RAN).** `G/F` and `C/B♭` are treated as a foreign bass and get no numeral or moves, though
  the bass is the chord's 7th (the panel itself names them "dominant 7th"; `G7/F` is read in full). `C/E`: "Key
  role: home (rest — phrases can end here)" and "The strongest close" for V7 → I6; a first inversion is neither.

---

## Convention questions (not errors)

- **Gm, Gm7 in C major → G Phrygian** ("the C minor scale from G"). Derivable, but G Dorian (C major with B♭) is
  the usual choice; the role line itself says "from the parallel minor or Mixolydian".
- **B♭7 in C → B♭ Mixolydian.** Jazz teaching gives ♭VII7 Lydian dominant (E natural).
- **A (V of ii) in C → A Ionian** ("no scale of C major fits it") while A7 → A Mixolydian ♭13; D → D Mixolydian.
- **VII in a minor key labelled "dominant".** Defensible (the relative of v); many textbooks say subtonic.
- **Numerals by root for applied chords** (II7 → V beside "V of V"; i°7, ii°7 for diminished 7ths). Not wrong, two
  names for one thing.

---

## Checked and found correct

- **Voice moves:** every row, 24 keys, 3 levels, checked by machine. No wrong note or fret count.
- **Notes the app cannot name** (`C D♭ D`, `E A D G B`): notes and intervals only, no role, moves or scale line.
- **Symbols refused with the two readings:** `C2`, `C4`, `C7+`. `Cma7` = Cmaj7, `Cmadd9` = minor add9.
- **Foreign bass** (`G7/C♯`, `C/D`, `Dm7/G`): in or out of the key, nothing else.
- **Diminished 7th "Where it goes":** all 734 rows: the spelling named is the target's leading tone, its notes are
  the chord's, the numeral (vii°7 → I, vii°7/x → x) is right, a diminished triad is never a target.
- **Minor key V, v, VII, VI:** V "uses the raised 7th, G♯"; V → i, V7 → i, V → VI deceptive; VI "stands in for i";
  VII7 → III secondary dominant, VII7 → i deceptive resolution; Andalusian and Aeolian rows; ii° → V with the
  augmented-2nd line and its part-writing remedy (F falls to E, the leading tone from above), in all 12 keys.
- **Augmented-2nd lines:** all 286 are augmented 2nds as written (but see A14). Not shown at Beginner.
- **Borrowed ♭VI (plain triad) → V, ♭VII, I:** notes and voices right in all 12 major keys.
- **Neapolitan → V:** ♭2 to the leading tone, ♭6 to 5, right in all 24 keys.
- **German 6th on ♭VI7** in 9 major and all 12 minor keys (A♭–F♯ in C; A–F𝄪 in C♯ minor).
- **Secondary dominants and their substitutes into the key's chords:** V7/x, subV7/x, one letter above the target
  (D♭7 → C, G♭7 → F, E7 for F♭7, B7 for C♭7), except A3.
- **Borrowed-chord numerals in flat keys:** A in D♭ is ♭VI, D is ♭II, not ♯V, ♯I.
- **Chord scales of the key's own chords,** identical in pattern in all 24 keys. Secondary dominants: A7 Mixolydian
  ♭13, E7 and B7 Phrygian dominant, D7 Mixolydian; D♭7, A♭7, F7 Lydian dominant; D♭ and A♭ Lydian; minor-key V and
  V7 Phrygian dominant, G♯° and G♯°7 "A harmonic minor from G♯"; C♯°7, D♯°7, G♯°7 in C the harmonic minor of the
  chord they lead to. "Borrowed from the parallel key" appears only where the parallel key holds every note.
