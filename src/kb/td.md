---
title: Tonal distance on the frets (TD₁₂)
summary: Tonal distance on the frets, TD₁₂, is this app's own measure of how far apart two chords are on the guitar: the notes they share stay put, each other note is linked to one in the new chord by the simplest interval the frets allow, and the prices add up, a note being one fret however the map draws it.
group: The map
---

TD is this app's own measure. For two notes it is log₂ of the interval's odd limit, a notion from Harry Partch; for two chords it adds that up over the voices. It is a model, not a standard unit.

**The figure on screen is TD₁₂**, the same measure on the frets. On the guitar a note is one fret: the map may draw a note in more than one place (C major's two D's, a comma apart), and G♯ and A♭ are one fret, but on the neck each is one note. So TD₁₂ holds the notes two chords share, links the others at the least total price, and prices each link by its fret step, not by one pure ratio. Mostly the two agree closely (C → G: 4.75 pure, 4.77 on the frets). Where a fret step can stand for a simpler ratio than the spelling says, they part: C → E is TD 6.97 but TD₁₂ 4.74, because C → G♯ is 25/16 as spelled (log₂25 = 4.64) while its fret step, 8 frets, is priced with the simpler 8/5 in view (2.37). In this article plain TD is the pure measure.

**Between two notes:** how simple the ratio between them is. Notes that sit low in one harmonic series have a small TD: C and G (a 5th), C and E (a major 3rd). A half step or a tritone has a large TD, even though it is a short reach on the neck.

**Between two chords:** pair each note of the first chord with a note of the second and add up the tonal distances of the moves. TD takes the pairing that costs least, which need not be the pairing [[vl|VL]] takes (the fewest half steps).

**Where it comes from.** Harry Partch (*Genesis of a Music*, 1949) grouped ratios by the largest odd number in them (his limits) and held that smaller numbers make the simpler interval; the odd limit of a single interval, as a number, is later usage built on that. Taking its logarithm, summing it over the voices of two chords, and averaging it over the pure ratios near a fret (TD₁₂), are this app's own. TD is not voice-leading distance (that is [[vl|VL]]), not a count of P, L, R steps, and not a measure of what listeners report.

## The math

**Notes.** Write the interval as a ratio p/q in lowest terms. Remove every factor of 2 from p and from q (octaves are free); the larger odd number left is the odd limit, and t = log₂ of it. It counts how many octaves you climb one shared harmonic series before both notes appear.

- perfect 5th 3/2: odd parts 3 and 1 → log₂3 = 1.58
- major 3rd 5/4: 5 and 1 → log₂5 = 2.32
- minor 3rd 6/5: 3 and 5 → the larger is 5 → 2.32
- half step 16/15: 1 and 15 → log₂15 = 3.91

**Chords.** Each triad is a rigid triangle on the lattice. TD(X, Y) = the smallest Σᵢ t(xᵢ, yσ(i)) over the pairings σ (and over the copies of Y that differ by a comma, so the notes spell themselves).

- C → G: the cheapest pairing holds G and moves C up a whole step to D (9/8: log₂9 = 3.17) and E up a 5th to B (1.58): 3.17 + 1.58 = 4.75. Moving all three voices up a 5th costs the same; the app keeps the pairing that holds a note. VL’s pairing, C → B and E → D, would cost log₂15 + log₂9 = 3.91 + 3.17 = 7.08.

**TD₁₂.** On the guitar (12-TET) each link is priced at the expected t of the ratios its fret step could stand for (σ = 15¢). That is why G♯ and A♭, one fret, cost the same. The shared notes are held, and the rest are linked at the least total price, so TD₁₂ depends on the two chords' notes alone. For C → G it is 4.77, against 4.75 pure; for C → Dm it is 4.81 (three 4ths and 5ths), against 7.92 pure, where the D a 5th above G and the D under F and A are two points a comma apart.
