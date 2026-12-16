# Review RR7.1 (fresh, third round), pass D: the book's Chapters 12, 13, 14 and Breakout B

Date: 2026-12-15 · Branch `key-story`, commit badf7e6 · Read-only review; no code changed.

## Method

**Read first:** CLAUDE.md, docs/MUSICIAN_BRIEF.md, AUDIT.md §1–§2, docs/BOOK_FORMAT.md. Not read: audits/ (other than this file), the feedback, batch and nightly logs, ERRATA.md, git messages, the deleted book.

**Slice:** `src/book/ch12-the-fourth-note.md`, `ch13-the-key-with-two-movable-notes.md`, `ch14-the-smallest-moves.md`, `brB-two-rulers.md`, every sentence, table, exercise and number, and the figures and sounds they name (`chord-grids`, `add-seventh`, `platform` presets `major-7th`, `minor-with-floor`, `major`, `move`, `two-switches`, `map-piece`, `flip`, `move-diagram`, `neck-triads`, `two-rulers`; the sounds `four-sevenths`, `sus-and-six`, `three-endings-minor`, `am-to-f`, `walking-line`, `one-note-moves`).

**How each claim was judged.**
- Spellings, chord tones, scale steps, numerals: by hand.
- Ratios and cents: recomputed (1200·log₂). All of these hold: 8:10:12:15, 10:12:15:18, 36:45:54:64, 45:54:64:80, 5:6:7:9, 6:8:9, 8:9:12, 12:15:18:20, 16:20:25, 40:48:60:75; 27.3¢, 31.2¢, 21.5¢, 772.6¢, 427.4¢, 41.1¢; the diminished 7th's 315.6 + 294.1 + 315.6 + 274.6 = 1200; every row of Chapter 13's math table; 64/45 = 609.8¢.
- Every grip laid out string by string in standard tuning, and run through the app's `holdable`: all the grips printed are playable and sound the notes named (3x34xx, 3x44xx, 3x33xx, 7x776x, x5x56x, x3x45x, x02110, x04210, xx3210, 021000, 042000, the top-string triads xxx010/210/211/231).
- VL, TD and TD₁₂: recomputed with `src/core/cd.ts` (`vl`, `td`, `td12`, `etdFret`, `group`, `neighbourhood`) for C against every chord named. Every number in Chapter 14's and Breakout B's tables agrees with the core, and so do the price list (1.60, 2.37, 2.46, 3.17, 4.04, 5.24) and the bands.
- Figures and sounds: the code read, and its pure functions run in a temporary test (`tests/zz-review-d.test.ts`, removed with `bin/tidy`): `gripOf`, `numeralIn`, `moveWords`, `walkOn`, `rulers`, `minorSetting`, `seventhOf`, `moves`, `colourOf`, `band`.
- History and practice: from the standard sources as I know them (no network).

**Not verified:** nothing was looked at in a browser. The three `::show map` captions (what the Key view draws for Cmaj7 in C, E7 in A minor, F minor in C) were checked only as far as the code read (the panel does print "VL n · TD₁₂ n", the map does badge P, R, L and the half-step arrows). Links to terms were not walked.

**Result:** 1 High, 5 Medium, 12 Low.

## Findings

### RR3D1 · High · brB-two-rulers.md: "None does" is false, and "by all of those G is nearest" is false for shared notes

**Text.** (Advanced, "Where the model parts from the textbooks") "Does any standard account put E major nearer to C than G is? None does, and this model does: 4.74 for E and for A♭, 4.77 for F and for G. … Standard accounts of how chords are related count other things: shared notes, the circle of fifths, a chord's job in the key. By all of those, G is C's nearest relative and E is a visitor from outside."

**What is wrong.** Two statements of fact.
1. A standard account does put E nearer than G: voice-leading distance. It is the neo-Riemannian measure that Chapter 14 has just taught as standard theory, and the page's own table prints it two screens up: VL 2 for E, VL 3 for G. Richard Cohn's hexatonic systems (1996) rest on exactly this: C, E and A♭ major are each other's nearest major triads by voice leading, nearer than the 5th-related ones. Dmitri Tymoczko's geometry measures the same way.
2. By shared notes, G is not C's nearest relative. C E G and G B D share one note; C E G and E G♯ B share one note; A minor and E minor share two. Shared notes ranks Am and Em first and cannot tell G from E. Only the circle of fifths and function (and the notes the two *keys* share) put G first.

**Derivation.** C→E: C→B 1, G→G♯ 1, E held: 2 frets. C→G: C→B 1, E→D 2, G held: 3 frets (`vl` gives 2 and 3). Common tones: {C,E,G}∩{G,B,D} = {G}; ∩{E,G♯,B} = {E}; ∩{A,C,E} = {C,E}; ∩{E,G,B} = {E,G}.

**Proposed.**
> One kind does: counting frets. By voice leading, E major is 2 from C and G is 3 (the VL column above), and neo-Riemannian theory (Chapter 14) calls C, E and A♭ close for that reason. The accounts that deal in keys say the opposite: on the circle of fifths G is one step from C and E is four, G is the key's V, and the key of G shares six of C's seven notes where the key of E shares three. By those, G is C's nearest relative and E is a visitor from outside.
>
> What is new in this model is the reason. To get from C to E it sends C to G♯ and G to B. Each is a 3rd, and a 3rd is cheap. A hand would never play it that way: it would move C down one fret to B.

and the teaser: "Why does this model put E major as near to C as G?"; in "In short", "the standard accounts of chord relations (the circle of fifths, function)".

**Evidence:** derived; run through `vl`. **Breaks:** KB-2.

### RR3D2 · Medium · brB-two-rulers.md: the recipe given for TD₁₂ does not produce the page's numbers

**Text.** (story) "For a chord change, it pairs the notes off, adds up the numbers of the three moves, and keeps the pairing that costs least. Priced on the frets, the total is **TD₁₂**", followed by the price list; (worked example) "TD₁₂ sent C to D, because a whole step is cheaper than a half step on its list"; (Intermediate) "D minor, a chord of the key, is remote at 7.95, because none of its notes is held"; (Try it) "(D minor: no note is held.)"; (math) "On the frets (TD₁₂). … a move of k frets is priced at an average of t …".

**What is wrong.** A reader who applies the recipe to the price list on the page gets different totals for three of the ten rows, and can refute the stated reason for D minor:

| C to | cheapest pairing by the printed list | total | the page |
|---|---|---|---|
| Dm | C→F, E→A, G→D: a 4th, a 4th, a 5th | 4.81 (near) | 7.95 (remote) |
| Fm | C→F, E→A♭, G→C: a 4th, a 3rd, a 4th | 5.58 (far) | 8.07 (remote) |
| B♭ | C→F, G→B♭, E→D | 7.23 (far) | 9.52 (remote) |

The core does something the page never says: it chooses the pairing on the *pure* ratios of the map (`td`), and only then prices each move of that pairing by its frets (`td12`: "td's pairing, each move priced at its tempered size"). On pure ratios the map's D minor has the lower D, 10/9 (Chapter 10), which is 40/27 from G and not a 5th (odd limit 27, t = 4.75), so three 4ths and 5ths are not on offer; and E to A♭ is 32/25 (t = 4.64), not a 3rd. "No note is held" is not the reason: with no note held, three 5ths would cost 4.81, which is near.

**Derivation.** `td(C, Dm)` = 7.925 = 3.170 + 1.585 + 3.170 (ties with 1.585 + 1.585 + 4.755, log₂243 both ways). `td(C, Fm)` = 7.814 = 2·log₂15 (ties with log₂3 + log₂3 + log₂25; the tie goes to the pairing with more notes held). `etdFret` = [0, 4.04, 3.17, 2.46, 2.37, 1.60, 5.24, 1.60, …].

**Proposed.** Story: "For a chord change, it pairs the notes off on the map, where every interval has its pure ratio, adds up the numbers of the three moves, and keeps the pairing that costs least. That pairing, with each move priced by its frets, is **TD₁₂**." Under the price list: "The list prices a move once the pairing is chosen. It does not choose the pairing: on the map G to the D of D minor is not a pure 5th (Chapter 10's lower D), so the model cannot send it there cheaply." Intermediate: "D minor, a chord of the key, is remote at 7.95: none of its notes is held, and its D is the lower one, a comma short of a 5th from G." Math, after the TD₁₂ paragraph: "TD₁₂ keeps TD's pairing and reprices its moves; it does not look for a cheaper pairing on the frets." Figure caption: "On the right, the pairing that costs least on pure ratios, each move priced by its frets, and the total, TD₁₂."

**Evidence:** run through `td`, `td12`, `etdFret`; read from code. **Breaks:** KB-2 (the app's own model described so that its numbers follow).

### RR3D3 · Medium · brB-two-rulers.md: two chords of the key are remote, not one

**Text.** (Try it) "**Map** Find the chord of the key that TD₁₂ calls remote, and say why. (D minor: no note is held.) *(Advanced)*"; (Intermediate) "In C, by TD₁₂: Am, Em, F and G are near. D minor, a chord of the key, is remote at 7.95".

**What is wrong.** B° is a chord of the key (Chapters 10 and 12 count seven) and the core gives it the same 7.95, remote. A student who answers "B diminished" is right and the key says otherwise.

**Derivation.** `neighbourhood(0,'')`: B° vii° VL 5, TD 7.92, TD₁₂ 7.95, "leap, remote"; Dm ii the same.

**Proposed.** "**Map** Two chords of the key are remote by TD₁₂. Which? (D minor and B°, both 7.95.)" and in the Intermediate section "D minor and B°, chords of the key, are remote at 7.95" (with RR3D2's reason).

**Evidence:** run through `neighbourhood`, `td12`. **Breaks:** KB-2.

### RR3D4 · Medium · ch12-the-fourth-note.md: in the three grips of the exercise the 3 and the 7 do not stay or fall a fret

**Text.** (Try it, Intermediate) "Play Dm7, G7, Cmaj7 as three-note grips: x5x56x (D C F), 3x34xx (G F B) and x3x45x (C B E). Follow the 3 and the 7 from chord to chord: at each change one of them stays and the other falls one fret."

**What is wrong.** True of the note names, not of these grips. The second grip is on a different pair of strings, so the note that "stays" jumps an octave and the note that "falls one fret" leaps up a 7th.

**Derivation.** x5x56x = D3, C4 (3rd string, fret 5), F4 (2nd string, fret 6). 3x34xx = G2, F3 (4th string, fret 3), B3 (3rd string, fret 4): C4→B3 falls a fret, but F4→F3 drops an octave. x3x45x = C3, B3, E4 (2nd string, fret 5): B3 stays, but F3→E4 rises eleven frets.

**Proposed.** The standard shells on strings 5, 4 and 3: "x535xx (D F C), 3x34xx (G F B) and x324xx (C E B). Follow the 3 and the 7 from chord to chord: at each change one of them stays under the same finger's string and the other falls one fret." (D3 F3 C4 → G2 F3 B3 → C3 E3 B3: F stays, C falls to B; B stays, F falls to E. All three pass `holdable`.)

**Evidence:** derived on the neck. **Breaks:** KB-2.

### RR3D5 · Medium · ch12 / listenTwo.ts: the sound called C6 has no G, so it is not "the same four notes" as Am7

**Text.** `::listen sus-and-six` caption: "Then C6, and the same four notes with A in the bass: Am7." Story: "C6 is C E G A. Those are the notes of Am7 in another order."

**What is wrong.** The button strums the grip x32210, which sounds C3 E3 A3 C4 E4: three notes, an A minor chord over C. The strip under the button names them, so the reader sees and hears a "C6" with no G beside a sentence that says four.

**Derivation.** x32210: 5th string fret 3 = C, 4th fret 2 = E, 3rd fret 2 = A, 2nd fret 1 = C, 1st open = E. `GRIPS.C6 = 'x32210'`.

**Proposed.** Give the sound a C6 with its 5: x35555 (C3 G3 C4 E4 A4, a first-finger note and a barre; `holdable`), or sound it close, C3 E3 G3 A3, as `four-sevenths` sounds its chords. Text unchanged.

**Evidence:** read from code; run through `gripOf`. **Breaks:** KB-2 (a sound plays what its text says).

### RR3D6 · Medium · ch13-the-key-with-two-movable-notes.md: the chord table's header counts F and G as "6" and "7"

**Text.** (Intermediate, "The chords of each") header "| Setting | On the 1 | 2 | ♭3 | 4 | 5 | 6 | 7 |", with "F, ♭VI" and "G, ♭VII" under "6" and "7".

**What is wrong.** By the one count, used in the same chapter's switch table ("♭6 (F)", "6 (F♯)") and in the walking-line table, F is the ♭6 and G the ♭7. The header puts ♭VI under "6". The header already writes ♭3, so it is not counting scale steps.

**Proposed.** "| Setting | On the 1 | 2 | ♭3 | 4 | 5 | ♭6 or 6 | ♭7 or 7 |".

**Evidence:** derived. **Breaks:** the one count (decision 26).

### RR3D7 · Low · ch12-the-fourth-note.md: "the root holds the 1" is true of one of the two tunings the table gives

**Text.** (Advanced) "In the major 7th and the dominant 7th the root holds the 1 … In the minor 7th and the half-diminished no note holds the 1: the series starts outside the chord, on F for A C E G and on G for B D F A."

**What is wrong.** The table's own second tunings fold differently: 36 : 45 : 54 : 64 → 9 : 45 : 27 : 1 and 45 : 54 : 64 : 80 → 45 : 27 : 1 : 5. With the key's F, both series start on F, a note of the chord.

**Proposed.** "With F at harmonic 7, the root holds the 1 in the major 7th and the dominant 7th … and the series of B D F A starts on G. (With the key's own F, both G7 and Bø7 fold onto F: 9 : 45 : 27 : 1 and 45 : 27 : 1 : 5.)"

**Evidence:** derived. **Breaks:** KB-2.

### RR3D8 · Low · ch12-the-fourth-note.md: "a bare 7 points at a key", without "major"

**Text.** "A letter with a bare 7 is a major chord with a ♭7, and only one chord of a key is built that way: the one on V. So a bare 7 points at a key. G7 says 'C is home', whether or not a C chord has been played."

**What is wrong.** True of a major key's own chords. G7 is equally the V7 of C minor (Chapter 13), and in a blues the home chord itself is a 7 (Chapter 20), so the unqualified claim is one a later chapter has to take back.

**Proposed.** "…only one chord of a major key is built that way: the one on V. So a bare 7 usually points at a home: G7 says 'C', major or minor, whether or not a C chord has been played. (The blues is the exception, Chapter 20.)"

**Evidence:** derived. **Breaks:** KB-2 (a later chapter never corrects an earlier one).

### RR3D9 · Low · ch12 / chord-grids: C7 is labeled I7 beside the sentence that says it is not home

**Text.** "C7 is no longer home. It is the V7 of F." The figure `chord-grids chords=C,Cmaj7,C7,Am,Am7` prints the numeral `I7` over C7 (`numeralIn('C','C7')`).

**Proposed.** Show no numeral for C7 in this figure, or V7/IV at Intermediate and above.

**Evidence:** run through `numeralIn`. **Breaks:** KB-2.

### RR3D10 · Low · ch12-the-fourth-note.md: "Two seventh chords have not appeared"

**Text.** "Two seventh chords have not appeared: the one with a minor chord below and a 7 on top, and the one built of minor 3rds all the way up."

**What is wrong.** Chapter 13 then lists a third, C+maj7, among harmonic minor's seven. **Proposed.** "Some seventh chords have not appeared, among them …".

**Evidence:** derived. **Breaks:** KB-2.

### RR3D11 · Low · ch13-the-key-with-two-movable-notes.md: the bold in the chord table misses C+, and the summary of the 7's effect misses it too

**Text.** Harmonic and melodic rows: "C+, ♭III+" not bold, though it differs from natural minor's C as E and G♯° do. "Raising the 7 turns v into V and puts a diminished chord on the leading tone."

**What is wrong.** Raising the 7 changes three chords (♭III→♭III+, v→V, ♭VII→vii°), as raising the 6 changes three (the exercise says so for the 6). `minorSetting` confirms.

**Proposed.** Bold C+ in both rows; "Raising the 7 turns v into V, ♭VII into vii° on the leading tone, and ♭III into ♭III+."

**Evidence:** run through `minorSetting`. **Breaks:** KB-2.

### RR3D12 · Low · ch13 / chord-grids: Am6 is labeled "i6"

The walking-line figure prints numerals `i`, `i(maj7)`, `i7`, `i6`, `♭VImaj7`. "i6" is also how textbooks write a first-inversion tonic (figured bass). The chapter's text gives no numerals here. **Proposed.** No numerals in this figure (the chord never leaves i until the last), or "i(add 6)". Unsure: it is how lead sheets write it.

**Evidence:** run through `numeralIn`. **Breaks:** KB-2.

### RR3D13 · Low · ch13-the-key-with-two-movable-notes.md: "musicians who had no theory of harmonics"

**Text.** (Advanced) "a minor chord was felt to be a less final place to stop than a major one, by musicians who had no theory of harmonics to tell them so."

**What is wrong.** They had no harmonic series (Mersenne, Sauveur: 17th to 18th century), but they did have a theory of ratios that said it: Zarlino (1558) ranked the major 3rd above the bass over the minor on the numbers 1 to 6. **Proposed.** "…by musicians who knew the ratios but not yet the harmonic series behind them."

**Evidence:** history as published; no source opened. **Breaks:** KB-2.

### RR3D14 · Low · ch14-the-smallest-moves.md: R's "most notes shared" sets it apart from flips that share as many

**Text.** Flip table, "In plain words": R "its relative: most notes shared, other mood"; L "swap one note: a close neighbor".

**What is wrong.** All three flips keep two notes and swap one (the chapter's own point). What R alone has is that the two chords' *keys* share all seven notes. **Proposed.** R: "its relative: the same key's notes, other mood"; L: "the root gives way to the note under it".

**Evidence:** derived. **Breaks:** KB-2.

### RR3D15 · Low · ch14-the-smallest-moves.md: "Up to 2 … most of the chord is held"

**Text.** "Up to 2, the app calls a change smooth: most of the chord is held."

**What is wrong.** C to E, A♭ or F minor is VL 2 with two notes moving and one held. **Proposed.** "Up to 2, the app calls a change smooth: no note goes far, and at least one is held."

**Evidence:** run through `vl`, `group`. **Breaks:** KB-2.

### RR3D16 · Low · ch14 / platform preset=major: the figure shows A major in a chapter that speaks only of C

The caption ("The major chord on planks 4, 5 and 6. Move the middle note down one fret, as P does") is true, but the figure's notes are A, C♯, E (Chapter 3's preset) and the middle note the reader moves is C♯. **Proposed.** Caption: "A major chord, here A (A C♯ E), on planks 4, 5 and 6. Move its middle note, C♯, down one fret, as P does…".

**Evidence:** read from code (`PRESETS.major`). **Breaks:** KB-2.

### RR3D17 · Low · brB-two-rulers.md: sums that do not add up as printed

**Text.** "4.04 + 4.04 = 8.07"; table "Dm … 7.95 … two whole steps and a 4th" (3.17 + 3.17 + 1.60 = 7.94 from the list).

**What is wrong.** Rounding (4.0374 × 2 = 8.0748; 3.1718 × 2 + 1.6022 = 7.9458), but a careful reader sees wrong arithmetic. **Proposed.** "two half steps at 4.04: 8.07 in all (the prices are rounded)", and one note under the price list: "Prices are shown to two places; totals are added before rounding."

**Evidence:** run through `etdFret`. **Breaks:** KB-2.

### RR3D18 · Low · brB-two-rulers.md: "Dark blue means … simple intervals lead there"

**Text.** (What this changes) "Dark blue means: by this app's model, simple intervals lead there from home."

**What is wrong.** On the default map only home itself is dark blue (#352a87). The near chords are mid blue to blue-green (Am #1388d3, Em #079dcf, G #08aac1). **Proposed.** "The blues mean: …; the nearer, the darker."

**Evidence:** run through `colourOf`. **Breaks:** KB-2.

## Checked and found sound (the main points)

- **Chapter 12.** The seven seventh chords, their four kinds and numerals; the two-triangle table (the figure gives C+Em, Dm+F, Em+G, F+Am, G+B°, Am+C, B°+Dm, and only G lights the chain); iii7 and vi7 as the two that share three notes with Imaj7; every ratio and cents value; the sus table and "two 5ths stacked"; the shells; the open-chord changes; the suspension's origin. `four-sevenths` plays Cmaj7, C7, Cm7, Cø7 on C3. The platform preset's six tunings give 8:10:12:15, 10:12:15:18, 4:5:6:7, 36:45:54:64, 5:6:7:9, 45:54:64:80.
- **Chapter 13.** The four settings, their steps and chords (the figure's `minorSetting` agrees row for row, in the one count); the three endings (the figure says G rises 2, G♯ rises 1, D falls 2); the walking line in A minor and in E minor, fret by fret, and its sound (A3 G♯3 G3 F♯3 F3 brought out); the augmented chord and diminished 7th sections; the math table; "stable is not home" in three keys; Picardy third and Rousseau 1768. The `minor-with-floor` preset gives 10:12:15 and 8:10:12:15.
- **Chapter 14.** P, R, L from C and from A minor (the app's `moves` agrees, with the edges named); the gap argument for R; P, L, R from C to C minor, A♭, F minor; the VL table and its definition (the core agrees); the six one-fret moves; C, Am, F, Dm on the top strings as 010, 210, 211, 231 (the figure walks exactly these); `one-note-moves` (G3 C4 E4: top, bottom, middle note moves). VL is labeled the app's own, twice.
- **Breakout B.** Every VL and TD₁₂ in the table, the pairings named, the bands, the dots, the pure TD figures (4.75, 6.97, log₂25 = 4.64), Partch and 1949. The page says plainly, in title, story, summary and "In short", that both rulers are the app's own and measure no hearing.

## The verify notes

**Chapter 12**
- "sus" from the suspension of counterpoint (a held note delaying the 3rd, the 4 resolving down by step): **confirmed**; it is the standard account (the 4–3 suspension: preparation, suspension, resolution).
- The outline's "uncertain root" lines not printed as research: **confirmed** as described; the chapter prints only the derived series on F and the practice of naming by bass and key.
- "The dominant 7th fuses only when its 7th is tuned to harmonic 7" left to Chapter 11: **confirmed** that this chapter makes no such hearing claim (but see RR3D7 on the folded column).

**Chapter 13**
- Sources comment, Picardy third (Renaissance origin, common in the Baroque, the name in Rousseau's *Dictionnaire de musique*, 1768): **confirmed**.
- The Picardy third as "historical witness" that a minor chord was felt less final: **could not check** against a source; it is a common reading and the period's own theory (Zarlino) supports it better than the affect quotations do. The wording "had no theory of harmonics" needs care (RR3D13).
- "By Chapter 3's account, the sound has become more fused" (F under A C E): **confirmed** as a derivation (8:10:12:15 on F); it is worded as the model's account, not as a listening result, which is right.
- "The raised 7th at cadences is older than the major and minor keys" not printed: **confirmed** not printed (and true: musica ficta's raised leading tones at cadences are medieval and Renaissance practice).
- Dorian in rock, funk and modal jazz; melodic minor first over a tonic minor-major 7th: **confirmed** as standard teaching (the ♭6 is the avoid note over a tonic minor chord).

**Chapter 14**
- L = "leading-tone exchange" (Leittonwechsel): **confirmed**; it is Riemann's term and the standard reading of the letter. Riemann's dates (1849–1919), Lewin, Hyer and Cohn: **confirmed**.

**Breakout B**
- "Limit" devised by Harry Partch; *Genesis of a Music*, 1949: **confirmed**.
- "Every number computed from src/core/cd.ts": **confirmed** by recomputation (see RR3D2 for what the text says about how they arise, and RR3D17 for the rounding).
