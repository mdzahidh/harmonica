# Errata in reference/

Things in `reference/` that look wrong, inconsistent or unclear. One entry per issue; Zahid takes this file to Newton, who corrects the vault and sends a new `reference/`. Nothing under `reference/` is edited.

Three sections:
- **A. Core theory**: claims about ratios, physics or music theory in the notes, the data or the SPEC. These need fixing in the vault **before** the steps that build on them. Each has an urgency and the step it blocks.
- **B. Visualization**: how the reference SVGs draw things, wording, or data that exists only to draw them. The theory is fine; the app has a workaround for each.
- **C. Requests**: new material the app needs from the notes. Not errors.

IDs are stable: errata E1, E2, …; requests R1, R2, …. New errata continue from E20, requests from R6.

## Rounds

| Round | Entries | Sent | Resolved by Newton | Verified and swapped in |
|---|---|---|---|---|
| 1 | E1–E15 | 2026-11-30 | 2026-11-30, all fixed (check.mjs 132 → 160) | 2026-11-30: every fix checked in the diff; 160/160 on our core; workarounds for E1–E4 removed |
| 2 | E16–E18, R1–R2 | 2026-11-30 | 2026-11-30, all fixed or done (check.mjs 160 → 657); new data/transitions.json (104 moves); review: ♯vii for the L of V in minor, iii → IV added, two terms renamed | 2026-11-30: every line checked by hand; 657/657 on our core; the app now takes every move's line, the roles and Newton's ranks from the data; tests check the app's moves and the notes' match both ways |
| 3 | R3–R5 | 2026-11-30 | | |

---

## A. Core theory: fix first

### E9 · "E falls to F": E → F is a semitone *up*  (status: fixed, verified 2026-11-30 · urgency: HIGH · blocks Step 4)
- File and place: data/minor.json · `narrative[1]` ("Am → F releases the ache (E falls to F)"), `progressions[2].story` ("E falls to F"); harmony-physics-s3-s4.md §4 "The minor triad's virtual root is the IV" ("E falls a semitone to F") and "Why maj7" ("Am → F (E falls to F: ache released…)"); diagrams/a-minor-worlds.svg · narrative line 2.
- What it says: E falls to F.
- Why it looks wrong: E (pc 4) to F (pc 5) is a rising semitone, 16/15. The same notes call E "F's leading tone", and a leading tone rises. Step 4 animates each voice-leading move, so the arrow would go up while the text says "falls".
- Suggested fix: "E rises to F" (or "E resolves up to F").
- What you did meanwhile: nothing. Step 1 shows the text verbatim; Step 4 waits for the fix.

### E10 · The landscape does not separate "rest" from "away": subdominant notes sit in basins too  (status: fixed, verified 2026-11-30 · urgency: HIGH · blocks Step 5, affects the family labels now)
- File and place: SPEC.md §3; data/major.json · `families.tonic.label` "rest (at the minima)", `families.subdominant.label` "away pull (rival basin)"; harmony-physics §3.6 framing; the major SVG legend.
- What it says: tonic notes sit "at the minima", dominant notes "on the slope", subdominant notes "in a rival basin"; `landscape()` "makes that literal".
- Why it looks wrong: `landscape()` with the locked defaults (6 partials, rolloff 0.88) has its minima at 316, 386, 498, 702, 884 ¢ at every drone from 110 to 440 Hz, i.e. 6/5, 5/4, **4/3**, 3/2, **5/3**. F (4/3) and A (5/3) are minima exactly like E and G, and nothing in a sensory-dissonance curve can mark a basin as "rival": roughness has no direction. The same holds in minor: C (6/5) and D (4/3), caste `away`, sit at minima like E (3/2). So the curve separates **slope** (D, B in major; F, G in minor) from **basin**, but not rest from away. The rest/away split comes from the denominator rule (whose series contains whom), not from roughness.
- Suggested fix: SPEC §3 and the family labels should claim only what the curve shows: "rest and away notes both sit in basins; homeward notes on the slope; what makes F's basin a rival one is the denominator rule (C is F's 3rd harmonic), not roughness." Or, if a literal "rival basin" is wanted, add a second measure that has direction, e.g. root salience / virtual pitch (Terhardt; Parncutt 1988), and lock that.
- Also: with the drone at A4 (440 Hz) there is a minimum at 986 ¢, 32 ¢ below 9/5 (1018 ¢). The claim "♭7 on a slope" still holds, but narrowly, and check.mjs does not test 8/5 or 9/5. Worth locking if it stays in the SPEC.
- What you did meanwhile: nothing. Step 1 shows the labels verbatim; Step 5 waits for the fix.

### E11 · "B is the sharpest dissonance in the scale" disagrees with the app's own landscape  (status: fixed, verified 2026-11-30 · urgency: MEDIUM · blocks Step 5)
- File and place: harmony-physics §3 "The 2nd and 7th, honestly" ("against C alone it's the sharpest dissonance in the scale (semitone from the octave!)").
- What it says: B against C is the most dissonant scale note.
- Why it looks wrong: the locked `dissonance()` against a C drone, minus the unison baseline, gives D 0.508, E 0.311, F 0.225, G 0.085, A 0.148, B 0.332 at C4. At C3 it gives D 0.724, E 0.482, F 0.396, G 0.175, A 0.242, B 0.319. D (9/8) is the roughest at both. B is second at C4 and fourth at C3. The leading tone's pull is about its semitone distance *to the octave* (B → C'), not about roughness against the root. Step 5 plots this curve, so the notes and the plot would contradict each other.
- Suggested fix: "against C alone it is tense, and it sits a semitone under the octave: that adjacency is the pull" (drop "sharpest dissonance"), or name the model under which it is sharpest.
- What you did meanwhile: nothing (not shown in Step 1).

### E12 · The tritone is called irrational, but in this app's just tuning it is 7/5 or 64/45  (status: fixed, verified 2026-11-30 · urgency: MEDIUM · blocks Step 3, since E7 is played in just intonation)
- File and place: harmony-physics §4 "Why E7 is minor's return engine", paragraph "The tritone, and which way it resolves".
- What it says: "G♯–D is 600¢, the √2 split of the octave: an irrational ratio, so the denominator rule (§3.4) can't classify it at all — it has no ancestry, no family, no home."
- Why it looks wrong: that holds in 12-TET only. The SPEC asks for just playback of E7 as 4:5:6:7, where G♯–D is **7/5 (582.5 ¢)**; with the scale's D it is **64/45 (609.8 ¢)**. Both are rational, and the denominator rule classifies them: in 7/5, q = 5, so D is not in G♯'s series, and both are harmonics (5 and 7) of a common fundamental, **E**, the dominant root itself. That is a stronger statement than "no ancestry", and it is what the app will play.
- Suggested fix: "In 12-TET the tritone is √2 and has no ancestry. Tuned as E7 = 4:5:6:7 it is 7:5: G♯ and D are E's 5th and 7th harmonics, so the denominator rule points straight at E."
- What you did meanwhile: nothing (not shown in Step 1).

### E13 · "31 cents below 12-TET" is measured from E, not from A  (status: fixed, verified 2026-11-30 · urgency: MEDIUM · Step 3 shows cents)
- File and place: data/minor.json · `worlds[V7].jiNote` ("D = 7/4 above E (= 21/8 from A, 31 cents below 12-TET)").
- What it says: the harmonic 7th D, written as 21/8 from A, is 31 ¢ below 12-TET.
- Why it looks wrong: 7/4 is 968.8 ¢, 31.2 ¢ below the tempered minor 7th *above E*. From A, 21/8 folds to 21/16 = 470.8 ¢, which is 29.2 ¢ below tempered D (500 ¢). The 2 ¢ gap is the just E (3/2 = 702 ¢). Step 2 and Step 3 display "deviation from 12-TET" per note, so the app will print −29.2 ¢ next to a note the data calls −31 ¢.
- Suggested fix: "(= 21/8 from A; 31 ¢ flat of the tempered 7th above E, 29 ¢ flat of tempered D)".
- What you did meanwhile: nothing (not shown in Step 1).

### E7 · The dynasty's "×3/2" links do not all hold for the just ratios  (status: fixed, verified 2026-11-30 · urgency: MEDIUM · Step 2 shows ratios on hover)
- File and place: data/major.json · `dynasty.step` and `notes[].ratio`; major-scale-narrative.svg · chain labels.
- What it says: every link F → C → G → D → A → E → B is "×3/2".
- Why it looks wrong: with the scale's own ratios, five links are exactly 3/2, but D → A is (5/3)/(9/8) = 40/27, a syntonic comma (21.5 ¢) narrow. The chain is the Pythagorean derivation (A = 27/16, E = 81/64). `commaNote` says E and A differ, but not that the chain breaks at D → A. Hovering D and A in Step 2 would show ×3/2 drawn between 9/8 and 5/3.
- Suggested fix: add to `commaNote`: "With the just ratios the chain is pure except D → A = 40/27, a comma narrow: the seam where the 5-axis takes over."
- What you did meanwhile: drew "×3/2" on every link, as the diagram does.

### E14 · "You own only your fifth", but A owns three notes  (status: fixed, verified 2026-11-30 · urgency: LOW)
- File and place: data/minor.json · `narrative[4]`; harmony-physics §4 "One-line narrative".
- What it says: "you are home, but you own only your fifth".
- Why it looks wrong: the same section, the data (`owner: "A"` on A, B, E) and check.mjs ("A owns 3 of 7") say A owns A, B and E. What A has only its fifth of is *rest*: "Rest: A, E only". The line conflates owning and resting.
- Suggested fix: "you are home, but the only rest you own is your fifth; …".
- What you did meanwhile: nothing (the line is not in the Step 1 diagram).

### E15 · "Three octaves down" is a factor of 10, not 8  (status: fixed, verified 2026-11-30 · urgency: LOW)
- File and place: data/minor.json · `rootlessFmaj7.caption`; a-minor-worlds.svg · line under the stack ratio.
- What it says: "minor points three octaves down at a note it never plays".
- Why it looks wrong: the virtual root is A ÷ 10, i.e. 3 octaves plus a major third (3.32 octaves). `virtualRoot.note` in the same file already says so, so the caption contradicts its own data.
- Suggested fix: "minor points three octaves and a third down (A ÷ 10) at a note it never plays".
- What you did meanwhile: Step 1 shows the caption verbatim; the line above it gives the exact A ÷ 10 = 44 Hz, computed.

### E19 · Private metaphors stand where standard terms belong: the roles of chords and notes, and many move lines  (status: open · urgency: MEDIUM · blocks the key view's role lines and quoted move lines, hidden meanwhile)
- File and place: data/major.json · `notes[].role` ("rests; lives in I and IV (pivot stone)", "home-blooded but not at rest", "the doorknob: leading tone", "the shadow tonic"), `notes[].pedigree`, `chords[].role` and `caption` ("away world", "the parent's house — pulls you out", "return engine"); data/minor.json · `notes[].caste` and `pedigree` ("the missing doorbell", "the ancestor that contains you", "grandchild via E"), `worlds[].role`; data/transitions.json · `moves[].line`, 50 of 104 lines (e.g. "the plagal cadence: the parent hands you home", "the engine resolves: 7→1 and 2→1, and the tritone closes, 4→3", "two notes stay, 4 falls to 3: the parent's house becomes the shadow tonic's", "the sibling darkens: its 3rd falls a semitone").
- What it says: chords and notes are given family and household roles: parent, child, sibling, the engine, the away world, the house and its furniture, the shadow tonic, the doorknob and doorbell, the dynasty, castes and pedigrees.
- Why it looks wrong: these are not music-theory terms, and the app's users (teachers, and guitarists at every level) learn the standard ones. Each has a standard statement: IV is the subdominant (a predominant), V or V7 the dominant, vi the relative minor (a tonic substitute), degree 7 the leading tone, degree ♭7 of natural minor the subtonic. "Lives in I and IV" leaves out vi (1 is also the 3rd of vi), and 5 also lives in iii. A line such as "the engine resolves" adds a metaphor to a cadence the standard term already names (the authentic cadence).
- Suggested fix: restate each role and each move line in standard terms, as a teacher would say it: the function (tonic, subdominant or predominant, dominant), the scale-degree name and tendency for a note (1 tonic, home; 2 supertonic, tends to 1; 3 mediant, stable; 4 subdominant, tends down a half step to 3; 5 dominant, stable; 6 submediant, tends down to 5; 7 leading tone, tends up to 1; in natural minor ♭3 mediant, 4 tends down to ♭3, ♭6 tends down a half step to 5, ♭7 subtonic, no leading-tone pull), and for a move the cadence or the voice motion. Write "half step" and "whole step", not "semitone" and "tone", and "color" in American spelling. Keep a line only where it says something beyond the voice move.
- What you did meanwhile: the app hides the "Key role" line and the notes' note roles and pedigrees, and shows each note's degree name and tendency from the table above (`src/view/notes.ts`, `DEGREE`). A move line that uses one of the metaphors is not shown; the rest are shown with "half step", "whole step" and "color" (`src/view/transitions.ts`, `METAPHOR`, `standardLine`). Not sent yet: Zahid sends the round.

---

## B. Visualization: the reference drawings and drawing-only data

### E1 · The 7→1 arrow names a colour key that theme.json does not have  (status: fixed, verified 2026-11-30)
- File and place: data/major.json · `pulls[0].arrow` (B → C)
- What it says: `"arrow": "gold"`
- Why it looks wrong: SPEC §2 says arrow colours follow each item's `arrow` field, looked up in `data/theme.json`, whose `arrows` keys are `normal`, `strongest`, `parent`, `engine`, `sibling`. There is no `gold`. Every other pull and exit uses a theme key.
- Suggested fix: `"arrow": "strongest"`.
- What you did meanwhile: `arrowColor()` in src/core/keyStory.ts maps `gold` to `arrows.strongest`.

### E2 · The dynasty's node colours are not in the data, and the neutral grey is not in the theme  (status: fixed, verified 2026-11-30)
- File and place: diagrams/major-scale-narrative.svg · "chain nodes"; data/major.json · `dynasty`; data/theme.json · `roles`
- What it says: the SVG draws F teal, C gold, G blue, and D, A, E, B neutral grey (`#262b33` / `#6d7480` / `#c8ccd2`).
- Why it looks wrong: these are not the notes' families (G is `tonic`, gold; D and B `dominant`; A `subdominant`). They appear to encode "root of IV / I / V", matching the labels, but the data does not say so, and the grey has no theme entry. RULES says "colours mean a family", so a blue G beside a gold G needs a stated rule.
- Suggested fix: state the rule in `dynasty` (e.g. `"nodeColour": "the three chord roots take their chord's colour; the rest neutral"`) and add a `neutral` role to theme.json.
- What you did meanwhile: src/core/keyStory.ts colours each chord's root with its chord's colour and the rest neutral; the grey is copied from the SVG into src/view/keyStory.ts.

### E3 · Ghost notes use two different colour rules  (status: fixed, verified 2026-11-30)
- File and place: diagrams/major-scale-narrative.svg · "notes in boxes" and the legend
- What it says: ghost C in IV is gold (its own family); ghost G in V is blue (the host box, though G is tonic); the legend swatch is grey.
- Why it looks wrong: one convention should hold for both.
- Suggested fix: pick one (own family, matching "colours mean a family", or host chord) and draw both ghosts that way.
- What you did meanwhile: both ghosts take their own family's colour (gold).

### E4 · Diagram text that is not in the data  (status: fixed, verified 2026-11-30)
- File and place: both SVGs vs data/major.json and data/minor.json
- What it says: the SVGs print text the data does not hold: the four section headings and their subheadings; "(contains C)" under F and "leading tone" under B in the dynasty; "flat-ward" / "sharp-ward"; "root removed"; the ghost-ratio notes "1 (lives here)" and "3/2 (shared)".
- Why it looks wrong: RULES says to load the wording and not retype it, so these have no loadable source.
- Suggested fix: add them, e.g. `sections: [{ title, subtitle }]` per file, `dynastyNote` on F and B, a `bracket` label in `rootlessFmaj7`.
- What you did meanwhile: the headings and "flat-ward"/"sharp-ward"/"root removed" are written verbatim in src/view/keyStory.ts, marked with this entry; the second lines and ghost notes are left out.

### E5 · "Each exit takes its world's colour" does not hold for iv → i  (status: fixed, verified 2026-11-30)
- File and place: SPEC.md · §2 "Diagram items and extensions"; data/minor.json · `arrowNote`
- What it says: each minor exit takes its world's colour (arrowNote then lists "grey iv→i").
- Why it looks wrong: the iv world is teal (`away`), its exit grey (`"arrow": "normal"`); the sentence and its own example disagree.
- Suggested fix: "…except iv → i, drawn grey as the soft, plagal exit".
- What you did meanwhile: followed each exit's `arrow` field (iv → i grey, as in the SVG).

### E6 · The ♭VI → V7 exit has no `arrow` field  (status: fixed, verified 2026-11-30)
- File and place: data/minor.json · `exits[4]` (bVI → V7)
- What it says: no `arrow` key, unlike every other exit and pull.
- Why it looks wrong: arrow colours follow the `arrow` field; this extension is drawn from Step 2 on (the Andalusian progression).
- Suggested fix: add one, e.g. `"arrow": "engine"`.
- What you did meanwhile: nothing yet; `arrowColor()` would fall back to grey.

### E8 · physics.mjs points to a checker path that does not exist  (status: fixed, verified 2026-11-30 · housekeeping)
- File and place: physics.mjs · line 2
- What it says: "The app's src/core must agree with these (tests/check.mjs)."
- Why it looks wrong: the checker is `reference/key-story/check.mjs`; `tests/check.mjs` here is the Tonnetz golden check.
- Suggested fix: "(reference/key-story/check.mjs)".
- What you did meanwhile: nothing needed; `npm run check:story` runs the right one.

### E16 · Minor-key numerals mix two conventions, and differ from the book's  (status: fixed, verified 2026-11-30 · visible in the app now)
- File and place: data/minor.json · world ids `bVI`, `bVII`, labels "(♭VI)", "(♭VII)", `worlds[bVII].caption` ("walks down to ♭VI"), exit `label` "♭VI → V", narrative[2] "(♭VI → V)"; SPEC §2; harmony-physics §4 ("A minor with bVI"). Against: `III` (world id and label "(III)") in the same file.
- What it says: ♭VI and ♭VII, but III.
- Why it looks wrong: two conventions in one file. Read against the parallel major (pop and jazz usage) the chords are ♭III, ♭VI, ♭VII; read against natural minor (classical usage, and the Harmonic Grid book, whose labels are locked in this app) they are III, VI, VII. The notes use ♭ for two of them and not for the third. The app's key view now shows the book's VI and VII next to a quoted line from the notes that says "walks down to ♭VI".
- Suggested fix: use the book's convention throughout the notes (III, VI, VII; ids `VI`, `VII`), or, if the notes keep the pop convention, write ♭III as well and say so once in the SPEC. The first keeps one convention across the whole app.
- What you did meanwhile: the app shows the book's numerals and quotes the line as it is.

### E17 · The same role has two names: "AWAY-WORLD" / "away world", "RETURN ENGINE" / "the engine"  (status: fixed, verified 2026-11-30 · low)
- File and place: data/major.json · `chords[].label` ("AWAY-WORLD · IV (F major)", "HOME · I (C major)", "RETURN ENGINE · V (G major)"); data/minor.json · `worlds[].label` ("D minor — away world (iv)", "E7 — the engine (V7)").
- What it says: hyphenated capitals in major; spaced lower case, with "the", in minor.
- Why it looks wrong: the app now shows a chord's role in the panel for whichever key is chosen, so the two spellings appear side by side ("away-world" in C major, "away world" in A minor; "return engine" vs "the engine").
- Suggested fix: one name per role in both files, e.g. a `role` field: "away world", "home", "return engine", "hidden parent", "bright sibling", "passing step".
- What you did meanwhile: the app derives the role from the labels (lower-cased) and shows them as they are.

### E18 · A check.mjs comment claims a check that is not made  (status: fixed, verified 2026-11-30 · housekeeping)
- File and place: reference/key-story/check.mjs · §11 comment ("every extension is flagged").
- What it says: §11 checks that every extension is flagged.
- Why it looks wrong: §11 tests the arrow keys and "E rises to F"; nothing tests the `extension` / `inDiagram` flags.
- Suggested fix: add the check (every pull, exit and world has `inDiagram: true` or `extension: true`, not both) or drop the words.
- What you did meanwhile: nothing needed.

---

## C. Requests: new material for the key view

The key view now explains a selected chord in the chosen key: its three one-step moves out (P, R, L) and the moves into it, ranked. Standard terms come first; a line from the notes is quoted under a move where one exists and holds in every key. The ranking is the app's own (standard common-practice, pop and jazz teaching), shown below for C major and A minor; every other key is the same by transposition.

### R1 · Restate the lines that name notes, by degree  (status: done, verified 2026-11-30)
- What is asked: key-free versions (degrees or roles, no note names) of the lines the app cannot quote in other keys: minor.json `exits[V7→i].caption` ("G♯→A · D→C"), `worlds[i].caption` ("= rootless Fmaj7 · never fully rests"), `worlds[V7].caption` ("G♯ borrowed — minor owns no leading tone"), `powerlessV.caption` and `narrative[3]` ("(E–G–B)", "G♯"), `progressions[andalusian].story` ("Am · G · F · E"), `progressions[revelation].story` ("Am → F …"); major.json chord `label`s ("(F major)" etc.).
- Why: the app shows the key you pick (any of 24). A line that names notes is only true in C major or A minor, so the app leaves it out. Example: "the raised 7th rises to 1 and the 4th falls to ♭3" instead of "G♯→A · D→C".
- Format: add the key-free text beside the original, e.g. `captionByDegree`, and keep the note-named one for the diagrams.

### R2 · Review the ranking, and write a line for each move  (status: done, verified 2026-11-30)
- What is asked:
  1. Check the ranking below against how the moves are taught and used. Reorder, add or remove moves where you disagree, with the reason.
  2. For each move in the table (out and in), one short line in the notes' voice, like "the parent revealed" or "the engine resolves: 7→1 and 2→1". No note names; degrees and roles are fine. Leave a move without a line if there is nothing true and useful to say.
- Format: a new file `reference/key-story/data/transitions.json`:
  ```json
  { "moves": [ { "key": "major" | "minor", "from": "V7", "to": "I", "kind": "in" | "out", "line": "…", "rank": 1 } ] }
  ```
  Numerals as in the table (the book's convention: III, VI, VII in minor; V7/x for secondary dominants, subV7/x for tritone substitutes). `rank` only where you change the order. Add checks to check.mjs that every `from`/`to` is a valid numeral and no `line` names a note.
- What the app does meanwhile: uses the ranking below with standard terms, and quotes only the key-free lines it already has.
- Resolution: done. The ranking below is as sent; Newton's changes (♯vii, iii → IV, the terms "Blues turnaround (V–IV–I)" and "Subtonic cadence") are now in the app.

The ranking as the app shows it now (P = parallel, R = relative, L = leading-tone exchange):

#### C major

| Chord | Moves out (P · R · L) | Moves into it, ranked | Line from the notes now |
|---|---|---|---|
| C (I) | P I→i · R I→vi · L I→iii | 1. G7 (V7) Authentic cadence<br>2. F (IV) Plagal cadence<br>3. B° (vii°) Leading-tone chord<br>4. Fm (iv) Minor plagal cadence<br>5. B♭ (♭VII) Backdoor cadence<br>6. D♭7 (♭II7) Tritone substitute | V7→I: “the engine resolves: 7→1 and 2→1”<br>IV→I: “the plagal cadence: the parent hands you home” |
| Dm (ii) | P ii→II · R ii→IV · L ii→♭VII | 1. Am (vi) Descending fifth<br>2. C (I) Step up from home<br>3. F (IV) Within the predominant<br>4. A7 (V7/ii) Secondary dominant<br>5. E♭7 (subV7/ii) Tritone substitute | — |
| Em (iii) | P iii→III · R iii→V · L iii→I | 1. C (I) Tonic substitute<br>2. Am (vi) Pachelbel step<br>3. B7 (V7/iii) Secondary dominant<br>4. F7 (subV7/iii) Tritone substitute | — |
| F (IV) | P IV→iv · R IV→ii · L IV→vi | 1. C (I) Departure<br>2. C7 (V7/IV) Secondary dominant<br>3. Am (vi) Relative step<br>4. G (V) Retrogression<br>5. G♭7 (subV7/IV) Tritone substitute | — |
| G (V) | P V→v · R V→iii · L V→vii | 1. Dm (ii) Predominant to dominant<br>2. F (IV) Predominant to dominant<br>3. C (I) Half-cadence motion<br>4. D7 (V7/V) Secondary dominant<br>5. A♭7 (subV7/V) Tritone substitute | — |
| Am (vi) | P vi→VI · R vi→I · L vi→IV | 1. G7 (V7) Deceptive cadence<br>2. C (I) Relative minor<br>3. Em (iii) Descending fifth<br>4. E7 (V7/vi) Secondary dominant<br>5. B♭7 (subV7/vi) Tritone substitute | — |

#### A minor

| Chord | Moves out (P · R · L) | Moves into it, ranked | Line from the notes now |
|---|---|---|---|
| Am (i) | P i→I · R i→III · L i→VI | 1. E7 (V7) Authentic cadence<br>2. Dm (iv) Plagal cadence<br>3. G (VII) Aeolian cadence<br>4. G♯°7 (vii°7) Leading-tone seventh<br>5. B♭7 (♭II7) Tritone substitute<br>6. Em (v) Natural-minor v | i→III: “brightening”<br>i→VI: “the parent revealed”<br>iv→i: “soft, plagal” |
| C (III) | P III→iii · R III→i · L III→v | 1. G (VII) Descending fifth<br>2. Am (i) Relative major<br>3. F (VI) Plagal motion<br>4. D♭7 (subV7/III) Tritone substitute | i→III: “brightening” |
| Dm (iv) | P iv→IV · R iv→VI · L iv→♭II | 1. Am (i) Departure<br>2. A7 (V7/iv) Secondary dominant<br>3. F (VI) Relative step<br>4. E♭7 (subV7/iv) Tritone substitute | — |
| Em (v) | P v→V · R v→VII · L v→III | 1. Dm (iv) Step up<br>2. Am (i) Departure<br>3. B7 (V7/v) Secondary dominant<br>4. F7 (subV7/v) Tritone substitute | — |
| E (V) | P V→v · R V→♯iii · L V→vii | 1. Dm (iv) Predominant to dominant<br>2. F (VI) Andalusian close<br>3. B° (ii°) Predominant to dominant<br>4. Am (i) Half-cadence motion<br>5. B7 (V7/V) Secondary dominant<br>6. F7 (subV7/V) Tritone substitute | VI→V: “the Andalusian drop: the parent hands you straight back to the engine” |
| F (VI) | P VI→vi · R VI→iv · L VI→i | 1. Am (i) Leading-tone exchange<br>2. E7 (V7) Deceptive cadence<br>3. G (VII) Andalusian step<br>4. C (III) Descending fifth<br>5. G♭7 (subV7/VI) Tritone substitute | i→VI: “the parent revealed” |
| G (VII) | P VII→vii · R VII→v · L VII→ii | 1. Am (i) Andalusian descent<br>2. F (VI) Aeolian rise<br>3. Dm (iv) Descending fifth<br>4. D7 (V7/VII) Secondary dominant<br>5. A♭7 (subV7/VII) Tritone substitute | i→VII: “the ♭7 step down: leans away from home, walks down to ♭VI” |

### R3 · A line for the way back from each chord outside the key  (status: open)
- What is asked: `transitions.json` has a line for each P/R/L move *out of* the key's own chords. The key view now shows each transition as a pair, both directions, so the way back from a chord outside the key (VI → vi, ♭VII → ii, …) has no line. Write one per move below, in the notes' voice: degrees and roles, no note names. Zahid asks for a musician's sense of each direction (e.g. "brightens", "darkens", "back inside the key"), short. Write a line only where there is something to say beyond the voice move: the app now shows a transition in the key only when a line gives it a meaning there, and hides lines like "two notes stay, 3 rises to 4".
- Format: add them to `reference/key-story/data/transitions.json` as `kind: "out"` moves with `op` (same shape as now). Keep the checks that every numeral is valid and no line names a note.
- What the app does meanwhile: writes the line itself from the voice move, degrees against the tonic's major scale as the notes do (`src/view/transitions.ts`, `lineFor`). Each will be replaced by Newton's line when it arrives:

| Key | Op | Move | The app's interim line |
|---|---|---|---|
| major | P | i → I | i brightens to I: ♭3 rises to 3, back inside the key |
| major | P | II → ii | II darkens to ii: ♯4 falls to 4, back inside the key |
| major | L | ♭VII → ii | two notes stay, ♭7 falls to 6, back inside the key |
| major | P | III → iii | III darkens to iii: ♯5 falls to 5, back inside the key |
| major | P | iv → IV | iv brightens to IV: ♭6 rises to 6, back inside the key |
| major | P | v → V | v brightens to V: ♭7 rises to 7, back inside the key |
| major | L | vii → V | two notes stay, ♯4 rises to 5, back inside the key |
| major | P | VI → vi | VI darkens to vi: ♯1 falls to 1, back inside the key |
| minor | P | I → i | I darkens to i: 3 falls to ♭3, back inside the key |
| minor | P | iii → III | iii brightens to III: ♭5 rises to 5, back inside the key |
| minor | P | IV → iv | IV darkens to iv: 6 falls to ♭6, back inside the key |
| minor | L | ♭II → iv | two notes stay, ♭2 falls to 1, back inside the key |
| minor | R | ♯iii → V | two notes stay, 3 falls to 2, back inside the key |
| minor | L | ♯vii → V | two notes stay, ♯4 rises to 5, back inside the key |
| minor | P | vi → VI | vi brightens to VI: ♭1 rises to 1, back inside the key |
| minor | P | vii → VII | vii brightens to VII: ♭2 rises to 2, back inside the key |
| minor | L | ii → VII | two notes stay, 6 rises to ♭7, back inside the key |

### R4 · V → I and V → i: the dominant triad without its 7th  (status: open)
- What is asked: the app now ranks the plain dominant triad into the tonic, second after V7: G → C in C major, E → Am in A minor (and into the tonic in the other mode: E → A in A minor, G → Cm in C major). Zahid pointed out it was missing; it is the everyday cadence of folk and pop. Please (1) confirm or change its rank, and (2) write a line for each, in the notes' voice, e.g. how it differs from V7 (the leading tone still rises, but there is no tritone).
- Format: `transitions.json`, `kind: "in"`, `from: "V"`, `to: "I"` (major) and `to: "i"` (minor); `rank` only if you change the order.
- What the app does meanwhile: shows both moves with the term "Authentic cadence (V, no 7th)" and its own explanation, no quoted line (`src/view/transitions.ts`, the ':I', 'm:i' and other-mode tonic rules). The sync test lists these two as pending.

### R5 · The notes' lines for each scale note, by degree  (status: open)
- What is asked: the key view now has a panel for a clicked note. It quotes `major.json` `notes[].role` and `notes[].pedigree`, and `minor.json` `notes[].pedigree`, but these name notes of C major and A minor ("asserts F as its own root", "A's 3rd harmonic"), so they hold only in those keys. Please (1) restate `role` and `pedigree` by degree and role (as R1 did for the chords), and (2) give the minor notes a `role` line like the major ones (today only `caste`).
- Format: new fields `roleByDegree` and `pedigreeByDegree` on each note in both files (keep the originals); `roleByDegree` for minor notes too.
- What the app does meanwhile: since 2026-12-14 (E19) it shows neither `role` nor `pedigree`: a note of the key shows its scale-degree name and tendency in standard terms (`src/view/notes.ts`, `DEGREE`). A restated line returns only once it is in standard terms and checked.
