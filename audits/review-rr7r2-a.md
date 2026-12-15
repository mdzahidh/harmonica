# Review RR7.1 (fresh, second round), pass A: knowledge base, avoidNote to intervals

Date: 2026-12-15 · Branch `key-story`, commit 60deeb9 · Read-only review; no code changed.

## Method

**Read first:** `docs/MUSICIAN_BRIEF.md`, `AGENTS.md` (*Your role*), `docs/GOALS.md`, CLAUDE.md (*Your role*, *What
counts as correct*), `AUDIT.md` §1 and §2, and the decisions table of `docs/TASKS.md` (1 to 26). Not read: `audits/`
(other than this file), the feedback, batch and nightly logs, `ERRATA.md`, git log messages.

**Slice:** the 27 articles `src/kb/avoidNote.md` … `src/kb/intervals.md`, every sentence, table, example and number,
and the live widget one of them embeds (`{{bluesBasics}}`, drawn by `renderBluesBasics` in `src/view/bluesPanel.ts`).

**How each claim was judged:** by derivation, never from the app's comments or tests.
- Pitch classes and letter spelling worked out by hand for every chord, scale and voice move named.
- Every ratio, lattice step (a, b) = 3ᵃ·5ᵇ and cent value recomputed (1200·log₂).
- Fingerings and box ranges laid out on the neck string by string.
- Function, cadence and chord-scale statements held against common-practice and jazz chord-scale teaching; history
  against the published sources.
- Where an article describes what the app does (what typing a chord gives, the half-step list, the blues spellings in
  the 12 roots), the app's own pure functions were run (`readChord`, `latticeOf`, `halfSteps`, `blues`,
  `intervalNote`) from a script outside the repo. Each finding says which evidence it rests on.

**Not verified** (they need the running page, which this pass may not open): the purely visual statements, such as
"the straight red fence on the right", "ringed blue", "outlined, with numerals" (circle, color, bluesBasics).

**Drafts:** `bluesGreats`, `bluesLeads` and `harmonicsChords` are `draft: true`. `src/view/kbData.ts` builds
`ARTICLES` from the non-drafts only, and nothing in `src/kb` or `src/view` links to these three. Hidden, as decision
13 asks; skipped.

**Result:** no High finding. 4 Medium, 8 Low.

## Findings

### RR2A1 · Medium · `bluesMoves.md`: the V7 → I7 row leaves the guide tones

**Text.** Table, last row: "E7 → A7 | 12 → 1 | G♯ → A, D → C♯ | the dominant resolution", under the column
"Guide tones". The intro says: "These two notes are the **guide tones** [3 and ♭7] … from one chord to the next they
move by the smallest steps. Played alone, they make the whole progression audible."

**What is wrong.** A7's guide tones are C♯ and G. The row lands on A and C♯, the root and the 3rd. A reader who
plays the column alone, as the intro invites, hears a plain A major third in bar 1, with no tritone and no ♭7, and
then cannot start the next row (A7 → D7 begins "G → F♯", a G that never arrived). The same root motion a 5th down is
treated two ways in one table: in A7 → D7 the 3rd falls to the ♭7 (C♯ → C), in E7 → A7 it rises to the root.

**Derivation.** E7 = E G♯ B D, guide tones G♯ and D. A7 = A C♯ E G, guide tones C♯ and G. Smallest motion onto
A7's guide tones: G♯ → G (−1) and D → C♯ (−1), the standard guide-tone line between dominant 7ths a 5th apart (3
becomes ♭7, ♭7 becomes 3). G♯ → A is the leading-tone resolution into a triad, which the prose below the table
already describes correctly.

**Proposed.** The row reads "G♯ → G, D → C♯", and the paragraph keeps both facts in the other order: "The guide
tones each fall a half step, as in I7 → IV7. In the textbook resolution to a plain triad the leading tone G♯ rises
to A instead; blues players do either." The app's own V → I move (`src/view/bluesMoves.ts`, outside this slice)
makes the same choice and should follow.

**Evidence:** derived. **Breaks:** BLUES-4, KB-2.

### RR2A2 · Medium · `chordText.md`: "if they spell a chord in any inversion it is named" does not hold for the symmetric chords

**Text.** "Or list the notes from the bottom … If they spell a chord in any inversion it is named (E G C is C/E);
otherwise the first note is the root."

**What is wrong.** For augmented triads and diminished 7ths the app takes the first note as the root even when the
letters spell an inversion of another chord, and then shows a name and a formula that contradict each other. Run
through `readChord`:

| Typed | App's name | App's formula | By letter |
|---|---|---|---|
| D F A♭ B | D°7 | 1 ♭3 ♭5 **6** | B°7 (B D F A♭), first inversion: B°7/D |
| C E♭ G♭ A | C°7 | 1 ♭3 ♭5 **6** | A°7/C |
| E G♯ C | E+ | 1 3 **♭6** | C+ (C E G♯), first inversion: C+/E |
| C E A♭ | C+ | 1 3 **♭6** | A♭+/C |

**Derivation.** A diminished 7th is 1 ♭3 ♭5 𝄫7 (a diminished 7th above the root, D–C♭); D–B is a major 6th. An
augmented triad is 1 3 ♯5 (E–B♯); E–C is a minor 6th. The app writes the formula right for the same chords typed
in root-position spelling (B D F A♭ gives 1 ♭3 ♭5 𝄫7). So "°7" beside "6", and "+" beside "♭6", is a spelling the
app's own rule (SPELL-1, by letter and interval) says is another chord.

**Proposed.** Either follow the article's rule (name the chord the letters spell: B°7/D, C+/E), or keep the bass
name, which is what guitarists say for these chords, and state it: "A diminished 7th or an augmented triad is
named from its lowest note, whatever its spelling: every note of it can be the root", with the formula then
written as that chord's (𝄫7, ♯5) or the respelling said. Either way the name and the formula must agree.

**Evidence:** run through the app's function. **Breaks:** SPELL-1, KB-2.

### RR2A3 · Medium · `fit.md`: the fit count is called the form's tension and release

**Text.** "Count the fits: 3 of 5 on I, 4 of 5 on IV (the smoothest), 2 of 5 on V (the most tense), then back. That
count is the 12-bar's tension and release."

**What is wrong.** The counts are right (below). The last sentence turns the app's own count into the standard
account of the form, and it says something standard harmony does not: that IV is more at rest than home. Tension
and release in a 12-bar are harmonic: I is rest, IV the move away, V the tension, in every account. The count agrees
on V and disagrees on I against IV.

**Derivation.** A minor pentatonic A C D E G against harmonics 1 3 5 7 9 of each root. A7: A E C♯ G B, holds A E G,
3. D7: D A F♯ C E, holds D A C E, 4. E7: E B G♯ D F♯, holds E D, 2. The count measures how many notes of one
scale are chord tones or 9ths, a fact about the scale, not about the chords' functions.

**Proposed.** "Count the fits: 3 of 5 on I, 4 of 5 on IV, 2 of 5 on V. The lead has the most safe notes over IV
and the fewest over V, which is one reason the V bars sound the most tense." Drop "the smoothest" and "That count
is …".

**Evidence:** derived. **Breaks:** MODEL-5, SAY-4.

### RR2A4 · Medium · `closeTriads.md`: a five-fret diminished triad "does not fit a hand"

**Text.** "a diminished triad in root position does not fit a hand on the two lowest sets (B° there spans five
frets, B–D–F at 7–5–3), so it is drawn on the upper two only."

**What is wrong.** The geometry is right; the claim about the hand is not. B–D–F at 7–5–3 is three notes on three
strings over five frets, fingers 4–2–1 (or 4–3–1): a stretch, and one players make. On the A D G set the same
shape is at 14–12–10, where five frets are narrower than frets 1 to 5. `boxes.md` in the same knowledge base asks
exactly that span of the hand as routine ("Three of the five boxes need a one-fret stretch … and span five frets").
The shape is in the usual close-triad tables. I rate it Medium and not High because I cannot show the shape is
*commonly* played on the low sets; a professional guitarist may still read its absence as a standard shape refused
(VOIC-4 says every inversion on every string set).

**Derivation.** 6th string fret 7 = B, 5th string fret 5 = D, 4th string fret 3 = F: frets 3 to 7. 5th string 14 = B,
4th string 12 = D, 3rd string 10 = F: frets 10 to 14. On the upper sets: 4th 9, 3rd 7, 2nd 6 (four frets) and 3rd 4,
2nd 3, 1st 1 (four frets), as the article says.

**Proposed.** Draw it, or say only what is true: "a diminished triad in root position is a five-fret stretch on the
two lowest sets (B–D–F at 7–5–3), so the app draws it on the upper two only". Whether to draw it is a teaching
judgment for Zahid.

**Evidence:** derived on the neck; the app's behavior taken from the article. **Breaks:** KB-2 (VOIC-4 if drawn).

### RR2A5 · Low · `halfSteps.md`: a triad seems to have only two half-step moves

**Text.** "For a major or minor triad these are two of the map's one-step moves: P (C → Cm …) and L (C → Em …)."

**What is wrong.** It reads as "a triad's half-step moves are P and L". C has five by the article's own definition
and list (and by `halfSteps`): Cm (P), Em (L), Csus4 (E → F), C+ (G → G♯, the line cliché) and C♯° (rare).

**Proposed.** "For a major or minor triad two of them are the map's one-step moves: P … and L …. The others leave
the triads: Csus4, C+."

**Evidence:** run through the app's function. **Breaks:** KB-2.

### RR2A6 · Low · `bends.md`: the examples name notes and no key

**Text.** "The staples over the I chord are 4 → 5 (D up to E), ♭7 → 1 (G up to A) and the ♭3 curl (C toward C♯)."
Later: "♭6 → 6 in A".

**What is wrong.** The notes are right for a blues in A, which the first paragraph never says. Opened from a blues
in another root, D → E as "4 → 5" is false of what is on screen.

**Proposed.** "In A, the staples over the I chord are …".

**Evidence:** derived. **Breaks:** KB-2.

### RR2A7 · Low · `bluesScale.md`: "The numbers count letters from the root on A major"

**Text.** Last sentence of the article.

**What is wrong.** The sentence does not parse, and it is the one that explains the count the whole app uses
(decision 26).

**Proposed.** "The numbers are counted against the A major scale: its 3 is C♯, so C, a half step lower, is ♭3
(a minor 3rd above A)."

**Breaks:** KB-2 (clarity).

### RR2A8 · Low · `avoidNote.md`: a repeated clause, and one school's rule given as the rule

**Text.** "…and cancels what the chord is: C over G (G B D) sits a half step above B, the 3rd, and blurs what the
chord is." Summary: "An avoid note is a scale note a half step above a chord tone…".

**What is wrong.** (a) "cancels what the chord is … blurs what the chord is" says one thing twice in one sentence.
(b) The half-step rule is the commonest statement and is what the app applies. The Berklee lists also give the 6
(13) over a minor 7th acting as ii (B over Dm7, a tritone against the ♭3), which is not a half step above
anything. Saying less is fine; calling the rule the usual one would make it exact.

**Proposed.** (a) "Held over the chord it rubs against that tone (a minor 9th): C over G (G B D) sits a half step
above B, the 3rd, and blurs the chord." (b) "the usual rule" in the summary, or one line: "Some teaching also
avoids the 13 over a ii chord (B over Dm7)."

**Breaks:** SAY-4.

### RR2A9 · Low · `chromatic.md`: C → B into A♭m, and "three P–L steps"

**Text.** "C → A♭m: no note kept, yet every voice moves only a half step (C → B, E → E♭, G → A♭). It lies three
P–L steps away on the map".

**What is wrong.** A♭m is A♭ C♭ E♭: the voice moves C → C♭, written B only by enharmonic change. "Three P–L steps"
can be read as three pairs (six moves); it is three moves, P, L, P (C → Cm → A♭ → A♭m).

**Proposed.** "(C → C♭, E → E♭, G → A♭)" and "three steps away on the map (P, L, P)".

**Evidence:** derived. **Breaks:** SPELL-1.

### RR2A10 · Low · `bluesChords.md`: the closing rule of thumb

**Text.** "the more of them it shares with the minor pentatonic, the more the lead sounds at home over it."

**What is wrong.** An unhedged rule that the article's own table contradicts. B♭7 (B♭ D F A♭) shares one note with
A minor pentatonic, yet the pentatonic sits well over it (C the 9, D the 3, E the ♯11, G the 13; only A rubs).
What matters is whether the other notes are tensions or rubs, not the count shared.

**Proposed.** Drop the sentence, or: "Its notes can still be read against the two pentatonics."

**Evidence:** derived. **Breaks:** KB-2.

### RR2A11 · Low · `color.md`, `halfSteps.md`: voice-leading distance as distance for the hand

**Text.** color: "by voice-leading distance to see what is close under the fingers". halfSteps: "The other notes
stay where they are, so the hand barely moves".

**What is wrong.** VL counts half steps between pitch classes, voice by voice. It is not a measure on the
fretboard: open C to Cm is VL 1 and a change of the whole grip.

**Proposed.** "to see which chords are a small move of the voices away"; "so the change is as smooth as it can
be".

**Breaks:** MODEL-5.

### RR2A12 · Low · `cents.md`: the audibility figures have no source

**Text.** "In a held chord, most listeners hear a difference of about 5 to 10¢; in a melody, rather more."

**What is wrong.** Nothing shown wrong, but a psychoacoustic number is stated as fact. In a held chord, mistuning
is heard through beats, well under 5¢ for a 5th (the 2¢ of the tempered 5th beats slowly but audibly on a clean
tone); figures near 5 to 10¢ are usually quoted for successive tones. The next sentence (14¢ audible as beating,
31¢ plain) is sound and is all the article needs.

**Proposed.** "A few cents are heard as slow beating in a held chord; in a melody the ear forgives more (roughly
5 to 10¢, by the usual figures)." Or drop the first sentence.

**Breaks:** DEEP-2, SAY-4.

### Outside the slice, noted while reading

- `docs/REQUIREMENTS.md` THEORY-1 still says "classical minor-key numerals (III, VI, VII …)", which decision 26
  replaced (♭III ♭VI ♭VII). The articles in this slice follow decision 26 throughout (`function.md`,
  `bluesChords.md`).

## Checked and sound

- **avoidNote:** 16/15 = 111.7¢ and (−1, −1); the minor 9th 32/15 = 1311.7¢; 15/8 as the half step below; the ♭9
  and ♭13 on a dominant; the 11 as its avoid note; the cadential six-four C/G → G → C with C → B and E → D.
- **bends:** full and half bend; the 6 to 7/4 bend of 68.8¢; 5/4 13.7¢ under and 3/2 2.0¢ over the fret; F → F♯ as
  ♭6 → 6 in A and ♭3 → 3 of D7.
- **blue3:** 7/6 = 266.9¢ and its reading as D's 7th harmonic; 6/5 = 315.6¢; 11/9 = 347.4¢; 5/4 = 386.3¢; a pitch
  area with no ratio printed as its edge (decision 5).
- **bluesBasics widget:** D → A → E as a chain of 3rd harmonics; the table 4 5 6 7 with 0, −14, +2, −31¢; 9/5 as
  the dotted stand-in; the minor pentatonic as three roots and three ♭7s, with none of the 3rds and not V's 5th; the
  major pentatonic's 3rds of I and IV, every 5th, no ♭7; the 3 rubbing over IV; the B.B. King 2 → 3 bend. Spelling
  through `blues` and `intervalNote` in the 12 roots the app offers (C, C♯, D, E♭, E, F, F♯, G, A♭, A, B♭, B): every
  chord by letter (C♯: G♯ B♯ D♯ F♯), the ♭5 by the rule the blues scale article states.
- **bluesChords:** all ten rows, numerals and chords in A, and the bar each is placed in.
- **bluesMoves:** the first four rows, the bars, the plagal 4 → 3, the retrogression, the quick change.
- **bluesScale:** 1 ♭3 4 ♭5 5 ♭7; the ♭5 spelling rule and its three examples (E in B♭, B in F, A in E♭, each a ♯4
  by letter and said to be a convention); 21/16 = 470.8¢ against 4/3 = 498.0¢; decision 5's hedge.
- **bluesSubs:** all five, including the shared tritone of B♭7 and E7 and F7's four half steps onto E7.
- **boxes:** C major's five ranges laid out string by string (C 0–3, A 2–6, G 4–8, E 7–10, D 9–13); the A, G and D
  boxes as the five-fret ones; A minor's box 1 at 4–8; G as a D shape at 4–8 and a C shape at 7–10; the root strings
  of each shape; the numbering called a convention.
- **cents:** every row of the table; 702 + 498 = 1200.
- **chordScale:** D Dorian and D Phrygian; E Phrygian dominant; A Mixolydian ♭13; B♭ Lydian and Lydian dominant
  (decision 8); E♭ Lydian and G Dorian, A♭ Lydian, Fm, Cm (decision 16); the other convention stated as one;
  Lydian dominant on a tritone substitute.
- **chordText:** every symbol form listed parses to the notes it should (59 inputs run); C13 without the 11, Cm13
  with it; all 15 interval ratios and lattice steps, by hand and through `latticeOf`; the diesis 128/125 = 41.1¢.
- **chromatic:** nine one-note and eleven no-note neighbors (counted); the four chromatic mediants and their
  two-step paths; the slide; the hexatonic pole's three half steps; the Neapolitan's two tendency tones; the German
  sixth, its parallel 5ths and the six-four that avoids them.
- **circle:** the key's seven notes as neighbors with F and B opposite; a + 4b; both commas; the 2¢ narrowing; the
  collinearity condition 1/R_out + 1/R_in = 2·cos 15°/R (derived from the polar equation of a line).
- **closeTriads:** the four string sets, the inversions, the fret positions, Am7 = Am + C.
- **color:** TD called the app's own, the figure labeled TD₁₂ (decision 17), bands at 5.5 and 7.5, no dots up to
  VL 2.
- **comma:** 81/64 against 80/64; ii's D at 10/9; vii°'s F at 27/20, a comma above 4/3; the Pythagorean comma.
- **fit:** the rule labeled as the app's; the three counts; 19/16 = 297.5¢; the 6 as a color tone that never falls
  on the pentatonic over I, IV, V.
- **function:** the three functions in major and minor in the one count (decision 26); ♭VII per decisions 4 and
  22; vi and iii said to be filed by convention; Riemann credited; tonic, predominant, dominant given as the other
  school.
- **fundamentals, harmonic7, harmonics:** 440/550/660/770 Hz; 16/9 = 996.1¢ at (−2, 0) and 9/5 = 1017.6¢ at
  (2, −1), 27¢ and 49¢ above 7/4; fundamental against overtone numbering; "fundamental" used only for harmonic 1
  (decision 7).
- **halfSteps:** G7's seven moves, each chord spelled; the line clichés and their two songs; °7 as a rootless
  7♭9 and the four dominants it reaches; Dm7 → F7 as F6 → F7; Douthett and Steinbach, and Childs (both 1998).
- **intervals:** the table, the ♭/m and ♭/d pairing.
