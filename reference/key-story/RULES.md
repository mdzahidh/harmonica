# Key Story view: rules (all paths relative to reference/key-story/)

An interactive tool built from two diagrams in Zahid's harmony notes: "The Major Scale as a Story" and "A Minor — the home that leans". Specification: `SPEC.md`. Theory: `harmony-physics-s3-s4.md`. Visual references: the two SVGs in `diagrams/`.

## Locked (do not change without Zahid's explicit OK)

- **Data:** `data/*.json` (in reference/key-story/) holds the ratios, families, castes, owners, pulls, worlds, exits and narrative text. Load it; do not retype it into code. Everything under `reference/` is read-only. If you think a fact in them is wrong, do not work around it silently: record it in `ERRATA.md` (see below) and tell Zahid.
- **Maths:** port `physics.mjs` into the project's core as pure TypeScript with no DOM. `node reference/key-story/check.mjs <compiled core .mjs>` must pass 100 % after every change to the core.
- **Colour code:** `data/theme.json`. Home = gold, engine = blue, away = teal, hidden parent = violet, bright sibling = green; a gold arrow marks the leading-tone resolution 7→1. Use it everywhere in this view. It does not replace the Tonnetz view's locked colour code (Parula, colour = tonal distance); the two views keep their own.
- **Landscape defaults:** 6 harmonic partials, rolloff 0.88, Sethares' constants (see `physics.mjs`).
- **Just intonation:** follow SPEC § "Just intonation: where one note has two tunings" (the D comma between views, E7's harmonic 7th, ♭VII).

## Free to change

- Layout, controls, typography, animation, audio synthesis (timbre, envelope), mobile, new views, and anything else that keeps the locked content intact.

## Structure

- Follow the project's existing stack and layout (core without DOM, views that read only what the core returns).
- Audio: Web Audio. Just intonation uses the data ratios × tonic frequency; 12-TET uses 2^(semitones/12).

## Zahid's preferences

- He is technical (maths, signal processing, graphics). Show the derivation, not just the claim: ratios, factors and cents on demand.
- He likes elegant, uncluttered design: one convention used everywhere, no redundant marks.
- Diagrams must encode real logic: arrows mean a real pull or resolution, colours mean a family.
- He converges by reacting to working prototypes, so show a running build early, then stop after each SPEC step.

## ERRATA.md (project root, outside reference/)

Anything in `reference/` that looks wrong, inconsistent or unclear goes here, one entry each. Zahid brings this file to Newton, who corrects the vault and sends a new reference/. Never edit reference/ instead.

```
### E<n> · <short title>  (status: open)
- File and place: <path> · <JSON key, line or section>
- What it says: <quote>
- Why it looks wrong: <the evidence: a computation, a contradiction with another file, a check result>
- Suggested fix: <what it should say>
- What you did meanwhile: <workaround in src/, or "nothing, blocked">
```
