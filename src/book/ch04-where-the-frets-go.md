---
id: ch04
title: Where the frets go
part: "I · Why notes agree"
order: 4
question: Why do the frets crowd together as they climb, and why is the 12th exactly in the middle?
summary: Pitch goes by proportion, so each fret removes the same fraction of the string that is left (about one eighteenth), twelve times to the halfway point. The string's simple fractions, where the chimes are, fall almost on frets 12, 7 and 5 and visibly short of fret 4.
needs: [ch01, ch02]
after:
  - say why the frets crowd together
  - work out where any fret lies from the length of the string
  - say how far a chime is from its fret
terms: [fret, half-step, octave, scale-length, cent, ratio, rule-of-18, compensation]
next: ch05
absorbs: [cents@cents]
---

## A ruler that shrinks

Look down your neck. The 1st fret is wide enough for two fingers. By the 12th there is barely room for one. And the 12th fret is exactly half way along the string.

Somebody decided where each of those wires goes. What was the rule?

## Half the string, twice as fast

Start with the one fret you can already explain. In [[ch01]] the halves of a string swung twice as fast as the whole, and sounded the octave.

Press the string down at its midpoint and you have the same thing by other means: half the string is left to swing, it swings twice as fast, and you hear the octave. So the octave's fret has to be at the middle. That is the 12th.

::figure ruler
  > One string, drawn to scale, with its frets. Slide the finger along it and listen: the figure shows how much string is left and what note it sounds. Under the string are the still points of Chapter 1: a half, a third, a quarter, a fifth of the way along.

## The ear counts by proportion

Now the idea that places all the others.

::listen octaves "Hear three As, each twice the one before"
  > 110, 220 and 440 swings a second. The second jump adds twice as many swings as the first, and sounds exactly the same size.

{hearing research} Your ear does not measure pitch by how many swings are added. It measures by proportion: doubling sounds like the same step wherever you start. Over the guitar's range that is very nearly exact.

So one **half step**, the step from one fret to the next, cannot be a fixed length of string. It has to be a fixed *fraction* of whatever string is left.

## One eighteenth, twelve times

Here is the rule. Each fret takes away about one eighteenth of the string that remains. Do that twelve times and exactly half the string is left: the octave.

The spaces shrink because the string they are a fraction of has shrunk. By the 12th fret the string is half as long, so the space above the 12th fret is exactly half the space above the nut.

What if the frets were spaced evenly instead, like the marks on a ruler?

::figure ruler mode=equal-lengths
  > The same string with "frets" a fixed distance apart, each as wide as the real 1st fret. Slide up and listen: every step is bigger than the last. The octave falls between the 8th and 9th wires, nowhere near a fret.

::listen equal-length-scale "Hear a scale on evenly spaced frets"
  > Nine steps up evenly spaced frets, then nine steps up real ones. The first staircase gets steeper as it climbs. The second is even.

:::intermediate The half step as a number | By what number does one fret multiply a note's frequency?

Twelve equal steps must multiply the frequency by 2 in all. So one step multiplies it by the twelfth root of 2:

2^(1/12) = 1.05946.

Going up one fret raises the frequency by 5.946 %, from anywhere. The string left is 1/1.05946 = 0.94387 of what it was, so each fret removes 1 − 0.94387 = 0.05613 of the remaining string: one part in 17.817.

From the open A, 110 Hz, the 1st fret adds 6.5 Hz. From the A an octave up, 220 Hz, the same fret adds 13.1 Hz. Same step, same **ratio**, twice the hertz.

:::

:::intermediate Cents {#cents} | How do you measure a gap smaller than a fret?

Divide the fret itself. A **cent** (¢) is a hundredth of a half step, so a fret is 100¢ and an octave is 1200¢. Your tuner's needle reads in cents.

Cents count proportion, like the frets do. For a ratio r of two frequencies,

cents = 1200 · log₂ r.

So cents add where ratios multiply. A pure 5th and a pure 4th make an octave: 3/2 × 4/3 = 2, and 702.0 + 498.0 = 1200¢.

| Pure interval | Ratio | Cents | The fret gives |
|---|---|---|---|
| 5th | 3/2 | 702.0 | 700 |
| 4th | 4/3 | 498.0 | 500 |
| major 3rd | 5/4 | 386.3 | 400 |
| minor 3rd | 6/5 | 315.6 | 300 |
| harmonic 7 | 7/4 | 968.8 | 1000 |

The 5th's 2.0¢ and the major 3rd's 13.7¢ are the "hair" and the "wobble" you heard in Chapter 2. In a held chord a few cents can be heard, as a slow beat; in a melody the ear lets more pass.

:::

:::math Fret positions, and the rule of 18 | Where exactly is fret k, and how good is "one eighteenth"?

A string of length L fretted at distance x from the nut has L − x left and sounds L/(L − x) times its open frequency. Fret k must give 2^(k/12), so

xₖ = L · (1 − 2^(−k/12)).

Each fret removes 1 − 2^(−1/12) = 1/17.817 of the string left. Instrument makers long used 1/18 instead (the "rule of 18"); Vincenzo Galilei recommended that step, a ratio of 18 : 17, for fretting the lute in the 1580s. A step of 18/17 is 98.95¢, so twelve of them reach 1187.5¢: an octave 12.5¢ flat, with the "12th fret" 2.4 mm short of the midpoint on a 648 mm string.

Evenly spaced frets of width d leave L − k·d after k of them. With d = 36.4 mm on a 648 mm string, the steps are 100, 106, 113, 121, 130, 141, 153, 168 and 186¢, and the octave falls at k = 324/36.4 = 8.9.

**Compensation.** Pressing a string down to the fret stretches it, which raises its pitch a little. So the saddle is set a few millimeters further back than the formula says, least for the high E and most for the low E.

:::

## The chimes, laid over the frets

Now lay Chapter 1's still points over the fretboard, as the figure does.

Half way along is the 12th fret, exactly. A third of the way along is the 7th fret, and a quarter of the way is the 5th, each to about half a millimeter. That is why those chimes ring right over the wire.

A fifth of the way along is not on a fret. It falls short of the 4th, by a gap you can see.

:::intermediate Frets against simple fractions | Which frets lie almost exactly on a simple fraction of the string?

Each fret as a fraction of the string from the nut, against the nearest simple fraction:

| Fret | Fraction of the string | Simple fraction | The gap, in cents |
|---|---|---|---|
| 4 | 0.2063 | 1/5 = 0.2000 | 13.7 |
| 5 | 0.2508 | 1/4 = 0.2500 | 2.0 |
| 7 | 0.3326 | 1/3 = 0.3333 | 2.0 |
| 12 | 0.5000 | 1/2 = 0.5000 | 0 |
| 19 | 0.6663 | 2/3 = 0.6667 | 2.0 |
| 24 | 0.7500 | 3/4 = 0.7500 | 0 |

The half and the three-quarter point are exact: a fret there gives an octave or two. The third, the two-thirds and the quarter miss by a fiftieth of a fret: a fret there would give a pure 5th or a pure 4th. The fifth misses by a seventh of a fret: a fret there would give a pure major 3rd.

:::

:::advanced One fact, seen twice | Why does the chime fall short of the 4th fret by just the amount by which the 4th fret is sharp?

The point 1/n of the way along the string does two jobs. It is where harmonic n chimes (Chapter 1). And a fret placed there would leave (n − 1)/n of the string, so it would raise the pitch by the ratio n/(n − 1).

| The point | Harmonic that chimes there | A fret there would give |
|---|---|---|
| 1/2 | 2 | 2/1, the octave |
| 1/3 | 3 | 3/2, a pure 5th |
| 1/4 | 4 | 4/3, a pure 4th |
| 1/5 | 5 | 5/4, a pure major 3rd |

So "the chime falls short of the 4th fret" and "the 4th fret is sharper than a pure major 3rd" are one fact. The gap is 13.7¢ either way.

:::

## Worked example

A string of 648 mm (25.5 inches), nut to saddle. That length is the guitar's **scale length**.

| | From the nut | Compare | Gap |
|---|---|---|---|
| Fret 1 | 36.4 mm | 648 ÷ 17.817 | |
| Fret 5 | 162.5 mm | a quarter: 162.0 mm | 0.5 mm |
| Fret 7 | 215.5 mm | a third: 216.0 mm | 0.5 mm |
| Fret 12 | 324.0 mm | a half: 324.0 mm | none |
| Fret 4 | 133.7 mm | a fifth: 129.6 mm | 4.1 mm |

## Now on your guitar

A tape measure helps.

1. **The middle.** Measure from the nut to the 12th fret, then from the 12th fret to the saddle. They match, give or take a few millimeters at the saddle.
2. **A third.** Measure to the 7th fret and compare it with a third of the whole string.
3. **The gap.** Find the chime of harmonic 5 near the 4th fret by ear, as in Chapter 1, and look where your finger is: about 4 mm on the nut side of the wire.

## What this changes

Because every fret is the same proportion, any shape you move up the neck keeps its sound. A barre shape that makes a major chord at the 3rd fret makes a major chord at the 8th, only higher. Every movable shape you know depends on that one decision.

The strings are tied together the same way. Each open string is the 5th fret of the string below it, except the B string, which is the 4th fret of the G.

::figure open-strings
  > The six open strings on the neck, with the number of frets from each to the next: 5, 5, 5, 4 and 5. They add up to 24 frets: two octaves, from the low E to the high E.

::show neck key=E chord=E
  > Opens the neck on an E chord. Every fret you see is one half step, the same proportion everywhere.

## Next: twelve frets, twelve intervals

The equal steps have a price, and you have seen it: a fret that sits a little off the place the string's own harmonics point to. So ask it of every fret. Which of the twelve land near one of the root's harmonics, and where do the rest come from?

## Try it

- **Ear** On the ruler, slide up from the nut with your eyes shut and stop where you hear the octave. Look where you are. (The middle.)
- **Neck** Measure nut to 12th fret and 12th fret to saddle. How much longer is the second? (A few millimeters: the compensation.)
- **Neck** Measure to the 7th fret and compare it with a third of the string. *(Intermediate)*
- **Figure** On the ruler, slide to a third of the string and read how far you are from fret 7. (0.02 of a fret: a fiftieth.)
- **Figure** On the evenly spaced ruler, between which two wires does the octave fall? (The 8th and the 9th.) *(Intermediate)*
- **Figure** On the ruler, read the gap at a fifth of the string. Then say the same gap as a pure major 3rd against its fret. (13.7¢ both ways.) *(Advanced)*

## In short

{worked out} Fret k lies where the string left is 2^(−k/12) of the whole: each fret removes one part in 17.817 of what remains. The string's half, third and quarter fall on or within a fiftieth of a fret of frets 12, 7 and 5; its fifth falls a seventh of a fret short of fret 4.

{hearing research} Pitch is heard by proportion: equal steps of pitch are equal ratios of frequency.

{practice} Twelve equal steps to the octave is the layout guitars use, and [[ch06]] is why. Makers set the saddle back a little to compensate for the stretch of a fretted string, and build to different scale lengths.

<!-- sources (checked 2026-12-15):
- Vincenzo Galilei and the 18:17 semitone for fretting the lute: https://en.wikipedia.org/wiki/Equal_temperament ("Galilei used the 18:17 ratio for fretting the lute"); Ian Stewart, Gresham lecture, https://www.gresham.ac.uk/sites/default/files/04oct95ianstewart_faggotsfretfulfiasco.pdf ("In 1581 Vincenzo Galilei ... advocated the approximation 18/17"). The sources differ on the book and year (Dialogo, 1581, or Fronimo, 1584), so the text says "in the 1580s".
-->
<!-- checked 2026-12-15 (review RR3A): the phrase "rule of 18" as the makers' name for it (standard among luthiers; no opened source uses the phrase). -->
