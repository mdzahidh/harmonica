---
id: ch14
title: The smallest moves
part: "III · Moving between chords"
order: 14
question: How do I get from one chord to another with the least motion?
summary: Flip a chord's triangle over one of its edges and two notes stay while one moves a fret or two. The three flips are P, R and L, and each turns major into minor or back. The app counts the frets a change moves in all, each note to a different note, and calls the count VL.
needs: [ch08, ch10]
after:
  - get from any major or minor chord to three neighbors by moving one note
  - name the three flips, P, R and L, and say which note each one moves
  - count how many frets a chord change moves in all
terms: [common-tone, voice-leading, moves, vl, halfSteps, neo-riemannian]
next: ch15
absorbs: [moves@flips, halfSteps@one-fret, vl@vl, readings@in-a-key]
---

## One finger

Play a C chord on the top three strings only: xxx010. Now put one finger on the G string at the 2nd fret: xxx210. That is A minor.

One finger moved two frets. Two notes never stopped ringing. The chord changed completely, and your hand hardly did.

How do you find changes like that on purpose?

## Flip the triangle

Look at the two chords on the map of [[ch08]].

::figure map-piece key=C chords=C,Am
  > C major points up: C, E, G. A minor points down: A, C, E. They lean on the same edge, from C to E. Click each triangle to hear it.

The two triangles share an edge. So the two chords share two notes, C and E. A note that two chords share is a **common tone**.

Now tip C's triangle over that shared edge, like turning a page. The edge stays where it is. The far corner, G, lands on A.

That is all a flip is. Two notes stay and one moves.

## Three edges, three flips {#flips}

A triangle has three edges. So every major or minor chord has three flips, and each one has a letter.

::figure flip key=C chord=C
  > The C chord on the map. Click one of its three edges to flip the triangle over it. The strip underneath shows which note moved and how many frets. Click the same edge again to flip back.

| Flip | The edge that stays | The note that moves | From C you reach | In plain words |
|---|---|---|---|---|
| **P** | C to G | E down one fret to E♭ | C minor | same root, other mood |
| **R** | C to E | G up two frets to A | A minor | its relative: the same key's notes, other mood |
| **L** | E to G | C down one fret to B | E minor | the root gives way to the note one fret under it |

Each flip turns a triangle upside down, so each turns major into minor, or minor into major. And each undoes itself. Flip twice over the same edge and you are back.

::listen one-note-moves "Hear the three flips from C"
  > C to C minor, C to A minor, C to E minor, each played twice. In each pair one note moves and two ring on. Listen for which one moves: the middle, the top or the bottom.

:::intermediate The three flips, named | What do the letters P, R and L stand for?

**P is parallel.** C major and C minor are parallel: two chords, or two keys, on the same home note.

**R is relative.** A minor is the relative minor of C (Chapter 10): the same key's notes with the other home.

**L is leading-tone exchange.** The root, C, is exchanged for the note a half step under it, B. In the key of C that note is the leading tone (Chapter 11).

From a minor chord each flip runs backward. Start on A minor, A C E:

| Flip | The note that moves | You reach |
|---|---|---|
| P | C up one fret to C♯ | A major |
| R | A down two frets to G | C major |
| L | E up one fret to F | F major |

:::

:::intermediate The flips, read in a key {#in-a-key} | When does a flip mean something more than one note moving?

Out of any key, a flip is just a voice moving: two notes stay, one steps. Inside a key, some flips land on chords with a job, and then the move has a meaning of its own.

| In the key of C | The flip | What it is in the key |
|---|---|---|
| Am to C | R | vi to I: the relative minor goes back home |
| F to Am | L | IV to vi: from the chord that moves away to the key's relative minor |
| C to Am | R | I to vi: home to its stand-in |

And in a minor key, P on the home chord, i to I, is the Picardy third of Chapter 13: Am to A at an ending.

The app lists these under a chord's moves only where the key gives the flip such a reading. The other flips read the same in every key.

:::

:::advanced Why R is the one that moves two frets | Which flip moves its note two frets, and why only that one?

Going up from the root, a major chord's three notes are 4, 3 and 5 frets apart: C to E, E to G, and G up to the next C. They add up to 12.

Each note sits between two of those gaps. A flip moves the note until its two gaps have changed places. So the note travels the difference between them.

| Flip | The note | Its two gaps | It moves |
|---|---|---|---|
| P | E | 4 below, 3 above | 4 − 3 = 1 fret |
| L | C | 5 below, 4 above | 5 − 4 = 1 fret |
| R | G | 3 below, 5 above | 5 − 3 = 2 frets |

A minor chord has the same three gaps in another order (3, 4, 5), so the same holds there.

:::

:::advanced Where the names come from | Who named these moves?

They come from **neo-Riemannian theory**, named after the German theorist Hugo Riemann (1849–1919). The modern revival began with David Lewin; Brian Hyer and Richard Cohn are among those who developed it. It treats a chord change as a move you make, like a step on a board, and not as a pair of labels.

:::

## What P does to the chord

P moves the smallest distance of all: one note, one fret. But look at which note.

In [[ch03]] a major chord stood on planks 4, 5 and 6 of its own root's platform. P takes the 3rd off its plank. The root and the 5th still agree with each other, and the chord no longer fuses onto its own root so firmly.

So one fret is enough to change a chord's whole character. A small move for the hand is not always a small change in the chord.

::figure platform preset=major
  > A major chord, here A (A, C♯, E), on planks 4, 5 and 6. Move its middle note, C♯, down one fret, as P does, and watch its harmonics fall between the planks. Then press "find the platform".

## Worked example

C to A minor, the flip called R.

::figure move-diagram from=C to=Am
  > C to A minor, drawn as three lines. Two run level: C and E are held. One rises two frets: G to A.

1. C major is C, E, G. A minor is A, C, E.
2. C and E are in both chords. They are the common tones, and they stay.
3. That leaves G in the first chord and A in the second. G rises two frets to A.
4. One note moved, two frets in all.

## Count the frets {#vl}

The same counting works for any two chords, flip or not.

Send each note of the first chord to a different note of the second, by the shortest way round, and add up the frets. Try every way of pairing them and keep the smallest total. The app calls that number **VL**, for voice-leading distance.

{practice} **Voice leading** is the standard name for the craft: treating a chord change as three or four melodies moving at once, and keeping each one's steps small. VL is this app's own count of it. Other counts exist.

| From C to | What moves | VL |
|---|---|---|
| C minor (P) | E down 1 | 1 |
| E minor (L) | C down 1 | 1 |
| A minor (R) | G up 2 | 2 |
| F | E up 1, G up 2; C held | 3 |
| G | C down 1, E down 2; G held | 3 |
| D | every note up 2 | 6 |

Up to 2, the app calls a change smooth: no note goes far, and at least one is held. At 6, the whole hand has moved.

:::math VL, defined | How exactly does the app count the frets?

Number the twelve notes 0 to 11 in frets above C. The distance between two notes is the short way round the octave:

d(x, y) = min(|x − y|, 12 − |x − y|), from 0 (the same note) to 6 (a tritone).

For two three-note chords X and Y, VL is the smallest sum of d over the 3! = 6 ways of pairing each note of X with a different note of Y.

C to G: {0, 4, 7} to {7, 11, 2}. The best pairing is 7 → 7 (0), 0 → 11 (1) and 4 → 2 (2): VL = 3.

Two things VL does not see. It ignores octaves, so it counts the move a voice *could* make, not the one your grip makes. And it counts frets only: a half step costs 1 whether or not the two notes are closely related. Breakout B sets a second ruler beside it.

:::

:::intermediate One fret, any note {#one-fret} | What else can one finger do to a chord?

Loosen the rule. Move any one note of C major one fret, up or down, and keep the other two. There are six ways, and five of them make a chord with a name.

| The move | The notes | The chord |
|---|---|---|
| E down to E♭ | C E♭ G | C minor: the flip P |
| C down to B | B E G | E minor: the flip L |
| E up to F | C F G | Csus4 |
| G up to G♯ | C E G♯ | C augmented |
| C up to C♯ | C♯ E G | C♯° |
| G down to G♭ | C E G♭ | no chord in common use |

Each has a VL of 1, the smallest a change can have. The app marks them on the map as small arrows on the notes that can move.

:::

## Now on your guitar

Stay on the top three strings, and move one finger at a time.

| Chord | Grip | What moved |
|---|---|---|
| C | xxx010 | |
| Am | xxx210 | G up two frets to A: the flip R |
| F | xxx211 | E up one fret to F: the flip L |
| Dm | xxx231 | C up two frets to D: the flip R |

Four chords, and three single moves between them. Play it slowly and listen to the two notes that ring through each change.

::figure neck-triads key=C chords=C,Am,F,Dm set=3-1
  > The same four chords on the top three strings, as the app's neck draws them. Step from one to the next: the two notes that stay are joined, and the one that moves is marked with its frets.

## What this changes

You stop jumping between chord shapes and start looking for the note that has to move.

That is how an accompaniment turns smooth. The chords are the same. What changes is that each voice inside them now walks a step where it used to leap.

::show map key=C chord=C
  > Opens the map in the key of C with the C chord picked. The panel lists its three flips, and the map marks them P, R and L. Click one, then flip again from where you land.

## Next: being pulled

The flips are gentle. Nothing in them insists. But some changes sound like they *have* to happen. How do you make a chord sound like a destination?

## Try it

- **Ear** Play "Hear the three flips from C" with your eyes shut. For each pair, say whether the top, the middle or the bottom note moved.
- **Neck** Play C, Am, F and Dm on the top three strings, one finger at a time. Then play them backward.
- **Neck** From C, flip P, then L, then R, and name each chord you land on. (C minor, A♭, F minor.) *(Intermediate)*
- **Figure** In the flip figure, flip the chord over each of its three edges in turn, and say the letter before you click.
- **Figure** In the flip figure, find the one flip that moves its note two frets. From a minor chord, which note is it? (R; the root.) *(Advanced)*
- **Map** Pick C, then G. Read the VL the panel gives, and find the note that is held. (3; G.)
  ::show map key=C chord=G
    > Opens the map in the key of C with the G chord picked.

## In short

{worked out} Flipping a triangle over an edge keeps two notes and moves the third: one fret for P and L, two for R. Each flip swaps major and minor. VL adds up the frets every note moves, by the shortest way, with the pairing that makes the total smallest: 1 for P and L, 2 for R, 3 from C to F or to G.

{hearing research} Nothing new. P moves the 3rd off the root's series, which is why one fret changes the chord's character (Chapter 3).

{practice} Voice leading is the craft of keeping each note's steps small. The letters P, R and L are neo-Riemannian theory's names. VL is this app's own count.

<!-- sources (checked 2026-12-15):
- Neo-Riemannian theory: https://en.wikipedia.org/wiki/Neo-Riemannian_theory (named after Hugo Riemann (1849–1919); ideas credited to "David Lewin, Brian Hyer, Richard Cohn, and Henry Klumpenhouwer"; the revival "originated with David Lewin"; "The P transformation exchanges a triad for its parallel", "The R transformation exchanges a triad for its relative", "The L transformation exchanges a major triad for its mediant, or a minor triad for its submediant").
-->
<!-- checked 2026-12-15 (review RR3D): that L stands for "leading-tone exchange" (Leittonwechsel) is the standard reading and is in the app's `moves` article; the Wikipedia page opened today does not spell the letters out. -->
