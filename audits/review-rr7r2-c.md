# Review RR7.1 (fresh, second round), pass C: the chord panel at Beginner, in all 24 keys

Date: 2026-12-15 · Branch `key-story`, commit 60deeb9 · Read-only: no code, test or doc was changed.

## Method

- Role and standard: `docs/MUSICIAN_BRIEF.md`, AGENTS.md *Your role*, `docs/GOALS.md`, CLAUDE.md *What counts as
  correct*, AUDIT.md §1–2, the decisions table in `docs/TASKS.md`. No earlier review, register, log or commit
  message was read. Nothing in the app's comments or tests was taken as evidence.
- **Read line by line:** `snapshots/panels-beginner.txt`, every panel of C major (38) and A minor (26). E♭ major and
  F♯ minor were compared with C and A minor transposed by letter and interval, and every line that differed was read.
- **Run through the app's own functions:** the real panel (`renderChordPanel`, Beginner) rendered in-process for all
  24 keys: the 768 swept chords, plus 1,331 chords typed as in the Chord box (sus2, 5, 9, 11, 13, 7♭9, 7♯9, 7♯5, 7♭5,
  °, °7, +, m6, mMaj7, ø7, 6/9, maj7♯11, slash chords, and triads and 7ths on every chromatic root). 2,099 panels,
  11,076 move rows. The scripts lived in `$TMPDIR`; nothing was written to the repo but this report.
- **Each row checked by derivation, from pitch classes and letters:** every kept note is in both chords; every moved
  note leaves a note of the first chord, lands on a note of the second, by the half steps printed; every claim in a
  row's name (falls/rises a 5th, up/down a half or whole step, same root, relative, N notes shared, "its own pull
  chord", "you expect home", "the strongest ending", "amen", "steps up into", "every note moves a step", "one note
  moves a half step", the `home` tag) against the two roots, the two qualities and the tonic. Every header claim
  (degree, "borrows N notes", "the pull chord of X", "borrowed from X minor/major", "a half step above home",
  "shares two notes with home") against the chord's notes and the key's scale. Then the spelling: each note a row
  prints against the spelling of the chord it is said of.
- Code read for the cause of each finding: `plainWords.ts`, `chordPanel.ts`, `chordRead.ts` (`asPlayed`,
  `beginnerChordName`), `transitions.ts` (`voiceMoves`).
- Evidence for every finding below: the app's own functions, run. "Swept" means the chord is in the standard sweep
  (a chord a user reaches by clicking the map or a row); "typed" means it was entered as in the Chord box.

**Result in one line:** by pitch, everything the Beginner panel says about a move is true in all 24 keys (0 false
kept notes, 0 false moves, 0 false root-motion names in 11,076 rows), and no listed jargon word or Roman numeral
appears. What is wrong is (a) three statements that are false as worded, and (b) spelling: in the sharp and flat keys
a row often names a chord one way and its notes the other.

## Findings

### RR2C1 · High · A row names a note the chord does not have (the panel's own header spells it otherwise)

- **Where:** Beginner, *Smoothest moves* and *What leads here*; 20 rows of the standard sweep, in D♭, E, F♯, B major
  and C♯, D♯, G♯ minor (more among typed chords).
- **Text:**
  - G♯mMaj7 in G♯ minor. Header: `G♯ · B · D♯ · F𝄪`. Row: "G♯m7 · One note moves a half step · keeps G♯–B–D♯ ·
    **G → F♯** (−1)".
  - A♯7 in G♯ minor, D♯ minor, F♯ major. Header: `A♯ · C𝄪 · E♯ · G♯`. Rows: "A♯m7 · … · **D → C♯** (−1)",
    "A♯7sus4 · The 3rd lifts · **D → D♯** (+1)".
  - D♯7 in B, F♯ major, C♯, G♯ minor. Header `D♯ · F𝄪 · A♯ · C♯`. Rows: "D♯m7 · … **G → F♯**", "D♯7sus4 · … **G → G♯**".
  - D♯mMaj7 in D♯ minor: "D♯m7 · … **D → C♯**" (the chord has C𝄪). B+ in E: "B · … **G → F♯**" (F𝄪). C♯+ in F♯:
    "C♯ · … **A → G♯**" (G𝄪). F♯+ in B: "F♯ · … **D → C♯**" (C𝄪).
  - E in D♭ major (*What leads here*): "B · Falls a 5th · **keeps C♭** · D♯ → E, F♯ → G♯". The chords are B (B D♯ F♯)
    and E (E G♯ B): the note kept is B. Neither chord has a C♭.
- **Wrong:** the 3rd of A♯7 is C𝄪, not D; the 7th of G♯mMaj7 is F𝄪, not G. "The 3rd lifts: D → D♯" says a D is the
  3rd of an A♯ chord. One note has two names inside one panel, and the second name is a note of neither chord.
- **Derivation:** a major 3rd above A♯ is the third letter up, C, raised to 4 half steps: C𝄪. A major 7th above G♯ is
  the seventh letter, F, at 11 half steps: F𝄪. The header has it right.
- **Cause:** when the far chord shares the near chord's root, the moved note is respelled from the far chord's "plain"
  side while the header keeps the true spelling.
- **Proposed:** the row uses the spelling the header shows: "keeps G♯–B–D♯ · F𝄪 → F♯ (−1)", "C𝄪 → C♯", "C𝄪 → D♯";
  "keeps B · D♯ → E, F♯ → G♯".
- **Breaks:** SPELL-1, THEORY-4, UXC-1.

### RR2C2 · High · "Outside A minor · It borrows no notes from outside the key."

- **Where:** Beginner, the minor chord on the ♭6 in all 12 minor keys (Fm in A minor, A♭m in C minor, Dm in F♯
  minor …). Reached in two clicks: F in A minor lists "P · Fm · Same root, other mood" (it is in the snapshot).
- **Text:** `Fm · minor · F · A♭ · C` / "Outside A minor" / "It borrows no notes from outside the key."
- **Wrong:** the two lines contradict each other, and the second is false. A♭ is not a note of A minor.
- **Derivation:** A minor is A B C D E F G, with G♯ as its raised 7th. Fm is F A♭ C. A♭ has the pitch of G♯, and the
  count is made by pitch with the raised 7th counted as in the key, so it finds nothing outside. But the chord is
  spelled, correctly, with A♭ (a minor 3rd above F), and A♭ is outside.
- **Proposed:** "It borrows a note from outside the key." (A♭), or the fallback already used elsewhere: "It uses
  notes from outside the key." The count should not treat a minor key's raised 7th as a match for a note spelled as
  a ♭1 (A♭ in A minor, C♭ in C minor).
- **Breaks:** SAY-3, THEORY-9 (a note's place on or off the scale), G1.

### RR2C3 · High · "It shares two notes with home" said of chords that hold all three

- **Where:** Beginner, job line. (a) The 6 chord as a minor 7th in all 12 major keys: Am7 in C, Cm7 in E♭ (swept; in
  the snapshot). (b) The home chord typed with another bass note, in all 24 keys: C/E in C, Cm/E♭ in C minor.
- **Text:** (a) `Am7 · A · C · E · G` / "In C major: the 6 chord" / "Restful: it shares **two** notes with home and
  can stand in for it." (b) `C/E · C · E · G · bass E` / "In C major: **the 1 chord**" / "Restful: it shares two notes
  with home and can stand in for it."
- **Wrong:** (a) Am7 holds C, E and G, all three notes of C. (b) C/E is the home chord itself, in first inversion:
  it does not "stand in for" home and it shares three notes, not two. Its own rows then say "Leaving home" and "A
  strong pull: the tension resolves", which treat it as home.
- **Derivation:** A C E G ∩ C E G = {C, E, G}. C/E = C E G over E: the tonic triad, I⁶.
- **Proposed:** (a) count the notes, as the row names already do ("A close neighbor: three notes shared"), or drop
  the number: "Restful: close to home, and it can stand in for it." (b) "Home chord" / "With E in the bass." and
  nothing about standing in.
- **Breaks:** THEORY-2, SAY-3.

### RR2C4 · High · A "pull chord" named from the flat side of a chord spelled from the sharp side

- **Where:** Beginner, *What leads here*, and one header. Swept: G♯ and G♯7 in F♯ minor (snapshot), D♯ and D♯7 in C♯
  minor, D♯ in E, G♯ in A, A♯ and A♯7 in G♯ minor, A♯ in B (9 rows); header of F and F7 in D♯ minor. 48 rows once typed chords are counted.
- **Text:** G♯ in F♯ minor (`G♯ · B♯ · D♯`): "**E♭7** · Its own pull chord · keeps **D♯** · **G → G♯** (+1), B♭ → G♯
  (−2), **D♭ → B♯ (−1)**". D♯ in C♯ minor: "**B♭7** · Its own pull chord · keeps A♯ · D → D♯ (+1), F → D♯ (−2),
  A♭ → F𝄪 (−1)". F in D♯ minor (`F · A · C`): "The pull chord of **A♯**".
- **Wrong:** the chord a 5th above G♯ is D♯7, not E♭7. As printed, E♭7 "keeps D♯" (it has E♭), its leading tone reads
  as a letter that does not move (G → G♯), and D♭ → B♯ reads as two letters down for one half step. Each pitch is
  right; the line as written is not a description of E♭7 → G♯.
- **Derivation:** V7 of G♯ is on the fifth letter above G: D♯ F𝄪 A♯ C♯. F𝄪 → G♯ is the leading tone rising a half
  step; C♯ → B♯ is the 7th falling a half step; D♯ is kept. The app writes exactly this where D♯ is a note of the key
  (G♯ in B major: "D♯7 · keeps D♯ · F𝄪 → G♯ …"), so the same move is spelled two ways in two keys.
- **Cause:** `asPlayed` refuses a chord with a double sharp for a root outside the key and takes the "players' name";
  the kept note and the target keep the other spelling.
- **Proposed:** one side for both ends of a pull-chord row. Either D♯7 with its F𝄪 (as B major already shows it), or,
  if E♭7 is to be the name, the row is spelled wholly from E♭7 and the target (E♭ G B♭ D♭ → A♭ C E♭) cannot then be
  called G♯: in that case say less and do not list the row. For F in D♯ minor: "The pull chord of B♭" does not fit
  the key either; the true name is E♯ (E♯ G𝄪 B♯), V of A♯, so the plain fallback "It uses notes from outside the key"
  is the honest line.
- **Breaks:** SPELL-1, SPELL-2 ("one spelling rule in every section"), THEORY-4.

### RR2C5 · Medium · A renamed chord whose notes, on the same row, keep the other spelling

- **Where:** Beginner, every section; 200 rows of the standard sweep in 22 of the 24 keys (117 on ordinary chords,
  83 on diminished 7ths and augmented triads), and about 590 more among typed chords. C major has 3, A minor 2.
- **Text (swept):**
  - E♭ major, the ♭6 chord shown as `B · D♯ · F♯`, "Borrowed from E♭ minor": "E♭ · … keeps **E♭** · G → F♯, B♭ → B";
    "A♭m · A close neighbor: two notes shared · keeps **C♭–E♭** · A♭ → F♯"; in D♭'s panel "B · Up a whole step, rock
    style · **B → D♭** (+2), D♯ → F, F♯ → A♭".
  - A♭m in E♭: "R · **B** · Its relative · keeps **C♭**–E♭ · A♭ → F♯"; "L · **E** · keeps A♭–**C♭** · E♭ → E".
  - D♯ in C♯ minor: "R · **Cm** · Its relative · keeps D♯–F𝄪 · A♯ → C"; "L · **Gm** · keeps **F𝄪–A♯** · D♯ → D".
  - G♯ in F♯ minor: "R · **Fm** · Its relative · keeps G♯–B♯ · D♯ → F". C♯ in F♯ minor: "L · **Fm** · keeps
    **E♯–G♯** · C♯ → C". E♯° in F♯ minor: "Fm · keeps E♯–G♯ · B → C".
  - D♭ major: "A · Borrowed from D♭ minor": "D♭ · … keeps **D♭** · F → E, A♭ → A" (A has C♯).
  - C major: E7 → "**F°7** · keeps **G♯**–B–D · E → F"; G+ → "**E♭** · keeps G–**D♯** · B → B♭"; F♯°7 → "Cø7 · keeps
    **F♯**–C–E♭". A minor: B7 → "**C°7** · keeps **D♯–F♯**–A · B → C".
- **Wrong:** the row tells a Beginner that B "keeps C♭", that Gm "keeps F𝄪–A♯", that E♭ "keeps D♯". None of those
  notes is in the chord as the app spells it when it is opened (B D♯ F♯; G B♭ D; E♭ G B♭). To follow the row one has
  to know that two names are one fret, which is the idea the level's word list keeps out. The P rows were given a
  patch for the root alone ("Same root (G♭ = F♯), other mood"), which is the kind of bridge text decision 26 rules
  out; the R and L rows and the kept notes have nothing.
- **Derivation:** G♯ major's relative minor is E♯ minor (E♯ G♯ B♯), sharing G♯ and B♯; called Fm, its notes are
  F A♭ C and it shares no letter with G♯ B♯ D♯. The ♭VI of E♭ is C♭ E♭ G♭, which does keep E♭; called B, it is
  B D♯ F♯ and keeps D♯.
- **Proposed:** one rule: every note on a row is spelled as the chord it belongs to is spelled on that row. Where
  the two chords then disagree about a shared pitch (B's D♯ against E♭'s E♭), the row cannot say "keeps": either the
  far chord takes the near chord's side (C♭ beside E♭m and A♭m; E♯m beside G♯ and C♯; G♯°7 for E7's neighbor, whose
  notes G♯ B D F are exactly that chord), or the voice line is left out for that row. For the diminished 7th, naming
  it from the note the line already prints as its lowest sharp (G♯°7, D♯°7) needs no double flat and is how players
  name it too.
- **Breaks:** SPELL-1, SPELL-2, UXC-1, LVL-3 in spirit (the level relies on an idea it does not name).

### RR2C6 · Medium · The minor v is called "the tension chord" in a row, against its own panel

- **Where:** Beginner, *Where it goes*, minor keys, home chord as m7 or mMaj7: 24 swept rows (Am7 and AmMaj7 in A
  minor, in the snapshot; the same in the other 11 minor keys), more among typed chords (m9, m11, m13).
- **Text:** Am7 in A minor: "**Em** · Up a 5th, to the tension chord". Em's own panel in A minor: "Leans toward
  home, more softly than the major chord on the 5th." E's: "The tension chord: it pulls you home."
- **Wrong:** "the tension chord" is the app's Beginner name for the dominant, and decision 22 keeps it for V (and
  vii° on the raised 7th); v gets the softer words. Here both E and Em are "the tension chord" in adjacent rows. The
  triad's row is right ("Am → Em · Leaving home").
- **Derivation:** Em in A minor is E G B: no G♯, so no leading tone and no tritone with D; it is the minor dominant.
- **Cause:** `plainMove` names "Up a 5th" by the root alone (root a 5th above the tonic).
- **Proposed:** the name only where the chord on the 5th has a major 3rd; for v: "Rises a 5th: a soft, light move",
  as the same root motion reads elsewhere.
- **Breaks:** THEORY-2, UXC-1; contradicts decision 22.

### RR2C7 · Medium · A diminished triad on the tonic "likes to move" down a 5th: "a strong, natural move"

- **Where:** Beginner, typed chord, a diminished triad on the tonic of each major key (C° in C, 12 keys).
- **Text:** `C° · C · E♭ · G♭` … "Where it goes: The chords C° likes to move to, the most natural first." /
  "**F** · Falls a 5th: a strong, natural move · keeps C · E♭ → F (+2), G♭ → A (+3)".
- **Wrong:** this is not where C° goes. A diminished triad resolves as a leading-tone chord, up a half step (C° → D♭),
  or, as a common-tone diminished chord, back to the chord on its own root (C° → C). C° → F has no leading tone into
  F (E is missing) and takes G♭ to A by an augmented 2nd.
- **Derivation:** C E♭ G♭ is vii° of D♭ (C → D♭, G♭ → F). Against F major it holds only F's 5th.
- **Proposed:** say less: no "Where it goes" row for a diminished triad that is not the key's vii° or ii°; its
  *Smoothest moves* (C° → Cm) can stay.
- **Breaks:** SAY-3, THEORY-3, G1 ("exploration is free; nonsense is not").

### RR2C8 · Low · "Home: the strongest ending" said of a dominant in inversion, and of G6

- **Where:** Beginner, typed chords: G7/B → C, G6 → C, Gadd9 → C (all 24 keys for the slash chord).
- **Wrong:** the strongest ending is root-position V(7) → I. V⁶₅ → I is a pull home but not the strongest close; G6
  (G B D E) is as much Em7 over G as a dominant.
- **Proposed:** "Pulls home" for a dominant with another bass note or without the plain triad/7th.
- **Breaks:** THEORY-3 (a cadence keeps its name only where it holds).

### RR2C9 · Low · ♭VIImaj7 is "Borrowed from C minor"

- **Where:** Beginner, typed chord, 12 major keys: `B♭maj7 · B♭ · D · F · A` in C, "Borrowed from C minor".
- **Wrong:** C minor has B♭ D F A♭ (B♭7). The A is C major's own note; only B♭ is borrowed (decision 8 derives the
  same: B♭maj7 in C takes B♭ Lydian, the chord's tones plus the key's notes). The triad B♭ is rightly "borrowed".
- **Proposed:** for the maj7: "It borrows a note from outside the key." (B♭), without naming C minor as the source.
- **Breaks:** THEORY-8 ("borrowed from the parallel key" only of a chord the parallel key holds).

### RR2C10 · Low · Wording

- "Down through the key, to a tense chord" (F → B° in A minor, ♭6 chord → 2 chord, 24 rows). The root falls a
  tritone; "down through the key" names no motion a student can check. Suggest "On to the 2 chord, a tense one".
- sus4 type line, "Its 4th usually falls a half step, and the chord becomes major", shown under Csus4 in C minor,
  where the 4th falls a whole step to E♭ and the chord becomes minor. Suggest "Its 4th usually falls back to the 3rd."
- G7sus4, AmMaj7, C5, 6/9, 11th and 13th chords read "chord" where every other panel has a type name, and have no
  description line. Saying less is right; the bare word "chord" under the name looks like a gap. Give the type its
  plain name ("7th sus4", "minor with a major 7th", "power chord: root and 5th") or leave the slot empty.

## Checked and sound

- **Voice moves, by pitch, all 24 keys (11,076 rows):** every kept note is in both chords; every moved note leaves
  the first chord and lands in the second by the half steps printed. No exception. (THEORY-4 holds by pitch; the
  findings above are about letters.)
- **Move names, all 24 keys:** falls/rises a 5th, up/down a half or whole step, "from a step below", "from a half
  step above", same root, relative, the shared-note counts on rows, "its own pull chord" (root a 5th above, major
  3rd), "you expect home and get X" (only from the key's V or V7), "Home: the strongest ending" (V → home only),
  "A strong pull: the tension resolves" (V → the other-mode tonic), the "amen" names (root down a 4th; "ending"
  only onto home), "Leaving home", "Straight to the tension chord", "Steps up into home/the next chord" (root up a
  half step), "Every note moves a step", "One note moves a half step", "The 3rd lifts/drops", "Down to the 4 chord,
  the rock way" (V → IV), "Back home, gently" (v → i), "The back way home" (♭VII7 → I), the Pachelbel rows (vi → iii
  and iii → IV, as in D–A–Bm–F♯m–G–D–G–A). No row fails, apart from RR2C6–RR2C8.
- **"Smoothest moves · One note moves; the others stay"**: true of every row in the section, every key.
- **The `home` tag** is on the key's home chord only, in its own mode; no row calls another chord home.
- **Headers, all 24 keys:** the degree words match the root against the major scale (decisions 19, 26: ♭3, ♭6, "the
  chord on the ♭7", "on the raised 7th", "on the 7th degree"); no Roman numeral in any Beginner panel (decision 25);
  "borrows a note / two notes" matches the count in every case but RR2C2; "The pull chord of X" always names the
  chord a 5th below, a chord of the key (the major V in minor keys); "A half step above home", "Home, turned
  minor/major", "With F♯ from outside A minor" (Am6), "The major 4 chord of folk and soul" (IV7 in minor), "The
  tension chord of C, the relative major: it pulls there, not home" (G7 in A minor) are all true.
- **Minor keys (decisions 4, 22):** V is "The tension chord: it pulls you home"; v and ♭VII "Lean toward home, more
  softly than the major chord on the 5th"; vii° sits "on the raised 7th". F → G♯ in ii° → V is printed as (+3) with no
  comment at Beginner, as decision 1 has it.
- **Plain words (LVL-3):** none of the listed terms, nor "cadence", "tonic", "subdominant", "interval", "leading
  tone", in any of the 2,099 Beginner panels. "Dominant" appears only inside chord-type names (dominant 7th, 9th,
  13th), which is the chord's name.
- **Type lines (THEORY-5):** the one-line descriptions for major, minor, 7, maj7, m7, 6, m6, add9, °, °7, ø7, +,
  sus2, 9, maj9, m9, 7♭9, 13 are true of the type. "In a blues, all three chords are this type" holds for the
  standard 12-bar blues.
- **Correct spelling where the key asks for it:** F𝄪 as the leading tone of G♯ minor, C𝄪 of D♯ minor, B𝄫 in G♭m (iv of
  D♭), C♭ in A♭m and D♭7, D♯ in G+, E♭ in F♯°7, D♭ → B in ♭II → V. These are right and should stay.
- **Typed chords that say less:** a slash chord over a non-chord bass (C/D♭), C5, and far chords with no role show
  their notes and "It uses notes from outside the key", with no invented role.
