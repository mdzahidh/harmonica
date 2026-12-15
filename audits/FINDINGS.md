# Review findings: the register

Every finding of a review audit (the musician's and teacher's read, [AUDIT.md](../AUDIT.md) §1) that is not yet
closed, one line each. The evidence, the derivation and the proposed fix are in the report named in the
**Report** column (`b §4` is section 4 of [AUDIT-2026-12-13b.md](AUDIT-2026-12-13b.md); `a` is the
[first audit](AUDIT-2026-12-13.md); `rr7-c` is [review-rr7-c.md](review-rr7-c.md), the fresh review of RR7.1).

- **Sev:** High, Medium or Low, as AUDIT.md §2 defines them.
- **Requirement:** the requirement in [REQUIREMENTS.md](../docs/REQUIREMENTS.md) the finding breaks. A finding
  that fits none means a requirement is missing: add it first.
- **Status:** `open` · `decision N` (open, and waiting for Zahid's decision N in the report's section 2) ·
  `fixed <date> <commit>` · `declined <date>: why`. For a fix made as a task of the release plan
  ([TASKS.md](../docs/TASKS.md)) the commit is given as the task's id (`fixed 2026-12-14 RR2.3`): the commit's
  name begins with it.

`bin/audit` and `bin/goal-health` read this table, so keep its format. An open High finding fails the audit
and stops a deploy. A requirement with an open High finding scores 0; with any other open finding, 0.5.
A fix moves its row to **Closed** below with the date and the commit, and ships with a test that would have
caught it.

## Open

| ID | Sev | Finding | Requirement | Report | Status |
|---|---|---|---|---|---|
| U3 | Medium | On a phone (390×844) a tap on a chord looks as if it did nothing: its panel opens far below the screen, and the page scrolls sideways (421px wide); the knowledge base's index shows 7 of its titles (from U7). (High until 2026-12-15: Zahid took the phone out of this version, desktop first; back to High when phone work starts) | LAYOUT-2 | b §12 | open |
| U4 | Medium | Layout at 1440×900: the panel and the neck crowd the map | LAYOUT-1 | b §12 | open |
| U5 | Medium | Keyboard: the map's chords and notes cannot be reached by Tab; some controls take focus with no visible mark | FAM-2 | b §12 | open |
| U6 | Medium | Small marks, against the rule for small controls | FAM-1 | b §12 | open |
| U10 | Medium | Advanced is the longest panel (a median of 3,192 characters against Beginner's 592), though the player who knows the terms needs the least prose | LVL-4 | b §14 | open |
| KB-layers | Medium | `readingMap.md` is the Beginner's first article and puts lattice vectors, a determinant and a torus in its main body | DEEP-1 | b §9 | open |
| M7 | Low | Smaller items on the map (UI; its one spelling item, the map's screen-reader name "of C♯" in D♭ major, fixed 2026-12-15) | INFO-5 | b §5 | open |
| H10 | Low | Tooltips that are unclear or wrong at their level: the list under "Tooltips" in b §10 ("Back to nothing picked", an empty A7sus4 description, two shapes named in one line, the level switch's tooltips, "lattice" and "comma" at Beginner); split from H9 when its tips were fixed | INFO-5 | b §10 | open |
| U9 | Low | Smaller usability items | UXC-3 | b §12 | open |
| KB-low | Low | Smaller items in eleven articles, 28 articles with no way onward, and `readings` unreachable from the app (the wrong or loose statements fixed 2026-12-15: closeTriads' diminished exception, chromatic's German sixth and the parallel 5ths, inversion's cadential six-four, keyNeck's label control that does not exist, v7's carets, "round"; left: the 28 articles with no way onward and `readings` unreachable, UI) | KB-5, DEEP-3 | b §9 | open |
| G18 | Low | G16's items left after RR3.6. **Theory done (RR6.10, RR6.14, RR6.16):** 7♭9 half-whole, 7♯5 whole-tone, V of minor takes V7's scale, the 13 over ii m7 an available tension (the modern jazz convention); an upper-triad chart that leaves out the chord's 3rd says so. **Left (UI):** the box's names and wording ("the C box", "C shape box", "C (3) shape"); two neighboring "A (4) shape" labels at the nut in five keys | VOIC-4, THEORY-8, NECK-2 | b §7, re-filed from G16 by RR3.6 | open |
| RSB11 | Low | Small inconsistencies in Beginner’s lead list and popups ("1 → 2 of D7" beside "D7’s 9th"; "F → F♯ over D7" in bold when no listed move uses it; "blue 5th" unexplained; a minor key’s scale popup lands "in G major (relative of E minor)"; "tonic" for "home") **Done in RR5.6 to RR5.8 (2026-12-14):** "the 2 (the 9th)" in the IV’s row; a minor key’s scale popup lands on a minor key; "resolve" only from a note that rubs. "home" for "tonic" in Beginner’s circle popup. **Left (UI):** the bold F → F♯ pair with D7 picked; the legend of kinds over IV7; the blank faded triangle ("blue 5th" said as the ♭5 in its row, RR6.15) | UXC-1 | fresh read of RR5 (audits/review-rr5-b.md) | open |
| RSA18 | Low | Legend and panel in minor keys: "the key’s one diminished chord" against the panel’s vii°; red for v and VII is "pulls home" in the legend and "leans" in the panel; the band’s two red rings are not in Beginner’s legend. **Theory done (decisions 22 and 26, RR6.15):** the band is "the scale’s diminished chord"; v and ♭VII are a gentler pull in the legend and the panel. **Left (UI):** the band’s two rings in Beginner’s legend | UXC-1 | fresh read of RR5 (audits/review-rr5-a.md) | open |
| RR2A2 | Medium | chordText: "named in any inversion" fails for °7 and + (D F A♭ B named D°7 with 6; E G♯ C named E+ with ♭6) | THEORY-5 | fresh review RR7.1, second round (audits/review-rr7r2-a.md) | open |
| RR2C1 | High | Beginner rows name a note the chord does not have, against the panel's own header (sharp and flat keys) | SPELL-1 | fresh review RR7.1, second round (audits/review-rr7r2-c.md) | open |
| RR2C2 | High | "Outside A minor · It borrows no notes from outside the key" for the minor ♭6 chord, all 12 minor keys | SAY-3 | fresh review RR7.1, second round (audits/review-rr7r2-c.md) | open |
| RR2C3 | High | "It shares two notes with home" said of chords that hold all three (Am7 in C; the home chord over another bass) | SAY-3 | fresh review RR7.1, second round (audits/review-rr7r2-c.md) | open |
| RR2C4 | High | A pull chord named from the flat side of a sharp-side chord (E♭7 for D♯7) | SPELL-1 | fresh review RR7.1, second round (audits/review-rr7r2-c.md) | open |
| RR2C5 | Medium | A renamed chord keeps the other spelling for its notes on the same row (and "(G♭ = F♯)" bridge text) | SPELL-1 | fresh review RR7.1, second round (audits/review-rr7r2-c.md) | open |
| RR2C6 | Medium | The minor v is "the tension chord" in a row (decision 22) | THEORY-2 | fresh review RR7.1, second round (audits/review-rr7r2-c.md) | open |
| RR2C7 | Medium | A typed C° "likes to move" down a 5th: "a strong, natural move" | THEORY-3 | fresh review RR7.1, second round (audits/review-rr7r2-c.md) | open |
| RR2D1 | High | V7 with an outside tension (G7♭9 in C) read as "Secondary dominant" of the tonic, not the authentic cadence | THEORY-3 | fresh review RR7.1, second round (audits/review-rr7r2-d.md) | open |
| RR2D2 | High | "It leaves the key behind" said of moves landing on the key's own chords, home included | SAY-3 | fresh review RR7.1, second round (audits/review-rr7r2-d.md) | open |
| RR2D3 | High | Flat keys: a borrowed chord under the players' name (B in E♭) gets the key's notes misspelled, the tonic included | SPELL-1 | fresh review RR7.1, second round (audits/review-rr7r2-d.md) | open |
| RR2D4 | Medium | One borrowed chord, two chord scales by its name (♭VI, ♭III, ♭II Ionian in some flat keys) | THEORY-8 | fresh review RR7.1, second round (audits/review-rr7r2-d.md) | open |
| RR2D5 | Medium | A secondary dominant in first inversion loses its scale (A/C♯ in C: "no scale fits") | THEORY-8 | fresh review RR7.1, second round (audits/review-rr7r2-d.md) | open |
| RR2D6 | Medium | A row says the leading tone rises while its voice-move line shows it held or falling | THEORY-4 | fresh review RR7.1, second round (audits/review-rr7r2-d.md) | open |
| RR2D7 | Medium | "(V7 → VI)" in a row headed "V7 → ♭VI" (decision 26) | THEORY-1 | fresh review RR7.1, second round (audits/review-rr7r2-d.md) | open |
| RR2D8 | Medium | Sharp-named chords carry flat numerals (G♯m · ♭vi in C) | THEORY-1 | fresh review RR7.1, second round (audits/review-rr7r2-d.md) | open |
| RR2D9 | Medium | ♭iii and ♭vi shown at Intermediate (decision 23: Advanced) | THEORY-1 | fresh review RR7.1, second round (audits/review-rr7r2-d.md) | open |
| RR2D10 | Medium | A minor-major 7th "on its own" given ii → V and vi → ii | THEORY-3 | fresh review RR7.1, second round (audits/review-rr7r2-d.md) | open |
| RR2D11 | Medium | Slash chord over a foreign bass: "Resolves to" still reads the upper chord; F/G, Dm7/G not seen as sus dominants | SAY-3 | fresh review RR7.1, second round (audits/review-rr7r2-d.md) | open |
| RR2D12 | Medium | "Csus2sus4" shown under that name with the notes of Csus4 | THEORY-5 | fresh review RR7.1, second round (audits/review-rr7r2-d.md) | open |
| RR2E1 | Medium | Beginner's note panel carries Roman numerals (decision 25) | LVL-3 | fresh review RR7.1, second round (audits/review-rr7r2-e.md) | open |
| RR2E2 | Medium | Beginner's map gives one fret two names with one degree (B♯ (7) and C (7)) in four minor keys | SPELL-1 | fresh review RR7.1, second round (audits/review-rr7r2-e.md) | open |
| RR2E3 | Medium | Degrees nobody uses on the map and note panel: ♭1, 𝄫7, ♭4 | THEORY-9 | fresh review RR7.1, second round (audits/review-rr7r2-e.md) | open |
| RR2E4 | Medium | Beginner names F "E♯" and Fm "E♯m" in F♯ major and D♯ minor | SPELL-2 | fresh review RR7.1, second round (audits/review-rr7r2-e.md) | open |
| RR2E6 | Medium | The into popup: "secondary dominant" of a chord the key has no place for; V7/VII; A♯7 (V7/♭iii) | INFO-2 | fresh review RR7.1, second round (audits/review-rr7r2-e.md) | open |
| RR2E7 | Medium | Advanced: the lower "G♯ (7)" of a minor key is A♭ (48/25) in its tooltip, not the leading tone's 15/8 | INFO-2 | fresh review RR7.1, second round (audits/review-rr7r2-e.md) | open |
| RR2C-low | Low | Pass C's three Low points (RR2C8–RR2C10) | SAY-3 | fresh review RR7.1, second round (audits/review-rr7r2-c.md) | open |
| RR2D-low | Low | Pass D's nine Low points (RR2D13–RR2D21) | THEORY-1 | fresh review RR7.1, second round (audits/review-rr7r2-d.md) | open |
| RR2E-low | Low | Pass E's nine Low points (RR2E8–RR2E16) | SPELL-1 | fresh review RR7.1, second round (audits/review-rr7r2-e.md) | open |
| RR2F-low | Low | Pass F's nine Low points (RR2F9–RR2F17): F9–F11, F13–F15 fixed (RR6.20, RR6.21); F12 (numerals in the Blues panel at Beginner) and F16 ("Em shape" for a minor chord) wait on Zahid; F17 (C♯ or D♭ blues) kept as a convention | NECK-2 | fresh review RR7.1, second round (audits/review-rr7r2-f.md) | open |

## Closed

| ID | Sev | Finding | Requirement | Report | Status |
|---|---|---|---|---|---|
| RR2F1 | High | Neck: a grip is named by the box it sits in, not by its form (F♯m7 242222 "G shape") | NECK-2 | fresh review RR7.1, second round (audits/review-rr7r2-f.md) | fixed 2026-12-15 RR6.20 |
| RR2F2 | High | The open Csus4 (x33011) and Gsus4 (3x0013) are refused: "no shape fits" | VOIC-2 | fresh review RR7.1, second round (audits/review-rr7r2-f.md) | fixed 2026-12-15 RR6.20 |
| RR2F3 | High | x35555 (C6) is on the standard list and never drawn; C6 shows x32253 | VOIC-2 | fresh review RR7.1, second round (audits/review-rr7r2-f.md) | fixed 2026-12-15 RR6.20 |
| RR2F4 | Medium | Blues scale boxes: an extra ♭5 in box 1, none in boxes 2 and 4 | BLUES-2 | fresh review RR7.1, second round (audits/review-rr7r2-f.md) | fixed 2026-12-15 RR6.20 |
| RR2F5 | Medium | 11th chords: one strained grip in one box; x3333x filtered out (decision 24) | VOIC-2 | fresh review RR7.1, second round (audits/review-rr7r2-f.md) | fixed 2026-12-15 RR6.20 |
| RR2F6 | Medium | Cadd11 drawn as Csus4, its 3rd removed | VOIC-1 | fresh review RR7.1, second round (audits/review-rr7r2-f.md) | fixed 2026-12-15 RR6.20 |
| RR2F7 | Medium | 13th's everyday grip 3x345x never offered; two boxes say no G13 fits | VOIC-2 | fresh review RR7.1, second round (audits/review-rr7r2-f.md) | fixed 2026-12-15 RR6.20 |
| RR2F8 | Medium | Fingers on the G-family open chords are not the taught ones (Gmaj7 320002 as 3 1 – – – 2) | VOIC-3 | fresh review RR7.1, second round (audits/review-rr7r2-f.md) | fixed 2026-12-15 RR6.20 |
| RR2A1 | Medium | bluesMoves: the V7 → I7 row's guide tones land on A7's root and 3rd, not its guide tones | BLUES-4 | fresh review RR7.1, second round (audits/review-rr7r2-a.md) | fixed 2026-12-15 RR6.21 |
| RR2A3 | Medium | fit: the app's fit count is called the 12-bar's tension and release | MODEL-5 | fresh review RR7.1, second round (audits/review-rr7r2-a.md) | fixed 2026-12-15 RR6.21 |
| RR2A4 | Medium | closeTriads: a five-fret root-position diminished triad "does not fit a hand" | VOIC-4 | fresh review RR7.1, second round (audits/review-rr7r2-a.md) | fixed 2026-12-15 RR6.21 |
| RR2B1 | Medium | Tips call the on-screen figure "TD" where it is TD₁₂ (decision 17) | MODEL-5 | fresh review RR7.1, second round (audits/review-rr7r2-b.md) | fixed 2026-12-15 RR6.21 |
| RR2B2 | Medium | A minor key's V is called "borrowed" (keyRelative, scale, Key basics step 5), and outside the outline "color" | THEORY-2 | fresh review RR7.1, second round (audits/review-rr7r2-b.md) | fixed 2026-12-15 RR6.21 |
| RR2B3 | Medium | Key basics: "every major 3rd sits 14¢ under its fret" contradicts the figure (A −16¢, B −12¢) | DEEP-2 | fresh review RR7.1, second round (audits/review-rr7r2-b.md) | fixed 2026-12-15 RR6.21 |
| RR2E5 | Medium | "TD" in the color key, tips and the color popup where the figure is TD₁₂ | MODEL-5 | fresh review RR7.1, second round (audits/review-rr7r2-e.md) | fixed 2026-12-15 RR6.21 |
| RR2A-low | Low | Pass A's eight Low points (RR2A5–RR2A12): wording and unhedged rules of thumb in the articles | KB-2 | fresh review RR7.1, second round (audits/review-rr7r2-a.md) | fixed 2026-12-15 RR6.21 |
| RR2B-low | Low | Pass B's five Low points (RR2B4–RR2B8) | KB-2 | fresh review RR7.1, second round (audits/review-rr7r2-b.md) | fixed 2026-12-15 RR6.21 |
| U7 | Medium | The knowledge-base drawer: several rough edges | UXC-3 | b §12 | fixed 2026-12-15 RR6.5 (a start page; help-card links read as their articles' titles; the index on a phone goes with U3) |
| RNA9 | Low | x32333 and other ring-finger barres are listed but never offered (only the index barres) | VOIC-3 | fresh read of RR3 (audits/review-rr3-a.md) | fixed 2026-12-15 RR6.16 |
| RNA10 | Low | Gaps in the taught list let odd shapes lead (Fadd9 1030xx before xx3213) | VOIC-2 | fresh read of RR3 (audits/review-rr3-a.md) | fixed 2026-12-15 RR6.16 |
| RNA11 | Low | Small fingering departures from charts (xxx557 1 2 3, the D-form 6 1 3 2 4, x2323x 1 2 1 3, Esus4 1 2 3, Dsus2 2 3) | VOIC-3 | fresh read of RR3 (audits/review-rr3-a.md) | fixed 2026-12-15 RR6.16 |
| RRA7 | Low | The ⓘ fact for TD picks i → V as its "far" example in every minor key, and the VL fact calls V "outside the key" there | INFO-2 | fresh read of RR4 (audits/review-rr4-a.md) | fixed 2026-12-15 RR6.15 |
| N6 | Low | "Plain minor" here is "natural minor" elsewhere (its first half, which scale the degrees count against, fixed in RR2.6) | THEORY-9, UXC-1 | b §6 | fixed 2026-12-15 RR6.15 |
| RSA16 | Low | Every chord from outside the key lists a tritone substitute as one of two "chords that lead nicely into" it at Beginner: true, but past a first-year student | LVL-3 | fresh read of RR5 (audits/review-rr5-a.md) | fixed 2026-12-15 RR6.15 |
| RA21 | Low | v and VII contradict themselves ("weak, modal pull home" beside "does not pull home") | THEORY-2 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-15 RR6.14 |
| RA22 | Low | Major-key wording in minor-key rows ("♭VI" where the numeral says VI) | THEORY-1 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-15 RR6.14 |
| RA24 | Low | Generic root-motion rows under "what the ear expects" for outside chords; C° → F at Beginner "the run-up to the tension chord" | THEORY-3 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-15 RR6.14 |
| RA25 | Low | G/F and C/B♭ are read as a foreign bass (no numeral) though the bass is the chord's 7th | SAY-3 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-15 RR6.14 |
| RB7 | Low | Degrees no player uses on used notes (♭1, ♭4; 𝄫7 in G♯ and D♯ minor) | THEORY-9 | fresh read of RR2 (audits/review-rr2-b.md) | fixed 2026-12-15 RR6.14 |
| RB8 | Low | Faded repeats lead with the stranger spelling (F♭ over E in C major) | SPELL-1 | fresh read of RR2 (audits/review-rr2-b.md) | fixed 2026-12-15 RR6.14 |
| RB9 | Low | Pure-pitch wording: "1178.5¢ above C … fret 0¢" a comma from the tonic; "the 225th harmonic" | DEEP-2 | fresh read of RR2 (audits/review-rr2-b.md) | fixed 2026-12-15 RR6.14 |
| RB10 | Low | Test comments that overstate (D → E "reaches every note", every bend "lands on a chord tone") | THEORY-4 | fresh read of RR2 (audits/review-rr2-b.md) | fixed 2026-12-15 RR6.14 |
| K36 | Low | Smaller items in the chord panel ("I6" for C6; the typing of F♯♯ and E♭♭ was fixed in RR2.4) | THEORY-1, DO-3 | b §4 | fixed 2026-12-15 RR6.14 |
| RRA12 | Low | The ⓘ fact for VL shows raw double accidentals (B♭♭, F♯♯m, E♯m, B♯m) where the map shows A, Gm, Fm, Cm first | SPELL-1 | fresh read of RR4 (audits/review-rr4-a.md) | fixed 2026-12-15 RR6.14 |
| R7E11 | Medium | Function color legend: "dominant: tension: pulls home" is painted on the minor key's v and VII, while the note panel says the subtonic has "no leading-tone pull" and the scale fact says "for a real pull home, minor keys raise the 7th". 12 minor keys, every level. | THEORY-2 | rr7-e | fixed 2026-12-15 RR6.13 |
| R7D17 | Low | Function labels stated without saying they are one school's: iii "tonic"; a minor key's III "tonic", VI "subdominant", VII "dominant". "♭vii°" for the diminished triad on the subtonic. | SAY-4 | rr7-d | fixed 2026-12-15 RR6.13 |
| R7C14 | Low | "Restful: home, or a stand-in for it" under iii, vi and III, which are never home; iii as tonic is one convention | SAY-4 | rr7-c | fixed 2026-12-15 RR6.13 |
| R7D18 | Low | "Close by: TD₁₂ 4.74 from C, as low as some of the key's own chords" gives the app's own measure as a reason without calling it the app's; the label is only behind the ⓘ. | MODEL-5 | rr7-d | fixed 2026-12-15 RR6.13 |
| R7B14 | Low | The key-basics box in a minor home calls the diminished chord vii° with no word that it is the relative major's (its articles fixed in 760db6d) | THEORY-1 | rr7-b | fixed 2026-12-15 RR6.13 |
| R7F5 | Medium | Blues note panel: "It fits in N of the 12 bars" contradicts the table above it for the 2, the 3 and the 6 (F♯ in A: "fits" on all three rows, then "fits in 5 of the 12 bars"). 108 panels. | BLUES-2 | rr7-f | fixed 2026-12-15 RR6.12 |
| R7F6 | Medium | Blues note panel: the ♭6 has "no job in the blues", and the 7 is "only a leading tone … in passing", while the lead panel ranks moves on both (F → F♯ over IV7, F → E over V7, G → G♯ over V7) and the 7 is V7's 3rd. 72 panels. | BLUES-2 | rr7-f | fixed 2026-12-15 RR6.12 |
| R7F2 | High | Under the neck: "C°7 holds no triad." A °7 chord holds four diminished triads. Shown for any chord whose scale in the key is not seven notes: 885 chord × key combinations of the 6,144 tried (°7, 7♭9, 7♯9, 7♯5, maj7♯5). | SAY-3 | rr7-f | fixed 2026-12-15 RR6.11 |
| R7F3 | High | The box at the nut in five keys (B major, B minor, C♯ minor, F♯ minor, G♯ minor) says "frets 0–4, where its home chord takes the C shape" (D, G, A): the home chord cannot take that shape there, and the neck itself draws it in another. | NECK-2 | rr7-f | fixed 2026-12-15 RR6.11 |
| R7F9 | Medium | Dominant 11th and minor 13th chords get no shape in any box ("no G11 shape … fits" in all five): the grips players use (3rd left out of an 11th) are refused. | VOIC-2 | rr7-f | fixed 2026-12-15 RR6.11 |
| R7F10 | Low | A sus4 triad's inversion with the 4th in the bass is tagged "1st inversion" while the legend says "root, 3rd or 5th in the bass". 12 chords. | VOIC-4 | rr7-f | fixed 2026-12-15 RR6.11 |
| R7F11 | Low | Shape names of a few hybrid voicings contradict the position they are in: C6 87798x "G shape" in the E position, C6 x32253 "C shape" in the A position. 70 shapes, 65 of them the box's label. | NECK-2 | rr7-f | fixed 2026-12-15 RR6.11 |
| R7F12 | Low | Widely taught movable grips are captioned "a shape that fits", not "a standard grip": the C7 form x3231x (first shape in 260 cells), m6 x3121x, the maj7 top four xx(4)(3)(2)(1). Understated, not false. | VOIC-2 | rr7-f | fixed 2026-12-15 RR6.11 |
| R7F15 | Low | Open-position boxes (0–4): one string carries a third pentatonic note, a pitch the next string already has, against "two notes on every string"; the article says so only for the major pentatonic. | KB-2 | rr7-f | fixed 2026-12-15 RR6.11 |
| R7D15 | Medium | Lines written for a triad stand on rows where they are false or misleading: "The 5th rises a half step and two notes stay" on i → VImaj7 (three stay, no voice rises); "none is held" on vii°7 → i9; "no note is shared" on Cadd4 → Dm; DmMaj7 → G as "ii(maj7) → V: The ii–V". | SAY-3 | rr7-d | fixed 2026-12-15 RR6.10 |
| R7C5 | Medium | The tonic chord with a color note from outside (Am6 in A minor) is headed "Outside A minor", while its rows call it home | SAY-3 | rr7-c | fixed 2026-12-15 RR6.10 |
| R7C6 | Medium | "Borrowed from A major" said of D7 in A minor, "Borrowed from C minor" of B♭maj7 and Gm6 in C: the chord is not a chord of that scale | SAY-3 | rr7-c | fixed 2026-12-15 RR6.10 |
| R7C13 | Low | A °7 typed from another of its notes (D°7 in C minor) is "Outside … uses notes from outside the key", though its four pitches are the key's own vii°7; borrowed notes are counted by spelling (C♯ in C "borrows three") | SAY-3 | rr7-c | fixed 2026-12-15 RR6.10 |
| R7D8 | Medium | The same borrowed chord gets a different chord scale by key and spelling: ♭VI is "A♭ Lydian (borrowed from the parallel key)" in C, but "A Ionian · no scale of D♭ major fits it" in D♭ (also E♭, A♭; ♭III, ♭VII, ♭II), under a heading that says "Borrowed ♭VI". | THEORY-8 | rr7-d | fixed 2026-12-15 RR6.10 |
| R7D9 | Medium | A secondary-dominant triad the panel names "V of ii" / "V of iii" (A, B in C) gets "A Ionian · no scale of C major fits it", with G♯ as an available tension; A7 in the same key gets A Mixolydian ♭13. Triad and 7th disagree (also B and B7 in A minor; avoid notes of V and V7). | THEORY-8 | rr7-d | fixed 2026-12-15 RR6.10 |
| R7E9 | Medium | ⓘ Color fact: "These are the easiest outside chords to borrow" presents the app's TD₁₂ ranking as playing practice, and names chords that are not borrowed in the standard sense (E in C major; A♭m and Em in C minor). All 24 keys, Intermediate and Advanced. | MODEL-5 | rr7-e | fixed 2026-12-15 RR6.10 |
| R7E10 | Medium | ⓘ VL fact: "Some are outside the key (Cm, E and Fm)" names three of the seven close chords; five are outside (also A♭ and C♯m). Reads as if the other four were in the key. All 24 keys. | SAY-3 | rr7-e | fixed 2026-12-15 RR6.10 |
| R7C7 | Medium | The ♭II chord of a minor key: "the most natural first" lists ♭II → VI and ♭II → III and leaves out ♭II → V, which Intermediate ranks first | THEORY-3 | rr7-c | fixed 2026-12-15 RR6.10 |
| R7C8 | Medium | "Leans toward home, without the strong pull of V": a numeral in a Beginner sentence, in keys where both E and Em are "the 5 chord" | LVL-3 | rr7-c | fixed 2026-12-15 RR6.10 |
| R7C3 | High | A slash chord whose bass is not a chord note is named as another chord type: F/G "added 9th", C/A "major 6th: a sweet major chord" (it is Am7), Cm/A and Am/F♯ "minor 6th" | THEORY-5 | rr7-c | fixed 2026-12-14 RR6.9 |
| R7D5 | High | A slash chord whose bass sits on a chord tone's letter (C7/C♯, Am/C♯) gets a chord scale that lacks one of the chord's own notes (for C7/C♯: no C), and its bass is labeled "?" (also C/A♯). | THEORY-8 | rr7-d | fixed 2026-12-14 RR6.9 |
| R7D10 | Medium | Upper-triad results are named with a bare "7" that means the major 7th: "C(7, 9, 11)" (= Cmaj11), "C6(7)", "E♭m(7)" (= E♭mMaj7). In a chord symbol 7 reads as ♭7. | THEORY-5 | rr7-d | fixed 2026-12-14 RR6.9 |
| R7D11 | Medium | A seven-note set no one teaches is shown under "Chord scale" where the key's notes and the chord's make no known scale (G7♯9 in C: "G A♯ B C D E F"), each extra note titled "an available tension". | SAY-1 | rr7-d | fixed 2026-12-14 RR6.9 |
| R7E3 | High | ⓘ "Keys with this chord" fact names a chord with one spelling and its keys with the other: "A♯ is in B♭ major and F major", "C♯ is in C♯ major and A♭ major, neighbors on the circle of fifths". 104 of 576 key × chord cases, including the V of four minor keys and iii and V of F♯ major. | THEORY-7 | rr7-e | fixed 2026-12-14 RR6.6 |
| R7E4 | High | ⓘ "Smoothest moves" fact (the P–L loop) names the home key's own chord by its enharmonic: in A major "A → Am → F → Fm → D♭ → D♭m → A" (D♭m is the key's iii, C♯m); in C minor "… G♯m → G♯ → Cm" (G♯ is the key's VI, A♭). 126 of 576 key × chord cases at Intermediate and at Advanced; with the home chord picked, 10 of 24 keys. At Beginner the parallel move changes the root's name instead ("A♭ → G♯m"): 216 of 576. | SPELL-1 | rr7-e | fixed 2026-12-14 RR6.6 |
| R7E5 | High | Beginner map: a chord's one name and the one name on each of its three corner notes disagree. "E" sits on F♭ A♭ C♭; "G" on G C♭ D; "Am" on A B♯ E. 92 of 576 chords; in 51 the corners are not even a stack of 3rds by letter. | SPELL-1 | rr7-e | fixed 2026-12-14 RR6.6 |
| R7E6 | Medium | Beginner's one name for a note is the lattice's, not the fret's plain name, where the lattice says C♭, F♭, E♯ or B♯: "C♭ (♭1)" for the leading tone of C minor. Its panel then offers "C♭ · E♭ · G♭" and "C♭ · E𝄫 · G♭" as the chords built on it, on the corner of the chord the map calls B. 49 of 528 Beginner notes; "♭1" in 11 of 12 minor keys. | SPELL-1 | rr7-e | fixed 2026-12-14 RR6.6 |
| R7E7 | Medium | Intermediate and Advanced: the key's own chords and notes carry a second, enharmonic name with the key's numeral: "E♭ / D♯ (I)". The first-visit line then reads "Chords marked like E♭ / D♯ (I) and A♭ / G♯ (IV) are in E♭ major." 65 of 156 key chords; the first-visit line in 12 of 24 keys. | SPELL-2 | rr7-e | fixed 2026-12-14 RR6.6 |
| R7E8 | Medium | Facts name the picked chord by the lattice's spelling, not the name the map shows first: "G𝄪7 → C𝄪m" for the chord drawn as Dm; "the bass walks down by half steps, C♭, A♯, B𝄫"; "B♭♭", "F♯♯m" unformatted. At Beginner a chord's "own pull chord" is spelled from the other side ("A♭7 → C♯m"): 59 of 348. | SPELL-1 | rr7-e | fixed 2026-12-14 RR6.6 |
| R7C10 | Medium | A row names a chord in one spelling and its notes in the other: B → E♭m "keeps D♯–F♯ · B → B♭"; D♭7 → C♯7sus4 "F → F♯" | SPELL-1 | rr7-c | fixed 2026-12-14 RR6.6 |
| R7D4 | High | A chord typed under the other name of a key note is numbered by its letter and called outside: C♯ in D♭ major is "Outside D♭ major · **♯VII**", with rows "♯VII → IV: Home to the subdominant"; G♭ in F♯ is "♭♭II"; Fdim in F♯ is "♭i°". | SPELL-1 | rr7-d | fixed 2026-12-14 RR6.6 |
| R7D12 | Medium | A half-step row's label spells the moving note differently from the chord it names and from its own voice line: D♭7 → D♭7sus4 is labeled "F → F♯" above "F → G♭". | SPELL-1 | rr7-d | fixed 2026-12-14 RR6.6 |
| R7D13 | Medium | A sharp-typed outside chord shows a sharp numeral beside a flat reading: "Outside C major · ♯I" then "Neapolitan: ♭II"; "♯V" then "Borrowed ♭VI". | THEORY-1 | rr7-d | fixed 2026-12-14 RR6.6 |
| R7F1 | High | Blues view: a triad clicked on the map is named, numbered and its notes labeled by the map's spelling, not from the blues' root: "G♭ · VI in a blues in A · G♭ 6 · B♭ ♭2 · D♭ 3", "D♯m · i in a blues in E♭". 82 of 288 triads; in E♭ and A♭ nearly every triad. | SPELL-1 | rr7-f | fixed 2026-12-14 RR6.6 |
| R7F8 | Medium | Blues scale on the neck in E♭, F, A♭, B♭: the added note is labeled "♯4" in its dot and "♭5" in the table beside it and in the panel. | SPELL-1 | rr7-f | fixed 2026-12-14 RR6.6 |
| R7A11 | Low | bluesBasics block: in B♭ and F the note labeled ♭5 is spelled E and B (an augmented 4th by letter), not F♭ and C♭ (with R7F8) | SPELL-1 | rr7-a | fixed 2026-12-14 RR6.6 (the ♭5 is counted ♭5 everywhere; its name, E in B♭, is a convention the bluesScale article states) |
| R7F13 | Low | Spellings players would not expect: ♯iv°7 written on the ♭5's letter (G°7 in C♯, C°7 in F♯, F°7 in B); knowledge-base facts opened in D♯ minor or D♭ major read "a blues in D♯ … D♯7, G♯7, A♯7", "F𝄪", "F♭". | SPELL-2 | rr7-f | fixed 2026-12-14 RR6.6 (KB facts use the Blues tab's root; ♯iv°7 keeps the chart name, G°7 in C♯, as a convention: a °7 is named from any of its notes) |
| R7E13 | Low | Wording and notation: "3 of C's three moves", "0 of …'s three moves read differently"; "aeolian rise" without its capital; triple accidentals written "B𝄫♭", "F𝄪♯"; the "keys" fact names two of a chord's three major keys; with no chord picked, a minor key's facts use a C major example. | SPELL-1 | rr7-e | fixed 2026-12-14 RR6.6 |
| R7E1 | High | Note panel, minor keys (Intermediate, Advanced): the key's VII7 (G7 in A minor) is labeled "with the raised 7th (harmonic minor)". It has no raised 7th. All 12 minor keys. | THEORY-9 | rr7-e | fixed 2026-12-14 b0d1375 |
| R7C11 | Medium | In a minor key the plain degree and the numeral beside it count from different scales: G is "the chord on the ♭7 (VII)" and G♭ is "(♭VII)" | THEORY-1 | rr7-c | fixed 2026-12-14 b0d1375 |
| R7C1 | High | In C, D, F, G and B♭ minor the chord a major 6th above the tonic (A in C minor) is numbered ♭VII / ♭vii; rows read "♭VII → VII: Up a half step" | THEORY-1 | rr7-c | fixed 2026-12-14 RR6.7 |
| R7D2 | High | In C, D, F, G and B♭ minor a chord on the raised 6th (A, Am, A7 in C minor) is numbered **♭VII / ♭vii**; in the other minor keys the same chord is ♯VI / ♯vi. ♭VII in C minor reads as B♭. Shown on map-picked chords and in rows ("V7 → ♭vii"). (same cause as R7C1) | THEORY-1 | rr7-d | fixed 2026-12-14 RR6.7 |
| R7D3 | High | Rows of a minor key's own V and I carry senseless numerals where the target is respelled for the player: **"V → ♭i"**, **"V → ♭iv"**, "I → ♭iv" (C♯, D♯, F♯, G♯ minor). | THEORY-1 | rr7-d | fixed 2026-12-14 RR6.7 |
| R7C12 | Medium | Numerals with no standing in practice, on the map at Beginner: "♭I" (C in C♯ minor), "♭IV"; typed roots give "♯♯VI", and rows show a raw "V7/♯♯I" | THEORY-1 | rr7-c | fixed 2026-12-14 RR6.7 |
| R7D14 | Medium | Chromatic rows and far map chords carry numerals no musician uses, and they change with the key: the Slide from I is "♯i" in C and "♭ii" in D♭; C♭ in C minor is "♭I", F♭ is "♭IV". | THEORY-1 | rr7-d | fixed 2026-12-14 RR6.7 |
| R7E12 | Medium | ⓘ "What leads here" fact shows numerals no text uses for far chords: "V7/♭I", "V7/♭IV" (all 12 minor keys), "V7/♯i", "V7/♯v" (major keys). | THEORY-1 | rr7-e | fixed 2026-12-14 RR6.7 |
| R7F7 | Medium | Two numeral systems on one Blues screen: the map says "F (VI)", "C (III)", "G (VII)"; the panel for the same chords says ♭VI, ♭III, ♭VII. All 12 roots, Intermediate and Advanced. | THEORY-1 | rr7-f | fixed 2026-12-14 RR6.7 |
| R7E2 | High | ⓘ "What leads here" fact lower-cases the move's term: the major chords ♭VI and ♭III are called "borrowed ♭vi" and "borrowed ♭iii" (minor numerals). All 12 major keys, 2 chords, 2 levels. | THEORY-1 | rr7-e | fixed 2026-12-14 RR6.7 |
| R7D6 | Medium | Added-6th chords are numbered "I6", "V6", "iv6" beside the figured-bass "I–vii°6–I6", where 6 means first inversion: one symbol, two meanings, in one row. | THEORY-1 | rr7-d | fixed 2026-12-14 RR6.7 |
| R7D19 | Low | "On its own" numerals carry a note name for a slash chord: "Imaj7/G → vi7". | THEORY-1 | rr7-d | fixed 2026-12-14 RR6.7 |
| R7D7 | Medium | In every minor key the row iv → I (onto the Picardy chord) says "**The borrowed iv**": in a minor key iv is the key's own; the borrowed chord is the major I. | THEORY-1 | rr7-d | fixed 2026-12-14 RR6.7 |
| R7D1 | High | "I → ♭VI … the bass falls a major 3rd, **two notes stay**": one note stays (C major and A♭ major share only C). All 12 major keys. | THEORY-4 | rr7-d | fixed 2026-12-14 RR6.8 |
| R7C2 | High | "The 3rd lifts: a note left hanging" on a minor chord going to its sus2, where the 3rd falls a half step | THEORY-4 | rr7-c | fixed 2026-12-14 RR6.8 |
| R7C4 | Medium | "A held note settles" on Gsus4 → Cm and Csus2 → G: under the names shown, the note that moves is not the suspended one | THEORY-4 | rr7-c | fixed 2026-12-14 RR6.8 |
| R7C9 | Medium | "Keep most fingers where they are and move one note": true of the notes, false of the hand for most of the pairs listed | SAY-3 | rr7-c | fixed 2026-12-14 RR6.8 |
| R7C15 | Low | ♭VI7 → V (F7 → E in A minor) is "A jazz pull": it is also classical harmony's augmented 6th; "Rises a 5th: a soft, light move" on the move to the dominant | THEORY-3 | rr7-c | fixed 2026-12-14 RR6.8 |
| R7D16 | Low | Wording: "Plagal cadence … the root is held"; "IV–♭VII–I … falling by fifths into home from a step below"; "Descending fifth" for VI–ii° (a diminished 5th); the Mixolydian cadence illustrated by the Aeolian one; others listed. | THEORY-3 | rr7-d | fixed 2026-12-14 RR6.8 |
| R7B1 | High | `td.md`: "G → G♯ is 25/16 … its fret step, 8 frets". G–G♯ is one fret (25/24); the voice that moves 25/16 and 8 frets is C → G♯. | KB-2 | rr7-b | fixed 2026-12-14 760db6d |
| R7A1 | High | boxes: "The A, G and D boxes … each spans five frets" is false in every minor key (there it is the G, E and C boxes), and contradicts the article's own "E box … at frets 4–8" for A minor | KB-2 | rr7-a | fixed 2026-12-14 760db6d |
| R7B2 | High | Tip (all levels): the quick change goes "to IV in bar 2 and back to I in bar 3, before the usual four bars of I". There are no four bars of I after it; the quick change is inside the first four bars. | KB-2 | rr7-b | fixed 2026-12-14 760db6d |
| R7F4 | High | Tip: "The 'quick change': many blues go to IV in bar 2 and back to I in bar 3, before the usual four bars of I." There are no four bars of I after bar 3. (Committed text; already reworded in the uncommitted working tree.) | KB-2 | rr7-f | fixed 2026-12-14 760db6d |
| R7B3 | Medium | `vl.md` summary and `readingMap.md`: VL sends "each [note] to its nearest note in the next chord". False in general (C → F♯: nearest-note sum 4, VL 6); VL is the cheapest one-to-one pairing. | KB-2 | rr7-b | fixed 2026-12-14 760db6d |
| R7B4 | Medium | Tip (Intermediate, Advanced): "Turn on TD: every chord shows how far it sounds from home." The app's model stated as what is heard; `td.md` itself says TD is "not a measure of what listeners report". | KB-2 | rr7-b | fixed 2026-12-14 760db6d |
| R7B5 | Medium | `moves.md`: neo-Riemannian transformations "developed by Richard Cohn". The theory starts with David Lewin (1982, 1987) and Brian Hyer (1989); Cohn (1996–97) is one of three. | KB-2 | rr7-b | fixed 2026-12-14 760db6d |
| R7A2 | Medium | fit: the article says a note fits only as harmonic 1, 3, 5, 7 or 9 and that "the rule stops at 9 on purpose", but the app also tells the user the 6 "fits: the 13th, a color tone" | KB-2 | rr7-a | fixed 2026-12-14 760db6d |
| R7A3 | Medium | chromatic: the hexatonic pole "is the farthest triad that a smooth voice leading reaches" is not true: D♭ and B are reached from C the same way (every voice a half step, no note kept) and lie farther on the map | KB-2 | rr7-a | fixed 2026-12-14 760db6d |
| R7A4 | Low | bends: "Nearly every blues bend starts on a note that fits the chord badly", yet one of its three staples (♭7 → 1 over I) starts on a chord tone; 4 of the app's own 13 bends in A start on a note it marks as fitting | KB-2 | rr7-a | fixed 2026-12-14 760db6d |
| R7A6 | Low | avoidNote: the half-step rule leaves out the one avoid note it does not produce, Dorian's 13 over a ii m7, which the Berklee list includes; a convention to choose and state | KB-2 | rr7-a | fixed 2026-12-14 760db6d |
| R7A7 | Low | avoidNote: "C over G (G B D) … turns G into Gsus4" while B still sounds; with the 3rd present it is G(add11), and the article's own next paragraph says sus4 is the note played instead of the 3rd | KB-2 | rr7-a | fixed 2026-12-14 760db6d |
| R7A8 | Low | chordText: C11 is given with both the 3rd and the 11 (C E G B♭ D F), the very clash the avoidNote article describes; players leave the 3rd out, and the article says so only for C13 | KB-2 | rr7-a | fixed 2026-12-14 760db6d |
| R7A9 | Low | intervals: "R" is listed under "the classical name"; the classical name of 0 half steps is the perfect unison, P1 | KB-2 | rr7-a | fixed 2026-12-14 760db6d |
| R7A10 | Low | function: VI is filed under subdominant in a minor key while vi is tonic in a major key, with no word that sources differ | KB-2 | rr7-a | fixed 2026-12-14 760db6d |
| R7A12 | Low | chordScale: "A dominant 7th off the key a half step above one of its roots" does not say whose roots; the meaning is "a half step above the root of a chord it resolves to" | KB-2 | rr7-a | fixed 2026-12-14 760db6d |
| R7B6 | Low | Tip (Intermediate, Advanced): "Lead over the chord marks every pentatonic note: ✓ fits the chord". At Advanced the mark is the harmonic number, not ✓. | KB-2 | rr7-b | fixed 2026-12-14 760db6d |
| R7B7 | Low | Tip (all levels): "a bar is the index across strings". The app's own fingerings bar with the ring finger too (Gm7 3x333x: 2 x 3 3 3; C9 x3233x: 2 1 3 3). | KB-2 | rr7-b | fixed 2026-12-14 760db6d |
| R7B8 | Low | Tip (Intermediate, Advanced): E7♯9 "holds both G♯ (the 3rd) and G (the ♯9)". By letter the ♯9 of E is F𝄪; G is the ♭3 (♭10). The app elsewhere insists on naming by letter. | KB-2 | rr7-b | fixed 2026-12-14 760db6d |
| R7B9 | Low | Tip (all levels): Vaughan **and Hendrix** tuned to E♭: "heavier strings, easier bends, a darker tone". Heavier strings is true of Vaughan (.013s), not of Hendrix (light, about .010–.038). | KB-2 | rr7-b | fixed 2026-12-14 760db6d |
| R7B10 | Low | `voicings.md`: "The whole G-form barre (C7 875556) plays but comes after its parts." In C major's G box the app lists only 8785xx and xxx556; 875556 is not offered there. | KB-2 | rr7-b | fixed 2026-12-14 760db6d |
| R7B11 | Low | `inversion.md`: "the quality flips: … a perfect 4th a perfect 5th". Perfect does not flip; major ↔ minor and augmented ↔ diminished do. | KB-2 | rr7-b | fixed 2026-12-14 760db6d |
| R7B12 | Low | `keyTriads.md`: harmonics 4, 5, 6 are "why a major chord sounds like one rich note", stated as the cause; the tip on the same fact says "One reason". | KB-2 | rr7-b | fixed 2026-12-14 760db6d |
| R7B13 | Low | Tip (Intermediate, Advanced): "Turn on VL: every chord shows how many frets the hand moves". VL counts the voices' half steps between pitch classes, not the travel of a hand on the neck. | KB-2 | rr7-b | fixed 2026-12-14 760db6d |
| R7B15 | Low | `tensions.md`: the avoid notes listed for minor 7ths are "the ♭13". Sources differ on the natural 13 over a ii (Dorian) chord: Berklee texts avoid it, Levine does not. | KB-2 | rr7-b | fixed 2026-12-14 760db6d |
| R7B16 | Low | `readings.md`: "L from IV to vi turns the subdominant into the relative minor". vi is the tonic's relative minor, not IV's (that is ii). | KB-2 | rr7-b | fixed 2026-12-14 760db6d |
| R7F14 | Low | Wording: "2.0¢ above the 5th fret" (the fret of the 5th is fret 7); "span at most 3 frets" (a four-fret window); "♭VII → IV → I is the rock ending"; the tuned-down tip gives "heavier strings" to Hendrix too (reworded in the working tree). | KB-2 | rr7-f | fixed 2026-12-14 760db6d |
| R7A5 | Low | bluesMoves: in the V7 → I7 row the "guide tone" G♯ goes to A, the root of A7, not to one of A7's guide tones; the summary's "in each the two guide tones move by half steps" holds only loosely | BLUES-4 | rr7-a | declined 2026-12-14: G♯ → A is a half step, and the text gives the guide-tone move G♯ → G beside it |
| U2 | High | A first-time user gets no first step: the details panel is folded and the hint covers the toolbar | DO-4 | b §12 | fixed 2026-12-14 RR6.2 |
| U1 | High | The map opens too small to read: chord names about 7px high and note names 4px at 1440×900 | LAYOUT-1 | b §12 | fixed 2026-12-14 RR6.1 |
| RNB3 | Medium | Borrowed chords are uneven: ♭VII takes the key's notes (decision 8) while E♭ in C takes E♭ Ionian and Gm in C G Phrygian, though the key's notes make E♭ Lydian and G Dorian; the article's "where the key's notes make no scale" is not what the code does | THEORY-8 | fresh read of RR3 (audits/review-rr3-b.md) | fixed 2026-12-14 RR3.10 |
| RSB12 | Low | P, R and L at Beginner: the map’s badges, a tip, a help-card link and a popup use the letters; the panel’s rows drop them, so a badge cannot be matched to its row (a teaching choice for Zahid) | UXC-1 | fresh read of RR5 (audits/review-rr5-b.md) | fixed 2026-12-14 RR5.13 |
| RSA11 | Medium | In minor keys Beginner’s panel says "the 3 chord", "the 6 chord", "the chord on the 7th degree" for roots the map labels ♭3, ♭6, ♭7; the last names both G and G♯° (a teaching judgment for Zahid) | UXC-1, LVL-3 | fresh read of RR5 (audits/review-rr5-a.md) | fixed 2026-12-14 RR5.12 |
| RSA5 | Medium | "A held note settles" is shown for the move into a sus chord (C7 → C7sus4), where the 3rd leaves and nothing settles: 288 rows | THEORY-4, LVL-3 | fresh read of RR5 (audits/review-rr5-a.md) | fixed 2026-12-14 RR5.11 |
| RSA6 | Medium | "Steps up into home / the next chord" is shown for a diminished 7th whose root falls or leaps (D°7 → C, F°7 → C): 468 of 868 rows | THEORY-4, LVL-3 | fresh read of RR5 (audits/review-rr5-a.md) | fixed 2026-12-14 RR5.11 |
| RSA7 | Medium | Names that count notes are shown for bigger chords where the count is false: "two notes shared" (Am → Fmaj7 shares three), "Swap one note", "borrowed from the minor" (E♭7 has D♭), "Its relative" (E♭7 for Cm) | THEORY-4, LVL-3 | fresh read of RR5 (audits/review-rr5-a.md) | fixed 2026-12-14 RR5.11 |
| RSA8 | Medium | A name that describes one chord is printed beside the other: "C: A darker chord, borrowed from the minor", "C: Almost home", "C: A passing chord", "F: Its own pull chord" | LVL-3, THEORY-3 | fresh read of RR5 (audits/review-rr5-a.md) | fixed 2026-12-14 RR5.11 |
| RSA9 | Medium | "Surprise: sounds like home, but isn’t" says the opposite of what a deceptive cadence does (the chord that arrives does not sound like home): 271 rows | THEORY-3, LVL-3 | fresh read of RR5 (audits/review-rr5-a.md) | fixed 2026-12-14 RR5.11 |
| RSA10 | Medium | A minor key’s VII7 (G7 in A minor) is told "Leans toward home", while its own rows say it pulls to C and that going home is the surprise | THEORY-2 | fresh read of RR5 (audits/review-rr5-a.md) | fixed 2026-12-14 RR5.11 |
| RSA12 | Medium | Outside chords still get the Beginner headings "V of vi" (479 panels) and "Close by" (24), where the rows say "Its own pull chord" | LVL-3 | fresh read of RR5 (audits/review-rr5-a.md) | fixed 2026-12-14 RR5.11 |
| RSA13 | Medium | "Step" means a half step, any move, and a root a 5th away in one Beginner list; "One step along" hides a direction and size the Beginner already has words for | UXC-1, LVL-3 | fresh read of RR5 (audits/review-rr5-a.md) | fixed 2026-12-14 RR5.11 |
| RSA14 | Low | "Falls a 5th" is shown for VI → ii° in minor keys, a root motion of six half steps (18 rows) | THEORY-4 | fresh read of RR5 (audits/review-rr5-a.md) | fixed 2026-12-14 RR5.11 |
| RSA15 | Low | Wording: the jazz backdoor (♭VII7 → I) is "The rock way home"; "Augmented dominant" has no plain name; "Down to IV" and "voice" are terms the level otherwise avoids | LVL-3 | fresh read of RR5 (audits/review-rr5-a.md) | fixed 2026-12-14 RR5.11 |
| RSA19 | Low | Small inconsistencies: i7 is not "Home chord" where Imaj7 is; a sus chord’s resolution is listed in two sections; "The three chords of a blues." is a fragment; an empty job paragraph is drawn | UXC-1 | fresh read of RR5 (audits/review-rr5-a.md) | fixed 2026-12-14 RR5.11 |
| RSB6 | Medium | The tag "resolve" sits on three lead moves that start on a chord tone marked ✓ (♭7 → 1 over I, the IV’s root → 9th, the V’s ♭7 → root): 36 of 108; it contradicts the chips and the tag’s own definition | BLUES-3 | fresh read of RR5 (audits/review-rr5-b.md) | fixed 2026-12-14 RR5.8 |
| RSB4 | Medium | The ⓘ beside "Out of / Into" in the Blues panel still says "the two guide tones (3 and ♭7)" at Beginner, and leads to an article the help card withholds from Beginner | LVL-3 | fresh read of RR5 (audits/review-rr5-b.md) | fixed 2026-12-14 RR5.7 |
| RSB5 | Medium | The neck tip "…All boxes shows the whole neck." is offered to Beginner, who has no All boxes control | INFO-4 | fresh read of RR5 (audits/review-rr5-b.md) | fixed 2026-12-14 RR5.7 |
| RSB7 | Medium | Three popups Beginner reaches use what the level lacks: `fit` ("harmonic 1, 3, 5, 7 or 9"), `keyNeck` ("a mode … or all five"), `bends` ("between the minor and the major pentatonic") | LVL-3 | fresh read of RR5 (audits/review-rr5-b.md) | fixed 2026-12-14 RR5.7 |
| RSB9 | Low | "Here:" introduces "In A, all three roots are open bass strings…" in every blues root | INFO-2 | fresh read of RR5 (audits/review-rr5-b.md) | fixed 2026-12-14 RR5.7 |
| RSB10 | Low | Tip: "the red band marks the seventh, its diminished chord" reads as the 7th degree (false in a minor key) or as a 7th chord | INFO-4 | fresh read of RR5 (audits/review-rr5-b.md) | fixed 2026-12-14 RR5.7 |
| RSB2 | High | The "What leads here" popup gives Beginner the untranslated term ("secondary dominant", "deceptive cadence", "modal mixture", "V7/♭V": 372 of 576 selections) and in 60 of 576 names the chord by a spelling Beginner’s map does not show (B𝄫, F♭7); "the first move that pulls toward Am is G7" misstates a deceptive cadence at every level | LVL-3, SPELL-1, THEORY-3 | fresh read of RR5 (audits/review-rr5-b.md) | fixed 2026-12-14 RR5.6 |
| RSB3 | Medium | The "Smoothest moves" popup names the loop’s chords from a fixed table: in D♭ major the home chord’s loop starts "from C♯" (100 of 576 selections) | SPELL-1, INFO-2 | fresh read of RR5 (audits/review-rr5-b.md) | fixed 2026-12-14 RR5.6 |
| RSB8 | Medium | The scale-boundary and circle popups cross the sharp/flat seam wrongly: "C♯ major (relative of B♭ minor)" in D♯ minor; B♭ minor’s neighbor is "D♯ minor"; F♯ major’s neighbor is "C♯ major", a key the app lists as D♭ | INFO-2, SPELL-1 | fresh read of RR5 (audits/review-rr5-b.md) | fixed 2026-12-14 RR5.6 |
| RSA4 | High | The one name on Beginner’s map is not the name in the panel: click "G" in D♭ major and the panel reads "A𝄫 · A𝄫 C♭ E𝄫", with the row "Gm: Same root, other mood" (60 triangles in 20 keys; 100 more rows name a chord differently from the map) | SPELL-1, UXC-1 | fresh read of RR5 (audits/review-rr5-a.md) | fixed 2026-12-14 RR5.9 |
| RSA17 | Low | Beginner map names from outside the key follow the lattice, not the player: A♯m in D, G and A major, G♭m in A♭ major, and one root spelled two ways on one map | SPELL-1 | fresh read of RR5 (audits/review-rr5-a.md) | fixed 2026-12-14 RR5.9 |
| RSA1 | High | "The run-up to the tension chord" is shown on moves that land on IV, on a minor key’s III, VI and VII, and on home itself (G° → C in C major, tagged "home"): 66 rows, 11 onto home | THEORY-3, LVL-3 | fresh read of RR5 (audits/review-rr5-a.md) | fixed 2026-12-14 RR5.10 |
| RSA2 | High | A major 7th or major 9th chord on the 5th degree is read as the key’s V at every level: Gmaj7 → C is "Home: the strongest ending" (an authentic cadence), Gmaj7 "the tension chord"; it has no tritone and its F♯ is outside the key | THEORY-2, THEORY-3 | fresh read of RR5 (audits/review-rr5-a.md) | fixed 2026-12-14 RR5.10 |
| RSB1 | High | A blues in E♭ or A♭ is spelled in D♯ and G♯ on Beginner’s map (D♯m, G♯m, a major chord named "E♯") and in five popups ("a blues in D♯", "D♯7", "F𝄪", "the D♯ minor scale, E♯ and B"), while the rest of the screen says E♭ | SPELL-1, INFO-2 | fresh read of RR5 (audits/review-rr5-b.md) | fixed 2026-12-14 RR5.5 |
| RSA3 | High | Beginner’s Blues map in E♭ and A♭ names every chord from D♯ minor and G♯ minor (the same fault as RSB1) | SPELL-1 | fresh read of RR5 (audits/review-rr5-a.md) | fixed 2026-12-14 RR5.5 |
| H4 | Medium | The ⓘ popups are the same at every level | LVL-3 | b §10 | fixed 2026-12-14 RR5.4 |
| H5 | Medium | Beginner tips point at controls that Beginner hides | INFO-4 | b §10 | fixed 2026-12-14 RR5.4 |
| M3 | Medium | The Beginner map is not Beginner yet | LVL-3 | b §5 | fixed 2026-12-14 RR5.3 |
| M6 | Medium | With Scale boundary on, Beginner sees a red band, "B° (vii°)" and "tritone B–F" with no legend line; B° cannot be clicked on the map | LVL-3, MAP-2 | b §5 | fixed 2026-12-14 RR5.3 |
| B8 | Medium | Beginner move rows in the Blues view keep the Intermediate wording | LVL-3 | b §8 | fixed 2026-12-14 RR5.2 |
| K35 | Medium | Beginner still meets theory jargon in the chord panel (the chord type's line, half-step rows, outside-chord headings) | LVL-3 | b §4 | fixed 2026-12-14 RR5.1 |
| RRA8 | Low | The note panel says the same thing twice for the 7th degree (the degree line and "Worth knowing") | UXC-1 | fresh read of RR4 (audits/review-rr4-a.md) | fixed 2026-12-14 RR4.11 |
| RRA9 | Low | vl.md: "one finger slides a fret or two and the rest stay put" is false for 4 of the 7 chords within VL 2 of C | KB-2 | fresh read of RR4 (audits/review-rr4-a.md) | fixed 2026-12-14 RR4.11 |
| RRA14 | Low | The textbook name for I, IV, V (the primary triads) is never given | MODEL-5 | fresh read of RR4 (audits/review-rr4-a.md) | fixed 2026-12-14 RR4.11 |
| RRA4 | Medium | Five move lines still shown use a private or non-standard term ("the backdoor" for the ♭VII triad, "the minor half cadence", "the passing step", "the predominant widens", "one link along the chain") | SAY-5, THEORY-3 | fresh read of RR4 (audits/review-rr4-a.md) | fixed 2026-12-14 RR4.10 |
| RRA10 | Low | "Departure" is filtered from the quoted lines as a private metaphor and used as the app’s own label for I → IV, i → iv, i → v, i → ii° | UXC-1, THEORY-3 | fresh read of RR4 (audits/review-rr4-a.md) | fixed 2026-12-14 RR4.10 |
| RRA3 | Medium | In a minor key, "Three roots (I, IV, V)" lists the relative major’s F, C, G with C as "home" (all 12 minor keys) | THEORY-1 | fresh read of RR4 (audits/review-rr4-a.md) | fixed 2026-12-14 RR4.9 |
| RRA2 | Medium | With a chord on the neck, a box label carries the chord shape’s number, which is another box’s number ("G (5) shape" on box 3) | UXC-1, NECK-1 | fresh read of RR4 (audits/review-rr4-a.md) | fixed 2026-12-14 RR4.8 |
| RRB2 | Medium | harmonic7.md: "16/9 … (the G on the key’s row)": on the map shown, the key’s row holds the 9/5 G | KB-2, DEEP-2 | fresh read of RR4 (audits/review-rr4-b.md) | fixed 2026-12-14 RR4.7 |
| RRB3 | Medium | "7th harmonic" names a blue area and a move’s reason: one explanation stated as fact, and on "hold ♭3" over IV where nothing is between frets. The standard name is the blue 7th | SAY-4, BLUES-3 | fresh read of RR4 (audits/review-rr4-b.md) | fixed 2026-12-14 RR4.7 |
| RRB4 | Medium | Two more unhedged statements: "Each root with its harmonics 5, 3 and 7: a dominant 7th" and, at Advanced, "3 of 5 pentatonic notes are harmonics of A" | SAY-4 | fresh read of RR4 (audits/review-rr4-b.md) | fixed 2026-12-14 RR4.7 |
| RRB5 | Medium | "The blues lives between the frets": the blue 5th area is centered on a fret and called "between frets"; the third band ends with a hard edge; bends.md says two stops, not three | BLUES-3, UXC-1 | fresh read of RR4 (audits/review-rr4-b.md) | fixed 2026-12-14 RR4.7 |
| RRB7 | Low | "the frets of their 7th harmonics" for the three chords’ ♭7s; "They share a fret" with no clear subject; 471¢ beside "31¢ under its fret" (it is 29¢ from that pitch) | KB-2, DEEP-2 | fresh read of RR4 (audits/review-rr4-b.md) | fixed 2026-12-14 RR4.7 |
| RRB8 | Low | The 6 → ♭7 bend: "a little short of a half step" against "two thirds of a fret" (69¢); a circular sentence | KB-2 | fresh read of RR4 (audits/review-rr4-b.md) | fixed 2026-12-14 RR4.7 |
| RRB9 | Low | The stock sentence "One explanation: …" opens an article with nothing to explain, repeats, and hedges the measured clause instead of the explanation | SAY-4 | fresh read of RR4 (audits/review-rr4-b.md) | fixed 2026-12-14 RR4.7 |
| RRB10 | Low | harmonics.md: "the dominant 7th the blues lives on", unhedged and without "close to" | SAY-4 | fresh read of RR4 (audits/review-rr4-b.md) | fixed 2026-12-14 RR4.7 |
| RRB11 | Low | Small wording: "the 4th fret" counted from the root, "a quarter tone" as a fixed stop, "why the blues bends", two names for one map on one screen, "every multiple of its frequency" | KB-2 | fresh read of RR4 (audits/review-rr4-b.md) | fixed 2026-12-14 RR4.7 |
| RRA13 | Low | Blues ⓘ fact: "on the frets of the 7th harmonics" does not parse at first reading | INFO-2 | fresh read of RR4 (audits/review-rr4-a.md) | fixed 2026-12-14 RR4.7 |
| RRA1 | Medium | Every "TD" number on screen is TD₁₂ while the definition printed beside it is pure TD (C → E: 4.74 shown, 6.97 by the sentence); they differ by more than 0.5 for 10 of 23 triads | MODEL-5 | fresh read of RR4 (audits/review-rr4-a.md) | fixed 2026-12-14 RR4.6 |
| RRA5 | Medium | The full TD sentence (log₂, odd limit, Partch) is shown at Intermediate and inside the Close-by line, longer than the reading it is attached to | LVL-3, MODEL-5 | fresh read of RR4 (audits/review-rr4-a.md) | fixed 2026-12-14 RR4.6 |
| RRA6 | Low | "Harry Partch’s measure" can be read as giving Partch the logarithm as well; the odd limit of one interval and its log₂ are later usage | SAY-4 | fresh read of RR4 (audits/review-rr4-a.md) | fixed 2026-12-14 RR4.6 |
| RRA11 | Low | "frets" left in td.md and readingMap.md where the sentence now counts half steps | UXC-1 | fresh read of RR4 (audits/review-rr4-a.md) | fixed 2026-12-14 RR4.6 |
| RRB1 | High | bends.md: "The other harmonics … (the 3rd 14¢ under, the 5th 2¢ over)" crosses the harmonic numbers: harmonic 3 is 2¢ over its fret, harmonic 5 is 14¢ under | DEEP-2, KB-2 | fresh read of RR4 (audits/review-rr4-b.md) | fixed 2026-12-14 RR4.5 |
| RRB6 | Medium | *Blues basics* is offered at Beginner and is the harmonic account throughout | LVL-3 | fresh read of RR4 (audits/review-rr4-b.md) | declined 2026-12-14: Zahid’s decision 18 (feedback F13): Beginner keeps the harmonic account, as the spark for curiosity; the plain statement first and the hedges are RR4.7 |
| K33 | Medium | The "Key role" line and the note panel's roles are private metaphors from the notes, not theory terms | SAY-5 | b §4 | fixed 2026-12-14 RR4.4 |
| R2 | Medium | Key-story wording for Newton's next errata round (first audit) | SAY-5 | a | fixed 2026-12-14 RR4.4 |
| R3 | Medium | Key-story wording for Newton's next errata round (first audit) | SAY-5 | a | fixed 2026-12-14 RR4.4 |
| U8 | Medium | One concept, several names | UXC-1 | b §12 | fixed 2026-12-14 RR4.3 |
| S3 | Medium | Coined terms ("the three fundamentals", "kingdoms") are used as if they were theory terms | MODEL-5 | b §11 | fixed 2026-12-14 RR4.3 |
| KB-kingdoms | Medium | `kingdoms.md` (draft): a coined term as its subject | MODEL-5 | b §9 | fixed 2026-12-14 RR4.3 |
| S1 | Medium | The harmonic-series reading of the blues is stated as fact | SAY-4 | b §11 | fixed 2026-12-14 RR4.2 |
| B9 | Medium | One account of the blue notes (the harmonic series) is shown as settled fact | SAY-4 | b §8 | fixed 2026-12-14 RR4.2 |
| KB-harmonic7 | High | `harmonic7.md`: "Every grid G is sharp of 7/4, by 27¢ or more": true of two of them only | DEEP-2 | b §9 | fixed 2026-12-14 RR4.2 |
| KB-bluesScale | High | `bluesScale.md`, `pentatonic.md`: a root's 7th harmonic is said to be another root's pitch; they share a fret, not a pitch (471¢ and 498¢) | DEEP-2 | b §9 | fixed 2026-12-14 RR4.2 |
| S2 | Medium | Tonal distance (TD) is the app's own measure, and the app presents it as what the ear hears | MODEL-5 | b §11 | fixed 2026-12-14 RR4.1 |
| RNA4 | Medium | Nothing on screen tells a taught grip from "a shape that fits" (58 % of first shapes are off the list); only a hover on the numbered buttons | VOIC-2 | fresh read of RR3 (audits/review-rr3-a.md) | fixed 2026-12-14 RR3.13 |
| RNA5 | Medium | The G box leads with whole six-string G-form barres (C7 875556, C6 875555, Cadd9 87575x), which the app's own article says players leave for their parts | VOIC-2 | fresh read of RR3 (audits/review-rr3-a.md) | fixed 2026-12-14 RR3.12 |
| RNA6 | Medium | 3x333x is fingered 1 2 3 4 on one fret; methods give 2 x 3 3 3 x (a ring-finger barre) | VOIC-3 | fresh read of RR3 (audits/review-rr3-a.md) | fixed 2026-12-14 RR3.12 |
| RNA7 | Medium | "Shell grips" names the wrong thing: 3x343x and its siblings are four-note drop-3 voicings (root, 7th, 3rd, 5th); a shell is root, 3rd and 7th (3x34xx) | VOIC-2 | fresh read of RR3 (audits/review-rr3-a.md) | fixed 2026-12-14 RR3.12 |
| RNA8 | Medium | Fingerings no method gives: the E-form 7♭9 1 4 1 2 1 3 (for 1 3 1 2 1 4), Gmaj9 320202 4 1 - 2 - 3 | VOIC-3 | fresh read of RR3 (audits/review-rr3-a.md) | fixed 2026-12-14 RR3.12 |
| RNA12 | Low | Article text out of step: voicings.md's summary still "the fullest first"; keyNeck.md omits that a voicing fault outranks a standard grip | VOIC-2 | fresh read of RR3 (audits/review-rr3-a.md) | fixed 2026-12-14 RR3.12 |
| RNA1 | High | A box label named D-form and A-form grips by another shape: Em7 xx2433 "E (1) shape", B7 x24242 "C shape", ø7 x2323x always "C" (17 % of listed first shapes): a tie between two shapes fell to list order | NECK-2 | fresh read of RR3 (audits/review-rr3-a.md) | fixed 2026-12-14 RR3.11 |
| RNA2 | High | C13 in the G box led with 857556, its 9 on the bass and its 13 under the 3rd and 7th, a shape the app's own voicing rule faults twice (176 of 844 13th-chord firsts) | VOIC-2 | fresh read of RR3 (audits/review-rr3-a.md) | fixed 2026-12-14 RR3.11 |
| RNA3 | Medium | Other shapes that break the voicing rule led where nothing else fits (sus4 885xxx, sus2 8555xx, E♭maj9 x63333, Cmaj9 x30000) | VOIC-2 | fresh read of RR3 (audits/review-rr3-a.md) | fixed 2026-12-14 RR3.11 |
| RNB4 | Medium | The Blues chord line says "players mostly use the pentatonics" over all three chords (the major pentatonic's C♯ rubs D7's C) and "the major scale with a ♭7" names no major scale | THEORY-8 | fresh read of RR3 (audits/review-rr3-b.md) | fixed 2026-12-14 RR3.9 |
| RNB6 | Low | The major pentatonic's caption "the 3rds the minor lacks" overstates: A major pentatonic has C♯ and F♯, not the V's G♯ | THEORY-8 | fresh read of RR3 (audits/review-rr3-b.md) | fixed 2026-12-14 RR3.9 |
| RNB7 | Low | The article's "two notes on every string" is not true of the open box (A, B, C♯ on the A string in A) | NECK-1 | fresh read of RR3 (audits/review-rr3-b.md) | fixed 2026-12-14 RR3.9 |
| RNB1 | High | An altered dominant on a tritone-substitute root kept the Lydian-dominant notes under the old line: D♭7♭9 in C read "the C major scale with the chord’s D♭ and A♭ and C♭ and E𝄫" with a B♭ in neither | THEORY-8 | fresh read of RR3 (audits/review-rr3-b.md) | fixed 2026-12-14 RR3.8 |
| RNB2 | High | The tritone substitute was found only when spelled a letter above its target: B7 in B♭ is "♭II7 → I Tritone substitute" in the panel and "B Mixolydian" on the neck | THEORY-8 | fresh read of RR3 (audits/review-rr3-b.md) | fixed 2026-12-14 RR3.8 |
| RNB5 | Medium | The tritone-substitute line states one reading as fact (E♭7 in C "for A7, resolving a half step down to D"; it is as often ♭III7) | THEORY-8 | fresh read of RR3 (audits/review-rr3-b.md) | fixed 2026-12-14 RR3.8 |
| B11 | Low | A "7th harmonic" tag remains at Beginner in the Blues view | LVL-3 | b §8 | fixed 2026-12-14 RR3.7 |
| G11 | Medium | No grip may skip a string, so the common shell voicings (3x343x) are never offered | VOIC-2 | b §7 | fixed 2026-12-14 RR3.6 |
| G15 | Medium | The scale of a borrowed ♭VII depends on its 7th: Mixolydian for B♭ and B♭7, Lydian for B♭maj7 | THEORY-8 | b §7 | fixed 2026-12-14 RR3.6 |
| G16 | Low | Smaller items on the neck, and the default string set for triads | VOIC-4, LVL-3 | b §7 | fixed 2026-12-14 RR3.6 |
| G8 | Medium | The voicing score puts tensions next to the bass (Cadd9 as x30010) | VOIC-2 | b §7 | fixed 2026-12-14 RR3.5 |
| G9 | Medium | Shapes players do not use at the nut | VOIC-2 | b §7 | fixed 2026-12-14 RR3.5 |
| G10 | Medium | The half-diminished chord's standard grip, x2323x, shows in 4 of 40 boxes | VOIC-2 | b §7 | fixed 2026-12-14 RR3.5 |
| G13 | Medium | Fingerings players do not use | VOIC-3 | b §7 | fixed 2026-12-14 RR3.5 |
| G7 | High | In the Blues view the chord's scale is named from A minor ("A Mixolydian ♭13 is the A minor scale with the chord's C♯") | THEORY-8 | b §7 | fixed 2026-12-14 RR3.4 |
| G14 | Medium | The major pentatonic is drawn in the minor key's boxes and breaks in two of five | NECK-1 | b §7 | fixed 2026-12-14 RR3.4 |
| G6 | High | A voicing whose lowest root is on the 4th string is always named "D shape" | NECK-2 | b §7 | fixed 2026-12-14 RR3.3 |
| G12 | Medium | Box labels can be named from a stale choice of shape | NECK-2 | b §7 | fixed 2026-12-14 RR3.3 |
| G5 | High | The six-string G-form major 7th has a fingering no hand holds | VOIC-1 | b §7 | fixed 2026-12-14 RR3.2 |
| G4 | High | The playability test rejects standard open chords: A7 is never x02020, and D°7 has no shape at the nut | VOIC-2 | b §7 | fixed 2026-12-14 RR3.1 |
| RB5 | Medium | Advanced hover: an unfolded ratio beside folded cents ("pure ratio 3 above C, 702.0¢"); detour notes carry two titles | DEEP-2 | fresh read of RR2 (audits/review-rr2-b.md) | fixed 2026-12-14 RR2.26 |
| RB6 | Medium | "The key's chords that hold X" is by pitch class beside a pure pitch by point (A♭ (♭1) in A minor "held by E (V)") | THEORY-9 | fresh read of RR2 (audits/review-rr2-b.md) | fixed 2026-12-14 RR2.26 |
| RB2 | Medium | Circle of fifths, minor keys: the leading tone appears only as "♭1" (A♭ for G♯) in 11 of 12 keys | SPELL-1 | fresh read of RR2 (audits/review-rr2-b.md) | fixed 2026-12-14 RR2.25 |
| RB3 | Medium | Circle of fifths, minor keys: the major dominant has no numeral (the map says E (V)) | THEORY-1 | fresh read of RR2 (audits/review-rr2-b.md) | fixed 2026-12-14 RR2.25 |
| RB4 | Medium | Circle of fifths, Advanced: a Pure pitch for a ring position, which closes only in 12-TET (C reads 160/81) | DEEP-2 | fresh read of RR2 (audits/review-rr2-b.md) | fixed 2026-12-14 RR2.25 |
| RA15 | Medium | A °7 that is the key's own vii°7 on another root (B°7, D°7, F°7 in A minor) is marked Outside | THEORY-2 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-14 RR2.24 |
| RA16 | Medium | C7sus4 in C gets C Aeolian, "borrowed from the parallel key"; a 7sus4 takes Mixolydian | THEORY-8 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-14 RR2.24 |
| RA12 | Medium | VII7's tritone substitute is numbered ♭IV7 or ♯III7 in minor keys (subV7/III) | THEORY-1 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-14 RR2.23 |
| RA14 | Medium | An "augmented 2nd" made by the app's own respelling (D♭ major, ♭II → V: "F♯ → E♭", really G♭ → E♭, a minor 3rd) | THEORY-4 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-14 RR2.23 |
| RA17 | Medium | vii° → I: the text says the tritone closes onto the root and 3rd, the voice line shows F → G | THEORY-4 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-14 RR2.23 |
| RA20 | Low | Mixed spelling in flat-key ♭VI rows (text "D♭ to C", voice line "C♯ → C") | SPELL-2 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-14 RR2.23 |
| RA11 | Medium | B♭7 in C has no backdoor row (♭VII7 → I) though its role line names it | THEORY-3 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-14 RR2.22 |
| RA18 | Medium | G♯° in A minor lists A major above Am in "Where it goes" | THEORY-3 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-14 RR2.22 |
| RA23 | Low | D in A minor lists D → A as a plagal cadence but not D → Am | THEORY-3 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-14 RR2.22 |
| RA8 | Medium | Triad roles given to 7th chords: D♭7 in C a "Neapolitan", A7 in A minor a "Picardy third", Emaj7 "the minor key's dominant", A♭7 and E♭7 in C "borrowed from the parallel minor" | SAY-3 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-14 RR2.21 |
| RA9 | Medium | Sus and augmented chords on the tonic read as home (Csus4 "Where the music rests"; V7 → Isus4 "the 7th falls to the 3rd"; V7 → I7 "the strongest close") | SAY-3 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-14 RR2.21 |
| RA10 | Medium | The borrowed ♭VI rows are shown on ♭VI+, ♭VIsus4 and ♭VImaj7, where their voice lines are false | SAY-3 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-14 RR2.21 |
| RA13 | Medium | Cmaj7♯5 → F is called a secondary dominant | SAY-3 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-14 RR2.21 |
| RA19 | Low | Triad sentences on 7th chords ("The 5th rises a half step" beside "keeps A–C–E") | SAY-3 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-14 RR2.21 |
| RA7 | High | Half- ↔ fully diminished rows say "vii in natural and in harmonic minor": natural minor's VII is major | THEORY-6 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-14 RR2.20 |
| RA6 | High | B°7 (with A♭) in A minor is called a predominant: "i → ii°7, Home to the predominant" | THEORY-2 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-14 RR2.19 |
| RA5 | High | The neck lists a "scale" with two names on one pitch (C°7 in C: C D E♭ F G♭ A B𝄫) | THEORY-8 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-14 RR2.18 |
| RA4 | High | The neck says "the A harmonic minor scale" for scales that are not it (B°7 in A minor drawn with A♭, G natural) and drops the Outside mark | THEORY-8 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-14 RR2.17 |
| RA3 | High | The tritone substitute of VII is misspelled in 9 minor keys (G♯7 for A♭7 in A minor), and chromatic rows the same way (F's mediant shown as G♯) | SPELL-2 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-14 RR2.16 |
| RA2 | High | "Authentic cadence" onto a diminished chord on the tonic (V7 → i°7), with the voice line showing the 7th rising | THEORY-3 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-14 RR2.15 |
| RA1 | High | A7 in a major key is called a German augmented 6th (A–F♯ is a major 6th; A7 is V7/ii); the real ♭VI7 line reads "its G is spelled G" in D♭, E♭, A♭ | THEORY-3 | fresh read of RR2 (audits/review-rr2-a.md) | fixed 2026-12-14 RR2.14 |
| RB1 | High | D♯ and G♯ minor: the leading tone is drawn "D (♭1)" / "G (♭1)" and the panel calls it off the scale; D♯ minor's Picardy 3rd is "G (♭4)" | THEORY-9, SPELL-1 | fresh read of RR2 (audits/review-rr2-b.md) | fixed 2026-12-14 RR2.13 |
| G17 | High | The neck called a chord "borrowed from the parallel key" when some of its notes are in neither key (G°7 in C: "the C minor scale with the chord’s D♭ and F♭ (borrowed from the parallel key)") | THEORY-8 | batch RR2 (seen while building RR2.3) | fixed 2026-12-14 RR2 end |
| T1 | Medium | Three test blocks take the book as their authority ("matches the book (Chapter 8)", "the blues in A (Chapter 10)", "the bends the book names"): what they lock is unverified until derived from standard theory | SAY-5 | b §14 | fixed 2026-12-14 RR2.12 |
| N5 | Medium | Tuning detail in the note panel is at the wrong level and tied to the wrong point | LVL-3, DEEP-2 | b §6 | fixed 2026-12-14 RR2.11 |
| K16 | Medium | ii° → V shows F → G♯, an augmented 2nd, as the voice move | THEORY-4 | a; b §2 | fixed 2026-12-13 RR2.10 |
| K32 | Medium | Borrowed ♭VI and ♭II have no "Where it goes" below Advanced | THEORY-3 | b §4 | fixed 2026-12-13 RR2.9 |
| K29 | Medium | "Smoothest moves" lists the parallel move twice, under two spellings (A♭m and G♯m) | SPELL-2 | b §4 | fixed 2026-12-13 RR2.8 |
| K30 | Medium | Tritone substitutes are spelled with double flats and F♭ or C♭ roots in the Key view (B𝄫7, E𝄫7) | SPELL-2 | b §4 | fixed 2026-12-13 RR2.8 |
| M4 | Medium | A second name on the map carries a degree no analysis uses | THEORY-1 | b §5 | fixed 2026-12-13 RR2.8 |
| M5 | Medium | The Advanced hover measures every note from C, whatever the key | SPELL-2 | b §5 | fixed 2026-12-13 RR2.8 |
| M2 | High | On the circle of fifths one major chord per key cannot be picked by its name: clicking "G (V)" in C selects Em | MAP-2 | b §5 | fixed 2026-12-13 RR2.7 |
| N3 | High | The note panel is titled by the lattice spelling, not by the name clicked: C♯ opens as D♭, G can open as F𝄪 | SPELL-1 | b §6 | fixed 2026-12-13 RR2.6 |
| N4 | Medium | The note panel's heading degree and its description can disagree ("degree ♯2̂" above "♭3: the blue note") | THEORY-9 | b §6 | fixed 2026-12-13 RR2.6 |
| N2 | Medium | Degrees in a minor key: natural-minor carets (3̂) in the heading, major-based numbers (♭3) in the facts | THEORY-9 | a; b §2 | fixed 2026-12-13 RR2.6 |
| K37 | High | The V chord of a minor key is treated three ways: "the tension chord" in the panel, "Outside A minor" on the neck, unnumbered and uncolored on the map | THEORY-2, UXC-2 | b §4 | fixed 2026-12-13 RR2.5 |
| K34 | Medium | In a minor key, VII is labeled "dominant" with no qualifier | THEORY-2 | b §4 | fixed 2026-12-13 RR2.5 |
| K41 | Medium | C♭ typed opens as B: the spelling typed is changed without a word | SPELL-1 | b §14 | fixed 2026-12-13 RR2.4 |
| K39 | High | A diminished 7th from outside the key is read from its root alone: G°7 in C major is "v°7 · Mixolydian v: the dominant without its leading tone", and C♯°7 (vii°7 of ii, the commonest passing diminished) has "No standard role" | SAY-3, THEORY-2 | b §14 | fixed 2026-12-13 RR2.3 |
| K40 | High | An altered chord the panel has no type for (Cmaj7♯5♭9♯11) is called "V of IV: a secondary dominant", though it has a major 7th | SAY-3 | b §14 | fixed 2026-12-13 RR2.2 |
| K42 | Medium | A bass note outside the chord is ignored in the role: G7/C♯ reads as plain V7 with an authentic cadence | SAY-3 | b §14 | fixed 2026-12-13 RR2.2 |
| K38 | High | Notes typed that spell no named chord (C D♭ D; the open strings E A D G B) get a numeral, a role and resolutions read from the first note alone ("V of IV … its 3rd, E", of a chord with no E) | SAY-1 | b §14 | fixed 2026-12-13 RR2.1 |
| KB-drafts | Medium | Five draft articles sit on the learner's path (four of the eleven Beginner links in the help cards) | KB-4 | b §9 | fixed 2026-12-13 RR1.10 |
| K31 | Medium | The tritone-substitute explanation garbles itself when the root was respelled ("A is A written from B") | THEORY-4 | b §4 | fixed 2026-12-13 RR1.9 |
| H9 | Low | Smaller errors in tips | INFO-4 | b §10 | fixed 2026-12-13 RR1.8 (its tooltips are H10) |
| H7 | Medium | Tooltips that do not do their job | INFO-5 | b §10 | fixed 2026-12-13 RR1.8 |
| H8 | Low | Smaller errors in ⓘ facts | INFO-2 | b §10 | fixed 2026-12-13 RR1.8 |
| B10 | Low | Text left behind by the first audit's fix for the blue note | BLUES-3 | b §8 | fixed 2026-12-13 RR1.8 |
| KB-summaries | Medium | Several article summaries, shown as ⓘ tooltips, do not stand alone ("The chords between") | KB-1 | b §9 | fixed 2026-12-13 RR1.7 |
| KB-readings | Medium | `readings.md`: "the shadow tonic", and a developer path in the text | KB-2, SAY-5 | b §9 | fixed 2026-12-13 RR1.7 |
| S4 | Low | The book and the notes are cited in text a user reads | SAY-5 | b §11 | fixed 2026-12-13 RR1.7 |
| H6 | Medium | Two ⓘ marks open the wrong article | INFO-3 | b §10 | fixed 2026-12-13 RR1.7 |
| KB7 | High | `fit.md`: the rule for which notes are harmonics is stated wrongly, and does not match what the app applies | DEEP-2 | b §9 | fixed 2026-12-13 RR1.6 |
| KB-tritone | High | `tritone.md`: "The 5-limit map gives two" tritones; the band the map draws is a third size, 36/25 | DEEP-2 | b §9 | fixed 2026-12-13 RR1.6 |
| KB-td | High | `td.md`: "pair the voices as for VL". TD takes its own smallest pairing (C → G: 4.75, not 7.08) | DEEP-2 | b §9 | fixed 2026-12-13 RR1.6 |
| KB-tdNumber | Medium | `td.md`: "3 × 1.58 = 4.75", while the screen shows 4.77 (the 12-TET value), which the article never gives | DEEP-2 | b §9 | fixed 2026-12-13 RR1.6 |
| KB-readingMap | High | `readingMap.md`: "C → A♭ is VL 2 but TD 4.7" is given as far for the ear; by the app's numbers it is near | KB-2 | b §9 | fixed 2026-12-13 RR1.6 |
| KB-circle | Medium | `circle.md`: twelve fifths "come back … less the Pythagorean comma" (they overshoot by it); "22¢" for 21.5¢ | DEEP-2 | b §9 | fixed 2026-12-13 RR1.6 |
| KB-harmonics | Medium | `harmonics.md`: "harmonics (or overtones)". The first overtone is harmonic 2 | DEEP-2 | b §9 | fixed 2026-12-13 RR1.6 |
| KB-fit | Medium | `fit.md` does not match the screen: no blue "~", and no warning that badge 3 is the chord's 5th | KB-2 | b §9 | fixed 2026-12-13 RR1.6 |
| KB6 | High | `keyNeck.md`: "in G major's C box, Bm is the A-shape barre" | KB-2 | b §9 | fixed 2026-12-13 RR1.5 |
| KB-bends | High | `bends.md`: "A full bend aims at the fret above". A full bend is two frets | KB-2 | b §9 | fixed 2026-12-13 RR1.5 |
| KB-upperTriads | High | `upperTriads.md`: "Am over D gives Dm9". Am over a D bass has no F | KB-2 | b §9 | fixed 2026-12-13 RR1.5 |
| KB-voicings | Medium | `voicings.md`: "G in C major's A shape is the barre at fret 3, 355433". That is G's E shape | KB-2 | b §9 | fixed 2026-12-13 RR1.5 |
| KB-boxes | Medium | `boxes.md`: "Most guitar methods use this numbering". It is one common numbering | KB-2 | b §9 | fixed 2026-12-13 RR1.5 |
| KB-majorPentatonic | Medium | `majorPentatonic.md` gives the less useful direction of the three-fret rule | KB-2 | b §9 | fixed 2026-12-13 RR1.5 |
| KB-blue3 | Medium | `blue3.md`: "400¢, the 3rd fret". Fret 3 is the ♭3 | KB-2 | b §9 | fixed 2026-12-13 RR1.5 |
| KB-avoidNote | Medium | `avoidNote.md`: no exception for the ♭9 and ♭13 on a dominant; its tooltip summary has no subject | KB-2 | b §9 | fixed 2026-12-13 RR1.5 |
| M1 | High | The key's diminished chord is misspelled on the map in 8 of 24 keys ("E♭° (vii°)" above "tritone D♯–A" in E major) | SPELL-1 | b §5 | fixed 2026-12-13 RR1.4 |
| KB5 | High | The Key basics widget: "ii, Dm, needs its D a major 3rd under A: 10/9" (it is a 5th under A) | DEEP-2 | b §9 | fixed 2026-12-13 RR1.3 |
| H1 | High | The ⓘ on "Keys with this chord" states a wrong fact for every minor triad | INFO-2 | b §10 | fixed 2026-12-13 RR1.2 |
| H2 | High | Two ⓘ facts say that in A or E "all three roots are open bass strings" | INFO-2 | b §10 | fixed 2026-12-13 RR1.2 |
| H3 | High | The circle's ⓘ in a minor key describes the wrong arc and the wrong neighbor | INFO-2 | b §10 | fixed 2026-12-13 RR1.2 |
| K27 | High | A major 7th's "Relative minor" row states a wrong voice move ("the 7th becomes the new chord's 5th") | THEORY-4 | b §4 | fixed 2026-12-13 RR1.1 |
| K28 | High | The three lines written for a major 7th are reused for 6, add9 and maj9 chords, where they are false | THEORY-5 | b §4 | fixed 2026-12-13 RR1.1 |
