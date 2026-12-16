# Review RR7.1 (fresh, third round), pass A: the tour and Chapters 1, 3 and 4, with their figures and sounds

Date: 2026-12-15 · Branch `key-story`, commit badf7e6 · Read-only review; no code changed.

## Method

**Read first:** CLAUDE.md, docs/MUSICIAN_BRIEF.md, AUDIT.md §1–§2, docs/GOALS.md, docs/BOOK_FORMAT.md. Not read: other
audits, the feedback, batch and nightly logs, ERRATA.md, git log messages, the deleted book.

**Slice:** `src/book/tour-from-a-string.md`, `ch01-one-string.md`, `ch03-many-strings.md`, `ch04-where-the-frets-go.md`,
every sentence, table, exercise and caption at every level; the code of the figures and sounds they name
(`figures/string.ts`, `harmonicRows.ts`, `spectrogram.ts`, `plate.ts`, `platform.ts`, `foldTwos.ts`, `triadFamily.ts`,
`ruler.ts`, `openStrings.ts`, `state.ts`; `modes.ts`, `listen.ts`, `tuning.ts`).

**How each claim was judged.**
- Numbers recomputed in a throwaway script, not taken from the code: every cents value (1200·log₂), every hertz value
  (A4 = 440), every fret and node position on 648 mm, the pluck table (the triangle's sine series), the evenly spaced
  wires, the rule of 18, the open E chord against E1, the beat in Chapter 3's step 3.
- Chords and platforms by hand: lowest-terms ratios, odd parts, the hidden note, the open E and E minor shapes string
  by string (022100, 022000).
- Figures and sounds: the code read, and its pure functions run in a temporary test (`platformOf`, `working`,
  `wireCents`, the ruler's `at`/`settleMm`, the play buttons' programs), then removed. The DOM handlers (what a button
  plays) were read from code, not clicked in a browser.
- Acoustics and history against what I know of the standard sources (Helmholtz, Plomp, Terhardt, Parncutt, Moore,
  Fletcher and Rossing; Mersenne, Sauveur, Seebeck, Stumpf, Rameau, Galilei).

**Not verified.** No source was opened (the sandbox has no network): history and citations are confirmed from memory
only. The figures were not looked at in a browser. `::show` targets were checked only as far as the map's star, its
color choices and the show hook exist. `src/book/plates/` is empty, so Chapter 1's `plate` figure and its caption are
left out by the page (as `plate.ts` intends); its caption was read but there is no picture to judge it against. The
working tree had other agents' uncommitted changes outside this slice (`listen35.ts`, `ids35.ts`, two figures); none
touches what is judged here.

**What holds (recomputed, no finding).** Chapter 1: both harmonic tables, the cents table and its three hertz
examples, the pluck table (all 24 entries), the node table (all nine rows), the worked example, the four chimes and
the low E string's (E, B, E, G♯), the light-touch rule. Chapter 3: 4 : 5 : 6 → 1 : 5 : 3, the two inversions,
10 : 12 : 15 → 5 : 3 : 15 and the hidden F (C for E G B), 8 : 10 : 12 : 15, the open E chord on planks 2 3 4 5 6 8 of
E1, "four of every five" of G's harmonics off the planks, open E minor on 10 15 20 24 30 40 of a C at 8.24 Hz, the
Advanced table (45 : 54 : 64, 27.3¢, 16 : 20 : 25), the fretted-chord table, 0.8 % and 1.8 %, the 3.3-a-second
wobble. Chapter 4: 2^(1/12), 17.817, 6.5 and 13.1 Hz, the cents table, the fret positions, the rule of 18 (98.95¢,
12.5¢, 2.4 mm), the even wires' steps and the octave at 8.9, the fractions table's numbers, 5 + 5 + 5 + 4 + 5 = 24.
The tour: the three chimes, 4 : 5 : 6, the grid's directions, ▲ C E G and ▼ A C E sharing C–E, F A C + C E G + G B D
= the seven notes. Every play button in the slice sounds what its caption says (programs run).

**Result:** 1 High, 5 Medium, 13 Low.

## Findings

### RR3A1 · High · ch04-where-the-frets-go.md: "Halves and quarters are exact" contradicts its own table
**Text.** (Intermediate, *Frets against simple fractions*) "Halves and quarters are exact. Thirds miss by a fiftieth
of a fret. Fifths miss by a seventh of a fret."
**What is wrong.** The quarter point is not exact: the table just above it gives fret 5 at 0.2508 against 1/4, gap
2.0¢. Only the three-quarter point (fret 24) is exact.
**Derivation.** A fret at fraction x leaves 1 − x and gives the ratio 1/(1 − x). At 1/4: 4/3 = 498.0¢ against fret
5's 500¢, 2.0¢ (0.55 mm on 648 mm; Chapter 1's node table says the same, "0.5 mm short of the 5th fret"). At 3/4:
4/1 = 2400¢, exact. At 1/2: 2/1, exact. The exact points are those whose ratio is a power of 2; 1/4 gives a pure
4th, which carries the 5th's 2.0¢.
**Proposed.** "The half and the three-quarter point are exact: they give octaves. The third, the two-thirds and the
quarter miss by a fiftieth of a fret: they give a pure 5th or 4th. The fifth misses by a seventh of a fret: it gives
a pure major 3rd."
**Evidence:** derived. **Breaks:** KB-2

### RR3A2 · Medium · ch03-many-strings.md: the story says the ear hears a major chord at a pitch two octaves under its root
**Text.** (story, *Three notes on planks 4, 5 and 6*) "It hears one thing, and gives it the pitch of the platform's
bottom note, which is the chord's own root, two octaves down."
**What is wrong.** A claim stronger than its evidence, and stronger than the same chapter's Advanced section, which
calls the root-as-virtual-pitch Terhardt's proposal ("Ernst Terhardt proposed…"). Listeners do not report a chord of
three guitar notes as one pitch two octaves below its root; what the research supports is that the chord has a root
(a pitch class, salient in Terhardt's and Parncutt's models) and that harmonically related tones tend to fuse. A low
virtual pitch for 4 : 5 : 6 is established for single complexes of pure tones, not for three string tones. The
chapter's own exercise is rightly careful ("the same note, in whatever octave your voice chose").
**Derivation.** The arithmetic (bottom note = root ÷ 4) is right; the hearing claim is the part that outruns it. A
higher level may add depth but should not have to soften the story.
**Proposed.** "It tends to hear one thing, and the note it hears it on is the platform's bottom note: the chord's own
root. (The bottom plank is that root, two octaves down.)"
**Evidence:** derived; hearing research from memory of Terhardt 1974/1982 and Parncutt 1988. **Breaks:** KB-2

### RR3A3 · Medium · ch03-many-strings.md: "A root is not a naming rule"
**Text.** (story, *What this changes*) "A **root** is not a naming rule. It is the note your ear supplies."
**What is wrong.** Too strong, and the chapter contradicts it three times: for the minor chord the series' bottom
note is F and the root is A ("this book … does not say its root is F"); for the augmented chord "any of its notes can
be taken as the root"; and the diminished chord's series starts on G under B D F. In all three the root a musician
names is settled by the naming rule (the note the 3rds are stacked on, Rameau's sense, which the Intermediate section
gives), not by the ear. For a major chord the two agree; that is the true statement.
**Proposed.** "A **root** is more than a naming rule. In a major chord it is the note your ear supplies."
**Evidence:** derived from the chapter's own tables. **Breaks:** KB-2

### RR3A4 · Medium · ch03 and figures/platform.ts: the platform figure disagrees with the Advanced table for the diminished and augmented chords
**Text.** (Advanced table) "Diminished (B D F) | 5 : 6 : 7 … in the key's own tuning it is 45 : 54 : 64"; "Augmented
(C E G♯) | 16 : 20 : 25 | … four octaves under the root". (Try it, Intermediate) "In the platform figure, set any
chord and guess its bottom note before you press 'find the platform'."
**What is wrong.** The figure reads each distance in frets by one fixed pure ratio (`pureOfFrets`: 6 frets = 45/32,
8 frets = 8/5). Set a diminished triad and it answers planks 160 : 192 : 225 on a bottom note of 1.375 Hz (for
A C E♭); set an augmented triad and it answers 20 : 25 : 32 on an F (for A C♯ F), not 16 : 20 : 25 on the root. So a
reader who checks the table in the figure, as the exercise invites, gets a different chord arithmetic with no word
that it is another reading: the tritone taken as ♯4 where the chord has a ♭5, and the augmented chord's top note
taken as ♭6 (8/5) where the table has ♯5 (25/16).
**Derivation.** 1, 6/5, 45/32 → ×160 → 160 : 192 : 225. 1, 5/4, 8/5 → ×20 → 20 : 25 : 32. The table's 1, 6/5, 64/45
→ 45 : 54 : 64 and 1, 5/4, 25/16 → 16 : 20 : 25. Both sets are legitimate pure readings of the same frets; the page
shows one in the text and the other in the figure.
**Proposed.** Narrow the exercise: "In the platform figure, set a major or a minor chord with any of its notes lowest
(move the notes by frets), and guess its bottom note before you press 'find the platform'." And either let the figure
read 6 frets as 64/45 and 8 frets above a major 3rd as 25/16, or add to the Advanced section: "The platform figure
reads each fret one fixed way (six frets as 45/32, eight as 8/5), so for these two chords it shows another pure
reading than this table's."
**Evidence:** run through `platformOf` (tuning.ts `platform`, `pureOfFrets`). **Breaks:** KB-2

### RR3A5 · Medium · ch03 and figures/foldTwos.ts: the caption says the note that holds the 1 is played; the figure does not play it
**Text.** (caption, fold-twos preset=major) "…each even number halves until it is odd, an octave down each time, and
the note that holds the 1 is named and played."
**What is wrong.** Step 3 ("3 · Find the 1", and the last stage of "All") only redraws: the column is marked "holds
the 1" and the readout says "A holds the 1." No sound is started. Only step 2 sounds (the halvings), a column sounds
when the reader clicks it, and "Hidden note" sounds when there is one.
**Proposed.** Either play the holder at step 3 (one tone, as the caption says), or change the caption's end to
"…and the note that holds the 1 is named. Click any note to hear it."
**Evidence:** read from code (`go(3)` → `draw()`; `all`). **Breaks:** KB-2

### RR3A6 · Medium · ch04 and figures/ruler.ts: a Beginner exercise is answered in cents, which the Beginner has not been given
**Text.** (Try it, no level mark) "**Figure** On the ruler, slide to a third of the string and read how far you are
from fret 7. (A fiftieth of a fret.)" The ruler's readout there says "…165.00 Hz, near E; 2.0¢ above fret 7."
**What is wrong.** The cent is defined only in Intermediate sections (Chapter 1's table note, Chapter 4's *Cents*),
which are folded at Beginner. The story's own figure reads in ¢ at every level, and this unmarked exercise needs the
reader to turn 2.0¢ into "a fiftieth of a fret". A term reaches a level before it is explained.
**Proposed.** Have the readout say it both ways, "0.02 of a fret above fret 7 (2.0¢)", and "0.14 of a fret below
fret 4 (13.7¢)"; or mark the exercise *(Intermediate)* and give the answer as "(2.0¢, a fiftieth of a fret.)".
**Evidence:** run through the ruler's `at(settleMm(…))`; read from code. **Breaks:** KB-2

### RR3A7 · Low · ch03 and figures/triadFamily.ts: "slow beats" are 8.7 and 15 a second
**Text.** (caption) "the 3rd's row slides up a little, and its meeting places open into slow beats."
**What is wrong.** On the frets (220, 277.18, 329.63 Hz) the 3rd's meeting places beat 5·220 − 4·277.18 = 8.7 and
6·277.18 − 5·329.63 = 15.0 times a second; the figure's readout prints them. Chapter 2 calls four or five a second
"a clear wobble". Only the 5th's (0.7 a second) is slow.
**Proposed.** "…and its meeting places open into beats, about 9 and 15 a second."
**Evidence:** derived; read from code. **Breaks:** KB-2

### RR3A8 · Low · ch03: step 3 on the guitar calls two notes an octave apart "also G♯" without saying so
**Text.** "Sound the low E string's chime just short of the 4th fret: a G♯. Against it, play the G string at the 1st
fret, also G♯. You hear a wobble about three times a second."
**What is wrong.** The chime is G♯4 (5 × 82.41 = 412.03 Hz); the fretted note is G♯3 (207.65 Hz). The wobble is
between the chime and the fretted note's harmonic 2 (415.30 Hz): 3.3 a second, as stated. A reader expecting a unison
(as in Chapter 2's pair) may think they have the wrong note.
**Proposed.** "…play the G string at the 1st fret: the G♯ an octave lower, whose harmonic 2 sits beside the chime."
**Evidence:** derived. **Breaks:** KB-2

### RR3A9 · Low · ch03: "The standard name is virtual pitch"
**Text.** "The standard name is **virtual pitch**; you will also meet 'the missing fundamental'."
**What is wrong.** Virtual pitch is Terhardt's term and one of several in standard use (residue pitch, periodicity
pitch, low pitch). Convention should be called convention.
**Proposed.** "A standard name is **virtual pitch**; you will also meet 'the missing fundamental' and 'residue
pitch'."
**Evidence:** from memory of the literature. **Breaks:** KB-2

### RR3A10 · Low (unsure) · ch03: Stumpf's fusion defined as fit to one series
**Text.** "This is **fusion** (the word is Carl Stumpf's, from 1890): tones that fit one series tend to be heard as
one sound."
**What is wrong.** Stumpf's *Verschmelzung* is the tendency of two simultaneous tones to be heard as one, graded by
interval (octave most, then 5th, 4th, 3rds and 6ths). The definition by fit to a harmonic series is the later one
(harmonicity as a grouping cue). The sentence reads as if the 1890 word came with the modern definition. Unsure
because the attribution of the word itself is right and no source was opened.
**Proposed.** "This is **fusion**: tones that fit one series tend to be heard as one sound. (The word is Carl
Stumpf's, 1890, for two tones heard as one.)"
**Evidence:** from memory. **Breaks:** KB-2

### RR3A11 · Low · ch03: an unlabeled rule in the Advanced section
**Text.** "The further up its series a chord sits, the more holes its platform has and the less firmly it fuses."
**What is wrong.** The first half is arithmetic; the second is this book's model, stated as a finding and with no
label. Taken literally it ranks the 5 : 6 : 7 diminished chord as more fused than the minor chord (10 : 12 : 15),
which no listening result is cited for.
**Proposed.** "The further up its series a chord sits, the more holes its platform has; on this book's reading, the
less firmly it should fuse."
**Evidence:** derived. **Breaks:** KB-2

### RR3A12 · Low · ch03: a key term the chapter never uses
**Text.** Front matter `terms: [… harmonicity]`.
**What is wrong.** "Harmonicity" appears nowhere in the chapter's text, yet the chapter is where it is "taught"
(BOOK_FORMAT: the first chapter that lists a term). It will stand in Key terms with nothing behind it.
**Proposed.** Drop it from `terms`, or add to the fusion paragraph: "How well a set of tones fits one series is its
**harmonicity**."
**Evidence:** read from the file. **Breaks:** KB-2

### RR3A13 · Low · ch01 and figures/string.ts: bars "drop to nothing" only at an exact point the drag cannot find
**Text.** "Pluck the string exactly at the middle and bars 2, 4, 6 and 8 drop to nothing." Also Try it: "find a place
to pluck that makes bar 3 vanish"; "say which bars will be missing. (4 and 8.)"
**What is wrong.** The pluck point follows the pointer with no settling (the light touch settles on nodes, the pluck
does not), so a reader lands near the middle, not on it: at 0.49 of the length bar 2 is 1.6 % of bar 1, a sliver, and
the fingerprint figure draws any non-zero bar at least 1.5 px tall. The physics in the text is right; the figure
shows "almost nothing".
**Proposed.** Let the pluck point settle on a node within the same tolerance the touch uses; or write "drop to
almost nothing" and "all but vanish".
**Evidence:** read from code (`grab` handler; `harmonicRows` minimum height). **Breaks:** KB-2

### RR3A14 · Low · ch01: the spectrogram's axis is frequency, called pitch
**Text.** (caption) "Time runs left to right and pitch runs upward; each harmonic is one level line…"
**What is wrong.** The figure just above is "a line of pitch" (marked in frets, the bars crowding as they climb);
this one is linear in hertz (0 to 1000 Hz), which is why its lines are evenly spaced, as the plate's caption says
("the ladder of evenly spaced lines"). Two different axes under one word.
**Proposed.** "Time runs left to right and frequency, swings a second, runs upward; the harmonics are evenly spaced
lines, 110 apart, brighter where they are stronger."
**Evidence:** read from code (`FMAX = 1000`, linear). **Breaks:** KB-2

### RR3A15 · Low · ch04: "each to within half a millimeter"
**Text.** (story) "A third of the way along is the 7th fret, and a quarter of the way is the 5th, each to within half
a millimeter."
**What is wrong.** On 648 mm the third is 0.49 mm from fret 7 and the quarter 0.55 mm from fret 5.
**Proposed.** "…each to about half a millimeter." (Chapter 1 already says "within about half a millimeter".)
**Evidence:** derived. **Breaks:** KB-2

### RR3A16 · Low (unsure) · ch04: "a millimeter or two" of compensation
**Text.** "So the saddle is set a millimeter or two further back than the formula says, more for the thick strings."
Try it: "(A millimeter or two: the compensation.)"
**What is wrong.** A millimeter or two is typical at the treble side; on the low E of a steel-string or electric
guitar it is commonly 4 to 6 mm. A reader measuring along the low E, the natural string to measure, finds more.
Unsure of exact typical figures; none was checked today.
**Proposed.** "…a few millimeters further back than the formula says, least for the high E and most for the low E."
and "(A few millimeters: the compensation.)"; in *Now on your guitar*: "give or take a few millimeters at the saddle."
**Evidence:** playing practice, from memory. **Breaks:** KB-2

### RR3A17 · Low · ch04: `needs` leaves out Chapter 2, and the rule of 18 is "rounded"
**Text.** `needs: [ch01]`; (Intermediate) "the 'hair' and the 'wobble' you heard in Chapter 2"; (math) "Instrument
makers long rounded this to 1/18".
**What is wrong.** The Intermediate section leans on Chapter 2, which "You'll need" does not list. And makers did not
round 17.817: the rule of 18 was the working rule before the twelfth root of 2 was a maker's tool (Galilei chose
18 : 17 as a simple ratio).
**Proposed.** `needs: [ch01, ch02]`; "Instrument makers long used 1/18 instead (the 'rule of 18')".
**Evidence:** read from the file; history from memory. **Breaks:** KB-2

### RR3A18 · Low · tour-from-a-string.md: "Nobody had to choose it"
**Text.** "That is the C major scale. Nobody had to choose it. It is what three neighboring chords hold."
**What is wrong.** A flourish stronger than the derivation: the scale follows once three neighboring major chords
are chosen, which is a choice (and historically the scale is older than the chords). The derivation itself is
standard and correct.
**Proposed.** "That is the C major scale. It did not have to be chosen note by note: it is what three neighboring
chords hold."
**Evidence:** derived. **Breaks:** KB-2

### RR3A19 · Low · ch03: the "low E" and the "bottom note" of the chord-with-root button
**Text.** Button: "Hear each chord with its platform's bottom note"; caption: "E major, then E major with a low E
added underneath…"
**What is wrong.** The sound adds E2 (82.41 Hz) under E3 G♯3 B3, and C3 under E minor: octaves of the bottom notes
(E1; a C four octaves lower still), not the bottom notes themselves. Harmless by octave equivalence, but the label
is not literally what plays.
**Proposed.** Button: "Hear each chord with its platform's note underneath".
**Evidence:** run through `program('chord-with-root')`. **Breaks:** KB-2

## The verify notes

- **ch03, "Schouten's 'residue' (1940) and Bregman's Auditory Scene Analysis (1990; harmonicity as a cue for
  grouping) … not printed":** confirmed from memory (Schouten's residue papers are 1938–1940; Bregman 1990 treats
  harmonicity as a grouping cue). Neither is printed, so nothing rests on it; no source opened.
- **ch03, "the ear's difference tones are the right name for the 'separate effect'":** confirmed as standard
  (combination tones; the difference tone f₂ − f₁, and the stronger cubic tone 2f₁ − f₂ at ordinary levels). For
  planks 4, 5, 6 the cubic tones are 3, 4 and 2: planks too, so the sentence holds either way. That the pitch does not
  depend on them is also standard (masking the difference tone leaves the pitch). No source opened.
- **ch04, "the phrase 'rule of 18' as the makers' name":** confirmed from memory: it is the usual luthiers' name
  ("rule of 18", today often "rule of 17.817"). No source opened.
- **ch01, sources note (not tagged verify): the stiff-string formula "cited from memory":** confirmed:
  fₙ = n·f₁·√(1 + B·n²) is the standard form (Fletcher and Rossing, ch. 2). No value of B is printed.
- **History printed in the slice** (Mersenne 1636; Sauveur 1701, *sons harmoniques* and *nœuds*; Helmholtz 1863;
  Seebeck 1841; Stumpf 1890; Rameau 1722; Terhardt 1974, 1982; Parncutt 1988; Moore, Glasberg and Peters 1986, 1 % to
  3 %; Galilei, 18 : 17, 1580s): each agrees with what I know; none could be re-opened today. See RR3A10 for the one
  wording doubt.
