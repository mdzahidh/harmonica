# Review RR7 (fresh, correctness), pass E: the ⓘ answers and facts, the map and its labels, the note panel

Date: 2026-12-14

## Method

**Read.** CLAUDE.md (*Your role*, *What counts as correct*), AUDIT.md §1–§2, docs/GOALS.md §1–§3.
`snapshots/popups.txt` (the 36 one-line answers at three levels; the facts for all 24 keys, three levels, with
no chord and with the home chord picked). The code that makes the text in this slice: `src/view/info.ts`,
`infoFacts.ts`, `guide.ts`, `keyBasics.ts`, `homeMap.ts`, `rings.ts`, `notes.ts`, `notePanel.ts`, `mapView.ts`
and the strings in `src/view/main.ts` (first-visit line, legend, color key, tooltips). No earlier review,
register, log or commit message was read. Every claim was judged by derivation (pitch classes, letters,
intervals, function), not against the app's own text or tests.

**Swept by code** (two temporary vitest files, removed; results checked by independent scripts that
recompute spelling by letter, pitch classes, numerals, voice leading and ratios):

| What | Items |
|---|---|
| Flat map, 24 keys: every triangle (names, Beginner's one name, numeral, home, star) | 960 triangles (576 not faded) |
| Flat map: every note (names, degree, root, tritone ends), tritone label and diminished-chord label | 720 notes, 24 labels |
| Circle-of-fifths rings, 24 keys: triangles and notes; the plain circle's twelve names | 1,152 triangles, 864 notes, 24 circles |
| ⓘ facts that depend on the chord picked (moves, v7, toAny, readings, into, sub, keys), every chord of the map picked, 24 keys × 3 levels | 12,096 facts |
| ⓘ facts that depend on the key only (popups.txt), 24 keys × 3 levels × 2 states | 3,756 facts |
| Note panel: every note in use on the map, 24 keys × 3 levels (real panel, happy-dom) | 1,584 panels; 2,778 "chords that hold" rows, 984 "chords on" rows, 21,120 chords built on the note, 528 pure-pitch blocks |
| Key basics, 24 keys | 24 renderings |

**Looked at in the browser** (`bin/shot`, Chromium and WebKit): C minor at Beginner (map, legend, first-visit
line), E♭ major at Intermediate (map, legend, first-visit line). Used to confirm R7E5, R7E6, R7E7 and R7E11 as seen.

## Summary

| ID | Severity | Finding |
|---|---|---|
| R7E1 | High | Note panel, minor keys (Intermediate, Advanced): the key's VII7 (G7 in A minor) is labeled "with the raised 7th (harmonic minor)". It has no raised 7th. All 12 minor keys. |
| R7E2 | High | ⓘ "What leads here" fact lower-cases the move's term: the major chords ♭VI and ♭III are called "borrowed ♭vi" and "borrowed ♭iii" (minor numerals). All 12 major keys, 2 chords, 2 levels. |
| R7E3 | High | ⓘ "Keys with this chord" fact names a chord with one spelling and its keys with the other: "A♯ is in B♭ major and F major", "C♯ is in C♯ major and A♭ major, neighbors on the circle of fifths". 104 of 576 key × chord cases, including the V of four minor keys and iii and V of F♯ major. |
| R7E4 | High | ⓘ "Smoothest moves" fact (the P–L loop) names the home key's own chord by its enharmonic: in A major "A → Am → F → Fm → D♭ → D♭m → A" (D♭m is the key's iii, C♯m); in C minor "… G♯m → G♯ → Cm" (G♯ is the key's VI, A♭). 126 of 576 key × chord cases at Intermediate and at Advanced; with the home chord picked, 10 of 24 keys. At Beginner the parallel move changes the root's name instead ("A♭ → G♯m"): 216 of 576. |
| R7E5 | High | Beginner map: a chord's one name and the one name on each of its three corner notes disagree. "E" sits on F♭ A♭ C♭; "G" on G C♭ D; "Am" on A B♯ E. 92 of 576 chords; in 51 the corners are not even a stack of 3rds by letter. |
| R7E6 | Medium | Beginner's one name for a note is the lattice's, not the fret's plain name, where the lattice says C♭, F♭, E♯ or B♯: "C♭ (♭1)" for the leading tone of C minor. Its panel then offers "C♭ · E♭ · G♭" and "C♭ · E𝄫 · G♭" as the chords built on it, on the corner of the chord the map calls B. 49 of 528 Beginner notes; "♭1" in 11 of 12 minor keys. |
| R7E7 | Medium | Intermediate and Advanced: the key's own chords and notes carry a second, enharmonic name with the key's numeral: "E♭ / D♯ (I)". The first-visit line then reads "Chords marked like E♭ / D♯ (I) and A♭ / G♯ (IV) are in E♭ major." 65 of 156 key chords; the first-visit line in 12 of 24 keys. |
| R7E8 | Medium | Facts name the picked chord by the lattice's spelling, not the name the map shows first: "G𝄪7 → C𝄪m" for the chord drawn as Dm; "the bass walks down by half steps, C♭, A♯, B𝄫"; "B♭♭", "F♯♯m" unformatted. At Beginner a chord's "own pull chord" is spelled from the other side ("A♭7 → C♯m"): 59 of 348. |
| R7E9 | Medium | ⓘ Color fact: "These are the easiest outside chords to borrow" presents the app's TD₁₂ ranking as playing practice, and names chords that are not borrowed in the standard sense (E in C major; A♭m and Em in C minor). All 24 keys, Intermediate and Advanced. |
| R7E10 | Medium | ⓘ VL fact: "Some are outside the key (Cm, E and Fm)" names three of the seven close chords; five are outside (also A♭ and C♯m). Reads as if the other four were in the key. All 24 keys. |
| R7E11 | Medium, decision | Function color legend: "dominant: tension: pulls home" is painted on the minor key's v and VII, while the note panel says the subtonic has "no leading-tone pull" and the scale fact says "for a real pull home, minor keys raise the 7th". 12 minor keys, every level. |
| R7E12 | Medium | ⓘ "What leads here" fact shows numerals no text uses for far chords: "V7/♭I", "V7/♭IV" (all 12 minor keys), "V7/♯i", "V7/♯v" (major keys). |
| R7E13 | Low | Wording and notation: "3 of C's three moves", "0 of …'s three moves read differently"; "aeolian rise" without its capital; triple accidentals written "B𝄫♭", "F𝄪♯"; the "keys" fact names two of a chord's three major keys; with no chord picked, a minor key's facts use a C major example. |

## Findings

### R7E1 (High): VII7 of a minor key is said to have the raised 7th

**Where.** Note panel, the key's ♭7 clicked (G in A minor), Intermediate and Advanced, section "The key's
chords on G":

> G (VII) · G7 (VII7) with the raised 7th (harmonic minor)

**Why it is wrong.** G7 = G B D F. A natural minor = A B C D E F G. Every note of G7 is in the natural
minor; the raised 7th of A minor is G♯, which G7 does not hold (it holds G♮, its root). The label belongs
only to V7 (E7 = E G♯ B D), where the same panel uses it correctly on the 5th degree. The row is labeled by
chord quality alone (any dominant 7th in a minor key gets the words), and VII7 is the natural minor's own
dominant 7th.

**Should say.** "G7 (VII7)" with no remark (or: "the dominant of III").

**Affects.** All 12 minor keys, both levels (24 of 24 by code; every copy of the note on the map).
**Evidence.** Run through the app's functions (real panel); derived from code (`notePanel.ts`, the label
condition `quality === '7' && key.kind === 'm'`).

### R7E2 (High): "borrowed ♭vi" and "borrowed ♭iii" for major chords

**Where.** ⓘ beside "What leads here", Intermediate and Advanced, major keys, the chords ♭VI and ♭III picked:

> In C major, the first move that leads to A♭ is C (I): borrowed ♭vi.
> In C major, the first move that leads to E♭ is C (I): borrowed ♭iii.

**Why it is wrong.** A lower-case numeral names a minor triad: ♭vi in C is A♭ minor, ♭iii is E♭ minor. The
chords are A♭ major and E♭ major, ♭VI and ♭III. The fact lower-cases the whole term of the move
(`term.toLowerCase()`), which turns the numeral inside it into another chord. The same lower-casing
writes "aeolian rise" for "Aeolian".

**Should say.** "borrowed ♭VI", "borrowed ♭III" (lower-case only the first word of a term).

**Affects.** 12 major keys × 2 chords × 2 levels = 48 facts (counted). **Evidence.** Run through the app's
functions.

### R7E3 (High): a chord said to be "in" keys that do not hold it as named

**Where.** ⓘ beside "Keys with this chord", Intermediate and Advanced. Examples, each for a chord of the home key:

> D♯ minor, V picked: A♯ is in B♭ major and F major, neighbors on the circle of fifths …
> F♯ major, V picked: C♯ is in C♯ major and A♭ major, neighbors on the circle of fifths …
> F♯ major, iii picked: A♯m is in C♯ major and A♭ major …
> C♯ minor, V picked: G♯ is in … A♭ major …

and for far chords: "B𝄫 is in A major and E major", "G𝄪m is in C major and G major".

**Why it is wrong.** A♯ major is A♯ C𝄪 E♯; B♭ major's scale is B♭ C D E♭ F G A and holds none of those
names: the chord in B♭ major is B♭. As written the sentence is false, and its second half fails too:
C♯ major and A♭ major are not neighbors as named (C♯'s neighbor is G♯; A♭'s is D♭). The chord keeps the
lattice's spelling while each key is renamed to the app's key list, so the two halves of the sentence are
spelled on different sides.

**Should say.** One spelling through the sentence: "C♯ is in C♯ major and G♯ major (listed here as D♭ and
A♭ major, where it is written D♭)", or name the chord on the keys' side ("D♭ is in D♭ major and A♭ major").

**Affects.** 104 of 576 key × chord cases at each of the two levels (counted by spelling each named key's
scale and looking for the chord's root in it). Among them chords of the home key: V of C♯, D♯, F♯ and G♯
minor; v and VII of D♯ minor; iii and V of F♯ major.
**Also (Low).** The fact names two major keys only: "C is in C major and G major". C is also V of F
major. The full list stands in the panel beside the ⓘ, so this reads as a chosen pair there, but the
sentence alone suggests two.
**Evidence.** Run through the app's functions.

### R7E4 (High): the P–L loop respells the home key's own chords

**Where.** ⓘ beside "Smoothest moves", a chord picked.

Intermediate and Advanced, home chord picked:

> A major: A → Am → F → Fm → D♭ → D♭m → A
> C minor: Cm → C → Em → E → G♯m → G♯ → Cm
> E major: E → Em → C → Cm → A♭ → A♭m → E

Beginner, home chord picked:

> C major: C → Cm → A♭ → G♯m → E → Em → C

**Why it is wrong.** The pitches are right (P keeps the root, L moves a major 3rd: checked for all 1,728
loops). The names are not. In A major the sixth chord is the key's iii, C♯ E G♯ = C♯m; "D♭m" (D♭ F♭ A♭)
is not a chord of A major, and D♭m → A as an L move shares no note name with A (A C♯ E). In C minor the
sixth chord is the key's VI, A♭; "G♯" is G♯ B♯ D♯. A loop of three major 3rds must change spelling once,
but the change is placed on the home key's own chord. At Beginner each chord takes the map's one name,
so the key's chords are right, but the parallel move, which by definition keeps the root, changes its
name: "A♭ → G♯m".

**Should say.** Spell the loop from the key: the key's own chords by the key's names, and the one
enharmonic change placed between two chords outside the key and across an L move, never across P
(A major: A → Am → F → Fm → C♯ → C♯m → A).

**Affects.** Key's own chord misspelled: 126 of 576 key × chord cases at Intermediate and the same at
Advanced; with the home chord picked 10 of 24 keys (A, B, D, E, F♯ major: iii; C, D, F, G, B♭ minor: VI).
P changing the root's name at Beginner: 216 of 576; with the home chord picked 8 of 24 keys.
**Evidence.** Run through the app's functions.

### R7E5 (High): at Beginner a chord's name and the names on its three notes disagree

**Where.** The map at Beginner, where each chord and each note shows one name. Seen in C minor (shot):
the triangle "E" has corners "F♭ (♭4)", "A♭ (♭6)", "C♭ (♭1)"; "B" has "C♭ (♭1)", "E♭ (♭3)", "G♭ (♭5)";
"A" has "A", "D♭ (♭2)", "F♭ (♭4)". By code, among others:

> D♭ major: G on G C♭ D · D on D G♭ A · Bm on C♭ D G♭
> F♯ major: Am on A B♯ E · Dm on D E♯ A · Gm on G A♯ D
> C major: E♭m on D♯ F♯ A♯

**Why it is wrong.** E major is E G♯ B. F♭ A♭ C♭ is F♭ major, another name for the same frets, but the map
shows the name E on the notes F♭ A♭ C♭, so a beginner reads a spelling that is wrong for the chord named.
In 51 cases the three corners are not a triad by letter at all: G C♭ D reads as root, diminished 4th,
5th. The chord's one name is chosen by one rule (the name players write) and each note's one name by
another (the lattice's first name), so they part wherever the lattice spells the region with the
other accidental.

**Should say.** At Beginner the three corners of a chord carry the letters of the chord's shown name
(E: E G♯ B), or the chord takes the name its corners spell.

**Affects.** 92 of the 576 chords drawn in full (not faded) across the 24 keys, in every key (1 to 8 a key);
51 of them with corners that are not stacked 3rds by letter.
**Evidence.** Seen (C minor, Beginner); counted by running the app's functions.

### R7E6 (Medium): Beginner's one note name can be C♭, F♭, E♯, B♯, with degrees such as ♭1

**Where.** Map and note panel at Beginner. C minor: the note a half step under home is drawn "C♭ (♭1)".
Clicked, its panel says:

> C♭ · note · Outside C minor · It is not one of the key's seven notes. · Chords built on C♭: C♭ major
> C♭ · E♭ · G♭ · C♭m minor C♭ · E𝄫 · G♭

A minor shows "A♭ (♭1)" and "D♭ (♭4)"; E minor "E♭ (♭1)"; G♯ minor "C (♭4)", "F (𝄫7)".

**Why it is misleading.** The arithmetic is right (C♭ is a lowered 1st by letter). But that fret in C minor
is B, the leading tone, degree 7: the one chromatic note a beginner in a minor key most needs named.
"♭1" is not a degree any method teaches, and the panel offers a C♭m chord with E𝄫 to a beginner, on
the corner of the chord the map calls B. At Intermediate and Advanced the same panel says so honestly
("♭1, the same pitch as 7: the raised 7th of harmonic minor…"); Beginner gets only the odd name.

**Should say.** At Beginner the fret's plain name (B, E, F, C) with its usual degree (7, 3 …), as the
map already does for double sharps and flats.

**Affects.** 49 of 528 Beginner notes in use are named E♯, B♯, F♭, C♭ or with a double accidental; 23
carry ♭1, ♭4 or 𝄫7; "♭1" appears in 11 of 12 minor keys.
**Evidence.** Seen (C minor); run through the app's functions.

### R7E7 (Medium): the key's own chords and notes carry an enharmonic alias

**Where.** Map at Intermediate and Advanced, seen in E♭ major: "E♭ / D♯ (I)", "A♭ / G♯ (IV)",
"B♭ / A♯ (V)"; notes "E♭ (1) / D♯", "A♭ (4) / G♯", "B♭ (5) / A♯". The first-visit line:

> Chords marked like E♭ / D♯ (I) and A♭ / G♯ (IV) are in E♭ major. Click one.

**Why it is misleading.** Inside a key each scale note has one name, one letter per degree: E♭ major has
no D♯, and D♯ major (D♯ F𝄪 A♯) is not its I. The alias is a fact about the fret, useful for a note
outside the key, where the spelling depends on where it is going. On the key's own chords, with the
numeral attached, it says the I of E♭ major may be called D♯.

**Should say.** The key's own chords and notes under the key's one name ("E♭ (I)"); the alias only
outside the key.

**Affects.** 65 of the 156 key chords across the 24 keys (20 keys); the first-visit line in 12 keys
(B♭, A♭, E♭, D♭, F, F♯ major; G♯, F, F♯, B♭, D♯, C♯ minor).
**Evidence.** Seen (E♭ major, Intermediate); counted by running the app's functions.

### R7E8 (Medium): facts name the chord picked by the lattice's spelling, not the map's name

**Where.** The facts for v7, tritone substitution, "leads here in any key", VL and color. Examples:

> F♯ major, the chord drawn "Dm / C𝄪m" picked: G𝄪7 → C𝄪m works from anywhere …
> A♭ major, the chord drawn "A / B𝄫": ii–V–I into B𝄫: C♭m7 → F♭7 → B𝄫. With the substitute: C♭m7 → A♯7 →
> B𝄫, and the bass walks down by half steps, C♭, A♯, B𝄫.
> D♭ major, VL fact: … Fm, D♭m, B♭m, F, G♭m, B♭♭ and Dm.   F♯ major: … D and F♯♯m.
> C major, Beginner, F♯m picked: the first chord that leads into F♯m is D♭7. Its own pull chord.

**Why it is misleading.** The pitches are right. But the map puts the plain name first (Dm, A), and the
sentence about that chord then calls it C𝄪m or B𝄫. "C♭, A♯, B𝄫" is not a line that walks down by half
steps as written (C♭ to A♯ is a doubly diminished 2nd by letter); in plain names it is B, B♭, A. "B♭♭"
and "F♯♯m" skip the app's own 𝄫 and 𝄪. At Beginner the dominant of F♯m is C♯7 (C♯ E♯ G♯ B); "D♭7 → F♯m"
spells a chord and its own dominant on opposite sides.

**Should say.** The name the map shows first for the chord picked, with everything in the sentence
spelled from it (A7 → Dm; Bm7 → E7 → A, bass B, B♭, A; C♯7 → F♯m).

**Affects.** Double accidentals in the v7 fact: 32 key × chord cases a level; in the substitution fact
44; "Its own pull chord" spelled across sides at Beginner: 59 of 348.
**Evidence.** Run through the app's functions.

### R7E9 (Medium): "the easiest outside chords to borrow"

**Where.** ⓘ beside Color, Intermediate and Advanced, every key:

> C major: 7 of the 23 other triads are near C (TD₁₂ < 5.5), and 3 of those are outside the key: Cm, E
> and A♭. These are the easiest outside chords to borrow.
> C minor: … outside the key: C, A♭m and Em. These are the easiest outside chords to borrow.

**Why it is misleading.** The first sentence is the app's own measure and says so. The second turns it
into advice in the words of standard theory, where it does not hold. A borrowed chord is taken from the
parallel key (modal mixture). In C major, Cm and A♭ are borrowed; E is not in C minor, and in practice it is
V/vi or a chromatic mediant. In C minor, A♭m and Em are in neither C minor nor C major: they are chromatic
(hexatonic) mediants, among the rarest chords in a minor key, while the chords players really bring in
(the major V, IV, ♭II) are not on the list.

**Should say.** Stop after the count, or: "close by this app's measure: each is one or two half steps of
voice leading from C".

**Affects.** All 24 keys × 2 levels. **Evidence.** Seen in the snapshot; derived.

### R7E10 (Medium): "Some are outside the key (…)" names three of five

**Where.** ⓘ VL fact, every key:

> From C, 7 chords are within 2 half steps: Em, Cm, Am, E, Fm, A♭ and C♯m. Some are outside the key (Cm,
> E and Fm), while Dm (ii), inside it, is 5 half steps away.

**Why it is misleading.** Of the seven, only Em and Am are in C major; Cm, E, Fm, A♭ and C♯m are all
outside. The parenthesis lists the first three and stops, so the reader takes A♭ and C♯m for chords of C
major. (The list of seven and each distance are right: checked in all 24 keys against the minimal voice
leading.)

**Should say.** "Five are outside the key (Cm, E, Fm, A♭ and C♯m)", or "Most are outside the key".

**Affects.** All 24 keys (always five outside, three named). **Evidence.** Counted from the snapshot.

### R7E11 (Medium, decision): "dominant: tension: pulls home" on a minor key's v and VII

**Where.** Map colored by function, legend "dominant: tension: pulls home"; seen in C minor, where Gm (v)
and B♭ (VII) carry that color. The ⓘ answer: "dominant (pulling back home)".

**Why it is misleading.** Gm in C minor (G B♭ D) has no leading tone. The app says so itself: the note
panel calls B♭ the "subtonic: a whole step under the tonic; no leading-tone pull", and the scale fact
says "for a real pull home, minor keys raise the 7th: G7 → Cm". VII (B♭) most often acts as the
dominant of III. Giving v and VII the dominant *function* is a defensible convention (Riemann's three
functions); the legend's words "tension: pulls home" claim the effect, which these two chords lack.
The same legend also fixes iii as tonic; many texts give iii a dominant or mixed role. That is a
convention too and is not said to be one.

**Decision.** Commonest form: in a minor key the dominant function belongs to V and V7 (raised 7th) and
vii°; the minor v is called the "minor dominant", weak; VII is the subtonic chord. Either keep the
color and word it "dominant side (v and VII: weaker, no leading tone)", or leave v and VII uncolored
and color the major V.

**Affects.** 12 minor keys, every level. **Evidence.** Seen (C minor, Beginner); derived from code
(`functionOf`).

### R7E12 (Medium): numerals such as V7/♭I and V7/♯i

**Where.** ⓘ "What leads here" fact, Intermediate and Advanced, far chords picked:

> In A minor, the first move that leads to A♭ is E♭7 (V7/♭I): secondary dominant.
> In A minor, the first move that leads to D♭ is A♭7 (V7/♭IV): secondary dominant.
> In C major, the first move that leads to C♯m is G♯7 (V7/♯i): secondary dominant.

**Why it is misleading.** "♭I", "♭IV", "♯i" and "♯v" are degrees no harmony text uses: a chord on the
lowered tonic is not a function in the key. These chords are a half step from a key chord and have no
role there that a numeral can state. The numeral dresses them as if they had (GOALS: exploration
without nonsense).

**Should say.** The chord names alone: "E♭7, A♭'s own dominant", with no numeral.

**Affects.** ♭I and ♭IV: all 12 minor keys; ♯i: 8 and ♯v: 9 major-key cases, at each of two levels.
**Evidence.** Run through the app's functions.

### R7E13 (Low): wording and notation

- "3 of C's three moves read differently in C major." / "0 of Cm's three moves read differently in C
  major." Should read "All three of …" / "None of …". Every key.
- "aeolian rise": Aeolian takes a capital (same cause as R7E2). 24 facts.
- Chords built on a note, Intermediate and Advanced: a triple accidental is written with mixed signs,
  "C♭°7 = C♭ · E𝄫 · G𝄫 · B𝄫♭", "B♯+ = B♯ · D𝄪 · F𝄪♯". Right by letter, unreadable; 58 note × key cases.
  Naming such a chord from the plain root (B°7, C+) would say more.
- With no chord picked in a minor key, the facts for the moves and the substitution still use the C major
  example ("ii–V–I in C is Dm7 → G7 → C"): true, but not about the key on screen.
- Beginner chord names keep the key's letter for a chord on a scale note even where players write
  another: "E♯" and "E♯m" in F♯ major and D♯ minor (in the Beginner P–L loop: "A → Am → E♯ → E♯m → C♯ →
  C♯m → A"). 12 key × chord cases.

## Checked and sound

- **Chord labels and numerals on the flat map:** all 960 triangles in 24 keys name the right pitch and
  quality; the numerals are I ii iii IV V vi in major and i III iv v VI VII, with V on the major
  dominant, in minor, on exactly the key's chords and nowhere else; the first name of every key chord is
  the key's own spelling; one star per map, on the home chord. Rings: the same over 1,152 triangles.
- **Note labels and degrees:** all 720 map notes and 864 ring notes name the right pitch; every degree
  shown equals the letter count from the tonic with the accidental against the major scale (1 2 ♭3 4 5
  ♭6 ♭7 in minor, the agreed convention); every scale note's first name is the key's spelling; the root is
  the tonic as the key list names it.
- **Tritone and diminished chord:** in all 24 keys the ends are the relative major's 7 and 4, spelled from
  the key (E♯–B in F♯ major), ringed on the right two notes; the label is vii° in major, ii° in minor.
- **The plain circle of fifths:** 24 circles, twelve names each in fifths order, the key's seven as the
  key spells them, the home starred.
- **Legend:** "perfect 5th · harmonic 3", "major 3rd · harmonic 5", "minor 3rd · not a harmonic" (6/5 is
  no harmonic of the lower note): right. The Beginner line "the key's one diminished chord" and "the
  scale's tritone … and its diminished chord": right in both modes. TD₁₂, its bands (near, far, remote) and
  the dots are headed "the app's own measure"; VL is described correctly (half steps moved in all).
- **First-visit line:** in all 24 keys the two examples are the home chord and IV (iv), and both are in the
  key (but see R7E7 for how they are written).
- **The 36 one-line answers at three levels:** each checked by derivation and found true: degrees and
  intervals, modes, CAGED, VL, TD (called the app's own), the scale boundary, the P R L moves (two notes
  stay, one moves), V7, tritone substitution (shares the tritone), function, the blues scale (1 ♭3 4 ♭5 5
  ♭7), both pentatonics, the fit rule (called the app's), the blue third, harmonic 7 (not on a 3·5
  lattice), the key's three roots, 4:5:6, the avoid note, the relative minor, the five blues changes and
  their guide tones (half steps in four, whole steps in V → IV: derived for all five).
- **Key-dependent facts, all 24 keys:** the seven chords within 2 half steps and the farthest key chord
  (against minimal voice leading); the slide to the next key and the one note that changes; the tritone
  sentence in major and minor; the arc of fifths and its neighbors; the six function chords and numerals;
  F → C → G and the three triads; ii's root on the map; the relative keys; the two notes the pentatonic
  leaves out; the blues' ♭3 over I7, IV7 and V7; the open bass strings (A: three, D and E: two, G and B:
  one). 3,756 facts, no error apart from R7E9 and R7E10.
- **Chord-dependent facts:** every P–L loop has the right six chords by pitch (1,728); V7 and its tritone
  substitute are right by pitch for every chord (1,728 each); ii–V–I uses m7 into major and ø7 into minor;
  V7/x is said to be the key's own chord only for V7/III in minor (12 keys: true, it is VII7); the
  cadence names (authentic, deceptive), "predominant to dominant", "descending fifth" and "tonic
  substitute" are applied correctly.
- **Note panel:** 2,778 "chords that hold" rows: the note is in the chord as spelled, its part (root, 3rd,
  5th, 7th) and the numeral are right, and every chord is in the key (V and V7 in minor by the raised
  7th). 984 "chords on" rows: quality and numeral right (Imaj7, ii7, viiø7; i7, iiø7, IIImaj7, VII7),
  apart from R7E1. Scale-degree names and tendencies (tonic … leading tone, subtonic) are the textbook
  ones. The lines for notes outside the scale (♭2 Neapolitan and Phrygian, ♯1 the 3rd of V7/ii, ♯4 the
  3rd of V7/V and Lydian, ♭6 and ♭3 from the parallel minor, ♭7 Mixolydian and V7/IV, the Picardy 3rd,
  the raised 6th and 7th of minor) are right. The two tritone facts are right. 21,120 chords built on a
  note are spelled by letter to their formula; the 19 chord types' formulas and uses are right.
- **Pure pitch (Advanced):** 528 blocks: ratio, cents, harmonic number and offset from the fret all agree
  with 3ᵃ·5ᵇ folded into the octave, measured from the key's tonic.
- **Key basics, 24 keys:** the three roots and "×3"; 4:5:6; the swap of harmonic and degree numbers; the
  just scale's offsets (0, +4, −14, −2, +2, −16, −12¢) and steps (9/8, 10/9, 16/15); ii's root at 10/9,
  a comma under 9/8; vii° and its 27/20; the natural minor on vi and its raised 7th: all right, in every
  key's spelling (C𝄪 as the raised 7th of D♯ minor).
