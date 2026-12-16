---
id: brB
title: Two rulers (the app's own)
part: "III · Moving between chords"
order: 16.5
question: The map colors every chord by how far it is from home. Far by what measure?
summary: This page is about the app's own model. The map has two rulers for the distance between two chords. VL counts the frets the notes move. TD₁₂ adds up how simple the intervals of the move are, priced by the fret. They can disagree, and neither is a measurement of what a listener hears.
needs: [ch05, ch08, ch14, ch16]
after:
  - read the two numbers the app gives for a chord change, and say what each one counts
  - find a change that is near by one ruler and far by the other
terms: [vl, td, color, odd-limit]
next: ch17
absorbs: [td@td, color@color]
---

## Two meanings of "near"

[[ch16]] used "near" in two ways. A chord was near home if the hand hardly moved. It was also near if it was closely related: a 5th away, say, like G.

Those are different things. G is closely related to C, and getting there moves three frets. F minor is two frets away, and brings a note from outside the key.

The app measures both, with two rulers of its own making. This page says what each one counts, so that you can read the colors on the map and know what they are, and are not, telling you.

## The first ruler: frets moved

This is **VL**, from [[ch14]]. Send each note to a different note of the next chord by the shortest way, and add up the frets.

It is the hand's ruler. A fret is a fret, whatever the two notes are to each other.

## The second ruler: how simple the intervals are {#td}

The second ruler starts from Part I. Some intervals are simple ties (the 5th, the 3rds) and some are remote (the half step, the tritone). [[ch05]] sorted the twelve that way.

The app puts a number on each interval for how remote it is, and calls the number tonal distance. For a chord change, it pairs the notes off, adds up the numbers of the three moves, and keeps the pairing that costs least. Priced on the frets, the total is **TD₁₂**, read "T D twelve".

| A note moves by | Its price |
|---|---|
| nothing (held) | 0 |
| a 5th or a 4th | 1.60 |
| a major 3rd or a minor 6th | 2.37 |
| a minor 3rd or a major 6th | 2.46 |
| a whole step | 3.17 |
| a half step | 4.04 |
| a tritone | 5.24 |

Look at what that list does. A half step, the shortest reach on the neck, is one of the dearest moves. A 5th, a long reach, is the cheapest.

{practice} Tonal distance is this app's own measure. It is a model, not a standard unit of music theory, and not a measurement of what listeners report.

## Where they disagree

::figure two-rulers key=C
  > A chord change from C, measured twice. On the left, the pairing that moves the fewest frets, and its total, VL. On the right, the pairing that costs least in tonal distance, and its total, TD₁₂. Pick another chord and watch the two pairings part company.

| From C to | VL | TD₁₂ | How TD₁₂ pairs the notes |
|---|---|---|---|
| Am | 2 | 3.17 | G to A, a whole step; two held |
| Cm | 1 | 4.04 | E to E♭, a half step; two held |
| Em | 1 | 4.04 | C to B, a half step; two held |
| E | 2 | 4.74 | C to G♯ and G to B, a 3rd each; E held |
| A♭ | 2 | 4.74 | E to A♭ and G to E♭, a 3rd each; C held |
| F | 3 | 4.77 | E to A, a 4th; G to F, a whole step; C held |
| G | 3 | 4.77 | E to B, a 5th; C to D, a whole step; G held |
| Dm | 5 | 7.95 | two whole steps and a 4th |
| Fm | 2 | 8.07 | E to F and G to A♭, two half steps; C held |
| B♭ | 6 | 9.52 | three whole steps |

Read two rows against each other.

**C to G.** Three frets for the hand. But the model holds G, moves one note a 5th and one a whole step, and prices the change at 4.77: near.

**C to F minor.** Two frets for the hand, and smooth. But both moving notes go by half steps, the dear move: 4.04 + 4.04 = 8.07. Remote.

So a change can be easy for the hand and far in the model, or the other way round.

## Worked example

C to G, by both rulers.

1. **VL.** Hold G. Move C down one fret to B and E down two frets to D. Total: 3.
2. **TD₁₂.** Hold G. Move C up a whole step to D (3.17) and E up a 5th to B (1.60). Total: 4.77.
3. The two rulers have paired the notes differently. VL sent C to B, the nearest fret. TD₁₂ sent C to D, because a whole step is cheaper than a half step on its list.

:::intermediate How the map shows both {#color} | What do the colors and the dots mean?

Color the map by tonal distance and every chord is painted by its TD₁₂ from home: dark blue near, through green, to bright yellow far. The app sorts the numbers into three bands.

| Band | TD₁₂ from home |
|---|---|
| near | under 5.5 |
| far | 5.5 to 7.5 |
| remote | over 7.5 |

Small dots on a chord then show the other ruler, VL, whenever the change moves more than two frets. So one look gives you both.

Color it by voice-leading distance and it is the other way round: the color is VL, and the dots show the TD₁₂ band.

In C, by TD₁₂: Am, Em, F and G are near. D minor, a chord of the key, is remote at 7.95, because none of its notes is held.

:::

:::advanced Where the model parts from the textbooks | Does any standard account put E major nearer to C than G is?

None does, and this model does: 4.74 for E and for A♭, 4.77 for F and for G.

The reason is in the pairing. To get from C to E, the model sends C to G♯ and G to B. Each is a 3rd, and a 3rd is cheap. A hand would never play it that way: it would move C down one fret to B.

Standard accounts of how chords are related count other things: shared notes, the circle of fifths, a chord's job in the key. By all of those, G is C's nearest relative and E is a visitor from outside.

So read TD₁₂ for what it is. It asks one question: how simple are the intervals between the notes of these two chords, at best? It does not know about keys, and it does not listen.

:::

:::math Tonal distance, defined | How is the price of a move worked out?

**Two notes, pure.** Write their interval as a ratio p/q in lowest terms. Strike every factor of 2 from p and from q: octaves are free. The larger odd number left is the interval's **odd limit**, and its tonal distance is t = log₂ of that.

| Interval | Ratio | Odd limit | t |
|---|---|---|---|
| 5th | 3/2 | 3 | 1.58 |
| major 3rd | 5/4 | 5 | 2.32 |
| minor 3rd | 6/5 | 5 | 2.32 |
| whole step | 9/8 | 9 | 3.17 |
| half step | 16/15 | 15 | 3.91 |

Grouping ratios by their odd numbers is Harry Partch's idea of a limit (*Genesis of a Music*, 1949). Taking the logarithm and adding it over a chord's voices are this app's own.

**Two chords, pure (TD).** The smallest sum of t over the ways of pairing the notes. C to G: 3.17 + 1.58 = 4.75.

**On the frets (TD₁₂).** A fret cannot tell G♯ from A♭, so a move of k frets is priced at an average of t over the pure ratios near k frets. Each ratio is weighted by how close it lies (a bell curve 15¢ wide) and by 2^(−2t), which favors simple ratios. The prices in the story's table are those averages. C to G: 3.17 + 1.60 = 4.77.

Mostly the two agree. They part where a fret can stand for a simpler ratio than the spelling: C to E is 6.97 pure, because C to G♯ is 25/16 (log₂25 = 4.64), and 4.74 on the frets, where 8 frets is priced with 8/5 in view.

:::

## What this changes

The colors on the map become readable. Dark blue means: by this app's model, simple intervals lead there from home. It does not mean "sounds good", and bright yellow does not mean "sounds bad".

Use the two rulers as two questions to ask of any change. How far does my hand go? And how closely related are the notes I am moving between?

::show map key=C chord=Fm
  > Opens the map in the key of C with F minor picked: two frets from home by VL, and remote by TD₁₂. Color the map by tonal distance, then by voice-leading distance, and watch F minor change color.

## Next: the neck

That is the map. The next part goes back to the instrument. The key has seven notes, and the neck has well over a hundred places to put a finger. How do you see the one in the other?

## Try it

- **Figure** In the two-rulers figure, pick G and then F minor. Which is nearer by VL? Which by TD₁₂? (F minor; G.)
- **Figure** Find a chord outside the key that is 2 by VL and under 5.5 by TD₁₂. (E or A♭.) *(Intermediate)*
- **Map** Color the map by tonal distance, then by voice-leading distance. Name one chord that changes from a dark color to a light one, or back.
- **Map** Find the chord of the key that TD₁₂ calls remote, and say why. (D minor: no note is held.) *(Advanced)*

## In short

{worked out} VL adds up frets moved. TD₁₂ adds up a price for each move that is low for 5ths and 3rds and high for half steps and the tritone. From C: G is 3 by VL and 4.77 by TD₁₂; F minor is 2 by VL and 8.07 by TD₁₂. The two rulers may pair the notes differently.

{hearing research} None. Tonal distance is not a measurement of what listeners hear.

{practice} Both rulers are this app's own. The idea of ranking ratios by their odd numbers is Harry Partch's; the standard accounts of chord relations (shared notes, the circle of fifths, function) are in Chapters 9 to 16, and they do not always agree with TD₁₂.

<!-- sources (checked 2026-12-15):
- "The term [limit] was devised by Harry Partch": https://en.wikipedia.org/wiki/Limit_(music) (reached as Odd_limit). The year 1949 for Genesis of a Music is the app's `td` article's, checked there.
- Every number: computed today from src/core/cd.ts (vl, td, td12, etdFret) for C against each chord named.
-->
