---
id: brB
title: Two rulers (the app's own)
part: "III · Moving between chords"
order: 16.5
question: The map colors every chord by how far it is from home. Far by what measure?
summary: This page is about the app's own model. The map has two rulers for the distance between two chords. VL counts the frets the notes move. TD₁₂ keeps the notes the chords share and adds up how simple the other links are, priced by the fret, where a note is one fret however the map spells it. They can disagree, and neither is a measurement of what a listener hears.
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

The app puts a number on each interval for how remote it is, and calls the number tonal distance. For a chord change it does three things:

1. A note the two chords share stays where it is, free.
2. Each other note is linked to a note of the new chord, and each link is priced by the frets between them (the list below).
3. Of all the ways to link them, the app keeps the cheapest.

The total is **TD₁₂**, read "T D twelve".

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

**Where the prices come from.** Each fret count stands for a pure interval, the one Part I heard there: 5 frets is the 4th, 4 : 3, within 2 cents. A pure interval's price is its odd limit, the higher of the two harmonics its notes are, octaves aside ([[ch05]]), counted in octaves (log₂): log₂ 3 = 1.58 for the 4th and the 5th, log₂ 5 = 2.32 for the 3rds, log₂ 9 = 3.17 for the whole step, log₂ 15 = 3.91 for the half step.

A fret lies near more than one pure interval, so its price is an average over those near it, the closest and simplest counting most. That is why the 4th costs 1.60, not 1.58, and why the tritone, with no simple interval near it, costs most. The math box below works it out.

Prices are shown to two places, and totals are added before rounding.

## One fret, one note {#one-fret}

TD₁₂ is measured on the frets, not on the map. The map is a window onto a grid of pure ratios that goes on forever, and on that grid the same note turns up in more than one place: the key of C has two D's, a comma apart ([[ch10]]). On the guitar both are one fret.

So TD₁₂ treats every D as the same D, as the neck does. Octaves count as the same note too. All that matters for a link is how many frets lie between its two notes.

{practice} Tonal distance is this app's own measure. It is a model, not a standard unit of music theory, and not a measurement of what listeners report.

## Where they disagree

::figure two-rulers key=C
  > A chord change from C, measured twice. On the left, the pairing that moves the fewest frets, and its total, VL. On the right, the shared notes held and the other notes linked at the least price by the frets, and the total, TD₁₂. Pick another chord and watch the two pairings part company.

| From C to | VL | TD₁₂ | How TD₁₂ links the notes |
|---|---|---|---|
| Am | 2 | 3.17 | G to A, a whole step; two held |
| Cm | 1 | 4.04 | E to E♭, a half step; two held |
| Em | 1 | 4.04 | C to B, a half step; two held |
| E | 2 | 4.74 | C to G♯ and G to B, a 3rd each; E held |
| A♭ | 2 | 4.74 | E to A♭ and G to E♭, a 3rd each; C held |
| F | 3 | 4.77 | E to A, a 4th; G to F, a whole step; C held |
| G | 3 | 4.77 | E to B, a 5th; C to D, a whole step; G held |
| Dm | 5 | 4.81 | C to F and E to A, 4ths; G to D, a 5th |
| Fm | 2 | 5.54 | E to A♭, a 3rd; G to F, a whole step; C held |
| B♭ | 6 | 7.23 | C to F, a 4th; E to D, a whole step; G to B♭, a minor 3rd |

Read two rows against each other.

**C to G.** Three frets for the hand. But the model holds G, moves one note a 5th and one a whole step, and prices the change at 4.77: near.

**C to D minor.** Five frets for the hand: no note is shared, and every note must move. But the model links C to F, E to A and G to D, three 4ths and 5ths at 1.60 each: 4.81. Near.

**C to F minor.** Two frets for the hand, and smooth. But the model will not link by the two half steps the hand plays (4.04 each); its cheapest links, a 3rd and a whole step, still come to 5.54. Far.

So a change can be easy for the hand and far in the model, or the other way round.

## Worked example

C to G, by both rulers.

1. **VL.** Hold G. Move C down one fret to B and E down two frets to D. Total: 3.
2. **TD₁₂.** Hold G. Move C up a whole step to D (3.17) and E up a 5th to B (1.60). Total: 4.77.
3. The two rulers have paired the notes differently. VL sent C to B, the nearest fret. TD₁₂ sent C to D and E to B: a whole step and a 5th cost less than a half step and a whole step.

:::intermediate How the map shows both {#color} | What do the colors and the dots mean?

Color the map by tonal distance and every chord is painted by its TD₁₂ from home: dark blue near, through green, to bright yellow far. The app sorts the numbers into three bands.

| Band | TD₁₂ from home |
|---|---|
| near | under 5.5 |
| far | 5.5 to 7.5 |
| remote | over 7.5 |

Small dots on a chord then show the other ruler, VL, whenever the change moves more than two frets. So one look gives you both.

Color it by voice-leading distance and it is the other way round: the color is VL, and the dots show the TD₁₂ band.

In C, by TD₁₂, every chord of the key is near: Am 3.17, Em 4.04, F and G 4.77, D minor and B° 4.81. D minor and B° share no note with C, but each links to it by 4ths and 5ths alone.

:::

:::intermediate Five groups of interval {#classes} | Why do a 5th and a 4th cost the same, and what is a TD₁₂ number made of?

Look again at the price list. The first three lines each name two intervals: an interval and its inversion, the same two notes with the other one on the bottom. The other lines hide a partner too: the whole step's is the minor 7th, the half step's the major 7th, and the tritone is its own.

{worked out} That is no accident. Turning an interval over swaps its two numbers and adds a 2 (3/2 becomes 4/3); the 2 is struck out, and the odd limit stays the same ([[kb:intervalInversion|inversion of an interval]]).

So the eleven intervals inside the octave fall into five groups: four by odd limit, and the tritone, which has no simple ratio near it.

| Odd limit | Intervals | Price | In the textbooks |
|---|---|---|---|
| 3 | 5th, 4th | 1.60 | perfect consonance |
| 5 | major 3rd, minor 6th; minor 3rd, major 6th | 2.37, 2.46 | imperfect consonance |
| 9 | whole step, minor 7th | 3.17 | mild dissonance |
| 15 | half step, major 7th | 4.04 | sharp dissonance |
| 25 or 45 | tritone | 5.24 | set apart |

{practice} Perfect and imperfect consonance are the harmony textbooks' terms; mild and sharp dissonance are Persichetti's (*Twentieth-Century Harmony*, 1961), who sets the tritone apart. Putting it last is this model's doing, not a textbook's or a listener's. In counterpoint and harmony a 4th above the bass is treated as a dissonance: a rule of style about the lowest voice, not about how simple the interval is.

A price is its group's odd limit counted in octaves: log₂ 3 = 1.58 for the 5th, smoothed by the frets to 1.60.

A held note is a link too: a unison, odd limit 1, price 0. So TD₁₂ divided by three is a triad change's average price per note: C to D minor, 4.81 ÷ 3 = 1.60, every note linked by a 4th or a 5th; C to E minor, 4.04 ÷ 3 = 1.35, two unisons and a half step.

It prices the interval between each note and the note it is linked to: not a path a hand takes, and not how either chord sounds.

:::

:::math The groups, derived | Why does inversion keep the odd limit, and what does 2 to the power of a price mean?

**Inversion.** An interval p/q, inverted, is 2q/p. Its odd parts are those of p and q, swapped, so the larger is unchanged. Each group holds whole inversion pairs, and the tritone, its own inversion, is the mirror between them: fret f and fret 12 − f share a price. The inversion pairs are set theory's six interval classes; the odd limit puts two of them, the 3rds-and-6ths pairs, together.

**The antilog.** A fret's price is a weighted mean of t = log₂(odd limit) over the pure ratios near it, so 2 to the price is their weighted geometric mean, an effective odd limit. The group comes back, nearly: 3.04 for 5 frets, 5.17 for 4, 5.48 for 3, 9.01 for 2, 16.4 for 1 (odd limit 15), and 37.7 for 6, between the 25 and 45 that lie near it.

**A change.** A sum of logs is the log of a product, so 2 to the power TD₁₂ is the product of the links' effective odd limits: C to G, 2^4.77 = 27.4 = 1 × 3.04 × 9.01. Divided by the number of notes, three for a triad, it is their geometric mean: 2^(4.77 ÷ 3) = 3.0.

So the sum is the total of the links' ranks, and between triads, three links each, dividing by three only rescales it: every comparison and color is the same.

**Chords of different sizes.** A triad and a 7th chord cannot be linked one to one. The rule the model takes (not yet used by the app, which compares triads only): each note of the larger chord gets one partner in the smaller, a shared note is its own partner, and every note of the smaller chord is used, so a note may double. The least sum is the distance; between equal sizes it is TD₁₂ as above, and it is symmetric. Only the doubling is borrowed from four-part writing, where a complete V7 resolves to a tonic with a tripled root; the routes are the model's own. C to C7: C, E and G held, G to B♭, 2.46. G to C: 4.77. G7 to C: G held, B to E, D to G, F to C, 4.81, where a hand sends F to E and B to C.

Holding shared notes is a stipulation here too, and the prices' quirk shows again: a major 3rd and a 5th (2.37 + 1.60 = 3.97) cost less than a half step (4.04). So an added note can open a cheaper route. C7 to C minor: B♭ takes E♭ by a 4th and frees E to double C by a 3rd, 3.97 against 4.04 for C to C minor. That is rare and small: of the dominant, major and minor 7th chords against triads lacking the 7th, one pair in eighteen comes out nearer than its triad, by at most 0.41 (C minor 7th to B, 7.20 against 7.61). A mean per move falls in two pairs out of three, and in most of them (384 of the 648) the total did not fall at all: the added note's own cheap link spread the same cost over more moves. So G7 to C would come out nearer than G to C only because the added F links by a cheap 5th. The mean reads what kind of moves a change makes; the sum, how far it goes.

Across sizes it is not a distance in the strict sense: the triangle rule can fail. C to Gmaj7 is 7.95, but C to G to Gmaj7 is 6.38. Between major and minor triads it never does.


:::

:::advanced Where the model parts from the textbooks | Why does this model put E major as near to C as G?

By TD₁₂, E and A♭ are 4.74 from C, and F and G are 4.77.

One standard kind of account agrees: the kind that counts how far the voices move. By voice leading, E major is 2 frets from C and G is 3 (the VL column above), and neo-Riemannian theory ([[ch14]]) treats C, E and A♭ as close for that reason: each is two flips from the next.

The accounts that deal in keys say the opposite. On the circle of fifths G is one step from C and E is four. G is the key's V. The key of G shares six of C's seven notes, and the key of E shares three. By those, G is one of C's nearest relatives and E is a visitor from outside.

What is the model's own is its reason. To get from C to E, it sends C to G♯ and G to B. Each is a 3rd, and a 3rd is cheap. A hand would never play it that way: it would move C down one fret to B.

So read TD₁₂ for what it is. It asks one question: how simple are the intervals between the notes of these two chords, at best? It does not know about keys, and it does not listen.

By this ruler G7 to C is as near as G to C, and no nearer: the added F has a simple link of its own, a 5th to C. What makes V7 to I the stronger cadence is something this ruler does not measure: the tension of the tritone B–F and its release by two half steps onto C–E ([[ch11]]).

{worked out} Tuned to G's harmonics 4 : 5 : 6 : 7, G7 is harmonics 12 : 15 : 18 : 21 of C, since G is C's harmonic 3. The G chord alone is already there, at 12 : 15 : 18; the 7th adds one more of C's harmonics, the remote 21, which the fret misses by 31¢.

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

**The price of a fret.** A fret cannot tell G♯ from A♭, so a link of k frets is priced at p(k), an average of t over the pure ratios 3ᵃ·5ᵇ (|a| ≤ 6, |b| ≤ 3, folded into one octave):

p(k) = Σ wᵢ·tᵢ / Σ wᵢ, with wᵢ = exp(−dᵢ² / 2σ²) · 2^(−2tᵢ)

Here dᵢ is ratio i's distance in cents from 100·k, measured round the octave, and σ = 15¢. The bell curve keeps the ratios that lie close to the fret; the factor 2^(−2t) favors the simple ones. Three frets, worked:

- 5 frets: 4/3 lies at 498.0¢ and takes 99.5 % of the weight; 27/20 (519.6¢, t = 4.75) takes nearly all the rest. p(5) = 1.60.
- 2 frets: 9/8 (203.9¢) and 10/9 (182.4¢) share it, 66 % to 34 %. Both have t = 3.17, so p(2) = 3.17.
- 6 frets: no simple ratio lies near. 45/32 and 64/45 (t = 5.49) take 34 % each, 25/18 and 36/25 (t = 4.64) 16 % each. p(6) = 5.24.

These averages are the prices in the list above.

**Two chords, on the frets (TD₁₂).** Let S be the notes the chords X and Y share. Then

TD₁₂(X, Y) = the least Σ p(frets from x up to π(x)), over the ways π of linking each note x of X outside S to its own note of Y outside S.

C to G: G held, 3.17 + 1.60 = 4.77.

So TD₁₂ depends on the two chords' notes alone, as the frets name them, and never on where the map draws them.

Holding the shared notes is a rule, not a result. The prices do not obey the triangle rule of a true distance: up 4 frets and then 7 (2.37 + 1.60 = 3.97) costs less than one fret down (4.04). Free to choose, the model would take C to E minor as C to E and E to B, letting the shared E go, instead of C to B with E and G held.

They part where a fret can stand for a simpler ratio than the spelling: C to E is 6.97 pure, because C to G♯ is 25/16 (log₂25 = 4.64), and 4.74 on the frets, where 8 frets is priced with 8/5 in view.

:::

:::math Two D's on the map, one on the frets | Why is C to D minor 7.92 pure but 4.81 on the frets?

On the frets: C to F, E to A and G to D, three links at 1.60, 4.81 in all.

On the map D minor is a pure chord, 10 : 12 : 15. Make C to F and E to A pure 4ths, and its D is 10/9, the lower D of [[ch10]]. From G, at 3/2, that D is 40/27, a comma short of a 5th: odd limit 27, t = 4.75. So that pairing costs 1.58 + 1.58 + 4.75 = 7.92.

Sending C to F by a 4th and E to D and G to A by whole steps costs 1.58 + 3.17 + 3.17 = 7.92 as well. Pure, the two tie.

On the frets there is one D, and G to it is 7 frets: the comma is gone, and the 4ths-and-5ths links cost 4.81. The whole steps cost 7.95, so TD₁₂ is 4.81. (Until December 2026 the app priced on the frets the pairing that pure TD happened to find first, and gave 7.95.)

C to F minor is the same story. Pure, E to A♭ against a pure F minor is 32/25 (odd limit 25, t = 4.64), not a 3rd, and the cheapest pairing is 7.81. On the frets E to A♭ is 4 frets, priced as the 3rd it sounds (2.37): with C held and G to F (3.17), 5.54.

:::

## What this changes

The colors on the map become readable. Blue means: by this app's model, simple intervals lead there from home, and the nearer the chord, the darker the blue. It does not mean "sounds good", and bright yellow does not mean "sounds bad".

Use the two rulers as two questions to ask of any change. How far does my hand go? And how closely related are the notes I am moving between?

::show map key=C chord=Fm
  > Opens the map in the key of C with F minor picked: two frets from home by VL, and far by TD₁₂. Color the map by tonal distance, then by voice-leading distance, and watch F minor change color.

## Next: the neck

That is the map. The next part goes back to the instrument. The key has seven notes, and the neck has well over a hundred places to put a finger. How do you see the one in the other?

## Try it

- **Figure** In the two-rulers figure, pick G and then F minor. Which is nearer by VL? Which by TD₁₂? (F minor; G.)
- **Figure** Find a chord outside the key that is 2 by VL and under 5.5 by TD₁₂. (E or A♭.) *(Intermediate)*
- **Map** Color the map by tonal distance, then by voice-leading distance. Name one chord that changes from a dark color to a light one, or back.
- **Map** Two chords of the key share no note with C. Which, and how near are they by TD₁₂? (D minor and B°, both 4.81: each links to C by 4ths and 5ths alone.) *(Advanced)*

## In short

{worked out} VL adds up frets moved. TD₁₂ holds the shared notes and links the rest at the least price, low for 5ths and 3rds and high for half steps and the tritone, on the frets, where a note is one fret however the map spells it. From C: G is 3 by VL and 4.77 by TD₁₂; D minor is 5 by VL and 4.81 by TD₁₂; F minor is 2 by VL and 5.54 by TD₁₂. The two rulers may pair the notes differently.

{hearing research} None. Tonal distance is not a measurement of what listeners hear.

{practice} Both rulers are this app's own. The idea of ranking ratios by their odd numbers is Harry Partch's; the standard accounts of chord relations (shared notes, the circle of fifths, function) are in Chapters 9 to 16, and they do not always agree with TD₁₂.

<!-- sources (checked 2026-12-15):
- "The term [limit] was devised by Harry Partch": https://en.wikipedia.org/wiki/Limit_(music) (reached as Odd_limit). The year 1949 for Genesis of a Music is the app's `td` article's, checked there.
- Persichetti, *Twentieth-Century Harmony* (1961), chapter 1: perfect and imperfect consonances, mild dissonances (major 2nd, minor 7th) and sharp ones (minor 2nd, major 7th), the tritone set apart. Cited from memory and from Fable's; not yet checked against the book's text.
<!-- verify: Persichetti's terms (mild/sharp dissonance, and his word for the tritone) against Twentieth-Century Harmony, ch. 1, before the professional review. -->
- Every number: computed from src/core/cd.ts (vl, td, td12, etdFret) for C against each chord named, after TD₁₂'s redefinition of 2026-12-16 (SPEC §4: shared notes held, the rest linked at the least fret price). tests/bookReviewD.test.ts holds the page's numbers to the core.
-->
