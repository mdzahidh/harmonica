# Review RR3, pass A: the guitar neck

Independent read of what changed since `rr3-start` in the chord shapes on the neck: which shapes are generated
and which leads (`voicings.ts`, `grips.ts`), the fingerings (`fingersFor`), the CAGED name on each box
(`shapeOf`), the dock (`neckDock.ts`) and the articles `voicings.md`, `keyNeck.md`, `boxes.md`. Judged against
how the guitar is played and taught, not against the app's own notes.

**Method.** A temporary sweep (deleted) ran all 19 chord types on 12 roots through every box of all 24 keys, at
Beginner (no muted-5th grips) and Intermediate (with them): 60,283 shapes, 22,216 first shapes at Intermediate.
For each: frets, fingering, box label, whether the grip is on the app's list of taught grips, and the app's own
voicing-fault score. "n first" below counts (key, box, chord) cases at Intermediate where the shape is the one
drawn first. A second run put 120 well-known grips through `fingersFor`. One screenshot (Em7 in C major,
WebKit) confirmed RNA1 on screen.

Fret charts read low E first. Fingers: 1 index to 4 little.

---

## Findings

### RNA1 (High): the box label calls D-form and A-form grips "E shape" and "C shape"

**Shown.** Em7 in C major: the A box (frets 2–6) draws xx2433 and its button reads "E (1) shape" (seen on
screen; three of the five boxes read "E (1) shape"). B7 in C major's A box (and in E major's box at frets 1–5,
where it is the V7): x24242, labelled "C shape".

**Why it is wrong.** xx2433 is Dm7 (xx0211) moved up two frets: root on the 4th string, the rest above it.
That is the D shape; Em7's E shape is 020000 at the nut and the barre at fret 12. x24242 is A7 (x02020) with a
barre: the A shape (`voicings.md` itself calls it "the A-form barre x24242"). The same grip gets two names
depending on the root: Fm7 xx3544 is "D shape", Em7 xx2433 "E shape"; C7 x35353 is "A shape", B7 x24242 "C
shape".

**Cause.** `shapeOf` reads the shape from the strings the roots are on. A grip with one root (4th string: E or
D; 5th string: C or A; 6th string: E or G) is settled by which of the chord's own box windows holds more of its
notes; when both hold all of them, the tie goes to the first in the list E, D, C, A, G.

**How often.** Of the 9,124 first shapes that are movable grips on the app's own list, 1,590 (17 %) carry a
name other than the form `grips.ts` files them under:

| Grip (form in `grips.ts`) | Labelled | n first | Same grip labelled correctly |
|---|---|---|---|
| ø7 x2323x (A form: Am7 x02010 with a ♭5) | C | 416 | 0 |
| ø7 xx0111 moved (D form) | E | 240 | 0 |
| °7 xx0101 moved (D form) | E | 416 | 20 |
| °7 x3424x (A form) | C | 296 | 0 |
| m7 xx0211 moved, e.g. Em7 xx2433 | E | 30 | 210 |
| m6 xx0201 moved, Em6 xx2423 | E | 30 | 190 |
| 7 xx0212 moved, E7 xx2434 | E | 20 | 220 |
| maj7 xx0222 moved, Emaj7 xx2444 | E | 20 | 220 |
| 6 xx0202 moved, E6 xx2424 | E | 20 | 280 |
| 7 x02020 moved, B7 x24242 | C | 20 | 280 |
| maj7 x02120 moved, Bmaj7 x24342 | C | 36 | 280 |
| m7 x02010 moved, A♭m7 x-11-13-11-12-11 | C | 36 | 264 |
| ø7 muted-5th grip 12-x-12-12-11-x | G | 10 | 110 |

**Fix.** A grip on the list takes the form it is listed under (the list already groups them E, A, D). For
other one-root grips, break the tie by the neighbouring chord tone, which is what tells the shapes apart on the
neck: root on the 5th string with the 3rd one fret below on the 4th is C, with the 5th two frets above is A;
root on the 4th string with the notes above it is D, below it is E. For diminished and diminished 7th chords
CAGED has no agreed shape names: show the box's own name or none (say less). Test: every listed movable grip,
on all 12 roots, gets one name.

### RNA2 (High): C13 in the G box leads with 8-5-7-5-5-6, a grip nobody plays

**Shown.** 13th chords in the box four frets under the root's 6th-string fret: C13 = 857556, fingers 4 1 3 1 1 2,
the only shape in the box, with no mark that it is not a standard grip. 176 first shapes of the 844 a 13th has
(21 %).

**Why it is wrong.** The notes are C3 D3 A3 C4 E4 B♭4. The 9 sits a whole step above the root on the two
lowest strings (mud), and the 13 (A3) lies under the 3rd and the ♭7, so it no longer reads as a 13th: the app's
own rule ("a tension sits above the 3rd and the 7th") scores this shape with two faults, and it is still drawn
because nothing else fits. The hand: a four-string barre at 5, the ring finger at 7, the little finger on the
6th string three frets past the barre, the middle finger on the 1st string. Players use 8x8-9-10-x or
8-10-8-9-10-8 (E box, offered) and x3233x with the 13 on top or x35355 (A box, offered).

**Fix.** A shape that breaks a voicing rule is not offered for a chord with a tension (9, 13): the box says no
shape fits, as it already does elsewhere. Same for D♭13 x43304 (16 first; the 13 a half step under the ♭7).

### RNA3 (Medium): other shapes that break the app's own voicing rule lead when nothing else fits

| Shown first | Example | What is wrong | n first |
|---|---|---|---|
| sus4, three low strings | Csus4 885xxx, Dsus4 x552xx | C3 F3 G3: the 4 and 5 a whole step apart on the bass strings; no player's sus4 | 352 |
| sus2, low strings | Csus2 8555xx, Dsus2 x522xx | root and 2 a whole step apart in the bass | 352 |
| maj9 | E♭maj9 x63333 | E♭3 F3 B♭3 D4 G4: the 9 a step over the root, under the 3rd and 7th; it is heard as B♭/E♭ | 116 |
| maj9 at the nut | Cmaj9 x30000 | same fault (C3 D3) | 4 |

These are 824 of the 3,164 first shapes of sus2, sus4 and maj9 chords. The rule itself is right for them; the
fault is drawing a rule-breaker when it is the only candidate. (The rule also flags real chart grips at the nut:
Csus4 x33011, Gsus4 330013, Csus2 x30033, Gsus2 300033, A7♭9 x02323. Those lead anyway and are correct to
show, so the rule should not be turned into a ban without a list of exceptions.)

**Fix.** Outside the listed grips, do not offer a three-string shape on the bass strings, nor a shape with a
2 or 9 directly over the root below the 4th string. Say "no shape fits" instead.

### RNA4 (Medium): nothing on screen tells a taught grip from "a shape that fits"

**Shown.** 58 % of first shapes at Intermediate (12,872 of 22,216) are not on the list of taught grips.
`voicings.md` says such a shape "is offered as a shape that fits, not as the one players use". On the neck the
only sign is the hover text of the numbered buttons ("…, a standard grip"), and those buttons exist only when a
box holds two or more shapes. A lone shape (C13 857556, Cadd9 87575x, Csus4 885xxx) looks exactly like a
standard grip, and on a touch screen there is no hover at all.

**Fix.** Show the difference where the shape is drawn (for example the chart text under the neck: "x35353 ·
standard grip" against plain frets), for single shapes too.

### RNA5 (Medium): the G box leads with full six-string G-form barres

**Shown first.** C7 875556 (4 3 1 1 1 2), 116 first; C6 875555 (4 3 1 1 1 1), 176 first; Cadd9 87575x
(4 2 1 3 1: barre at 5, middle and ring both at 7 on the 5th and 3rd strings, little finger at 8 on the 6th),
176 first.

**Why.** `voicings.md` already says the whole G-shape barre "is no shape players hold; they take its parts".
These are the same reach (little finger on the 6th string three frets past a barre) with a further finger
added. 542223 for A7 is printed in chord dictionaries, so it is not impossible, but it is not what a player
takes there: for C7 the usual choice in that box is the top of the shape, xxx556 (offered second). 87575x I would not
expect any player to hold.

**Fix.** With a barre, a note three frets past it on the 6th string allows no other finger on the 1st to 3rd
strings (keeps F 13-12-10-10-10-x; drops 875556, 875555 as leaders in favour of their top strings); drop
87575x.

### RNA6 (Medium): the muted-5th minor 7th is fingered 1 2 3 4 on one fret

**Shown.** Gm7 3x333x: fingers 1 - 2 3 4 (536 shapes, 240 of them first; Dm7 in C major's E box opens on
10-x-10-10-10-x with four fingers side by side at fret 10).

**Why.** Jazz methods give 2 x 3 3 3 x (middle finger on the root, ring finger laid across the three strings)
or the index flat across fret 3 touching the 5th string to mute it. Four fingertips in one fret is cramped at
fret 3 and does not fit at fret 10. It also contradicts the function's own stated rule ("at most three fingers
side by side on one fret").

**Fix.** Give the four muted-5th grips their taught fingerings in the list, as Dsus4 has: 7 = 1 x 2 4 3 (shown,
correct), maj7 = 1 x 3 4 2 (shown, correct), ø7 = 2 x 3 4 1 (shown, correct), m7 = 2 x 3 3 3.

### RNA7 (Medium): "shell grips" is the wrong name for these four grips

**Shown** (`voicings.md`): "from Intermediate also the shell grips … 3x343x (G7), 3x443x (Gmaj7), 3x333x
(Gm7), 7x776x (Bø7)".

**Why.** A shell voicing is root, 3rd and 7th only (G7 as 3x34xx or 3x3xx with the 3rd on top), three notes,
the 5th left out. The four grips listed have four notes, root, 7th, 3rd and 5th: they are the root-position
drop-3 voicings on the 6th string. A teacher reading "shell" expects 3x34xx.

**Fix.** "the four-note grips with the root on the 6th string and the 5th string muted (drop-3 voicings)".
If real shells are wanted, 3x34xx, 3x44xx, 3x33xx are three more entries.

### RNA8 (Medium): two fingerings no method gives, where the taught one is one swap away

- **7♭9, E form:** C7♭9 8-10-8-9-8-9 is shown 1 4 1 2 1 3 (little finger on the 5th string, ring finger on the
  1st). 280 first. Players hold the 7th chord (1 3 1 2 1 1) and add the little finger on top: 1 3 1 2 1 4, which
  is what the app gives the 9th chord of the same form (8-10-8-9-8-10: 1 3 1 2 1 4). The two score equal and the
  wrong one is found first.
- **Gmaj9 320202:** shown 4 1 - 2 - 3, the little finger on the 6th string and the ring finger on the 1st. 4
  first. The hand cannot spread that way; players finger it from the G chord, 2 1 - 3 - 4, which the rule "a
  higher finger never sits on a lower fret" forbids. Without that fingering the shape should not be offered.

**Fix.** Of equal fingerings, prefer the one that keeps the fingers in string order (higher finger on the
higher string when frets allow); refuse a fingering with the little finger on the 6th string and the ring
finger on the 1st.

### RNA9 (Low): a grip on the standard list can never be offered: x32333

`grips.ts` lists the 9th chord as "x3233x, x32333". `fingersFor` returns nothing for x32333 (it needs the ring
finger across three strings; only the index may barre), so the fuller grip, the funk and blues C9, is never
shown. Same cause: E9 x76787, C13 8-10-8-9-10-10, and the A-shape barre shown as 1 2 3 4 1 where most players
lay the ring finger (the article says so). **Fix:** let the ring or little finger lie across two or three
adjacent strings at one fret.

### RNA10 (Low): gaps in the list of taught grips let odd shapes lead

- **Fadd9** at the nut leads with 1030xx (F2 A2 F3 G3 on the four low strings) in 20 of 24 keys; the grip
  everyone plays, xx3213, is second. Neither is on the list, so the fewer-fingers rule decides.
- Not on the list though standard: xx3213 (add9), x32033 (Cadd9), x3243x (maj9; it leads anyway), x32210 (C6;
  leads anyway), 8x8-9-10-x (13; never generated, strings not adjacent).
- **Bø7** in C major's G and E boxes opens on 7877xx; the usual root-6 grip 7x776x is second. Cmaj7's E box
  opens on the full barre 8-10-9-9-8-8 before 8x998x. Both orders follow "fewest fingers"; most teachers would
  lead with the muted-5th grip. A teaching choice, not an error.

### RNA11 (Low): small departures in fingering from the charts

All playable; each is the flat cost on a barre of four notes or fewer deciding against the usual one.

| Shape | Shown | Usual | n first |
|---|---|---|---|
| maj7 top strings xxx557 | 1 2 3 | 1 1 3 (the app gives xx5557 1 1 1 3) | 164 |
| 6, D form x-x-10-12-10-12 | 1 3 2 4 | 1 3 1 4 (the app gives the m6 of this form 1 3 1 2) | 280 |
| ø7 x2323x, °7 xx1212 | 1 2 1 3 | 1 3 2 4 in most methods; both are used | 852 |
| Esus4 022200 | 1 2 3 | 2 3 4 (E held, little finger added: the article's own Dsus4 principle) | open box |
| Dsus2 xx0230 | 2 3 | 1 3 (the D chord with a finger lifted) | open box |

### RNA12 (Low): article text out of step with the behaviour

- `voicings.md` front matter still says "one note per string, the fullest first"; the body and the code now
  put well-voiced and taught grips before fullness.
- `keyNeck.md`: "a standard grip first where one fits (an open chord, or the E, A or D form)" leaves out that a
  voicing fault outranks it, and that the list also holds the muted-5th grips and the 9th x3233x.
- `voicings.md`: "it is offered as a shape that fits, not as the one players use" promises a distinction the
  neck does not show (RNA4).

---

## Checked and clean

- **Open chords.** All the open grips on the list lead in their open box, with chart fingerings: C 3 2 1,
  A 1 2 3, G 3 2 4, E 2 3 1, D 1 3 2, Am 2 3 1, Em 2 3, Dm 2 3 1, C7 3 2 4 1, G7 3 2 1, B7 2 1 3 4, D7 2 1 3,
  E7 2 1, Fmaj7 3 2 1, Dm7 2 1 1, Am6, E6, A6 (one finger), Dsus4 1 3 4. B7 x21202 leads over x24242 at the nut.
- **Barres.** F 133211 1 3 4 2 1 1; Am-form 577555 1 3 4 1 1 1; A-form minor x35543 1 3 4 2 1; C7 8-10-8-9-8-8
  1 3 1 2 1 1; x35353 1 3 1 4 1; Fmaj7 132211 1 4 2 3 1 1; C-shape x54232 4 3 1 2 1; G-shape 87555x 4 3 1 1 1;
  D-shape major 1 2 4 3, minor 1 3 4 2, 7th 1 3 2 4.
- **No impossible barre** in 60,283 shapes: no index across an open or muted string, no finger on two frets, no
  span over three frets.
- **Coverage.** Every diatonic triad and 7th chord of every major key has a shape in all five boxes, except
  vii° where no root-position shape on adjacent strings exists (B° in C major's boxes 0–3 and 4–8: true).
- **Refusals that are right** (none appears anywhere in the sweep): x10331 (B♭), 875557, 13-12-10-10-10-13,
  x21402, F9 101011.
- **Muted-5th grips** appear only from Intermediate, never lead over a full listed barre in the same box, and
  three of the four have the taught fingering (RNA6 is the fourth).
- **Never a listed grip behind an unlisted one** in the same box (0 cases).
- **Labels for the full triad shapes** (two or more roots sounded) read right in every case looked at: C's five
  shapes C, A, G, E, D in C major's five boxes, and the minor ones for Am, Dm, Em.
- **Articles, the examples checked against the sweep:** G in C major is 355433 in the A box, x-10-12-12-12-10
  in the D box, xx5787 (D shape) in the G box, x-10-9-7-8-7 (C shape) in the E box; Bm 799777 in G major's C
  box; F's G shape as 13-12-10-10-10-x; D9 x5455x; Cmaj7 xxx557; Bø7 7877xx 1 2 1 1; the root strings given for
  the five CAGED shapes; the box frets for C major and A minor.
