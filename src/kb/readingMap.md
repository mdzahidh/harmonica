---
title: Reading the map
summary: Reading the map: fifths go right, major 3rds up the slant, minor 3rds down it, and triangles are chords.
group: The map
see: intervals, harmonics, tuning, vl, td, color
---

Tonnetz is German for 'tone network', the name of this kind of map. Leonhard Euler drew the first one in 1739.

## The grid

Read left to right, every edge goes up in pitch:

| Edge | Interval | Ratio | Example | Harmonic link |
|---|---|---|---|---|
| one step right | perfect 5th | 3/2 | C → G | G is harmonic 3 of C |
| one step up the slant ↗ | major 3rd | 5/4 | C → E | E is harmonic 5 of C |
| the dotted slant down ↘ | minor 3rd | 6/5 | C → E♭ | none direct |

The solid edges are the map's two generators: each joins a note to one of its [[harmonics|harmonics]], the upper note a harmonic of the lower. The dotted edge is not a step of its own. It is a 5th up and a major 3rd back (6/5 = 3/2 ÷ 5/4), and neither note is a harmonic of the other: C and E♭ are harmonics 5 and 6 of A♭, a major 3rd below C. Since neither is a harmonic of the other, the map draws the link dotted.

Read right to left, each edge gives its [[inversion|inversion]]: a perfect 4th, a minor 6th, a major 6th. Every note on the map is 3ᵃ·5ᵇ times home, so a step right multiplies by 3 and a step up the slant by 5: the 3rd and 5th [[harmonics|harmonics]]. The angle between the two axes is set so that every edge is drawn at its true [[td|tonal distance]]: a short edge is a simple ratio.

## Triangles are chords

▲ is a major triad (root, the major 3rd up the slant, the 5th to the right), ▼ a minor triad. Two triangles that share an edge share two notes: these are the smoothest changes (see [[moves]]).

## The key

With **Scale boundary** on, the six triangles inside it are the key's chords (I ii iii IV V vi). The red band is the scale's [[tritone|tritone]], the two ends of its diminished chord vii°. A note can appear twice, a [[comma|comma]] apart: on a guitar they are the same fret.

## The map wraps around

On pure ratios the grid is endless: no chain of 5ths and 3rds ever lands exactly on its start ([[comma|comma]]). A guitar ignores those small misses. A 5th is 7 half steps and a major 3rd 4, so the note at (a, b) is 7a + 4b half steps above home, counted modulo 12. Two moves come back to the same fret:

- **4 fifths right, 1 third down**, (4, −1): 28 − 4 = 24 half steps, two octaves. In pure tuning, the syntonic comma (21.5¢).
- **3 thirds up**, (0, 3): 12 half steps, one octave. In pure tuning, the lesser diesis 128/125 (41¢).

Glue the grid along those two steps and it closes into a ring with a hole: a torus, with exactly 12 points (|4·3 − (−1)·0| = 12), one per fret. The map shows one window of the endless sheet. A faded chord or note at its edge is a point the torus has already drawn: click it, and an arrow goes to its copy, which is on the same frets.

## Two distances

- **[[vl|Voice-leading distance]] (VL)** counts the half steps the notes move in all, each to its nearest note in the next chord.
- **[[td|Tonal distance]] (TD).** TD is this app's own measure. For two notes it is log₂ of the interval's odd limit, Harry Partch's measure of an interval's simplicity; for two chords it adds that up over the voices. It is a model, not a standard unit.

A move can be near for the hand and far in the model, or the reverse: C → Fm is VL 2 but TD₁₂ 8.07, while C → G is VL 3 and TD₁₂ 4.77.
