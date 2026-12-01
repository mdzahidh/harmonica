# Errata in reference/

Things in `reference/` that look wrong, inconsistent or unclear. One entry per issue; Zahid takes this file to Newton, who corrects the vault and sends a new `reference/`. Nothing under `reference/` is edited.

Two sections:
- **A. Core theory**: claims about ratios, physics or music theory in the notes, the data or the SPEC. These need fixing in the vault **before** the steps that build on them. Each has an urgency and the step it blocks.
- **B. Visualization**: how the reference SVGs draw things, or data that exists only to draw them. The theory is fine; the app has a workaround for each.

IDs are stable; new entries continue from E16.

## Rounds

| Round | Entries | Sent | Resolved by Newton | Verified and swapped in |
|---|---|---|---|---|
| 1 | E1–E15 | 2026-11-30 | 2026-11-30, all fixed (check.mjs 132 → 160) | 2026-11-30: every fix checked in the diff; 160/160 on our core; workarounds for E1–E4 removed |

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
