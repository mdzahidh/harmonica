---
id: ch02
title: When two notes agree
part: "I · Why notes agree"
order: 2
question: Why do some pairs of notes sound like one thing, and others fight?
summary: Two notes are two families of harmonics. Where harmonics coincide the pair is smooth; where they nearly coincide they beat, and fast beating is roughness. The simple ratios are the ones whose harmonics coincide.
needs: [ch01]
after:
  - say which harmonics of two notes meet, for any simple interval
  - hear a beat, count it, and tune two strings by making it stop
  - tell beating from roughness
terms: [beat, roughness, consonance, dissonance, ratio, critical-band]
next: ch03
absorbs: []
---

## Two crowds in the air

[[tour|The tour]] called a note's 5th and its major 3rd its two nearest relatives and left it at that; this chapter asks what it means for two notes to agree, and why other pairs fight.

Play the A on your B string, at the 10th fret, together with the E above it: the top string at the 12th fret. They sit together so easily that the pair sounds almost like one thing.

Now keep that A and play the top string at the 6th fret instead: B♭, the note one fret above A. One fret is a **half step**; two frets are a whole step. It is a stretch, first finger to little finger. They fight.

[[ch01]] said each note is a crowd of harmonics. So two notes are two crowds in the air at once, and the answer has to be in how the crowds meet.

::figure two-notes upper=5th
  > Two rows of harmonics on one line of pitch: the A you just played below (440 swings a second), a second note above. Where a harmonic of one lands on a harmonic of the other, the pair lights up. Slide the upper note anywhere from the A to its octave and watch the rows lock and come apart. Press play to hear what you see.

## Where the harmonics land together

Set the figure to the 5th. The upper note, E, swings three times for every two swings of the A. So E's harmonic 2 and A's harmonic 3 are the same pitch, 1320 swings a second. So are E's 4 and A's 6, and E's 6 and A's 9. They agree over and over, all the way up.

Slide down to the major 3rd, C♯. It agrees too, a little later: its harmonic 4 meets A's harmonic 5. The meetings come less often.

:::intermediate Which harmonic meets which | A 5th's harmonics first meet at 2 and 3. Where do a minor 3rd's?

Write an interval as a **ratio** of frequencies: a pure 5th is 3/2, read "three to two", because the upper note swings 3 times to the lower note's 2. Then the rule is one line. For the ratio p/q in lowest terms, the upper note's harmonic q is the lower note's harmonic p, since q × (p/q) = p. They meet again at every multiple.

| Interval | Ratio | First meeting: upper, lower | Over A = 440 Hz |
|---|---|---|---|
| octave | 2/1 | 1, 2 | 880 Hz |
| 5th | 3/2 | 2, 3 | 1320 Hz |
| 4th | 4/3 | 3, 4 | 1760 Hz |
| major 3rd | 5/4 | 4, 5 | 2200 Hz |
| minor 3rd | 6/5 | 5, 6 | 2640 Hz |
| half step | 16/15 | 15, 16 | 7040 Hz |

The simpler the ratio, the sooner and the more often the two notes meet. The standard words are **consonance**, for intervals that sound smooth and at rest, and **dissonance**, for those that sound rough or restless.

{practice} Where the line between them falls is a matter of style, and it has moved. Early medieval theory counted only the octave, the 5th and the 4th as consonances; the 3rds and 6ths were let in later, as "imperfect" ones. Harmony textbooks still sort the intervals that way: the octave and the 5th are perfect consonances, the 3rds and 6ths imperfect ones, the half step, the whole step, the 7ths and the tritone dissonances, and a 4th is a dissonance when it stands above the bass. Acoustics ranks the roughness; a style decides what to do with it.

:::

## A near-miss beats

Now switch the figure to "On the frets". The E moves a hair off the pure 5th, to where your fret puts it, and the meeting places split in two: pairs of harmonics that almost agree.

Two pitches that almost agree do something you can hear and count. They **beat**: the sound swells and fades, slowly, like breathing. The closer the two pitches, the slower the swell. When they agree exactly, it stops.

::listen beat-slow "Hear a near-miss beat, then stop"
  > Two plain tones, 330 and 331 swings a second: one swell every second. Then 330 and 332: two a second. Then both at 330: still.

The rule could not be simpler. Two pitches beat as many times a second as their swings a second differ. So agreement is not a matter of taste. You can time it with a watch.

:::math Two sines as one beating tone | Why is the beat rate exactly the difference of the two frequencies?

Add two equal sines at f and f′:

cos(2πft) + cos(2πf′t) = 2·cos(π(f − f′)t) · cos(π(f + f′)t).

The right side is one tone at the mean frequency (f + f′)/2 whose loudness follows the slow factor cos(π(f − f′)t). Loudness peaks twice in each cycle of that factor, so the swell comes |f − f′| times a second. With unequal strengths the swell is shallower and never reaches silence; its rate is the same.

Between two notes the beat belongs to a *pair of harmonics*. For a lower note f and an upper note near (p/q)·f, harmonic p of the lower and harmonic q of the upper beat |p·f − q·f_upper| times a second.

:::

Here is the comparison the whole book rests on.

::listen third-pure-fret "Hear a pure major 3rd, then the same 3rd on the frets"
  > Middle C with the E above it, twice. First the E is placed where its harmonic 4 meets C's harmonic 5 exactly: still. Then the E is where your fret puts it, a little higher: the same pair of harmonics now beats about ten times a second.

Neither is wrong. [[ch06]] is about why your frets sit where they do. For now, hear the difference and know where in the sound it lives.

:::intermediate Counting beats | How many times a second does the fretted major 3rd on middle C wobble?

Take the two harmonics that should meet, and subtract.

| | Lower note's harmonic | Upper note's harmonic | Beats a second |
|---|---|---|---|
| Major 3rd on the frets, C and E | 5 × 261.63 = 1308.15 Hz | 4 × 329.63 = 1318.52 Hz | 10.4 |
| 5th on the frets, C and G | 3 × 261.63 = 784.89 Hz | 2 × 392.00 = 784.00 Hz | 0.9 |

The fretted 5th is as good as still; the fretted major 3rd is not. Play the same two notes an octave lower and every frequency halves, so the beat does too: 5.2 a second.

To measure a beat, count the swells in ten seconds and divide by ten. That number is how many hertz apart the two pitches are.

:::

## From a swell to a rub

Pull two pitches further apart and the swell quickens to a flutter. Further still and it is too fast to count: what you hear is a harsh buzz. This is **roughness**. Keep going and it clears, and you hear two separate, smooth pitches.

::listen draw-apart "Hear two plain tones drawn slowly apart"
  > Two plain tones start on the same pitch and one rises: stillness, a swell, a flutter, a rub, and then two clean notes. The moving tone is drawn against the still one as it goes.

{hearing research} Roughness is a fact about ears, not about taste. Hermann von Helmholtz gave this account of it in 1863, and in 1965 Plomp and Levelt measured how far apart two plain tones must be before listeners stop hearing them clash. It is worst when two pitches are close together. High on the neck, "close" means about a half step. Lower down the rough zone is wider: on the bottom strings even a 3rd falls inside it.

:::advanced Roughness, measured | Is a half step rough because of its ratio, or because of how the ear is built?

Because of the ear. Plomp and Levelt played pairs of plain tones (one harmonic each) to listeners. The pair was judged least consonant when the tones were about a quarter of a **critical band** apart, and consonant once they were more than a whole band apart. They put the clash down to the roughness of the beats, as Helmholtz had. The critical band is the range of frequencies the inner ear takes in together: roughly 100 Hz wide for tones below about 500 Hz, and wider above.

{worked out} A quarter of 100 Hz is 25 Hz. At the A of 440 Hz, the lower note of this chapter's first figure, 25 Hz is almost exactly a half step (26 Hz). At the open A string, 110 Hz, it is more than a minor 3rd. That is why F and A growl on the two lowest strings (87.31 and 110.00 Hz, 22.7 Hz apart) and are sweet two octaves up (349.23 and 440.00 Hz, 90.8 Hz apart, nearly a whole band).

Ratios come in through the harmonics. Add up the roughness of every pair of harmonics in two string tones and you get one curve across the octave.

::figure roughness-curve
  > A model, computed: the roughness of two string tones on middle C, six harmonics each, as the upper note rises through an octave. The ridge is highest beside the unison, about a half step up. The dips are the simple ratios; short of the octave itself, the 5th is the deepest. Change the number of harmonics and watch the dips deepen, fill in or move.

How deep a dip is depends on the mix of harmonics. Where it is does not, so long as the two harmonics that meet there are both in the sound: a 5th needs the lower note's harmonic 3, a major 6th its harmonic 5. Take those away and the dip drifts off or fills in.

Just under the octave the curve rises once more, at the major 7th. There the upper note lies a half step under the lower note's harmonic 2, and its harmonics rub against only every second harmonic of the lower note. So this is the fainter rub: in the model, about two fifths of the half step's.

{worked out} Set the model beside Persichetti's sorting into sharp and mild dissonances ("Sharp and mild", below). On middle C, on the frets, it scores the half step 0.42, the whole step 0.32, the major 7th 0.16 and the minor 7th 0.12. Among the 2nds, and among the 7ths, it agrees with him: the sharp one is the rougher. Between a 2nd and a 7th it does not. The whole step, a mild dissonance, comes out twice as rough as the major 7th, a sharp one.

{worked out} Move the model down the neck and its ridge widens. From the open high E string's pitch up, the half step is its roughest interval. On the two lowest strings the whole step scores as high: 0.49 against the half step's 0.44 over the open A. These are this model's scores, not measurements, and they lean on how it weighs a strong harmonic against a weak one: by the weaker of the two. Weigh each pair by the product of the two strengths, as other versions of the model do, and the whole step leads by more.

{practice} Arrangers reach the same caution by ear. Their "low interval limits" keep 2nds and 3rds out of the bottom of the range.

{hearing research} Roughness is one part of what listeners call dissonance. How well the notes fit one series is another ([[ch03]]), and what the listener is used to is a third.

:::

## Smooth, and why

So here is the rule for two notes. They sound smooth when their harmonics either land together or keep well clear of each other. They sound rough when many harmonics nearly meet.

The simple intervals, the octave, the 5th and the major 3rd among them, are the ones where harmonics land together. That is all "simple" means.

And the half step is the roughest interval inside the octave. Slide the figure to the fret above the A: every harmonic of one note sits a half step from its partner in the other. Nothing meets, and everything is close.

That is why this chapter's A is high on the neck. On the lowest strings the ear's rough zone is wider: a whole step, even a 3rd, falls inside it, and the half step no longer stands out.

:::intermediate Sharp and mild {#sharp-and-mild} | Do a half step and a whole step clash in the same way?

{practice} No. The composer Vincent Persichetti, in a harmony book of 1961, sorted the dissonances by ear into two kinds, and the names have stuck in jazz and arranging teaching.

| Kind | Intervals | Above A |
|---|---|---|
| **sharp** | the half step and the major 7th | B♭ and G♯ |
| **mild** | the whole step and the minor 7th | B and G |

Each row is one pair of notes turned over ([[kb:intervalInversion|inversion of an interval]]). Put the A above the B♭ instead of below it, and the half step has become a major 7th. Do the same with A and B, and the whole step has become a minor 7th.

The tritone is in neither row. It is counted a dissonance, but neither sharp nor mild: Persichetti calls it ambiguous.

Slide the figure to each of the four and play it.

{practice} Styles lean on the difference. A mild dissonance can sit in a chord for a whole bar: the G in A7 is a minor 7th above the root. A sharp one is the hardest clash two notes can make, and each style decides how long it may stay.

:::

## Worked example

The figure's A, 440 swings a second, and a pure E above it, harmonic by harmonic. The E's row is the A's row times one and a half.

| Harmonic | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| A, swings a second | 440 | 880 | **1320** | 1760 | 2200 | **2640** | 3080 | 3520 | **3960** |
| E, swings a second | 660 | **1320** | 1980 | **2640** | 3300 | **3960** | | | |

Every second harmonic of the E is every third harmonic of the A.

## Now on your guitar

Tune with a tuner first. You will set a chime against a fretted note, twice.

1. **Almost still.** Sound the A string's chime over the 7th fret: an E. While it rings, pluck the open high E string. The two are all but the same pitch. Listen for one slow swell every two or three seconds.
2. **A clear wobble.** Sound the A string's chime just short of the 4th fret: a C♯. While it rings, play the high E string at the 9th fret, the same C♯. Now the pair wobbles four or five times a second.

The A string is telling you where it thinks its major 3rd is. The fret is disagreeing, by the amount you just heard.

## What this changes

Beats are how you tune: two strings agree when the beat between them stops. Roughness is why a half step stings, and why a 3rd on the two lowest strings growls when the same 3rd high on the neck is sweet.

Every "rub" later in this book is this chapter again.

::show map key=C chord=C
  > Opens the map on a C chord. The level edge from C to G is a 5th, the interval you just heard go still. The slanted edge from C to E is a major 3rd.

## Next: many strings, one note

Not rubbing is half of what it means for notes to agree. The other half is stranger. Some notes agree so well that your ear stops hearing them as separate notes at all.

## Try it

- **Ear** Play the two halves of "Hear a pure major 3rd, then the same 3rd on the frets" with your eyes shut. Which one beats?
- **Ear** Count the beats of the fretted 3rd for ten seconds. How many hertz apart are the two harmonics? (About 10.) *(Intermediate)*
- **Ear** In "Hear two plain tones drawn slowly apart", say where the rub is worst and where it has gone. *(Advanced)*
- **Neck** Tune your high E string to the A string's 7th-fret chime by ear alone: turn the peg until the swell stops.
- **Neck** Play F and A on the two lowest strings (1st fret and open). Then play the same two notes on the top two strings (6th fret and 5th fret). Which pair growls? (The low one.) *(Intermediate)*
- **Neck** Play the open A string against the low E string at the 6th fret, a half step. Then against its 7th fret, a whole step. Down here, does one rub more than the other? (Hardly: in the chapter's model the two are level, the whole step a little ahead.) *(Intermediate)*
- **Neck** Play A with B♭ above it, then A with B: the B string's 10th fret against the top string's 6th fret, then its 7th. Which is the sharp dissonance, and which the mild? (The half step is sharp; the whole step is mild.) *(Intermediate)*
- **Figure** On the two-notes figure, slide to the 4th and read which harmonics meet. (The upper note's 3 and the lower note's 4.)

## In short

{worked out} For two notes in a simple ratio, harmonics of one coincide with harmonics of the other; the simpler the ratio, the sooner and the more often. Two pitches a little apart beat as many times a second as their frequencies differ. In this chapter's roughness model, a whole step on the two lowest strings scores as high as a half step: the model's result, not a measurement.

{hearing research} Slow beats are heard as a swell and fast ones as roughness. Roughness depends on how close two pitches are within the ear's critical band, so for notes with harmonics the simple ratios are the smooth ones and, away from the lowest notes, the half step is the roughest. Roughness is one part of what listeners call dissonance, not all of it.

{practice} Which intervals a style treats as consonant or dissonant, and what it does with a rough one, is the style's choice.

<!-- sources (checked 2026-12-15):
- Helmholtz, On the Sensations of Tone (1863, date checked for Chapter 1): dissonance as the roughness of beating partials. Ellis's translation, ch. VIII, https://www.saltire.com/helmholtz/dev/Chapter8.html ("The most penetrating roughness arises even in the upper parts of the scale from beats of 30 to 40 in a second"). His figure for the rate is not printed.
- R. Plomp and W. J. M. Levelt, "Tonal consonance and critical bandwidth", JASA 38, 548-560 (1965). Abstract, https://www.mpi.nl/publications/item66382/tonal-consonance-and-critical-bandwidth : "Simple-tone intervals are evaluated as consonant for frequency differences exceeding this bandwidth"; "the most dissonant intervals correspond with frequency differences of about a quarter of this bandwidth".
- Critical band about 100 Hz below 500 Hz, wider above: https://community.sw.siemens.com/articles/en_US/Knowledge/critical-bands-in-human-hearing (citing Zwicker and Fastl, Psychoacoustics).
- 3rds as imperfect consonances in medieval theory; the 4th above the bass as a dissonance: https://en.wikipedia.org/wiki/Consonance_and_dissonance , https://en.wikipedia.org/wiki/Perfect_fourth
-->
<!-- the musician's review, 2026-12-15 (roughness against what is taught). Recomputed that day with tuning.ts `roughness` (12-TET, 6 harmonics, strengths 1/k; lower note, then m2 M2 ... M7):
  E2 .475 .552 .526 .492 .445 .444 .325 .375 .328 .322 .267 | A2 .443 .490 .447 .404 .346 .350 .227 .291 .246 .253 .221 | C3 .435 .456 .402 .354 .290 .299 .177 .249 .205 .219 .203
  E3 .429 .412 .344 .292 .223 .240 .122 .202 .160 .181 .186 | A3 .424 .356 .275 .224 .155 .184 .075 .159 .117 .142 .172 | C4 .420 .323 .237 .189 .123 .158 .056 .141 .098 .123 .164 | A4 .394 .224 .145 .118 .065 .112 .029 .106 .062 .078 .142
- "the half step is the roughest of the twelve; only on the lowest strings does a whole step rub as much": the half step leads from E3 up; at C3 the two are level (.435, .456); at A2 and E2 the whole step leads by 10 to 16% (with 10 harmonics the two are level from E2 to C3). The curve's highest point: 226¢ at E2, 193¢ at A2, 161¢ at C3, 127¢ at E3, 101¢ at A3, 90¢ at C4, 67¢ at A4.
- "about half the half step's" (major 7th / half step): strengths 1/k: 0.47 at C3, 0.39 at C4; equal strengths: 0.55, 0.52; 0.88^k: 0.53, 0.49. Recompute if the model changes.
- F45, 2026-12-15: the figure two-notes moved from the open A (110 Hz) to A4 (440 Hz, the top string's 5th fret; in the story the B string's 10th fret, so that E5 and B♭4 can be played over it on the top string, frets 12 and 6). Why A4 and not A3: at 440 Hz the half step is the roughest of the twelve at every setting of the figure (fretted, lower note first, m2 then M2: 1 harmonic .181 .129; 2: .263 .165; 4: .345 .191; 6: .394 .224; 9 against 8, as the figure plays: .448 .281; pure 16/15 and 9/8, 6 harmonics: .373 .220). At 220 Hz it leads with six harmonics (.424 .356) but with one harmonic each the whole step leads (.162 .176), so "One harmonic each" would have contradicted the text. At 110 Hz, 9 against 8: .549 .570. The Try-it exercise on the two lowest strings (A2 with B♭2, then B2) rests on .443 .490 (6 harmonics) and .549 .570 (9 against 8): "level, the whole step a little ahead".
- "Sharp and mild" (Intermediate) and the Advanced comparison: on middle C, fretted, 6 harmonics: m2 .420, M2 .323, m7 .123, M7 .164; M2 / M7 = 1.97 ("twice"). The tritone "neither sharp nor mild": Persichetti calls it ambiguous (from the reviewer's knowledge, as below; printed with his name since review RR3B, 2026-12-15).
- The textbook sorting (perfect and imperfect consonances; 2nds, 7ths and the tritone dissonant; the 4th dissonant above the bass) is the common-practice one (Kostka and Payne, Tonal Harmony; Aldwell and Schachter, Harmony and Voice Leading). "Sharp" (minor 2nd, major 7th) and "mild" (major 2nd, minor 7th) dissonances are Persichetti's terms (Twentieth-Century Harmony, 1961, ch. 1), who calls the tritone ambiguous. None of these was opened today: written from the reviewer's knowledge. -->
<!-- checked 2026-12-15 (review RR3B, confirmed from the reviewer's knowledge; no source opened): "Early medieval theory counted only the octave, the 5th and the 4th as consonances" (the Pythagorean consonances, as in Boethius; 3rds as imperfect consonances from the 13th century, e.g. Johannes de Garlandia; 6ths later): from the reviewer's knowledge, to be checked against a history of theory before it is taken as checked. -->
<!-- checked 2026-12-15 (review RR3B, confirmed from the reviewer's knowledge; neither paper opened): "Roughness is one part of what listeners call dissonance ... fit to one series ... what the listener is used to": McDermott, Lehr and Oxenham, "Individual differences reveal the basis of consonance", Current Biology 20 (2010), 1035-1041 (preference for consonance goes with preference for harmonic spectra, not with dislike of beating); Harrison and Pearce, "Simultaneous consonance in music perception and composition", Psychological Review 127 (2020), 216-244 (interference, harmonicity and familiarity together). Cited from memory; open both before a name or a finding is printed. The text names neither. -->
<!-- checked 2026-12-15 (review RR3B), in part: the program on the author's page (https://sethares.engr.wisc.edu/comprog.html, opened that day) has Dstar=0.24, S1=0.0207, S2=18.96, A1=-3.51, A2=-5.75, C1=5 and weights a pair by a=min(...), the smaller strength. The 1993 paper was not opened; Zahid (2026-12-15): the paper and the later book differ on the weighting (the paper: the product). So every statement that turns on the weighting (the whole step against the half step low down, the tritone against the half step) is printed as this model's output, {worked out}, never as hearing research. With the product, same constants, 6 harmonics, m2 M2 TT: E2 .242 .310 .293, A2 .233 .289 .224, E3 .242 .263 .139, A3 .252 .240 .096. The older note: Sethares's constants. As far as the reviewer knows, the paper (Sethares, "Local consonance and the relationship between timbre and scale", JASA 94 (1993), 1218-1228) prints d(x) = e^(-3.5x) - e^(-5.75x), d* = 0.24, s1 = 0.021, s2 = 19, which is what tuning.ts uses; the program in Tuning, Timbre, Spectrum, Scale (app. E, and the author's web page) has 3.51, 5.75, 0.24, 0.0207, 18.96 and a scale factor of 5. The two sets differ only in rounding (no dip or ranking in the text moves) and the factor only in units. Not known for certain: whether the paper weights a pair by the product of the two strengths and the book's program by the smaller (tuning.ts uses the smaller). Check against the source; guess nothing. -->
<!-- checked 2026-12-15 (review RR3B, confirmed from the reviewer's knowledge; no source opened): that above 500 Hz the critical band is "about a fifth of the center frequency" (Zwicker): only a search snippet was seen, so the text says "wider above" and prints no figure. -->
<!-- verify: that Plomp and Levelt themselves summed their curve over pairs of harmonics to get the curve for complex tones (their abstract says only that "some properties of consonant intervals consisting of complex tones are explained"); the text describes the sum without crediting it. -->
<!-- checked 2026-12-15 (review RR3B: recomputed, the caption's numbers hold; tests/bookReviewB.test.ts holds them): the constants of the roughness model behind the figure roughness-curve (docs/BOOK_FIGURES.md); the caption's description of the curve was computed with them on 2026-12-15 and must be recomputed if they change. -->
