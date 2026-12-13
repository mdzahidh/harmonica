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

## Next milestone: the level beyond the chord panel

Decided with Zahid on 2026-12-12: the switch is global, but so far only the chord panel follows it. Next:

- **Map:** what Beginner hides or simplifies (P/R/L badges and their letters, half-step badges, VL/TD layers,
  faded repeats' arrows, the legend's terms).
- **Neck dock:** Beginner without modes, interval rows or upper triads; Advanced with the chord scale and avoid notes.
- **Note panel** and the **Blues** view's panels: the same three levels.
- **Help cards and tips:** pick tips by level.
- **Knowledge base:** not yet (Zahid: "not the documentation yet").
