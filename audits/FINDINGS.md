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
| G4 | High | The playability test rejects standard open chords: A7 is never x02020, and D°7 has no shape at the nut | VOIC-2 | b §7 | open |
| G5 | High | The six-string G-form major 7th has a fingering no hand holds | VOIC-1 | b §7 | open |
| G6 | High | A voicing whose lowest root is on the 4th string is always named "D shape" | NECK-2 | b §7 | open |
| G7 | High | In the Blues view the chord's scale is named from A minor ("A Mixolydian ♭13 is the A minor scale with the chord's C♯") | THEORY-8 | b §7 | open |
| KB-harmonic7 | High | `harmonic7.md`: "Every grid G is sharp of 7/4, by 27¢ or more": true of two of them only | DEEP-2 | b §9 | open |
| KB-bluesScale | High | `bluesScale.md`, `pentatonic.md`: a root's 7th harmonic is said to be another root's pitch; they share a fret, not a pitch (471¢ and 498¢) | DEEP-2 | b §9 | open |
| U1 | High | The map opens too small to read: chord names about 7px high and note names 4px at 1440×900 | LAYOUT-1 | b §12 | open |
| U2 | High | A first-time user gets no first step: the details panel is folded and the hint covers the toolbar | DO-4 | b §12 | open |
| U3 | High | On a phone (390×844) a tap on a chord looks as if it did nothing: its panel opens far below the screen, and the page scrolls sideways (421px wide) | LAYOUT-2 | b §12 | open |
| K33 | Medium | The "Key role" line and the note panel's roles are private metaphors from the notes, not theory terms | SAY-5 | b §4 | open (decision 3 agreed 2026-12-13: TASKS.md) |
| K35 | Medium | Beginner still meets theory jargon in the chord panel (the chord type's line, half-step rows, outside-chord headings) | LVL-3 | b §4 | open |
| M3 | Medium | The Beginner map is not Beginner yet | LVL-3 | b §5 | open |
| M6 | Medium | With Scale boundary on, Beginner sees a red band, "B° (vii°)" and "tritone B–F" with no legend line; B° cannot be clicked on the map | LVL-3, MAP-2 | b §5 | open |
| G8 | Medium | The voicing score puts tensions next to the bass (Cadd9 as x30010) | VOIC-2 | b §7 | open |
| G9 | Medium | Shapes players do not use at the nut | VOIC-2 | b §7 | open |
| G10 | Medium | The half-diminished chord's standard grip, x2323x, shows in 4 of 40 boxes | VOIC-2 | b §7 | open |
| G11 | Medium | No grip may skip a string, so the common shell voicings (3x343x) are never offered | VOIC-2 | b §7 | open (decision 9 agreed 2026-12-13: TASKS.md) |
| G12 | Medium | Box labels can be named from a stale choice of shape | NECK-2 | b §7 | open |
| G13 | Medium | Fingerings players do not use | VOIC-3 | b §7 | open |
| G14 | Medium | The major pentatonic is drawn in the minor key's boxes and breaks in two of five | NECK-1 | b §7 | open |
| G15 | Medium | The scale of a borrowed ♭VII depends on its 7th: Mixolydian for B♭ and B♭7, Lydian for B♭maj7 | THEORY-8 | b §7 | open (decision 8 agreed 2026-12-13: TASKS.md) |
| B8 | Medium | Beginner move rows in the Blues view keep the Intermediate wording | LVL-3 | b §8 | open |
| B9 | Medium | One account of the blue notes (the harmonic series) is shown as settled fact | SAY-4 | b §8 | open (decision 5 agreed 2026-12-13: TASKS.md) |
| H4 | Medium | The ⓘ popups are the same at every level | LVL-3 | b §10 | open |
| H5 | Medium | Beginner tips point at controls that Beginner hides | INFO-4 | b §10 | open |
| S1 | Medium | The harmonic-series reading of the blues is stated as fact | SAY-4 | b §11 | open (decision 5 agreed 2026-12-13: TASKS.md) |
| S2 | Medium | Tonal distance (TD) is the app's own measure, and the app presents it as what the ear hears | MODEL-5 | b §11 | open (decision 6 agreed 2026-12-13: TASKS.md) |
| S3 | Medium | Coined terms ("the three fundamentals", "kingdoms") are used as if they were theory terms | MODEL-5 | b §11 | open (decision 7 agreed 2026-12-13: TASKS.md) |
| U4 | Medium | Layout at 1440×900: the panel and the neck crowd the map | LAYOUT-1 | b §12 | open |
| U5 | Medium | Keyboard: the map's chords and notes cannot be reached by Tab; some controls take focus with no visible mark | FAM-2 | b §12 | open |
| U6 | Medium | Small marks, against the rule for small controls | FAM-1 | b §12 | open |
| U7 | Medium | The knowledge-base drawer: several rough edges | UXC-3 | b §12 | open |
| U8 | Medium | One concept, several names | UXC-1 | b §12 | open |
| U10 | Medium | Advanced is the longest panel (a median of 3,192 characters against Beginner's 592), though the player who knows the terms needs the least prose | LVL-4 | b §14 | open |
| KB-kingdoms | Medium | `kingdoms.md` (draft): a coined term as its subject | MODEL-5 | b §9 | open (decision 7 agreed 2026-12-13: TASKS.md) |
| KB-layers | Medium | `readingMap.md` is the Beginner's first article and puts lattice vectors, a determinant and a torus in its main body | DEEP-1 | b §9 | open |
| R2 | Medium | Key-story wording for Newton's next errata round (first audit) | SAY-5 | a | open |
| R3 | Medium | Key-story wording for Newton's next errata round (first audit) | SAY-5 | a | open |
| K36 | Low | Smaller items in the chord panel ("I6" for C6; the typing of F♯♯ and E♭♭ was fixed in RR2.4) | THEORY-1, DO-3 | b §4 | open |
| M7 | Low | Smaller items on the map | INFO-5 | b §5 | open |
| N6 | Low | "Plain minor" here is "natural minor" elsewhere (its first half, which scale the degrees count against, fixed in RR2.6) | THEORY-9, UXC-1 | b §6 | open |
| G16 | Low | Smaller items on the neck, and the default string set for triads | VOIC-4, LVL-3 | b §7 | open (decision 10 agreed 2026-12-13: TASKS.md) |
| B11 | Low | A "7th harmonic" tag remains at Beginner in the Blues view | LVL-3 | b §8 | open |
| H10 | Low | Tooltips that are unclear or wrong at their level: the list under "Tooltips" in b §10 ("Back to nothing picked", an empty A7sus4 description, two shapes named in one line, the level switch's tooltips, "lattice" and "comma" at Beginner); split from H9 when its tips were fixed | INFO-5 | b §10 | open |
| U9 | Low | Smaller usability items | UXC-3 | b §12 | open |
| KB-low | Low | Smaller items in eleven articles, 28 articles with no way onward, and `readings` unreachable from the app | KB-5, DEEP-3 | b §9 | open |

## Closed

| ID | Sev | Finding | Requirement | Report | Status |
|---|---|---|---|---|---|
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
