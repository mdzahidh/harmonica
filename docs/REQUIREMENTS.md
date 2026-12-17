# Tonnetz: requirements (the spec of what the app must do)

Each requirement is one testable statement. It names the goals it serves ([GOALS.md](GOALS.md)), its priority
(**M**ust / **S**hould / **C**ould), its status (✅ built · 🟡 partly built, or built with a known fault · ⬜ a
gap) and what verifies it. Each belongs to a feature in [FEATURES.md](FEATURES.md). `bin/goal-health` reads
these tables, runs the linked tests and scores each goal and feature, so keep the table format exactly.

[SPEC.md](../SPEC.md) remains the specification of the locked map (geometry, numbers, color code). The MODEL
requirements below point at it and do not restate it.

**Verified by.** Each link is written in backticks:
- a unit test as `` `alias: title` ``, where the title is a test's or a `describe` block's (a block links all
  its tests);
- a ui-check scenario as `` `ui-check: name` `` (`bin/ui-check --list`). Its result is kept for each browser,
  and it must pass in all of them (WebKit, which is Safari's engine, and Chromium);
- an automated audit check as `` `audit: name` `` (`bin/audit`);
- last, in plain text, `manual: what to check by hand`. A manual check can sit beside an automated test but
  does not replace one: a built requirement with no automated test is listed as untested.

**Open findings** against a requirement are not written here. They are in
[audits/FINDINGS.md](../audits/FINDINGS.md), each naming its requirement, and the dashboard shows them beside it.

Aliases (files in `tests/`):

| alias | file | alias | file |
|---|---|---|---|
| core | tests/core.test.ts | theory | tests/theory.test.ts |
| trans | tests/transitions.test.ts | res | tests/resolutions.test.ts |
| panel | tests/chordPanel.test.ts | chord-text | tests/chordText.test.ts |
| half | tests/halfSteps.test.ts | notes | tests/notes.test.ts |
| scale | tests/chordScale.test.ts | voic | tests/voicings.test.ts |
| home | tests/homeMap.test.ts | story | tests/keyStory.test.ts |
| blues-ctx | tests/bluesContext.test.ts | blues-moves | tests/bluesMoves.test.ts |
| kb | tests/kb.test.ts | process | tests/process.test.ts |
| facts | tests/infoFacts.test.ts | read | tests/chordRead.test.ts |
| plain | tests/plainWords.test.ts | guard | tests/guard.test.ts |
| moves | tests/moveLines.test.ts | changes | tests/changes.test.ts |
| book | tests/book.test.ts | dock | tests/neckDock.test.ts |
| sweep | tests/panels.test.ts | shapes | tests/chordShapes.test.ts |
| themes | tests/themes.test.ts | rr2 | tests/chordPanelRR2.test.ts |
| note-panel | tests/notePanel.test.ts | blues-panel | tests/bluesPanel.test.ts |
| halo | tests/halo.test.ts | slide | tests/slide.test.ts |
| book-format | tests/bookFormat.test.ts | book-figures | tests/bookFigures.test.ts |
| book-figures-3 | tests/bookFigures3.test.ts | book-figures-5 | tests/bookFigures5.test.ts |
| kb-book | tests/kbBook.test.ts | kb-link | tests/kbLink.test.ts |
| td12 | tests/td12.test.ts | | |

**Rules:**
- Every feature change adds or changes requirements here, with tests, in the same change.
- A requirement that serves no goal is removed, along with the feature behind it.
- A requirement about what the app *says* is checked against standard theory and playing practice
  (CLAUDE.md, *What counts as correct*), never against the book or the app's own earlier text.

---

## G1: Correct and sound

### THEORY — What the app says about harmony holds

| ID | Requirement | Goals | Pri | Status | Verified by |
|---|---|---|---|---|---|
| THEORY-1 | Every chord is named by its numeral in the home key as standard analysis writes it: upper case major, lower case minor, minor keys on the one count against the major scale (i ii° ♭III iv v ♭VI ♭VII, V and vii° on the raised 7th: decision 26), accidentals against the key, applied chords as V/x. | G1 | M | 🟡 | `panel: numerals in the home key, for any chord`, `panel: numerals of chords with no type of their own`, `trans: numerals: classical minor (III VI VII, raised 7th unmarked), accidentals against the key`, `blues-ctx: names the numeral from the root, minor in lower case`, `ui-check: map-note-names`, `read: THEORY-1, THEORY-4: numerals, voice lines and words after a respelling (the fresh read of RR2, RR2.23)`, `home: THEORY-1, SPELL-1: the circle of fifths in minor keys (the fresh read of RR2, RR2.25)`, `read: numerals as analysis writes them (RR6.7)`, `blues-ctx: the Blues map counts as its panel does`, `rr2: RR6.18: the chord panel, second fresh read, all 24 keys at the three levels`, `facts: ⓘ facts, RR6.19` |
| THEORY-2 | A chord's function (tonic, subdominant, dominant) and its role line are those of functional harmony, in major and in minor. The V of a minor key is its dominant on the map, in the panel and on the neck alike. | G1, G9 | M | ✅ | `read: every target is a major or minor triad of the key a half step above one of its notes, spelled from its leading tone`, `read: V uses the raised 7th, the leading tone; v and VII have none, and VII is also V of III`, `home: the major triad on the 5th has the numeral V and the dominant color, in all 12 minor keys; v keeps its own`, `scale: V and V7 are never "outside"; their scale is Phrygian dominant, the 5th mode of harmonic minor; V7 has its avoid note`, `read: THEORY-2: a diminished 7th the key does not hold is not its triad’s job (the fresh read of RR2, RA6)`, `read: THEORY-2: a respelled leading-tone 7th says whose notes it holds (the fresh read of RR2, RA15)`, `plain: Beginner’s move names, each true of its row (RR5.11)`, `ui-check: minor-function-colors`, `home: function colors and words in a minor key (decision 22, RR6.13)`, `sweep: RA21: the minor v is a weak, modal pull home everywhere, never "does not pull home"`, `facts: RRA7: a minor key’s V is its own in the ⓘ facts (decision 22)`, `note-panel: Scale boundary: a minor key’s V is not dimmed as outside (RR6.19)`, manual: review audit, `rr2: RR6.18: the chord panel, second fresh read, all 24 keys at the three levels` |
| THEORY-3 | Where a chord goes: its resolutions and cadences are named and ordered as the standard cadences teach them, the commonest first, and a cadence keeps its name only where its numerals hold. | G1, G5 | M | ✅ | `res: resolutions`, `res: resolutions read in a home key`, `ui-check: borrowed-goes`, `read: THEORY-3: borrowed ♭VI and ♭II say where they go (K32)`, `read: THEORY-3: the German 6th only on ♭6, spelled from it (the fresh read of RR2, RA1)`, `read: THEORY-3: no cadence closes on a diminished chord (the fresh read of RR2, RA2)`, `read: THEORY-3: where it goes, the backdoor and the home first (the fresh read of RR2, RR2.22)`, `plain: Beginner’s move names, each true of its row (RR5.11)`, `read: borrowed, outside and home, said only where true (RR6.10)`, `sweep: RA24: a chord from outside the key lists where it can go, not what the ear expects`, `rr2: RR6.18: the chord panel, second fresh read, all 24 keys at the three levels` |
| THEORY-4 | Every voice move the app prints (a note kept, a note moved and by how many half steps) is true of the two chords' notes. | G1 | M | ✅ | `trans: voice leading pairs one to one, the fewest frets: G7 → C`, `theory: dominant seventh and tritone substitute`, `theory: V7 → I and V7 → i: each voice of the dominant 7th, by step`, `trans: the dominant 7th: its tritone`, `half: every move changes one note by a half step and keeps the size`, `res: a resting major chord: its lines name only what the two chords hold`, `trans: the move tables say what the chords do`, `trans: the tritone substitute’s line in the resolution table uses players’ names`, `ui-check: aug-second`, `read: THEORY-4: an augmented 2nd in a voice is said, from Intermediate (K16, decision 1)`, `read: THEORY-1, THEORY-4: numerals, voice lines and words after a respelling (the fresh read of RR2, RR2.23)`, `plain: Beginner’s move names, each true of its row (RR5.11)`, `moves: a count of notes held is true of the row (THEORY-4)`, `rr2: RR6.18: the chord panel, second fresh read, all 24 keys at the three levels` |
| THEORY-5 | Each chord type's notes, intervals and one-line description are true of that type, and are shown for no other. | G1 | M | ✅ | `notes: chords on a root`, `chord-text: reads every chord type of the panel as the panel builds it`, `res: a resting major chord: its lines name only what the two chords hold`, `chord-text: a slash chord over a bass that is no chord tone (R7C3)`, `scale: upper triads and scales name what they are (R7D10, R7D11, R7D5)` |
| THEORY-6 | The one-step moves (parallel, relative, leading-tone exchange), the chromatic mediants, the slide and the hexatonic pole are those of neo-Riemannian theory, each its own inverse. | G1, G8 | M | ✅ | `theory: P, R, L are reflections across the three edges`, `res: chromatic moves`, `half: THEORY-6: half- and fully diminished 7ths, in the right keys (the fresh read of RR2, RA7)` |
| THEORY-7 | The keys that contain a chord, a key's relative and its parallel are right in all 24 keys, and a theoretical key is shown as the key players write. | G1 | M | ✅ | `theory: keys that contain a triad`, `theory: key tonics as the map spells them` |
| THEORY-8 | A chord's scale, tensions and avoid notes follow chord-scale theory: the key's scale from the chord's root where the chord is in the key, the usual scale for it elsewhere, and said so. A minor key's home minor-major 7th takes melodic minor first, harmonic minor second (decision 31). | G1, G3 | M | 🟡 | `scale: the chord scale`, `scale: decision 31 (RR2D20): a home minor-major 7th takes melodic minor first, harmonic minor second`, `scale: avoid notes: a half step above a chord tone`, `scale: triads over the root`, `scale: THEORY-8: "borrowed from the parallel key" is said only of a chord the parallel key holds (G17)`, `scale: THEORY-8: "harmonic minor" only for the harmonic minor scale (the fresh read of RR2, RA4)`, `scale: THEORY-8: no scale with two names on one fret (the fresh read of RR2, RA5)`, `scale: THEORY-8: a dominant 7sus4 keeps the key’s Mixolydian (the fresh read of RR2, RA16)`, `scale: G7, G14: the Blues view’s scales`, `ui-check: blues-scales`, `scale: G15: a major key’s ♭VII takes the chord’s notes with the key’s (decision 8); a tritone substitute Lydian dominant`, `scale: the fresh read of RR3: the tritone substitute’s scale (RNB1, RNB2)`, `scale: upper triads and scales name what they are (R7D10, R7D11, R7D5)`, `scale: the same chord, the same scale (R7D8, R7D9)`, `rr2: RR6.18: the chord panel, second fresh read, all 24 keys at the three levels` |
| THEORY-9 | A note's degree, its place on or off the scale and the key's chords that hold it are right, and the heading and the description agree. | G1 | M | 🟡 | `notes: a note in a key`, `home: in all 24 keys, every note drawn: the panel’s name is the map’s first line, and its heading and description give one degree`, `home: a minor key’s notes are numbered against the major scale: A minor is 1 2 ♭3 4 5 ♭6 ♭7, its raised 7th 7`, `home: SPELL-1: a double sharp the key spells is its first name (the fresh read of RR2, RB1)`, `notes: RB6: A♭ in A minor is no tone of E (V): the chords are matched by spelling, not by fret`, `scale: G18: a 7♭9 with no mode in the key names the half-whole diminished scale that fits it`, `kb: N6: one name for the scale, "natural minor"`, `note-panel: the note panel and the map’s note names, all 24 keys at the three levels (RR6.19)`, `note-panel: the text snapshot: what the note panel says` |

### SPELL — One spelling rule

| ID | Requirement | Goals | Pri | Status | Verified by |
|---|---|---|---|---|---|
| SPELL-1 | Notes and chords are spelled by letter and interval, never by fret, and the name a user typed or clicked is the name shown. | G1, G9 | M | ✅ | `theory: spelling by interval`, `chord-text: keeps the spelling typed, so G♯ and A♭ are different places`, `story: one lattice, one spelling with the Tonnetz view`, `home: the key’s diminished chord, spelled from the key`, `chord-text: keeps C♭, F♭, B♯ and E♯ as typed (C♭ is IV of G♭ major, VI of E♭ minor)`, `ui-check: type-chord`, `ui-check: note-names`, `home: THEORY-1, SPELL-1: the circle of fifths in minor keys (the fresh read of RR2, RR2.25)`, `facts: ⓘ facts: popups name chords and keys as the screen does (RR5.6)`, `home: one name for a note in a key (RR6.6)`, `facts: ⓘ facts name a chord the way the map draws it (R7E8)`, `blues-ctx: a triad named from the blues’ root (R7F1)`, `home: RB8: of a triangle’s two names the fret’s plain one comes first`, `rr2: RR6.18: the chord panel, second fresh read, all 24 keys at the three levels`, `note-panel: the note panel and the map’s note names, all 24 keys at the three levels (RR6.19)`, `home: RR2E9: every point on a fret of the key’s notes, faded or not, is drawn first by the key’s name` |
| SPELL-2 | Chords are spelled as players write them: no chord on a double-flat root, and no chord listed twice under two spellings. | G1, G5 | M | ✅ | `ui-check: sweep-spelling`, `ui-check: sweep-duplicates`, `trans: a chord outside the key gets its secondary dominant and substitute, spelled as players write them`, `ui-check: map-note-names`, `read: SPELL-2: one spelling rule in every section (K29, K30)`, `read: SPELL-2: a minor key’s raised 7th names only its leading-tone chords (the fresh read of RR2, RA3)`, `read: one spelling on a row (R7C10, R7D12, R7D4)`, `rr2: RR6.18: the chord panel, second fresh read, all 24 keys at the three levels`, `home: RR2E4: Beginner never names a chord from outside the key on E♯, B♯, F♭ or C♭`, `facts: ⓘ facts, RR6.19` |

### MODEL — The app's own model, locked and labeled

| ID | Requirement | Goals | Pri | Status | Verified by |
|---|---|---|---|---|---|
| MODEL-1 | The map's geometry is the locked one (SPEC §3): every edge is drawn at its true tonal distance. | G1, G8 | M | ✅ | `core: geometry (SPEC §3)`, `audit: golden` |
| MODEL-2 | VL, TD, TD₁₂, the orders and the note and chord labels agree with `golden/` in every value. | G1 | M | ✅ | `core: test vectors (SPEC §9, home = C)`, `audit: golden` |
| MODEL-3 | The physics port passes the reference check. | G1, G8 | M | ✅ | `audit: story`, `story: noteName: 44 Hz is F1 (the Am virtual root), 440 Hz is A4` |
| MODEL-4 | `reference/` and `golden/` are never edited (golden/'s TD₁₂ values were regenerated once, 2026-12-16, for TD₁₂'s redefinition, at Zahid's word), and the app reads nothing at run time: what it needs is bundled at build time. | G1 | M | ✅ | `audit: locked`, `audit: offline` |
| MODEL-5 | Where a measure or a term is the app's own (TD, TD₁₂, the map's bands, any coined name), the text says so and gives the standard term first. | G1, G8 | M | 🟡 | `audit: never-shown`, `ui-check: td-words`, `ui-check: one-name`, `facts: the VL and color facts count and call things what they are (R7E9, R7E10)`, `sweep: decision 30 (RR2D19): the app’s own move labels in lower case, the textbook cadences and the modal names keep theirs`, manual: review audit |
| MODEL-6 | TD₁₂ is the distance on the frets (SPEC §4, redefined 2026-12-16): a function of the two chords' pitch classes alone, where a note is one fret whatever its octave, comma twin or name; the notes the chords share are held; the rest are linked one to one at the least total fret price. Pure TD keeps the spelled lattice. The book and the ⓘ say what TD₁₂ is, in plain words, and how it differs from pure TD. | G1, G8 | M | ✅ | `td12: is the least total fret price over the pairings that hold the shared notes (all 1,296 pairs, against a brute force)`, `td12: holds every shared note: no link starts or ends on one, and a chord to itself is 0`, `td12: is symmetric`, `td12: depends on the notes alone, not on where the map spells them: every comma twin, every other name, gives the same`, `td12: a link is priced by its fret distance alone: G → D is 7 frets, 1.60, whichever D`, `core: test vectors (SPEC §9, home = C)` |

### SAY — It says less rather than something wrong

| ID | Requirement | Goals | Pri | Status | Verified by |
|---|---|---|---|---|---|
| SAY-1 | Notes that spell no named chord are shown as their notes and intervals only. The app claims no numeral, role or resolution for them. | G1, G2 | M | ✅ | `ui-check: typed-says-less`, `chord-text: takes the first as the root when they spell no named chord`, `read: every 3- and 4-note set on C with no named type, in any inversion, claims no numeral, role or move`, `scale: upper triads and scales name what they are (R7D10, R7D11, R7D5)` |
| SAY-2 | Text that cannot be read as a chord is refused with the reason, and the panel does not guess. | G1, G9 | M | ✅ | `chord-text: explains what it cannot read`, `ui-check: type-chord` |
| SAY-3 | A statement appears only where it holds: a role, line or resolution written for one kind of chord is never shown for a chord it is false of. | G1 | M | ✅ | `read: no role line names a quality the chord lacks, in C major and A minor, at every level`, `read: a bass note outside the chord removes the role and the moves written for the plain chord (G7/C♯ is not V7 → I)`, `read: absence is shown as absence: the panel never says "no standard role"`, `read: the four names of one chord list the same targets, in every key`, `read: SAY-3: lines written for a triad only where the chord is that triad (the fresh read of RR2, RR2.21)`, `read: borrowed, outside and home, said only where true (RR6.10)`, `voic: the neck: triads, the box at the nut, grips (RR6.11)`, `chord-text: RA25: a triad over its own 7th is the 7th chord in third inversion: G/F is G7/F, C/B Cmaj7/B, Am/G Am7/G`, manual: review audit, `rr2: RR6.18: the chord panel, second fresh read, all 24 keys at the three levels` |
| SAY-4 | Where a point is a convention, or one explanation among several, the text says so (the modal cadence names are rock and pop analysis: decision 30). | G1, G8 | S | 🟡 | `ui-check: blues-harmonics`, `sweep: decision 30 (RR2D19): the app’s own move labels in lower case, the textbook cadences and the modal names keep theirs`, `kb: every number in an article that the app can compute agrees with it`, `home: function colors and words in a minor key (decision 22, RR6.13)`, manual: review audit |
| SAY-5 | The app's text names neither the book, the private notes nor a developer path, and text taken from the key-story notes is shown only once checked against standard theory. | G1 | M | 🟡 | `audit: never-shown`, `trans: every chord in every key`, `ui-check: key-roles`, `trans: RR4.4 (K33, decision 3): the notes' metaphors are not shown, in any key`, `notes: RR4.4 (K33, decision 3): a note of the key shows its degree name and tendency, in standard terms` |

## G2: Learning by doing, at every level

### LVL — Three levels

| ID | Requirement | Goals | Pri | Status | Verified by |
|---|---|---|---|---|---|
| LVL-1 | One switch sets the level everywhere (Beginner, Intermediate, Advanced), and the app starts at Intermediate. | G2, G9 | M | ✅ | `ui-check: first-load`, `ui-check: levels` |
| LVL-2 | A higher level only adds: every move listed at one level is listed at the next. | G2 | M | ✅ | `ui-check: sweep-superset`, `panel: ofNumeral: applied numerals by level` |
| LVL-3 | Beginner reads in plain words: none of the listed theory terms (`audit.json`) appears in the panel, on the map, in the Blues rows, in an ⓘ popup or in a tip. | G2 | M | 🟡 | `ui-check: sweep-beginner-words`, `ui-check: blues-words`, `plain: Beginner’s chord panel in plain, true words (RR5.1, K35)`, `blues-moves: the blues moves in a beginner’s words (B8)`, `ui-check: beginner-map`, `home: LVL-3, SPELL-1: one name per chord at Beginner`, `ui-check: beginner-popups`, `plain: Beginner’s ⓘ popups (RR5.4, H4)`, `facts: ⓘ facts: popups name chords and keys as the screen does (RR5.6)`, `plain: Beginner’s move names, each true of its row (RR5.11)`, `plain: Beginner’s degree words match the map’s note numbers (decision 19, RSA11)`, `ui-check: beginner-prl`, `moves: Beginner: a sus is named by which way its note moves (R7C2, R7C4)`, `read: borrowed, outside and home, said only where true (RR6.10)`, `sweep: RSA16: a tritone substitute leads into a chord only at Advanced (a chord that is one still says where it goes)`, `note-panel: the note panel and the map’s note names, all 24 keys at the three levels (RR6.19)`, `facts: ⓘ facts, RR6.19`, `home: RR2E4: Beginner never names a chord from outside the key on E♯, B♯, F♭ or C♭` |
| LVL-4 | Advanced serves the player who knows the terms: the standard terms and numbers, without the explanations written for a learner. | G2, G5 | S | ⬜ | |
| LVL-5 | Every key works at every level: each of its chords is read, and its tonic is called home. | G2 | M | ✅ | `ui-check: sweep-no-errors`, `ui-check: sweep-home`, `ui-check: pick-key` |

### DO — Learning by doing

| ID | Requirement | Goals | Pri | Status | Verified by |
|---|---|---|---|---|---|
| DO-1 | Clicking any chord or note answers at once, in the home key: what it is, its job, where it goes. | G2, G5 | M | ✅ | `ui-check: pick-chord` |
| DO-2 | A move picked in the panel is drawn on the map and on the neck. | G2, G6 | M | ✅ | `ui-check: pick-chord` |
| DO-3 | Any chord can be typed, as a symbol or as its notes from the bottom. A slash chord whose notes make a chord on the bass is read as that chord, written as typed: C/A is Am7, F/G and Dm7/G the sus dominant G9sus4 (decision 32). | G2, G5 | M | ✅ | `ui-check: type-chord`, `chord-text: chord symbols`, `chord-text: notes listed from the bottom`, `chord-text: decision 32 (RR2D11): a chord over the note that makes it the sus dominant on the bass is read as that sus chord`, `rr2: decision 32 (RR2D11): F/G and Dm7/G in C read as V9sus4, the sus dominant` |
| DO-4 | On a first visit a user sees what to do first, without clicking anything: a line under the map names two of the key's chords as the map marks them and says to click one, until a chord is picked or the panel is opened; neither it nor the level hint covers a control. | G2, G6 | M | 🟡 | `ui-check: first-step`, `home: only the key's chords carry a numeral on the map` |
| DO-5 | A chord, a move and a progression can be heard. | G2, G5 | S | ⬜ | |
| DO-6 | A user can put chords in a row, hear and see the progression, and keep it. | G2, G5 | S | ⬜ | |
| DO-7 | The address carries the whole state (view, key, chord or note, level), so a teacher can share or project exactly what is on screen. | G2 | S | 🟡 | manual: open a copied address in a new window |

## G3: True to the guitar

### NECK — The neck and its boxes

| ID | Requirement | Goals | Pri | Status | Verified by |
|---|---|---|---|---|---|
| NECK-1 | The neck shows the key's five boxes (CAGED), each an unbroken run of the scale, in every key. | G3 | M | 🟡 | `scale: the key’s five boxes (CAGED), up the neck`, `scale: every box holds an unbroken run of the scale, in every key`, `ui-check: neck-boxes`, `scale: G7, G14: the Blues view’s scales` |
| NECK-2 | Each box names the shape of the chord drawn in it, as guitarists name it: "E shape" for a major chord's form, "Em shape" for a minor chord's (decision 28); the box keeps its letter ("E box"). | G3, G1 | M | 🟡 | `voic: the shape a chord takes in a box`, `dock: decision 28 (RR2F16): a minor chord’s form is the “Em shape”, the box keeps its letter`, `voic: G6: a shape is named from where its roots lie`, `ui-check: neck-box-names`, `voic: the neck: triads, the box at the nut, grips (RR6.11)` |
| NECK-3 | Degrees on the neck count from the root as guitarists count them (1 ♭3 4 5 ♭7), with home in one red everywhere. | G3, G9 | M | ✅ | manual: the neck's labels in a major and a minor key |
| NECK-4 | Past the 12th fret the lowest box comes again (F35): the box as it lies at the nut moved exactly 12 frets, the 12th fret its new nut, every note of the nut picture there (open strings at the 12th), so the same fingering plays it; the same box by name and number, with a button of its own over it in the row of box names (six buttons, the copy's "C (3) box" over 12–15 with the chord's shape there under it); either button picks the box, both light and show as picked, and the chord's shape at the nut is drawn there too, 12 frets up, where a hand holds it. The neck runs to fret 17 in every key, so the copy (12–15 or 12–16, 13–16 in D♭) is always whole. All boxes draws all six frames. | G3, G1 | S | 🟡 | `voic: F35: the lowest box again above the 12th fret (NECK-4)`, `dock: F35: the lowest box again, 12 frets up (NECK-4)`, `ui-check: box-repeat` |

### VOIC — Voicings a hand can play

| ID | Requirement | Goals | Pri | Status | Verified by |
|---|---|---|---|---|---|
| VOIC-1 | Every diagram drawn is playable: every chord tone, the bass lowest, at most four fingers, a stretch a hand holds. | G3, G1 | M | 🟡 | `scale: every diagram the window draws is playable`, `scale: plays every chord tone, the bass lowest, with at most four fingers`, `voic: shapes no hand holds`, `voic: G4: the standard open grips lead at the nut`, `voic: G5: no fingering a hand cannot hold`, `ui-check: neck-held` |
| VOIC-2 | Where a standard open or barre shape exists, it is offered, and first. | G3 | M | 🟡 | `scale: finds the open and barre shapes guitarists use`, `scale: the home position: open for C, G, E and A; the first fret for F and B♭`, `scale: the shapes in a box: the ones guitarists play there`, `voic: G4: the standard open grips lead at the nut`, `ui-check: neck-open-grips`, `voic: G8, G9, G10, G13: the grips and fingerings players use`, `ui-check: neck-grips`, `voic: G11: the shell grips are offered from Intermediate`, `ui-check: neck-choices`, `voic: RNA2, RNA3: no badly voiced shape is offered unless it is a taught grip`, `voic: the neck: triads, the box at the nut, grips (RR6.11)`, `voic: RNA10: the grips every chart has lead where they fit: Fadd9 at the nut is xx3213, not 1030xx; C6 x32210` |
| VOIC-3 | Fingerings are the ones players use. | G3 | S | 🟡 | `voic: fingers on a shape, as guitarists play it`, `voic: G8, G9, G10, G13: the grips and fingerings players use`, `voic: RNA5, RNA6, RNA8: grips and fingerings, as methods teach them` |
| VOIC-4 | A chord's close triads are shown in every inversion on every string set; the one five-fret shape (a diminished triad in root position on strings 6–4 and 5–3) is drawn and said to be a stretch (decision 29). | G3 | S | ✅ | `scale: the triads on the neck: every inversion on every string set, in close position`, `kb: RR2A4, decision 29: a root-position diminished triad on the low sets is drawn, marked as a five-fret stretch, and nothing else is`, `dock: decision 29 (RR2A4): the root-position diminished triad on the low sets is drawn, with its stretch said`, `ui-check: dim-stretch`, `voic: the neck: triads, the box at the nut, grips (RR6.11)`, `shapes: G18: an upper-triad chart says when it leaves out the chord’s 3rd` |

### BLUES — The blues

| ID | Requirement | Goals | Pri | Status | Verified by |
|---|---|---|---|---|---|
| BLUES-1 | The 12-bar form and its three dominant 7ths, in all 12 roots, named by their numerals (I7 IV7 V7) at every level, Beginner too (decision 27: "one, four, five" is how the blues is taught). | G3, G2 | M | ✅ | `theory: the 12-bar blues in A: its chords, form and scale`, `blues-panel: decision 27 (RR2F12): the Blues view keeps I7 IV7 V7 at Beginner, decision 25’s written exception`, `ui-check: blues` |
| BLUES-2 | A note in the blues is counted from the root (1 ♭3 4 5 ♭7), with how it fits over each of the three chords. | G3, G1 | M | ✅ | `blues-ctx: a note in the blues`, `blues-ctx: a chord in the blues`, `blues-ctx: the blues note panel agrees with its table (R7F5, R7F6)` |
| BLUES-3 | The bends, curls and slides are the ones players use over each chord, the commonest first. | G3 | M | ✅ | `theory: moves as played over each chord of a blues in A, in the app’s order (a convention)`, `theory: practiceMoves: intervals from the chord`, `theory: practiceMoves: the main reason for each move`, `facts: ⓘ facts and tips: the small errors are gone` |
| BLUES-4 | The guide tones' moves between the three chords are shown: by half steps, or V → IV by whole steps. | G3, G1 | S | ✅ | `blues-moves: the blues moves` |
| BLUES-5 | The Blues view shows blues content only, and repeats nothing from the Key view's panel. | G5, G9 | S | ✅ | manual: compare the two panels |

## G4: Doorways to depth

### INFO — Quick answers where you are

| ID | Requirement | Goals | Pri | Status | Verified by |
|---|---|---|---|---|---|
| INFO-1 | Every term on screen has an ⓘ: a one-line answer, a fact drawn from what is on screen, and a way into its article. Esc closes it. | G4, G9 | M | ✅ | `ui-check: info-popups`, `kb: every ⓘ and linked term in the app has its article` |
| INFO-2 | Every fact an ⓘ computes is true of the key and the chord on screen, in every key. | G1, G4 | M | ✅ | `facts: ⓘ facts: the keys a chord links`, `facts: ⓘ facts: open bass strings in the blues`, `facts: ⓘ facts: the circle of fifths in a minor key`, `facts: ⓘ facts and tips: the small errors are gone`, `facts: ⓘ facts: popups name chords and keys as the screen does (RR5.6)`, `facts: ⓘ facts, RR6.19`, manual: review audit |
| INFO-3 | Each ⓘ opens the article about its own term. | G4 | M | ✅ | `kb: every ⓘ and linked term in the app has its article`, `kb: summaries name their subject, and each ⓘ opens its own article` |
| INFO-4 | Every tip is true, and points only at what the current level shows. | G4, G2 | S | ✅ | `kb: every help card link and tip names an article, and no tip is said twice`, `facts: ⓘ facts and tips: the small errors are gone`, `ui-check: beginner-tips`, `plain: Beginner’s tips (RR5.4, H5)` |
| INFO-5 | A tooltip says what the click will do, or what the mark means. | G4, G9 | S | 🟡 | `facts: the P, R and L badges say what each move is, from the move itself`, `note-panel: the note panel and the map’s note names, all 24 keys at the three levels (RR6.19)`, manual: review audit |

### KB — The knowledge base

| ID | Requirement | Goals | Pri | Status | Verified by |
|---|---|---|---|---|---|
| KB-1 | Every article has a title, a group and a one-line summary that stands alone (it is the ⓘ's tooltip), and every link in it resolves. | G4 | M | ✅ | `kb: every article has a title, a one-line summary and a known group`, `kb: every [[link]] and "see" names an article`, `audit: kb`, `ui-check: kb-articles`, `kb: summaries name their subject, and each ⓘ opens its own article` |
| KB-2 | Every statement in an article holds against standard theory and playing practice. | G1, G4 | M | 🟡 | `kb: the guitar facts in the articles agree with the voicing code`, `kb: every number in an article that the app can compute agrees with it`, `voic: the neck: triads, the box at the nut, grips (RR6.11)`, manual: review audit |
| KB-3 | Every number in an article that the app can compute (cents, ratios, frets, TD) is checked against the core. | G1, G8 | S | ✅ | `kb: every number in an article that the app can compute agrees with it` |
| KB-4 | A draft article is hidden until it is finished: not listed, not linked from a help card, a tip, an ⓘ or another article at any level, and not opened by its address (decision 13). | G4, G2 | S | ✅ | `audit: kb`, `kb: draft articles are hidden`, `ui-check: kb-articles` |
| KB-5 | Every article can be reached from the app, and leads on to another; the knowledge base opens on a start page with places to begin (RR6.5). | G4 | C | 🟡 | `kb: KB-low: one count in the articles too (decision 26)`, `ui-check: kb-articles`, manual: review audit |
| KB-6 | The book (F30, F31): its contents lead the knowledge base's start page: the five parts and every chapter planned, in order, each with its question; a chapter not yet written, or a draft (one that asks for a figure or sound not yet built, decision 13), is listed quietly and does not open; the marks say which chapters hold Intermediate or Advanced sections. A chapter's figures are drawn by the app from the same tested numbers the chapter's tables give, and its "Show me" closes the book on the app in the state the chapter describes: the map with that chord picked, the neck dock open on it, or the Blues view in that root. Every sound is started by the reader, quiet (peak −18 dBFS, several notes at once sharing it), over by itself within 4 s a note (a glide within 20 s; a held tone stops on its drawn stop button, when its figure leaves the screen, and by itself within 30 s), muted by the book's one remembered switch, and drawn as it plays; nothing moves when nothing was plucked or played; an unwritten next chapter or an unsupplied recording is left out. | G4, G8 | S | ✅ | `book: the book: chapters and directives`, `book: the book: the string’s numbers agree with Chapter 1`, `book: the book: what is heard is what is drawn`, `book-format: every figure and sound a finished chapter asks for is built; a chapter that asks for one not built is a draft, left out of the build`, `book-format: the contents: five parts, 22 chapters and two breakouts, each id once; every written chapter is in it, in its part`, `ui-check: book-ch1` |
| KB-7 | Levels in the flow (decision 33): the story is unmarked; a marked section sits where its subject comes up, its heading tagged Intermediate, Advanced or The math; above the reader's level it is folded to its heading, its tag and its teaser (a question, in italics) behind a drawn chevron, and one click opens it. The math is folded at every level until the reader opens a math section; from then on it starts open, until the reader closes one (remembered). "Open everything" at the chapter's head opens every section, is remembered, and folds back to the level. | G4, G8 | S | ✅ | `book-format: the book: what starts open`, `book-format: every marked section has a heading, and a teaser that is a question`, `ui-check: book-levels` |
| KB-8 | A chapter's frame (decision 34): its head shows You'll need (the chapters it builds on, linked) and After this you can; a paragraph's kind (Worked out, Hearing research, Practice) is a small quiet label before it; Try it shows Ear, Neck and Map as drawn icons with their level marks; Key terms come at the end. Every directive the format names parses, an unknown one fails the tests (and at load makes its chapter a draft, so a chapter in progress never stops the app), and every link, needed chapter and absorbed article resolves. | G4, G1 | S | ✅ | `book-format: the book format: the front matter`, `book-format: the book format: the body`, `book-format: every chapter file reads; one that does not is a draft holding its error, and never stops the app`, `book-format: a kind label, Try it’s drawn kinds and level marks, the key terms`, `book-format: every link, needed chapter, term and absorbed article resolves` |
| KB-9 | The lookup (decision 34): a term in the book opens its card in place (the definition, the chapter that teaches it, the full entry) without leaving the page; a term lives in one store, a knowledge-base article or an entry of "Reading the symbols", never both; a key term with no entry yet is plain text, and the entries still to write are listed by the tests; a term linked in the text must have its entry. "Reading the symbols" is the lookup's second door, its tables shown as written; the A–Z of terms is the reference articles' titles, each opening its card with the way to where the book tells it (decision 39). | G4, G5 | S | 🟡 | `book-format: the book: a term’s card`, `book-format: a term lives in one store: an article or a symbols entry, never both; where it is taught is found`, `book-format: the lookup entries still to be written (decision 38): the key terms no entry has yet, listed`, `book-format: symbols.md: groups of tables, as written; a row whose symbol ends {#id} is a term’s entry, its card read from its cells`, `book-format: the symbols page in the app: its tables are drawn as written, and every row with an id is found by it` |
| KB-10 | The book reads calmly, never as a wall of text (decision 38): the story at a reading measure of about 65–75 characters a line, with generous leading and headings that scan; figures a little wider than the text. | G4, G9 | S | 🟡 | `ui-check: book-levels`, manual: screenshots at 1440×790, Beginner and Advanced, WebKit and Chromium |
| KB-11 | Part I's figures and sounds (Chapters 2 to 8, docs/BOOK_FIGURES.md): every figure and sound the chapters name is built, so the eight chapters are finished, not drafts. Each figure shows one idea, drawn by the app's own code (the map's renderer for the grid and its pieces, the neck for the open strings, at the locked geometry), from tested pure numbers (ratios, cents to 0.1¢, beat rates, fret positions, the roughness model, the platform found on exact ratios, the commas), and plays what it draws. Its controls are clearly visible, drawn, with the pointer cursor and the keyboard; its labels never overlap; it honors reduced motion (a still frame, no loop); its sound and motion stop when the page closes. Every play button of several voices is drawn under it: pitches as bars, a beat as its swell at the true rate. The intervals at a glance (F37, F51, F53, F54, F55) is one table, a quick lookup with no controls, drawn from the core, in the chapter and in the lookup alike: for each fret its interval with its degree, pure 5-limit ratio (the one that weighs most in the fret's TD₁₂ price; the tritone's two), that ratio's odd limit, and one harmonic mark per row as players read it, harmonics up to 9 (a green disc: the note is the root's harmonic n, read from the ratio; else a dashed ring: near harmonic 7, on the ♭7, with its fret 31.2¢ sharp; else a gold square: the root is the note's harmonic n), five one-line footnotes linking to the sections that explain them. | G1, G4, G8 | S | ✅ | `book-figures: Chapter 2: two notes`, `book-figures: Chapter 3: the platform, the triad’s family, the 2s folded out`, `book-figures: Chapter 4: the ruler, the open strings`, `book-figures: Chapter 5: the twelve ties and their steps`, `book-figures: Chapter 6: the comma loop, the price list`, `book-figures: Chapter 7 and 8: the walk, the window, a piece of the map`, `book-figures: the sounds: their frequencies, and the peak`, `book-figures: the figures in a page: drawn, answering, playing what they draw`, `book-figures: Chapter 5: the intervals at a glance (F37)`, `ui-check: book-figures`, manual: screenshots at 1440×790, Beginner, WebKit and Chromium |
| KB-12 | Every link in the app lands in the book (decision 39, F38): an ⓘ's "More", a help card's link, a term in a panel, `[[kb:id]]` and the start page's places to begin open the section of the chapter that absorbs the article (`absorbs: [article@section]`), scrolled into view and lit briefly, a folded level section opened if the section is in one; an article no chapter (in the build) absorbs opens its entry in the lookup. No link is dead, in any of the 24 keys at any level. A section's address `book:ch01#id` opens it, as `?kb=` too, and Back returns. Section ids are unique within their chapter. | G4, G8 | S | ✅ | `kb-book: every article id the app links to resolves to a section of a chapter or to its entry in the lookup; none is dead`, `kb-book: every article a chapter absorbs names a section that is in that chapter`, `kb-book: every section id is unique within its chapter`, `kb-book: an article lands on its section; a deep link reveals a folded level section`, `ui-check: kb-is-book` |
| KB-13 | The knowledge base's left panel is the book's explorer (decision 39): the tour under Start here, then the parts with every chapter (number and title; one not written, quietly; a draft only while developing); the open chapter lists its sections (its headings and marked sections with their level tags), which its chevron folds away and back, a click scrolls to one and opens it if folded, and the section being read is lit as the page scrolls; at the end the lookup (Reading the symbols, The intervals at a glance, the A–Z of terms). The search finds the book's sections, chapters, terms and symbols. | G4 | S | ✅ | `kb-book: the explorer lists every chapter the build shows, the open chapter’s sections, and the lookup`, `kb-book: the A–Z: each article as its card, leading to its section of the book (or its own entry)`, `kb-book: the search finds a section, a chapter and a term; Back returns`, `ui-check: kb-is-book`, `ui-check: kb-articles` |
| KB-14 | Part II's figures and sounds (Chapters 9 to 13 and Breakout A, docs/BOOK_FIGURES.md, Part II): every figure and sound the chapters name is built, so the six chapters are finished, not drafts. The key is drawn by the map's own renderer at the locked geometry (built from its three major chords, its minor chords between them, its diminished chord as the map's chain, its scale boundary, the same seven chords on two homes, the function colors, a chord with its 7th added); the chord grids are the app's own chord chart in the grips the chapters name, each spelling its chord and holdable; the scale on one string and the minor key's two switches use the app's neck and boxes; a move is the Key view's move diagram, paired by the app's voice leading. Every name and numeral comes from the app's reader and numeral code (the one count, decision 26); every pitch from a grip's frets or an exact ratio (the platform's Part II presets are given as ratios); a fretted note's distance from a plank is said in words. What a figure or a sound plays is what it shows: chords strummed on the frets, the moving notes brought out. Controls are drawn, at the app's sizes, with the pointer cursor; labels never overlap; nothing sounds before a click. | G1, G4, G8 | S | ✅ | `book-figures: Part II: grips, keys, moves, sevenths, the two switches`, `book-figures: Part II in a page: every chapter finished, every figure drawn and answering`, `ui-check: book-figures-2`, manual: screenshots at 1440×790, Intermediate, WebKit and Chromium |
| KB-15 | The figures and sounds of Parts III to V (Chapters 14 to 22) and the breakouts (docs/BOOK_FIGURES-III-V.md): every figure and sound those chapters name is built, so each of them is finished once nothing else it asks for is missing. Each figure is a piece of the app cut to what the chapter names, drawn by the app's own code (the map's renderer at the locked geometry, the neck, the line diagram), and every number it shows comes from the app's core or from exact ratios, never typed in: the flips (P, R, L), the moves as VL pairs them, the secondary dominants and their notes outside the key, the shared tritone (7/5 and 10/7 about 600¢), the chords by notes kept, VL and TD₁₂ with their pairings, prices and bands, the key's boxes and the chord's shape in each, the close triads on a string set, the chord scale with its tensions and avoid notes, the added note's harmonics and roughness, the upper triads, the platform's new presets (the forms of C on one platform; A7 on planks 4 to 7). Guitar shapes are the app's own, so playable. Its controls are clearly visible and drawn (≥14 px targets, pointer cursor, keyboard); its labels never overlap; signed cents are said in words; sounds start only on a click, stay under the peak, end by themselves, and a held note rings unstruck while another moves. | G1, G4, G8 | S | ✅ | `book-figures-3: the sounds of Parts III to V`, `book-figures-3: Chapter 14: the flips, the move diagram, the triads on the neck`, `book-figures-3: Chapter 15: the dominant of each chord, the shared tritone`, `book-figures-3: Chapter 16 and Breakout B: the rings, the two rulers`, `book-figures-3: Chapters 17 and 18: the boxes, the forms, the grips in each box`, `book-figures-3: Chapter 19: the chord scale, the added note, the upper triads`, `book-figures-3: the figures in a page answer their controls`, `book-figures-3: Parts III to V in a page`, `book-figures-5: Chapter 20: the twelve bars`, `book-figures-5: Chapter 21: the blues box, what fits, the bends`, `book-figures-5: Chapter 22: the guide tones`, `book-figures-5: Part V’s figures in a page`, `ui-check: book-figures-3`, manual: screenshots at 1440×790, Beginner, WebKit and Chromium |

## G5: A clean tool for the working musician

### PANEL — The chord look-up

| ID | Requirement | Goals | Pri | Status | Verified by |
|---|---|---|---|---|---|
| PANEL-1 | One layout for any chord, picked or typed: the same questions in the same order at every level. | G5, G9 | M | ✅ | `ui-check: pick-chord` |
| PANEL-2 | What leads here: the moves into a chord, ranked for the home key, for every chord in every key. | G5 | M | ✅ | `trans: every chord in every key`, `trans: the key changes the story, not the moves`, `trans: moves to a chord in any key` |
| PANEL-3 | Smoothest moves: the one-step moves and every half-step move that lands on a chord with a name. | G5, G2 | M | ✅ | `half: half-step moves` |
| PANEL-4 | The moves and their lines stay in step with the key-story data bundled at build time. | G5, G1 | S | ✅ | `trans: in step with the notes (reference/key-story/data/transitions.json)`, `trans: both directions of every transition have a line`, `trans: in the key: only what the key adds` |

### NOTE — The note look-up

| ID | Requirement | Goals | Pri | Status | Verified by |
|---|---|---|---|---|---|
| NOTE-1 | A clicked note shows the chords built on it and what it is in the home key. | G5, G2 | M | ✅ | `notes: a note in a key`, `notes: chords on a root` |

### MAP — The map and the circle

| ID | Requirement | Goals | Pri | Status | Verified by |
|---|---|---|---|---|---|
| MAP-1 | A key and its relative minor share one map; only the stars and the numbers measured from home move. | G5, G8 | M | ✅ | `home: a key and its relative minor share one map` |
| MAP-2 | Every chord and note drawn can be picked by clicking its name, on the map and on the circle of fifths. | G5, G9 | M | 🟡 | `ui-check: pick-chord`, `ui-check: circle`, `ui-check: circle-names`, `ui-check: beginner-map` |
| MAP-3 | Zoom, pan and Back work with the mouse, the trackpad and touch, and a drag never picks a chord. | G5, G9 | S | ✅ | manual: zoom, pan, then Back |
| MAP-4 | Each mark on the map is a layer the user shows or hides, and the legend lists only what is shown. | G5, G6 | S | ✅ | manual: toggle each layer |
| MAP-5 | Turning on the circle of fifths shows how it comes from the map: the key's row of chords stays, the rows above and below slide one major third (four fifths: the same notes) onto its ends, making one strip of the 24 major and minor triads along the line of fifths, which rolls into the ring; turning it off runs the same way back. One step at a time; the view eases out once to hold the whole map and the whole circle, then stays still to the end, with no jolt; it runs smoothly (F23). | G8, G7 | S | ✅ | `ui-check: circle` |
| MAP-6 | Picking another key never resets the zoom, before or after the way to the circle of fifths: the view moves so that the new key's region sits where the old one's was (F24, F26). | G5, G9 | S | ✅ | `ui-check: key-keeps-zoom`, `ui-check: reset-zoom` |
| MAP-7 | The map continues from bottom to top: every row, the faded lowest one too, is drawn at its true distances, so each lowest note's line of minor thirds and line of major thirds run straight to the top row (F25). | G8 | S | ✅ | `home: F25: the lowest row continues the map from bottom to top` |
| MAP-8 | ⤢ resets the view: on the map, to the top three rows of chords and their notes, whole, centered on where the home chord meets its relative (C (I) and Am (vi)); never smaller than readable (LAYOUT-1): on a screen too short for the three rows, the names are at the readable size and the outer rows' edges go, but the key's own region (its chords, its notes and the diminished chord's name) stays whole, the view sliding off the middle only as far as that needs; so a key and its relative minor reset to the same view and switching between them never moves the map; on the circle of fifths, to the whole circle, in the middle (F26, F27). | G5, G9 | S | ✅ | `ui-check: reset-zoom` |
| MAP-9 | The app opens, and switching between the Key and Blues views opens the other view, as its ⤢ shows it, never at a zoom of its own (F28, F29). | G5, G9 | S | ✅ | `ui-check: view-switch-reset`, `ui-check: opening-fit` |
| MAP-10 | The map continues past its window: beyond the notes drawn, the lattice goes on a few fifths left and right and a row or two up and down, at its true geometry, in lines and small dots only (no names, colors or numbers, nothing to click or Tab to), fading smoothly to nothing, so the window reads as a view on an endless plane. It repeats nothing the window draws, does not change the opening view or ⤢, fades out as the map folds into the circle of fifths and is absent on the rings (F32). | G8, G1 | S | ✅ | `halo: the halo past the map (F32)`, `ui-check: map-halo` |
| MAP-11 | A new key moves the view across the plane instead of jumping (F34): every key's map lies on one lattice (C at the origin), so the view slides from the old key's region to the new one's, quick and eased in and out (about 0.45–0.6 s, a longer way at most 0.8 s), the zoom unchanged, the lattice drawn along the whole way (the halo of MAP-10 widened to it); the key's bright window glides with the view, the old key's map fading out as the new one's comes in, both drawn where they belong on the plane, and every frame in time on a 4× slower processor (F39); a new key on the way retargets from where the view is; it ends exactly where MAP-6 puts it, and ⤢ then shows what opening the app in that key shows. A key and its relative minor share one map: nothing moves. On the circle of fifths the circle turns instead, a fifth for each 30°, the short way, names upright. With reduced motion the move is instant. | G8, G5 | S | ✅ | `slide: a new key slides the window (F34)`, `ui-check: key-slide`, `ui-check: key-turn` |

## G6: Every screen used well

### LAYOUT — Layout and readability

| ID | Requirement | Goals | Pri | Status | Verified by |
|---|---|---|---|---|---|
| LAYOUT-1 | On a desktop screen (1440 × 900) the map, the panel and the neck are all in view, and every chord and note name on the map is large enough to read (`audit.json`, `readable`). | G6 | M | ✅ | `ui-check: map-readable`, `ui-check: opening-fit`, `ui-check: laptop-sizes` |
| LAYOUT-2 | On a phone the page does not scroll sideways, and what a tap opens is on screen. (Not in this version: Zahid, 2026-12-15, desktop first.) | G6, G9 | M | 🟡 | `ui-check: phone` |
| LAYOUT-3 | On a tablet the layout uses the screen in both orientations. | G6 | C | ⬜ | |
| LAYOUT-4 | What is being looked at is bold; everything else is dimmed or hidden (the key's notes behind a chord on the neck). | G6, G7 | M | ✅ | manual: a chord on the neck in one box |
| LAYOUT-5 | On the neck a player reads at once which chord, which notes, which strings, which box, which intervals and which fingers, with none hiding another. | G6, G3 | M | 🟡 | manual: review audit |
| LAYOUT-7 | Nothing the map carries lies under the neck: the legend card ends above it and scrolls where the window is too short (RR6.5). | G6 | S | ✅ | `ui-check: layout-steady` |
| LAYOUT-6 | The neck keeps its size and its place on screen as chords are picked one after another: only what is drawn on it changes, and the lines that say what it shows (under it, or beside it over the key's column where the dock is wide) stay whole (F20, F33). | G6, G3 | M | ✅ | `ui-check: neck-steady` |
| LAYOUT-8 | On a laptop's window (1280 × 690, 1366 × 650, 1440 × 790 and 1536 × 860: a 13" to 15" screen less the browser's bars), with a chord picked, the page does not scroll sideways; the map above the neck holds the key's six chords, I to vi, whole, with every name at the readable size (LAYOUT-1) and nothing laid over them (the legend folds by itself where the map is short); and the neck is whole in its dock, never narrower than 420px (dots of 8.7px). The header and the map's toolbar take one row each; where room runs short, the dock gives way before the map (F33). | G6 | M | ✅ | `ui-check: laptop-sizes` |

## G7: Artful and elegant

### ART — The look

| ID | Requirement | Goals | Pri | Status | Verified by |
|---|---|---|---|---|---|
| ART-1 | One visual language: color, type and spacing come from a single set of design values, Nouveau's (F22); light only in this version (F15). | G7, G9 | S | 🟡 | `themes: ART-1, ART-3: one set of design tokens, and the colors with meaning are not tokens`, `ui-check: themes`, manual: design review |
| ART-2 | The whole reads as made for people who love music: reviewed with Zahid from screenshots at each milestone. | G7 | S | ⬜ | manual: design review |
| ART-3 | The design values are one set of tokens, and the colors that carry meaning (the colour code, the major/minor and function fills, home's red, the warnings) are not among them: no neutral is written out anywhere else (F15; the other theme candidates and the switcher retired 2026-12-15). | G7, G9 | S | ✅ | `themes: ART-1, ART-3: one set of design tokens, and the colors with meaning are not tokens`, `ui-check: themes` |

## G8: The maths and physics of music, told truly and well

### DEEP — Depth in layers

| ID | Requirement | Goals | Pri | Status | Verified by |
|---|---|---|---|---|---|
| DEEP-1 | An article is written in layers: first what the idea means in music, then how it works, then the maths and physics beneath. A reader can stop after any layer and has been told nothing false. | G8, G4 | S | ⬜ | manual: review audit |
| DEEP-2 | The maths and physics are right: every ratio, cent value, harmonic and comma, in the articles and in the app. | G1, G8 | M | 🟡 | `audit: story`, `story: one lattice, one spelling with the Tonnetz view`, `theory: an interval on the lattice: its name agrees with its ratio`, `kb: every number in an article that the app can compute agrees with it`, `ui-check: note-pure-pitch`, `notes: DEEP-2: pure pitch from the point clicked, at Advanced only (N5)`, `ui-check: map-note-names`, `ui-check: blues-harmonics`, `notes: RB9: a point on home’s own fret is a comma from it, and no harmonic past the 15th is named`, `note-panel: the note panel and the map’s note names, all 24 keys at the three levels (RR6.19)` |
| DEEP-3 | People and history are true: an idea is credited to who found it, a player is quoted only for what they played or said, and a legend is told as a legend. | G1, G8 | S | ⬜ | manual: review audit |
| DEEP-4 | The plain statement comes first. A poetic line may follow it and never replaces it. | G8, G1 | C | ⬜ | manual: review audit |
| DEEP-5 | The why, at every level: each view offers a Beginner at least one reason why music works (a tip or a popup), in one plain, true sentence with no term the level has not got, and a doorway to its article (F14). | G8, G2, G4 | M | ✅ | `plain: DEEP-5: each view offers a Beginner at least one “why” about harmonics, in plain words, with its article`, `ui-check: blues-harmonics` |

## G9: Consistent and familiar

### UXC — Consistent

| ID | Requirement | Goals | Pri | Status | Verified by |
|---|---|---|---|---|---|
| UXC-1 | One name for each concept, everywhere: on the map, in the panels, in the tooltips and in the knowledge base. | G9, G1 | M | 🟡 | `ui-check: one-name`, `audit: never-shown`, `plain: Beginner’s move names, each true of its row (RR5.11)`, `plain: Beginner’s degree words match the map’s note numbers (decision 19, RSA11)`, `ui-check: beginner-prl`, manual: review audit |
| UXC-2 | One color for each meaning, everywhere: home, each function, each kind of fit. | G9, G7 | M | ✅ | `home: the major triad on the 5th has the numeral V and the dominant color, in all 12 minor keys; v keeps its own`, manual: review audit |
| UXC-3 | The same kind of control looks and behaves the same everywhere (every fold, every close, every picked row): one close button, one size; the level switch in one place in both views. | G9 | S | 🟡 | `ui-check: opening-fit`, `ui-check: layout-steady`, `ui-check: ui-rules`, manual: review audit |

### FAM — Familiar

| ID | Requirement | Goals | Pri | Status | Verified by |
|---|---|---|---|---|---|
| FAM-1 | Small controls are clearly visible: at least 14px, drawn as icons, the pointer cursor on what acts on a click, and a "?" cursor only on what explains itself on a click. | G9, G6 | M | 🟡 | `ui-check: ui-rules` |
| FAM-2 | Everything works without a mouse: Tab reaches every control and every chord on the map, the focus is always visible, and Esc closes what is open. | G9 | S | 🟡 | `ui-check: keyboard`, `ui-check: info-popups` |
| FAM-3 | The app says what it is: it is named Tonnetz, with "a map of harmony for guitar" beside the name in the header and in the page's description, and no other name for it is shown (decision 14). | G9, G7 | M | ✅ | `ui-check: first-load`, `audit: never-shown` |

### PLAT — Every browser

| ID | Requirement | Goals | Pri | Status | Verified by |
|---|---|---|---|---|---|
| PLAT-1 | The app works the same in Safari's engine and Chrome's: every ui-check scenario passes in both. | G9 | M | ✅ | `ui-check: first-load`, `ui-check: sweep-no-errors` |
| PLAT-2 | Safari itself, and a real phone, are checked before a release. | G9 | S | ⬜ | manual: Safari on macOS and iOS |
| PLAT-3 | The app's text uses American spelling. | G9 | C | 🟡 | `audit: spelling` |
| PLAT-5 | The app is a pure browser app: one static page with no server behind it, which works offline once loaded and sends nothing anywhere (ARCH §7). | G10, G9 | M | ✅ | `audit: offline`, `ui-check: first-load` |
| PLAT-4 | The process map itself is sound: every requirement serves a goal and belongs to a feature, and every link names a test that exists. | G1, G9 | M | ✅ | `process: the map from goals to tests`, `audit: map` |

## G10: Fast and light

The budgets are in `audit.json` (`budgets`), with where each comes from. They are measured by ui-check on the
production build, in both browsers, and the slow runs on a processor four times slower (Chromium only).

### PERF — Speed and weight

| ID | Requirement | Goals | Pri | Status | Verified by |
|---|---|---|---|---|---|
| PERF-1 | The first view is drawn within 1 second of opening the app, and within 2.5 seconds on a processor four times slower. | G10 | M | ✅ | `ui-check: speed-first-view` |
| PERF-2 | Every action answers on screen within 100 ms, and within 200 ms on a processor four times slower: picking a key, a chord or a move, typing a chord, switching level, the circle, an ⓘ, the knowledge base. | G10, G2, G5 | M | ✅ | `ui-check: speed-response` |
| PERF-3 | Idle costs nothing: while the user is not acting, nothing animates, redraws or runs on a timer. | G10 | M | ✅ | `ui-check: idle-quiet` |
| PERF-4 | Dragging and zooming the map stay smooth: frames arrive in time for 60 a second, and none takes longer than 50 ms. | G10, G9 | S | ✅ | `ui-check: smooth-pan-zoom` |
| PERF-5 | Use does not grow: after every key has been walked three times the page holds no more elements or memory than after once, and stays within its limits. | G10 | S | ✅ | `ui-check: no-growth` |
| PERF-6 | The app ships small: its first load is within the size budget, and whatever the first view does not need is loaded on demand. The book is a file of its own, loaded in the background once the map is drawn; opening it before it has arrived shows a spinner until it has (F47). | G10 | S | ✅ | `audit: size`, `ui-check: book-background`, `kb-link: the book loads apart from the main screen (F47)` |
