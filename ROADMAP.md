# Roadmap

## Done: a learning level for the chord panel (2026-12-12)

A global Beginner / Intermediate / Advanced switch in the top bar (default Intermediate). For now it shapes only the
chord panel (`src/view/chordPanel.ts`). Each level is a superset of the one below; the sections never move:
what it is, its job in the key, where it goes, what leads here, smoothest moves, stands in for, color it, keys.
Beginner uses plain names with the Roman numeral in grey.

## Later: the ring view (shared notes)

Discussed with Zahid on 2026-12-12. Around any triad, the 23 others fall in three rings by shared notes: 3 share an
edge (2 notes: P, R, L), 9 a corner (1 note: the fifths F G Fm Gm, the chromatic mediants E A A♭ E♭, the slide
C♯m), and 11 share none (among them IV → V, the deceptive V → vi, the tritone sub, the backdoor ♭VII → I, the
hexatonic pole). Function and shared notes are different axes: V → I keeps one note, IV → V none.

- **Map:** when a chord is selected, tint its 3 edge and 9 corner neighbors (two strengths); the rest stays plain.
- **Panel:** each move row carries a small "2 / 1 / 0 shared" mark, so the rings can be read beside function.
- **Teaching:** a KB article on the rings, with the counting (3 notes × 6 triads, less overlaps = 12), and why a
  7th can move a pair inward (ii → V shares one note, ii7 → V7 two).

## Later: moves to review

Not in the app yet; to review with Zahid before adding (2026-12-12):

- **Italian and French sixths → V:** the German sixth's close variants (in C: A♭–C–F♯ and A♭–C–D–F♯).
- **Double plagal ♭VII → IV → I:** the rock cadence of two plagal steps (in C: B♭ → F → C).
- **Cadential 6/4:** I in second inversion over the bass's 5, resolving to V. Needs inversions, which the app does
  not model yet.

## Done: the level across the app (2026-12-13)

Decided with Zahid on 2026-12-12 (function coloring as Beginner's default: his OK; faded repeats as ghosts: OK; order
map, neck, note panel, Blues). A level hides controls; it never changes what the others are set to.

- **Map:** color by function (a fourth Color option, Beginner's default). Beginner: no VL/TD, faded repeats as blank
  ghosts, one name per note, no fret counts on a move's arrows, no half-step badges, a shorter legend, how-to tips and
  first articles only, the key's chords offered in the Chord box. Advanced: rare half-step badges, a note's pure
  ratio and cents on hover, the move's VL in its card.
- **Neck:** Beginner: the key's notes, names only, the chord's shape and fingers. Advanced: inversions named, avoid
  notes ringed (Key view only).
- **Note panel:** the home key first. Beginner: "the 4th note of A minor" and the key's chords that hold it.
  Advanced: its pure pitch where the notes do not already give it.
- **Blues:** Beginner: the minor pentatonic, three moves each way, ✓ / X, the top bends. Advanced: harmonic numbers,
  substitutes.
- A first visit's hint by the switch: "New to theory? Try Beginner."

## Later: levels, still to do

- **Neck, Beginner:** the plan said one box (the one nearest the nut); the five box buttons stay for now, so a
  beginner can still move along the neck. Review with Zahid.
- **Neck, Advanced:** modes of melodic and harmonic minor; voicing names (drop 2, drop 3).
- **Knowledge base:** by level, when Zahid wants it.
- Check every level in Safari.
