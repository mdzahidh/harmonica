---
id: ch03
title: Many strings, one note
part: "I · Why notes agree"
order: 3
question: When I strum a full E chord I am playing six strings. Why does it sound like one huge note?
summary: The ear hears a set of tones that fit one harmonic series as one sound, at the pitch of the series' bottom note, sounding or not (fusion; virtual pitch). A major chord is harmonics 4, 5 and 6 of one series, so it fuses onto its own root; a minor chord's series starts on a note outside the chord. Three steps take any set of ratios to its harmonics: clear the fractions, fold out the 2s, find the 1.
needs: [ch01, ch02]
after:
  - say why a major chord sounds like one note, and which note
  - turn a chord's ratios into harmonics in three steps, and name the hidden note when there is one
  - tell "smooth" from "fused", and name a chord that is one and not the other
terms: [virtual-pitch, fusion, root, virtual-root, octave-equivalence, inversion]
next: ch04
absorbs: [harmonicsChords@major-chord, inversion@root-and-bass]
---

## Six strings, one note

[[tour|The tour]] said the ear tends to take a major chord as one sound and did not say why; this chapter is the why, and it finds the chords that do not get the same treatment.

Strum a full open E chord and let it ring. You played six strings. But what you hear is one big sound, and if someone asked you to hum "the note", you would hum an E.

[[ch02]] explains why nothing in the chord rubs. It does not explain this. Smooth is one thing. *One* is another.

## The ear finds the series

[[ch01]] said your ear binds a string's harmonics into one note. Here is a test of how it does that.

Take a note and remove its harmonic 1, the fundamental, the very pitch you would name. The pitch does not move.

::listen missing-fundamental "Hear a note lose its fundamental and keep its pitch"
  > The open A, three times: whole; without harmonic 1; without harmonics 1 and 2. Thinner each time, and the same A every time.

A phone's small speaker does this to every bass note, and you still follow the bass line.

{hearing research} So the ear is not reading off the lowest thing in the air. It finds the harmonic series that fits what is there, and hears that series' bottom note, whether or not anything is sounding at the bottom. August Seebeck reported it in 1841. A standard name is **virtual pitch**; you will also meet "the missing fundamental" and "residue pitch".

## A platform with holes

Picture a series as a platform. There are planks at 1, 2, 3, 4… times a low note, and nothing between them.

A sound may have holes in its platform: you just heard one with planks 1 and 2 missing. What it may not do, if it is to be heard as one note, is put anything between the planks.

Now one line of arithmetic. A note standing on plank 3 has its own harmonics at twice, three times, four times plank 3: planks 6, 9, 12. Every one of them is a plank. That holds for a note on any plank.

:::math A note on a plank stays on the planks | Why do all of a note's harmonics lie on the series it sits on?

Let the platform be the multiples of f. A note on plank n has fundamental n·f, and its harmonic m is m·(n·f) = (m·n)·f: plank m·n.

So for notes with fundamentals a·f, b·f, c·f (a, b, c whole numbers), every harmonic of every note is a multiple of f. Their sum is then a wave that repeats exactly f times a second, the same period as a single note at f. Taking a : b : c in lowest terms makes f the *highest* such bottom note: f is the lowest note divided by a.

A separate effect points the same way. The ear itself adds faint tones at the differences of the frequencies it is given. For planks 4, 5 and 6 those are 5 − 4 = 1, 6 − 5 = 1 and 6 − 4 = 2: planks again. That is distortion in the ear, not virtual pitch, and the pitch does not depend on it.

:::

## Three notes on planks 4, 5 and 6 {#major-chord}

So stand three notes on planks 4, 5 and 6.

::figure platform preset=major
  > A low note's series, drawn as planks. Three notes stand on planks 4, 5 and 6, and each lights up its own harmonics: every one falls on a plank. Press "find the platform" to hear its bottom note. Then move a note off its plank and watch its harmonics fall between.

Those three notes are a root, its major 3rd and its 5th. That is a major chord: the same A, C♯ and E you read off one string in Chapter 1.

An octave up or down is the same note again, so doubling or halving a plank's number never changes which note it is. Halve 4 twice and you are on plank 1: the note on plank 4 is the bottom note itself. Halve 6 once and you are on plank 3.

Everything the three strings sound lies on one platform. So your ear does what it did a moment ago. It tends to hear one thing, and the note it hears it on is the platform's bottom note: the chord's own root. (The bottom plank is that root, two octaves down.)

{hearing research} This is **fusion**: tones that fit one series tend to be heard as one sound. (The word is Carl Stumpf's, from 1890, for two tones heard as one.) This book calls the bottom note a chord fuses onto its **virtual root**. That is our short form for "the root, heard as a virtual pitch".

::listen series-to-chord "Hear one note's harmonics turn into a chord"
  > First one low A with only its harmonics 4, 5, 6, 8, 10 and 12 switched on. Then an A major chord played as three separate notes. The same sound, reached from both sides.

:::intermediate From ratios to harmonics, in three steps | A major chord is 1, 5/4 and 3/2 of its root. How do those say "harmonics 5 and 3"?

[[ch02]] gave the pure major 3rd as 5/4 of the lower note and the pure 5th as 3/2. So root, 3rd and 5th are 1, 5/4 and 3/2. Three steps turn such a list into harmonics.

**1. Clear the fractions.** Multiply every number by the smallest number that makes them all whole. Here that is 4: **4 : 5 : 6**, read "four to five to six". The notes are harmonics 4, 5 and 6 of one low note. On A they are 220, 275 and 330 Hz: 4, 5 and 6 times 55 Hz. That 55 is the **greatest common divisor** of the three, the largest number that divides them all.

**2. Fold out the 2s.** Doubling a frequency raises a note an octave and keeps its name: **octave equivalence**. So halve each even number until it is odd. 4 → 2 → 1; 5 stays; 6 → 3. That leaves **1 : 5 : 3**. Each note's odd number, its **odd part**, says which harmonic it is, in whatever octave.

**3. Find the 1.** The root holds it. So the low note of step 1 is the root itself, two octaves down (4 is two doublings), and the other two are the root's own harmonics, brought down by octaves: the 3rd is its harmonic 5, and the 5th is its harmonic 3.

::figure fold-twos preset=major
  > An A major chord as 1, 5/4 and 3/2. Press the steps in turn: the fractions clear to 4 : 5 : 6, each even number halves until it is odd, an octave down each time, and the note that holds the 1 is named and played.

:::

:::intermediate Root, bass and virtual root {#root-and-bass} | Does the root move when a different note of the chord is lowest?

It does not. Put the 3rd lowest and the chord is planks 5, 6 and 8. Put the 5th lowest and it is planks 3, 4 and 5. Either way it is the same platform with the same bottom note. Fold out the 2s and they read 5 : 3 : 1 and 3 : 1 : 5: the same three odd numbers, with the root holding the 1. That is why an **inversion** is still the same chord: the **bass** (the lowest note played) has changed, and the **root** has not.

The three forms have names, and a chord symbol shows a bass that is not the root after a slash:

| Lowest note | Name | C major | Written |
|---|---|---|---|
| the root | root position | C E G | C |
| the 3rd | first inversion | E G C | C/E |
| the 5th | second inversion | G C E | C/G |

{practice} Root position sounds the most settled and second inversion the least. Inversions let a bass line move by step: C, G/B, Am. [[ch18]] plays all three on the neck. Intervals invert as well: [[ch05]].

Jean-Philippe Rameau built his theory of harmony on this in 1722: a chord and its inversions share one root, and the line of roots under a piece, which he called the fundamental bass, is what its harmony follows.

:::

## Worked example

Your open E chord, written **022100**: the six strings from low to high, each number the fret to hold, 0 for an open string (an x would mean a string you do not play). Its platform is an E one octave *below* your lowest string.

| String | Fret | Note | Plank |
|---|---|---|---|
| 6 (lowest) | 0 | E | 2 |
| 5 | 2 | B | 3 |
| 4 | 2 | E | 4 |
| 3 | 1 | G♯ | 5 |
| 2 | 0 | B | 6 |
| 1 (highest) | 0 | E | 8 |

Six strings on planks 2, 3, 4, 5, 6 and 8: a platform with two holes, at 1 and 7, and nothing between the planks. One huge note.

## Lift one finger

Now lift the finger from the G string. The chord is E minor.

Nothing rubs; Chapter 2 has no complaint. But the open G is not on E's platform. Four of every five of its harmonics fall between the planks.

::figure platform preset=open-e
  > The open E chord on its platform. Lower the 3rd string's note by one fret, to G, and watch its harmonics leave the planks. Then press "find the platform" again: the new one starts far below, on a C.

A platform that holds E, G and B does exist. It belongs to a very low C, a note that is not in the chord, and the chord's three notes are its planks 10, 12 and 15, or their doubles: a platform that is nearly all holes.

The chord is as good as ever. But it is no longer one note. It is three notes that get on well. Your ear still takes E as its root, only less firmly.

::listen chord-with-root "Hear each chord with its platform's note underneath"
  > E major, then E major with a low E added underneath: heavier, and nothing else changes. Then E minor, and E minor with a low C underneath: the chord changes its name.

:::intermediate The minor chord, by the same three steps | E, G and B all lie on one series. Whose?

A pure minor chord is a root, the note 6/5 above it and the note 3/2 above it: 1, 6/5 and 3/2.

**1. Clear the fractions.** The smallest multiplier is 10: **10 : 12 : 15**. On A the notes are 220, 264 and 330 Hz: 10, 12 and 15 times 22 Hz, their greatest common divisor.

**2. Fold out the 2s.** 10 → 5; 12 → 6 → 3; 15 stays. That leaves **5 : 3 : 15**.

**3. Find the 1.** No note holds it. It belongs to a hidden note, and the chord's root is that note's harmonic 5, its ♭3 ("flat three", the minor 3rd) is harmonic 3 and its 5th is harmonic 15. A note whose harmonic 5 is A lies a major 3rd under A, octaves aside: an F. For E G B it is a C.

Now compare the odd numbers. One note is among another's harmonics, octaves aside, when its number divides evenly by the other's. 15 ÷ 5 = 3: the 5th is still the root's harmonic 3. But 3 does not divide by 5: the ♭3 is the one note of the chord that the root does not supply.

::figure fold-twos preset=minor
  > A C E by the same steps: 10 : 12 : 15, then 5 : 3 : 15, and no note holds the 1. Press "hidden note" to hear the F under the chord.

Sound the hidden note and the chord becomes the top of a major 7th chord, 8 : 10 : 12 : 15 (F A C E), which folds to 1 : 5 : 3 : 15: now a note holds the 1.

:::

:::advanced Where every chord's series lies | Which three-note chord is harmonics 16, 20 and 25?

| Chord | Ratios | 2s folded out | Its series starts | |
|---|---|---|---|---|
| Major (C E G) | 4 : 5 : 6 | 1 : 5 : 3 | two octaves under the root (C) | the root with its harmonics 3 and 5 |
| Minor (A C E) | 10 : 12 : 15 | 5 : 3 : 15 | three octaves and a major 3rd under the root (F) | on a note outside the chord |
| Diminished (B D F) | 5 : 6 : 7 | 5 : 3 : 7 | two octaves and a major 3rd under its lowest note (G) | with the F at harmonic 7; in the key's own tuning it is 45 : 54 : 64, the F 27.3¢ higher, which folds to 45 : 27 : 1 with the F holding the 1 |
| Augmented (C E G♯) | 16 : 20 : 25 | 1 : 5 : 25 | four octaves under the root (C) | no perfect 5th; 25 is 5 × 5, the 3rd's own major 3rd |

The further up its series a chord sits, the more holes its platform has; on this book's reading, the less firmly it should fuse. The augmented chord has a second trouble: on the frets it cuts the octave into three equal parts, so any of its notes can be taken as the root.

The platform figure reads each distance in frets one fixed way (six frets as 45/32, eight as 8/5). So for these two chords it shows another pure reading than this table's: 160 : 192 : 225 for the diminished chord and 20 : 25 : 32 for the augmented.

:::

:::advanced How sure is the root? | Do listeners take the root of A C E to be A, or F?

Mostly A. The arithmetic says the one series that holds all of A C E is F's. What listeners hear is a separate question, and it has been modelled.

Ernst Terhardt proposed (1974, 1982) that a chord's root is a virtual pitch: the ear tries the chord's notes as low harmonics of each candidate. Richard Parncutt's revision of that model (1988) scores the candidates. For C E G nothing rivals C. For A C E it puts A first, then C and E, with D and F as weak candidates, and the theory predicts that a minor chord's root is more ambiguous than a major chord's.

So this book says a minor chord is "less firmly one note". It does not say its root is F.

:::

## On the frets, nearly

One more thing, and it is small. The frets do not put your strings exactly on the planks.

The 5th is as good as on. The major 3rd is a little high, by about a seventh of a fret: the same gap you heard beating in Chapter 2.

::figure triad-family
  > An A major chord as three rows of harmonics, and above them the one low series they all fit, with planks 4, 5 and 6 marked. Switch from "pure" to "on the frets": the 3rd's row slides up a little, and its meeting places open into beats, about 9 and 15 a second.

The ear's plank-finding is forgiving. The chord still fuses, and the small miss is heard as a gentle shimmer. [[ch06]] is about why the frets are where they are.

:::advanced Fusion on the frets | How far can a string be from its plank and still belong?

The open E chord against a platform on E1 = 41.20 Hz. The last column says which way each fretted string misses its plank:

| String | Note | Hz | Plank | The plank's Hz | The fret is |
|---|---|---|---|---|---|
| 6 | E2 | 82.41 | 2 | 82.41 | exact |
| 5 | B2 | 123.47 | 3 | 123.61 | 2.0¢ flat |
| 4 | E3 | 164.81 | 4 | 164.81 | exact |
| 3 | G♯3 | 207.65 | 5 | 206.02 | 13.7¢ sharp |
| 2 | B3 | 246.94 | 6 | 247.22 | 2.0¢ flat |
| 1 | E4 | 329.63 | 8 | 329.63 | exact |

In frequency, 13.7¢ is 0.8 %. For comparison, the fret's ♭7 is 31.2¢ above harmonic 7: 1.8 %.

{hearing research} Moore, Glasberg and Peters (1986) mistuned a single harmonic of a tone and asked when listeners heard it as a separate note: for most conditions, at between 1 % and 3 %. Below that it was absorbed into the one note.

That was measured on one harmonic of one tone. Applying it to the notes of a chord is our extension. On it, the fretted major 3rd is inside the tolerance, and the fretted ♭7 against harmonic 7 is at its edge.

:::

## Now on your guitar

You need the open E and E minor chords.

1. **One note.** Strum an open E chord and let it ring. Hum the one note you hear it as. Now pluck the low E string alone: the same note, in whatever octave your voice chose.
2. **Three notes.** Lift the finger from the G string's 1st fret: E minor. Listen for the chord coming apart into notes. Put the finger back, and hear them close up again.
3. **Where plank 5 is.** Sound the low E string's chime just short of the 4th fret: a G♯. Against it, play the G string at the 1st fret: the G♯ an octave lower, whose harmonic 2 sits beside the chime. You hear a wobble about three times a second. The low string is saying where plank 5 is, and the fret is a little above it.

## What this changes

A **root** is more than a naming rule. In a major chord it is the note your ear supplies.

And this is the idea the app is built on. A major chord's 3rd and 5th are close to harmonics of its root, so the three notes sound as one. On the map, that chord is one triangle.

::show map key=E chord=E
  > Opens the map on the E major chord: one triangle, pointing up, whose corners are E, G♯ and B.

You now have both of this book's measures. Rough or smooth is Chapter 2. One or many is this chapter. Every chord from here on is read with the two together.

{practice} "Less fused" is a description, not a verdict. A great deal of the music you love is in minor.

## Next: where the frets go

Twice now a fret has sat a little off the place a string's own harmonics point to. Before asking why, look at where the frets are, and what decides it.

## Try it

- **Ear** Play "Hear a note lose its fundamental and keep its pitch" with your eyes shut. Does the pitch ever change? (No.)
- **Ear** In the platform figure, set a major or a minor chord with any of its notes lowest (move the notes by frets), and guess its bottom note before you press "find the platform". *(Intermediate)*
- **Neck** Play E, E minor, E. Then A, A minor, A. Listen each time for one note opening into three and closing again.
- **Neck** Play a C chord three ways, with C, with E and with G as the lowest note. Hum the root each time. Does it move? (No.) *(Intermediate)*
- **Figure** In the platform figure, stand notes on planks 3, 4 and 5. What chord is it? (The same major chord, with its 5th lowest.)
- **Figure** In the three-steps figure, put the major chord's 3rd lowest: 1, 6/5 and 8/5. Guess the folded numbers before you press. (5 : 6 : 8 folds to 5 : 3 : 1.) *(Intermediate)*
- **Figure** Take a root, its 5th and its major 7th: 1, 3/2 and 15/8. Do the three steps on paper, then check them in the figure. (8 : 12 : 15, then 1 : 3 : 15. The root holds the 1, and 15 ÷ 3 = 5: the 7th is the 5th's harmonic 5.) *(Intermediate)*
- **Figure** Find the platform of A C E by arithmetic, then check it with the button. (10 : 12 : 15, on an F.) *(Advanced)*

## In short

{worked out} A note on plank n of a series has all its harmonics on that series. A major chord is planks 4, 5 and 6 of a series whose bottom note is the chord's own root; the open E chord is planks 2, 3, 4, 5, 6 and 8. A minor chord is planks 10, 12 and 15 of a series that starts outside the chord. From ratios to harmonics: clear the fractions, fold out the 2s, find the 1 (4 : 5 : 6 is 1 : 5 : 3; 10 : 12 : 15 is 5 : 3 : 15).

{hearing research} A note keeps its pitch when its fundamental is removed (virtual pitch). Tones that fit one series tend to fuse into one sound. A minor chord's root is heard less firmly than a major chord's. The ear tolerates the small mistuning of the frets.

{practice} Which note goes in the bass, and how a chord is spread over the strings, is the player's choice. Whether a piece uses the more fused chord or the less fused one is the music's.

<!-- sources (checked 2026-12-15):
- Seebeck, 1841 (Ann. Phys. Chem. 53, 417-436): siren experiments; pitch "did not depend on the tone having a fundamental frequency component": https://en.wikipedia.org/wiki/August_Seebeck ; "its initial description in 1841 (Seebeck)": https://pmc.ncbi.nlm.nih.gov/articles/PMC2821799
- Virtual pitch as the name in Terhardt's theory: https://fastl.userweb.mwn.de/ter/top/virtualp.html (the chapter does not say who coined the term).
- Stumpf, Tonpsychologie vol. 2, 1890, tonal fusion: https://en.wikipedia.org/wiki/Carl_Stumpf ; https://www.routledge.com/Tone-Psychology-Volume-II-The-Sensation-of-Two-Simultaneous-Tones/Stumpf/p/book/9781472435262 ("Tonal fusion is the tendency of consonant intervals to sound like an entity").
- Rameau, Traité de l'harmonie, 1722, the fundamental bass and inversion: https://en.wikipedia.org/wiki/Treatise_on_Harmony ; https://en.wikipedia.org/wiki/Root_(chord) (which notes he was not the first to notice inversion; the chapter does not say first).
- Terhardt (1974, 1982), chord roots as virtual pitches; Parncutt, "Revision of Terhardt's psychoacoustical model of the root(s) of a musical chord", Music Perception 6(1), 65-93 (1988). From Parncutt et al. 2019 (Music Perception 36, 406-430) and Parncutt 2014 (Musicae Scientiae): "Terhardt's (1974, 1982) claim that chord roots are virtual pitches"; "Terhardt's theory predicts that the minor triad has a more ambiguous root than the major triad"; "The C-minor triad (C E-flat G) typically evokes or implies pitches at C, E-flat, G and F/A-flat, in that order of salience"; "Parncutt (1988) predicted that an A-minor triad (ACE) evokes weak pitches at D and F". No weights are printed.
- Moore, Glasberg and Peters, "Thresholds for hearing mistuned partials as separate tones in harmonic complexes", JASA 80, 479-483 (1986): "For most conditions the thresholds fell between 1% and 3% of the harmonic frequency, depending on the subject." https://web.mit.edu/9.35/www/archives/2020/auditory/papers/MooreGlasbergPeters1986.pdf
-->
<!-- checked 2026-12-15 (review RR3A): Schouten's "residue" (1940) and Bregman's Auditory Scene Analysis (1990; harmonicity as a cue for grouping) are in the outline but not printed: the first is not needed, the second could not be quoted from an opened source. -->
<!-- checked 2026-12-15 (review RR3A): that the ear's difference tones are the right name for the "separate effect" in the math section is standard (combination tones); no source was opened for it today. -->
