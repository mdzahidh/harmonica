---
id: ch01
title: One string, many notes
part: "I · Why notes agree"
order: 1
question: When I touch the string over the 12th fret and it chimes, where does that note come from?
summary: A plucked string swings as a whole and in halves, thirds, quarters… all at once; each way sounds its own pitch (the harmonics, 1, 2, 3… times the fundamental), and the first six spell a major chord.
needs: []
after:
  - play the chimes of harmonics 2, 3, 4 and 5 on an open string, and name them
  - say what a harmonic, the fundamental and timbre are
  - change a note's color with your picking hand, and say why it changes
terms: [harmonic, fundamental, timbre, spectrum, node, overtone, partial, cent, mode, inharmonicity]
next: ch02
absorbs: [harmonics@many-ways]
---

## A note you never plucked

In [[tour|the tour]] you chimed three notes on one open string and were told they are harmonics; this chapter asks where a chime comes from, starting with the plainest one.

You need a guitar, in tune. Lay a fingertip on the A string, right over the 12th fret. Don't press; just touch. Pluck, and lift the finger.

A clear, bell-like note rings out, an octave above the open string.

You fretted nothing. The string is still its full length, nut to bridge, and you plucked it once. So where did that note come from?

It was already there. It is there every time you play the open A. Your finger did not make it. Your finger took everything else away.

## One string, moving many ways at once {#many-ways}

A plucked string does not move in one way. It swings as a whole, one long arc from end to end. At the same moment it swings in two halves, with a still point in the middle. And in three thirds, in quarters, in fifths: every way of swinging that keeps both ends still, all at once, laid on top of each other.

::figure string
  > Drag the string anywhere along its length and let go. Beside it, the same motion is taken apart into its first eight ways of swinging, each with a bar for how strongly it joined in. Switch any of them off and on. Then pluck in different places and watch the bars change.

Each way of swinging has its own speed. On an A string at pitch, the whole string swings 110 times a second. The halves swing twice as fast, the thirds three times, the quarters four. Faster means higher, so each one sings its own pitch.

:::math The ways of swinging | What sets the speed of each way of swinging?

An ideal string of length L, fixed at both ends, has the modes

yₙ(x, t) = sin(nπx/L) · cos(2π·n·f₁·t),  n = 1, 2, 3 …

Mode n has n half-waves, is still at the nodes x = k·L/n (k = 0 … n), and has frequency fₙ = n·f₁, where f₁ = (1/2L)·√(T/μ) for tension T and mass per length μ. Those three dependences (on length, tension and mass) are Mersenne's laws. For the A string f₁ = 110 Hz, so f₂ … f₈ = 220, 330, 440, 550, 660, 770, 880 Hz.

:::

These are the string's **harmonics**, counted from the bottom: harmonic 1 is the whole string, harmonic 2 the halves, harmonic 3 the thirds. Harmonic 1 has a name of its own, the **fundamental**. It is the lowest, and it is the note you name. When you say "that's an A", you mean the fundamental.

:::intermediate Harmonic, overtone, partial | Is the first overtone harmonic 1 or harmonic 2?

Three words are in use. The **harmonics** are counted from the fundamental, which is harmonic 1. The **overtones** are the ones above the fundamental, so the first overtone is harmonic 2. A **partial** is any single component of a sound, harmonic or not. This book counts harmonics, so that the number is always the multiple.

:::

::listen build-up "Hear the harmonics join one by one"
  > Harmonic 1 alone is a plain hum. Listen as 2, 3, 4 and the rest are added: the pitch never changes, but by about the eighth the hum has turned into a string.

You don't hear eight notes, though. Your ear binds them into one sound with one pitch. What the upper harmonics give that sound is its color, which musicians call **timbre**. Change the mix and the note stays an A, but a different-sounding A.

Here is the mix, laid out by pitch.

::figure harmonic-rows
  > The open A string's harmonics as bars on a line of pitch, each named by its note. Pluck the string above in different places and watch this fingerprint change. Read the names of the first six from left to right.

A picture like this, a sound sorted into its pitches, is called a **spectrum**. Read the names: A, A, E, A, C♯ (say "C sharp": the note one fret above C), E. Hold on to that. We will come back to it.

:::intermediate The first eight harmonics, named | Which note is each harmonic, and does each one have a fret?

Hz (hertz) counts swings a second. "The fret is" says which way the fretted note of the same name misses the harmonic, in cents (¢; a cent is a hundredth of a fret): "13.7¢ sharp" means the fret sounds 13.7¢ higher than the harmonic. ♭ reads "flat": the ♭7 is the note one fret under the 7.

| Harmonic | The string swings in | Frequency | Note | Above the open string | The fret is |
|---|---|---|---|---|---|
| 1 (the fundamental) | one piece | 110 Hz | A | the open string | exact |
| 2 | halves | 220 Hz | A | an octave | exact |
| 3 | thirds | 330 Hz | E | an octave and a 5th | 2.0¢ flat |
| 4 | quarters | 440 Hz | A | two octaves | exact |
| 5 | fifths | 550 Hz | C♯ | two octaves and a major 3rd | 13.7¢ sharp |
| 6 | sixths | 660 Hz | E | two octaves and a 5th | 2.0¢ flat |
| 7 | sevenths | 770 Hz | a low G | two octaves and a low ♭7 | 31.2¢ sharp |
| 8 | eighths | 880 Hz | A | three octaves | exact |

Harmonic 7 falls between two frets, about a third of a fret under the G. No fret holds it. Harmonics 4, 5, 6 and 7 together are close to a dominant 7th chord, A7, with its ♭7 low. The blues chapters come back for it.

**Watch the numbers.** A harmonic's number counts multiples of the frequency. A scale degree counts steps up the scale. So harmonic 3 gives the chord's 5th, and harmonic 5 gives its 3rd.

**On the map.** The app's map is drawn from harmonics 3 and 5 alone: a step to the right multiplies by 3, and a step up the slant by 5 ([[ch08]]). Harmonic 7 has no place on it.

:::

:::math Notes and cents | How far is each harmonic from the nearest fret's note?

An interval of ratio r is 1200·log₂ r cents, and a fret is exactly 100¢. Harmonic n lies 1200·log₂ n above the fundamental:

| n | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| cents above harmonic 1 | 1200.0 | 1902.0 | 2400.0 | 2786.3 | 3102.0 | 3368.8 | 3600.0 |
| nearest fret's note | 1200 | 1900 | 2400 | 2800 | 3100 | 3400 | 3600 |
| the fret is | exact | 2.0 flat | exact | 13.7 sharp | 2.0 flat | 31.2 sharp | exact |

In hertz, with A = 440: the fretted E is 440·2^(−5/12) = 329.63 against 330; the fretted C♯ is 440·2^(4/12) = 554.37 against 550; the fretted G is 440·2^(10/12) = 783.99 against 770.

:::

Let the note ring, and the picture can run through time as well.

::figure spectrogram
  > The same note from pluck to silence. Time runs left to right and frequency (swings a second) runs upward; the harmonics are level lines, evenly spaced, 110 apart, brighter where they are stronger. Pluck the string and watch the lines appear together and fade.

::figure plate
  > A recording, not a drawing: one plucked note on a real guitar, pictured the same way. Find the ladder of evenly spaced lines; those are its harmonics. Then look for what the drawn string leaves out: the smear of noise at the instant of the pluck, and the upper lines fading before the lower ones.

The string in these figures is an ideal one, and the sound you hear is built from the same numbers. It is a model, there so you can see the idea and hear it. The real string is the one on your knee.

:::math What the model leaves out | How does a real string differ from the ideal one?

A real string is slightly stiff, and stiffness raises the upper modes a little above whole multiples: fₙ ≈ n·f₁·√(1 + B·n²), with B a small constant set by the string. This is **inharmonicity**. On a guitar it is small. A real pluck also has a width, a real string loses its high harmonics fastest, and the guitar's body colors everything. The figures here leave all of that out on purpose.

:::

## What the finger does

Now the chime makes sense.

Rest a finger lightly at the middle of the string. Every way of swinging that *moves* at the middle is stopped: the whole string, the thirds, the fifths. But the halves were never moving there. The middle is their still point. Neither were the quarters, nor the sixths. They carry on as if the finger were not there.

What is left is harmonics 2, 4, 6: an A, one octave up. You did not add a note. You removed the others.

::listen touch-12 "Hear the open A, then the light touch at the middle"
  > First the full note, then only what a finger at the 12th fret leaves. Try it on the string figure too: set the finger at the middle and see which bars survive.

Move the finger to one third of the way along, and only the thirds, sixths and ninths survive: harmonic 3 and its family. A quarter of the way: harmonic 4. Each of these places is a still point of some harmonic, and the standard word for a still point is a **node**.

::listen solo-3 "Hear harmonic 3 on its own"
  > One harmonic by itself, at the pitch of the chime over the 7th fret. It was inside the open A all along.

:::math A light touch | Which harmonics does a finger at a given point leave?

A finger resting at x damps every mode that moves there and spares those with a node there. At x = (k/n)·L, with k/n in lowest terms, the survivors are modes n, 2n, 3n …, and the pitch heard is the lowest, n·f₁. At the middle: 220, 440, 660 … Hz. At a third: 330, 660, 990 … Hz. Note that 2/4 of the way along is the middle again, so it gives harmonic 2, not 4.

:::

## Where you pluck

One more thing the figure shows. Pluck the string exactly at the middle and bars 2, 4, 6 and 8 drop to nothing. You pulled the string out at the one point where those harmonics need it to stay still, so they never started. The sound turns round and hollow.

Pluck close to the bridge and the opposite happens: the high harmonics grow, and the sound turns bright and wiry.

::listen pluck-point "Hear a pluck at the middle, then one near the bridge"
  > The same string, the same note, two colors. Then drag the pluck point slowly along the string figure and listen to the color move.

:::math A pluck at a point | How strong is each harmonic for a pluck at a given place?

Pull the string aside by h at a fraction p of its length and let go from rest. It starts as a triangle, and the triangle's sine series gives mode n the amplitude

aₙ = 2h / (π²·p·(1 − p)) · sin(nπp) / n².

So a mode is missing whenever sin(nπp) = 0, that is, whenever the pluck point is one of its nodes. At p = 1/2, sin(nπ/2) = 0 for every even n: no even harmonics. Close to the bridge, sin(nπp) ≈ nπp for the low modes, so aₙ falls only as 1/n, not 1/n²: a brighter mix. Strengths relative to harmonic 1 (|aₙ/a₁|):

| Pluck at | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| the middle (p = 1/2) | 1 | 0 | 0.111 | 0 | 0.040 | 0 | 0.020 | 0 |
| a quarter (p = 1/4) | 1 | 0.354 | 0.111 | 0 | 0.040 | 0.039 | 0.020 | 0 |
| an inch from the bridge (p = 0.039 on a 648 mm string) | 1 | 0.496 | 0.327 | 0.241 | 0.188 | 0.152 | 0.126 | 0.106 |

These are amplitudes of the string's displacement. A mode's energy goes as (n·aₙ)², that is, as sin²(nπp)/n², so the upper harmonics count for more in the sound than the bars' heights suggest.

:::

## Worked example

The open A string, harmonic by harmonic: what each one is, and where a light touch finds it.

| Harmonic | The string swings in | Swings a second | Note | Chimes over |
|---|---|---|---|---|
| 1 | one piece | 110 | A | (the open string) |
| 2 | halves | 220 | A | the 12th fret |
| 3 | thirds | 330 | E | the 7th fret |
| 4 | quarters | 440 | A | the 5th fret |
| 5 | fifths | 550 | C♯ | just short of the 4th fret |
| 6 | sixths | 660 | E | a little past the 3rd fret |

## Now on your own A string

Two minutes, no equipment. For every chime: touch the string directly over the fret wire, not behind it where you would fret. Touch lightly; the string must not reach the fret. Pluck near the bridge, and lift the touching finger just after, so the note rings on.

1. **Over the 12th fret.** An A, one octave above the open string. This is harmonic 2.
2. **Over the 7th fret.** An E, an octave and a 5th above the open string: harmonic 3. Fret the string there instead and you get an E an octave lower. The chime is the E of your open first string, to within a hair ([[ch02]] measures the hair).
3. **Over the 5th fret.** An A again, two octaves above the open string: harmonic 4. The fretted note here would be a D.
4. **The hard one: just short of the 4th fret.** Move the finger about 4 mm from the 4th fret wire toward the nut. A faint, high C♯: harmonic 5, two octaves and a major 3rd above the open string. Pluck close to the bridge to help it speak.

Play them in a row: 12, 7, 5, 4. A, E, A, C♯.

Now prove they were inside the note all along. Pluck the open A the ordinary way and let it ring. While it rings, touch it lightly over the 12th fret for a moment and lift. The low note dies. The octave rings on.

Last, the color. Pluck the open string right over the 12th fret, then again an inch from the bridge. Round and hollow, then bright and wiry. One final check: pluck over the 12th fret, then touch there. Almost nothing is left, because a pluck at the middle never started the octave in the first place.

:::intermediate More places to find each chime | Where else along the string does harmonic 5 ring?

A harmonic rings at every one of its nodes. Harmonic 3 also chimes over the 19th fret; harmonic 4 over the 24th, if your neck has one; harmonic 5 just short of the 9th fret and just short of the 16th, where many players find it easier than near the 4th. Harmonic 6 lies a little past the 3rd fret, and harmonic 7 about two thirds of the way from the 2nd fret to the 3rd.

:::

:::math Where the nodes are, in frets | Why do three chimes sit on a fret wire and the fourth fall short of one?

Fretting at a fraction x from the nut leaves 1 − x of the string and multiplies the frequency by 1/(1 − x), which is 12·log₂(1/(1 − x)) frets. So the point at fraction x lies that many frets from the nut:

| Harmonic | Node at | Frets from the nut | On a 648 mm (25.5 inch) string |
|---|---|---|---|
| 2 | 1/2 | 12·log₂ 2 = 12.00 | 324.0 mm, on the 12th fret |
| 3 | 1/3 | 12·log₂(3/2) = 7.02 | 216.0 mm, 0.5 mm past the 7th fret |
| 3 | 2/3 | 12·log₂ 3 = 19.02 | 432.0 mm, 0.2 mm past the 19th fret |
| 4 | 1/4 | 12·log₂(4/3) = 4.98 | 162.0 mm, 0.5 mm short of the 5th fret |
| 5 | 1/5 | 12·log₂(5/4) = 3.86 | 129.6 mm, 4.1 mm short of the 4th fret (133.7 mm) |
| 5 | 2/5 | 12·log₂(5/3) = 8.84 | 259.2 mm, 3.5 mm short of the 9th fret |
| 5 | 3/5 | 12·log₂(5/2) = 15.86 | 388.8 mm, 2.0 mm short of the 16th fret |
| 6 | 1/6 | 12·log₂(6/5) = 3.16 | 108.0 mm, 4.9 mm past the 3rd fret |
| 7 | 1/7 | 12·log₂(7/6) = 2.67 | 92.6 mm, between frets 2 and 3 |

Harmonics 2, 3 and 4 chime within about half a millimeter of a fret wire. Harmonic 5 misses the 4th fret by about a seventh of a fret. [[ch04]] is about why.

:::

## Every note is already a chord

Go back to the names you read off the fingerprint: A, A, E, A, C♯, E.

A, C♯ and E are the notes of an A major chord. You just played them, as chimes, on one open string with no note fretted. The chord was not put together from three strings. It was inside one.

That holds for every note you have ever played. Each is a stack of harmonics, and the first six always spell the major chord on that note.

Two things you already do follow from this. Your picking hand is a tone control: toward the neck is rounder, toward the bridge is brighter, because where you pluck decides the mix. And chimes live only at certain places on the string, because only there does some harmonic stand still.

The rest of this book is what follows from the notes hidden inside one note.

::show map key=A chord=A
  > Opens the map on the A major chord: one triangle whose corners are A, C♯ and E, the three notes you just found inside the A string.

:::intermediate Who worked this out | Who gave harmonics and nodes their names?

Marin Mersenne published the laws that tie a string's pitch to its length, its tension and its weight in 1636; they still carry his name. In 1701 Joseph Sauveur set out the properties of harmonics before the Paris Academy, and gave them the words still used: *sons harmoniques* and *nœuds*, harmonics and nodes. Hermann von Helmholtz's *On the Sensations of Tone* (1863) states the rule you tested with your picking hand: pluck or strike a string at a point, and the harmonics with a node at that point drop out.

:::

## Next: two notes at once

One odd detail is left over. Three of the chimes sat right over a fret wire, and the fourth did not. Keep that in mind; it turns out to matter a great deal.

First, though: if one note is already a crowd of harmonics, then two notes played together are two crowds in the air at once. Some pairs of crowds agree. Others fight. Why?

## Try it

- **Ear** On the string figure, pluck, then switch harmonic 3 off and pluck again. Close your eyes while a friend does it: which note is the full one?
- **Ear** Let the open A ring and hum the E hidden in it. Then check yourself against the chime over the 7th fret. *(Intermediate)*
- **Neck** Play the four chimes on the low E string, over frets 12, 7 and 5 and just short of 4, and name them. (E, B, E, G♯.)
- **Neck** Find harmonic 3 at its other node, over the 19th fret, and harmonic 5 just short of the 9th and 16th frets. *(Intermediate)*
- **Neck** Find harmonic 7, about two thirds of the way from the 2nd fret to the 3rd. *(Advanced)*
- **Figure** On the string figure, find a place to pluck that makes bar 3 vanish. (A third of the way along, from either end.)
- **Figure** Before you pluck the figure's string at a quarter of its length, say which bars will be missing. (4 and 8.) *(Intermediate)*

## In short

{worked out} A string fixed at both ends swings in one piece, in halves, in thirds… all at once, at 1, 2, 3… times the fundamental's frequency. Where you pluck sets how strong each harmonic is, and a light touch leaves only the harmonics that are still at that point.

{hearing research} The ear binds a string's harmonics into one note, at the pitch of the fundamental, and hears their mix as the note's timbre.

{practice} Players pluck toward the neck for a rounder tone and toward the bridge for a brighter one, and play chimes ("natural harmonics") as a technique of their own.

<!-- sources:
History (each attribution kept was checked on 2026-12-15; nothing else historical is claimed):
- Sauveur, 1701, Paris Academy, the terms "sons harmoniques" and "noeuds": "Sauveur, Joseph", Complete Dictionary of Scientific Biography, via https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/sauveur-joseph ("In 1701, at a lively meeting of the Paris Academy, Sauveur explained the basic properties of harmonics"; the terms are given there).
- Mersenne, Harmonie universelle, 1636, the laws of the stretched string (frequency inversely as length, as the square root of tension, inversely as the square root of mass per length): https://en.wikipedia.org/wiki/Mersenne%27s_laws (which also notes he established them by experiment and did not originate every relation; the chapter says only that he published them and that they carry his name).
- Helmholtz, On the Sensations of Tone, first German edition 1863 (https://en.wikipedia.org/wiki/Sensations_of_Tone), Part I, Chapter V: for strings plucked or struck, "those upper partials disappear which have a node at the point excited"; "if a string be struck in its middle, the second partial tone disappears, because it has a node at that point"; touching a node to isolate a partial. Text (Ellis's translation) read at https://www.saltire.com/helmholtz/dev/Chapter5.html
Physics (standard, derived in The math; no single source needed): modes of the ideal string, the Fourier series of the plucked triangle, the stiff-string formula f_n = n f_1 sqrt(1 + B n^2) (e.g. Fletcher and Rossing, The Physics of Musical Instruments, ch. 2) : the last cited from memory of the standard text, not re-read today; no value of B is printed for that reason.
Left out for lack of a checked source: that Sauveur coined "fundamental"; that Mersenne heard overtones in a single string; any figure for B on guitar strings.
-->
