> Copied from the vault's `music/notes/harmony-physics.md`, sections 3 to 4 only (re-copied 2026-11-30 after errata round 1: E9, E10, E11, E12, E14). References to §1, §2 and §2.7 point to sections not copied: §1 is the harmonic series table, §2.7 the tritone. Read-only.

## 3 · The major scale, note by note (Zahid's core question)

Just-intonation ratios for C major:

| Degree | Note | Ratio | Harmonic pedigree                                                 | Verdict on "harmonizes with root"                             |
| ------ | ---- | ----- | ----------------------------------------------------------------- | ------------------------------------------------------------- |
| 1      | C    | 1/1   | the root                                                          | —                                                             |
| 2      | D    | 9/8   | harmonic 9 = 3×3 (a 5th above the 5th)                            | YES — Zahid's intuition ✓ (but "grandchild": consonant via G) |
| 3      | E    | 5/4   | harmonic 5                                                        | YES — direct overtone                                         |
| 4      | F    | 4/3   | **NOT an overtone of C** — instead **C is the 3rd harmonic of F** | Inverse relation — Zahid's doubt ✓                            |
| 5      | G    | 3/2   | harmonic 3                                                        | YES — strongest non-octave                                    |
| 6      | A    | 5/3   | **not an overtone of C** — A is the major 3rd (5th harmonic) of F | Inverse-family — doubt ✓                                      |
| 7      | B    | 15/8  | harmonic 15 = 3×5 (major 3rd of the 5th)                          | YES-ish — distant direct overtone                             |

**The pattern:** every ratio is built only from primes 2, 3, 5 (octave, fifth, major third). The scale splits into two families:

- **Overtone family (2, 3, 5, 7):** derived *upward* from C — powers of 3 and 5. These rest on the root.
- **Undertone family (4, 6):** derived *downward* — F is the note that *contains C in its own harmonic series*, and A is F's major third. These notes don't rest on C; C rests on them.

This is not a technicality — it's audible and it IS functional harmony:
- G (overtone) sounds *supported by* C → dominant feels like tension that belongs to home.
- F (undertone) sounds like it *wants to be its own root* → subdominant's "pulling away" feel. Play C then F: F doesn't sit inside C; it tugs the tonal center toward itself.
- The amen cadence (F→C) and the V→I cadence are the two directions of the same physics.

**The tidiest derivation of the whole scale:** take the strongest relation (the 5th) once in each direction from C — giving F ← C → G — and build the harmonic-series triad (4:5:6) on each:
- F–A–C, C–E–G, G–B–D
Union = C D E F G A B. **The major scale is three interlocking major triads.** Nothing else needed. Every note is the 1, 3, or 5 of the tonic, dominant, or subdominant. (This also explains why I, IV, V harmonize "everything" in folk/blues/country: together they literally contain the scale.)

### The 2nd and 7th, honestly

Zahid guessed they harmonize — true with nuance:
- D (9/8) is two perfect 5ths up (C→G→D). Alone against C it's mildly dissonant (whole tone = adjacent-ish harmonics 8:9) but it *belongs* — the ear hears the lineage through G. Sus2 chords work because of this: clearly consonant-adjacent, but unresolved.
- B (15/8) is a 5th + a major 3rd (C→G→B). As harmonic 15 it's a real overtone but a weak/high one; against C alone it is tense, and it sits a semitone under the octave: that adjacency is the pull. (It is not the roughest note against C. On the Plomp–Levelt curve D is rougher, and B ranks 2nd to 4th depending on register; corrected 2026-11-30, errata E11.) Its consonance is *contextual*: inside G's triad it's smooth; its adjacency to C is exactly the "leading tone" pull that makes V→I resolve.

Rule of thumb: **low harmonic number = consonant in isolation; higher composite numbers (9, 15) = consonant by inheritance, tense in isolation, and that tension is what makes music move.**

## 3.4 · Zahid's denominator rule (added 2026-08-22)

Zahid's own formulation, verified: for a scale note at ratio p/q (lowest terms) to the root —

- **q a power of 2** (1, 2, 4, 8…) ⇔ the note is an octave-folded harmonic of the root: it's harmonic p, dropped log₂(q) octaves. Scale check: 9/8, 5/4, 3/2, 15/8 ✓ — the overtone family.
- **q containing an odd factor** (the 3 in 4/3 and 5/3) ⇔ the note is NOT in the root's series. Both notes are instead harmonics of a **common fundamental at f/q**: the root is its q-th harmonic, the note its p-th. For the 4th: f/3 *is* low F — C is the 3rd harmonic of F. For the 6th: same ancestor F, with A as its 5th harmonic (F's major third).
- Refinement: the test is "power of two," not merely "even" (a denominator of 6 is even but hides a 3 — e.g. septimal 7/6). In the major scale the two happen to coincide.
- Numerator layer: if p is a power of 2 (4/3), the upper note IS the common fundamental octave-shifted — the 4th literally is the foreign root (why a bare 4th sounds like a suspension wanting to resolve to IV). If p has odd factors (5/3), the note is a member of the foreign family, not its root.
- Prime factors = family tree: every 3 = a fifth-step, every 5 = a major-third-step, 2s = octaves. **Denominator = ancestry test; numerator = which descendant.**

## 3.5 · The 6th, a closer look (added 2026-08-22)

The 6th (A in C) is the scale's most interesting citizen:

- **Consonant without being an overtone.** 5/3 is a very simple ratio — consonance only needs *aligned partials*, not membership in the root's series (every 3rd harmonic of A meets every 5th of C). Direction doesn't matter for smoothness; it matters for *gravity*. So A sounds sweet over C, yet doesn't rest on it.
- **Two rival derivations, 22 cents apart.** By stacked fifths C→G→D→A: 27/16 (906¢, "Pythagorean 6th"). As F's major third: 5/3 (884¢). The gap is the syntonic comma (81/80) — the 6th is the scale's most tuning-ambiguous note. ET splits the difference at 900¢. (String players intonate it differently depending on harmonic context; a fretted guitar can't.)
- **Home chord: IV only.** In the three-triad construction, each note lives in specific triads: C→I,IV · D→V · E→I · F→IV · G→I,V · A→**IV only** · B→V. So in I-IV-V accompaniment, the moment a melody lands on the 6th, the harmony *must* be on IV (or treat A as a color tone). The 6th is the subdominant family's calling card — hearing A over a C context is what "IV-ness" sounds like.
- **The shadow tonic.** A is the root of vi (A minor), the relative minor — the same seven notes reorganized around the 6th degree. The deceptive cadence V→vi works because vi shares two notes with I (C, E) but re-roots them on A: home's furniture, different house. Sad reprises of happy songs = pivot the same material to the 6th.

## 3.6 · The narrative layer (added 2026-08-22)

Zahid's goal: musical intuition as *story*. Validated framing — the scale's seven notes form three castes, matching the three generating triads:

- 🏠 **Tonic family (1, 3, 5)** — at rest. Home's furniture; phrases can end here.
- 🧭 **Dominant family (7, 2, +5)** = members of the V chord — tension pointing **homeward** (centripetal). 7 is the doorknob (leading tone, rises to 1); 2 falls to 1 or rises to 3.
- 🌄 **Subdominant family (4, 6, +1)** = members of the IV chord — tension pointing **away** (centrifugal). 4 leans down to 3 or asserts F; 6 falls wistfully to 5.

Correction to first draft of the intuition: 2 and 7 are home-*blooded* but not at rest — allegiance ≠ stability. Both castes are tension; direction differs.

**Stepwise resolution table (most of melody-writing):** 2→1 or 3 · 4→3 · 6→5 · 7→8.

**The archetype:** I → IV → V → I = home → departure → crisis-pointing-home → homecoming. The hero's journey in ratios; why it carries thousands of songs.

**Pivot stones:** C lives in I and IV; G lives in I and V — dual citizens a storyteller stands on while choosing the tale's direction.

**Landscape check (2026-11-30, errata E10).** The roughness curve against a C drone (Plomp–Levelt, harmonic tones) has its basins at 6/5, 5/4, 4/3, 3/2 and 5/3, and none near 9/8 or 15/8. So it separates **slope** notes (2, 7) from **basin** notes, but it puts the rest notes (3, 5) and the away notes (4, 6) in basins alike: roughness has no direction. What makes F's basin a *rival* one is the denominator rule (C is F's 3rd harmonic), not roughness.

One-line version: *4 and 6 pull away toward the parent; 2 and 7 pull back toward home; only 1, 3, 5 rest — music is the art of scheduling those pulls.*

![[major-scale-narrative.svg]]
*The narrative in one picture: dynasty of fifths (top) + gravity map of the three triad-families (bottom). Source: `assets/major-scale-narrative.svg`.*

## 3.7 · The lineage of fifths and the Tonnetz (added 2026-08-22)

Zahid's tree intuition (away-world F = parent, home C = child, return-engine G = child-of-home via V) — verified and extended:

- **The parent relation chains.** "X's 3rd harmonic = Y" generates a dynasty: F → C → G → D → A → E → B. Those seven nodes ARE the C major scale (Pythagorean derivation). Home sits second from the top: one ancestor (F), five descendants.
- Generation distance tracks tension against home: D grandchild, A great-grandchild, B most remote (the restless leading tone).
- Flat-ward modulation = toward ancestors (relaxing/darkening); sharp-ward = toward descendants (brightening/energizing). Octave equivalence closes the chain into the **circle of fifths** — now derived, not memorized.
- **Caveat → next structure:** the pure chain yields Pythagorean E (81/64); the ear prefers the direct 5th harmonic E (5/4); gap = syntonic comma (22¢). There are really TWO parent-relations (×3 fifths, ×5 major thirds). Two axes → the **Tonnetz** lattice (Euler 1739): fifths horizontal, thirds diagonal; every triad = a triangle; progressions = paths; smooth progressions share triangle edges (C→Am), jarring ones teleport. The fifths-tree is the Tonnetz's spine.
- [ ] TODO: render a proper Tonnetz + dynasty-tree SVG wall chart.

## 4 · Minor

Natural minor (A minor = C major's notes, from A): ratios from A: 1, 9/8, 6/5, 4/3, 3/2, 8/5, 9/5.

![[a-minor-worlds.svg]]
*A minor's map: the rootless-Fmaj7 anatomy (top) and its five worlds with their exits (bottom). Source: `assets/a-minor-worlds.svg`.*

### A minor from A's own chair — the denominator rule applied to minor (2026-08-23)

Everything above views Am from C major's world (relative minor, rootless Fmaj7, ♭VI/III). Zahid asked for the *inside* view. Ratios of A natural minor to A, factored:

| Degree | Note | Ratio | Denominator | Family |
|---|---|---|---|---|
| 1 | A | 1/1 | — | home |
| 2 | B | 9/8 | 2³ | **A's own** (harmonic 9 = two fifths, A→E→B) |
| ♭3 | C | 6/5 | 5 | **F's** (C = F's 3rd harmonic) |
| 4 | D | 4/3 | 3 | **D's own** (A is D's 3rd harmonic) |
| 5 | E | 3/2 | 2 | **A's own** (harmonic 3) |
| ♭6 | F | 8/5 | 5 | **F itself**, octave-shifted (numerator 2³ — same role the 4th plays in major) |
| ♭7 | G | 9/5 | 5 | **F's** (G = F's 9th). Alt derivation 16/9 → two fifths below A, i.e. still foreign. |

**The inversion:** C major's tonic owns five of seven degrees (1,2,3,5,7); A minor's owns **three** (A, B, E). Four belong elsewhere — and the ♭3 that *defines minor's quality* is F's, not A's.

**Two ancestors, not one.** A is contained by D (via fifth) *and* by F (via major third), both inside its own scale. C major had exactly one in-scale ancestor (F). Two absent parents pulling different directions = the structural source of minor's instability.

Castes from A's chair:
- 🏠 **Rest: A, E only** — a bare fifth is the whole stable furniture; even the tonic triad is ⅔ home, ⅓ borrowed.
- 🧭 **Homeward: B** (9/8, grandchild via E). **The doorbell is missing**: minor's 7th is G at 9/5 — a whole tone below A, in F's family — it leans away rather than pulling home. That hole is precisely what harmonic minor plugs by raising G→G♯.
- 🌄 **Away: D** (claims rootship), **F** (the ancestor containing you), **C, G** (F's household).

One-line narrative: *you are home, but the only rest you own is your fifth; the note that colours you belongs to your father; your seventh does not call you back; and two ancestors pull from opposite sides.* Major departs from a house it owns — minor is a house whose deed is held elsewhere.

### Why "maj7" (added 2026-08-23)

A seventh chord names two things: the triad's quality **and which seventh** sits on top. Over F: E = **major** 7th (15/8) → Fmaj7; E♭ = minor 7th → F7 (dominant); with A♭ → Fm7. So "maj7" specifies the *big* seventh, a semitone under the octave — it is not restating that the triad is major.

Narratively: **E is F's leading tone**, so Fmaj7 is a home chord containing its own doorbell — rest and longing in one object (why maj7 sounds wistful, not settled). A minor is that chord with the resting place deleted: the yearning without the arrival. Hence two distinct moves — **Am → F** (E rises to F: ache released, full arrival) vs **Am → Fmaj7** (root revealed, E retained: bittersweet, resolution and unresolution at once).

### The minor triad's virtual root is the IV (Zahid's derivation, 2026-08-23)

A minor = A–C–E = **10:12:15**. Divide to the common fundamental: 1/10 of A440 = 44 Hz = **F1**. So the minor triad's implied fundamental is the note a major third *below* its root — F for Am — and crucially it is **not one of the notes played**. Compare major (4:5:6), whose virtual root IS the played root, two octaves down. Correction to the earlier "no single-series home": there *is* a home, but it's remote (10th harmonic vs 4th) and absent from the chord — that's the precise source of minor's darkness and root-ambiguity.

Harmonic pedigree of Am's notes (correcting a common mix-up):
- **A = F's 5th harmonic** (major third above F) — strong
- **C = F's 3rd harmonic** (fifth above F) — strong
- **E = A's 3rd harmonic** (strong), and only F's 15th (faint)
So two of three notes belong strongly to F, the third anchors to A: the chord is a genuine tug-of-war between two parents. Neatest statement: **A minor = Fmaj7 (F–A–C–E) with the root removed** — you're playing a rootless Fmaj7 and the ear hunts for the missing F.

Consequence: **Am → F sounds like a resolution** because the missing fundamental arrives in the bass; A and C are held, and E rises a semitone to F (strongest voice-leading step). Caveat: that's a *revelation*, not a cadence — looping Am–F leaves the tonal center genuinely ambiguous (A minor with bVI, or F with iii), decided by bass/duration/repetition. Natural minor's textbook resolution is E7→Am, which must borrow G♯ from harmonic minor because natural minor owns no leading tone.

Experiment: ring A–C–E, then add a low F underneath (click into place = virtual fundamental arriving); repeat with a low A instead (re-roots, darker). Same three notes, two parents.

- **Minor 3rd = 6/5** — the gap between harmonics 5 and 6. Still a simple ratio (consonant), but crucially the minor triad is **10:12:15** as a stack — it is NOT a segment of one harmonic series. A major triad (4:5:6) points at a single virtual fundamental; a minor triad's implied fundamental is distant and ambiguous. Same smoothness, less "pointing home" → the darker, unresolved color isn't cultural, it's arithmetic.
- Elegant symmetry: the minor triad is the major triad *mirrored* (major = 5th split as M3+m3 from the bottom; minor = the same two thirds in reverse order). Riemann's "undertone" theory formalizes this: minor is major seen in a mirror, which rhymes with the overtone/undertone split inside the major scale itself (§3).
- Harmonic/melodic minor are patches: natural minor's 7th (9/5, a whole tone below the octave) doesn't lead; raising it back to a leading tone (harmonic minor) reinstates the V→I physics at the cost of the exotic aug-2nd gap.

### Why E7 is minor's return engine — the imported dominant (Zahid's question, 2026-09-09)

Zahid's observation: the chord that returns you to Am is E **major**, usually E7 — and E major
is not in A natural minor. Correct, and the foreignness *is* the mechanism. Minor cannot
generate its own resolution from inside itself; it has to import one.

**Two engines, separable.** They're usually taught as one thing. They aren't:

| Chord | Notes | Supplies | What it does |
|---|---|---|---|
| Em (diatonic v) | E G B | nothing | consonant triad, no semitone, no tritone → succession, not cadence |
| **E** (major triad) | E G♯ B | **leading tone G♯** | manufactures the missing semitone below the tonic → "go up" |
| **E7** | E G♯ B D | leading tone **+ tritone G♯–D** | "…and there is exactly one place to go" |

The triad already does most of the work; the 7th sharpens the aim. This is why the raised 7th,
not the added 7th, is the historically primary move.

**The physics: E7 is a single string's spectrum.** Take the harmonic series on E (§1's table,
transposed):

| Harmonic | Ratio to E | Note | vs 12-TET |
|---|---|---|---|
| 4 | 1/1 | E | ✓ |
| 5 | 5/4 | G♯ | −14¢ |
| 6 | 3/2 | B | +2¢ |
| 7 | 7/4 | D | **−31¢** (between frets) |

**E7 = harmonics 4:5:6:7.** It is not a construction — it's the first four distinct pitches
nature hands you off one vibrating string, exactly as the major triad is 4:5:6 (§1). So the
dominant seventh is *maximally natural as a sonority while being maximally unstable as a
function*. That contradiction is the engine. (The −31¢ 7th is also why a dominant 7 sounds
simultaneously rough and deeply right, and why the blues lives there — same partial as §1's ≈B♭.)

**Why natural minor is powerless here.** From §4's table, minor's 7th is G at 9/5 — a whole tone
below A, in F's family. "The doorbell is missing" stated in interval terms: a semitone is the
strongest melodic pull because the two pitches are close enough that the ear stops hearing the
lower as an independent tone and hears it as a *deviation from* the upper. A whole tone doesn't
do that. Em also contains no tritone (m3 + P5 = stable). Nothing to resolve.

**The tritone, and which way it resolves** — closes the §"Open questions" item. In 12-TET G♯–D is 600¢,
the √2 split of the octave, which has no ancestry (full treatment in **§2.7**). Tuned as
E7 = 4:5:6:7 it is **7:5 (582.5¢)**: G♯ and D are E's 5th and 7th harmonics, so the denominator
rule points straight at **E**, the dominant root (with the scale's own D, 4/3 from A, it is 64/45,
609.8¢). Corrected 2026-11-30, errata E12. Direction is set by **spelling**, not taste:

- **diminished 5th** (G♯ below D) **contracts inward** → G♯↑A, D↓C
- **augmented 4th** (D below G♯) **expands outward** → D↓C, G♯↑A

Either way the pair lands on **A and C — the root and ♭3 of the tonic triad.** The tritone
doesn't merely resolve; it *contracts onto A minor*.

Because the tritone is symmetric it belongs to **two** dominant sevenths — G♯–D also sits inside
B♭7 (B♭ D F A♭, where A♭ = G♯). That shared interval is the whole basis of tritone substitution.

**The dominant is mode-neutral.** E7 resolves equally well to A major (D→C♯) or A minor (D→C);
G♯→A either way. So G♯ is *not* "borrowed from A major" — the dominant belongs to neither mode
and points at both. Minor's situation isn't theft, it's that minor is the mode which must import.
