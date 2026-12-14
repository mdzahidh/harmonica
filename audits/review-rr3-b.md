# Review RR3, pass B: chord scales and the Blues view

Independent read of what changed since `rr3-start` in `src/view/chordScale.ts`, `neckDock.ts`, `bluesPanel.ts`,
`main.ts`, `src/kb/chordScale.md` and `src/kb/majorPentatonic.md`, judged against standard chord-scale theory and
blues practice (CLAUDE.md, *What counts as correct*). Date: 2026-12-14.

**Method.** A temporary vitest sweep (deleted) called `chordScale` for every type in `CHORD_TYPES`, plus the typed
dominants 7♯9, 7♯5, 7♭5, 7♯11, 7♭13, 13♭9, on 21 root spellings in 26 keys (13 major, 13 minor), and
`bluesChordScale` for every type on every root. A verifier rebuilt each "the X scale with the chord's …" line from
its own words and compared it with the notes shown. A second sweep counted the major and minor pentatonic's notes per
string in every box of every key. Screens looked at in WebKit: D♭7♭9 in C, B7 in B♭, the Blues view at Beginner and
Intermediate (a bar clicked), the major pentatonic on the neck.

Seven findings: 2 High, 3 Medium, 2 Low. RNB6 is older than `rr3-start` but sits on the screen this pass changed.

---

## RNB1 · High · An altered dominant on a tritone-substitute root shows a scale that its own line contradicts

**Shown** (C major, type `Db7b9`, Intermediate, under the neck):
"its scale, D♭ E𝄫 F G A♭ B♭ C♭, is the C major scale with the chord's D♭ and A♭ and C♭ and E𝄫".

**Why it is wrong.** C major with those four notes put in is D♭ E𝄫 F G A♭ **B** C♭. The B♭ shown is in neither C major
nor the chord. It comes from the new tritone-substitute branch: it builds Lydian dominant (D♭ E♭ F G A♭ B♭ C♭), lays
the chord's notes over it, finds no name for the result (the ♭9 is not in Lydian dominant), and falls through, but
leaves its notes in place while the sentence written earlier for the key's scale stays (`chordScale.ts` lines 117 to
123: `notes` is overwritten before `mode` is known).

Two more things follow. The true derivation would put B and C♭ on one fret, which the function elsewhere treats as
"no scale: its notes alone" (C♯7♭9 in C does say that), so the say-less rule is bypassed. And the seven notes shown
(1 ♭9 3 ♯11 5 13 ♭7) are no scale anyone teaches as such, yet they are drawn as the chord's scale, with chips.

Other examples: D♭7♯9 in C "D♭ E F G A♭ B♭ C♭ … the C major scale with the chord's D♭ and A♭ and C♭" (C major has B);
D♭7♯5 in C "D♭ E♭ F G A B♭ C♭ … the C major scale with the chord's D♭ and C♭" (C major has E and B, not E♭ and B♭);
G♭7♭9 in C shows E♭ where the sentence implies E.

**How often.** The panel's own 7♭9: 38 chord-and-key pairs in the sweep (♭II, ♭III, ♭V, ♭VI of major keys; the five
off-scale roots of minor keys). With the typed 7♯9, 7♯5 (and +7), 7♭13: 196. Before this change the count for these
was 0 by construction.

**Fix.** Keep the Lydian-dominant notes in a local variable and assign `notes` only when the result has a name.
Then decide what an altered dominant on such a root gets: its notes alone (say less) is safe. Add the verifier as a
unit test: wherever the line says "the K scale with the chord's X", the notes equal K with X put in.

## RNB2 · High · The tritone substitute is not recognized where it is spelled the way players write it

**Shown** (B♭ major, type `B7`, Intermediate). Right panel: "Outside B♭ major · ♭II7", "B♭ ♭II7 → I Tritone
substitute (home) … the jazz alternative to V7". Under the neck, on the same screen: "its scale, B Mixolydian, is
the usual one over a dominant 7th chord (no scale of B♭ major fits it)".

**Why it is wrong.** B7 → B♭ is the tritone substitute of F7 (shared tritone A and E♭/D♯), and the app says so in
the panel. The article added in this change says "A tritone substitute … takes Lydian dominant, the scale players
use over one". Lydian dominant on B has E♯ (= F, the key's 5th); B Mixolydian has E, the 11, which the chips then
mark as the avoid note. So one screen names the chord a tritone substitute and gives it the scale the article says
it does not take. The cause: the new branch asks for a root one **letter** above a scale note
(`steps(n, root) === 1`), so only C♭7 qualifies in B♭. Lead sheets write B7, A7, E7, D7 in flat keys; C♭7, B𝄫7,
F♭7 and E𝄫7 are rarely written.

**How often.** For ♭II7 alone, 4 of the app's 12 major keys (D♭: D7, A♭: A7, E♭: E7, B♭: B7) and B♭ minor (B7).
The same happens for the substitutes of secondary dominants wherever the natural-letter spelling is the practical
one (in A♭: B7 for F7 onto B♭m). G7 in F♯ major is named; the same chord in G♭ major is not.

**Fix.** Recognize the substitute by pitch (a dominant 7th whose root is off the key and a half step above a scale
note), accept either spelling, and spell the scale from the root as typed (B C♯ D♯ E♯ F♯ G♯ A). Sweep test: for all
24 keys, a ♭II7 in each usual spelling gets Lydian dominant, and the neck line never disagrees with the panel's
"Tritone substitute" row.

## RNB3 · Medium · The article's rule for borrowed chords is not what the app does, and ♭VII is treated unlike ♭III and v

**Shown.** `chordScale.md`, new bullet: "A chord borrowed from the parallel minor where the key's notes make no
scale for it takes the minor key's: A♭ in C is A♭ Lydian." In C major the app gives: E♭, E♭maj7, E♭6, E♭add9, E♭maj9
"E♭ Ionian (major) · the C minor scale from E♭ (borrowed from the parallel key)"; Gm, Gm7 "G Phrygian · the C minor
scale from G (borrowed from the parallel key)"; but Gm6 "G Dorian · the C major scale with the chord's B♭"; and B♭,
B♭maj7 "B♭ Lydian · the C major scale with the chord's B♭".

**Derivation.** For E♭ the key's notes do make a usable scale: E♭ F G A B♭ C D is E♭ Lydian. For Gm they make
G A B♭ C D E F, G Dorian. So by the article's own condition neither should take C minor's scale, yet both do. The
reason given in the code for ♭VII (C minor's scale "would bring an E♭ that neither the chord nor the key has")
applies word for word to E♭ (C minor brings A♭) and to Gm (A♭ and E♭). Both readings exist in the literature for
♭IIImaj7 (Lydian by the chord-tones-plus-key derivation, Ionian from Aeolian), so this is a convention; what is
wrong is one rule stated and another applied, and Gm7 and Gm6 getting different scales from different parents. For
Gm7 in a major key, Dorian is also what most players use (it is ii of IV: Gm7 C7 F).

**How often.** Every major key: ♭III in five chord types, v in two (m, m7; m9 has the key's 9th and should be
checked with it).

**Fix (needs a teaching decision).** Either apply the ♭VII derivation to every borrowed chord whose notes with the
key's make a standard scale (E♭ Lydian, Gm7 Dorian), keeping C minor's only where they do not (A♭, Fm, Dø7); or keep
the behaviour and rewrite the bullet to say which chords take the minor key's scale. Say "by convention" either way.

## RNB4 · Medium · "over all three chords players mostly use the pentatonics" contradicts the major-pentatonic article

**Shown** (Blues in A, Intermediate, D7 on the neck): "numbered from D · its chord scale, D Mixolydian (the major
scale with a ♭7); over all three chords players mostly use the pentatonics and the blues scale".

**Derivation.** A major pentatonic is A B C♯ E F♯. Over D7 (D F♯ A C) its C♯ is a major 7th against the chord's ♭7,
C. The app's own article says so: "Over the IV its C♯ clashes with the chord's C, so they switch back to the minor."
Over E7 its C♯ is the 13 and A the 11, with no G♯. So "the pentatonics", plural, "over all three chords" is true
only of the minor pentatonic and the blues scale. The line is shown under each of the three chords, the IV included.

Second, smaller: "(the major scale with a ♭7)" under D7 in a blues in A does not say which major scale. A learner
in "blues in A" can read it as A major with a ♭7.

**How often.** Every key, every dominant chord in the Blues view, Intermediate and Advanced.

**Fix.** "… over all three chords players mostly use the minor pentatonic and the blues scale", and "(D major with
a ♭7, C)" built from the chord.

## RNB5 · Medium · The tritone-substitute line states a function and a resolution the app cannot know

**Shown.** "its scale, E♭ Lydian dominant, is the scale players use over a tritone substitute (for A7, resolving a
half step down to D)" for E♭7 in C; likewise A♭7 in C "(for D7, resolving a half step down to G)", A♭7 in A minor
"(… down to G)", D♭7 in A minor "(for G7, … down to C)".

**Derivation.** Only the chord and the key are known, not the next chord. D♭7 in C is read as subV7 by nearly
everyone. But E♭7 in C is as often ♭III7 (blues and rock), and A♭7 in C is ♭VI7, which usually goes to G7 as an
augmented sixth or straight home. Lydian dominant suits all of these (it is the usual scale for a dominant that
does not resolve down a fifth), so the scale is right; the stated function is one reading given as fact. The
article has the same "resolving a half step down to C" for its one example, where it is fair.

**How often.** 24 of the 24 keys: four roots in each major key (♭II, ♭III, ♭V, ♭VI), five in each minor key, types
7, 9, 13, 7♯11.

**Fix.** Say what holds whatever comes next: "Lydian dominant, the usual scale for a dominant 7th that does not
resolve down a fifth; as a tritone substitute it stands for A7 and resolves to D." Or keep the present wording for
♭II7 only.

## RNB6 · Low (older than rr3-start, on the screen this pass changed) · "the 3rds the minor lacks" overstates the major pentatonic

**Shown** (Blues view, major pentatonic picked): "A major pentatonic · the 3rds the minor lacks, no ♭7s". The right
panel on the same screen: "the three chords are dominant 7ths, and their 3rds (C♯, F♯, G♯) lie outside it".

**Derivation.** A B C♯ E F♯ holds C♯ (3rd of A7) and F♯ (3rd of D7) and not G♯ (3rd of E7). The minor pentatonic
lacks all three, so "the 3rds the minor lacks" reads as three and delivers two. The article's math section has it
right ("the 3rds of the IV and I").

**How often.** Every key. **Fix.** "the 3rds of the I and the IV, no ♭7s".

## RNB7 · Low · "two notes on every string" is not what the open-position box shows

**Shown.** `majorPentatonic.md`, new sentence: "So the neck draws it in its own five boxes … two notes on every
string." Blues in A, major pentatonic, the first box (frets 0 to 4, the one on show by default): the A string
carries A, B and C♯ (frets 0, 2, 4).

**Derivation.** The open-position box is widened to frets 0 to 4, so a third scale note falls on one string (two
strings in E). The pattern players learn there is two per string (A string: 0 and 2; the C♯ belongs to the next box).

**How often.** 5 of 60 boxes: the open box in D, E, G, A and B, among them the two commonest blues keys on guitar.
The minor pentatonic has the same extra note in C♯, E, F♯, A♭ and B (older behaviour; the article makes no such claim
there).

**Fix.** In a pentatonic's open box draw two notes per string (drop the third, highest one), or drop the clause
from the article.

---

## Smaller notes, not findings

- B♭sus2 in C is "B♭ Mixolydian · the C minor scale from B♭ (borrowed …)" while B♭ and B♭add9 are B♭ Lydian: the new
  ♭VII rule needs a major 3rd in the chord. Both scales fit the three notes; it is only uneven. Settle with RNB3.
- At Beginner the Blues neck line is "Chord A7 · A C♯ E G · in A blues" for any chord, including one clicked on the
  map that is no chord of the blues. Not changed in this pass; worth a look.

## Checked and clean

- ♭VII in every major key: B♭, B♭6, B♭add9, B♭maj7, B♭maj9 are Lydian; B♭7, B♭9, B♭13 Lydian dominant, each "the C
  major scale with the chord's B♭ (and A♭)", true note for note. A minor key's own VII and VII7 stay Mixolydian,
  "the A minor scale from G".
- Plain 7, 9, 13 and 7♯11 on a flat-spelled ♭II, ♭III, ♭V, ♭VI: Lydian dominant, spelled correctly from the root
  (D♭ E♭ F G A♭ B♭ C♭), no avoid note marked, the dominant and target named correctly (D♭7: for G7, onto C; G♭7: for
  C7, onto F; B♭7 in A minor: for E7, onto A). Slash and rootless-5th forms (D♭7/A♭, D♭ F C♭) agree.
- No scale in the sweep leaves out a chord tone; nothing threw; every "scale with the chord's …" line outside RNB1
  is literally true.
- `bluesChordScale`: 7, 9, 13 on all roots give Mixolydian with correct spelling (A7: A B C♯ D E F♯ G); non-dominant
  chords (m7, 6, sus, triads) get no scale line, only "numbered from X". Altered dominants would get a false "(the
  major scale with a ♭7)", but the Blues view has no chord box and its chords are I7, IV7, V7, so none reaches it.
- The major pentatonic's boxes sit three frets below the minor pentatonic's and are the parallel major's boxes;
  "Play the A minor pentatonic shape three frets lower", "the notes are those of F♯ minor pentatonic", "root A under
  the fourth finger" and the fifths chain A E B F♯ C♯ all check.
- Blues legend: "home: A, drawn on A minor's map" agrees with the panel; "the dotted minor 3rd out to the ♭7" is right
  (5 to ♭7 is three half steps) and at Beginner both the line and its legend swatch are solid, "the line out to the ♭7".
- Bend wording: "rubs: bend up 2 frets to E" and "bend up 1 fret to D" match the bends computed (a half or whole
  step onto a chord tone or the 9th), singular and plural correct.
- Beginner in the Blues view: no "7th harmonic" tag or its info mark, no interval row, no scale chips, no chord-scale
  line; Beginner in the Key view sees the key's scale by its plain name and no chord-scale sentence.
- `chordScale.md`: Dm7 in C Dorian, in B♭ Phrygian; E7 in A minor Phrygian dominant; A7 in C Mixolydian ♭13; A♭ in C
  A♭ Lydian: all as the app computes them.
