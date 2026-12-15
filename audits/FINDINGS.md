# Review findings: the register

Every finding of a review audit (the musician's and teacher's read, [AUDIT.md](../AUDIT.md) §1) that is not yet
closed, one line each. The evidence, the derivation and the proposed fix are in the report named in the
**Report** column (`b §4` is section 4 of [AUDIT-2026-12-13b.md](AUDIT-2026-12-13b.md); `a` is the
[first audit](AUDIT-2026-12-13.md)).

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
| U3 | High | On a phone (390×844) a tap on a chord looks as if it did nothing: its panel opens far below the screen, and the page scrolls sideways (421px wide) | LAYOUT-2 | b §12 | open |
| U4 | Medium | Layout at 1440×900: the panel and the neck crowd the map | LAYOUT-1 | b §12 | open |
| U5 | Medium | Keyboard: the map's chords and notes cannot be reached by Tab; some controls take focus with no visible mark | FAM-2 | b §12 | open |
| U6 | Medium | Small marks, against the rule for small controls | FAM-1 | b §12 | open |
| U7 | Medium | The knowledge-base drawer: several rough edges | UXC-3 | b §12 | open |
| U10 | Medium | Advanced is the longest panel (a median of 3,192 characters against Beginner's 592), though the player who knows the terms needs the least prose | LVL-4 | b §14 | open |
| KB-layers | Medium | `readingMap.md` is the Beginner's first article and puts lattice vectors, a determinant and a torus in its main body | DEEP-1 | b §9 | open |
| K36 | Low | Smaller items in the chord panel ("I6" for C6; the typing of F♯♯ and E♭♭ was fixed in RR2.4) | THEORY-1, DO-3 | b §4 | open |
| M7 | Low | Smaller items on the map | INFO-5 | b §5 | open |
| N6 | Low | "Plain minor" here is "natural minor" elsewhere (its first half, which scale the degrees count against, fixed in RR2.6) | THEORY-9, UXC-1 | b §6 | open |
| H10 | Low | Tooltips that are unclear or wrong at their level: the list under "Tooltips" in b §10 ("Back to nothing picked", an empty A7sus4 description, two shapes named in one line, the level switch's tooltips, "lattice" and "comma" at Beginner); split from H9 when its tips were fixed | INFO-5 | b §10 | open |
| U9 | Low | Smaller usability items | UXC-3 | b §12 | open |
| KB-low | Low | Smaller items in eleven articles, 28 articles with no way onward, and `readings` unreachable from the app | KB-5, DEEP-3 | b §9 | open |
| RA21 | Low | v and VII contradict themselves ("weak, modal pull home" beside "does not pull home") | THEORY-2 | fresh read of RR2 (audits/review-rr2-a.md) | open |
| RA22 | Low | Major-key wording in minor-key rows ("♭VI" where the numeral says VI) | THEORY-1 | fresh read of RR2 (audits/review-rr2-a.md) | open |
| RA24 | Low | Generic root-motion rows under "what the ear expects" for outside chords; C° → F at Beginner "the run-up to the tension chord" | THEORY-3 | fresh read of RR2 (audits/review-rr2-a.md) | open |
| RA25 | Low | G/F and C/B♭ are read as a foreign bass (no numeral) though the bass is the chord's 7th | SAY-3 | fresh read of RR2 (audits/review-rr2-a.md) | open |
| RB7 | Low | Degrees no player uses on used notes (♭1, ♭4; 𝄫7 in G♯ and D♯ minor) | THEORY-9 | fresh read of RR2 (audits/review-rr2-b.md) | open |
| RB8 | Low | Faded repeats lead with the stranger spelling (F♭ over E in C major) | SPELL-1 | fresh read of RR2 (audits/review-rr2-b.md) | open |
| RB9 | Low | Pure-pitch wording: "1178.5¢ above C … fret 0¢" a comma from the tonic; "the 225th harmonic" | DEEP-2 | fresh read of RR2 (audits/review-rr2-b.md) | open |
| RB10 | Low | Test comments that overstate (D → E "reaches every note", every bend "lands on a chord tone") | THEORY-4 | fresh read of RR2 (audits/review-rr2-b.md) | open |
| G18 | Low | G16's items left after RR3.6: no scale name for G7♭9 in C (Mixolydian ♭9) or a 7♯5 (whole-tone); a major triad on V of a minor key marks ♭9 and ♭13 as avoid notes; the 13 over a ii m7 (one line at Advanced); upper-triad charts over the bare root ("Am over D" fingered as a chord with no 3rd); the box's names and wording ("the C box", "C shape box", "C (3) shape"); two neighboring "A (4) shape" labels at the nut in five keys | VOIC-4, THEORY-8, NECK-2 | b §7, re-filed from G16 by RR3.6 | open |
| RNA9 | Low | x32333 and other ring-finger barres are listed but never offered (only the index barres) | VOIC-3 | fresh read of RR3 (audits/review-rr3-a.md) | open |
| RNA10 | Low | Gaps in the taught list let odd shapes lead (Fadd9 1030xx before xx3213) | VOIC-2 | fresh read of RR3 (audits/review-rr3-a.md) | open |
| RNA11 | Low | Small fingering departures from charts (xxx557 1 2 3, the D-form 6 1 3 2 4, x2323x 1 2 1 3, Esus4 1 2 3, Dsus2 2 3) | VOIC-3 | fresh read of RR3 (audits/review-rr3-a.md) | open |
| RRA7 | Low | The ⓘ fact for TD picks i → V as its "far" example in every minor key, and the VL fact calls V "outside the key" there | INFO-2 | fresh read of RR4 (audits/review-rr4-a.md) | open |
| RRA12 | Low | The ⓘ fact for VL shows raw double accidentals (B♭♭, F♯♯m, E♯m, B♯m) where the map shows A, Gm, Fm, Cm first | SPELL-1 | fresh read of RR4 (audits/review-rr4-a.md) | open |
| RSB11 | Low | Small inconsistencies in Beginner’s lead list and popups ("1 → 2 of D7" beside "D7’s 9th"; "F → F♯ over D7" in bold when no listed move uses it; "blue 5th" unexplained; a minor key’s scale popup lands "in G major (relative of E minor)"; "tonic" for "home") **Done in RR5.6 to RR5.8 (2026-12-14):** "the 2 (the 9th)" in the IV’s row; a minor key’s scale popup lands on a minor key; "resolve" only from a note that rubs. "home" for "tonic" in Beginner’s circle popup. **Left:** the bold F → F♯ pair with D7 picked; "blue 5th" unexplained in a Beginner row; the legend of kinds over IV7; the blank faded triangle | UXC-1 | fresh read of RR5 (audits/review-rr5-b.md) | open |
| RSA16 | Low | Every chord from outside the key lists a tritone substitute as one of two "chords that lead nicely into" it at Beginner: true, but past a first-year student | LVL-3 | fresh read of RR5 (audits/review-rr5-a.md) | open |
| RSA18 | Low | Legend and panel in minor keys: "the key’s one diminished chord" against the panel’s vii°; red for v and VII is "pulls home" in the legend and "leans" in the panel; the band’s two red rings are not in Beginner’s legend | UXC-1 | fresh read of RR5 (audits/review-rr5-a.md) | open |

## Closed

| ID | Sev | Finding | Requirement | Report | Status |
|---|---|---|---|---|---|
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
