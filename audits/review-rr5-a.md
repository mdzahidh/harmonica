# Review RR5, pass A: Beginner's chord panel and Beginner's map

Date: 2026-12-14. Reviewer: independent (musician and teacher's read), against CLAUDE.md "Your role" and "What counts as correct".

## Method

I read the change (`git diff rr5-start..HEAD -- src/view`) and the code behind it (`plainWords.ts`, `chordPanel.ts`, `chordRead.ts`, `transitions.ts`, `resolutions.ts`, `halfSteps.ts`, `notes.ts`, `homeMap.ts`, `mapView.ts`, `main.ts`). I did not read the other audits, the logs, the task list or the commit messages.

The sweep was by code, with a temporary vitest test (removed) that called the app's own functions (`readChord`, `readIn(c, ctx, 'beginner')`, `plainTerm`, `plainHead`, `PLAIN_USE`, `PLAIN_FN`, `borrowsLine`, `homeMap`, `oneChordName`, `dimLabel`, `blues`) and rebuilt each line exactly as the panel builds it:

- All 24 keys. Every triangle of each key's map as a map pick (576 panels), and every one of the other 17 chord types typed on 12 roots (4,896 panels): 5,472 panels, 24,568 rows as shown at Beginner (the first three of "Where it goes" and "What leads here", all of "Smoothest moves"). A typed plain triad is a map pick in the app, so it is counted once, as one. Typed roots were the 12 flat-side names, so counts for typed chords in sharp keys are lower bounds.
- Each plain move name was then checked by arithmetic on the two chords' pitch classes (root motion, notes shared, notes moved, whether the target is the key's home or its V), not against the code's comments or tests.
- The map: `oneChordName` for every triangle in 24 keys, compared with the name the panel gives the same triangle and with the names in the panel's rows; the diminished chord's label read as a typed chord in 24 keys; the Blues map in 12 roots.
- Looked at in WebKit and Chromium with `bin/shot`: Beginner D♭ major with the "G" triangle clicked, Beginner A minor with Scale boundary on, Beginner Blues in E♭, Intermediate D♭ major with Scale boundary on.
- Higher levels: 14,028 rows at Intermediate and Advanced in four keys, none carrying a Beginner wording; the five related unit test files pass (132 tests).

Several findings below are older than this milestone (the wording table moved from `chordPanel.ts` unchanged; the Vmaj7 reading is at every level). They are listed because the question was whether everything a Beginner now reads is true.

## Summary

| ID | Severity | Finding |
|---|---|---|
| RSA1 | High | "The run-up to the tension chord" is shown on moves that land on IV, on a minor key's III, VI and VII, and on home itself (G° → C in C major, tagged "home"). |
| RSA2 | High | A major 7th or major 9th chord on the 5th degree is read as the key's V: Gmaj7 → C is "Home: the strongest ending", and Gmaj7 is called "the tension chord". |
| RSA3 | High | Beginner's Blues map in E♭ and in A♭ names every chord from D♯ minor and G♯ minor ("D♯m (i)", "F♯ (III)") while the view, the notes on the same map and the panel say E♭ and A♭. |
| RSA4 | High | The one name on the map is not the name in the panel: click "G" in D♭ major and the panel reads "A𝄫 · A𝄫 C♭ E𝄫", with rows "Gm: Same root, other mood". 60 triangles in 20 keys; 100 more rows name a chord differently from the map. |
| RSA5 | Medium | "A held note settles" is shown for the move into a sus chord (C7 → C7sus4), where the 3rd leaves and nothing settles. |
| RSA6 | Medium | "Steps up into home / into the next chord" is shown for a diminished 7th whose root falls a whole step or leaps a 3rd or a 5th (D°7 → C, F°7 → C, G♯°7 → C). |
| RSA7 | Medium | Names that count notes are written for triads and shown for bigger chords, where the count is false: "two notes shared", "Swap one note", "borrowed from the minor". |
| RSA8 | Medium | A name that describes one chord sits beside the other chord: "C: A darker chord, borrowed from the minor", "C: Almost home", "C: A passing chord", "F: Its own pull chord". |
| RSA9 | Medium | "Surprise: sounds like home, but isn't" says the opposite of what a deceptive cadence does. |
| RSA10 | Medium | A minor key's VII7 (G7 in A minor) is told "Leans toward home", and its own rows say it pulls to C and that going home is the surprise. |
| RSA11 | Medium | In minor keys the panel says "the 3 chord", "the 6 chord", "the chord on the 7th degree" for chords whose roots the map labels ♭3, ♭6, ♭7; "the chord on the 7th degree" names two different chords. |
| RSA12 | Medium | Outside chords still get the headings "V of vi" and "Close by", terms the level has no key to, where the rows say "Its own pull chord". |
| RSA13 | Medium | "Step" means three things in one list (a half step, any move, a root a 5th away), and "One step along" hides a direction and a size the Beginner already has words for. |
| RSA14 | Low | "Falls a 5th" is shown for VI → ii° in minor keys, a root motion of six half steps. |
| RSA15 | Low | Wording: the jazz backdoor is "The rock way home"; "Augmented dominant" has no plain name; "Down to IV" and "voice" are terms the rest of the level avoids. |
| RSA16 | Low | Every chord from outside the key lists a tritone substitute as one of two "chords that lead nicely into" it: true, but past a first-year student. |
| RSA17 | Low | Map names from outside the key follow the lattice, not the player: A♯m in D, G and A major, G♭m in A♭ major, and one root spelled two ways on one map. |
| RSA18 | Low | Legend and panel in minor keys: "the key's one diminished chord" against the panel's second one (vii°); red for v and VII is "pulls home" in the legend and "leans" in the panel; the two red rings are not in Beginner's legend. |
| RSA19 | Low | Small inconsistencies: i7 is not "Home chord" where Imaj7 is; a sus chord's resolution is listed in two sections; "The three chords of a blues." is a fragment. |

## RSA1 (High): "The run-up to the tension chord" on moves that do not go to the tension chord

**Shown.** Beginner, "Where it goes", a typed diminished triad or m7♭5 whose root lies a 5th above a major chord:

- C major, G°: `C  v° → I  The run-up to the tension chord  [home]`
- C major, C°: `F  i° → IV  The run-up to the tension chord`
- C minor, F°: `B♭  The run-up to the tension chord`; E♭° → A♭; B♭° → E♭

**Derivation.** The standard term behind these rows is "Minor ii–V, applied": G° → C is ii°–V of F minor, so C is the V of some other key. In the home key C is the tonic, which the same panel calls "Home chord: where the music rests", and F is the 4 chord, "Moves away from home". At Beginner "the tension chord" means the key's V everywhere else (G's job line: "The tension chord: it pulls you home"). The table's pattern `^Minor ii–V` also catches "Minor ii–V, applied", so the name written for ii° → V of the home key is shown where the target is any other chord. In the first example the row calls the home chord the tension chord and carries the "home" tag beside it.

**How often.** 66 rows in 66 panels, all 24 keys; 11 of them land on the home chord (lower bound: 12 typed roots).

**Fix.** Give "Minor ii–V, applied" no Beginner row (say less), or its own true name ("Leads on, a 5th down"). Anchor the pattern to the exact terms "Minor ii–V" and "The ii–V". Add a test that every row named "…the tension chord" lands on the key's V or vii°.

## RSA2 (High): a major 7th chord on the 5th degree is read as the key's V

**Shown.** Beginner, typed Gmaj7 or Gmaj9 in C major (and the same on the 5th of every key, major and minor):

- Job: "Outside C major (Vmaj7). It uses notes from outside the key."
- Where it goes: `C  Vmaj7 → I  Home: the strongest ending  [home]`
- What leads here: `Dm  ii → Vmaj7  The run-up to the tension chord`, `F  IV → Vmaj7  The run-up to the tension chord`, `C  I → Vmaj7  Straight to the tension chord`
- A minor, Emaj7: `Am  Vmaj7 → i  Home: the strongest ending  [home]`

**Derivation.** Gmaj7 is G B D F♯. The pull of V7 → I is the tritone B–F closing onto C–E; Gmaj7 has F♯ in place of F, so there is no tritone and no 7th falling to the 3rd, and F♯ is not a note of C major. Gmaj7 → C is Imaj7 → IV in G major: a chord at rest moving away, the opposite of an ending. The app's own rule says so (`resolutions.ts`: "a major chord with a 7th, 6th or 9th and no ♭7 is a resting chord, I or IV, never a V"). The key's move table is matched on the chord's core triad (`familyQ` turns maj7 into a plain major), so the V's moves are given to Vmaj7. Intermediate shows the same rows as "Authentic cadence (V, no 7th)" and "Predominant to dominant", so this is older than the milestone; at Beginner the plain words make the claim flat: the strongest ending, the tension chord.

**How often.** "Home: the strongest ending" from a maj7 or maj9: 48 rows, 24 keys. "…the tension chord" said of a Vmaj7 or Vmaj9: 98 rows in 38 panels.

**Fix.** A chord with a major 7th on the 5th degree takes no dominant moves at any level: no cadence onto home, no "run-up" into it. G6 and Gadd9 (all notes in the key, no 7th) can keep them. Test: no row named as a cadence starts from a chord holding a major 7th.

## RSA3 (High): Beginner's Blues map in E♭ and A♭ is spelled from D♯ minor and G♯ minor

**Shown.** Blues view, Beginner, home E♭ (screenshot `rr5a-blues-eb`). The panel: "Blues in E♭ · E♭7 · A♭7 · B♭7. Home is E♭ … notes of G♭ major, so the map is G♭ major's". The legend: "home: E♭, drawn on E♭ minor's map". The notes on the map: E♭ (1), G♭ (♭3), A♭ (4), B♭ (5), D♭ (♭7). The chords on the same map: "D♯m (i)", "G♯m (iv)", "A♯m (v)", "B (VI)", "F♯ (III)", "C♯ (VII)", "E♯m", "E♯". In A♭ the map reads G♯m (i), C♯m, D♯m, E, B, F♯.

**Derivation.** The Blues view names its root from the list C, C♯, D, E♭, E, F, F♯, G, A♭, A, B♭, B. Beginner's one name is taken with `oneChordName(names, root, 'm')`, which spells the key from the minor-key list (…D♯, …G♯…). The two lists differ on exactly two roots. So the triangle whose three corners are labelled E♭, G♭ and B♭ is named D♯m, and the chord the panel calls G♭ major is F♯ on the map. Before the change the map showed both names ("E♭m / D♯m"); the one-name rule now keeps the wrong one of the two.

**How often.** 2 of the 12 blues roots, every chord name on the map except the three dominant 7ths (which have their own labels).

**Fix.** In the Blues view, spell the one name from the root as the view names it (E♭, A♭), so the chords agree with the notes drawn on them. Test: on the Beginner Blues map in all 12 roots, the i chord's name starts with the view's root.

## RSA4 (High): the map's one name is not the panel's name

**Shown.** Key view, Beginner, D♭ major (screenshot `rr5a-db-G`). The map draws a triangle "G". Click it and the panel reads:

- Head: "A𝄫 major", notes "A𝄫 · C♭ · E𝄫", "Outside D♭ major (♭V)"
- "The chords A𝄫 likes to move to", "Chords that lead nicely into A𝄫"
- Smoothest moves: `Gm  Same root, other mood`, `Em  Its relative…`, `Bm  Swap one note…`

Other cases: E♭ major "E" opens "F♭"; "A" opens "B𝄫"; E major "Gm" opens "F𝄪m"; A major "Cm" opens "B♯m"; C minor "B" opens "C♭".

Second form, where the panel's row and the map disagree: C major, D♭ picked: the row "D♭m: Same root, other mood" points at the triangle the map draws as "C♯m". C major, C♯m picked: the row "C♯" is the map's "D♭". D major, B♭: the row "B♭m" is the map's "A♯m".

**Derivation.** The map now gives a Beginner the player's name (G for A𝄫), which is the right call for the level. The panel still opens the lattice spelling (`triadName` of the triangle), so the chord a Beginner clicked is renamed in the heading, with double flats. Inside the panel the rows use a third rule (`asPlayed`), so under the head "A𝄫" the parallel minor is "Gm" and is said to have the "same root". Each statement is true enharmonically; a first-year student cannot see that, and what they read is a different chord from the one they clicked, then a claim that A𝄫 and G are one root. The one-name change set out to end exactly this ("E♭ in E♭ major, never E♭ / D♯").

**How often.** Head differs from the map's name: 60 triangles in 20 of the 24 keys (all but C, G major and E, A minor). A row names a chord differently from every triangle of that chord on the map: 100 distinct rows in 16 keys.

**Fix.** One rule for a Beginner's chord name, used by the map, the panel's head and notes, and the rows: the name the map shows is the name the panel opens with (G, notes G B D), and a row names its chord as the map draws it. Test: for every triangle in 24 keys at Beginner, the panel's head equals the map's label, and every row's chord name equals the label of a triangle on the map.

## RSA5 (Medium): "A held note settles" for the move into a sus chord

**Shown.** Beginner, "Smoothest moves", typed dominant 7ths: `C7sus4  A held note settles` under C7; `G7sus4  A held note settles` under G7.

**Derivation.** C7 → C7sus4 moves E up a half step to F. The chord's 3rd leaves and the unsettled 4th arrives: a suspension is being made, not resolved. The standard line behind the row says both halves ("A suspended note settles onto the 3rd, or the 3rd lifts to a suspension"); the plain name kept only the first. It is true in the other direction (Csus4 → C: F falls to E), which is also where the chord type's own line puts it ("Its 4th usually falls a half step").

A smaller case of the same name: `Gsus4 → C  A held note settles [home]` (11 rows). There the 4th, C, is kept as the new root and D rises to E; nothing held settles onto a 3rd.

**How often.** 288 rows in 288 panels, all 24 keys (of 1,657 rows with this name).

**Fix.** Name by direction: into the sus chord, "The 3rd lifts: a note left hanging" (or simply "One note moves a half step", which is true and already used); out of it, keep "A held note settles". For Vsus4 → I, "Home, from the sus chord" or the plain "Falls a 5th".

## RSA6 (Medium): "Steps up into…" for a diminished 7th whose root does not step up

**Shown.** Beginner, "Where it goes", a typed diminished 7th: C major, `D°7 → C  Steps up into home [home]`, `F°7 → C  Steps up into home`, `G♯°7 → C  Steps up into home`; `C°7 → G  Steps up into the next chord`, `E°7 → Dm  Steps up into the next chord`.

**Derivation.** The name was written for the leading-tone triad, whose root rises a half step (B° → C). A diminished 7th leads to four chords, and the panel rightly lists them from every spelling. D°7 is D F A♭ B: into C major, B rises a half step to C, but D falls a whole step, F falls a half step and A♭ falls a half step. Three of four notes go down, and the chord's named root, the one thing a Beginner compares, goes down from D to C. For F°7 → C the root is a 5th away.

**How often.** 468 of 868 rows with this name, in 288 panels, all 24 keys; 72 of them "into home".

**Fix.** For a diminished 7th say what is true of all four targets: "Every note moves one step: it leads into home" / "…into the next chord". Keep "Steps up into…" for the triad and the m7♭5 on the leading tone only.

## RSA7 (Medium): names that count notes, shown where the count is false

**Shown.** "What leads here" and "Where it goes" are read from the chord's core triad, and the row keeps the triad's name when the chord has more notes.

- `Am → Fmaj7  A close neighbor: two notes shared`: A C E and F A C E share three notes. Am → Fmaj9 likewise. 75 of 322 rows.
- `Cm → A♭maj7  Swap one note: a close neighbor`: C E♭ G into A♭ C E♭ G; no note is swapped, one is added. `Cm6 → A♭` and `Cm → A♭7` change more than one note. 100 of 700 rows.
- `C → E♭7  A darker chord, borrowed from the minor`: E♭ G B♭ D♭; C minor has no D♭. `C → A♭7` (G♭) likewise. 88 of 245 rows.
- `Cm → E♭7  Its relative: most notes shared, other mood` (C minor): E♭7 is not Cm's relative major; it holds D♭, outside the key. 72 rows.

**Derivation.** As above, by the notes. Each name is true between the two plain triads.

**Fix.** Show a counting name only where the count holds for the two chords as shown (the test for "One note moves a half step" already does this for its rows; do the same for "two notes shared", "Swap one note", "borrowed from the minor", "Its relative"). Elsewhere fall back to a name that claims no count ("A close neighbor").

## RSA8 (Medium): a name that describes one chord, printed beside the other

**Shown.** A row is headed by the chord at the other end, then the name.

- A♭ in C major, "Chords that lead nicely into A♭": `C  I → ♭VI  A darker chord, borrowed from the minor`. The darker, borrowed chord is A♭; the row reads as if it were C, the home chord. Same under E♭ and Fm. 245 rows.
- Em in C major, "What leads here": `C  I → iii  Almost home`. "Almost home" is Em; printed beside C, which is home. 36 rows.
- B° in C major (reached by clicking the red band's label, the new feature): `C  I → vii°  A passing chord between two others`. The passing chord is B°. 14 rows.
- C7 in C major, "Where it goes": `F  I7 → IV  Its own pull chord`. F is not a pull chord; C7 is F's. 626 rows. (Under "What leads here" the same words sit beside the right chord: `A7  V7 of ii  Its own pull chord` under Dm.)

**Derivation.** The standard terms name the move ("Secondary dominant", "Tonic substitute"); several plain names name a chord instead, and the row puts them beside whichever chord is not the panel's.

**Fix.** Word each as a move, readable from either end: "Home steps aside for a darker chord", "Home to its stand-in", "Home, passing through B°", and for the applied dominant "Pulls into F, as its own tension chord" under "Where it goes".

## RSA9 (Medium): "Surprise: sounds like home, but isn't"

**Shown.** `G7 → Am  V7 → vi  Surprise: sounds like home, but isn’t` (C major); `E → F  V → VI` (A minor); `G7 → A♭  V7 → ♭VI` (C major). 271 rows, all keys.

**Derivation.** In a deceptive cadence the V sounds as if it is going home; the chord that arrives does not sound like home, which is the surprise. A♭ after G7 in C major sounds nothing like C. vi shares two notes with I, but a Beginner told "Am sounds like home" has been told something they will not hear.

**Fix.** "Surprise: you expect home and get Am instead" (the chord named), or "Surprise: it turns away from home".

## RSA10 (Medium): a minor key's VII7 "leans toward home"

**Shown.** A minor, typed G7: "In A minor: the chord on the 7th degree (VII7). Leans toward home, without the strong pull of V." Then "Where it goes": `C  VII7 → III  Its own pull chord`, `Am  VII7 → i  Surprise: it steps up instead [home]`.

**Derivation.** G B D F is the dominant 7th of C, the relative major: B–F closes onto C–E. The plain triad G can go to Am (the subtonic move, which the panel names "The rock way home") or to C; with the 7th it points at C. The job line is chosen from the core triad (v or VII), so G7, G9 and G13 get the triad's line, and the rows beneath contradict it.

**How often.** VII7, VII9 and VII13 in each of the 12 minor keys.

**Fix.** For VII with a ♭7: "The tension chord of C, the relative major: it pulls there, not home."

## RSA11 (Medium): chord numbers in minor keys do not match the map's note numbers

**Shown.** A minor, Beginner: C is "In A minor: the 3 chord (III)", F "the 6 chord (VI)", G "the chord on the 7th degree (VII)". On the map the same roots are labelled C (♭3), F (♭6), G (♭7). G♯° and G♯°7 are also "the chord on the 7th degree (vii°)".

**Derivation.** C is three half steps above A, a minor 3rd. The map counts every note against the major scale (1 2 ♭3 4 5 ♭6 ♭7), the guitar convention the app settled on. The numerals count against natural minor (III, VI, VII), the classical convention; both are sound. The plain words follow the numeral, so a Beginner sees "the 3 chord" built on the note marked ♭3, and two chords a half step apart (G and G♯°) share the words "the chord on the 7th degree".

**How often.** 252 panels in the 12 minor keys.

**Fix.** A teaching judgment for Zahid. My recommendation: in minor keys say "the ♭3 chord (III)", "the ♭6 chord (VI)", "the chord on the ♭7 (VII)" and "the chord on the raised 7th (vii°)", so the words match the map and the numeral stays as the classical form in brackets.

## RSA12 (Medium): "V of vi" and "Close by" as a Beginner's heading

**Shown.** E in C major: "Outside C major (III). V of vi: it borrows a note from outside the key." A7, D, D7, B, C7 likewise. Map picks near home with no other reading: "Close by: it borrows two notes from outside the key." (A♭m in C minor).

**Derivation.** Both statements are true. But `plainHead` turns the other headings into plain words and leaves these two as they are. "V of vi" is the applied-dominant shorthand, which the rows on the same screen call "Its own pull chord"; the job lines say "the 6 chord". "Close by" is the app's own measure (TD₁₂ under 5.5), which Beginner does not have, and it says nothing about what the chord is for.

**How often.** "V of …": 479 panels, 24 keys. "Close by": 24 panels.

**Fix.** "The pull chord of Am (the 6 chord): it borrows a note from outside the key." For "Close by" alone, say only "It uses notes from outside the key."

## RSA13 (Medium): "step"

**Shown.** In one list a Beginner reads "One note moves a half step", "Up a whole step, rock style", and also "Falls a 5th: a strong, natural step", "Rises a 5th: a soft, light step", "Up a 4th: a step away", "Same job, one more step before the tension chord", "Turns minor: a darker step", "A step from Pachelbel’s Canon" (shown for vi → iii, a root a 5th up), "One step along", "One step up".

**Derivation.** A step is a 2nd: a half step or a whole step. That is the one interval word the level is given, and it is used correctly in half the names. In the others it means "a move". "Falls a 5th: a … step" puts a leap and a step in one phrase. 2,213 rows use "step" for a move that is not a 2nd.

"One step along" (546 rows) replaces "Up a half step", "Down a half step", "Up a whole step", "Down a whole step". Each of those is already in a Beginner's words and says more: A♭ → G in C minor is down a half step. The plain name is vaguer than the term it replaced, with nothing gained.

**Fix.** Keep "step" for half and whole steps. Elsewhere "move": "Falls a 5th: a strong, natural move". Show the four root-motion names as they are ("Down a half step").

## RSA14 (Low): "Falls a 5th" for a tritone

`A♭ → D°  VI → ii°  Falls a 5th: a strong, natural step` (C minor). A♭ down to D is a diminished 5th, six frets, not the seven a Beginner counts for a 5th. The standard term ("Descending fifth") covers it as a step of the diatonic sequence; the plain one invites the count. 18 rows. Fix: for VI → ii°, "On toward the tension chord" or no row.

## RSA15 (Low): wording

- `B♭7 → C  The rock way home: from a step below` (12 rows). ♭VII7 → I is the backdoor cadence, a jazz move (the app's own line: "Jazz's other way home"). The rock move is the plain ♭VII. Fix: "The back way home, from a step below" for the 7th chord.
- `G+ → C  Augmented dominant` (19 rows): the one standard term with no plain name. Fix: "Pulls home, with one note pushed up".
- "Down to IV, the rock way (V–IV–I)": numerals in a sentence, where the job lines say "the 4 chord". Fix: "Down to the 4 chord, the rock way".
- "One voice walks inside the chord": "voice" is not a word the level has, and for Cm7 → E♭7 the chord's name changes root, so "inside the chord" is hard to see. Fix: "One note walks by half steps".
- The same half-step move has four names by context ("One note moves a half step", "One voice walks…", "Swap one note…", "A held note settles"). All true where RSA5 and RSA7 do not apply; fewer names would teach more.

## RSA16 (Low): tritone substitutes at Beginner

`E♭7  A jazz pull from a half step above` is one of the two "chords that lead nicely into" every chord from outside the key (2,621 rows), and is listed under "Where it goes" for every typed dominant 7th a half step above a key chord. The words are true. A first-year student has no use for the tritone substitute of a chord that is itself outside the key; "say less" applies. Fix: at Beginner keep it only onto the home chord, or drop it.

## RSA17 (Low): the one name for chords from outside the key

`oneChordName` is right for every chord whose root is a note of the key (checked in 24 keys: E♭ in E♭ major, A♯ (V) in D♯ minor, E♯m in F♯ major), and no chord gets two names on one map. For a root outside the key it takes the lattice's first name unless that root is E♯, B♯, F♭, C♭ or doubled. So:

- A♯m in D, G and A major (and their relative minors), and in E major, where chord books and players write B♭m (A♯m's 5th is E♯).
- G♭m in A♭ major and F minor, D♭m in E♭ major and C minor, where F♯m and C♯m are the commoner names (G♭m's 3rd is B𝄫).
- One root, two spellings on one map: in E major the major chord is "B♭" and the minor chord "A♯m"; in C major "G♭" and "F♯m", "D♭" and "C♯m".

By function several of these are defensible (D♭m is ♭vii of E♭), so this is convention. Fix: for a root outside the key, prefer the name whose triad has no double accidental and no E♯, B♯, F♭, C♭ among its three notes.

## RSA18 (Low): the legend and the panel in minor keys

- Legend, Scale boundary on: "B°, the key's one diminished chord: tense and unstable" (A minor). True of natural minor. The panel also reads G♯° as inside the key ("the chord on the 7th degree (vii°) · The tension chord"). Fix: "the diminished chord of the scale", or leave as is and accept the gap.
- The function colors paint Em (v) and G (VII) red, and the legend says "dominant: tension: pulls home"; the panel says of both "Leans toward home, without the strong pull of V". E (V), the chord that does pull, sits outside the boundary, dimmed.
- The band is drawn with red rings on its two end notes (B and F); Beginner's legend swatch shows the band only. The rings mark the tritone, which the level does not name, so either draw no rings at Beginner or leave them unexplained knowingly.

The legend line, the ⓘ popup's lead ("the red band marks its one diminished chord") and the chord type's line ("Tense and unstable…") agree with each other.

## RSA19 (Low): small inconsistencies

- Cmaj7 in C major is "Home chord"; Am7, Am6 and Am9 in A minor are "the 1 chord (i7) · Restful: home, or a stand-in for it."
- Csus4 lists `C  A held note settles` under "Where it goes" and again under "Smoothest moves".
- A sus chord inside the key has an empty job line (196 panels). Saying nothing is fine; the empty paragraph should not be drawn.
- Dominant 7th: "The three chords of a blues." is a fragment a Beginner can read as "this chord is three chords". Fix: "In a blues, all three chords are this type."
- Typed D♭7 lists `C♯7sus4` in its smooth moves: the root changes spelling within one row.

## Checked and clean

- **The 19 chord-type lines** (`PLAIN_USE`), each against its formula and common use: major, minor, dominant 7th ("most often to the chord a 5th below"), maj7, m7, sus4 (4 is a half step over the major 3rd, so "falls a half step, and the chord becomes major" holds), sus2, 6, m6 (the 6th is major), add9, diminished, m7♭5, °7, augmented (the 5th raised a half step), 9, maj9, m9, 7♭9, 13. All true in any key. "minor 7th flat 5 (m7♭5)" is ø7's other standard name.
- **Job lines** in 24 keys: "Home chord · Where the music rests"; "Moves away from home" (ii, IV; ii°, iv, VI); "Restful: home, or a stand-in for it" (iii, vi; III), a convention, said as one; "The tension chord: it pulls you home" (V, V7, vii°; a minor key's major V and vii°); "Leans toward home, without the strong pull of V" for v and the plain VII triad. "the chord on the 7th degree" avoids "the 7 chord" well.
- **Outside headings**: "Borrowed from C minor" (♭III, ♭VI, ♭VII, iv, v and their colored forms): every note the chord takes from outside the key is a note of the parallel natural minor, in all 12 major keys. "Borrowed from A major" (a minor key's major IV): likewise. "Home, turned minor", "Home, turned major", "A half step above home": root checked in every key. The count in "it borrows a note / two notes" matches the chord's notes; a minor key's raised 7th is rightly not counted. A dominant 7th on the tonic is read as V of iv / V of IV, not as home turned major.
- **Move names that hold for every row shown**: "Home: the strongest ending" from V and V7 (384 rows less RSA2's 48); "A strong pull: the tension resolves" (V7 onto the tonic's other mode); "The “amen” ending / move" (root rises a 5th in every row); "Leaving home"; "Straight to the tension chord" (home to V, every row); "The run-up to the tension chord" from ii, IV, iv, ii°, iiø7 (686 rows less RSA1's 66 and RSA2's 98); "Same job, one more step before the tension chord" (IV → ii, iv → ii°); "Same root, other mood" (576 rows); "Its relative…" between plain triads and their 6th and 7th forms; "Up a whole step, rock style" (root rises two half steps, every row); "The rock way home" for ♭VII → I and VII → i; "Back home, gently" (v → i); "A step from Pachelbel’s Canon" (iii → IV and vi → iii, both in the Canon's I–V–vi–iii–IV); "Rises a 5th"; "Falls a 5th" (less RSA14's 18); "A jazz pull from a half step above" (root a half step above, every row); "Its own pull chord" (a major-3rd chord a 5th above its target, every row); "Surprise: it steps up instead" (root rises a half or whole step, every row); "One note moves a half step" and "One voice walks…" (exactly one note, one fret, every row); "Turns minor: a darker step" (IV → iv).
- **P, R, L badges** are hidden at Beginner, and "subV" and "+6" numerals with them; applied numerals read "V7 of ii".
- **The map**: one name per chord in all 24 keys, the key's own spelling for every root in the key, including the theoretical ones (F♯ major, D♯ minor). The diminished label is the key's own (B°, D♯° in E major, E♯° in F♯ major) and, read as the click reads it, opens the right chord in all 24 keys: vii° "The tension chord" in major, ii° "Moves away from home" in minor.
- **Intermediate and Advanced**: no Beginner wording in 14,028 rows; the map still draws both names and "tritone C–G♭" under the diminished label (screenshot, D♭ major); the standard chord-type lines are shown, and the corrected major-triad line ("home in a major key, and its I, IV and V") is true where the old one ("of every song") was not. `plainWords`, `chordRead`, `homeMap`, `transitions` and `infoFacts` tests pass.
