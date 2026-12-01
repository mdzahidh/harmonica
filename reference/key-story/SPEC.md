# Key Story app: specification

The app turns two static diagrams from Zahid's harmony notes into one interactive tool:

- **"The Major Scale as a Story"** (`diagrams/major-scale-narrative.svg`): the dynasty of fifths, and the gravity map of the three triad families with their pulls.
- **"A Minor — the home that leans"** (`diagrams/a-minor-worlds.svg`): A minor as a rootless Fmaj7, and its five worlds with their exits.

The theory behind both is in `harmony-physics-s3-s4.md` (§3 major, §3.4 the denominator rule, §3.6 the narrative, §3.7 the dynasty and the Tonnetz, §4 minor). Read it before changing any label.

## 1. The model in one paragraph

Every scale note is a just ratio p/q built only from the primes 2, 3, 5. **Denominator rule:** if q is a power of 2, the note is an octave-folded harmonic of the root (it "rests on" the root); if q has a 3 or 5, the root is instead a harmonic of a foreign fundamental, so the note pulls toward that foreign root. That one test sorts the notes into **families**, and the families have **directions**: tonic notes rest, dominant notes pull home, subdominant notes pull away. Minor is the same seven notes re-rooted on A. There, A owns only 3 of 7 notes, its triad 10:12:15 points at an absent F (the virtual root), and its own 7th cannot call it home, so it must import E7.

## 2. Data (locked)

| File | Content |
|---|---|
| `data/major.json` | C major: notes (ratio, family, overtone or undertone, home chords, place in the dynasty, pedigree, role), the three triads, pulls, progressions, narrative lines |
| `data/minor.json` | A minor from A's own chair: notes (ratio, caste, owner), harmonic-minor G♯, the rootless-Fmaj7 anatomy (10:12:15, virtual root 44 Hz), worlds, exits with voice leading, the powerless v, progressions, narrative lines |
| `data/transitions.json` | The key view's moves (P, R, L out of each chord; ranked moves in), one key-free line each, plus Newton's term and numeral changes to the app's ranking |
| `data/theme.json` | The colour code from the SVGs: home = gold, engine = blue, away = teal, hidden parent = violet, bright sibling = green; gold arrow = strongest (semitone) resolution |
| `physics.mjs` | The maths: cents, 2·3·5 factoring, the denominator rule, Tonnetz coordinates, virtual root, and the sensory-dissonance curve (Plomp–Levelt, Sethares 1993 parameters) |

**Numerals:** minor-key numerals follow the Harmonic Grid book, relative to natural minor: III, VI, VII (no flats). **Roles:** every chord has one `role` name (home, away world, return engine, hidden parent, bright sibling, passing step); `label` keeps the diagram wording. **Key-free text:** fields ending in `ByDegree` restate note-named lines in degrees and roles, for the other 22 keys; `check.mjs` verifies they name no note.

The data is written in C and A. **Transposition is by pitch class only**: every ratio is relative to the tonic, so another key is the same data with `pc + k`. Spell notes with sharps or flats by key signature (F major has B♭, not A♯).

`node reference/key-story/check.mjs` checks 657 facts: ratios, the denominator rule, the three-triad union, the dynasty, pulls, the virtual root, the chord stacks (4:5:6, 10:12:15), the comma between the two views, the landscape minima in four registers, the diagram/extension flags, the numerals and role names, and that every key-free line names no note. With an argument it checks the app's own core module: `node reference/key-story/check.mjs src/core/physics.mjs` (or a compiled `.mjs`).

### Diagram items and extensions

Every pull, exit and world carries `inDiagram` or `extension`. Items with `extension: true` are not drawn in the reference SVGs: the 2→3 pull (from the notes' resolution table), the VI → V7 exit (a footnote line in the minor diagram) and the VII world (needed to play the Andalusian descent). Step 1 draws only the diagram items; extensions appear from Step 2 on. Arrow colours follow each item's `arrow` field (`data/theme.json`): in the major diagram only 7→1 is gold; in the minor diagram each exit takes its world's colour, except iv → i, drawn grey as the soft, plagal exit. Every `arrow` value is a key of `theme.arrows`.

### Just intonation: where one note has two tunings

The data is in just ratios, and three places need care in the audio and in Step 6:
1. **Major ↔ relative minor moves D by a comma.** Re-rooted on A, the minor view keeps C, E, F, G, A and B at the same just pitch, but its D (4/3 from A) is 10/9 from C, while the major view's D is 9/8. The gap is 81/80, 21.5 cents. This is physics, not a data error (the book says the same in ch. 3: D minor needs D as A's parent, 10/9). Show it when switching views.
2. **E7's 7th.** E7 as harmonics 4:5:6:7 needs D = 7/4 above E, 31 cents below 12-TET. The scale's D is 16/9 above E, 27 cents higher. Play E7 with the harmonic 7th (`jiNote` in the data).
3. **VII (G–B–D) is not a pure triad** from the scale ratios: its fifth is a comma narrow. Retune D to 27/20 from A for that chord (`jiNote`).

### Two framings of the minor triad

The Harmonic Grid book (ch. 3) says A and C are two parents sharing one child, E. The harmony notes (§4) say A and C are both children of the absent F, so the triad points at F. Both are true: it is the same lattice, read one step further down. Show both if useful; do not merge or "fix" either (`framings` in `data/minor.json`).

## 3. The landscape

`landscape()` in `physics.mjs` is the roughness of a tone against a drone on the tonic, as a function of pitch (0–1200 cents): the Plomp–Levelt curve for harmonic tones. With the locked defaults (6 partials, amplitude rolloff 0.88), and the drone anywhere from A2 (110 Hz) to A4 (440 Hz):
- **Basins** (local minima within 3 cents): 6/5, 5/4, 4/3, 3/2, 5/3.
- **Slopes** (no minimum within 25 cents): 9/8 and 15/8 in major (the 2 and 7), 8/5 and 9/5 in minor (the ♭6 and ♭7).

What the curve shows, and what it does not:
- It separates **slope** notes from **basin** notes. In major the homeward notes (2, 7) are on the slope.
- It does **not** separate rest from away. The rest notes (3, 5) and the away notes (4, 6) both sit in basins, because roughness has no direction. In minor, C (6/5) and D (4/3) are away notes in basins, like E (3/2).
- The direction (rest vs away) comes from the **denominator rule**: C is F's 3rd harmonic, so F's basin belongs to a rival root. Show this as a second layer (for example, colour each basin by the note's owner), not as a property of the curve.
- It is not a ranking of tension. Against C the roughest scale note is D (9/8), not B; the leading tone's pull comes from its semitone distance to the octave, not from roughness.

A further minimum near 7/4 appears only in some registers (at 440 Hz it falls at 986 cents, 32 cents below 9/5), so it is not locked. The test locks every claim above. Partial count and rolloff may be user controls; the defaults are locked.

## 4. Views and interactions

Build in this order and stop after each step for Zahid to look.

**Step 1: the two diagrams, live.** Render both diagrams from the data (no copied SVG paths), matching the references in content and colour. Draw only items with `inDiagram: true`. Layout may improve.

**Step 2: inspect.** Hover or tap a note:
- ratio, factorisation 2ᵃ·3ᵇ·5ᶜ, cents, deviation from 12-TET, denominator-rule verdict, family, home chords, pedigree and role text;
- highlight its pulls, its home chords and its place in the dynasty.

Tap a chord: highlight its members, show the ratio stack (4:5:6 or 10:12:15) and its virtual root.

**Step 3: hear it.** Web Audio, no samples:
- play a note or chord over an optional tonic drone;
- a **tuning switch, just ↔ 12-TET**, so the syntonic comma (Pythagorean E 81/64 against 5/4) and the flat 7th harmonic of E7 (−31 cents) can be heard;
- an **"add the virtual root" button** for A minor: ring A–C–E, then drop in F1 (§4 experiment).

**Step 4: progressions as stories.** Play I–IV–V–I, IV–I, V–I, i–iv–V7–i, i–VII–VI–V7 (Andalusian) and i–VI:
- animate each voice-leading move (the gold arrow for semitone resolutions);
- show the story line from the data;
- let the user build a path by tapping chords; show which pulls each step resolves or creates.

**Step 5: the landscape view.** Plot `landscape()` with the seven notes placed on the curve in their family colours. Drag a note along the curve, or play a slide, to hear the roughness change. Switching major ↔ minor re-places the notes on the same curve (the tonic drone changes).

**Step 6: transitions between the two worlds.**
- **Major ↔ relative minor:** the same seven notes re-rooted; animate each note changing family and owner (C owns 5, A owns 3). In just tuning D moves by a comma (see § Just intonation).
- **Natural ↔ harmonic minor:** G → G♯ plugs the missing doorbell; the powerless v becomes V.
- **Transpose:** any of the 12 keys.
- **Dynasty walk:** step flat-ward and sharp-ward along the chain of fifths (modulation), with the circle closing.

Ideas beyond Step 6 (Zahid to choose): ear-training quiz (hear a context, then a note, name its pull); MIDI input from his guitar or keyboard to light up the note being played; export of a progression as MIDI for Logic.

## 5. Text

Use the wording in the data files. They come from Zahid's own notes and diagrams and carry his narrative ("the parent", "the engine", "the doorbell is missing"). New text: short, plain, and the same voice.
