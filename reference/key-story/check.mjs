// node reference/key-story/check.mjs [path/to/core.mjs]   (run from the project root)
// Checks that the data files are self-consistent and that the physics claims in them hold.
// With an argument, also checks the app's core module (must export the same functions as reference/physics.mjs).
import { readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join, resolve } from "node:path";
import * as REF from "./physics.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const major = JSON.parse(readFileSync(join(root, "data/major.json")));
const minor = JSON.parse(readFileSync(join(root, "data/minor.json")));
const P = process.argv[2] ? await import(pathToFileURL(resolve(process.argv[2]))) : REF;

let ok = 0, bad = 0;
const t = (cond, msg) => { if (cond) ok++; else { bad++; console.log("FAIL", msg); } };
const near = (a, b, tol) => Math.abs(a - b) <= tol;

// 1. Every ratio sits in [1,2), is 5-limit, and is within 25 cents of its 12-TET pitch class.
for (const key of [major, minor]) for (const n of key.notes) {
  const r = P.ratio(n.ratio), semis = (n.pc - key.tonicPc + 12) % 12;
  t(r >= 1 && r < 2, `${key.id} ${n.name} ratio in [1,2)`);
  t(P.factor235(n.ratio) !== null, `${key.id} ${n.name} is 5-limit`);
  t(near(P.cents(r), semis * 100, 25), `${key.id} ${n.name} ${P.cents(r).toFixed(1)}c vs ET ${semis * 100}`);
}

// 2. Denominator rule (§3.4). Major: overtone family <=> q power of 2. Minor: A's own notes <=> q power of 2.
for (const n of major.notes) t(P.inRootSeries(n.ratio) === (n.series !== "undertone"), `major ${n.name} denominator rule`);
for (const n of minor.notes) t(P.inRootSeries(n.ratio) === (n.owner === "A"), `minor ${n.name} denominator rule`);
t(major.notes.filter((n) => P.inRootSeries(n.ratio)).length === 5, "C owns 5 of 7");
t(minor.notes.filter((n) => P.inRootSeries(n.ratio)).length === 3, "A owns 3 of 7");

// 3. The major scale is three interlocking major triads.
const names = new Set(major.notes.map((n) => n.name));
const union = new Set(major.chords.flatMap((c) => c.notes));
t(names.size === union.size && [...names].every((x) => union.has(x)), "I ∪ IV ∪ V = the scale");
for (const n of major.notes) for (const c of n.homeChords)
  t(major.chords.find((k) => k.id === c).notes.includes(n.name), `${n.name} lives in ${c}`);

// 4. Dynasty: each step is ×3/2 octave-folded, from F to B.
const byName = Object.fromEntries(major.notes.map((n) => [n.name, n]));
const d = major.dynasty.order;
for (let i = 0; i + 1 < d.length; i++)
  t((byName[d[i + 1]].pc - byName[d[i]].pc + 12) % 12 === 7, `dynasty ${d[i]}→${d[i + 1]} is a fifth`);
t(near(P.cents(81 / 64) - P.cents(5 / 4), 21.506, 0.01), "syntonic comma 21.5 cents");

// 5. Pulls: the semitone figure matches pitch classes; the strongest pulls are semitones.
for (const p of major.pulls) {
  const diff = ((byName[p.to].pc - byName[p.from].pc) % 12 + 18) % 12 - 6;
  t(diff === p.semitones, `pull ${p.label}`);
  if (p.strength === "strongest") t(Math.abs(p.semitones) === 1, `${p.label} is a semitone`);
}

// 6. Minor: 10:12:15, virtual root F1 = 44 Hz for A440; major 4:5:6 points at its own root.
t(near(P.virtualRootRatio(minor.rootlessFmaj7.ratios) * 440, 44, 1e-9), "Am virtual root = 44 Hz");
t(near(P.virtualRootRatio([4, 5, 6]), 1 / 4, 1e-12), "major triad virtual root = own root, 2 octaves down");
const E7 = minor.worlds.find((w) => w.id === "V7");
t(JSON.stringify(E7.harmonics) === "[4,5,6,7]", "E7 = harmonics 4:5:6:7");
t(near(P.cents(7 / 4) - 1000, -31.17, 0.01), "7th harmonic is 31 cents flat of ET");
t(minor.harmonicMinor.note.ratio.join("/") === "15/8", "G♯ = 15/8 from A");

// 7. The landscape: with a 6-partial harmonic timbre (rolloff 0.88) the dissonance curve has local minima
//    at the simple ratios 6/5, 5/4, 4/3, 3/2, 5/3 and none near 9/8, 15/8, 8/5, 9/5 (the "slope" notes), in every
//    register from A2 to A4. (A minimum near 7/4 also shows at some registers only: not locked.)
for (const f0 of [110, 220, 261.63, 440]) {
  const mins = P.localMinima(P.landscape(f0, 1, { nPartials: 6, rolloff: 0.88 }));
  for (const r of [6 / 5, 5 / 4, 4 / 3, 3 / 2, 5 / 3])
    t(mins.some((c) => near(c, P.cents(r), 3)), `landscape @${f0} Hz: minimum at ${P.cents(r).toFixed(1)}c`);
  for (const r of [9 / 8, 15 / 8, 8 / 5, 9 / 5]) t(!mins.some((c) => near(c, P.cents(r), 25)), `landscape @${f0} Hz: no minimum within 25c of ${P.cents(r).toFixed(0)}c (slope)`);
}

// 8. Chord stacks built from the scale ratios (each note above the previous, octave-raised as needed).
const frac = (p, q) => { const g = P.gcd(p, q); return [p / g, q / g]; };
const mul = ([a, b], [c, d]) => frac(a * c, b * d);
const lt = ([a, b], [c, d]) => a * d < c * b;
function stack(scale, chordNotes) {
  const by = Object.fromEntries(scale.map((n) => [n.name, n.ratio]));
  const rs = [];
  for (const n of chordNotes) { let r = by[n]; while (rs.length && !lt(rs.at(-1), r)) r = mul(r, [2, 1]); rs.push(r); }
  const L = rs.reduce((l, [, q]) => (l * q) / P.gcd(l, q), 1);
  const ints = rs.map(([p, q]) => (p * L) / q), g = ints.reduce(P.gcd);
  return ints.map((x) => x / g).join(":");
}
for (const c of major.chords) t(stack(major.notes, c.notes) === "4:5:6", `major ${c.id} = 4:5:6`);
const ws = Object.fromEntries(minor.worlds.map((w) => [w.id, w]));
t(stack(minor.notes, ws.i.notes) === "10:12:15", "minor i = 10:12:15");
t(stack(minor.notes, ws.iv.notes) === "10:12:15", "minor iv = 10:12:15");
t(stack(minor.notes, ws.VI.notes) === "4:5:6", "minor VI = 4:5:6");
t(stack(minor.notes, ws.III.notes) === "4:5:6", "minor III = 4:5:6");
t(stack(minor.notes, ws.VII.notes) !== "4:5:6", "minor VII from scale ratios is NOT pure (comma-narrow fifth, see jiNote)");
const withGs = [...minor.notes, minor.harmonicMinor.note];
t(stack(withGs, ["E", "G♯", "B"]) === "4:5:6", "E major (with G♯) = 4:5:6");
t(stack(withGs, ws.V7.notes) !== "4:5:6:7", "E7 from scale ratios is NOT 4:5:6:7 (scale D is 16/9 above E, see jiNote)");
t(near(P.cents(16 / 9) - P.cents(7 / 4), 27.26, 0.01), "scale D vs harmonic 7th = 64/63 = 27.3 cents");

// 9. The comma between the two views: re-rooting on A keeps C, E, F, G, A, B but moves D.
//    Minor's D (4/3 from A, A = 5/3 from C) = 10/9 from C; major's D = 9/8. Gap 81/80.
const mByName = Object.fromEntries(minor.notes.map((n) => [n.name, n.ratio]));
const fromC = (name) => { let r = mul(mByName[name], [5, 3]); while (!lt(r, [2, 1])) r = mul(r, [1, 2]); return r.join("/"); };
for (const n of major.notes) {
  if (n.name === "D") t(fromC("D") === "10/9", "minor view's D = 10/9 from C (a syntonic comma below major's 9/8)");
  else t(fromC(n.name) === n.ratio.join("/"), `${n.name}: same just ratio in both views`);
}


// 10. The dynasty with the just ratios: every link is 3/2 except D → A = 40/27 (comma narrow; errata E7).
for (let i = 0; i + 1 < d.length; i++) {
  let r = mul(byName[d[i + 1]].ratio, [byName[d[i]].ratio[1], byName[d[i]].ratio[0]]);
  while (!lt(r, [2, 1])) r = mul(r, [1, 2]);
  while (lt(r, [1, 1])) r = mul(r, [2, 1]);
  t(r.join("/") === (d[i] === "D" ? "40/27" : "3/2"), `dynasty link ${d[i]}→${d[i + 1]} = ${r.join("/")}`);
}

// 11. Every arrow names a theme key; E rises to F (errata E1, E6, E9).
const theme = JSON.parse(readFileSync(join(root, "data/theme.json")));
for (const x of [...major.pulls, ...minor.exits]) t(x.arrow in theme.arrows, `arrow "${x.arrow}" is a theme key`);
const allText = JSON.stringify([major, minor]);
t(!/E falls to F/.test(allText), "no 'E falls to F' (E → F rises a semitone)");
t(((byName.F.pc - byName.E.pc + 12) % 12) === 1, "E → F is a rising semitone");

// 12. E7 tuned 4:5:6:7: the tritone G♯–D is 7:5 (582.5c); 21/8 from A is 29.2c flat of tempered D (errata E12, E13).
t(near(P.cents(7 / 5), 582.51, 0.01), "tritone 7:5 = 582.5c");
t(near(P.cents(21 / 16) - 500, -29.22, 0.01), "harmonic-7th D from A: -29.2c vs tempered D");

// 13. Every pull, exit and world is either a diagram item or an extension, never both (errata E18).
for (const x of [...major.pulls, ...minor.exits, ...minor.worlds])
  t((x.inDiagram === true) !== (x.extension === true), `${x.label ?? x.id}: exactly one of inDiagram / extension`);

// 14. Minor numerals follow the book (III, VI, VII, no flats); every chord has one role name (errata E16, E17).
for (const w of minor.worlds) t(!/[♭b]/.test(w.id) && !/♭(III|VI|VII)\b/.test(w.label), `minor world ${w.id}: book numerals`);
for (const c of [...major.chords, ...minor.worlds]) t(typeof c.role === "string" && c.role.length > 0, `${c.id} has a role`);

// 15. Key-free text names no notes: every *ByDegree field and every transition line (R1, R2).
const NOTE = /(?<![\w♭♯])[A-G][♯♭#b]?(?:maj|min|m|dim|aug|sus|°)?\d*(?![A-Za-z])/;
const byDeg = [];
(function walk(o) { if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) {
  if (/ByDegree$/.test(k)) byDeg.push(...(typeof v === "string" ? [v] : Object.entries(v).flat()));
  else walk(v); } })([major, minor]);
for (const s of byDeg) t(!NOTE.test(s), `key-free text names no note: "${s}"`);
const tr = JSON.parse(readFileSync(join(root, "data/transitions.json")));
const NUM = /^(sub)?(V7\/)?(♭|♯)?(I|II|III|IV|V|VI|VII|i|ii|iii|iv|v|vi|vii)(°7|°|7)?$/;
const numeral = (s) => { const m = s.match(/^(subV7|V7)\/(.+)$/); return m ? NUM.test(m[2]) && !/^(sub|V7\/)/.test(m[2]) : NUM.test(s); };
for (const x of tr.moves) {
  t(x.key === "major" || x.key === "minor", `move key ${x.key}`);
  t(numeral(x.from) && numeral(x.to), `valid numerals ${x.from} → ${x.to}`);
  t(x.kind === "in" || x.kind === "out", `move kind ${x.kind}`);
  t(!NOTE.test(x.line), `line names no note: "${x.line}"`);
}
t(!tr.moves.some((x) => x.key === "minor" && x.kind === "out" && x.from === "V" && x.to === "vii"), "minor: L of V is ♯vii, not vii");

console.log(`${ok}/${ok + bad} checks pass`);
process.exit(bad ? 1 : 0);
