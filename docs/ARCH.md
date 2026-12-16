# Tonnetz: architecture

The living description of how the app and its tooling are built. Any change to the structure, the modules,
the data that is bundled, the address format or the process tools updates this file in the same change.
What the app must *do* is in [REQUIREMENTS.md](REQUIREMENTS.md); the locked map is specified in
[SPEC.md](../SPEC.md); the rules that bind every change are in [CLAUDE.md](../CLAUDE.md).

## 1. Shape

One static page: TypeScript, built by Vite, no server, no runtime dependency, no network use (decision D1, §7). Everything it
shows is computed in the browser from the modules below and from data bundled at build time.

```
index.html → src/view/main.ts
               ├── src/core/      the locked model: pure TypeScript, no DOM
               ├── src/view/*.ts  theory read in a home key (pure), and the SVG UI
               ├── src/kb/*.md    the knowledge base, bundled as text
               └── src/book/      the book's chapters (Markdown, bundled), their figures and sound
reference/     source material, read-only, never read at run time (bundled where needed)
golden/        the locked numbers, read-only
```

Three rules hold the structure together:
1. **`src/core/` is locked** (CLAUDE.md, *Locked*). `npm run check` compares its output with `golden/` value
   by value; `npm run check:story` runs the reference's own check on the physics port.
2. **The view reads only what the core returns.** Theory that the core does not hold (numerals, functions,
   resolutions, voicings) lives in pure view modules with no DOM, so it can be unit-tested and audited by
   script.
3. **Text is data.** A statement the app shows is either computed from the notes or written in one place
   (a module's strings, an article), where the audit can read it.

## 2. Modules

**The locked model (`src/core/`)**

| File | What it holds |
|---|---|
| `cd.ts` | Chord distance: the lattice (a, b) = 3ᵃ·5ᵇ, spelling, VL, TD, TD₁₂, neighborhoods. A port of `CD` in `reference/book_widgets.js` |
| `map.ts` | The drawn map for a home chord (SPEC §6), without the DOM |
| `colour.ts`, `palette.ts` | The color code (SPEC §7) and its locked defaults |
| `physics.ts` | The key-story maths, a port of `reference/key-story/physics.mjs` |
| `keyStory.ts` | The key-story data's shapes and helpers |

**Theory read in a home key (pure, in `src/view/`)**

| File | What it holds |
|---|---|
| `theory.ts` | Spelling by letter and interval; the one-step moves; the dominant 7th and its tritone substitute; keys that hold a triad; a chord's function |
| `transitions.ts` | Moves out of and into a chord, named and ranked in the home key; numerals (by letter; a root that is the player's name for a borrowed degree, A in D♭ for B𝄫, is numbered as that degree, ♭VI); the lines from the bundled key-story data, shown only when free of the notes' metaphors and said in the app's words (`METAPHOR`, `standardLine`; decision 3, ERRATA E19); the roles of the key's chords ("Key role") are not shown |
| `resolutions.ts` | Where a chord goes: cadences and resolutions, the commonest first; how the notes of two chords move, note by note |
| `halfSteps.ts` | Moves that change one note by a half step |
| `chordText.ts` | A typed chord symbol or note list, read and placed on the lattice; notes that spell no named chord are marked `unnamed`, a slash bass that is not a chord tone `foreignBass` |
| `chordRead.ts` | Everything the chord panel claims about a chord in the home key, as data: its job (numeral, function, role, why it is outside), where it goes, what leads here, its smoothest and chromatic moves, what it stands in for, its colors. Swept by the unit tests; `chordPanel.ts` only draws it. Notes the app cannot name get nothing (`saysLess`), and the neck gives them no scale. A role needs its premises (`jobIn`): the chord is a kind the panel knows (`knownKind`) and holds the triad the role is read from (`triadQ`); a bass outside the chord (`foreignBass`, G7/C♯) gets no numeral, role or key move. One spelling rule (SPELL-2) on every row: a chord from outside the key is spelled from what it does, and a root players do not write (a double flat or sharp; F♭ C♭ E♯ B♯ the key lacks) takes the player's name, its notes respelled from it (`asPlayed`); a section lists a chord once, matched by pitch (`byPitch`); a root on a pitch of the key's scale takes the scale's letter, and the row's numeral is read again. A major key's borrowed ♭VI goes to V, ♭VII and I, and ♭II to V, from Intermediate. A row whose shortest motion moves a voice by an augmented 2nd says so, from Intermediate (`augSecond`, decision 1) |
| `notes.ts` | A note on its own: the chords built on it, what it is in the key (a note of the key: its scale-degree name and tendency, `DEGREE`, standard terms, decision 3); a note off the scale is described by its own reading first (♯1 or ♭2), as its heading numbers it; its pure pitch (`purePitch`, Advanced only) is read from the lattice point clicked, never from the pitch class |
| `chordScale.ts` | A chord's scale, tensions, avoid notes and upper triads; in a minor key a chord whose only note off natural minor is the raised 7th (V, V7, vii°7) takes harmonic minor's scale and is the key's own |
| `voicings.ts` | Guitar voicings in standard tuning: the boxes, the shapes, the fingerings, the rules of voicing (an added note off the bass, a tension above the 3rd and 7th; a suspended note is neither), the CAGED name of a grip from where its roots lie and the open form it lies nearest, and a scale's notes in a box (the blues scale's boxes as players learn them); the lowest box carries its copy (`again`), the box at the nut moved 12 frets; the neck's last fret, 17 (`LAST_FRET`) |
| `grips.ts` | The grips guitar methods teach: the open chords and the movable E, A and D forms, offered first where they fit, and the fingerings taught for open and movable grips where they differ from the rule (a barre by the ring finger included) |
| `bluesContext.ts`, `bluesMoves.ts` | A note or chord in the blues; the guide tones' moves |
| `homeMap.ts` | A minor key drawn on its relative major's map; its major V, which core (natural minor) leaves unnumbered, numbered V there (decision 4). A note's degree (`keyDegree`), numbered against the major scale in either mode with no caret (decision 2); a label as drawn (`drawn`: core's locked labels lose their caret only on screen) and a note's names in the order the map draws them (`shownNames`). A point's names carry the key's spelling where its fret is one of the key's notes, and a name with a degree players use where the lattice's has none (`keyNamed`, RR6.19); what the map draws for a note at a level (`noteLines`) and the note panel's title (`noteTitle`, which main.ts calls) come from here, so the two agree |
| `infoFacts.ts` | The ⓘ popups' facts: a sentence about the key or the chord on screen, for each term |

**The UI (`src/view/`)**

| File | What it draws |
|---|---|
| `main.ts` | The shell: header (view, key, level), the toolbar (layers, the Chord box, the color code: one row over the map and the panel), the stage, settings kept in the browser, the address. Its `fitPanels` sizes the stage to the window: on a laptop the map comes first (F33), the dock taking only what leaves the map the key's region at the readable size (`mapNeed`, from `readableMost`, which tries the map at one size after another as LAYOUT-1 measures names on screen), down to a neck 420px wide; the legend opens by itself only where the map has room for it |
| `mapView.ts`, `rings.ts`, `panzoom.ts`, `lineDiagram.ts` | The map, the circle of fifths, zoom and pan, a move drawn as lines. The way to the circle (F23): mapView slides the rows on the flat map; then the same renderer draws `rings.ts`'s strip (stripModel, stripGeometry: straight, filling, rolling) and lastly the rings; panzoom's hold and tween keep the view still while it runs. Under the flat map, mapView draws the halo (F32, `haloLattice`): the lattice past the window, fading out, one path per step of fade, outside the fit; panzoom sets every hairline's width (`line.hair`, `path.hair`). A new key (F34): main's fitOnce has panzoom `slide` the view by the key's offset on the one plane (the svg carries `sliding` meanwhile; its end is `shift`'s), with the halo widened over the old window (`handle.halo`); on the rings it turns the circle instead, redrawing each frame with `turnedRings` |
| `tips.ts` | The help cards' tips, no DOM: each with its article, the lowest level that has the control it points at (`min`), and a Beginner wording where the standard one uses a term Beginner has not got (`plain`). `tipFits` and `tipText` decide what a level is offered; `guide.ts` only draws the cards. A Beginner's ⓘ popup takes its answer the same way, from `plain` in `infoFacts.ts` |
| `plainWords.ts` | The chord panel's Beginner wording, no DOM: a chord type, a chord's job, a move's name and an outside chord's heading in words a first-year student has, each still true. Swept over every chord type, root and key by `tests/plainWords.test.ts` against `audit.json`'s `beginner_jargon` |
| `chordPanel.ts`, `panel.ts`, `chordShapes.ts`, `notePanel.ts` | The right panel for a chord or a note |
| `bluesPanel.ts` | The Blues view's panel |
| `neckDock.ts`, `neck.ts` | The fretboard under the map: the key's column, the neck with its controls, and the lines saying what it shows (a grid: beside the neck, over the key's column, where the dock is wide; under it where it stacks) |
| `info.ts`, `guide.ts` | The ⓘ popups (their facts are `infoFacts.ts`); the help cards and tips |
| `kb.ts`, `kbData.ts`, `keyBasics.ts` | The knowledge-base drawer (opening on its start page), its articles, the live Key basics |

| `svg.ts`, `style.css` | Shared SVG helpers (among them the one close button and the drawn home star) and the one stylesheet. Its first block is the design tokens (colors, type, corners, shadow), the app's one look, Nouveau (F22); the SVG helper sets a `var(--…)` value as a style, so the map's neutral marks follow them. Colors with meaning (the colour code, the major/minor and function fills, home's red, the warnings) are not tokens (F15, ART-3) |

**The book (`src/book/`, F30, F31; the source format is docs/BOOK_FORMAT.md, decisions 33–38)**

| File | What it holds |
|---|---|
| `ch*.md`, `br*.md` | The chapters and breakouts: front matter (`id`, `title`, `part`, `order`, `question`, `summary`, `needs`, `after`, `terms`, `next`, `absorbs`, optionally `draft`), the story in Markdown, marked sections in the flow (`:::intermediate\|advanced\|math Heading \| Teaser` … `:::`), labeled paragraphs (`{worked out}`, `{hearing research}`, `{practice}`), directive lines (`::figure <id> key=value`, `::listen`, `::show map\|neck\|blues`, each with an indented `> caption`), `## Worked example`, `## Try it`, and links `[[ch05]]`, `[[term:id]]`, `[[kb:id]]` |
| `symbols.md` | "Reading the symbols", once written: `## Group`, then `### <symbol> {#id}` entries |
| `contents.ts` | Pure: the five parts and all 24 chapters planned (docs/BOOK_OUTLINE.md §2), with their numbers, titles and short questions; a written chapter's own title and question replace them |
| `book.ts` | Pure: bundles the chapters and reads them into blocks; a directive or section it does not know is an error in the tests; at load (`loadChapter`) such a file becomes a draft holding its error, so a chapter in progress never stops the app. A chapter that asks for a figure or sound not built yet (or says `draft: true`) is a **draft** (decision 13): `CHAPTERS` holds only the finished ones, which the build shows; the dev server also opens drafts, with a quiet placeholder for each missing figure or sound. `startsOpen` decides what a section shows on arrival; `linksOf` lists every link a chapter makes (the tests resolve each); `storyOf` finds the chapter that absorbs an article |
| `lookup.ts` | Pure: the lookup. **One source of truth for a term:** its id names either a knowledge-base article (`src/kb/<id>.md`; the card shows its title and summary, and leads to the full entry) or an entry of `symbols.md` (the card shows the symbol and its first paragraph), never both (a test). Where a term is taught is not written anywhere: it is the first chapter in reading order whose `terms` list it. A term with no entry yet is shown as plain text |
| `prefs.ts` | What the book remembers, as the mute is remembered (local storage): the math shown (`tonnetz-book-math`: set by opening a math section, cleared by closing one) and "Open everything" (`tonnetz-book-open-all`) |
| `modes.ts` | Pure: the ideal string of Chapter 1: pluck strengths aₙ = 2·sin(nπp)/(n²π²p(1−p)), the light touch (only modes with a node there survive), nodes in frets, the harmonics' notes; one decay rate for every harmonic (the model, as the chapter says) |
| `listen.ts` | Pure: what each play button sounds: notes as harmonic strengths over the open A, or (Chapters 2 to 8) steps of several voices, each a fundamental with its harmonics' strengths, a glide's end, an entry time, a label and a beat rate; and the one loudness curve both the sound and the spectrogram use (a held step barely falls) |
| `tuning.ts` | Pure: Part I's numbers: intervals as ratios and cents, fretted pitches, harmonics that meet or nearly meet and their beats, the roughness model (Sethares's fit, its constants marked "verify" in the spec), a chord's platform and its 2s folded out (on exact ratios, never fretted frequencies), the string's frets, still points and equal wires, the twelve ties, the pure grid (3ᵃ·5ᵇ, the dial, the drift from the fret), the comma loop and the price list |
| `sound.ts` | Web Audio, made on the first click that asks for sound: additive sines, every partial of every voice of a step scaled to sum to at most 1 (to a share of it under a drone), master −18 dBFS and a limiter; a glide as a linear frequency ramp; a held tone (`hold`) with a stop, a smooth retune and an end after 30 s; a soft tick; every note ends by itself; the book's one mute, remembered |
| `render.ts`, `book.css` | Draws a chapter in the drawer's page: the head (part and number, title, question; You'll need, After this you can; "Open everything"), the story, the marked sections (folded to heading, level tag and italic teaser above the reader's level), kind labels, figures, play buttons, "Show me", the worked example, Try it (Ear, Neck, Map drawn), the key terms; returns the function that stops its sound and motion. `book.css` holds the page's own rules (the reading measure, about 70 characters) |
| `card.ts` | A term's card: a `[[term:id]]` opens it in place over the page (definition, "Taught in", the full entry); one at a time; ✕, Esc or a click elsewhere closes it |
| `figures/state.ts` | What a chapter's figures share (pluck point, switches, touch, what is sounding) and the one animation loop, which runs only while something sounds and only for figures on screen |
| `figures/string.ts`, `harmonicRows.ts`, `spectrogram.ts`, `plate.ts` | The string (drag to pluck, eight modes with bars and switches, the light touch), the fingerprint on a pitch line, the computed spectrogram (canvas), and the recorded plate, shown only if `src/book/plates/<chapter>.<png/jpg/webp>` exists |
| `figures/partOne.ts` | Chapters 2 to 8's figures by id (render.ts asks it for any figure Chapter 1's four are not) |
| `figures/kit.ts`, `pitchRows.ts`, `lattice.ts`, `strip.ts`, `figures.css` | What they share: drawn controls (play/stop, a switch of choices, a drone with its stop), the readout, labels placed in lanes so none overlaps, a log pitch line, a beat's swell, reduced motion; rows of harmonics on one pitch line with their meetings and beats (two-notes, triad-family, twelve-ties); the map's own renderer (`renderMap`) given a model cut to the points and triangles a figure asks for (tie-steps, comma-loop, walk, window, map-piece); a play button's strip (time across, pitch up, each step's beat as its swell) |
| `figures/twoNotes.ts`, `roughness.ts`, `platform.ts`, `triadFamily.ts`, `foldTwos.ts`, `ruler.ts`, `openStrings.ts`, `twelveTies.ts`, `tieSteps.ts`, `commaLoop.ts`, `priceList.ts`, `walk.ts`, `window.ts`, `mapPiece.ts`, `intervalTable.ts` | One figure each, as docs/BOOK_FIGURES.md specifies it (`intervalTable.ts` is also the knowledge base's block `{{intervalTable}}`, registered in `main.ts`: one table in the chapter and in the lookup). Each plays through the page's `BookState` (`voice`, `drone`: one sound at a time; every timer, observer and drone ended by the page's stop) |
