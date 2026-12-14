# Batch log

What each batch-mode run did, newest first (CLAUDE.md *Modes of development*): tasks done with their commits,
decisions taken on your behalf and why, tasks shelved and the question each waits on, anything declined on
musical grounds with the reason, and the test results. Review it when you are back; a decision you would have
made differently becomes a feedback item.

## 2026-12-13 · Milestone RR1, True statements (batch, Claude Opus 5.5)

**Done, in order, one commit each (all 11 tasks of RR1; none was `with Zahid`):**

| Task | Commit | What a user now sees |
|---|---|---|
| RR1.1 K27, K28 | 1acc155 | A resting major chord's resolution lines are built from the two chords' notes: Cmaj7 → Am7 reads "three notes stay; the 7th steps down to the new root"; C6, Cadd9 and maj9 no longer get lines about a 7th or a 6th they lack. |
| RR1.2 H1, H2, H3 | 42077c4 | ⓘ facts: Am "is in C major and G major" (they differ by one note); "In A, all three roots are open bass strings. In E, two are, and B7 is an easy open chord"; a minor key's arc counted from its own tonic, with its minor neighbors. |
| RR1.3 KB5 | 310c0cc | Key basics: "ii, Dm, needs its D a perfect 5th under A: 10/9, 182¢, a comma (81/80, 21.5¢) under the 9/8 D that V needs (204¢)", the interval named from the ratios. |
| RR1.4 M1 | 6ac9630 | The key's diminished chord on the map is spelled from the key in all 24 keys (D♯° in E major, E♯° in F♯ major). Golden still agrees 100 %. |
| RR1.5 (8 findings) | d107f2e | Eight articles' guitar facts corrected, each grip and box checked against the voicing code (Bm 799777 is the E shape in G major's C box; a full bend is two frets; A minor box 1 at frets 4–8 …). |
| RR1.6 (8 findings) | faa85b8 | The articles' numbers come from the core: fit's real rule (harmonics 1, 3, 5, 7, 9) and its three marks; the tritone band the map draws (36/25, 631¢); TD's own pairing and both values for C → G (4.75 pure, 4.77 TD₁₂); C → Fm as near for the hand, far in the model; twelve fifths overshoot; the first overtone is harmonic 2. New check KB-3. |
| RR1.7 (4 findings) | 9aed688 | No book, notes or developer path in anything a user reads, the page's description included; all article summaries rewritten as one sentence that names its subject; two ⓘ point at the right thing. |
| RR1.8 H7, H8, H9, B10 | f8a8801 | P, R, L badges say what they are ("P: parallel (C → Cm)"); VL is "how many half steps the notes move"; G7 → C in A minor is not "outside the key"; the comma is 21.5¢; four doubtful tips fixed or removed; the blue note's marks (✓ ~ X) named. |
| RR1.9 K31 | 45a9ebe | The tritone-substitute line names the right notes ("the same tritone as F7's, A and E♭ (E♭ written D♯ in B7)"); minor V7 → VI, iv–V, V → IV, "leaves the key" and "borrows a note" said truly. |
| RR1.10 KB-drafts | 15ecd63 | The five draft articles are hidden: not listed, linked or opened by their address. |
| RR1.11 | d1ddd19 | The app is named Tonnetz, "a map of harmony for guitar", in the header, the title and the description; one sentence on the name in Reading the map. |

**Findings closed:** 33, as the roadmap planned for RR1 (14 High: K27, K28, H1, H2, H3, KB5, M1, KB6, KB-bends, KB-upperTriads, KB7, KB-tritone, KB-td, KB-readingMap; 15 Medium; 4 Low). **New finding:** H10 (Low), split from H9 (below).

**Decisions taken on your behalf, and why** (each is in its commit):
- **RR1.1:** the I → vi line's lead now reads "To its relative minor", not "Home to …": the line is also shown where the chord is not home (C → Am in A minor, III → i).
- **RR1.2:** the ⓘ facts moved into their own module so each can be tested in every key (no change on screen). H1's fact now says the chord "can be the pivot of a move from one key to the other" (pivot-chord modulation, the standard term).
- **RR1.5:** besides the eight findings, two details of the Low finding KB-low were fixed in passing (A minor's box 1 is at frets 4–8; the A, G and D boxes each span five frets). KB-low stays open for its other items.
- **RR1.7:** in the rewritten summaries I used decision 7's standard terms ("the three roots", not "fundamentals") ahead of RR4.3; the articles' titles still say "fundamentals" until RR4.3 renames them. "Resolves to" has no article that fits (toAny is the opposite direction), so its ⓘ now gives a one-line answer and no "More", as the task asks; the ⓘ code gained that form. The audit's never-shown check now also reads the page's title and description.
- **RR1.8:** H9's four tips are fixed, but the tooltips listed under it in the audit were left for after the review (TASKS.md). The process requires a done task's findings to be closed, so I closed H9 and registered those tooltips as **H10 (Low, INFO-5)**; TASKS.md's after-review list now names H10.
- **RR1.9:** the resolution table's tritone-substitute line names the dominant in players' names (F7, not E♯7; B♭7, not A♯7 with its C𝄪). The *target* of B7 read as ♭II7 is still shown as A♯, not B♭: that is RR2.8's one spelling rule.
- **RR1.10:** the Lucille tip fits no finished article, so it keeps its text and has no "More" (a tip's article became optional); the tuning-down tip links to Bends. **Requirement KB-4 was restated** to the outcome the task gives it (a draft not listed, linked or opened by its address), the scope decision 13 agreed; its old wording covered the help cards only. Please confirm the wording.
- **RR1.11:** **new requirement FAM-3** and feature "name" (no requirement covered the app's name). The subtitle sits under the name in the header, in grey, to keep the header's width; the old name is never-shown case-sensitively, so "harmonica players" in two articles still passes.

**Shelved:** none. **Recommended for declining:** none.

**For the next milestones (noticed, not changed):**
- RR4.1 will add "by ear" to the never-shown list; one tip says barbershop singers "tune it lower by ear", a true use of the phrase, so that pattern needs to be narrower than the words alone.
- The app has no dark theme (the stylesheet sets `color-scheme: light` only), so the dark screenshots equal the light ones; ART-1 asks for both.
- The Blues basics section "Their 7th chords" opens the 7th-harmonic article; RR4.2 rewrites that article and may want a better match.

**Tests (the end of the milestone):**
- `bin/test`: types ✓; 241 unit tests pass (205 at the start); golden 38832/38832; story 657/657.
- `bin/ui-check --full`: WebKit and Chromium each 18 passed, 9 known, 0 failed. The 9 known are open findings of later
  milestones (U1, U2, U3, U5, U6, K29, K30, K35, K38). 2 UI-rule findings (the Fit button's "⤢" glyph, U6).
- `bin/audit` (full): locked, golden, story, types, tests, kb, never-shown, spelling, offline, ui, size, packages ✓.
  High findings open: 15 (29 at the start). The map check lists 8 built Must requirements still without an automated
  test (10 at the start). 42 Medium findings open.
- `bin/release-check`: RR1 11 of 11 done; decisions all agreed; the plan has no problem. Not ready, as expected:
  RR2–RR7 remain.

**Next:** before RR2 starts, the milestone's fresh read (TASKS.md, *The end of a milestone*): a new session with the
strongest model reads every sentence, name and shape RR1 changed, by derivation, since commit 8db57dd.

