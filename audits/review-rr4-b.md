# Review RR4, pass B: the blues and the harmonic series

2026-12-14. An independent read of what the app says about the blues and the harmonic series after RR4
(`git diff rr4-start..HEAD` over the Blues panel, `bluesContext`, `infoFacts`, `guide`, `theory`, `main` and the
nine blues articles), judged against CLAUDE.md, *What counts as correct*. Not read: `audits/`, the batch log,
the tasks, the feedback log, the errata, the commit messages, `reference/`.

Method: every ratio and cent value recomputed (1200·log₂ r); the Blues functions called for all 12 roots from a
temporary test (deleted); the map's lattice points for a blues in A read from `homeMap(9,'m')`; the Blues view and
the *Blues basics* article looked at in WebKit and Chromium.

Result: **the numbers are all right.** RR4's hedge ("One explanation: …") is in the four places it was put, and
the blue third now reads as an area. What remains: one sentence that is wrong as written, one that points at the
wrong G on the map, and several places where the harmonic-series account is still stated as fact, most visibly
the name "7th harmonic" used for a pitch area and for the reason a move exists. Three findings (RRB1, RRB2, RRB6)
are in text RR4 did not touch, but it is in the files of this pass and is on screen now.

| ID | Severity | In one line |
|---|---|---|
| RRB1 | High | bends.md: "The other harmonics … (the 3rd 14¢ under, the 5th 2¢ over)" has the harmonic numbers crossed |
| RRB2 | Medium | harmonic7.md: "16/9 … (the G on the key's row)": on the map shown, the key's row holds the 9/5 G |
| RRB3 | Medium | "7th harmonic" names a blue area and a move's reason: the one explanation, stated as fact |
| RRB4 | Medium | Two more unhedged statements: "Each root with its harmonics 5, 3 and 7", "are harmonics of A" |
| RRB5 | Medium | "The blues lives between the frets": the blue 5th area is centered on a fret; bends.md says two stops, not three |
| RRB6 | Medium | *Blues basics* is offered at Beginner and is the harmonic account throughout |
| RRB7 | Low | "the frets of their 7th harmonics"; "They share a fret"; 471¢ beside "31¢ under its fret" (it is 29¢) |
| RRB8 | Low | The 6 → ♭7 bend: "a little short of a half step" against "two thirds of a fret"; a circular sentence |
| RRB9 | Low | The stock sentence "One explanation: …" opens an article with nothing to explain, and repeats |
| RRB10 | Low | harmonics.md: "the dominant 7th the blues lives on", unhedged |
| RRB11 | Low | Small wording: "the 4th fret", "a quarter tone" as a fixed stop, "why the blues bends", two names for one map |

---

## RRB1 (High): the harmonic numbers are crossed in bends.md

**Shown** (article *Bends, curls and slides*, The math; every level, every key):
"The other harmonics sit close to their frets (the 3rd 14¢ under, the 5th 2¢ over), too close for anyone to bend for."

**Why it is wrong.** The subject is "harmonics", so "the 3rd" and "the 5th" read as harmonic 3 and harmonic 5.

- harmonic 3 = 3/2 = 701.96¢: **2¢ over** the fret (700)
- harmonic 5 = 5/4 = 386.31¢: **13.7¢ under** the fret (400)

The sentence gives them the other way round. It is right only if "the 3rd" means the chord's 3rd (harmonic 5)
and "the 5th" the chord's 5th (harmonic 3), which is the very trap the app warns of twice ("Watch the numbers:
harmonic 3 is the scale's 5th, and harmonic 5 its 3rd", harmonics.md and fit.md). The bullet just above it uses
"the 7th harmonic", so the reader is counting harmonics.

**Fix.** "The other chord tones sit close to their frets (the 3rd, harmonic 5, 14¢ under; the 5th, harmonic 3,
2¢ over), too close for anyone to bend for."

## RRB2 (Medium): harmonic7.md points at the wrong G

**Shown** (article *What the map cannot show here*, The math):
"16/9 = 996.1¢, two 4ths up (the G on the key's row)" and "9/5 = 1017.6¢ … where the dotted line lands".

**Derivation.** The Blues panel says "the map is C major's with the star on A". On that map A is the point
(−1, 1), that is 5/3 of C, one row above the key strip. The two Gs:

- (1, 0): on the key strip, the row of C–G–D, ringed and tagged ♭7. From A: (3/2)/(5/3) = 9/10, so **9/5**.
- (−3, 1): on A's own row, two fifths to the left, faded at the window's edge. From A: 3⁻² = **16/9**.

So the G "on the key's row", as the map shows the key, is the 9/5 one; the 16/9 G is on the row of the three
roots. The numbers are right; the pointer is wrong or at best ambiguous, and the next line ("Of the Gs beside A
on the map") sends the reader to look.

**Fix.** "16/9 = 996.1¢, two 4ths up: the G two steps left of A, on the row of the three roots (faded, at the
map's edge)" and "9/5 = 1017.6¢ …: the ringed G on the row below, where the dotted line lands".

## RRB3 (Medium): "7th harmonic" as the name of an area and of a reason

**Shown.**
- The picture *The blues lives between the frets*: three shaded areas labeled "blue 3rd", "blue 5th", "7th harmonic".
- The reason tags on the move list (Intermediate, Advanced), every key: `7th harmonic` on the 6 → ♭7 bend over I,
  on the 2 → ♭3 bend over IV, and on "hold ♭3" over IV.
- *Blues basics*, the major pentatonic: "the 6 → ♭7 bend toward the 7th harmonic (B.B. King)".
- The same picture's list: "`7th harmonic` 31¢ under the ♭7 fret: play the ♭7 … or bend up from the 6".

**Why it misleads.**
1. Two labels name pitch areas by their standard names; the third names a single pitch (7/4, which the picture
   also draws as the ring) and puts it on a shaded band from the 6 to the ♭7. The rule of this release is that
   blue notes are areas, not ratios. The standard name is the **blue seventh**, and the app already uses it
   (`bluesContext`: ♭7 = "the blue seventh").
2. As a *reason*, the tag states the harmonic-series account as fact: that the player bending 6 → ♭7 is aiming
   at 7/4. The app's own text says otherwise two lines later ("Usually to about the fret"; bends.md: "Players
   mostly bend to about the fret"). Naming B.B. King beside "toward the 7th harmonic" attributes the aim to him;
   what is documented is a half-step bend from the 6 to the ♭7.
3. "hold ♭3" over IV7 carries the tag though nothing between frets happens: the note is simply the chord's ♭7,
   a chord tone, held at the fret. The move's own text says so.

**Fix.** Rename the area and the reason "blue 7th" (picture, tags, `REASONS`); keep the ring as the one mark for
7/4, with its hedge in the list line: "`blue 7th` the ♭7 is often placed low; one explanation is the 7th
harmonic, 31¢ under the fret (the ring)". Give "hold ♭3" over IV the tag `resolve` or no tag (it is a chord
tone). In the major-pentatonic line: "the 6 → ♭7 bend (B.B. King)".

## RRB4 (Medium): two more places where the account is stated as fact

**Shown.**
- *Blues basics*, Their 7th chords (all levels): "Each root with its harmonics 5, 3 and 7: a dominant 7th.
  One explanation: a dominant 7th is close to harmonics 4 : 5 : 6 : 7 of its root …". The first sentence says the
  chord *is* those harmonics; the second, correctly, that it is *close to* them. The table under it heads the
  columns "3 (h5) · 5 (h3) · ♭7 (h7)".
- The lead over a chord, Advanced, every chord and key: "3 of 5 pentatonic notes are harmonics of A (the number)".

**Derivation.** Root + harmonics 5, 3, 7 is 4 : 5 : 6 : 7, the harmonic seventh chord (0, 386, 702, 969¢). The
dominant 7th the band plays is 0, 400, 700, 1000¢: its 3rd 14¢ and its 7th 31¢ away, a gap the app itself calls
"plain" (cents.md). The fretted C is not a harmonic of D; it is the fret nearest harmonic 7. fit.md words this
with care ("its fret is that of harmonic 1, 3, 5, 7 or 9"); the panel does not.

**Fix.** "Each root with its 3rd, 5th and ♭7: a dominant 7th. One explanation of why it can sound settled: these
are close to harmonics 5, 3 and 7 of the root (the row 'vs the fret' shows how close)." And at Advanced:
"3 of 5 pentatonic notes fit A7 (the number: the harmonic of A whose fret it is)".

## RRB5 (Medium): the picture's blue 5th, and "between the frets"

**Shown.** The band "blue 5th" runs from the 4 to the 5, darkest from about 560 to 640¢, centered on the ♭5 fret,
which carries a blues-scale dot; the legend calls the bands "between frets". Its line reads: "Mostly passed:
slide 4 → ♭5 → 5; sometimes bent up from the 4 and held for the tension". bends.md: "Only two stops between
frets matter in practice" (the blue third and 7/4).

**Why it confuses.** Everything the app says about the blue 5th happens *on* the ♭5 fret (a slide through it, a
half-step bend to it); the picture's title and legend say it lies between frets; the article says only two
between-fret stops matter. Three statements, not consistent. As drawn, the band is not wrong (the blue fifth is
a variable lowered 5th), but the reader is told the opposite of what the text then teaches.

Also in this picture: the first two bands fade out at both ends; the third ("7th harmonic") fades only at the
6 and ends with a hard edge on the ♭7 fret. No edge is a ratio, as intended, but the hard edge says the low
seventh never passes the fret, while the app itself lists the ♭7 → 7 curl over V and the ♭7 → 1 bend.

**Fix.** Legend: "blue areas" in place of "between frets". Blue 5th line: "the ♭5 fret and the pitches around
it: mostly passed …". In bends.md: "Two stops between frets matter in practice; the blue 5th is mostly played
at its fret". Let the third band fade a little past the ♭7 fret, like the others.

## RRB6 (Medium): Blues basics at Beginner

**Shown.** The map's help lists "Blues basics: how the blues is built" at every level. Its content is the same
at every level: "each the 3rd harmonic of the one before (×3 …)", "harmonics 5, 3 and 7", the columns h5/h3/h7,
the row of cents, 9/5, 7/4, "31¢ above harmonic 7".

**Why.** The panel takes care to keep harmonics out of the Beginner's view (the `7th harmonic` tag is dropped
at Beginner; the badges are ✓ and X, not harmonic numbers). The first article a Beginner is sent to for the
blues then opens with exactly that material. What a Beginner needs is in the same article and needs no
harmonics: three chords a 5th apart, each a dominant 7th; the minor pentatonic is their roots and ♭7s; it lacks
their 3rds; the major pentatonic supplies two of them.

**Fix (a teaching decision).** At Beginner draw the article without the harmonic wording: "three roots, a 5th
apart", the chord table with 1 3 5 ♭7 and no cents row, the picture's third band as "blue 7th". Keep the
harmonic account for Intermediate and above.

## RRB7 (Low): the pentatonic as "roots plus the frets of their 7th harmonics"

**Shown.** pentatonic.md: "On the frets, those five notes are the three bass notes (A, D, E) and the frets of
their 7th harmonics (G, C, D): one explanation of why one scale works over all three chords. They share a fret,
not a pitch: each 7th harmonic lies 31¢ under its fret." bluesScale.md: "… They share a fret, not a pitch:
measured from A, the 7th harmonic of E is 21/16 (471¢) and the root D is 4/3 (498¢); each 7th harmonic lies 31¢
under its ♭7 fret." infoFacts (bluesScale): "the ♭3 and ♭7 are on the frets of the 7th harmonics of the IV and
the I (a fret, not the same pitch: 31¢ apart)".

**Checked.** The set is right in all 12 keys: roots {1, 4, 5} with the chords' ♭7s {♭7, ♭3, 4} is the minor
pentatonic, and the hedge is there. Three points of wording:
1. "The frets of their 7th harmonics" is a roundabout name for a plain fact: G, C and D are **the ♭7s of the
   three chords**. Said so, the statement needs no hedge; the harmonic reading can follow as the one explanation.
2. "They share a fret": in pentatonic.md "They" reads as the five notes; in bluesScale.md it has to be found.
3. bluesScale.md puts 471¢ and "31¢ under its fret" in one sentence. 500 − 470.8 = **29.2¢**, not 31: the 21/16
   is measured from a pure E (702¢), the 31¢ from a fretted E (700 + 968.8 − 1200 = 468.8¢). Both are right;
   together they do not add up for a reader who checks. (21/16 against 4/3 is 64/63 = 27.3¢.)
4. "Why one scale works over all three chords" is generous: by the app's own count 3, 4 and 2 of the 5 notes fit
   over I, IV and V. The hedge covers it; "why the one scale has something to say over each chord" would be truer.

**Fix.** "Those five notes are the three roots (A, D, E) and the ♭7s of their chords (G, C, D). One explanation
ties this to the harmonic series: each ♭7 fret lies 31¢ above its root's 7th harmonic." In bluesScale.md name
the pair ("E's 7th harmonic and the root D share a fret, not a pitch") and drop either the 471¢ or the 31¢.

## RRB8 (Low): how far the 6 → ♭7 bend goes

**Shown.** bends.md: "reached by a bend from the 6 toward the ♭7, a little short of a half step. Players mostly
bend to about the fret. Singers, slides and bends can reach the lower pitch." The ⓘ fact for harmonic7: "Bend
the 6th … up about 69¢, two thirds of a fret".

**Derivation.** 968.8 − 900 = 68.8¢: two thirds of a half step, a third short. "A little short" undersells a
gap the app elsewhere calls plain; the two texts disagree in words. And in a bullet about bends, "… bends can
reach the lower pitch" after "players mostly bend to about the fret" runs in a circle.

**Fix.** "… a bend from the 6 of about two thirds of a half step (69¢). Players mostly bend on to about the fret."

## RRB9 (Low): the stock sentence

"One explanation: a dominant 7th is close to harmonics 4 : 5 : 6 : 7 of its root, which is why it can sound
settled." appears word for word in the panel, harmonic7.md, fundamentals.md and bluesScale.md.
- harmonic7.md **opens** with it: "One explanation:" of nothing yet asked. Lead with the question: "A blues
  rests on a dominant 7th as its home chord. One explanation of why it can sound settled: …".
- In fundamentals.md it follows "harmonics 4, 5, 6 and 7 are close to A C♯ E G, the notes of A7" and says the
  same thing again, then "That is one reason A7 can be home": the hedge twice in three sentences.
- A reader who opens ⓘ from *Their 7th chords* reads the sentence, then reads it again as the article's first line.
- The grammar puts the hedge on the wrong clause: "close to 4 : 5 : 6 : 7" is the measured fact; "which is why
  it can sound settled" is the explanation.

## RRB10 (Low): harmonics.md

"Harmonics 4 : 5 : 6 are C E G, a major triad: why a major chord sounds like one rich note. Add 7 and you have
the dominant 7th the blues lives on." The second sentence is the account RR4 hedged elsewhere, here as fact and
without "close to" (harmonic 7 over C is a B♭ 31¢ under the fret, as the table above it says). Fix: "Add 7 and
you are close to a dominant 7th, 31¢ low on its 7th: one explanation of the blues' home chord ([[harmonic7]])."
"Why a major chord sounds like one rich note" is the same kind of claim; "one reason" would match.

## RRB11 (Low): small wording

- blue3.md: "400¢, the 4th fret (fret 3 is the ♭3)". Frets here count from the root, not from the nut; in A at
  the 5th fret the ♭3 is fret 8. Say "four frets above the root".
- bends.md: "the blue third, a quarter tone above the ♭3": a fixed stop, where blue3.md says "≈ 350¢ … the usual
  target, not a measured standard". Add "about".
- *Blues basics*, the minor pentatonic: "The missing 3rds are why the blues bends." Of the app's own top three
  moves over I, two (4 → 5, ♭7 → 1) have nothing to do with a 3rd. "One reason the blues bends."
- The map's legend says "home: A, drawn on A minor's map"; the panel beside it, "the map is C major's with the
  star on A". The same map under two names on one screen; pick one (the panel's is the fuller).
- fundamentals.md: "the string sounds every multiple of its frequency at once": nearly (a real string is
  slightly inharmonic and a pluck leaves some out). "Sounds a whole series of multiples" is safer.

---

## Checked and clean

- **Every number recomputed:** 7/4 = 968.83¢ (31.17 under the fret); 16/9 = 996.09 and 9/5 = 1017.60, so 27.26
  and 48.77 above 7/4 ("27¢ and 49¢"); 21/16 = 470.78; 4/3 = 498.04; 7/6 = 266.87; 6/5 = 315.64; 11/9 = 347.41;
  5/4 = 386.31 (13.69 under); 3/2 = 701.96 (1.96 over); 110 Hz × 4, 5, 6, 7 = 440, 550, 660, 770; the 6 to 7/4 =
  68.8¢ ("about 69¢, two thirds of a fret"); "a third of a fret below the G fret"; the panel's row 0, −14, +2, −31.
- **7/6 as "the ♭3 as the IV's 7th harmonic":** (4/3)(7/4) = 7/3, so 7/6. Right.
- **9/5 as "a major 3rd and two minor 3rds up":** (5/4)(6/5)(6/5) = 9/5, and it is where the dotted line lands.
- **"Of the Gs beside A on the map, 16/9 and 9/5 …":** right, and rightly narrower than the old "every grid G"
  (225/128 = 976.5¢ is under 8¢ from 7/4).
- **pentatonic.md, "two runs a comma apart":** the root D (4/3) and the stand-in D (27/20) differ by 81/80. Right.
- **The blue third** (blue3.md and the picture): an area with no ratio edges, reference points only, 350¢ called
  a usual target. The band sits between the ♭3 and the 3 frets and fades at both. Right.
- **The ring at 7/4** in the picture and on the bend rulers: at 968.8¢ and 68.8¢ above the 6, in all 12 keys.
- **The moves, all 12 keys:** every start, target and chord-relative interval right (2 → ♭3 is the IV's 6 → ♭7;
  ♭6 → 6 the IV's ♭3 → 3; ♭7 → 7 the V's ♭3 → 3; ♭3 → 4 lands on the V's ♭7; 4 → 5 on the IV's 9th). Spelling
  clean in every key (C♭ in A♭, E♯ and B♯ in C♯).
- **Bends as played:** 4 → 5 and ♭7 → 1 whole-step, the ♭3 curl, 2 → 3 in the B.B. box, ♭3 → 4 as a tension
  bend, "full bends aim at the fret": all standard teaching, and the ranking is called a convention.
- **Renames:** "the three roots (I, IV, V)", "rubs", "a blues in A", "the bend from the 6 toward the ♭7" are used
  consistently; no "fundamentals", "clash", "grind", "Blues Bend", "true ♭7" or "the A blues" is left in any text
  a user sees ("fundamental" remains only in its acoustic sense in harmonics.md, correctly).
- **Major pentatonic** (panel and article): its notes, what it shares with each chord, the C♯ against D7's C,
  the shape three frets lower with the root under the fourth finger, the eight and nine-note composites. Right.
- **The tips:** "The 7th harmonic lies about 31¢ below the ♭7 fret: one explanation of why singers often place
  the blues ♭7 low" (hedged, right); the 14¢ major third; C–G 3/2 TD 1.58 and C–F♯ 45/32 TD 5.49 (log₂3, log₂45).
- **Beginner's move list:** no harmonic tag, no cents; the IV's "hold ♭3" reads "D7's own ♭7: land on it and
  leave it". Right for the level.
