# The book inside Tonnetz: outline

**Status:** proposal for Zahid (feedback F30, task RR6.17). Outline only; no chapter is written yet.
**Written:** 2026-12-15, in the musician's and the narrator's role (docs/MUSICIAN_BRIEF.md).

**What it proposes, in short.** Nineteen short chapters in five parts, plus three one-page breakouts. Part I is
new and is the foundation Zahid asked for: from one vibrating string to the map. Parts II to V retell what the
articles already hold (a key, moving between chords, the neck, the blues) as chapters that lean on Part I.
Seven new interactive figures, all in Part I; everything after it reuses drawings the app already makes.
The sample chapter is Chapter 1.

**Decided since the first draft (Zahid, 2026-12-15): the book's figures make sound,** synthesized in the browser,
for illustration in the book. So sound is planned as a first-class part of each figure (what is heard is listed
with each chapter, and the rules are in section 5). Every sound is started by the reader, never by the page, and
is quiet by default. The second open question (spectrograms computed or recorded) is still open; where it
matters is in section 4.

**Conventions used below.**
- Cents are given as *pure minus fret*: the 5th is **+2.0¢** (the pure 5th is above its fret), the major 3rd
  **−13.7¢** (under its fret). Every number in this outline was recomputed from the ratios; the derivations are
  with each chapter so a reviewer can check them.
- Notes and chords are counted one way (decision 26): 1 ♭3 4 5 ♭7, and i ii° ♭III iv v ♭VI ♭VII in minor.
- "The app's own" marks the measures that are this app's model and not textbook theory: TD, TD₁₂, VL, the bands.
- **Heard** lists what a chapter's figures sound when the reader presses play. Each is also drawn, so a chapter
  read with the sound off loses nothing it claims.
- Open strings at A4 = 440 Hz (the usual convention): E2 82.41, A2 110.00, D3 146.83, G3 196.00, B3 246.94,
  E4 329.63 Hz.
- History (names, dates) is listed as *to verify against a standard source before the chapter is written*
  (requirement DEEP-3). Nothing historical in this outline is yet checked to that standard.

---

## 1. The voice, and the shape of a chapter

The book speaks as a teacher sitting beside a player who has a guitar on their knee and the app open: second
person, present tense, short sentences, one idea to a paragraph, and nothing claimed that the reader cannot
see on the figure or hear on their own instrument a moment later. It starts from what a player has already
noticed (the chime over the 12th fret, the G string that is never quite in tune, the chord that sounds like
home) and gives the reason for it, plainly first; an image or a turn of phrase may follow a true plain
sentence and never stands in for it. A term arrives when it is needed, standard name first, in bold once, and is
then simply used. Numbers are few in the story and complete in the layer under it. Where there are two schools,
the book gives the commonest and says it is a convention; where an explanation is one account among several
(why a chord sounds settled), it says "one reason".

**Every chapter has the same six movements,** short enough to read in five to eight minutes:

1. **The question.** One thing a player would really ask, in their words. It is the chapter's first line.
2. **See it.** The idea on one figure, which the reader works where working it teaches more than looking.
3. **Try it on your guitar.** One experiment, two minutes, no equipment. It is the proof: the book never asks
   to be believed.
4. **Why it matters.** What this changes in what you play or hear: a chord, a habit, a mistake explained.
5. **In the app.** One button, "Show me on the map" (or the neck, or the blues): it closes the book on the app
   in exactly the state the chapter was describing. The book points into the instrument; it does not replace
   it (goal G2, learning by doing).
6. **Where next.** One sentence that makes the next chapter's question feel necessary.

**How the levels are served: one story, two layers under it.** There is one narrative, written so that every
sentence is true and a Beginner can read all of it (the premise, G8 and DEEP-5: meaning is for everyone).
Under it sit two folded layers, the same in every chapter:

- **A closer look** (the standard terms, the ratios, the table): open by default at Intermediate and Advanced.
- **The math** (the derivation, the proof, the edge cases, the sources): open by default at Advanced.

The level switch only decides what is open when the page loads; a Beginner can open either with one click, and
nothing is hidden from anyone. A higher level only adds. There are no level-specific rewrites of a sentence and
no text that bridges two levels, so the book cannot drift into saying two things (decision 26). Advanced readers
also get the chapter's one-line summary at its head, so a professional can see at a glance what a chapter holds
and skip it. This is requirement DEEP-1 (layers; a reader can stop after any one and has been told nothing
false) made into a page shape.

**Examples follow the reader.** Figures are drawn for the key on screen, C major as the fallback (for a minor
key, Part I builds on the relative major's tonic, as *Key basics* does today). The guitar experiments of Part I
are the exception and say so: they use the open strings, because that is where a string rings free. The blues
chapters follow the blues root on screen, with A as the fallback (the key the blues articles use now).

---

## 2. The parts and chapters, in reading order

| Part | Chapters | What it is | For the reviewer's release |
|---|---|---|---|
| **I. Why notes agree** | 1–7 | New: string → harmonics → two notes → frets → intervals → 12-TET → the grid → the map | **Core. All seven.** |
| **II. A key** | 8–10, breakout A | Retold from *Key basics* and its articles | **Core:** 8 and 9. Then 10. |
| **III. Moving between chords** | 11–13, breakout B | Retold from the moves articles | Second wave |
| **IV. The neck** | 14–16 | Retold from the neck articles | Second wave (16 can come later) |
| **V. The blues** | 17–19 | Retold from the blues articles | Second wave (19 can come later) |

A chapter not yet finished is a draft and is hidden (decision 13); the articles it would absorb stay as they are
until it is. So the book can go out at any size from nine chapters up without a dead link.

---

### Part I · Why notes agree

*The foundation. One string, then two, then twelve frets, then the endless grid, then the window onto it that
is this app's map. Seven chapters, each resting on the one before.*

#### Chapter 1 · One string, many notes

**The question.** "When I touch the string over the 12th fret and it chimes, where does that note come from?
I only plucked one string."

**The arc.**
1. A plucked string does not make one note. It swings as a whole, and at the same moment in halves, in thirds,
   in quarters: every way that keeps both ends still.
2. Each of those ways sings its own pitch: 2, 3, 4, 5 … times the frequency of the whole. These are the
   **harmonics**; the lowest, harmonic 1, is the **fundamental**, and it is the note you name.
3. The ear fuses them into one tone. Their mix is the tone's color (**timbre**): pluck near the bridge and the
   high ones grow; pluck over the 12th fret and every even one vanishes.
4. A light touch at the right place silences every way of swinging that moves there, and leaves the ones that
   were already still at that point. That is the chime: you did not add a note, you removed the others.
5. Read off the first six: root, octave, a 5th above that, the next octave, a major 3rd, a 5th again. A major
   chord, inside one string. (The reader is left holding that; Chapter 2 opens it.)

**Figures.**
- **1a · The string (interactive; the book's flagship).** A string drawn end to end. The reader drags to pluck
  it anywhere and lets go: it moves as a real plucked string does and dies away in a few seconds. Beside it,
  the same motion taken apart into its first eight harmonics, each a small string of its own with a bar for its
  strength. The reader can switch any harmonic off and on, and can rest a "finger" lightly anywhere along the
  string to see which ones survive. *Why interactive:* the whole idea is that one motion is many at once, and
  that cannot be seen in a still; dragging the pluck point and watching the even bars drop to zero at the
  middle is the lesson. It moves only when plucked, and stops (goal G10's rule on motion; it is also the
  physics).
- **1b · The note's fingerprint (interactive, driven by 1a).** The same eight strengths as a row of bars on a
  pitch line, named by note for the root on screen: the first sight of a **spectrum**. With open question 2
  (below) answered "computed", this figure also draws the spectrum over time as the note decays; with
  "recorded", one real spectrogram plate sits beside it, labeled as a recording.

**Heard.** The pluck itself, with the color changing as the pluck point moves. Then the tone built up: harmonic
1 alone (a plain, flute-like hum), then 2, 3, 4 … added one by one, until at about eight the hum has become a
string. Any one harmonic alone, to hear that the chime at the 7th fret really was inside the note. The light
touch: the full note, then what is left.

**Try it on your guitar.** On the A string: touch lightly, directly over the 12th fret wire, pluck, lift: the
octave (harmonic 2). Over the 7th fret: an octave and a 5th (harmonic 3, E). Over the 5th: two octaves
(harmonic 4). Now the hard one: just on the nut side of the 4th fret: two octaves and a major 3rd (harmonic 5,
C♯). Then pluck the open string normally at the 12th fret, and again an inch from the bridge, and hear the
color change.

**Why it matters.** Every note you have ever played was already a chord of sorts. The rest of the book is what
follows from that.

**Absorbs / links.** Absorbs `harmonics` (which stays as the look-up entry). Links `cents`.

**Levels.** *Story:* the five beats above, no ratios. *A closer look:* the table of harmonics 1–8 over the root
on screen (note, interval, ratio); "harmonic" against "overtone" (the first overtone is harmonic 2); the warning
the app already gives, harmonic 3 is the scale's 5th and harmonic 5 its 3rd. *The math:* the modes of an ideal
string; strengths for a pluck at a point; where each node lies in frets; real strings.

**Key facts and derivations.**
- Ideal string of length L fixed at both ends: mode n has n half-waves, nodes at k·L/n, frequency n·f₁, with
  f₁ = (1/2L)·√(T/μ) (tension T, mass per length μ). *History to verify:* Mersenne, 1636, for the laws;
  Sauveur, about 1701, for "harmonic" and "node".
- Plucked at a fraction p of the length, mode n starts with strength proportional to sin(nπp)/n². At p = ½,
  sin(nπ/2) = 0 for every even n: the even harmonics are absent. Nearer the bridge the 1/n² fall is offset for
  longer, so the tone is brighter.
- A light touch at L/n leaves modes n, 2n, 3n …; the lowest, n·f₁, is the pitch heard.
- Where the nodes are, in frets from the nut (a point at fraction x of the string is at 12·log₂(1/(1−x)) frets):
  1/2 → 12.00; 1/3 → 7.02; 1/4 → 4.98; 1/5 → 3.86; 1/6 → 3.16; 1/7 → 2.67. So harmonics 2, 3 and 4 ring over a
  fret wire, and harmonic 5 a seventh of a fret short of the 4th (Chapter 3 explains why).
- On the A string (110 Hz): harmonics 2–7 = 220, 330, 440, 550, 660, 770 Hz = A3, E4, A4, C♯5, E5, and a G5
  31¢ low.
- Real strings are slightly stiff, so their upper harmonics run a little sharp of whole multiples
  (inharmonicity). On a guitar it is small; the book says so once, in *The math*, and calls the figure a model.

---

#### Chapter 2 · When two notes agree

**The question.** "Why do some pairs of notes sound like one thing, and others fight?"

**The arc.**
1. Play two notes and you have two whole families of harmonics in the air at once.
2. Put the second note a pure 5th above the first and every second harmonic of the upper lands exactly on every
   third of the lower. They agree, over and over, all the way up.
3. A pure major 3rd agrees too, a little later: its 4th harmonic meets the lower note's 5th.
4. Move the upper note slightly and the meeting places split into near-misses. Two pitches that nearly agree
   **beat**: a slow swell, a wobble, then a roughness. Agreement is not a matter of taste; you can count it.
5. Now three notes: root, pure major 3rd, pure 5th. Their frequencies stand as 4 : 5 : 6, so every harmonic of
   all three belongs to the family of one low note, two octaves under the root. That is one reason a major
   chord sounds like a single rich note: it very nearly is one.
6. The honest footnote, in the story itself: the guitar's frets do not give exactly these notes. The 5th is as
   good as pure. The major 3rd is not. (Chapter 5 is why.)

**Figures.**
- **2a · Two families (interactive).** Two rows of harmonics on one pitch line: the root on screen, and a second
  note the reader slides from the root up to its octave. Wherever a harmonic of one meets a harmonic of the
  other the pair lights up; a near-miss shows a small gap, and the swell of the beat is drawn under it at its
  true rate. The slider clicks gently into the pure intervals and shows the fret marks beside them. *Why
  interactive:* sweeping through an octave and watching the rows lock at the 5th, the 4th and the 3rds and
  shatter between them is the whole theory of consonance in ten seconds; a still can show one interval, never
  the landscape. This is also the computed form of the picture Zahid describes in his spectrograms (two single
  notes whose harmonics overlap).
- **2b · Three notes, one family (interactive, small).** The major triad on the root on screen as three rows,
  and above them the one low family they all fit, harmonics 4, 5 and 6 marked. One switch: *pure / on the
  frets*. On the frets the 3rd's row slides 13.7¢ and its meetings open into beats.

**Heard.** The two notes of 2a together as the slider moves: the wobble slowing to stillness as it reaches a pure
5th, and quickening on either side. The one comparison the whole book rests on, as two buttons side by side: a
pure major 3rd (still) and the fretted major 3rd (beating, about ten times a second on middle C). Then the triad
of 2b, pure and on the frets. The meeting pair of harmonics can be soloed, so the reader hears *where* in the
sound the beat lives.

**Try it on your guitar.** Two chimes against two fretted notes, guitar tuned with a tuner. (a) The A string's
7th-fret chime (E, 330.0 Hz) against the open high E string (329.6 Hz): all but still, one slow swell every
two or three seconds. (b) The A string's chime just short of the 4th fret (C♯, 550.0 Hz) against the high E
string fretted at the 9th fret (C♯, 554.4 Hz): a clear wobble, four or five times a second. The A string is
telling you where it thinks its major 3rd is, and the fret is disagreeing.

**Why it matters.** This is the app's premise in one experiment: a major chord's 3rd and 5th are close to
harmonics of its root, so the three notes sound as one. On the map, that chord is one triangle.

**Absorbs / links.** Absorbs the draft `harmonicsChords` (never published; this chapter is it). Links
`keyTriads`, `cents`, `tuning`.

**Levels.** *Story:* agreement, beats, 4 : 5 : 6, the footnote. *A closer look:* which harmonic meets which for
each interval (ratio p/q: harmonic p of the lower meets harmonic q of the upper), consonance and dissonance as
standard terms, the minor triad's 10 : 12 : 15. *The math:* beat rate, the roughness account and its limits.

**Key facts and derivations.**
- Upper note at p/q times the lower (lowest terms): q·(p/q)·f = p·f, so harmonic q of the upper coincides with
  harmonic p of the lower, and again at every multiple. 5th, 3/2: 2nd meets 3rd. 4th, 4/3: 3rd meets 4th.
  Major 3rd, 5/4: 4th meets 5th. Minor 3rd, 6/5: 5th meets 6th. Half step, 16/15: not until the 15th and 16th.
  The simpler the ratio, the sooner and the more often they meet.
- Over A2 = 110 Hz: pure E3 = 165 → 330, 660 shared; pure C♯3 = 137.5 → 550 shared.
- Beats: two pitches f and f′ swell |f − f′| times a second.
  - Try-it (a): 3 × 110 = 330.00 against E4 = 440·2^(−5/12) = 329.63 → 0.37 a second. In cents: 1.96.
  - Try-it (b): 5 × 110 = 550.00 against C♯5 = 440·2^(4/12) = 554.37 → 4.4 a second. In cents: 13.69.
- The figure's two buttons, on C4 = 261.63 Hz: 5 × 261.63 = 1308.13 against 4 × E4 (329.63) = 1318.51 → 10.4
  beats a second on the frets, none pure. The 5th: 3 × 261.63 = 784.88 against 2 × G4 (392.00) = 783.99 → 0.9 a
  second.
- A pure major triad is 4 : 5 : 6 (1 : 5/4 : 3/2 multiplied by 4). On A: 220, 275, 330 Hz = 4, 5, 6 × 55 Hz;
  every harmonic of each is a multiple of 55.
- The minor triad is 10 : 12 : 15 (1 : 6/5 : 3/2 multiplied by 10): its notes sit much higher in their common
  family, and the root's own 5th harmonic (the major 3rd) lies a half step from the chord's ♭3. The book says
  this plainly rather than forcing the minor chord into the major chord's story; it does not use the "undertone"
  account, which is contested.
- "One reason", not "the reason". The account by beating harmonics is Helmholtz's (1863), refined by Plomp and
  Levelt (1965); fusion into one harmonic family is a second, related account. Both are standard; neither is
  the whole of why music moves us, and the chapter does not say it is. *History to verify.*

---

#### Chapter 3 · Where the frets go

**The question.** "Why do the frets crowd together as they climb, and why is the 12th exactly in the middle?"

**The arc.**
1. A shorter string sings higher: half the length, twice the frequency, the octave. So the 12th fret is the
   string's midpoint.
2. The ear measures pitch by proportion, not by distance. To raise a note by the same step from anywhere, you
   must take off the same *fraction* of what is left, not the same length.
3. So each fret removes about one eighteenth of the remaining string, twelve times over, to reach the half.
   The spaces shrink because the string they are a fraction of has shrunk.
4. Lay Chapter 1's still points over the fretboard. The halfway point is fret 12. The third-way point is at
   fret 7, the quarter-way at fret 5: almost exactly. The fifth-way point is not on a fret: it falls short of
   the 4th, by a gap you can see.
5. That small visible gap is the subject of the next three chapters.

**Figures.**
- **3a · The ruler (interactive).** One string drawn to scale with its frets, and under it the still points of
  Chapter 1 (1/2, 1/3, 1/4, 1/5 …). The reader slides a finger along it; the figure shows the length left, the
  ratio, the note for the string chosen, and the distance to the nearest fret in cents. A second switch lays
  out "frets" by taking off a fixed length each time, so the reader sees why that fails (the octave lands
  nowhere near the middle). *Why interactive:* the claim is a relation between two rulers, one of fractions and
  one of frets, and the reader needs to slide between them to feel that they nearly, but not quite, coincide.
- **3b · Six strings (still, drawn by the app's neck).** The open strings and the frets between them: 5, 5, 5,
  4, 5, which add to 24 frets, the two octaves from the low E to the high E.

**Heard.** The note under the sliding finger, continuously, like a slide on one string; a click at each fret.
In the "equal lengths" mode, the scale it produces, audibly wrong.

**Try it on your guitar.** With a tape measure: nut to 12th fret, and 12th fret to saddle (they match, but for a
millimeter or two of compensation at the saddle). Then find the chime of harmonic 5 near the 4th fret by ear,
and look where your finger is: about 4 mm on the nut side of the wire on a full-scale guitar.

**Why it matters.** Any shape moved up the neck keeps its sound, because every fret is the same proportion.
That one design choice is what makes barre chords, boxes and this app's map possible, and it has a price.

**Absorbs / links.** New. Links `cents`, `tuning`, `harmonics`, `keyNeck`.

**Levels.** *Story:* halves, proportions, the overlay. *A closer look:* the half step as a ratio; a cent as a
hundredth of a fret; the table of fret positions against the simple fractions. *The math:* the formula, the
"rule of 18", saddle compensation.

**Key facts and derivations.**
- Fretting at fraction x from the nut leaves (1 − x) of the string: frequency × 1/(1 − x). Fret k of twelve
  equal steps is at x = 1 − 2^(−k/12). Each fret multiplies the frequency by 2^(1/12) = 1.05946 and leaves
  0.94387 of the string: it removes 1/17.817 of what remains. *History to verify:* the lute makers' "rule of
  18", usually credited to Vincenzo Galilei, 1581.
- Positions as a fraction of the string: fret 4 → 0.2063; fret 5 → 0.2508; fret 7 → 0.3326; fret 12 → 0.5000;
  fret 19 → 0.6663; fret 24 → 0.7500.
- Against the simple fractions: 1/3 = 0.3333 against fret 7 at 0.3326; 1/4 = 0.2500 against fret 5 at 0.2508;
  1/5 = 0.2000 against fret 4 at 0.2063.
- A neat coincidence worth one sentence: the point 1/n along the string is both where harmonic n chimes
  (Chapter 1) and where a fret would give the ratio n/(n − 1): at 1/3 the fretted note is 3/2, a pure 5th; at
  1/4 it is 4/3, a pure 4th; at 1/5 it is 5/4, a pure major 3rd. So "the chime falls short of the 4th fret" and
  "the 4th fret is sharper than a pure major 3rd" are the same fact.
- On a 648 mm (25.5 inch) scale: fret 1 is 36.4 mm from the nut; fret 4 is at 133.7 mm; one fifth of the string
  is 129.6 mm; the gap is 4.1 mm.
- Cents: an interval of ratio r is 1200·log₂ r cents; a fret is exactly 100.
- Open strings: 5 + 5 + 5 + 4 + 5 = 24 frets.

---

#### Chapter 4 · Every interval's family tie

**The question.** "Twelve frets, twelve intervals. Which of them come from the root's own harmonics, and where
do the others come from?"

**The arc.**
1. Fold the root's harmonics down into one octave and see which frets they land near. Harmonic 3 gives the
   5th. Harmonic 5 gives the major 3rd. These two are the root's own children.
2. Two more come in two steps: the 2 is the 5th's 5th (harmonic 9 = 3 × 3) and the 7 is the 5th's major 3rd
   (harmonic 15 = 3 × 5).
3. Some intervals are the same ties read upside down. The 4th is not in the root's family; the root is in *its*
   family (the root is the 4th's harmonic 3). The ♭6 likewise: the root is its harmonic 5.
4. Some are siblings: neither is the other's harmonic, but both belong to a third note's family. The ♭3 and
   the root are harmonics 6 and 5 of one parent; the 6 and the root are harmonics 5 and 3 of another.
5. Two frets have no close tie at all, the ♭2 and the one in the middle of the octave. They are the tense ones.
   And one harmonic has no fret: harmonic 7 falls a third of a fret under the ♭7 (the blues will want it back).
6. Draw these ties as steps, a 5th one way and a major 3rd the other, and a small grid appears around the root.
   The reader has just drawn the middle of the map.

**Figures.**
- **4a · The twelve frets and their ties (interactive).** A ring of the twelve frets above the root on screen.
  Click one and the figure draws its tie: the root's harmonic it comes from, or the note whose harmonic the root
  is, or the shared parent, as harmonic rows in the style of 2a, with the gap in cents between the pure interval
  and the fret. A filter shows the four kinds one at a time. *Why interactive:* twelve cases in one still is a
  table to memorize; twelve clicks each answered with the same kind of picture is a pattern discovered.
- **4b · The ties as steps (animated on request, then still).** The same twelve notes re-drawn with each "child"
  tie as a step to the right (×3) or up the slant (×5) and each "parent" tie the same step backward. It settles
  into a piece of the map, drawn by the map's own code in its real geometry.

**Heard.** Each of the twelve intervals against a held root, pure and on the frets; and for the upside-down and
sibling ties, the parent note sounded under the pair, so the reader hears the two notes fall into one family.
Harmonic 7 against the ♭7 fret.

**Try it on your guitar.** Let the low E ring and walk up the high E string one fret at a time, holding each
note against the drone. (The high string is two octaves up, so fret k is interval k.) Listen for the still
ones (frets 5, 7, 12), the sweet ones (3, 4, 8, 9), and the two that grind (1, 6).

**Why it matters.** "Major 3rd" and "perfect 5th" stop being names to memorize; they are the root's two nearest
relatives. And the chords and keys ahead are built from nothing else.

**Absorbs / links.** Takes over the story half of `intervals` and `inversion` (interval inversion: a tie read
upside down); both stay as look-ups. Links `harmonics`, `tritone`, `harmonic7`, `fit`, `readingMap`.

**Levels.** *Story:* children, upside-down ties, siblings, strangers, in those plain words. *A closer look:* the
table below with the standard interval names and ratios. *The math:* the honest limit (below), and why the
table stops at small numbers.

**Key facts and derivations** (pure, in cents, and pure minus fret).

| Fret | Degree | Pure ratio | Cents | Against the fret | The tie |
|---|---|---|---|---|---|
| 0 | 1 | 1/1 | 0 | 0 | the root |
| 1 | ♭2 | 16/15 | 111.7 | +11.7 | remote: the root is its harmonic 15 |
| 2 | 2 | 9/8 | 203.9 | +3.9 | harmonic 9 (3 × 3); also 10/9, 182.4, −17.6 |
| 3 | ♭3 | 6/5 | 315.6 | +15.6 | siblings: harmonics 5 and 6 of a parent a major 3rd below the root |
| 4 | 3 | 5/4 | 386.3 | −13.7 | harmonic 5 |
| 5 | 4 | 4/3 | 498.0 | −2.0 | upside down: the root is its harmonic 3 |
| 6 | ♭5 / ♯4 | 45/32 or 64/45 | 590.2 or 609.8 | −9.8 or +9.8 | remote |
| 7 | 5 | 3/2 | 702.0 | +2.0 | harmonic 3 |
| 8 | ♭6 | 8/5 | 813.7 | +13.7 | upside down: the root is its harmonic 5 |
| 9 | 6 | 5/3 | 884.4 | −15.6 | siblings: harmonics 3 and 5 of the 4th |
| 10 | ♭7 | 16/9 or 9/5 | 996.1 or 1017.6 | −3.9 or +17.6 | the root is its harmonic 9; or siblings. Harmonic 7 (7/4, 968.8) is 31.2 under the fret |
| 11 | 7 | 15/8 | 1088.3 | −11.7 | harmonic 15 (3 × 5): the 5th's major 3rd |

- Harmonics folded into the octave: 3 → 702.0; 5 → 386.3; 7 → 968.8; 9 → 203.9; 11 → 551.3 (between two frets,
  49 from the nearer); 13 → 840.5 (41 from the nearer); 15 → 1088.3.
- **The honest limit, which reshapes one phrase of the brief.** Strictly, no fret is "not among the root's
  harmonics": go high enough and every fret lies near one (harmonic 17 is 5.0¢ above the ♭2 fret, harmonic 19
  is 2.5¢ under the ♭3 fret). Those harmonics are far too high and faint to tie anything to anything. The true
  statement, and the one the chapter makes, is about *simple* ties: small numbers, low harmonics. The app's
  `fit` article already draws the same line. This is why the chapter sorts intervals into four kinds of tie
  instead of "in" and "out".
- The ratios named here are the simplest pure reading of each fret, the usual just-intonation scale. Where a
  fret has two (the 2, the ♭7, the tritone) both are given: that is not an untidiness, it is Chapter 6 arriving.

---

#### Chapter 5 · The bargain in every fret

**The question.** "If pure intervals are the ones that agree, why isn't my guitar built to play them?"

**The arc.**
1. Try to build it. Tune the notes of one key pure and play four chords everyone knows, I, vi, ii, V, keeping
   each shared note where it is. You come home lower than you left. Play it again: lower still.
2. The culprit is one note, the 2. The V chord wants it a pure 5th above the 5; the ii chord wants it a pure
   5th below the 6. Those are two different pitches, a hair apart. One fret cannot be both.
3. And a guitar has a second problem a piano has not: a fret is one straight wire across six strings, so the
   same wire has to serve as a 3rd on one string and a 5th on the next.
4. The way out is a bargain: make all twelve half steps the same size. Now nothing drifts, every shape works
   at every fret, and every key is equally good. This is **12-tone equal temperament (12-TET)**.
5. The price list: the octave is exact; 5ths and 4ths are off by a whisker; 3rds and 6ths by about a seventh of
   a fret. Nobody plays out of tune by fretting cleanly: this is the instrument working as designed.
6. And players put some of it back by ear: singers, slide, bends, a little pressure on a held chord.

**Figures.**
- **5a · The drifting chord loop (interactive).** I → vi → ii → V → I in the key on screen, drawn as the chord
  shapes of Chapter 4's grid with a pitch needle for home. *Pure* mode: each chord is tuned pure and shared
  notes are held; every lap the needle sinks 21.5¢, and after five laps home is more than a fret low. *Frets*
  mode: the needle does not move, and the small gaps of the price list show on the 3rds instead. *Why
  interactive:* the drift is cumulative; it has to be run to be believed, and (with sound) heard.
- **5b · The price list (still).** The twelve intervals as bars, pure against fret, to one scale, the bars drawn
  by code from the ratios.

**Heard.** The loop of 5a, played. In *pure* every chord is still and home sinks lap by lap; after each lap a
button sounds the new home against the first one. In *frets* the loop holds its pitch and the chords shimmer
slightly. This is the chapter's argument, and it is far stronger heard than drawn.

**Try it on your guitar.** Play an open E chord and lower the G string a touch until the chord goes still (you
are lowering its 3rd, G♯, toward the low E string's own 5th harmonic). Now play an open C chord: the same open
G string is that chord's 5th, and it now sounds sour. Retune. No setting of that string is right for both, and
that is the bargain made audible. (Every guitarist has fought this string; here is why.)

**Why it matters.** It ends a worry (the guitar is not "wrong") and explains a skill (why good players bend,
shade and sweeten). It also says exactly what the app's map and the app's neck are to each other.

**Absorbs / links.** Absorbs the story of `tuning` and of `keyScale`; both stay as look-ups. Links `cents`,
`comma`, `keyChords`, `bends`.

**Levels.** *Story:* the loop that sinks, the one fret that cannot be two notes, the bargain, the price in plain
sizes ("a whisker", "about a seventh of a fret"). *A closer look:* just intonation and 12-TET as terms, the
price list in cents, the syntonic comma named. *The math:* the loop computed step by step; the tempering as a
share of each comma.

**Key facts and derivations.**
- The loop, in ratios from the first home (1/1). I = 1, 5/4, 3/2. To vi: hold 1 and 5/4, the 6 is 5/3. To ii:
  hold 5/3; its 5th below is 5/3 ÷ 3/2 = **10/9**; the 4 is 4/3. To V: hold 10/9 as V's 5th; V's root is
  10/9 × 4/3 = 40/27 (680.4¢, not 3/2 = 702.0¢). Home again: 40/27 ÷ 3/2 = **80/81**: one syntonic comma,
  21.5¢, lower. Five laps: 107.5¢. (The "comma pump"; *history to verify:* Benedetti, 16th century.)
- The two 2s: 9/8 (203.9¢) as V's 5th, 10/9 (182.4¢) as ii's root; 9/8 ÷ 10/9 = 81/80 = 21.5¢. With the higher
  one, ii's minor 3rd would be 4/3 ÷ 9/8 = 32/27 = 294.1¢ instead of 6/5 = 315.6¢.
- 12-TET: every half step 2^(1/12), 100¢. The price, pure minus fret: 5th +1.96; 4th −1.96; major 3rd −13.69;
  minor 3rd +15.64; major 6th −15.64; minor 6th +13.69; harmonic 7th −31.17.
- Try-it: lowering the G string 13.7¢ makes the E chord's 3rd pure; the C chord's 5th (C on the B string to
  the open G) is then 1.96 + 13.69 = 15.6¢ narrow.
- What players do about it is a statement of practice, hedged as such: unfretted instruments and voices tend
  toward pure intervals on held chords; a fretted chord cannot, except by bending or pressure.
- *History to verify:* fretted instruments were tuned close to equal semitones long before keyboards, for the
  reason in beat 3; the twelfth root of two was worked out by Zhu Zaiyu (1584) and Simon Stevin (about 1585).

---

#### Chapter 6 · Breakout: the grid that never comes home

**The question.** "Go up by pure 5ths, or by pure 3rds, far enough. Don't you get back to the note you started
on?"

**The arc.**
1. Chapter 4's little grid goes on forever: a 5th to the right, a major 3rd up the slant, as far as you like.
2. Walk right twelve times. On the neck that is home again, seven octaves up. On the pure grid it overshoots
   home by about a quarter of a fret.
3. Walk up three times. On the neck, home again, an octave up. On the pure grid it falls short, by nearly half
   a fret.
4. Try any route at all. It never lands. The reason fits in one line: every step multiplies by 3 or by 5, so
   wherever you stand the number is odd; an octave of home is a doubling, so it is even. An odd number is never
   an even one.
5. So the pure grid is infinite, and every note name on it (every C, every E) is really a whole family of
   slightly different pitches. The small gaps between them have names: **commas**.
6. Twelve equal frets are the decision to treat certain near-misses as hits. Which ones, and what that does to
   the grid, is the map.

**Figures.**
- **6a · The walk (interactive).** The endless grid, home in the middle, drawn in the map's geometry. The reader
  steps with four arrow buttons (or clicks any point). A readout names the point, gives its exact ratio, and
  shows a dial: how far this pitch is from the nearest octave of home, in cents. Three marked walks play
  themselves on request: twelve 5ths, three major 3rds, and four 5ths against one 3rd. The dial never reads
  zero except at home. *Why interactive:* "never" is only convincing after the reader has tried to beat it.
  A still can show three near-misses; the walk lets them hunt for a fourth.

**Heard.** Each step of the walk as its note (folded into a comfortable octave), over a quiet drone of home.
The three preset walks end by sounding where they arrived against home: twelve pure 5ths, a clear slow beat
(23.5¢ over); three pure major 3rds, a rough near-octave (41.1¢ short). Then the same walks on the frets,
arriving exactly.

**Try it on your guitar.** Tune the open strings to each other by chimes only, the old way: each string's
5th-fret chime against the next string's 7th-fret chime (and for G to B, the G string's chime short of the 4th
fret against the B string's 5th-fret chime). Every pair is now pure. Play the two E strings together: the high
one is flat by a fifth of a fret. The comma was hiding between your outer strings all along. (Then retune with
a tuner.)

**Why it matters.** It is the single idea that connects tuning, the frets and the map. And it is beautiful: a
fact about odd and even numbers that a guitarist can hear.

**Absorbs / links.** Absorbs `comma` (stays as a look-up). Links `tuning`, `cents`, `circle`.

**Levels.** *Story:* the three walks and the odd-and-even line, which a Beginner can follow whole. *A closer
look:* the commas named and sized. *The math:* the proof in full; other near-misses; a pointer outward.

**Key facts and derivations.**
- A point a steps right and b steps up is 3ᵃ·5ᵇ times home (octaves ignored). It is an octave of home only if
  3ᵃ·5ᵇ = 2ᶜ. By unique factorization that needs a = b = c = 0. In plain words: a product of 3s and 5s is odd,
  a power of 2 is even; and a power of 3 is never a power of 5 (every power of 5 ends in 5; no power of 3
  does).
- Twelve 5ths against seven octaves: 3¹²/2¹⁹ = 531441/524288 = 1.01364, the **Pythagorean comma, 23.46¢**
  over. (12 × 701.955 = 8423.46; 7 × 1200 = 8400.)
- Three major 3rds against one octave: (5/4)³ = 125/64; 128/125 = **41.06¢** short, the **lesser diesis**.
- Four 5ths against a major 3rd and two octaves: 81/64 against 5/4 = 81/80, the **syntonic comma, 21.51¢**.
- Four minor 3rds against one octave: (6/5)⁴ = 1296/625; 648/625 = 62.57¢ over, the greater diesis.
- The closest miss nearby: eight 5ths and one major 3rd, 3⁸·5/2¹⁵ = 32805/32768, the schisma, 1.95¢.
- What is heard, with home at A3 = 220 Hz: twelve 5ths arrive at 220 × 1.01364 = 223.0 Hz, 3.0 beats a second
  against home; three major 3rds arrive at 220 × 125/64 = 429.7 Hz against the octave 440, 10.3 a second.
- Try-it: four pure 4ths and a pure major 3rd are (4/3)⁴ × 5/4 = 320/81 = 3.9506, against two octaves = 4:
  short by 81/80, 21.5¢. (4 × 498.04 + 386.31 = 2378.49; 2400 − 2378.49 = 21.51.)
- The names Pythagorean and syntonic are the standard ones; the story of Pythagoras and the hammers, if it is
  told at all, is told as a legend.

---

#### Chapter 7 · The map is a window

**The question.** "So what am I looking at when I open this app?"

**The arc.**
1. You are looking at the grid of Chapter 6: 5ths to the right, major 3rds up the slant. Every edge joins a
   note to one of its two nearest relatives.
2. Triangles are chords. Point up: root, major 3rd, 5th, the 4 : 5 : 6 of Chapter 2, a major chord. Point down:
   a minor chord. Two triangles that share an edge share two notes.
3. The grid is endless; the screen is a window onto it, centered on your key.
4. The guitar's twelve frets fold the endless grid up: go four 5ths right and one 3rd down, or three 3rds up,
   and the fret is the one you started on. So some notes and chords appear in the window twice. They are drawn
   faded at the edges: click one, and an arrow takes you to its twin. On the pure grid they are a comma apart;
   under your fingers they are one place.
5. That is the agreement the app keeps: it draws the pure grid, so you can see *why* chords are related, and it
   names and counts everything by the frets, so what you see is what you play.
6. From here the book reads the map: first a key (Part II), then moving around it (Part III).

**Figures.**
- **7a · The window (interactive).** The endless grid with the app's window as a frame on it. One switch, *pure
  pitches / frets*. In *pure*, each point shows how far it has drifted from its fret, growing as you move away
  from home; in *frets*, points that share a fret take one color and the twins link up. The reader can drag the
  frame to another key and see that the window is the same shape everywhere. *Why interactive:* the chapter's
  one idea is the relation of a finite window to an infinite sheet, and of two labelings of the same points;
  flipping the switch is that idea.
- **7b · Reading a triangle (still, drawn by the map).** I, IV and V of the key on screen, and the two notes
  each pair shares.

**Heard.** Click a point to hear it; click a triangle to hear the chord. On a pair of twins in *pure*, the two
pitches a comma apart, one after the other and then together; in *frets*, one note.

**Try it in the app (the guitar's turn comes back in Part II).** Press "Show me on the map". Find a faded chord
at the edge and click it; follow the arrow to its twin. Then switch the map to the circle of fifths and back.

**Why it matters.** Every later chapter is read off this picture.

**Absorbs / links.** Absorbs `readingMap` (it stays as the short how-to: the edges, the triangles, the colors).
Links `comma`, `tuning`, `circle`, `scale`, `color`, `td`, `harmonic7`.

**Levels.** *Story:* the five beats; no numerals. *A closer look:* the edge table (5th 3/2, major 3rd 5/4, the
dotted minor 3rd 6/5 as a 5th up and a 3rd back); why the map has no place for harmonic 7; the word Tonnetz.
*The math:* the fold, the twelve points, the drift formula, and the map's own geometry, called the app's own.

**Key facts and derivations.**
- The point (a, b) is 3ᵃ·5ᵇ times home; on the frets it is 7a + 4b half steps above home, modulo 12 (a 5th is 7
  frets, a major 3rd 4).
- The two folds: (4, −1) → 28 − 4 = 24 half steps, two octaves (pure: the syntonic comma, 21.5¢); (0, 3) → 12
  half steps (pure: the lesser diesis, 41.1¢). Folding along both leaves 4 × 3 − (−1) × 0 = 12 distinct
  points: the twelve notes, on a torus.
- Drift of a point from its fret, pure minus fret: 1.955·a − 13.686·b cents. Check: (4, −1) → 7.82 + 13.69 =
  21.51; (0, 3) → −41.06; (12, 0) → 23.46.
- The minor-3rd edge is not a third kind of step: 6/5 = 3/2 ÷ 5/4.
- **The app's own, said as such.** The lengths of the map's edges are set by this app's measure of tonal
  distance (log₂ of an interval's odd limit: 1.585 for the 5th, 2.322 for both 3rds), which fixes the angle
  between the axes at 70.04° (cos θ = log₂3 / (2·log₂5)). That is the app's model, locked, and not a textbook
  convention; other Tonnetz drawings use other angles. The chapter says this in *The math* and nowhere claims
  the lengths are what the ear measures (decisions 6 and 17).
- *History to verify:* Euler, 1739, for the first such net of tones (the app already says so).

---

### Part II · A key

*Retold from* Key basics *and its articles, which already hold the facts and the live drawings. The work here is
the narration, and cutting the existing step-by-step drawing into the chapters' figures.*

*Sound from here to the end of the book is one simple thing, the same everywhere: a figure that shows a chord, a
scale or a move has a play button that sounds it (a chord strummed low to high, a move as its two chords with
the moving notes brought out, a scale note by note), on the frets' tuning, since these chapters are about what
the guitar plays. Chapters 10, 11, 12, 17 and 18 gain the most: the tritone closing into home, one finger moving
between two chords, the guide tones alone through twelve bars, a held ♭3 curled up over the home chord.*

#### Chapter 8 · Three chords make a key

**The question.** "Why do so many songs get by on three chords, and why those three?"

**The arc.** (1) Take the home note and its two nearest relatives by the 5th: one above, one below. Three roots
in a row on the map. (2) Give each its own major chord, the 4 : 5 : 6 of Chapter 2. (3) Count the notes: seven.
That is the major scale, found, not decreed. (4) Put them in order and the pattern of whole and half steps
falls out. (5) Home is the middle one: it is the only root with a relative on each side.

**Figures.** *8a (stepped, the reader presses Next):* the three roots, then their three triangles, then the
seven notes, on a piece of the map for the key on screen (today's *Key basics* drawing, in steps). *8b (still):*
the seven notes on one string of the app's neck, whole and half steps marked. *8c (still):* the three chords as
chord grids from the app's own shapes.

**On the guitar.** Play IV, I, V in the key on screen (F, C, G in C) and pick the scale out of the chords, one
chord's notes at a time. Then a 12-bar or a three-chord song the reader knows.

**Absorbs / links.** Absorbs `keyBasics`, `keyFundamentals`, `keyTriads`, `keyScale`, and the draft
`scaleBuilt`. Links `function`, `fundamentals`.

**Levels.** *Story:* three roots, three chords, seven notes; chords named by letter. *A closer look:* the
numerals I, IV, V; tonic, subdominant, dominant; W W H W W W H. *The math:* the pure scale.

**Key facts.** F A C + C E G + G B D = C D E F G A B. Roots at 2/3, 1 and 3/2 of home. Pure scale: 1, 9/8,
5/4, 4/3, 3/2, 5/3, 15/8, 2; steps 9/8 (203.9¢), 10/9 (182.4¢), 16/15 (111.7¢), 9/8, 10/9, 9/8, 16/15, whose
product is 2. Against the frets (pure minus fret): 2 +3.9; 3 −13.7; 4 −2.0; 5 +2.0; 6 −15.6; 7 −11.7.

#### Chapter 9 · The chords between, and the other home

**The question.** "Where do the minor chords of a key come from, and how can a minor key have the same notes
as a major one?"

**The arc.** (1) Between the three major triangles lie point-down triangles that use the same seven notes: the
key's minor chords. Two share an edge with home. (2) The third, ii, needs the 2 a comma lower than V has it:
Chapter 5's two 2s, now visible as two points on the map and one fret on the neck. (3) One chord is left, a
stack of two minor 3rds: the key's diminished chord, whose outer notes are the key's one tritone. (4) Move the
star to vi and nothing on the map moves but the star: the relative minor. (5) A minor key usually borrows one
note, the raised 7th, to get a V that pulls home.

**Figures.** *9a (stepped):* the six triangles filling in, then the diminished chain, with the scale boundary
drawn as the app draws it. *9b (interactive, tiny):* one switch moves the star between I and vi, and the
numerals re-count. *9c (still):* the seven chords as grids.

**On the guitar.** Play the key's chords up the scale (C Dm Em F G Am in C). Then play the same six with the
relative minor as the resting place (Am … ) and hear home move.

**Absorbs / links.** Absorbs `keyChords`, `keyRelative`, `scale`, and the draft `kingdoms`. Links `tritone`,
`comma`, `modes`, `intervals`.

**Levels.** *Story:* chords by letter and plain degree ("the chord on the 6"). *A closer look:* numerals, in the
app's one count (i ii° ♭III iv v ♭VI ♭VII), with the classical count named once as the other convention;
relative against parallel minor. *The math:* the ratios.

**Key facts.** vi and iii each share two notes with I. ii = 10/9 : 4/3 : 5/3 (10 : 12 : 15), with 10/9 a
syntonic comma (81/80) under V's 9/8. The tritone: the 4 above the 7 is 64/45 (609.8¢), the 7 above the 4 is
45/32 (590.2¢); on the frets both are 600¢, the only interval that is its own inversion. Natural minor from its
tonic: 1, 9/8, 6/5, 4/3, 3/2, 8/5, 9/5. Raised 7th: G♯ in A minor, for V (E) and V7.

#### Breakout A · The circle of fifths is the map rolled up

One page. Roll the key's row of the map until its ends meet (they do, on the frets: Chapter 6's twelve 5ths) and
the map becomes the circle of fifths players already know: one step clockwise, one more sharp. **Figure
(interactive):** the app's own flat map and circle with a slider between them. **Absorbs** the story of
`circle`. **Key facts:** 12 fifths = 84 frets = 7 octaves on the frets; pure, 23.5¢ over. A key's seven notes
are seven neighbors on the circle, and its two end notes sit opposite each other: the tritone.

#### Chapter 10 · Home, away, and the pull back

**The question.** "Why does one chord sound like arriving, and another like it cannot stay?"

**The arc.** (1) A key's chords do three jobs: rest (**tonic**), move away (**subdominant**), pull back
(**dominant**). (2) On the map each job is a cluster of neighboring triangles: chords that share an edge can
stand in for each other. (3) The pull is strongest in V7: its 3 and ♭7 are the key's tritone, and they close
inward by a half step each onto home. (4) The endings players know are named: V → I, IV → I, and V → vi, the
one that swerves. (5) In a minor key the same three jobs, with the raised 7th doing the pulling.

**Figures.** *10a (still, the map's function colors):* the three clusters in the key on screen. *10b
(interactive, the app's move diagram):* V7 → I, the two tritone notes closing; the reader swaps in IV → I and
V → vi. *10c (still):* the grids for V7 and I with the two moving fingers marked.

**On the guitar.** G7 → C, playing only the B and the F, then their landing notes, C and E. Then the whole
chords.

**Absorbs / links.** Absorbs the story of `function`, `v7`, `tritone`. Links `into`, `sub`, `keys`.

**Levels.** *Story:* home, away, pulling back. *A closer look:* tonic, subdominant, dominant; authentic, plagal
and deceptive cadences; and that these three labels are one school (Riemann's), with "predominant" the commoner
word in English-language textbooks: a convention, said as one. *The math:* why a tritone splits the octave.

**Key facts.** T: I, vi, iii. S: IV, ii. D: V, vii°. Where vi and iii belong is a convention (the `function`
article has it; the chapter keeps it). V7 = 1 3 5 ♭7 on the 5: its 3 is the key's 7, its ♭7 the key's 4; 7 → 1
up a half step, 4 → 3 down a half step (into a minor home, 4 → ♭3, a whole step).

---

### Part III · Moving between chords

#### Chapter 11 · The smallest moves

**The question.** "How do I get from one chord to another with the least motion?"

**The arc.** (1) Flip a triangle over one of its edges: two notes stay, one moves a step. There are three ways,
and each has a name: P, R, L. (2) Each changes major to minor or back. (3) Loosen the rule: move any one note a
half step and see what chord you get. (4) Count the frets the notes travel in all: the app's voice-leading
count, VL. (5) Small VL is why some changes feel like nothing and others like a jump.

**Figures.** *11a (interactive, on a piece of the map):* click an edge of the chord on screen to flip it; the
move diagram under it shows which note moved and how far. *11b (still):* each move on three adjacent strings,
from the app's triads.

**On the guitar.** C → Am → F → Dm on the top three strings, moving one finger at a time.

**Absorbs / links.** Absorbs the story of `moves`, `halfSteps`, `vl`, `readings`. Links `inversion`,
`closeTriads`.

**Levels.** *Story:* "same root, other mood" and its two cousins, with their letters (decision 20). *A closer
look:* parallel, relative, leading-tone exchange. *The math:* VL defined; the neo-Riemannian names and their
authors (*to verify*).

**Key facts.** P: C ↔ Cm (E ↔ E♭, 1 fret). R: C ↔ Am (G ↔ A, 2 frets). L: C ↔ Em (C ↔ B, 1 fret). VL is the
app's count: the fewest frets the notes move in all, each to a different note; C → F is 3 (C held, E → F, G →
A), C → G is 3. A triad has five half-step moves, two of them P and L.

#### Chapter 12 · Being pulled

**The question.** "How do I make any chord sound like a destination?"

**The arc.** (1) Chapter 10's pull is portable: put a dominant 7th a 5th above *any* chord and it leads there.
(2) Inside a key these are the **secondary dominants**; they borrow one note from outside. (3) The pull lives
in the tritone, and a tritone belongs to two dominant 7ths, roots a tritone apart: the **tritone
substitution**. (4) What leads into a chord depends on its job in the key; the app lists the ways, strongest
first.

**Figures.** *12a (interactive):* pick any chord of the key on screen; the figure draws its dominant 7th on the
map and the move diagram. *12b (interactive):* G7 and D♭7 over C, the shared pair of frets highlighted.

**On the guitar.** C → A7 → Dm → G7 → C; then replace G7 by D♭7 and listen to the bass step down.

**Absorbs / links.** Absorbs the story of `into`, `toAny`, `sub`, `keys`. Links `v7`, `tritone`, `bluesSubs`.

**Levels.** *Story:* "its own pulling chord". *A closer look:* V7/ii and the rest, subV7. *The math:* why two
dominant 7ths a tritone apart share a tritone (6 + 6 = 12: the interval is its own inversion).

**Key facts.** A7 = A C♯ E G → Dm: C♯ → D, G → F. D♭7 = D♭ F A♭ C♭; F and C♭ are the frets of G7's F and B.

#### Chapter 13 · Color from outside the key

**The question.** "Some chords are not in the key and still sound right. Where do they come from?"

**The arc.** (1) The nearest outside chords are one flip away: borrowed from the minor key on the same home
note. (2) One ring further: chords a 3rd away that keep a single note, the **chromatic mediants**, the sound of
film music. (3) Stranger moves still that keep the hand almost still. (4) On the map, near and far are
something you can see.

**Figures.** *13a (interactive, the app's map with the scale boundary on):* step outward ring by ring from the
key on screen. *13b (still):* move diagrams for one borrowed chord and one mediant.

**On the guitar.** C → A♭ → B♭ → C; then C → E → F.

**Absorbs / links.** Absorbs the story of `chromatic`. Links `moves`, `color`, `td`, `chordScale`.

**Levels.** *Story:* "borrowed from the minor key on the same note". *A closer look:* modal mixture, ♭III ♭VI
♭VII iv, chromatic mediant. *The math:* the slide and the hexatonic pole.

**Key facts.** From C minor into C major: E♭, A♭, B♭, Fm. Chromatic mediants of C: E, A, E♭, A♭ (one note kept
each). C → A♭m: no note kept, every voice a half step.

#### Breakout B · Two rulers (the app's own)

One page, plainly labeled as about this app's model. The map colors chords by distance from home, and it has two
rulers: **VL**, frets moved, and **TD₁₂**, the app's own measure of how simple the ratios between two chords
are, priced on the frets. They can disagree, and the disagreement is interesting (a change can be near for the
hand and far in the model). **Absorbs** the story of `td`, `vl`, `color`. **Key facts:** t = log₂ of the odd
limit: 5th 1.58, both 3rds 2.32, half step 3.91; the examples and band edges as the `td` article gives them,
which the number check already holds. Never "what the ear hears" (decisions 6 and 17).

---

### Part IV · The neck

#### Chapter 14 · The key under your hand

**The question.** "The key has seven notes; the neck has a hundred and thirty-odd places. How do I see the one
in the other?"

**The arc.** (1) The key's notes repeat every twelve frets, and across the strings by the tuning of Chapter 3.
(2) Players learn them in five overlapping hand positions, each named for the open-chord shape home takes
there: **CAGED**. (3) The home chord is the landmark in each box. (4) The same five boxes, read from the 6,
hold the relative minor; a different starting note gives each **mode**.

**Figures.** *14a (interactive, the app's neck):* the key on screen, one box at a time, home's chord shape lit.
*14b (still):* the five boxes side by side.

**On the guitar.** One box, up and down, ending on home each time; then the next box, linked by the notes they
share.

**Absorbs / links.** Absorbs the story of `boxes`, `keyNeck`, `modes`, `intervals`. **Key facts.** Box numbering
from the E box is one common convention, said as one. In C: C box frets 0–3, A box 2–6, G 4–8, E 7–10, D 9–13.

**Levels.** *Story:* boxes and home's shape. *A closer look:* degrees on every dot; the modes by name. *The
math:* none needed; a note on why five (the open-string shapes) and where the numbering conventions differ.

#### Chapter 15 · Chords you can hold

**The question.** "The map says three notes. My hand needs to know which strings."

**The arc.** (1) A triad is three notes; on three neighboring strings it has three forms, by which note is
lowest: the **inversions**. (2) They chain up the neck. (3) Fuller chords double notes and sometimes leave one
out; the shapes players are taught are the ones a hand can hold. (4) Type any chord and the app finds it.

**Figures.** *15a (interactive, the app's neck):* the chord on screen as triads on a chosen string set, stepping
through the inversions. *15b (still):* the taught grips in one box.

**On the guitar.** One chord, three inversions, top three strings (decision 10); then I–IV–V without leaving
five frets.

**Absorbs / links.** Absorbs the story of `closeTriads`, `inversion`, `voicings`, `chordText`. **Key facts.**
Root position 1 3 5, first inversion 3 5 1, second 5 1 3. Shell grips with a muted inner string (3x343x for G7)
are standard from Intermediate (decision 9).

**Levels.** *Story:* three forms of one chord. *A closer look:* inversion names, slash chords. *The math:* how
the app ranks shapes (its own rule, said as such).

#### Chapter 16 · A chord's own scale *(can come later)*

**The question.** "Which notes can I add to this chord, and which should I pass through quickly?"

**The arc.** (1) Fill a chord's gaps with the key's other notes: its **chord scale**. (2) The added notes are
**tensions**: 9, 11, 13. (3) One kind rubs: a note a half step above a chord tone, the **avoid note**. (4) The
key's other triads, over this root, are ready-made colors: **upper triads**.

**Figures.** The app's chord-scale strip and neck for the chord on screen (interactive by picking a chord).
**On the guitar.** Cmaj7 with D, then with F, held: hear the difference. **Absorbs** the story of `chordScale`,
`tensions`, `avoidNote`, `upperTriads`. **Key facts.** Over Cmaj7, F is a half step above E (avoid); over G7
only the 11 (C, above B). Which scale a borrowed chord takes is a convention with two schools (decisions 8 and
16), said as one. **Levels.** Opens at Intermediate in substance; the story layer is one page.

---

### Part V · The blues

#### Chapter 17 · Twelve bars, three chords

**The question.** "Why does the blues sound settled on a chord that 'should' want to resolve?"

**The arc.** (1) The same three roots as Chapter 8, a 5th apart. (2) But each wears a dominant 7th, home
included. (3) One explanation: Chapter 1 again. Harmonics 4, 5, 6 and 7 of a root are close to a dominant 7th
chord, so it can sound like one note's own family. (4) The ♭7 fret is a third of a fret above that harmonic,
and it is the one harmonic the map has no place for. (5) The form: twelve bars, and where each change falls.

**Figures.** *17a (interactive, the app's 12-bar strip):* click a bar, see its chord on the map and the neck.
*17b (reuse of 2b):* four notes, one family, with the 7th harmonic's gap to its fret shown.

**On the guitar.** The 12-bar in A with open-position A7, D7, E7. Then, on the A string, the chime between
frets 2 and 3 (harmonic 7): compare with the G at the high E string's 15th fret.

**Absorbs / links.** Absorbs the story of `bluesBasics`, `twelveBar`, `fundamentals`, `harmonic7`.

**Levels.** The harmonics account stays at Beginner, in one plain hedged sentence (decision 18). *A closer look:*
I7, IV7, V7. *The math:* 4 : 5 : 6 : 7.

**Key facts.** A7 A7 A7 A7 | D7 D7 A7 A7 | E7 D7 A7 E7. On A = 110 Hz: 440, 550, 660, 770 Hz. 7/4 = 968.8¢,
31.2¢ under the fret. Always "one explanation" (decision 5): it is an account, not a settled fact.

#### Chapter 18 · One scale over three chords

**The question.** "How can I play the same five notes over all three chords, and why do some of them sting?"

**The arc.** (1) The minor pentatonic is the three roots plus their chords' ♭7s. (2) The chords change under it,
so each note changes meaning: over each chord some notes fit and some rub. (3) Count them: that count is the
form's tension and release. (4) The ♭3 against home's major 3rd is the blues' signature: not one note but an
area between two, reached by a curl. (5) Bends are how a guitar reaches between the frets, and most land on a
note that fits.

**Figures.** *18a (interactive, the app's Blues view marks):* pick a bar, see each scale note marked fits / blue
/ rubs. *18b (still, the neck):* box 1 with the three staple bends.

**On the guitar.** Box 1 in A at the 5th fret; hold C over A7, then curl it a quarter tone; bend D to E.

**Absorbs / links.** Absorbs the story of `pentatonic`, `majorPentatonic`, `bluesScale`, `fit`, `blue3`,
`bends`, and the draft `bluesLeads`.

**Levels.** *Story:* fits, rubs, the curl. *A closer look:* chord tone, tension, the blues scale's ♭5. *The
math:* the fit rule (the app's own rule, said as such) and the blue third as a pitch area with no fixed edges.

**Key facts.** A C D E G = roots A, D, E + ♭7s G, C, D. Fits (frets of harmonics 1, 3, 5, 7, 9 of the chord's
root): over A7, A E G: 3 of 5; over D7, D A C E: 4 of 5; over E7, E D: 2 of 5. No ratio is printed as a blue
note's edge (decision 5).

#### Chapter 19 · Beyond three chords *(can come later)*

**The question.** "What are the two notes that make a blues change sound like a change, and what else can I slip
in?" **The arc.** (1) Each chord's 3 and ♭7, its **guide tones**, are a tritone. (2) From chord to chord they
move by a fret or two: play only them and the whole form is audible. (3) The usual substitutes are each a pull
into I7, IV7 or V7. **Figures.** The app's move diagrams along the 12 bars (interactive by bar). **On the
guitar.** Guide tones only, on the D and G strings, through the 12 bars. **Absorbs** the story of `bluesMoves`,
`bluesSubs`, `bluesChords`. **Key facts.** A7 → D7: G → F♯, C♯ → C. E7 → A7: G♯ → G, D → C♯.

*Not in this outline:* the draft `bluesGreats`. What named players did must be sourced player by player
(DEEP-3); it is a chapter for after the review, or never, rather than one written from memory.

---

## 3. How the reference and the book live together

Two things, with one set of facts between them.

- **The book** is the reading order: the start page of the knowledge base becomes its contents page (five parts,
  the chapters under each, the reader's place remembered), with "Start at the beginning" and "Start from what is
  on screen" as the two ways in.
- **The reference** is the alphabetical list, kept, for the player who wants one answer and wants it now (goal
  G5). Every ⓘ in the app keeps opening the same short entry it opens today: a quick look-up must not land
  someone in the middle of a story.
- **An entry gets shorter, not longer.** When a chapter absorbs an article, the entry keeps its definition, its
  one table or figure, and its live sentence about what is on screen, and ends with one line: "The story:
  Chapter 5, The bargain in every fret." The narrative lives only in the chapter. The addresses of the entries
  do not change, so nothing that links to them breaks.
- **A chapter links down, an entry links up.** A bold term in a chapter opens its entry in place (a small card,
  not a page change), so the reader does not lose the thread.
- **One source for every number.** A figure's numbers and a sentence's numbers come from the same code, and the
  test that already checks every computable number in an article against the app (KB-3) covers the chapters. A
  chapter's words are in the text snapshot like the articles'.
- **Entries with no chapter stay as they are** (for example `cents`, `tensions` until Chapter 16 exists). An
  unfinished chapter is hidden; its entries simply have no "The story" line yet.
- **The help cards and tips** point at chapters where today they point at the long articles ("Reading the map"
  → Chapter 7), and at entries for terms.

One layout need follows: today the knowledge base is a drawer over the app. A chapter with a figure the reader
works needs a wider page (a reading column and a figure beside or within it). The "Show me on the map" button is
what makes that safe: the book can cover the app, because one click returns to the app in the right state.

---

## 4. The sample chapter

**Recommended: Chapter 1, "One string, many notes".** This replaces the earlier plan (task RR6.17 names *Reading
the map* as the sample), for three reasons.

1. *Reading the map* is now Chapter 7, and it leans on the six before it. As a sample it would have to be
   written twice.
2. The sample should test what is new and uncertain, which is the interactive figure, the narrated voice and the
   three layers; a restyled existing article would test none of them.
3. It is the book's front door, the chapter the reviewer will open first, and it is self-contained.

**What it needs built.**
- The chapter page: the six movements, the two folded layers that follow the level switch, the "Try it" box, the
  "Show me" button, previous and next.
- The string (figure 1a) and the note's fingerprint (figure 1b), with their numbers from one small tested
  module (modes, pluck strengths, node positions in frets).
- Sound (decided: yes): the pluck, the harmonics added one by one, any one alone, the light touch. Started by the
  reader, quiet by default, one mute for the book; the chapter still reads complete with it off.
- The computed fingerprint over time, so open question 2 can be judged the same way; a slot for one recorded
  plate if he chooses to supply one.
- Tests: the figure's numbers (nodes at 12.00, 7.02, 4.98, 3.86 frets; even harmonics zero for a pluck at the
  middle); the figure draws for all 12 roots; the chapter's words in the snapshot; one walk in both browsers
  (pluck, touch at the 12th fret, switch level, "Show me").

If Zahid likes it, Chapter 2 is the natural second sample: it carries the app's premise and the second new
figure, and with Chapter 1 it is already a satisfying short read.

**Where the two open questions matter.**

| Question | Chapters it shapes | If yes | If no |
|---|---|---|---|
| **1. Sound in the book's figures: decided, yes** | 1, 2, 5, 6 most; 10, 11, 12, 17, 18 gain | The string is heard as it moves; beats are heard, not only drawn; the drifting loop of Chapter 5 is heard sinking. A click starts every sound; nothing plays by itself. | (Not taken. The "Try it on your guitar" experiments stay in every chapter all the same: the reader's own instrument is still the proof.) |
| **2. Spectrograms** | 1 and 2 only | *Computed:* figures 1b and 2a are the spectrograms, exact, live for any root, and testable. | *Recorded images:* one or two plates in Chapters 1 and 2, labeled as recordings with what was played, beside the computed figures, which are still needed for the interaction. |

On the question still open, the recommendation as teacher: **computed spectrograms as the working figures**
(and now that the figures sound, the picture and the sound come from the same numbers, so what is seen is exactly
what is heard), and if Zahid has a good recording, one
real plate in Chapter 1 is welcome for an honest reason: a real string shows what the model leaves out (the
noisy attack, the high harmonics dying first, a slight sharpness in the upper ones), and saying so is truer
than pretending the model is the string.

---

## 5. The interactive components, for planning

**New (all in Part I).**

| # | Component | Chapters | One line |
|---|---|---|---|
| N1 | **Chapter page** | all | Six-movement layout; two folded layers that follow the level switch; "Try it" box; "Show me on the map / neck / blues" button that sets the app's state and closes the book; previous / next; contents page with the reader's place. |
| N2 | **The string** | 1 | A string summed from its first 8–12 modes; drag to pluck at any point; damped, runs only after a pluck and stops; per-harmonic on/off; a light-touch finger that leaves only the modes with a node there. |
| N3 | **Harmonic rows** | 1, 2, 4, 17 | One or more notes as rows of harmonics on a shared pitch line, named for the root on screen; coincidences lit, near-misses shown with their beat drawn at its true rate; a slider for the second note with stops at the pure intervals and the frets; a pure / frets switch; an optional time axis (the computed spectrogram). |
| N4 | **The ruler** | 3 | A string to scale with frets and the simple-fraction points; a sliding finger reading length left, ratio, note and cents from the nearest fret; an "equal lengths" mode that shows why it fails. |
| N5 | **The twelve ties** | 4 | The twelve frets above the root; a click draws that interval's tie with N3's rows; a second view lays the ties out as map steps using the map's own geometry. |
| N6 | **The drifting loop** | 5 | A chord loop played pure with shared notes held, home's pitch on a needle that sinks 21.5¢ a lap; the same loop on the frets, still. |
| N7 | **The walk and the window** | 6, 7, breakout A | The unbounded grid in the map's geometry; step by 5ths and 3rds; a dial of cents from the nearest octave of home; three preset walks; the app's window as a draggable frame; a pure / frets switch that links the twins. |
| N8 | **Tone** | every figure | The book's one sound source, built on the browser's own Web Audio, nothing loaded from elsewhere. It sounds a note as a sum of harmonics at exact frequencies (pure ratios or 12-TET), each harmonic with its own level so one can be soloed, added or removed; a plucked-string decay; several notes at once (a chord, a drone under a walk); short sequences (a loop, a scale, a move). |

**Sound: the rules every figure keeps.**
- **Started by the reader, always.** A play button or a pluck; nothing sounds when a page opens, a figure scrolls
  into view or a level changes. (Browsers, Safari most strictly, allow sound only after a click; the design
  agrees with them.)
- **Quiet by default, and gentle.** A modest starting volume, a soft start and end to every sound (no clicks),
  a limit on the total level when many harmonics or notes add up, and nothing above the range where a pure tone
  turns piercing: walks and stacks are folded into a comfortable octave.
- **It ends.** Plucks decay; a held tone or drone has a visible stop button, stops when the reader leaves the
  figure, the chapter or the tab, and never runs past about half a minute untouched.
- **One volume and one mute for the whole book,** remembered, in the same place on every page.
- **Never the only carrier.** Whatever is heard is also drawn (the beat as a swell, the drift on a needle), and
  the text does not depend on having heard it: for a silent room, a deaf reader, a lesson on a muted projector.
- **Seen and heard from the same numbers.** The frequencies a figure draws are the ones it plays, from the same
  tested functions; a test compares them, so a figure cannot show a pure 3rd and play a fretted one.
- **Honest about what it is.** The tone is a model of a string (whole-number harmonics, a simple decay), said
  once in Chapter 1. It is there to make an interval's behavior audible, not to imitate a guitar; the reader's
  own guitar does that.
- **Light.** Nothing of the sound is loaded until a figure is first played.

**Sounds worth planning by name** (each one a button in its chapter): harmonics added one by one (1); one
harmonic alone (1); pure against fretted major 3rd (2); the sweep through the octave (2); the triad pure and
fretted (2); an interval with its parent underneath (4); harmonic 7 against the ♭7 fret (4, 17); the sinking
loop (5); twelve 5ths and three 3rds missing home (6); twins a comma apart (7); and from Part II on, play this
chord, this move, this scale.

**Reused, already drawn by the app** (needed as figures inside a chapter, for the key on screen, some in steps):
a piece of the map with chosen notes and triangles (from *Key basics*); the *Key basics* build, cut into steps;
the map with scale boundary and function colors; the flat-map-to-circle roll; the move diagram for two chords;
the neck with a box, a chord shape or triads on a string set; a chord grid; the chord-scale strip; the 12-bar
strip with its fits / rubs marks.

**Constraints every component keeps.** Drawn by the app's own code, no images or libraries from elsewhere;
numbers from tested pure functions, the same ones the text is checked against; motion only as the answer to an
action, and it ends (G10); nothing loaded until a chapter is opened (the first-load budget); works in Safari and
Chrome, with keyboard and with touch; controls at the size and contrast the app's rules for small controls set.

---

## 6. Where the brief is adjusted, and why

1. **The string comes before the chord.** The brief's order is harmonics → the chord → the string simulation.
   The outline opens with the string (Chapter 1) and reaches the chord in Chapter 2: the string is the cause and
   the spectrum its read-out, and the moving string is the book's best first impression.
2. **"Intervals that are not among the root's harmonics" becomes four kinds of tie.** Taken literally the phrase
   leads to a false statement, since every fret lies near some high harmonic. The true and more useful picture
   is: the root's children (5th, major 3rd), ties read upside down (4th, ♭6), siblings under a shared parent
   (♭3, 6), and the remote ones (♭2, the tritone). It is also, exactly, the map. (Chapter 4.)
3. **The "inevitable error" has two halves, and neither is a defect.** One is arithmetic (the pure grid never
   closes: Chapter 6). The other is practical and comes first for a guitarist: even inside one key, pure tuning
   needs two versions of one note, and a fret is one wire across six strings (Chapter 5). The book calls 12-TET
   a bargain, and never tells a student their guitar is out of tune.
4. **"One reason", throughout.** That agreeing harmonics make a chord sound settled is a standard account and
   not the only one, and it fits the major chord better than the minor. The book says so where it arises
   (Chapters 2 and 17) rather than promising more than acoustics delivers.
5. **The sample chapter changes** from *Reading the map* to Chapter 1 (section 4).
6. **Scope before the review.** Nineteen chapters at the quality the brief asks for is more than should be
   rushed. Proposed: Part I and Chapters 8 and 9 (nine chapters, all seven new figures) before the reviewer's
   link; the other ten after, each hidden until done. Three are marked "can come later" outright (16, 19, and
   the players' chapter).
7. **Sound in the book meets decision 11** (no sound in this release, and the reviewer told so). Now that the
   book has sound, the reviewer's note should say that the book's figures sound and the app's own chords, moves
   and neck do not yet; a guitarist who has just heard a chord in Chapter 8 will click one on the map and expect
   the same. It is also a reason to give the book's play buttons the tuning of the frets from Part II on: that
   is the sound the app itself will make when it gets one.
8. **Recorded spectrograms meet the rule that figures are drawn by the app's own code** (F30, point 1). One
   plate, clearly a recording, is an honest exception worth making; more than that works against the rule and
   against examples in the key on screen.
9. **History needs its own check.** The names and dates in this outline (Mersenne, Sauveur, Helmholtz, Plomp and
   Levelt, Galilei, Zhu Zaiyu, Stevin, Benedetti, Euler) are the standard attributions as I know them; each is
   verified against a source before its chapter is written, and dropped if it cannot be.
