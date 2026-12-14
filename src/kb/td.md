---
title: Tonal distance (TD)
summary: Tonal distance (TD) is this app's own measure of how far apart two notes or chords are, from the simplicity of the ratios between them: a model, not a standard unit.
group: The map
---

**Between two notes:** how simply they are related. Notes that sit low in one harmonic series sound close: C and G (a 5th), C and E (a major 3rd). A half step or a tritone is far, even though it is a short reach on the neck.

**Between two chords:** pair each note of the first chord with a note of the second and add up the tonal distances of the moves. TD takes the pairing that costs least, which need not be the pairing [[vl|VL]] takes (the fewest frets). A low TD sounds like a gentle shift; a high TD sounds like stepping into another world.

## The math

**Notes.** Write the interval as a ratio p/q in lowest terms. Remove every factor of 2 from p and from q (octaves are free); the larger odd number left is the odd limit, and t = log₂ of it. It counts how many octaves you climb one shared harmonic series before both notes appear.

- perfect 5th 3/2: odd parts 3 and 1 → log₂3 = 1.58
- major 3rd 5/4: 5 and 1 → log₂5 = 2.32
- minor 3rd 6/5: 3 and 5 → the larger is 5 → 2.32
- half step 16/15: 1 and 15 → log₂15 = 3.91

**Chords.** Each triad is a rigid triangle on the lattice. TD(X, Y) = the smallest Σᵢ t(xᵢ, yσ(i)) over the pairings σ (and over the copies of Y that differ by a comma, so the notes spell themselves).

- C → G: the cheapest pairing holds G and moves C up a whole step to D (9/8: log₂9 = 3.17) and E up a 5th to B (1.58): 3.17 + 1.58 = 4.75. Moving all three voices up a 5th costs the same; the app keeps the pairing that holds a note. VL’s pairing, C → B and E → D, would cost log₂15 + log₂9 = 3.91 + 3.17 = 7.08.

On the guitar (12-TET) each move is priced at the expected t of the ratios its fret step could stand for (σ = 15¢). That is why G♯ and A♭, one fret, cost the same. This is TD₁₂: for C → G it is 4.77, against 4.75 pure.
