# Review RR5, pass B: Beginner's Blues view, ⓘ popups and tips

Date: 2026-12-14. Reviewed at commit `ff101eb` (changes since `rr5-start`).

## Method

An independent read, as a musician and a teacher of first-year guitar students, of everything a Beginner reads in the Blues view, in the ⓘ popups and in the two help cards' tips. Nothing was taken from the code's comments or tests: each sentence was derived (bars of the form, notes, half steps, frets).

- **Sweep by code.** Temporary vitest sweeps (removed) called the app's own functions and printed what Beginner reads: `bluesMoves(root)`, `blues(root)` and `practiceMoves(root, chord)` over all 12 blues roots (5 chord changes and 9 lead moves each); every Beginner popup's lead and fact over all 24 keys; the popups that depend on the chord picked (`moves`, `into`) over every chord a user can pick, built as the app builds them (the map's triangle, its row): 24 keys × 24 triads = 576 selections; the Beginner map's chord names (`oneChordName`) in the 12 blues maps; and every tip through `tipFits` and `tipText`.
- **The running app**, with `bin/shot` at Beginner (and once at Intermediate, to compare), in WebKit and Chromium: the Blues view in A and in E♭, a bar picked, the Key view with a chord picked, a popup open, a help card open. This is how the controls Beginner's screen really has were established.
- Read: the knowledge-base articles the popups and tips link to (`twelveBar`, `bends`, `pentatonic`, `fit`, `scale`, `moves`), for consistency.

Counts below are from the sweeps. "Listed term" means a word on the project's own Beginner list (`audit.json`, `beginner_jargon`), plus "guide tone", which the ui-check already bans from Beginner's Blues panel.

## Summary

| ID | Severity | Finding |
|---|---|---|
| RSB1 | High | A blues in E♭ or A♭ at Beginner is spelled in D♯ and G♯: the map names its chords D♯m, G♯m, A♯m, "E♯" (F major), and five popups talk of "a blues in D♯", "D♯7", "F𝄪", while the rest of the screen says E♭. 2 of 12 roots. |
| RSB2 | High | The "What leads here" popup gives Beginner the standard term untranslated: "secondary dominant", "deceptive cadence", "modal mixture", "V7/♭V" in 372 of 576 selections, beside a panel that says the same move in plain words. In 60 of 576 it also names the chord by a spelling the Beginner map does not show (B𝄫 and F♭7 for A and E7 in C minor). |
| RSB3 | Medium | The "Smoothest moves" popup names the starting chord from a fixed table, not as picked: in D♭ major the home chord's loop starts "from C♯". 100 of 576 selections; 18 are chords of the key, in 10 of 24 keys. New with the plain wording. |
| RSB4 | Medium | The "Out of / Into" popup in the Blues panel still says "the two guide tones (3 and ♭7)", the term the panel was rewritten to avoid, and leads to an article the help card withholds from Beginner. Every root, every chord. |
| RSB5 | Medium | The neck tip "…All boxes shows the whole neck." is offered to Beginner, who has no All boxes control. |
| RSB6 | Medium | The tag "resolve" sits on three of Beginner's nine lead moves whose starting note is a chord tone marked ✓ just above (36 of 108): it contradicts the chips and the tag's own definition. |
| RSB7 | Medium | Three popups Beginner reaches still use a term or a control the level lacks: `fit` ("harmonic 1, 3, 5, 7 or 9"), `keyNeck` ("a mode … or all five"), `bends` ("between the minor and the major pentatonic"). |
| RSB8 | Medium | The scale-boundary and circle popups cross the sharp/flat seam wrongly: "C♯ major (relative of B♭ minor)" in D♯ minor; B♭ minor's neighbor is "D♯ minor", said to keep six of notes spelled in flats; F♯ major's neighbor is "C♯ major", a key the app does not offer. 3 of 24 keys. |
| RSB9 | Low | "Here:" introduces a fact that is not about what is on screen: the 12-bar popup says "In A, all three roots are open bass strings…" in every root. |
| RSB10 | Low | Tip: "the red band marks the seventh, its diminished chord" reads as the 7th degree (false in a minor key, where it is on the 2nd) or as a 7th chord. |
| RSB11 | Low | Small inconsistencies in Beginner's lead list: "1 → 2 of D7" beside "D7's 9th"; "F → F♯ over D7" in bold when no listed move uses it; "blue 5th" unexplained; the scale popup in a minor key lands "in G major (relative of E minor)" instead of in E minor. |
| RSB12 | Low | P, R and L: the map's badges, a tip, a help-card link and a popup use the letters; the panel's rows drop them, so a Beginner cannot match badge to row. |

Nothing was found broken at Intermediate or Advanced: they still read the standard terms (see the end).

---

## RSB1 (High): a blues in E♭ or A♭ is spelled in D♯ and G♯

**What is shown.** Blues view, Beginner, root E♭ (the same in A♭ with G♯). The panel, the bars, the neck and the map's notes all say E♭: "Blues in E♭ · E♭7 · A♭7 · B♭7", "the E♭ minor pentatonic, notes of G♭ major, so the map is G♭ major's", notes E♭ G♭ A♭ B♭ D♭. But:

- The map's chord names (one name each at Beginner, new in this milestone) are taken from D♯ minor: **G♯m (iv), D♯m (i), A♯m (v), B (VI), F♯ (III), C♯ (VII), E♯m, and a major chord named "E♯"** (it is F major). In A♭: G♯m (i), C♯m, D♯m, and "A♯" for B♭ major. The header says the map is G♭ major's; the map says F♯.
- The popups' facts are built from the same hidden tonic:
  - Minor pentatonic ⓘ (the new Beginner fact): "Leave out two notes of the **D♯ minor scale, E♯ and B**, and the pentatonic is what is left". In A♭: "the G♯ minor scale, A♯ and E".
  - The lead ⓘ (`fit`): "Take **F♯ in a blues in D♯: over D♯7** it is the blue note (~)…; over **G♯7** it fits (✓)…; over **A♯7** it rubs (X)."
  - `blue3`: "In D♯ it lives between F♯ and **F𝄪**: curl F♯ over D♯7, and leave it alone over G♯7".
  - `fundamentals`: "In D♯ the three roots are G♯ ← D♯ → A♯."; `bluesScale`: "in a blues in D♯".

**Derivation.** The statements are true by pitch (E♯ = F, B = C♭ are the 2 and ♭6 of the scale), but not one of the names is on the screen. E♭ minor is E♭ F G♭ A♭ B♭ C♭ D♭: the two notes the pentatonic leaves out are F and C♭. The three chords on screen are E♭7, A♭7, B♭7; there is no D♯7. A first-year student cannot map "E♯ and B" onto a neck that shows E♭ G♭ A♭ B♭ D♭, and reads a major chord called E♯ on the map. The cause is one mismatch: the Blues view names its root from one table (E♭, A♭) and the popups and the Beginner map name the key from the minor-key table (D♯, G♯).

**How often.** 2 of 12 roots (E♭, A♭); in each, about 12 of the map's chord names and 5 popups. At Intermediate the map shows both spellings, so the map half is new at Beginner; the popup half holds at every level.

**Fix.** In the Blues view, spell everything from the blues' root as the view names it: the Beginner map's one name and the popups' key name both from E♭ (A♭), never from the minor-key table. Add a test over the 12 roots that every note and chord a blues popup names is spelled as the panel spells it, and that no Beginner map name in a flat blues carries a sharp.

## RSB2 (High): the "What leads here" popup hands Beginner the untranslated term

**What is shown.** Key view, Beginner, a chord picked, the ⓘ beside "What leads here". It has no Beginner wording, so it shows the standard fact, whose last words are the move's standard term:

- C major, G♭ picked: "In C major, the first move that pulls toward G♭ is D♭7 (**V7/♭V**): **secondary dominant**."
- C major, Am: "…the first move that pulls toward Am is G7 (V7): **deceptive cadence**." The panel's first row, right under the popup's button, says: G7 "Surprise: sounds like home, but isn't".
- C major, Fm: "…is F (IV): **modal mixture**."
- C minor, the chord the Beginner map labels **A**: "In C minor, the first move that pulls toward **B𝄫 is F♭7 (V7/♭VII)**: secondary dominant." (Seen in the running app. The panel beside it also heads this chord "B𝄫 major · B𝄫 · D♭ · F♭ · Outside C minor (♭VII)" and the neck shows B𝄫 D♭ F♭, while the map shows A: that part is the chord panel's, noted here because the popup repeats it.)

**Derivation.** "Secondary dominant", "deceptive cadence" and "modal mixture" are on the project's own list of words a Beginner panel must not show; the panel was rewritten to say "Its own pull chord", "Surprise…", "Turns minor…" for exactly these moves. The popup undoes that one click away. Separately, A major in C minor is not usefully "♭VII spelled B𝄫": it is the major chord on the raised 6th (A C♯ E), and its dominant is E7, not F♭7. And "the first move that pulls toward Am is G7" misstates a deceptive cadence at any level: G7 pulls toward C; landing on Am is the surprise.

**How often.** 372 of 576 selections carry a listed term (secondary dominant 348, deceptive cadence 12, modal mixture 12); a further 96 say "authentic cadence", "predominant to dominant" or "tonic to subdominant". Among the chords of the key: 12 of 144 (the deceptive cadence, in every major key). 79 of 576 name a note or chord with a double accidental or F♭/C♭/E♯/B♯; in 60 of 576 the chord's name differs from the one name Beginner's map gives it (in 20 of 24 keys, always chords from outside the key). The popup's first chord and the panel's first row are the same chord by pitch in all 576.

**Fix.** Give `into` a Beginner fact that reuses the panel's own words and names: "In C major the chord that most often leads into Am is G7: a surprise, it sounds like it is going home." Take the chord names from the panel's first row, the term from the plain-terms table, and drop the slash numeral. For the deceptive cadence at every level, say "leads to" rather than "pulls toward". The B𝄫 naming of a picked chord belongs with the chord panel's findings.

## RSB3 (Medium): the "Smoothest moves" popup starts the loop from a chord named differently from the one picked

**What is shown.** Key view, Beginner, ⓘ beside "Smoothest moves". In D♭ major with the home chord D♭ picked: "Alternate P and L **from C♯** and after six chords you are back where you started: **C♯ → C♯m → A → Am → F → Fm → C♯**." In D♯ minor, home chord picked: "from E♭m…". In C major with F picked: "F → Fm → **C♯** → C♯m → A → Am → F", while the map shows D♭ under Fm.

**Derivation.** The loop itself is right in every case (P swaps major and minor on one root; L from a minor chord goes to the major chord a major 3rd below: Fm = F A♭ C → D♭ F A♭). But the names come from a fixed table of twelve (C♯, E♭, F♯, A♭, B♭), so the chord picked is renamed, and Fm's neighbor D♭ is called C♯. A loop of major 3rds must change spelling once (C, A♭, E); it need not misname its own starting chord. The standard wording started from the chord's name ("from D♭…: C♯ → …"), so the Beginner wording made the start worse while the list was already off.

**How often.** The start differs from the name on Beginner's map in 100 of 576 selections; 18 are chords of the key, in 10 of 24 keys (D♭, E, F♯, A♭ and B major; C♯, D♯, F, G♯ and B♭ minor), three of them the home chord itself (D♭ major, D♯ minor, G♯ minor).

**Fix.** Start from the picked chord's name as the map shows it, and spell each next chord from the one before by its interval (P: same root; L: a major 3rd below a minor chord's root, a major 3rd above a major chord's), with one respelling where a double flat would appear. Test: the first and last names equal the name on the map, in all 576.

## RSB4 (Medium): the Blues panel's ⓘ still says "guide tones"

**What is shown.** Blues view, Beginner, a chord picked: the ⓘ beside "Out of A7" and "Into A7" opens "Moves between the blues' chords: the 12-bar form changes chord five ways, and in each **the two guide tones (3 and ♭7)** move by half steps, or (V → IV) by whole steps together." with "More in the knowledge base".

**Derivation.** The sentence is true (I→IV: C♯→C, G→F♯; IV→I: F♯→G, C→C♯; I→V: C♯→D, G→G♯; V→IV: G♯→F♯, D→C; V→I: G♯→A, D→C♯). But the rows under it were rewritten so that Beginner meets no "guide tone" (the ui-check bans the word from this panel's text), and the map's help card hides this very article from Beginner. The popup is the one place left that says it, with no gloss.

**How often.** Every root, every chord picked: two buttons each.

**Fix.** A Beginner lead for `bluesMoves`: "The 12 bars change chord five ways. Each change here says where it happens in the form and what it does." Either drop "More" for Beginner or keep the article reachable in both places, one rule for both.

## RSB5 (Medium): a tip points Beginner at "All boxes"

**What is shown.** Neck help card, Key view, Beginner: "Click a box's name over the neck to see the key, and the chord, under the hand there. **All boxes shows the whole neck.**"

**Derivation.** Beginner's neck has the five box names and no "All boxes" pill (seen in the running app; at Intermediate the pill is at the row's right end). The milestone's rule is that a tip is shown only where its control is.

**How often.** 1 of the 5 tips Beginner's neck card rotates in the Key view.

**Fix.** A Beginner wording without the second sentence, and add "All boxes" to the patterns the tips test and the `beginner-tips` scenario check.

## RSB6 (Medium): "resolve" on bends that start from a chord tone

**What is shown.** Blues view, Beginner, "Bends and slides, most played first". Each move carries a tag. Three of the nine are tagged **resolve** though they start on a note the chips above mark ✓:

- over I7: bend ♭7 → 1 (G → A over A7). G is A7's ♭7: chip "G ✓".
- over IV7: bend 4 → 5 (D → E over D7), "Lands on D7's 9th: fine, but softer." D is D7's root: chip "D ✓".
- over V7: bend 4 → 5 (D → E over E7), "Lands on E7's root." D is E7's ♭7: chip "D ✓".

The sentence above the list says "the rest rub (X): bend or slide them onto a note that fits", and the app defines the tag (Blues basics) as "A note that rubs glides onto a chord tone: 4 → 5, ♭7 → 1".

**Derivation.** By the app's own rule a note fits when it is the chord's root, 3rd, 5th, ♭7 or 9th. G over A7 is the ♭7; D over D7 is the root; D over E7 is the ♭7. None rubs, so none "resolves" in the tag's sense; D → E over D7 leaves the root for a color tone, the opposite of resolving. The lines themselves are true ("Lands on the root, the strongest arrival" and so on); the tag is what misleads, and its example "♭7 → 1" is wrong over the I.

**How often.** 3 of 9 Beginner moves in every root: 36 of 108.

**Fix.** Tag these three by what they do: ♭7 → 1 over I and ♭7 → 1 of the V as "arrival" (or no tag), and D → E over IV7 with no tag, as the held note has none. Reword the definition's example to moves that do start on a rub (4 → 5 over I; the IV's 4 → 5). Test: a move tagged "resolve" starts on a note `markOver` does not call a fit.

## RSB7 (Medium): three more popups use what Beginner lacks

**What is shown**, at Beginner, each the knowledge-base summary used as the popup's one-line answer:

- "The lead over A7" ⓘ (`fit`): "In this app a lead note fits a chord when its fret is that of **harmonic 1, 3, 5, 7 or 9** of the chord's root (its root, 5th, 3rd, ♭7 or 9th)." Beginner's chips show ✓ and X; harmonic numbers are Advanced's.
- "The notes of C major" ⓘ on the neck (`keyNeck`): "…on top the scale, **a mode**, or the chord on display, in one box **or all five**." Beginner has no modes and no All boxes; the tips test already treats "mode" as a control Beginner lacks.
- "Bends and slides" ⓘ (`bends`), fact: "The ♭3 curl over the I chord is the signature sound of the blues: it lives in the half step **between the minor and the major pentatonic**." Beginner has no major pentatonic on screen, and the phrase is loose at any level: the half step is between the ♭3 and the 3.
- Lesser: the Chord box ⓘ (`chordText`) says the neck shows the chord's "shapes and triads"; Beginner's neck has no Triads.

**Derivation.** All true statements; the question is the level. The milestone's rule for popups is that where the standard answer uses a term or a measure Beginner does not have, Beginner gets its own. These were left on the standard answer.

**How often.** Every key and root; `fit` and `bends` are on screen whenever a blues chord is picked, `keyNeck` whenever the Key view's neck is open.

**Fix.** Plain leads: `fit`: "A lead note fits a chord when it is one of the chord's own notes (root, 3rd, 5th, ♭7) or its 9th." `keyNeck`: "The neck under the map shows the key's notes, and on top the scale or the chord on display, one box at a time." `bends` fact: "…it lives in the half step between the ♭3 and the chord's 3rd."

## RSB8 (Medium): the neighboring key across the sharp/flat seam

**What is shown.**

- Scale boundary ⓘ (Beginner's new fact), D♯ minor: "Slide the outline one step right and you are in **C♯ major (relative of B♭ minor)**: only one note changes, B becomes B♯."
- Same popup, F♯ major: "…you are in **C♯ major**…: B becomes B♯." The app's key row offers D♭, not C♯.
- Circle of 5ths ⓘ (standard fact, shown to Beginner), B♭ minor: "B♭ minor is the arc G♭ D♭ A♭ E♭ B♭ F C… One step clockwise is F minor, one step back **D♯ minor**: each keeps six of these notes." D♯ minor: "One step clockwise is **B♭ minor**…".

**Derivation.** C♯ major's relative minor is A♯ minor; B♭ minor's relative major is D♭ major. Mixing the two spellings in one clause states a relation that does not hold as written. D♯ minor (D♯ E♯ F♯ G♯ A♯ B C♯) shares no note name with B♭ minor's flats; "keeps six of these notes" is true only by pitch, and the key a 5th below B♭ minor is E♭ minor. The one-note changes themselves are right in all 24 keys (the 4th of the old key rises a half step).

**How often.** Scale popup: 2 of 24 keys (D♯ minor wrong as written; F♯ major names a key not offered). Circle popup: 2 of 24 (B♭ minor, D♯ minor). Three keys in all.

**Fix.** Name the neighbor in the same spelling family as the sentence: from D♯ minor, "A♯ minor (the notes of C♯ major)", or state it in flats throughout; from B♭ minor, "E♭ minor". Where the neighbor is a key the app lists under another name, add it once: "C♯ major (the app's D♭)".

## RSB9 (Low): "Here:" before a fact about A and E

"The 12-bar form" ⓘ in every root: "**Here:** In A, all three roots are open bass strings. In E, two are, and B7 is an easy open chord." True (A, D, E are the open 5th, 4th and 6th strings; in E, B is not open), but in a blues in F it is not about "here". The same line ends the three-roots fact. Fix: show it under "Here:" only in A and E, or say what is true of the root on screen (how many of its three roots are open strings: C 0… A 3, E 2, D 2, G 1).

## RSB10 (Low): "the red band marks the seventh"

Map tip, Key view, Beginner: "Scale boundary rings the key's six chords; the red band marks **the seventh**, its diminished chord: click its name." Meant as "the seventh of the seven chords". In a major key it happens to sit on the 7th note; in a minor key the diminished chord is on the 2nd (B° in A minor), and "the seventh" also reads as "a 7th chord". The legend's wording is better: "the key's one diminished chord". Fix: "…the red band marks the one left over, its diminished chord: click its name."

## RSB11 (Low): small inconsistencies in what Beginner reads

- Over IV7, move 3 reads "4 → 5 in A · **1 → 2 of D7**" and then "Lands on D7's **9th**". Say "the 2 (its 9th)" or show 9.
- "Each chord has its own blue 3rd: C → C♯ over A7, **F → F♯ over D7**, G → G♯ over E7." With D7 picked the bold pair is one Beginner's three moves do not include (it is the fourth), F is not a note of the pentatonic on screen, and move 2 then says "don't carry over the curl". True, but it points at a move the list does not show.
- "gliding across the **blue 5th**" (I7, move 2): the term is explained only in the Blues basics article.
- Legend of kinds lists slide and curl over IV7, where none of Beginner's three moves is one.
- Scale popup in a minor key: "you are in G major (relative of E minor)" from A minor. The reader is in a minor key: "you are in E minor (the notes of G major)".
- Circle popup: "a fifth below the **tonic**". Elsewhere Beginner reads "home".
- Tip "A faded chord or note is a repeat: click it": at Beginner a faded chord carries no name, so the thing to click is a blank pale triangle. True, and it works; the legend's sample is blank too.

## RSB12 (Low): P, R and L at Beginner

The map shows P, R and L badges on a picked chord, a tip says "Click a chord, then a P, R or L badge…", the help card links "One-step moves: P, R and L", and the popup says "Alternate P and L". The panel's "Smoothest moves" rows, though, drop the letters at Beginner ("Same root, other mood", "Swap one note: a close neighbor"), so nothing on screen ties badge L to its row. Either show the letter on the row at Beginner too (one convention everywhere), or keep the letters off the Beginner map and reword the tip and the popup. A teaching choice for Zahid.

---

## Checked and clean

**The five chord changes (all 12 roots, 60 lines).**
- "to the IV: the first change · The first chord change of the 12 bars: I7 leans toward IV7." The form drawn is I I I I | IV IV I I | V IV I V in every root (the app offers no quick-change or other variant on screen); bar 4 → 5 is its first change, and I7 is the dominant 7th of IV.
- "back home · Home again, a soft landing: two notes of IV7 each rise one fret." IV7's 3rd rises a half step to I7's ♭7 and its ♭7 to I7's 3rd (F♯ → G, C → C♯ in A); exactly two notes of IV7 lie a fret under a note of I7, in all 12 roots. Bars 6 → 7 and 10 → 11.
- "up to the V · It opens the last line, and at the very end it is the turnaround: V7 sets up the next 12 bars." Bars 8 → 9 (bar 9 starts the third line) and 11 → 12.
- "down to the IV · V7 steps down to IV7 instead of going straight home: a move the blues made its own." Bar 9 → 10, a whole step down.
- "home from the V · The strongest pull in the blues: V7, the tension chord, goes home to I7." Bar 12 → 1; "the tension chord" matches the Key view's Beginner wording.
- Each row's bars line matches the form; no row uses a listed term; Beginner never sees more than three rows a section (there are at most two).

**The lead over each chord (all 12 roots).**
- The counts: 3 of 5 pentatonic notes fit I7, 4 of 5 fit IV7, 2 of 5 fit V7; the blue note is the ♭3 over I7 and the ♭7 over V7; chips agree with the sentence.
- Each Beginner line against the notes: the ♭3 curl into I7's 3rd; 4 → 5 onto I7's 5th from the 4, which rubs; ♭7 → 1 onto the root; over IV7, ♭7 → 1 lands on its 5th, the ♭3 is its own ♭7, 4 → 5 lands on its 9th; over V7, ♭7 → 7 is its ♭3 → 3, 4 → 5 lands on its root, ♭3 → 4 lands on its ♭7. All true; the second count from the chord's root is right in each (4 → 5 of D7, ♭3 → 3 of E7, ♭6 → ♭7 of E7).
- Spellings follow the chord: E♯ as C♯7's 3rd, B♯ as G♯7's, C♭ as the ♭3 of A♭.
- "the 3rd, with the ♭7, is what makes the I a dominant 7th": true.

**Beginner's own popups.**
- Minor pentatonic: the two notes left out are the 2 and the ♭6 of the natural minor scale, and what is left (1 ♭3 4 5 ♭7) has no half step, in all 12 roots (spelling aside, RSB1).
- Scale boundary: the lead agrees with the legend ("the key's one diminished chord"); one step right is the key a 5th up, and exactly one note changes, the old key's 4th rising a half step, in all 24 keys.
- Color code: "its job in the key (home, away from home, tension) or … major or minor" matches the two choices Beginner has and the legend.
- Moves: the six-chord loop is a true P, L loop from every chord (names aside, RSB3), and says "loop of six chords", not "hexatonic".

**Standard popups Beginner also reads.**
- `fit` fact: the root's ♭3 is the blue note over I7, the ♭7 of IV7, and the ♭6 of V7 (rubs): right in 10 of 12 roots as spelled (RSB1 for the other two).
- `circle`: a major key is the arc from a 5th below home to five above; a minor key from four below to two above; the neighbor clockwise keeps six notes and raises one. Right in 22 of 24 as named (RSB8).
- `function`: the six chords and numerals are the key's own in all 24 keys, and its three words are glossed as the legend glosses them.
- `twelveBar`, `fundamentals`: the open-string facts are true.
- `halfSteps`, `bluesChords`, `chordText` (bar "triads"): true and readable.

**Tips.**
- Offered to Beginner, 15: map/Key 7, map/Blues 2, neck/Key 5, neck/Blues 1. None names VL, TD, the Triads, the modes, the lead marks, the major pentatonic or the scale choice, and none uses a listed term. Each card has at least one tip in each view, so the rotation never runs dry.
- Each points at a control Beginner has, checked in the running app (the diminished chord's clickable name in the code only): the role line in the chord panel, the P/R/L badges on the map, the Chord box, Scale boundary and its clickable diminished name, Circle of 5ths, the zoom buttons, the neck's drag edge, the box names, Chord Shape and its numbers, Fingers, the 12 bars, the root row. The one exception is RSB5.
- "On the neck a red star marks the key's home note" is true on screen.
- The help cards' links at Beginner leave out VL, TD, Triads, Modes, the blues scale, the major pentatonic and the blues moves.

**Intermediate and Advanced.**
- The Blues rows show the standard terms and lines with the voices ("A7 as the V7 of D", "the plagal return", "the blues retrogression", "the dominant resolution").
- The popups use the standard facts (the scale's tritone, "hexatonic cycle", TD₁₂ in the color fact): the Beginner wording is chosen only when the level is Beginner.
- Every tip is offered, in its standard words; the neck card at Intermediate shows Triads, Modes and All boxes (seen in the running app).
- The map's legend and the diminished chord's label keep "tritone" above Beginner.
- One line changed for every level, the major triad's use: "Bright and stable: home in a major key, and its I, IV and V." True; "home" and "its I" say the same chord twice (the chord panel's pass).
