---
id: ch08
title: The map is a window
part: "I · Why notes agree"
order: 8
question: So what am I looking at when I open this app?
summary: The map is the grid of pure 5ths and major 3rds; a triangle is a chord (point up major, point down minor). The screen is a window on the endless grid, and the twelve frets fold it, so some notes and chords appear twice. The map draws the pure ties and counts by the frets.
needs: [ch03, ch05, ch06, ch07]
after:
  - read a note, an edge and a triangle on the map
  - find a faded chord's twin, and say why there are two
  - say what the map draws (the pure grid) and what it counts by (the frets)
terms: [tonnetz, edge, triangle, twin, syntonic-comma, lesser-diesis, torus]
next: ch09
absorbs: [readingMap@grid]
---

## The grid you already drew {#grid}

[[tour|The tour]] showed you how to read the map and left one thing open, a name that appears twice; this chapter says what the map draws, how far it reaches, and why there are twins.

You are looking at the grid of [[ch07]]. A step to the right is a 5th. A step up the slant is a major 3rd.

So a level line on the map joins a note to its harmonic 3, and a line up the slant joins it to its harmonic 5: its two nearest relatives. A third line, slanting down, joins those two relatives to each other and closes the triangle. A line on the map is called an **edge**.

::figure map-piece key=C notes=C,G,E
  > A small piece of the map around C. The level edge runs from C to G, a 5th. The slanted edge runs from C to E, a major 3rd. Click a note to hear it.

## Triangles are chords

Take a root, its 5 to the right and its 3 up the slant. The three notes are the corners of a **triangle**, pointing up, marked ▲.

Those are planks 4, 5 and 6 of [[ch03]]: a major chord. The chord that fuses into one note is one shape on the map.

Flip the triangle over, pointing down, marked ▼, and you have a minor chord.

::figure map-piece key=C chords=C,Am
  > Two triangles. C major points up: C, E, G. A minor points down: A, C, E. They share the edge from C to E, so they share those two notes. Click a triangle to hear its chord.

Two triangles that share an edge share two notes. That is the whole reason the map is useful: chords that sit together on it are chords that have notes in common.

:::intermediate The edges | Why is the minor-3rd edge drawn dotted?

Read left to right, every edge goes up in pitch.

| Edge | Interval | Ratio | Over C | The tie |
|---|---|---|---|---|
| one step right | perfect 5th | 3/2 | C → G | G is harmonic 3 of C |
| one step up the slant | major 3rd | 5/4 | C → E | E is harmonic 5 of C |
| the dotted slant down | minor 3rd | 6/5 | C → E♭ | siblings |

The dotted edge is not a third kind of step. It is a 5th up and a major 3rd back: 6/5 = 3/2 ÷ 5/4. And neither of its notes is a harmonic of the other (Chapter 5: they share a parent). So the map draws it dotted.

Read right to left, each edge is its inversion: a 4th, a minor 6th, a major 6th.

:::

:::intermediate The word Tonnetz | Who first drew the notes as a net?

Leonhard Euler, in 1739, in his *Tentamen novae theoriae musicae*. The German word **Tonnetz**, "tone network", became the usual name for this kind of map later; Arthur von Oettingen and Hugo Riemann developed it in the 19th century.

:::

## Worked example

Three major chords in a row around home, in the key of C.

::figure map-piece key=C chords=F,C,G
  > F, C and G: three triangles pointing up, side by side. F and C meet at the note C. C and G meet at the note G.

1. Find C. Its triangle is C, E, G.
2. One step left of C is F. Its triangle is F, A, C. It touches C's triangle at the corner C.
3. One step right of C is G. Its triangle is G, B, D. It touches C's triangle at the corner G.
4. Each chord's root is the 5 of the chord on its left.

The next chapter starts from these three.

## A window on an endless sheet

Chapter 7 showed that the pure grid never ends and never repeats. It will not fit on a screen.

So the screen is a window onto it, centered on your key. Change the key and the window slides; the sheet underneath stays the same.

::figure window
  > The endless grid, with the app's window as a frame. Drag the frame to another key: it is the same shape everywhere. Then flip the switch from "pure pitches" to "frets" and watch which points turn out to be the same note.

## Twelve frets fold the sheet

Your guitar has only twelve notes. So on the frets, the endless sheet folds up.

Go four 5ths to the right and one major 3rd down, and you are back on the note you started from, two octaves up. Go three major 3rds up, and you are on it again.

That is why some notes and chords appear in the window twice. The app draws the second copy faded, at the edge. Click it, and an arrow takes you to its **twin**.

::listen twins "Hear a pair of twins, pure and on the frets"
  > The two Ds of the key of C, as the pure grid has them: one after the other, then together, a fifth of a fret apart. Then the same two points on the frets: one note.

On the pure grid, twins are one of Chapter 7's commas apart. Under your fingers they are one place.

So every point with the same name is the same fret, and the app measures the distance between chords on the frets, not on the endless grid: a note counts once, however many times the window draws it ([[brB]]).

:::advanced No place for harmonic 7 | Where on this map is the 7th harmonic?

Nowhere. Every point of the map is some 3s and 5s multiplied together, and 7 is another prime (Chapter 7). A map with harmonic 7 on it would need a third direction.

What the map has near it are the two ♭7s of Chapter 5:

| | Ratio | Cents | Above harmonic 7 |
|---|---|---|---|
| harmonic 7 | 7/4 | 968.8 | |
| ♭7, two steps left | 16/9 | 996.1 | 27.3¢ |
| the fret | | 1000 | 31.2¢ |
| ♭7, two steps right and one down | 9/5 | 1017.6 | 48.8¢ |

So a chord tuned with harmonic 7 has no point of its own here. The map shows it with a ♭7.

:::

:::math The fold, the twelve points and the drift | Why do exactly twelve points survive the fold?

The point (a, b) is 3ᵃ·5ᵇ times home. On the frets a 5th is 7 half steps and a major 3rd is 4, so the point is 7a + 4b half steps above home, counted modulo 12.

Two walks return to the same fret:

- (4, −1): 28 − 4 = 24 half steps, two octaves. Pure, it is the **syntonic comma**, 21.5¢.
- (0, 3): 12 half steps, one octave. Pure, it is the **lesser diesis**, 41.1¢.

Glue the sheet along both and it closes into a **torus**, a ring with a hole. The number of points left is the determinant |4 × 3 − (−1) × 0| = 12: one for each note.

**Drift.** The fret is 1.955¢ flat of a pure 5th and 13.686¢ sharp of a pure major 3rd. So at the point (a, b) the pure pitch lies above its fret by

1.955·a − 13.686·b cents,

and below it where that is negative. Check: (4, −1) → 7.82 + 13.69 = 21.51, so the fret is 21.5¢ flat. (0, 3) → −41.06: the fret is 41.1¢ sharp. (12, 0) → 23.46: the fret is 23.5¢ flat.

**The drawing is the app's own.** The lengths of the edges follow this app's measure of tonal distance (the base-2 logarithm of an interval's largest odd number: 1.585 for the 5th, 2.322 for both 3rds). That sets the angle between the two directions at 70.04°, from cos θ = log₂3 / (2·log₂5). It is a model, not something the ear has been measured to do, and other Tonnetz drawings use other angles.

:::

## The agreement the map keeps

So the map does two things at once, on purpose.

It *draws* the pure grid, so you can see why chords are related: who is whose harmonic, and who shares a parent.

It *names and counts* everything by the frets, so what you see is what you play.

{practice} That agreement is this app's choice, and so is the exact shape of the drawing. The ties it shows are Chapters 1 to 5.

## Now in the app

The guitar's turn comes back in the next part. This time, use the map.

::show map key=C chord=C
  > Opens the map in the key of C with the C chord picked. Find a faded chord at the edge of the map and click it. Follow the arrow to its twin.

## What this changes

Every later chapter is read off this picture. A key will be a patch of it. A chord change will be a step on it.

## Next: three chords make a key

You have notes, intervals, chords, frets and a map. Now put a song on it. Why do so many songs get by on three chords?

## Try it

- **Map** Find the major chord on G. Which way does its triangle point? (Up.)
- **Map** Find two triangles that share an edge, and name the two notes they share.
- **Map** Follow a faded chord to its twin. *(Intermediate)*
- **Map** Work out how far the point four 5ths right and one 3rd down has drifted from its fret. (It is 21.5¢ above it: the fret is 21.5¢ flat.) *(Advanced)*
- **Ear** Click a triangle's three corners one by one, then the triangle itself: three notes, then one chord.
- **Neck** Play the corners of A's triangle as chimes on your A string: over the 12th fret, over the 7th, and just short of the 4th.

## In short

{worked out} A point a steps right and b steps up is 3ᵃ·5ᵇ times home. On the frets, two walks return to the start (four 5ths right and a 3rd down; three 3rds up), which folds the endless grid onto twelve notes. A triangle pointing up is a root with its harmonics 3 and 5.

{hearing research} That triangle is the chord Chapter 3 found to fuse.

{practice} Drawing the pure grid while naming and counting by the frets is the app's choice. The lengths and the angle of the drawing follow the app's own measure of tonal distance; they are not a textbook convention.

<!-- sources (checked 2026-12-15):
- Euler, Tentamen novae theoriae musicae, 1739: https://en.wikipedia.org/wiki/Tonnetz ("The Tonnetz originally appeared in Leonhard Euler's 1739 Tentamen novae theoriae musicae"; "disseminated in an 1866 treatise of Arthur von Oettingen"; Oettingen and Riemann explored it). The chapter does not say who first used the word.
-->
