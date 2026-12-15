# Review RR7.1 (fresh, second round), pass D: the chord panel at Intermediate and Advanced, picked and typed chords, all 24 keys

Date: 2026-12-15 · Branch `key-story`, commit 60deeb9 · Reviewer: one independent pass, in the musician's and
teacher's role (docs/MUSICIAN_BRIEF.md). Earlier reviews, the findings register and the logs were not read.

**Result: 3 High, 9 Medium, 9 Low.**

## Method

- Read first: the musician's brief, AGENTS.md *Your role*, GOALS.md, CLAUDE.md *What counts as correct*, AUDIT.md
  §1–2, the decisions table of docs/TASKS.md (1–26), the correctness requirements (THEORY, SPELL, MODEL, SAY, LVL).
- Read in full: every panel of C major and A minor in `snapshots/panels-intermediate.txt`; C major's Advanced
  panels for I, ii, V7, viiø7, ♭VI7, ♭II7 and the Advanced-only parts (chord scale, upper triads, "on its own") of
  all 128 snapshot panels; sampled E♭ major and F♯ minor. Then every distinct sentence of both snapshot files
  (709 lines) was read once more as a list.
- Run through the app's own functions (evidence marked *run*): the real panel (`renderChordPanel`), rendered the
  way `tests/panels.test.ts` renders it, for (a) the swept chords of all 24 keys at both levels (1,536 panels),
  searched by script for each pattern found by reading, and (b) about 200 typed chords in C major, A minor, E♭,
  A♭ and B♭: 7ths, 9/11/13, altered dominants, sus, add, 6 and 6/9, dim and aug, slash chords with a chord tone
  and with a foreign bass, enharmonic names, note lists, and wrong or odd input. Nothing was written to the repo
  but this file; no browser, no server.
- Every claim was judged by derivation (pitch classes, letter spelling, root motion, function, chord-scale
  theory), never against the app's comments, tests or earlier text. Grips were checked only where an
  upper-triad line names the chord a grip makes.
- Not covered here: Beginner, the map, the neck and voicing shapes as such, popups, tips, the knowledge base,
  the Blues tab.

## Findings

### High

**RR2D1 · High · A dominant on V with a tension from outside the key is called a "Secondary dominant" of the tonic**
- Where: all 24 keys, Intermediate and Advanced (*run*: 240 of 336 panels tried). One click from the map:
  G7♭9 is a "Color it" chip of G7, E9 and E13 are chips of E7 in A minor.
- Text, G7♭9 in C major: "Outside C major · V7♭9" then "C · V7♭9 → I · **Secondary dominant** · home · Its 3rd
  rises a half step to C, its 7th falls to C's 3rd: **for a moment C sounds like home.**" and "Am · V7♭9 → vi ·
  Deceptive resolution". The same for G7♯9, G7♯11, G7♭13, G13♭9 in C; in A minor for E9, E13, E7♯9, E7♯11,
  E13♭9 ("Am · V9 → i · Secondary dominant · home · … for a moment Am sounds like home").
- What is wrong: the row's own numeral says V → I. A secondary (applied) dominant is the dominant of a chord
  other than the tonic; V7 of the key resolving to I is the authentic cadence, whatever tensions it carries
  (G–B–D–F is intact in all of these). "For a moment C sounds like home" is senseless in C major. V7♭9 → I and
  V7♯9 → i are among the commonest dominants in jazz and blues, so a professional will type them first.
- Inconsistent beside it: G7♯5 and G7♭5 in the same key read "V7♯5 → I · Authentic cadence"; E7♭9 and E7♭13 in
  A minor read "Authentic cadence".
- Proposed: a chord whose root, 3rd and ♭7 are the key's V7 keeps V7's rows whatever its tensions: "V7♭9 → I ·
  Authentic cadence", "→ vi · Deceptive cadence", and the function word "dominant" in the heading; the outside
  note is said as the panel already says it elsewhere ("With A♭ from outside C major").
- Requirement: THEORY-3 (a cadence named where its numerals hold), THEORY-2, SAY-3.

**RR2D2 · High · "It leaves the key behind" is said of a move that lands on one of the key's own chords**
- Where (*run*, the swept chords): 30 rows in 11 keys (D♭, D, E♭, E, F♯, A♭, A, B♭, B major; D♯ minor,
  B♭ minor). Chromatic moves section, Intermediate and Advanced.
- Text: E major, C (♭VI), Advanced: "G♯m · iii · Hexatonic pole · … **It leaves the key behind.**" D major, B♭:
  "F♯m · iii · Hexatonic pole · … It leaves the key behind." B♭ major, B (♭II), Intermediate: "E♭ · IV · Chromatic
  mediant (major 3rd up) · … It leaves the key behind." E♭ major, B (♭VI), in the snapshot: "E♭ · **I** · Chromatic
  mediant (major 3rd up) · … It leaves the key behind." A♭ major, E: "A♭ · I · … It leaves the key behind."
- What is wrong: G♯m is iii of E major, F♯m is iii of D, E♭ is IV of B♭ and I of E♭: each move comes back into
  the key (the last two land on home). The row prints the key's numeral and denies it in the same breath. In
  C major the same moves are worded rightly (A♭ → C: "C · I · Chromatic mediant", no such sentence), so this
  fails only in some keys: the sentence seems to be decided by how the target is spelled from the source chord
  (D♯ major, G♭ minor), not by its pitches.
- Proposed: the sentence is shown only when the target's pitches are not a chord of the key (the test the
  numeral already uses); for a target in the key, the wording the P row uses: "Here it lands back in the key."
- Requirement: SAY-3, THEORY-6, LVL-5.

**RR2D3 · High · In flat keys a borrowed chord under the name players write gets the key's notes misspelled, the tonic included**
- Where: snapshot, E♭ major, "B" (♭VI) and "E" (♭II), both levels; *run*: A♭ major (E, B, A), D♭ major (A),
  B♭ major (B). These are the names the app's own sweep uses ("as players write them") and what a guitarist types.
- Text, B in E♭ major: "E♭ · ♭VI → I · Borrowed ♭VI home (chromatic mediant) · Two major chords a major 3rd apart
  share one note, **D♯, the tonic**." "Every voice falls a half step: B to B♭, D♯ to D (the leading tone), F♯ to F."
  "A♭m · iv → ♭VI · … keeps C♭–E♭ · A♭ → F♯ (−2)". E in E♭ major: "Neapolitan to dominant · … its **♭2 (E)** falls
  to the leading tone (D) and its ♭6 to 5 (B♭)". A♭ major, E: "share one note, G♯, the tonic"; D♭ major, A:
  "C♯, the tonic".
- What is wrong: the tonic of E♭ major is E♭. D♯ is another note name, and no reading makes it "the tonic" of
  this key; E is not the ♭2 of E♭ (F♭ is; E is ♯1). "B to B♭" and "D♯ to D" are written as chromatic alterations
  of one letter where the motion is the half step C♭–B♭, E♭–D. One row mixes C♭ and F♯ for notes of one chord.
  The same chord clicked on the map (C♭) reads correctly throughout: "share one note, E♭, the tonic. C♭ falls to
  B♭ and G♭ rises to G" (*run*).
- Proposed: where the typed name is the players' respelling of a chord the key spells otherwise, do what the
  panel already does for the key's own chords ("In D♭ major it is written D♭ (D♭ F A♭)"): head it as typed, say
  "In E♭ major it is written C♭ (C♭ E♭ G♭)", and read every role line, shared note and voice move from the key's
  spelling. At the least, a degree of the key ("the tonic", "♭2", "the leading tone") is never named with a
  letter the key does not use for it.
- Requirement: SPELL-1, THEORY-9, SAY-3. (RR2D4 is the same cause in the chord scale.)

### Medium

**RR2D4 · Medium · One borrowed chord, two chord scales, by its name: ♭VI, ♭III and ♭II take Ionian in some flat keys**
- Where (*run*, Advanced, all 12 major keys): ♭VI is Lydian in ten keys and **Ionian in E♭ and A♭**; ♭II is
  Lydian in nine and Ionian in E♭, A♭, B♭; ♭III is Ionian in A♭ only. Snapshot: "B in E♭ … B Ionian (major) · the
  usual one over a major chord (no scale of E♭ major fits it) … 11 (E): a half step above the 3".
- Derivation: ♭VI of E♭ major is C♭ E♭ G♭. Chord tones plus the parallel minor's notes (the rule the app states
  for A♭ in C, decision 16): C♭ D♭ E♭ F G♭ A♭ B♭ = C♭ Lydian = B Lydian (B C♯ D♯ **E♯** F♯ G♯ A♯). The panel's
  B Ionian has E♮, the key's ♭2, and then marks that E as the avoid note; the Lydian scale has no avoid note.
  Typed as C♭ in the same key the panel says "C♭ Lydian · the E♭ minor scale from C♭ (borrowed from the parallel
  key)". Same sound, same key, two answers. Also seen: F♯ in C "F♯ Ionian … no scale of C major fits it" and
  G♭ in C "G♭ Lydian".
- Proposed: the scale is derived from the chord's pitches in the key, then spelled from the name shown
  (B Lydian, with E♯). A code comment claims this is done ("the same borrowed chord takes the same scale in
  every key"); it holds for D♭ only.
- Requirement: THEORY-8, G9.

**RR2D5 · Medium · A secondary dominant in first inversion loses its scale: A/C♯ in C is "A Ionian … no scale of C major fits it"**
- Where (*run*, Advanced): C major, A/C♯ and B/D♯; also Aadd9. A minor: A/C♯ "A Ionian · the A major scale
  (borrowed from the parallel key)".
- Text: "A/C♯ … V of ii … A Ionian (major) · the usual one over a major chord (no scale of C major fits it)",
  with G♯ and F♯. The plain triad A in the same key (snapshot): "A Mixolydian ♭13 · the C major scale with the
  chord's C♯" (A B C♯ D E F G).
- What is wrong: the bass note does not change the chord's notes or its function; C – A/C♯ – Dm is the commonest
  way V of ii is played. The panel names it "V of ii" and then gives it the scale of a tonic major chord, and
  says a scale of the key does not exist that it shows one line away for the same triad.
- Proposed: an inversion (a bass that is a chord tone) takes the scale of its root-position chord.
- Requirement: THEORY-8.

**RR2D6 · Medium · A row says the leading tone rises while its voice-move line shows it held or falling**
- Where (*run*): 484 of the 1,104 rows that carry the tritone diagram, all 24 keys, both levels; any dominant
  7th into a 7th, 6th or 9th chord.
- Text: C major, Cmaj7: "G7 · V7 → Imaj7 · Authentic cadence · The strongest close: **the leading tone rises to
  the root** and the 7th falls to the 3rd. · **keeps G–B** · D → C (−2), F → E (−1)" with the diagram "B +1 → C".
  Dm7: "A7 · V7 of ii → ii7 · Its own leading tone rises to the root … · keeps A · **C♯ → C (−1)** …" with the
  diagram "C♯ +1 → D". Fmaj7: "C7 · V7 of IV → IVmaj7 … · keeps C–**E**". A minor, Am7: "G♯°7 · vii°7 → i7 · …
  two interlocking tritones … each closing inward by step, so every voice moves into i and none is held ·
  **G♯ → G (−1)**, B → A (−2)…". Am6: the same sentence beside "D → E (+2), F → F♯ (+1)" (outward).
- What is wrong: each statement alone is defensible (3rd of V7 to the 7th of the next chord is the jazz
  guide-tone line; the shortest motion is the app's own measure), but on one row the sentence, the diagram and
  the move line say three different things about the same note, and "none is held", "closing inward" are false
  of the motion printed under them. A teacher cannot point at the row.
- Proposed: when the target holds the leading tone or the note a half step below it as a chord tone, the
  sentence follows the printed motion ("the 3rd falls a half step to the new 7th, the guide-tone line of jazz",
  or "the leading tone is held as the major 7th") and the diagram is dropped or drawn to match; the vii°7
  sentence is shown only into the plain triad.
- Requirement: SAY-3, THEORY-4 (true line by line; false as a row).

**RR2D7 · Medium · The classical count on screen: "(V7 → VI)" in a row headed "V7 → ♭VI"**
- Where (*run*): Advanced, all 12 major keys, on V, V7 and every extended V. Snapshot: G7 in C.
- Text: "A♭ · V7 → ♭VI · Deceptive cadence to ♭VI · … the bass steps up a half step to ♭VI: the deceptive cadence
  of a minor key (**V7 → VI**), and in a major key a turn to the ♭VI borrowed from its parallel minor." On the
  triad: "a minor key's deceptive cadence (**V → VI**)". (In a minor key the same line reads "V → ♭VI".)
- What is wrong: one sentence calls one chord both ♭VI and VI. Decision 26: one count on screen, ♭VI in minor,
  no bridge between counts.
- Proposed: "… the deceptive cadence of a minor key (V7 → ♭VI) …".
- Requirement: decision 26; THEORY-1; G9.

**RR2D8 · Medium · A chord named on a sharp carries a flat numeral: "G♯m · ♭vi", "C♯ · ♭II", "D♯ · ♭III", "G♯ · ♭VI"**
- Where: snapshot, C major, both levels: Em ("G♯m · ♭vi · Chromatic mediant (major 3rd up)"), E ("L · G♯m ·
  III → ♭vi", "G♯ · ♭VI", "C♯ · ♭II"), A ("C♯ · ♭II"), B ("R · G♯m · VII → ♭vi", "L · D♯m · VII → ♭iii",
  "D♯ · ♭III", "G♯ · ♭VI"). *Run*: the same in D, F, G, A, B♭ (A♯ · ♭VI in D; C♯m · ♭vi in F). Typed: G♯ in C
  is headed "♭VI · Borrowed ♭VI: From the parallel minor"; C♯ in C "Neapolitan … its ♭2 (C♯) falls to the
  leading tone (B)".
- Derivation: a numeral's accidental is read against the key's letter for that degree. In C, ♭VI is on A♭ and
  ♭II on D♭; G♯ is ♯5 and C♯ is ♯1. G♯ B♯ D♯ is not in C minor, so "from the parallel minor" is false of the
  chord as named. The name is right for the move (a major 3rd above E is G♯, not A♭); the numeral is right for
  the pitch (decision 23); side by side they contradict each other.
- Proposed (a consequence decision 23 did not foresee, not a reopening): show a numeral only when the name
  shown is spelled on that degree. "G♯m · Chromatic mediant (major 3rd up)" stands without one; a typed G♯
  major in C gets "In C major it is written A♭" before any borrowed-chord role.
- Requirement: THEORY-1 ("accidentals against the key"), SPELL-1.

**RR2D9 · Medium · ♭iii and ♭vi are shown at Intermediate (decision 23 gives them to Advanced)**
- Where: snapshot, Intermediate, C major: Cm ("A♭m · ♭vi", "E♭m · ♭iii"), A♭ ("P · A♭m · ♭VI → ♭vi"),
  E♭ ("P · E♭m · ♭III → ♭iii"), Fm, Gm, Em, E, B.
- Decision 23: "the chromatic mediants of I (III VI ♭III ♭VI; ♭iii ♭vi at Advanced)". Flagged as text that
  contradicts an agreed decision; the numerals themselves are sound where the name is on the flat degree.
- Proposed: no numeral for these two below Advanced, or amend the decision.

**RR2D10 · Medium · A minor-major 7th "on its own" is given "ii → V · The ii–V"**
- Where: snapshot, Advanced: AmMaj7 in A minor ("AmMaj7 on its own, in any key · Resolves to · **ii → V · D ·
  The ii–V** · iv → I · E · Minor plagal cadence · iv → i · Em · … · **vi → ii** · Dm · Down a 5th"), F♯mMaj7 in
  F♯ minor. *Run*: CmMaj7 typed in C.
- Derivation: ii of G major is A C E with G natural (Am7). A C E G♯ holds G♯, not in G major, so it is not that
  key's ii and AmMaj7 → D is not "the ii–V"; nor is it vi of C. The key-read part of the panel already withholds
  this (it lists only root motions for AmMaj7); the "on its own" list does not.
- Proposed: the "on its own" list applies the same test as the key read: a row is shown only if the chord's
  notes fit the key the numeral implies; else the root motion alone, or nothing.
- Requirement: SAY-3, THEORY-3.

**RR2D11 · Medium · A slash chord over a foreign bass: the key reading is withheld, but "Resolves to" still reads the upper chord as if the bass were not there; and the standard sus dominant is not recognized**
- Where (*run*, Advanced, C major): F/G, G/C, C/D, B♭/C, Dm7/G, Fmaj7/G, G7/C♯.
- Text: "G/C · chord · G 1 · B 3 · D 5 · C 4 · bass C · In C major" and then "G/C on its own … **V → I · C ·
  Authentic cadence** · IV → I · D · Plagal cadence …". "F/G … In C major … V → I · B♭ · Authentic cadence".
- What is wrong: an authentic cadence is a dominant in root position falling a fifth in the bass; G over a C
  bass is a dominant over a tonic pedal, and F over G is not V of B♭ in any usual sense. The panel rightly says
  less in the key (no numeral, no moves) and then claims the full list one section down. Separately, F/G and
  Dm7/G in C are the standard spelling of V9sus4 (the panel itself says of G7sus4: "a sus chord does the
  dominant's job on its own"); "In C major" and nothing else is a missed, not a wrong, reading.
- Proposed: the "on its own" list is withheld for a foreign bass, as the key moves are. Later, read a major
  triad or m7 over the note a whole step above its root (F/G, Dm7/G) as the sus dominant on the bass.
- Requirement: SAY-3 ("a bass note outside the chord removes the role and the moves written for the plain chord").

**RR2D12 · Medium · "Csus2sus4" is shown under that name with the notes of Csus4**
- Where (*run*): typed, any key, both levels: "Csus2sus4 · suspended 4th · C 1 · F 4 · G 5 · … Isus4 in C major".
- What is wrong: the symbol, where players use it, means C D F G. The panel keeps the typed name in its heading
  and silently drops the 2nd, so the name and the notes under it disagree.
- Proposed: read both suspensions (C D F G, no type name, notes and intervals only), or refuse it with the
  reason, as "Cmaj7min" and "C7maj7" are refused.
- Requirement: SAY-2, THEORY-5.

### Low

**RR2D13 · Low · "I6", "ii6", "iv6", "i6" for added-6th chords beside the figured-bass "I⁶" in the same row**
- C6 in C: "I6 → vii° · Passing chord · I–vii°⁶–I⁶: a passing chord between two positions of home". Dm6: "ii6 in
  C major"; Dm6 in A minor: "iv6 → i · Plagal cadence". In classical analysis ii6 and iv6 are first inversions
  (ii⁶ → V is its commonest predominant); jazz writes I6 for the sixth chord. Both are conventions; the row uses
  both, a superscript apart. Proposed: write the added 6th as the chord symbol does and keep the numeral bare
  ("I (C6)", or "Iadd6"), or say the inversion in words ("vii° in first inversion").

**RR2D14 · Low · B°7 typed in A minor is headed "Outside A minor · ii°7"**
- *Run.* B D F A♭ is G♯°7 (vii°7) respelled, and the rows under the heading say so ("vii°7 → i · As G♯°7"). A
  fully diminished 7th on the 2nd degree is not a chord standard analysis writes (decision 23: numerals only
  for the standard chords); D°7 and F°7, the same notes, get none. Proposed: no numeral; or "In A minor it is
  written G♯°7".

**RR2D15 · Low · Lines written for a triad are shown for the dominant 7th on its root**
- A♭7 in C: "C · I → ♭VI7 · Borrowed ♭VI · Home to the parallel minor's ♭VI", "Fm · iv → ♭VI7 · … both from the
  parallel minor" (A♭7's G♭ is not in C minor; the panel's own heading gives A♭7 no borrowed role). F7 in
  A minor: "Am · i → ♭VI7 · Leading-tone exchange · The 5th rises a half step and two notes stay" (L is a move
  between triads), "G · ♭VII → ♭VI7 · … the middle of the Andalusian cadence". Am → Fmaj7 is labeled
  "Leading-tone exchange" with "keeps A–C–E" (nothing moves). Proposed: these labels only into the triad.

**RR2D16 · Low · Spelling slips in the smoothest-move rows and one sentence**
- E, F♯, B major (*run*): "As F𝄪°7 (F𝄪 A♯ C♯ E): its **F♯♯**, the leading tone" (two signs for one note).
- F♯ minor, E♯° (snapshot): "↑ · **Fm** · B → C · … keeps E♯–G♯" (E♯ G♯ B♯ is E♯m; as written the chord has
  three letters E, G, C).
- E♭ major, C♭ and F♭ picked on the map (*run*): "B+ · G♭ → F𝄪 · keeps C♭–E♭", "E+ · C♭ → B♯ (+1)" (a rise
  written as a falling letter), "P · Bm · keeps C♭–G♭ · E♭ → D".
- A minor, E7 (snapshot): "↑ · F°7 · E → F · keeps G♯–B–D" for the key's own vii°7, which the same key's panels
  call G♯°7; B7: "C°7 … keeps D♯–F♯–A". Lead sheets do name a °7 by any of its notes, so this is a missed link
  more than an error. C major: G+ "E♭ · B → B♭ · Line cliché (D♯+ → D♯) · keeps G–D♯"; F♯°7 "F♯m6 · … (E♭°7 →
  E♭ø7) · keeps F♯–A–E♭".
- Proposed: the target of a one-note move is spelled from the notes kept (or the row prints only the note that
  moves and the target's name).

**RR2D17 · Low · "Keys with this chord" lists a key that writes the chord under another name, unmarked**
- *Run*: 35 of 2,225 entries. "A♭ … C♯ minor (V)", "D♭ … F♯ minor (V)", "G♭ … B minor (V)": V of C♯ minor is
  G♯ B♯ D♯. This follows THEORY-7 ("a theoretical key is shown as the key players write"), so the key is right;
  the chord in it is not A♭. Proposed: "C♯ minor (V, written G♯)".

**RR2D18 · Low · Type lines that do not fit, and types with no name**
- "A sweet tonic: swing endings and old pop." is shown for F6 as IV6 in C. "Minor with the Dorian 6: the jazz
  minor tonic, film noir." is shown for Dm6 as iv in A minor (its B is the key's own 2nd) and ii6 in C.
  G7sus4, AmMaj7, Am11, G11 read "chord" where the type name belongs (dominant 7th sus4, minor-major 7th).
  Proposed: a type line that names a function is shown only where the chord has that function.

**RR2D19 · Low · Labels that are the app's own, or one school's, are not said to be**
- App's own, read as terms: "Rock cadence (V–IV–I)" (the textbook word is retrogression; players say V–IV–I),
  "Pachelbel step", "Relative step", "Aeolian rise", "Step up from home". From pop and rock analysis, sound but
  not in the common-practice textbooks: "Mixolydian cadence", "Subtonic cadence", "Aeolian cadence". Wording:
  "The ear expects I; vi keeps two of its notes and swaps the root" (vi keeps I's root and 3rd; what changes is
  G to A and the bass); D♭7 → C "over a bass a half step above the root" (above the *target's* root, as the
  A♭7 row says). Proposed: set the app's labels apart from named cadences (lower case, no capital "cadence"),
  and one ⓘ line that the modal cadence names are rock-analysis usage.
- Requirement: MODEL-5, SAY-4.

**RR2D20 · Low · Chord scale: odd corners**
- F♭ typed in C: "F♭ Mixolydian · the usual one over a **dominant 7th chord**" for a triad (E in the same key:
  E Phrygian dominant). ♯iv°7 takes "Locrian 𝄫7" in nine major keys and no scale, notes only, in D♭, F♯ and B.
  F♯mMaj7 and AmMaj7 as the tonic take harmonic minor by the key's notes; melodic minor is the jazz player's
  first choice there and is not mentioned. "Locrian 𝄫7" is a real name (7th mode of harmonic major) but rare;
  the line rightly adds the whole–half diminished scale.

**RR2D21 · Low · Says less than its neighbor (not wrong)**
- Fm6 → C in C major is "iv6 → I · Up a 5th" while Fm and Fm7 read "Minor plagal cadence" (iv6 → I is the
  classic form of it). B♭13 in C has no row to I though its heading names the backdoor; B♭7 has "Backdoor
  cadence". "C7alt" is refused ("Can't read 'alt'"): honest, but the symbol is standard on jazz charts.
  Upper-triad names give the chord made with the whole chord in hand while the grip holds root plus triad:
  Cadd9, "Em over C → Cmaj9 · x3x000" (C G B E, no 9); Am6, "Em over A → Am13 · x0x000" (no 3rd, no 13).

## Checked and sound

Derived and found correct, in C major and A minor in full and by sweep or sample elsewhere:

- **Notes, intervals, spelling of the chord shown**: every swept type, including B+ (F𝄪), E+ (B♯), D♭7♭5 (A𝄫),
  E7♯9 (F𝄪), °7 chords (𝄫7), the German 6th respelled from ♭6 in C, E♭, F♯ minor and A minor.
- **Numerals and functions in the key**: major i–vii°, minor i ii° ♭III iv v ♭VI ♭VII with V and vii° on the raised
  7th (decision 26); the three minor dominants as decisions 4 and 22 word them; Picardy I, Dorian IV, minor iv,
  ♭II, ♭III, ♭VI, ♭VII, Mixolydian v; secondary dominants named with their target and leading tone in all four
  snapshot keys; chords with no standard numeral (Gm in A minor, F♯ in C, Bm in C) rightly left without one.
- **Cadences and moves**: authentic, plagal, minor plagal, deceptive (V → vi, V → ♭VI), half cadence, Neapolitan
  to V with its diminished 3rd, backdoor, tritone substitutes and subV7/x, augmented dominant, sus dominant,
  the minor ii–V and its voice leading, vii°7 and viiø7 as rootless V7♭9 and V9, leading-tone °7 of each target
  with its respelling, common-tone °7, deceptive resolutions of secondary dominants (D7 → Em, B7 → C in A minor),
  the Andalusian cadence, the Pachelbel sequence, the line cliché, the decision-1 sentence on the augmented 2nd.
- **Neo-Riemannian rows**: P, R, L described correctly from major and from minor; the four chromatic mediants
  each keep the one note stated; the slide keeps the 3rd; the hexatonic pole keeps none and moves each voice a
  half step (the wording about the key aside, RR2D2).
- **Voice-move lines**: every sampled "keeps … · X → Y (±n)" is true of the two chords (the row-level conflict
  is RR2D6). Diminished 3rds and augmented unisons are spelled by letter where both chords are named on their
  own letters.
- **Chord scales (Advanced)**: the seven modes on the key's chords; harmonic minor on V and vii° of a minor key
  (Phrygian dominant, Ultralocrian); decisions 8 and 16 (B♭ Lydian, B♭7 Lydian dominant, E♭ Lydian, Gm Dorian,
  A♭ Lydian and Fm Dorian from the parallel minor, Cm Aeolian); V/V Mixolydian, V/ii Mixolydian ♭13, V/iii and
  V/vi Phrygian dominant; subV7 Lydian dominant with what it stands for; ♭II Lydian; avoid notes a half step
  above a chord tone, with ♭9 and ♭13 left available on a dominant and the 3rd avoided over a sus; "no scale
  players name" for augmented and altered sets.
- **"On its own" lists** for major and minor triads, V7, m7, ø7, °, °7, sus, + (the mMaj7 case aside, RR2D10).
- **The app's own measures**: every figure is labeled TD₁₂ or VL; "Close by" says "the app's own measure of
  tonal distance" (decisions 6 and 17). Nothing passes TD or VL off as textbook theory.
- **Says less, and refuses**: note sets with no named chord (C D♭ D) show notes and intervals only; "H7", "Xyz",
  "C♯b", "Cmaj7min", "C7maj7", "Cdimaug", "Fx" are refused with a reason; C/E, C/G, G/B, G7/F, Am/G (read as
  Am7/G), C/B♭ (C7/B♭), Am/F♯ (F♯ø7) are read as the inversions they are; B♯ in C is "written C".
