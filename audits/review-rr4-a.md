# Review RR4, pass A: tonal distance, degree names, move lines, one name per concept

Independent read of what changed since `rr4-start` in the view files and knowledge-base articles of pass A,
judged against CLAUDE.md *What counts as correct*. Date: 2026-12-14.

**Method.** A temporary vitest sweep called the app's own functions over all 24 keys and every triangle the
app draws (960 triads, `homeMap`): `movesOut` + `interpretation`, `movesIn`, `standardLine` over the bundled
move data, `noteInKey` for every degree of C major and A minor plus the raised 7th, `td` / `td12` / `kees` /
`etdFret` / `xy` from the core for every number in `td.md`, `readingMap.md` and the guide tip, and the `td` and
`vl` ⓘ facts in all 24 keys. Three screens were looked at (`?chord=G` Intermediate, `?chord=E` Advanced with
TD color, `#9m` Intermediate). Not read: `audits/`, the batch, task and feedback logs, ERRATA, commit messages,
`reference/` prose.

**Result.** No High finding. 5 Medium, 9 Low. The odd-limit definition, every number in the two articles,
the degree names and tendencies, and the rewording of the move lines all hold.

---

## Findings

### RRA1 · Medium · Every "TD" number on screen is TD₁₂, but the definition printed beside it is pure TD

**Shown.** Chord panel: "From C: VL 2 · **TD 4.74**". Outside reading (Intermediate and Advanced), changed in
this release from "TD₁₂ …" to "TD …":
"**Close by**: TD 4.74 from C, as low as some of the key's own chords. TD is this app's own measure. For two
notes it is log₂ of the interval's odd limit, Harry Partch's measure of an interval's simplicity; for two chords
it adds that up over the voices. It is a model, not a standard unit."
The same holds for the map labels, the ⓘ fact ("its TD is 8.07") and the color key.

**Derivation.** By the sentence shown, C → E is: E held, G → B = 5/4 → log₂5 = 2.32, C → G♯ = 25/16 →
log₂25 = 4.64; total **6.97** (core `td`). The number shown, 4.74, is `td12`: the same pairing with each move
priced from the `etdFret` table (8 frets = 2.371, 4 frets = 2.371), which reads G♯ as A♭ (8/5). A reader who
checks the number with the definition next to it gets a different answer. `td.md` explains TD₁₂ only at its
very end, with the one example where the two nearly agree ("4.77, against 4.75 pure").

**How often.** From C, pure TD and TD₁₂ differ by more than 0.5 for 10 of the 23 other triads:
Cm 4.64 / 4.04, C♯m 9.29 / 8.08, E♭ 6.97 / 7.69, E♭m 11.61 / 8.08, E 6.97 / 4.74, F♯ 13.93 / 15.71,
A♭ 6.97 / 4.74, A♭m 10.87 / 6.34, A 6.97 / 7.69, B♭m 11.83 / 10.53. The order changes too: pure, E (6.97) is
farther than G (4.75); TD₁₂, E (4.74) is nearer than G (4.77). Same in all 24 keys. Notes: the map labels F♯
from C as 5.2 and G as 1.6 (`etdFret`), while the new guide tip says "C–G … (TD 1.58); C–F♯ … (TD 5.49)".

**Fix.** Keep the two apart by name wherever a number is shown, as the knowledge base already does: label the
on-screen figure TD₁₂ (or say once, in `TD_IS`, "the figures shown are its 12-fret version, TD₁₂, which prices
each move by its fret step"). In `td.md` move the TD₁₂ paragraph up, and add an example where it matters
(C → E: 6.97 pure, 4.74 on the frets, because the fret cannot tell G♯ from A♭).

### RRA2 · Medium · In chord mode the neck labels put a shape's number on a different box

**Shown.** C major, chord G (`?chord=G`): the five labels read, left to right, "G (5) shape · E (1) shape ·
D (2) shape · C (3) shape · A (4) shape". With no chord the same places read "C (3) box · A (4) box · G (5) box ·
E (1) box · D (2) box". `boxes.md`: "E box (1), D box (2), C box (3), A box (4), G box (5)".

**Derivation.** The rename made the number a box's number ("box 3", "numbered from the E box", "minor pentatonic
box N"). In chord mode the code numbers the chord's shape instead (`shapeNo(sh)`), so "(5)" now sits on the open
position, which the user has just learned is box 3, and "(1)" sits on box 4. Nothing in `boxes.md` or
`keyNeck.md` says shapes carry numbers; `keyNeck.md` gives "E (1) shape" as the example, which hides the
problem because for the home chord the two numbers agree.

**How often.** Every chord except the home chord, every key.

**Fix.** A number belongs to a box only. In chord mode show "G shape" with no number, or keep the box's own
number ("G shape · box 3").

### RRA3 · Medium · "Three roots (I, IV, V)" in a minor key names the relative major's I, IV, V

**Shown.** Key basics with home A minor: "1 · Three roots (I, IV, V)", then "F · IV", "C · I · home", "G · V".

**Derivation.** In A minor the app's own numerals for F, C, G are VI, III, VII (the map on the same screen
shows "F (VI)", "C (III)", "G (VII)"), and home is Am. The key's i, iv, v roots are A, D, E. The panel's
opening line does say the steps build C major first, but the new heading puts numerals in the title and the
node still says "home" under C. Before the rename the heading carried no numerals.

**How often.** All 12 minor keys.

**Fix.** In a minor key, head it "Three roots of C major (I, IV, V)" and label C "I of C major" rather than
"home"; or give the numerals in the key (VI, III, VII) with the relative major's in the text.

### RRA4 · Medium · Move lines still shown that use a private name or a non-standard term

The filter removed 50 of the 104 lines; 54 survive. These five are still shown, each in all 12 keys of its mode:

| Move | Line shown | Problem |
|---|---|---|
| major, ♭VII → I (label "Mixolydian cadence") | "the backdoor: ♭7 climbs a whole step to 1, and 4 falls to 3" | The backdoor cadence is ♭VII7 → I (usually iv7–♭VII7–I), as the app's own line above it says ("With a 7th … it is jazz's backdoor cadence"). The row is the plain triad: two names for one move in one row, the second one wrong for the triad. |
| minor, iv → V | "the predominant hands over: the minor half cadence" | No such term. A half cadence is a phrase ending on V, whatever precedes it; iv⁶–V in minor is the Phrygian half cadence. iv → V mid-phrase is no cadence. |
| minor, VII → vii | "the passing step darkens: 2 falls to ♭2" | "The passing step" is a private name for VII. |
| major, ii → IV | "two notes stay, 2 falls to 1: the predominant widens" | "Widens" has no meaning a student can check (Dm → F: D falls to C). |
| major iii → vi, minor iv → VII | "down a fifth: one link along the chain" | "The chain" is not introduced anywhere on the screen (the circle of fifths is meant). |

**Fix.** Add `backdoor`, `half cadence`, `passing step`, `widens`, `the chain`, `hands over` to the filter until
the lines are restated; the app's own label and reason already cover each move.

### RRA5 · Medium · The TD sentence is too much for Intermediate, and sits inside a chord reading

**Shown.** At Intermediate the "Close by" bullet and the TD tooltips carry the whole of `TD_IS` (text in RRA1):
"log₂ of the interval's odd limit, Harry Partch's measure of an interval's simplicity".

**Why.** An intermediate guitarist needs: it is the app's own measure, it rates how simple the ratios between
the notes are, low means simple. log₂, odd limit and Partch are Advanced material and belong in the article.
In the chord panel the definition (39 words) is longer than the reading it is attached to (14 words).

**Fix.** Two forms of one sentence: Intermediate "TD is this app's own measure of how simple the ratios between
the notes are (a model, not a standard unit)"; the full form at Advanced and in the article. In the "Close by"
bullet, the ⓘ beside "TD 4.74" already leads to the definition: do not repeat it there.

### RRA6 · Low · "Harry Partch's measure": the attribution reaches further than Partch

**Shown.** "it is log₂ of the interval's odd limit, Harry Partch's measure of an interval's simplicity".
**Derivation.** Partch (*Genesis of a Music*, 1949: date correct) defined limits as sets by odd number (the
5 limit, the 11 limit, with 9 counted, so they are odd limits) and held that smaller-number ratios are more
consonant. The phrase "odd limit", the odd limit of a single interval as a number, and its log₂ are later
usage; the sentence can be read as giving Partch the logarithm as well. `td.md`'s "Where it comes from" is
careful; `TD_IS` is not. **Fix.** "…the interval's odd limit (a notion from Harry Partch); the logarithm and
the sum over voices are this app's own."

### RRA7 · Low · The ⓘ fact for TD picks i → V as its example in every minor key

**Shown.** "Cm → G moves only 2 half steps, yet its TD is 8.07: near for the hand, far in TD." (all 12 minor
keys; in major keys the example is I → iv.) The numbers are right (C E♭ G → B D G, VL 2; TD₁₂ 8.07). But the
chord called "far" is the key's dominant, which the VL fact beside it lists as "outside the key (C, A♭m and G)"
while the map numbers it V. True to the model, yet the first thing a student learns about TD in a minor key is
that the dominant is far. **Fix.** Prefer an example that is not the key's V (Cm → A♭m, VL 2, TD₁₂ 4.74 is the
reverse lesson; or Cm → Em), and in the VL fact do not call V "outside the key" in a minor key.

### RRA8 · Low · The note panel says the same thing twice for the 7th degree

**Shown** (Intermediate, Advanced). B in C major: "**Leading tone**: a half step under the tonic; tends up to 1."
and, under Worth knowing, "The leading tone: a half step below home, it rises to it." G in A minor: "**Subtonic**:
a whole step under the tonic; no leading-tone pull." and "Natural minor's ♭7 is a whole step below home, so it
does not pull there; raised a half step it becomes the leading tone." Both pairs are correct; the first also
names one thing two ways (tonic, home). **Fix.** Drop the major fact; keep only "raised a half step it becomes
the leading tone" in minor.

### RRA9 · Low · `vl.md`: "one finger slides a fret or two and the rest stay put"

**Shown.** "A total of 0–2 is smooth: one finger slides a fret or two and the rest stay put."
**Derivation.** From C, 7 chords are within VL 2; in 4 of them two voices move a half step each (Fm: E → F,
G → A♭; E: C → B, G → G♯; A♭; C♯m). And VL counts pitch classes, not fingers. **Fix.** "one or two notes move
a half step or a whole step in all, and the rest are held."

### RRA10 · Low · "Departure" is filtered as a private metaphor and used as the app's own label

`METAPHOR` removes any quoted line containing "departure", yet the app's own labels for I → IV, i → iv, i → v
and i → ii° read "Departure". It is not a textbook term for these moves. **Fix.** Label them by what they
are ("Tonic to subdominant", "Tonic to predominant"), or take the word out of the filter.

### RRA11 · Low · "frets" left where the rest of the sentence now counts half steps

- `td.md`: "the pairing VL takes (the fewest frets)" (VL is now defined in half steps).
- `readingMap.md`: "7a + 4b half steps above home … Two moves come back to the same fret" and "one per fret":
  fine on a guitar, but "the same note" / "one per note" is what is meant.
- `color.md` is consistent ("VL in half steps").

### RRA12 · Low · ⓘ fact for VL shows raw double accidentals

**Shown.** D♭ major: "…G♭m, B♭♭ and Dm"; F♯ major: "…D and F♯♯m"; also "E♯m" (E major, C♯ minor), "B♯m"
(B major, G♯ minor). The sentence was reworded in this release; the spelling is older. The map draws these as
A, Gm, Fm, Cm first. **Fix.** Use the name the map shows first (`shownNames`).

### RRA13 · Low · Blues ⓘ fact wording

**Shown.** "the ♭3 and ♭7 are on the frets of the 7th harmonics of the IV and the I (a fret, not the same
pitch: 31¢ apart)". True (7/4 = 968.8¢, 31.2¢ under the fret; C is the 7th harmonic of D, G of A), but "on the
frets of the 7th harmonics" does not parse at first reading. **Fix.** "the ♭3 and ♭7 are the frets nearest the
7th harmonics of the IV and the I (31¢ above them)."

### RRA14 · Low · The standard name for I, IV, V is never given

"The three roots (I, IV, V)" is now one name everywhere (Key basics, Blues basics, the legend, both articles):
good. But the textbook name, the primary triads (tonic, subdominant, dominant), appears nowhere in `src/kb` or
`src/view`, against the rule "give the standard term first". **Fix.** One clause in `keyFundamentals.md`: "the
roots of the key's primary triads".

---

## Checked and clean

- **TD is what the text says.** Core `kees(k, j)` is log₂ of the odd limit of 3ᵏ·5ʲ (product when the
  exponents share a sign, the larger power otherwise); `td` sums it over the cheapest pairing, over comma-shifted
  copies, ties to the pairing that holds more notes. Pure TD is exactly the definition.
- **Every number in `td.md`:** 3/2 → 1.58, 5/4 → 2.32, 6/5 → 2.32, 16/15 → 3.91, 9/8 → 3.17; C → G = 3.17 + 1.58
  = 4.75 with G held (core: C → D limit 9, E → B limit 3); all voices up a 5th also 4.75; VL's pairing 3.91 +
  3.17 = 7.08; TD₁₂ 4.77. "Octaves climbed in one harmonic series" holds with octaves folded (checked 3/2, 5/3,
  6/5, 9/8, 16/15).
- **Every number in `readingMap.md`:** edge lengths from `xy`: 5th 1.585, major 3rd 2.322, minor 3rd 2.322 =
  their TDs, so "every edge is drawn at its true tonal distance" is exact (for edges, as it says; C–B across a
  triangle is 3.23 on the page against TD 3.91, and the text no longer claims otherwise). 6/5 = 3/2 ÷ 5/4; C and
  E♭ are harmonics 5 and 6 of A♭; (4, −1) = 24 half steps and 81/80 = 21.5¢; (0, 3) = 12 half steps and 128/125 =
  41¢; determinant 12; C → Fm VL 2, TD₁₂ 8.07; C → G VL 3, TD₁₂ 4.77.
- **Guide tips:** C–F♯ = 45/32 = (2, 1), three edges, log₂45 = 5.49 (pure); fretted major 3rd 13.7¢ wide of
  5/4; 7th harmonic 31.2¢ under the ♭7 fret. The claim "close on the map means close to the ear" is gone
  everywhere in scope.
- **Degree names and tendencies** (`DEGREE`): tonic, supertonic, mediant, subdominant, dominant, submediant,
  leading tone / subtonic; 2 → 1, 4 → 3 (half step in major, whole step to ♭3 in minor), 6 → 5 (♭6 → 5 a half
  step in minor), 7 → 1; all worded "tends", none absolute; degrees written against the major scale (♭3, ♭6, ♭7)
  as the panel's own note says. Raised 7th in minor: named the leading tone of harmonic minor, in V and V7 only.
  Beginner sees none of the names. Matches Kostka–Payne / Aldwell–Schachter usage.
- **Rewording** (`standardLine`): 16 surviving lines were reworded; each reads correctly ("slides down a half
  step to 5", "home steps down a whole step"). No "semitone", "tone" or "colour" survives, and no rewording
  made nonsense. Every degree in every surviving and fallback line was checked against the voice that moves
  (e.g. V → vii: 5 falls to ♯4; minor V → ♯iii: 2 rises to 3; iv → ♭II: 1 rises to ♭2). Identical in all 12
  keys of each mode.
- **App's own fallback lines** (12, e.g. "III darkens to iii: ♯5 falls to 5, back inside the key"): all correct.
- **"Outside C major"** is the one wording for chords and notes; "rubs" for avoid notes in the legend,
  `keyNeck.md` and `avoidNote.md`; no "clash", "Off the … scale" or "fundamentals" left in shown text.
- **`boxes.md`:** C major boxes C 0–3, A 2–6, G 4–8, E 7–10, D 9–13 (scale checked string by string); A minor
  box 1 at 4–8; G in the G box as its D shape (xx5787) and in the E box as its C shape; root strings of the five
  shapes; minor pentatonic box numbers 1–5 = E, D, C, A, G. Box labels without a chord are right in major and minor.
- **ⓘ facts** `td`, `vl`, `scale`, `bluesScale` in all 24 keys: numbers and note names right (spelling: RRA12).
- **Legend:** "the A minor pentatonic: the three roots D A E and their ♭7s C G D" = A C D E G.
