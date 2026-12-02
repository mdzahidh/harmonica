// ⓘ explanations. Each term leads with the intuition, then what it means to a musician, then the
// mathematics (collapsed), then a fact drawn from what is on screen: the home key or the chord selected.
import { NAMES, type Row } from '../core/cd';
import { blues, cycle, dominantOf, keysOf, pcOf, spellUp, triadName, type Triad } from './theory';
import { H, S } from './svg';
import { interpretation, movesIn, movesOut, movesToAnyKey } from './transitions';

export interface InfoContext {
  home: [number, '' | 'm'];
  homeName: string;          // "C" or "Am"
  keyName: string;           // "C major"
  rows: Row[];               // the home's whole neighborhood (all 24 triads and the key's diminished chord)
  sel: Triad | null;         // the chord selected on the map
  selRow: Row | null;
}
interface Entry { title: string; lead: string; musician: string; math: string; fact(c: InfoContext): string }

const triads = (c: InfoContext) => c.rows.filter(r => r.kind !== '°' && !r.home);
const list = (xs: string[]) => xs.length < 3 ? xs.join(' and ') : xs.slice(0, -1).join(', ') + ' and ' + xs[xs.length - 1];

export const INFO: Record<string, Entry> = {
  vl: {
    title: 'Voice-leading distance (VL)',
    lead: 'How far your fingers move.',
    musician: 'Between two notes: the number of frets between them, the short way round. C → B is 1 fret, not 11, and an octave counts as nothing.\nBetween two chords: send each note of the first chord to a note of the second and add up the frets, choosing the pairing that makes the total smallest. A held note costs 0. A total of 0–2 is smooth: one finger slides a fret or two and the rest stay put. A large VL means the whole hand jumps.',
    math: 'Notes. Number the notes in frets above C, 0–11. Then d(x, y) = min(|x − y| mod 12, 12 − |x − y| mod 12), from 0 (the same note) to 6 (a tritone).\n'
      + '• C → B: min(11, 1) = 1\n'
      + '• C → G: min(7, 5) = 5 (down a 4th is shorter than up a 5th)\n'
      + 'Chords. VL(X, Y) = the smallest Σᵢ d(xᵢ, yσ(i)) over the 3! = 6 ways σ to pair the notes.\n'
      + '• C → G = {0, 4, 7} → {7, 11, 2}: C → B 1, E → D 2, G held 0, so VL = 3.',
    fact: c => {
      const ts = triads(c), smooth = ts.filter(r => r.vl <= 2).sort((a, b) => a.vl - b.vl);
      const outside = smooth.filter(r => r.order > 0), far = ts.filter(r => r.order === 0).sort((a, b) => b.vl - a.vl)[0];
      return `From ${c.homeName}, ${smooth.length} chords are within 2 frets: ${list(smooth.map(r => r.chord))}.`
        + (outside.length && far ? ` Some are outside the key (${list(outside.slice(0, 3).map(r => r.chord))}), while ${far.chord} (${far.key}), inside it, is ${far.vl} frets away. Close for the hand is not the same as close in the key.` : '');
    },
  },
  td: {
    title: 'Tonal distance (TD)',
    lead: 'How far the harmony travels, by ear.',
    musician: 'Between two notes: how simply they are related. Notes that sit low in one harmonic series sound close: C and G (a 5th), C and E (a major 3rd). A half step or a tritone is far, even though it is a short reach on the neck.\nBetween two chords: pair the voices as for VL and price each moving note by its tonal distance instead of its frets. A low TD sounds like a gentle shift; a high TD sounds like stepping into another world.',
    math: 'Notes. Write the interval as a ratio p/q in lowest terms. Remove every factor of 2 from p and from q (octaves are free); the larger odd number left is the odd limit, and t = log₂ of it. It counts how many octaves you climb one shared harmonic series before both notes appear.\n'
      + '• perfect 5th 3/2: odd parts 3 and 1 → log₂3 = 1.58\n'
      + '• major 3rd 5/4: 5 and 1 → log₂5 = 2.32\n'
      + '• minor 3rd 6/5: 3 and 5 → the larger is 5 → 2.32\n'
      + '• half step 16/15: 1 and 15 → log₂15 = 3.91\n'
      + 'Chords. Each triad is a rigid triangle on the lattice. TD(X, Y) = the smallest Σᵢ t(xᵢ, yσ(i)) over the pairings σ (and over the copies of Y that differ by a comma, so the notes spell themselves).\n'
      + '• C → G: every voice moves up a 5th, 3 × 1.58 = 4.75.\n'
      + 'On the guitar (12-TET) each move is priced at the expected t of the ratios its fret step could stand for (σ = 15¢). That is why G♯ and A♭, one fret, cost the same.',
    fact: c => {
      const ts = triads(c), near = [...ts].sort((a, b) => a.td12 - b.td12)[0];
      const twist = ts.filter(r => r.vl <= 2).sort((a, b) => b.td12 - a.td12)[0];
      return `The chord nearest ${c.homeName} by ear is ${near.chord}${near.key ? ` (${near.key})` : ''}, TD ${near.td12.toFixed(2)}.`
        + (twist ? ` ${c.homeName} → ${twist.chord} moves only ${twist.vl} fret${twist.vl === 1 ? '' : 's'}, yet its TD is ${twist.td12.toFixed(2)}: easy for the hand, far for the ear.` : '');
    },
  },
  scale: {
    title: 'Scale boundary',
    lead: 'The chords of the key, all in one place, and its one tritone.',
    musician: 'Inside the outline are the key’s six major and minor chords: I ii iii IV V vi in a major key (C Dm Em F G Am in C), i III iv v VI VII in a natural minor key. Most songs in a key stay in here. A chord outside the outline is a borrowed or outside chord, and you hear it as color: with the boundary on, those step back a shade, and come forward again while you look at one (select it, or pick a move that uses it). The red band is the scale’s one tritone (B–F in C), two notes six frets apart that want to resolve, the lower up a half step and the upper down (B → C, F → E): the pull that makes V7 lead home.',
    math: 'The seven notes of a diatonic scale are one strip of the lattice: four notes on the line of fifths (F C G D in C) and three a major third above (A E B). Every major key has the same shape, slid along the line of fifths. The outline continues along the minor thirds B–D–F, which with D make the diminished triad vii°: the scale’s tritone, half an octave (600¢ in 12-TET), the only interval that is its own inversion.',
    fact: c => {
      const [r, k] = c.home, tonic = k ? NAMES[(r + 3) % 12] : NAMES[r];
      const up = spellUp(tonic, 4, 7), sharp = spellUp(tonic, 3, 6);
      const lt = spellUp(tonic, 6, 11), four = spellUp(tonic, 3, 5), v = spellUp(tonic, 4, 7), h = NAMES[r];
      const tt = !k ? `The tritone here is ${lt}–${four}; put ${v} under it and you get ${v}7, the engine of ${v}7 → ${tonic}. `
        : `${c.keyName} (natural minor) has its relative major’s tritone, ${lt}–${four}, in ii°; for a real pull home, minor keys raise the 7th: ${spellUp(h, 4, 7)}7 → ${c.homeName}. `;
      return tt + `Slide the outline one step right and you are in ${up} major${k ? ` (relative of ${NAMES[(r + 7) % 12]} minor)` : ''}: only one note changes, ${spellUp(tonic, 3, 5)} becomes ${sharp}. Neighboring keys on the circle of fifths are neighbors on the map.`;
    },
  },
  circle: {
    title: 'Circle of 5ths',
    lead: 'The map folded into the circle of fifths: the top three rows become one line, the line closes into a circle, and the rows above and below grow out of it as two more rings, with the chords between them.',
    musician: 'Each step clockwise on the middle ring is a fifth up (C → G → D …), one more sharp in the key signature. A key’s seven notes are seven neighbors on it, and its two ends (F and B in C) sit straight across from each other: the key’s tritone. Outside the circle are the major thirds, so the triangles there are the chords the map shows above its fifths row: a key’s six chords sit together at the top (outlined, with numerals), majors leaning on the fifths ring, minors between two thirds. Inside are the minor thirds and the parallel minor’s chords (in C: Cm, Fm, A♭, E♭ …). Crossing the fifths ring flips a chord between major and minor (G ↔ Gm). The key’s diminished chord (vii°, B D F) is the straight red fence on the right.',
    math: 'A note at lattice point (a, b) = 3ᵃ·5ᵇ is a + 4b steps along the line of fifths: a major third up is four fifths up, less octaves, in 12-TET (81/64 vs 5/4, the syntonic comma 81/80, 22¢). So the rows line up and notes a comma apart land on one spot. Twelve fifths come back to the start less the Pythagorean comma (3¹²/2¹⁹, 23.5¢): that closes the line into a circle, and A♯ meets B♭. For the three rings, rows +1, 0 and −1 each wrap once, a point on spoke a + b/2 (where it sits across the flat map), radii R_out = 1.6 R and R_in from 1/R_out + 1/R_in = 2·cos 15° / R, which makes every ↘↘ chain (a diminished triad, its ends a tritone) a straight line, as on the map.',
    fact: c => {
      const [r, k] = c.home, tonic = k ? NAMES[(r + 3) % 12] : NAMES[r];
      const arc = [spellUp(tonic, 3, 5), tonic, spellUp(tonic, 4, 7), spellUp(tonic, 1, 2), spellUp(tonic, 5, 9), spellUp(tonic, 2, 4), spellUp(tonic, 6, 11)];
      return `${c.keyName} is the arc ${arc.join(' ')}: a fifth below the tonic to five above. One step clockwise, ${spellUp(tonic, 4, 7)} major, keeps six of them and sharpens ${arc[0]}.`;
    },
  },
  color: {
    title: 'Color code',
    lead: 'Paints each chord by its quality, or by its distance from home.',
    musician: 'Major/minor tells the two triangles apart: major chords (▲) light red, minor chords (▼) light blue. Tonal and voice-leading paint by distance: dark blue is close to home and bright yellow is far. Color by tonal distance to see what is close to the ear, or by voice-leading distance to see what is close under the fingers. The dots then show the other distance, so both are always visible.',
    math: 'Parula color map. By tonal distance: TD₁₂ on [0, 12], with bands at 5.5 and 7.5 (near, far, remote); dots show VL in frets, none while smooth (≤ 2). By voice-leading distance: VL on [0, 6]; dots show the TD band.',
    fact: c => {
      const ts = triads(c), near = ts.filter(r => r.td12 < 5.5), out = near.filter(r => r.order > 0);
      return `${near.length} of the 23 other triads are near ${c.homeName} (TD < 5.5)${out.length ? `, and ${out.length} of those are outside the key: ${list(out.map(r => r.chord))}. These are the easiest outside chords to borrow.` : '.'}`;
    },
  },
  moves: {
    title: 'One-step moves: P, R and L',
    lead: 'Flip the triangle over one of its edges: two notes stay, one moves.',
    musician: 'These are the smoothest changes between major and minor chords: two fingers stay and one moves a fret or two. P (parallel) keeps the root and swaps major and minor: C ↔ Cm. R (relative) goes to the relative minor or major: C ↔ Am. L (leading-tone exchange) moves the root of a major chord down a half step: C ↔ Em.',
    math: 'These are the neo-Riemannian transformations (after Hugo Riemann; developed by Richard Cohn). Each reflects the triangle across one edge, so each is its own inverse. P keeps the perfect fifth; R keeps the major third the two chords share (C–E in C and Am); L keeps the minor third they share (E–G in C and Em).',
    fact: c => {
      const t = c.sel;
      if (!t) return 'Alternate L and R from C and you walk the line of fifths: C, Em, G, Bm, D… Alternate P and L and after six chords you are home again: C, Cm, A♭, A♭m, E, Em (the hexatonic cycle, a favorite of film composers).';
      const hex = cycle(pcOf(t.names[0]), t.kind, ['P', 'L']);
      return `Alternate P and L from ${triadName(t)} and after six chords you are back where you started: ${hex.join(' → ')} → ${hex[0]}. This hexatonic cycle is a favorite of film composers.`;
    },
  },
  v7: {
    title: 'Dominant seventh (V7)',
    lead: 'The chord that pulls hardest toward this one.',
    musician: 'G7 → C is the strongest move in tonal music (V7 → I). G7’s tritone B–F squeezes inward: B rises a half step to C and F falls a half step to E. Play G7, then C, and listen for those two notes.',
    math: 'V7 is the major triad a perfect fifth above the target, plus a minor seventh. Its 3rd is the leading tone (7̂) and its 7th is 4̂; together they make a tritone that resolves by step, to 1̂ and 3̂. Into a minor chord, 4̂ falls a whole step to ♭3̂.',
    fact: c => {
      const t = c.sel;
      if (!t) return 'Any major or minor chord can be approached from its own V7.';
      const d = dominantOf(t), rn = c.selRow?.key;
      return rn && rn !== 'I' && rn !== 'i'
        ? `${triadName(t)} is ${rn} in ${c.keyName}, so ${d.v7} → ${triadName(t)} borrows a dominant from outside the key. Musicians call ${d.v7} a secondary dominant, written V7/${rn}.`
        : `${d.v7} → ${triadName(t)} works from anywhere: whatever came before, ${d.v7} announces that ${triadName(t)} is coming.`;
    },
  },
  toAny: {
    title: 'Pull to this chord, in any key',
    lead: 'What leads here by the chord’s own nature, whatever the key.',
    musician: 'Every major or minor chord has its own dominant 7th, a fifth above, whose leading tone rises into the root: D7 → G in any key. The tritone substitute (A♭7 → G) holds the same tritone and slides into it from a half step above. The three one-step moves need no second list: P, R and L each work both ways, so the chords one flip away (Gm, Em, Bm for G) move back with the same single voice.',
    math: 'P, R and L are reflections of the triangle across one edge, so each is its own inverse: if P takes G to Gm, P takes Gm back to G. The dominant 7th and its substitute share their tritone because the tritone splits the octave in half; the two notes swap roles (3rd ↔ 7th).',
    fact: c => {
      const t = c.sel;
      if (!t) return 'Click a chord to see the moves that lead to it in any key.';
      const any = movesToAnyKey(t);
      return `${any[0].chord} and ${any[1].chord} lead to ${triadName(t)} in every key, and ${any.slice(2).map(a => a.chord).join(', ')} lead back by one flip. Below them, the home key decides which of these matter most, and adds its own.`;
    },
  },
  readings: {
    title: 'Interesting interpretations of transitions',
    lead: 'The P, R and L moves that mean something more in this key.',
    musician: 'Under Any key, each move is just a voice moving: two notes stay, one steps. In a key some of them take on a meaning: R from vi to I goes back home, P from i to I is the Picardy third, L from IV to vi turns the subdominant into the shadow tonic. Only those are listed here, each direction where it has something to say; the others read as under Any key.',
    math: 'Degrees count from the tonic against its major scale (♭3, ♯4, ♭7), as in the harmony notes. The lines are the notes’ own (reference/key-story, bundled at build time); where the notes cover only one direction, the app words the way back from the voice move.',
    fact: c => {
      const t = c.sel;
      if (!t) return 'Click a chord to see which of its moves the key gives a meaning to.';
      const key = { tonic: NAMES[c.home[0]], kind: c.home[1] }, os = movesOut(key, t), n = os.filter(o => interpretation(o)).length;
      return `${n} of ${triadName(t)}’s three moves ${n === 1 ? 'reads' : 'read'} differently in ${c.keyName}.`;
    },
  },
  into: {
    title: 'Moves that pull toward this chord, in this key',
    lead: 'The chords that lead here, strongest or most common first.',
    musician: 'What leads into a chord depends on its job in the key. Home is reached by cadences: V7 → I (authentic), IV → I (plagal), and their relatives. Other chords are reached by the usual flow of harmony, from home to the predominant chords (IV, ii) to the dominant (V) and back, and by their own dominant 7th (a secondary dominant), which makes them sound like home for a moment. So the same G is approached differently in G major (as home), in C major (as V) and in A minor (as VII).',
    math: 'The order follows common-practice and pop teaching: root motion down a fifth and the leading tone’s half step are the strongest pulls, then steps, then moves that keep two notes. Each row shows the voice leading the map’s VL would choose: every voice the short way round, the fewest frets in total.',
    fact: c => {
      const t = c.sel;
      if (!t) return 'Click a chord to see what leads into it in this key.';
      const key = { tonic: NAMES[c.home[0]], kind: c.home[1] }, ins = movesIn(key, t);
      return ins.length ? `In ${c.keyName}, the first move that pulls toward ${triadName(t)} is ${ins[0].chord} (${ins[0].numeral}): ${ins[0].term.toLowerCase()}.` : '';
    },
  },
  sub: {
    title: 'Tritone substitution',
    lead: 'A different chord with the same tritone.',
    musician: 'D♭7 holds F and C♭, which is the same pair of frets as G7’s tritone (B–F). So it resolves to C just as well, and the bass slides down a half step, D♭ → C. A staple of jazz.',
    math: 'The substitute’s root is a tritone away from V’s root (G ↔ D♭). Two dominant sevenths a tritone apart share their tritone, because the tritone splits the octave exactly in half; the two notes simply swap roles (3rd ↔ 7th).',
    fact: c => {
      const t = c.sel;
      if (!t) return 'ii–V–I in C is Dm7 → G7 → C. With the substitute it becomes Dm7 → D♭7 → C, and the bass walks down D, D♭, C.';
      const d = dominantOf(t), two = spellUp(t.names[0], 1, 2);
      return `ii–V–I into ${triadName(t)}: ${two}${t.kind ? 'ø7' : 'm7'} → ${d.v7} → ${triadName(t)}. With the substitute: ${two}${t.kind ? 'ø7' : 'm7'} → ${d.sub} → ${triadName(t)}, and the bass walks down by half steps, ${two}, ${d.subNotes[0]}, ${t.names[0]}.`;
    },
  },
  keys: {
    title: 'Keys that contain this chord',
    lead: 'Where else this chord lives.',
    musician: 'A major chord belongs to three major keys, as I, IV and V; a minor chord as ii, iii and vi. A chord that two keys share is a door between them: play it in one key and continue in the other. This is a pivot-chord modulation.',
    math: 'On the lattice a key is a strip of six triangles. Slide the strip one step left or right along the line of fifths and it still covers the chord, so each triangle lies in three major-key strips. The natural minor keys are the same strips with a different home (the relative minor).',
    fact: c => {
      const t = c.sel;
      if (!t) return '';
      const k = keysOf(t).major;
      return `${triadName(t)} links ${k[0].key} major and ${k[1].key} major. They differ by one note, so moving through ${triadName(t)} from one to the other sounds smooth rather than sudden.`;
    },
  },
  function: {
    title: 'Function in the key',
    lead: 'The chord’s job: home, away, or pulling back home.',
    musician: 'Tonic chords (I, vi, iii) feel at rest. Subdominant chords (IV, ii) move away. Dominant chords (V, vii°) build tension that wants to resolve home. Countless progressions run tonic → subdominant → dominant → tonic, such as C → F → G → C or C → Dm → G → C.',
    math: 'This is Hugo Riemann’s theory of tonal functions. On the Tonnetz each function is a cluster of neighboring triangles: in C, tonic C–Am–Em, subdominant F–Dm, dominant G with B° below it. Chords that share an edge can stand in for each other.',
    fact: c => {
      const ts = c.rows.filter(r => r.order === 0 && r.kind !== '°');
      return `In ${c.keyName}: ${ts.map(r => `${r.chord} (${r.key})`).join(', ')}.`;
    },
  },
  bluesScale: {
    title: 'The blues scale',
    lead: 'Three low notes and their 7th harmonics: the lead never has to change scale.',
    musician: 'A blues in A rests on three bass notes, A, D and E (I, IV, V). The lead plays A C D E G, the minor pentatonic, over all three chords, and adds E♭, the ♭5, as a passing note: A C D E♭ E G, numbered 1 ♭3 4 ♭5 5 ♭7. The chords change under it; the scale does not.',
    math: 'Each chord is harmonics 4 : 5 : 6 : 7 of its root, a dominant 7th: A C♯ E G, D F♯ A C, E G♯ B D. The pentatonic is exactly the three fundamentals plus their 7th harmonics:\n• A (I) → its 7th harmonic G\n• D (IV) → C\n• E (V) → D, already a fundamental\nA, D, E with G, C, D gives A C D E G: nothing missing, nothing extra. The numbers count letters from the root on A major, so C is ♭3 (a minor 3rd above A), not "3".',
    fact: c => `The "minor" notes of the blues are not foreign to its major-sounding chords: in ${c.homeName.replace('m', '')} blues the ♭3 and ♭7 are the 7th harmonics of the IV and the I.`,
  },
  twelveBar: {
    title: 'The 12-bar blues',
    lead: 'Twelve bars, three chords, one loop.',
    musician: 'Four bars of I, two of IV, two of I, then V, IV, I, and a last V that turns the loop around. In A: A7 A7 A7 A7 | D7 D7 A7 A7 | E7 D7 A7 E7. Click a bar to see how the lead notes change meaning under it.',
    math: 'I, IV and V are one step each way along the fifths row of the map, D ← A → E: the strongest link there is, since E is A’s harmonic 3 and A is D’s. The same three roots build a major key (F, C, G for C major).',
    fact: () => 'On a guitar in A or E, all three roots are open bass strings, one reason the blues so often sits in those keys.',
  },
  fit: {
    title: 'Fit: which lead notes belong to the chord',
    lead: 'A note fits when it is one of the chord root’s own harmonics.',
    musician: 'The melody stays put while the bass moves, so each chord change re-scores every lead note. A green badge shows the note’s harmonic number in the current root’s series (1, 3, 5, 7, 9); an orange X means it rubs. Count the fits: 3 of 5 on I, 4 of 5 on IV (the smoothest), 2 of 5 on V (the most tense), then back. That count is the 12-bar’s tension and release.',
    math: 'A note at ratio p/q above the fundamental is in its harmonic series when q is a power of 2. Over D: A = 3/2, E = 9/8, C = 7/4, D = 1/1, so four fit; G = 4/3 does not. Here fit is judged by the fret (12-TET pitch class): the fret nearest a harmonic counts as that harmonic.',
    fact: () => 'Take C in a blues in A: over A7 it grinds against the chord’s C♯ (the "♯9" sound), over D7 it is a chord tone, over E7 it pulls. Same note, three meanings.',
  },
  bends: {
    title: 'Bends, curls and slides',
    lead: 'A slow resolution: glide from a note that rubs onto a chord tone.',
    musician: 'A bend pushes the string sideways to raise the pitch; it can only go up. Nearly every blues bend starts on a note that fits the chord badly and glides onto one that fits. The staples over the I chord are 4 → 5 (D up to E), ♭7 → 1 (G up to A) and the ♭3 curl (C toward C♯). A full bend aims at the fret above: the band’s chord is on the frets too, so that is the pitch it is sounding. A curl stops between frets on purpose.',
    math: 'Only two stops between frets matter in practice:\n• the blue third, a quarter tone above the ♭3, between minor and major\n• the low 7/4, 31¢ under the ♭7 fret: reached from the 6th, a little short of a half step (the Blues Bend). Players mostly bend to about the fret; voices, slide and harmonica hit 7/4 more often\nThe other harmonics sit close to their frets (the 3rd 14¢ under, the 5th 2¢ over), too close for anyone to bend for.\nThe list is ranked by how common or important each move is over the chord, from the book’s Chapter 10 and the consensus of blues guitar lessons; nobody has counted. Each move is named by its notes in this key and by its intervals from the blues’ root, the same in every key; over the IV and V also from the chord’s root, where a move often makes more sense (F → F♯ is ♭6 → 6 in A but ♭3 → 3 of D7, the IV’s own blue third). A slide runs along the string through each fret; a bend arcs. Blue start: a blues-scale note; hollow: from outside it. Green target: it fits the chord; orange: it rubs.',
    fact: () => 'The ♭3 curl over the I chord is the signature sound of the blues: it lives in the half step between the minor and the major pentatonic.',
  },
  blue3: {
    title: 'The blue third',
    lead: 'Not one note: the pitch area between the minor and the major 3rd.',
    musician: 'The lead leans on the minor pentatonic, which has the ♭3, but the I chord has the major 3rd. Fretted, the ♭3 grinds a half step under the chord’s 3rd; bent all the way it fits but loses the bluesy color. So players curl the ♭3 up about a quarter tone and hold it in between, or slide and hammer from one to the other. Singers and harmonica players hover in the same area. That in-between, both minor and major at once, is the sound.',
    math: 'Above the root, the area runs from about 267¢ to 386¢ (the book’s Chapter 10):\n• 7/6 = 267¢, the ♭3 as the IV’s 7th harmonic: low, and left alone over the IV\n• 300¢, the ♭3 fret\n• 6/5 = 316¢, the grid’s minor 3rd\n• ≈ 350¢, the held quarter-tone curl, near the "neutral third" 11/9 (347¢)\n• 400¢, the 3rd fret; 5/4 = 386¢, the I chord’s 3rd (harmonic 5)\nThe 350¢ mark is the usual target, not a measured standard: recorded players and singers spread over the whole area.',
    fact: c => {
      const b = blues(c.homeName.replace('m', ''));
      return `In ${c.homeName.replace('m', '')} it lives between ${b.note('♭3').name} and ${b.note('3').name}: curl ${b.note('♭3').name} over ${b.chords[0].name}, and leave it alone over ${b.chords[1].name}, where ${b.note('♭3').name} is the chord’s own ♭7.`;
    },
  },
  harmonic7: {
    title: 'What the map cannot show here',
    lead: 'The 7th harmonic is off this grid.',
    musician: 'The ♭7 the ear wants over A7 is A’s 7th harmonic: a G about a third of a fret below the G fret. No fret holds it; singers, slide players and short bends reach it by ear. The map can only draw a G built from 3s and 5s: the dotted line out of each chord is a stand-in.',
    math: 'The lattice is 3ᵃ·5ᵇ; the 7th harmonic needs a third axis, a factor of 7. Above A:\n• 7/4 = 968.8¢, the 7th harmonic\n• 1000¢, the fret (12-TET)\n• 16/9 = 996.1¢, two 4ths up (the G on the key’s row)\n• 9/5 = 1017.6¢, a major 3rd and two minor 3rds up: where the dotted line lands\nEvery grid G is sharp of 7/4, by 27¢ or more. The book’s Chapter 11 lists this among what the grid cannot show.',
    fact: () => 'Bend the 6th (F♯ over A7) up about two thirds of a fret, 69¢, and the beating against the chord stops: that is the Blues Bend, landing on the true 7/4.',
  },
  keyFundamentals: {
    title: 'A key’s three fundamentals',
    lead: 'The major scale grows from three low notes, a 3rd harmonic apart.',
    musician: 'In C major the three chords that carry most songs, F, C and G (IV, I, V), have roots that are a chain of 3rd harmonics: C is F’s 3rd harmonic (×3, an octave and a fifth up) and G is C’s. So IV is home’s parent and V its child, one step each way along the map’s row of fifths. The blues is built on the same three roots.',
    math: 'Harmonic 3 is the frequency ×3; folded into one octave it is the perfect fifth 3/2 (702¢). On the map each step → is ×3/2. F, C and G sit at 2/3, 1 and 3/2 of the tonic.',
    fact: c => {
      const t = NAMES[c.home[1] ? (c.home[0] + 3) % 12 : c.home[0]];
      return `In ${t} major: ${spellUp(t, 3, 5)} → ${t} → ${spellUp(t, 4, 7)}. Two of the three are the IV and V of every 12-bar blues in ${t}.`;
    },
  },
  keyTriads: {
    title: 'Three major chords from three harmonic series',
    lead: 'Harmonics 4, 5 and 6 of a low note are a major triad.',
    musician: 'Pluck a low C and the string also sounds C, G, C, E, G… (harmonics 2 to 6). Harmonics 4, 5 and 6 are C E G, the C major chord, which is why a major chord sounds like one rich note. Do it for F, C and G and you have IV, I and V, and between them all seven notes of the scale.',
    math: 'Harmonic 5, folded into the octave, is the major 3rd 5/4 (386¢), 14¢ under 12-TET’s 400¢; harmonic 3 is the 5th 3/2 (702¢), 2¢ over 700¢. On the map ↗ is ×5/4, so each triad is a ▲: root, the 3rd up-right, the 5th to the right.',
    fact: c => {
      const t = NAMES[c.home[1] ? (c.home[0] + 3) % 12 : c.home[0]];
      return `${spellUp(t, 3, 5)} ${spellUp(t, 5, 9)} ${t}, ${t} ${spellUp(t, 2, 4)} ${spellUp(t, 4, 7)} and ${spellUp(t, 4, 7)} ${spellUp(t, 6, 11)} ${spellUp(t, 1, 2)}: every note of ${t} major, each once (only ${t} and ${spellUp(t, 4, 7)} twice).`;
    },
  },
  keyScale: {
    title: 'The seven notes in just intonation',
    lead: 'The scale those chords make, and how far each note is from its fret.',
    musician: 'Put the seven notes in order and you have the major scale, with its pattern of whole and half steps: W W H W W W H. Tuned by the harmonics, the whole steps come in two sizes and the 3rds, 6ths and 7th sit a little under the frets (by 12 to 16 cents), which is what singers and string players drift toward in a held major chord.',
    math: 'Ratios to the tonic: 1, 9/8, 5/4, 4/3, 3/2, 5/3, 15/8, 2. Steps: 9/8 (204¢), 10/9 (182¢), 16/15 (112¢), 9/8, 10/9, 9/8, 16/15. Their product is 2, the octave. 12-TET replaces both whole tones by 200¢ and the half step by 100¢.',
    fact: () => 'The two whole-tone sizes differ by the syntonic comma, 81/80 (22¢): the reason no fixed tuning gets every chord of a key pure.',
  },
  keyChords: {
    title: 'The chords between',
    lead: 'The key’s minor chords, the comma in ii, and the tritone.',
    musician: 'Between the three major chords sit two minor ones that share their edges (vi and iii in a major key). The third minor chord, ii, needs its root a little lower than V’s 5th: the map draws that note twice. And B–D–F (in C) is vii°, whose ends are the scale’s tritone, the restless pair inside V7.',
    math: 'ii = 10/9 : 4/3 : 5/3 (D F A as 10 : 12 : 15), while V’s D is 9/8; 9/8 ÷ 10/9 = 81/80. With D at 9/8, D–F would be the Pythagorean minor 3rd 32/27 (294¢), not 6/5 (316¢).',
    fact: c => {
      const t = NAMES[c.home[1] ? (c.home[0] + 3) % 12 : c.home[0]];
      return `In ${t} major, ii is ${spellUp(t, 1, 2)}m: on the map its ${spellUp(t, 1, 2)} is up and to the left of ${spellUp(t, 3, 5)}, not the ${spellUp(t, 1, 2)} to the right of ${spellUp(t, 4, 7)}.`;
    },
  },
  keyNeck: {
    title: 'The scale on the neck',
    lead: 'The key’s seven notes on a guitar neck, one box at a time, and the modes: the same notes with another home.',
    musician: 'The table gives the seven notes from home. Degree: each note’s place in the scale, counting from home as 1. Interval: its distance above home, named the classical way (R the root; P perfect, M major, m minor, A augmented, d diminished: M3 is a major 3rd, 4 half steps), and under it, in brackets, the guitarist’s formula, against the major scale on home: M3 (3) is the major scale’s own 3rd, m3 (♭3) that 3rd lowered a half step, A4 (♯4) its 4th raised. ♭ goes with m on the 2nd, 3rd, 6th and 7th, but with d on the 5th (d5 is ♭5). It follows the mode picked.\nThe neck strip is a guitar in standard tuning, high E on top as in tab, from the nut to fret 15. The key’s notes repeat every 12 frets; to learn them, guitarists take them a box at a time: five overlapping places where the scale lies under the hand, each named by the open-chord shape the tonic chord takes there and numbered from the E shape (its root on the 6th string): E shape (1), D shape (2), C shape (3), A shape (4), G shape (5). A minor key numbers its own minor shapes the same way, so its numbers are the minor pentatonic box numbers. With a chord on display, the neck can show it instead: its shape in the box picked, over the key’s notes there. The triads under the right panel fade outside that box.\n'
      + 'Home is the red note. The modes keep the seven notes and move home: on the 1st degree the major scale (Ionian), on the 2nd Dorian, 3rd Phrygian, 4th Lydian, 5th Mixolydian, 6th Aeolian (the natural minor, the relative minor below), 7th Locrian. Each is named by its degrees against the major scale on its own root: Dorian is 1 2 ♭3 4 5 6 ♭7, a minor scale with a major 6th. Over a chord, the mode on its root is its chord scale: Dm7 in C is D Dorian.',
    math: 'A mode is a rotation of the scale’s steps. The major scale’s steps are W W H W W W H (W a whole step, H a half step); Dorian starts on the second: W H W W W H W. Rotating moves the two half steps, and where they fall against home decides the mode’s colour: the 3rd above home major or minor, the 6th and 7th raised or lowered. On the lattice the notes stay put and only the star moves.',
    fact: () => '',
  },
  keyRelative: {
    title: 'The relative minor',
    lead: 'The same seven notes, home on vi.',
    musician: 'Move home from the major tonic down to its 6th and the same notes make a natural minor key: A minor from C major’s notes. The map is the same; only the star moves. Its 7th is a whole step below home, so minor keys usually raise it (G♯ in A minor) to borrow a real V and V7.',
    math: 'Natural minor: 1, 9/8, 6/5, 4/3, 3/2, 8/5, 9/5 from its tonic. The relative minor’s tonic is the major’s 5/3; its i, iv, v are the major key’s vi, ii, iii.',
    fact: c => c.home[1] ? `${c.keyName} uses the notes of ${NAMES[(c.home[0] + 3) % 12]} major.` : `${c.keyName}’s relative minor is ${spellUp(NAMES[c.home[0]], 5, 9)} minor.`,
  },
  fundamentals: {
    title: 'The three fundamentals',
    lead: 'Each blues chord is one low note’s harmonic series, brought out.',
    musician: 'A blues in A moves between three bass notes, D, A and E, a chain of 3rd harmonics: A is D’s 3rd harmonic (×3, an octave and a fifth up) and E is A’s. So the IV is the home note’s parent and the V its child. Pluck a low A and the string sounds every multiple of its frequency at once; harmonics 4, 5, 6 and 7 are A C♯ E G, which is A7. So each chord is heard as one rich tone with a clear root, and A7 can be home even with a tritone (C♯–G) in it: as a sound, nothing in it needs to move.',
    math: 'Harmonics 4 : 5 : 6 : 7 of a root at 110 Hz are 440, 550, 660, 770 Hz. Against the frets:\n• 5/4 = 386.3¢, 13.7¢ below the major 3rd fret\n• 3/2 = 702.0¢, 2.0¢ above the 5th fret\n• 7/4 = 968.8¢, 31.2¢ below the ♭7 fret\nOn the map the triad (4 : 5 : 6) is a ▲; the 7th has no lattice point, so the ♭7 is drawn at its 5-limit stand-in, the dotted minor 3rd out of the 5th.',
    fact: c => {
      const r = c.homeName.replace('m', ''), [I, IV, V] = blues(r).chords;
      return ['A', 'E'].includes(r) ? `In ${r} all three roots, ${IV.root} ${I.root} ${V.root}, are open bass strings on a guitar: one reason the blues so often sits in A and E.`
        : `In ${r} the three roots are ${IV.root} ← ${I.root} → ${V.root}. In A or E all three would be open bass strings, one reason the blues so often sits there.`;
    },
  },
  majorPentatonic: {
    title: 'The major pentatonic',
    lead: 'The other five-note scale: the chord’s 3rd and 6th, no ♭7.',
    musician: 'A B C♯ E F♯ in A. It has the 3rd of A7 that the minor pentatonic lacks, and sounds sweet rather than blue: country, gospel, the Allman Brothers. Blues players borrow it over the I chord, mostly one note at a time: the 3 (C♯), the 6 (F♯) and the 2 (B), often through a bend or a slide from a minor-pentatonic note. Over the IV its C♯ clashes with the chord’s C, so they switch back to the minor. The same shape played three frets lower is the F♯ minor pentatonic.',
    math: 'By fifths: A E B F♯ C♯, a chain of four 5ths from the root up. On the map it is the 5ths of the three chords (A E B) and the 3rds of the IV and I (F♯ C♯). Against the minor pentatonic (C G D A E by fifths) it shares only A and E; together they make eight notes, and with the ♭5 the 9-note composite blues scale.',
    fact: () => 'Between the two pentatonics lie the blues’ gap bends: ♭3 → 3, the blue third, and 6 → ♭7.',
  },
  chordText: {
    title: 'Writing a chord',
    lead: 'Type a chord symbol, or its notes: the map draws it, and the chord window shows its shapes and triads in the key.',
    musician: 'The root first: a letter A–G, then # for sharp or b for flat (F#, Bb; ## and bb for doubles). Then the chord, as on a lead sheet:\n'
      + '• C major · Cm (Cmin, C-) minor · C5 power chord (root and 5th)\n'
      + '• C7 · Cmaj7 (CM7, CΔ) · Cm7 · CmM7 (Cm(maj7)) · C6 · Cm6 · C6/9\n'
      + '• Cdim (C°, Co) · Cdim7 (C°7) · Cm7b5 (Cø) · Caug (C+) · C+7\n'
      + '• Csus4 (Csus) · Csus2 · C7sus4\n'
      + '• C9 · Cmaj9 · Cm9 · C11 · C13: the 7th and the lower extensions come with them (C13 leaves out the 11, Cm13 keeps it)\n'
      + '• After it, in any order: b5 #5 b9 #9 #11 b13 to alter, add9 add11 add13 to add, no3 no5 to leave out. Brackets and commas are optional: C7(b9, #11) is C7b9#11.\n'
      + '• A bass note after a slash: C/E, Am7/G. One that is not in the chord is added to it.\n'
      + 'Or list the notes from the bottom, separated by spaces or commas: C E G Bb. If they spell a chord in any inversion it is named (E G C is C/E); otherwise the first note is the root.',
    math: 'Each tone is placed by its interval from the root as spelled: its letter steps and frets pick one just ratio 3ᵃ·5ᵇ, the lattice step (a, b).\n'
      + '• m2 (♭9) 16/15 (−1, −1) · M2 (9) 9/8 (2, 0) · A2 (♯9) 75/64 (1, 2)\n'
      + '• m3 6/5 (1, −1) · M3 5/4 (0, 1) · P4 (11) 4/3 (−1, 0) · A4 (♯11) 45/32 (2, 1)\n'
      + '• d5 36/25 (2, −2), two minor 3rds · P5 3/2 (1, 0) · A5 25/16 (0, 2)\n'
      + '• m6 (♭13) 8/5 (0, −1) · M6 (13) 5/3 (−1, 1)\n'
      + '• d7 216/125 (3, −3), three minor 3rds · m7 9/5 (2, −1) · M7 15/8 (1, 1)\n'
      + 'So the spelling matters: over C, G♯ (the ♯5, 25/16) and A♭ (the ♭13, 8/5) are the same fret but different places on the map, a diesis (128/125, 41¢) apart.',
    fact: () => '',
  },
  chordScale: {
    title: 'A chord in the key',
    lead: 'The key decides which notes sound good over a chord: its chord scale.',
    musician: 'Its scale: the chord’s own notes, and on every other letter the key’s note. Dm7 in C is D Dorian (C major from D); in B♭ it is D Phrygian. A chord from outside the key brings its own notes in: in A minor, E7’s G♯ makes E Phrygian dominant, and in C, A7’s C♯ makes A Mixolydian ♭13.\n'
      + 'Avoid notes: a scale note a half step above a chord tone. Held over the chord it makes a minor 9th, the harshest common interval, and it pulls the chord toward another one: F over Cmaj7 sounds like Csus4 waiting to resolve. On a dominant 7th, the ♭9 and ♭13 are standard tensions (the chord is tense already), so only its 11 is avoided. In a sus chord, the 3rd it replaces is avoided. Avoid notes are fine as passing notes in a melody; the rule is for notes held or voiced in the chord.\n'
      + 'Triads on the neck: the chord’s triad in close position (its three notes within an octave) on each set of three adjacent strings, in root position and both inversions, up to the 15th fret. A 7th chord holds two triads (Am7: Am and C); pick either.\n'
      + 'Upper triads over the root (Advanced): the key’s triads stacked in thirds from the root, on 1, 3, 5, 7, 9, 11 and 13, played over the root in the bass. Each adds the tensions shown (Am over D gives Dm9 in C): a way to voice tensions, or to reharmonize. One with an avoid note is marked.\n'
      + 'Boxes: the five places on the neck where the key’s scale lies under the hand, each named by the open-chord shape its tonic chord takes there and numbered from the E shape, the one with its root on the 6th string, on in CAGED order: E shape (1), D shape (2), C shape (3), A shape (4), G shape (5), the numbering most guitar methods use. A shape is always written with the word (“the E shape”), never as a bare letter, so it is not read as the note E or the E chord. The numbers are the same in every key; the key decides where each box sits (in C: the C shape at frets 0–3, A shape 2–6, G shape 4–8, E shape 7–10, D shape 9–13). Each holds an unbroken run of the scale from string to string; the A shape needs a one-fret stretch for it, and a box that would start behind the nut is the open position, frets 0–4. A minor key names and numbers the boxes by its minor chord’s shapes, so the numbers are the minor pentatonic box numbers: in A minor, box 1 is the Em shape (its E shape) at frets 4–8. Each name sits above its own frets. Pick a box and the neck shows the chord as you play it there: its fullest shape in the box (G in C’s A shape is the barre at fret 3, 355433), muted strings marked x, the key’s other notes in the box as small rings. Click a box’s name, or the neck, to pick that box.\n'
      + 'Simple shows the box and the triads on the neck, those outside the box faded. Advanced adds the scale, the box’s other shapes to switch to with how far the hand moves from the last chord, and the upper triads over the root, avoid notes marked.',
    math: 'Why a half step above, not below: voiced over the chord the note sits above it, so a half step above a chord tone is 16/15 an octave up, a minor 9th (32/15, 1312¢); on the lattice 16/15 is (−1, −1), a fifth down and a major third down. A half step below is a major 7th (15/8), which ears accept: it is the 7th of Cmaj7.\n'
      + 'The hand’s move between two shapes, in half steps: each note to the nearest note of the other shape, both ways, halved. Unlike the map’s VL, which counts pitch classes, it hears the octave: the notes are where the fingers are.',
    fact: () => '',
  },
  avoidNote: {
    title: 'Avoid note',
    lead: 'Avoid playing it at the same time as the chord.',
    musician: 'A scale note a half step above a chord tone. Held over the chord it rubs against that tone (a minor 9th) and cancels what the chord is: C over G (G B D) sits on B, the 3rd, and turns G into Gsus4. In a melody it is fine as a passing note; the rule is for notes held or voiced with the chord.\n'
      + 'Played instead of the chord tone, it is not a clash but a different chord. C/G is the C chord (C E G) over a G bass: B is gone, so nothing rubs. It sounds beautiful, and it is a classic: the cadential six-four, C/G → G → C, where C falls to B and E to D over the held G. The suspension (Gsus4 → G) works the same way: the avoid note replaces the chord tone, then resolves into it.',
    math: 'Above, not below: voiced over the chord the note sits above the tone, so a half step above is 16/15 an octave up, a minor 9th (32/15, 1312¢); on the lattice 16/15 is (−1, −1). A half step below is a major 7th (15/8), which ears accept: the 7th of Cmaj7.',
    fact: () => '',
  },
  pentatonic: {
    title: 'The minor pentatonic',
    lead: 'The three fundamentals plus their 7th harmonics: five notes, one chain of fifths.',
    musician: 'Blues lead in A uses A C D E G, the minor pentatonic, and keeps it when the chord changes. Those five notes are exactly the three bass notes (A, D, E) and their 7th harmonics (G, C, D). That is why one scale works over all three chords: it is built from them.',
    math: 'Order the notes by fifths: C G D A E, a chain of four 5ths, the middle of the key’s seven (F C G D A E B) without the tritone F–B. On the map the chain breaks into two runs a comma apart: the fundamentals D–A–E, and the ♭7 stand-ins C–G–D that the dotted lines land on.',
    fact: c => {
      const r = c.homeName.replace('m', '');
      return `Drop the ${r} minor key’s tritone and the pentatonic is what is left: five notes with no half step and no tritone between any two of them.`;
    },
  },
};

// ---------------------------------------------------------------- the ⓘ button and its popup
let ctx: () => InfoContext;
export const setInfoContext = (f: () => InfoContext) => { ctx = f; };

const pop = H('div', { class: 'info-pop', role: 'dialog', hidden: '' });
document.body.append(pop);
let anchor: HTMLElement | null = null;
const close = () => { pop.hidden = true; anchor?.setAttribute('aria-expanded', 'false'); anchor = null; };
export const infoOpen = () => !pop.hidden;
export const closeInfo = close;
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) { e.stopImmediatePropagation(); close(); } }, true);
document.addEventListener('pointerdown', e => { if (!pop.hidden && !pop.contains(e.target as Node) && e.target !== anchor && !anchor?.contains(e.target as Node)) close(); });
window.addEventListener('resize', close);

function icon() {
  const s = S('svg', { viewBox: '0 0 16 16', width: 16, height: 16, 'aria-hidden': 'true' });
  s.append(S('circle', { cx: 8, cy: 8, r: 6.6, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5 }),
    S('circle', { cx: 8, cy: 4.9, r: 1.05, fill: 'currentColor' }),
    S('path', { d: 'M8 7.2v4.6', stroke: 'currentColor', 'stroke-width': 1.7, 'stroke-linecap': 'round' }));
  return s;
}
function closeIcon() {
  const s = S('svg', { viewBox: '0 0 16 16', width: 16, height: 16, 'aria-hidden': 'true' });
  s.append(S('path', { d: 'M4 4l8 8M12 4l-8 8', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round' }));
  return s;
}

/** an ⓘ button for a term: the help cursor on hover, the full explanation on click */
export function info(key: keyof typeof INFO) {
  const e = INFO[key];
  const b = H('button', { type: 'button', class: 'info', 'aria-label': `About: ${e.title}`, 'aria-expanded': 'false', title: e.lead });
  b.append(icon());
  b.addEventListener('click', ev => {
    ev.stopPropagation(); ev.preventDefault();
    if (anchor === b) { close(); return; }
    show(key, b);
  });
  return b;
}

/** text with line breaks: "Notes." / "Between two chords:" lead-ins in bold, "• " lines as a list */
function prose(text: string) {
  const out: Node[] = [];
  let ul: HTMLUListElement | null = null;
  for (const line of text.split('\n')) {
    if (line.startsWith('• ')) { if (!ul) out.push(ul = H('ul', {})); ul.append(H('li', {}, line.slice(2))); continue; }
    ul = null;
    const m = line.match(/^(Notes\.|Chords\.|Between two (?:notes|chords):)\s*(.*)$/);
    out.push(m ? H('p', {}, H('b', {}, m[1]), ' ', m[2]) : H('p', {}, line));
  }
  return out;
}

function show(key: string, b: HTMLElement) {
  const e = INFO[key], c = ctx(), fact = e.fact(c);
  const x = H('button', { type: 'button', class: 'info-close', 'aria-label': 'Close' });
  x.append(closeIcon());
  x.addEventListener('click', close);
  pop.replaceChildren(
    H('div', { class: 'info-head' }, H('h3', {}, e.title), x),
    H('p', { class: 'info-lead' }, e.lead),
    ...prose(e.musician),
    H('details', { class: 'info-math' }, H('summary', {}, 'The math'), ...prose(e.math)),
    ...(fact ? [H('div', { class: 'info-fact' }, H('b', {}, 'Did you know? '), fact)] : []));
  pop.hidden = false;
  anchor?.setAttribute('aria-expanded', 'false');
  anchor = b; b.setAttribute('aria-expanded', 'true');
  // below the icon, kept inside the window
  const r = b.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
  let left = r.left + r.width / 2 - w / 2 + scrollX, top = r.bottom + 8 + scrollY;
  left = Math.max(scrollX + 8, Math.min(left, scrollX + innerWidth - w - 8));
  if (r.bottom + 8 + h > innerHeight && r.top - 8 - h > 0) top = r.top - 8 - h + scrollY;
  pop.style.left = `${left}px`; pop.style.top = `${top}px`;
}
