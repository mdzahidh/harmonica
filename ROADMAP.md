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

(Decided 2026-12-13: the Beginner neck keeps all five boxes.)

- **Neck, Advanced:** modes of melodic and harmonic minor; voicing names (drop 2, drop 3).
- **Knowledge base:** by level, when Zahid wants it.
- Check every level in Safari.

## Next: a full audit by the musician and teacher (the role in CLAUDE.md)

First pass done 2026-12-13: the findings are in `AUDIT-2026-12-13.md`, to fix together with Zahid.

A thorough pass over the whole app and the knowledge base, as a musician, guitarist and teacher at every level.
Prompted by the fixes of 2026-12-13 (cadence names read with the wrong home, V7 of a diminished chord, a fourth
"subtonic" function), which had shipped unnoticed. Findings are listed first and agreed with Zahid before fixing.

- **Theory:** every name, numeral, function, cadence and move term in the panels and tables (`transitions.ts`,
  `resolutions.ts`, `notes.ts`, `chordText.ts`, `chordScale.ts`, the blues tables), checked in major and minor
  keys, on every key chord and the common outside ones; spelling (enharmonics, double accidentals).
- **Guitar:** chord shapes, fingerings, the CAGED boxes and their numbering, triads and inversions, avoid notes,
  bends, the blues neck; are they how players actually play and teach them?
- **Teaching, by level:** what each of Beginner, Intermediate and Advanced sees; whether each level is a true
  superset, whether Beginner wording is plain and still right, and what is missing or would only confuse.
- **Knowledge base:** every article in `src/kb/` for correctness, standard terms (and the book's), level, and
  consistency with what the app shows; dead or missing links.
- **Consistency:** one convention everywhere (numerals, "V7 of V" vs "V7/V", colors, edge code, the 1 ♭3 4 5 ♭7
  degree numbering), and the same thing named the same way in the map, panels, neck and KB.
- **Method:** sweep the app in the browser per key and level (as the checks this session did), read every table
  and article, and record each finding with the evidence and the proposed fix. Book or reference issues go to
  `ERRATA.md`, not here.

