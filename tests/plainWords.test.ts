// The chord panel at Beginner (requirement LVL-3, finding K35): every line it can show, swept over every chord
// type on every root in all 24 keys, uses none of the terms a Beginner has not met (audit.json, beginner_jargon),
// and each plain line is true of what it stands for.
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { readChord, type TypedChord } from '../src/view/chordText';
import { readIn, type ChordCtx } from '../src/view/chordRead';
import { CHORD_TYPES } from '../src/view/notes';
import { PLAIN_FN, PLAIN_NAME, PLAIN_TERM, PLAIN_USE, plainHead, plainTerm } from '../src/view/plainWords';
import { halfSteps } from '../src/view/halfSteps';
import { pcOf, spellUp } from '../src/view/theory';
import { borrowsLine } from '../src/view/transitions';
import { MAP_TIPS, NECK_TIPS, tipFits, tipText } from '../src/view/tips';
import { INFO, type InfoContext } from '../src/view/infoFacts';
import { tonicName } from '../src/view/homeMap';
import { triadAt } from '../src/view/theory';

const JARGON: string[] = JSON.parse(readFileSync('audit.json', 'utf8')).beginner_jargon.words;
const jargon = (s: string) => JARGON.filter(w => new RegExp(`\\b${w}`, 'i').test(s));
const read = (s: string): TypedChord => { const r = readChord(s); if (!r.ok) throw new Error(`${s}: ${r.error}`); return r.chord; };
const ctx = (tonic: string, kind: '' | 'm'): ChordCtx => ({ key: { tonic, kind }, keyName: `${tonic} ${kind ? 'minor' : 'major'}`, homeName: tonic + kind, triad: null, row: null });
const KEYS = ['C', 'G', 'D', 'A', 'E', 'B', 'F♯', 'D♭', 'A♭', 'E♭', 'B♭', 'F'].flatMap(t => [ctx(t, ''), ctx(spellUp(t, 5, 9), 'm')]);
const ROOTS = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];

describe('Beginner’s chord panel in plain, true words (RR5.1, K35)', () => {
  it('every chord type has a plain line, and none of them (nor a plain name) uses a listed term', () => {
    for (const t of CHORD_TYPES) {
      expect(PLAIN_USE[t.sym], t.name).toBeTruthy();
      expect(jargon(PLAIN_USE[t.sym] + ' ' + (PLAIN_NAME[t.sym] ?? t.name)), t.name).toEqual([]);
    }
    for (const l of Object.values(PLAIN_FN)) expect(jargon(l)).toEqual([]);
    for (const [, home, away] of PLAIN_TERM) expect(jargon(home + ' ' + away)).toEqual([]);
  });

  it('the plain lines are true of their types: the sus4’s 4th is a half step over the major 3rd, m7♭5 is ø7’s other name, the + has a raised note', () => {
    const tone = (sym: string, deg: string) => CHORD_TYPES.find(t => t.sym === sym)!.tones.find(t => t[0] === deg)![2];
    expect(tone('sus4', '4') - tone('', '3')).toBe(1);                 // "its 4th usually falls a half step, and the chord becomes major"
    expect(CHORD_TYPES.find(t => t.sym === 'ø7')!.tones.map(t => t[0])).toEqual(['1', '♭3', '♭5', '♭7']);   // a minor 7th with a flat 5
    expect(tone('+', '♯5') - tone('', '5')).toBe(1);                   // "one note is pushed up"
    expect(tone('add9', '9') % 12).toBe(2);
    expect(CHORD_TYPES.find(t => t.sym === '7♭9')!.tones.length).toBe(5);
  });

  it('in all 24 keys, for every chord type on every root: no row’s Beginner name, and no heading of a chord from outside, uses a listed term', () => {
    const bad = new Set<string>(); let rows = 0, heads = 0;
    for (const k of KEYS) for (const root of ROOTS) for (const t of CHORD_TYPES) {
      let c: TypedChord; try { c = read(root + t.sym); } catch { continue; }
      const r = readIn(c, k, 'beginner');
      for (const m of [...r.goes, ...r.leads, ...r.smooth, ...r.steps, ...r.rare, ...r.chroma, ...r.subs]) {
        rows++;
        for (const home of [true, false]) { const j = jargon(plainTerm(m.term, home)); if (j.length) bad.add(`${m.term} → "${plainTerm(m.term, home)}" (${j})`); }
      }
      if (r.job && !r.job.inside && r.job.why.length) {
        heads++;
        const line = `${plainHead(r.job.why[0].head, k.key.tonic)}: ${borrowsLine(k.key, c.notes)}.`, j = jargon(line);
        if (j.length) bad.add(`${k.keyName} ${c.name}: "${line}" (${j})`);
      }
    }
    expect([...bad]).toEqual([]);
    expect(rows).toBeGreaterThan(5000); expect(heads).toBeGreaterThan(200);
  }, 60_000);

  it('"One note moves a half step" is true of every half-step row: one note of the chord, one fret', () => {
    for (const root of ROOTS) for (const t of CHORD_TYPES) {
      let c: TypedChord; try { c = read(root + t.sym); } catch { continue; }
      for (const h of halfSteps(c)) {
        const a = c.notes.map(pcOf), b = h.chord.notes.map(pcOf), moved = a.filter(p => !b.includes(p)), come = b.filter(p => !a.includes(p));
        expect(moved.length, `${c.name} → ${h.chord.name}`).toBe(1); expect(come.length).toBe(1);
        expect([1, 11]).toContain((come[0] - moved[0] + 12) % 12);
      }
    }
  });

  it('a borrowed chord is "Borrowed from C minor" only where C minor has it, and "from A major" where A major has it', () => {
    const NAT = [0, 2, 3, 5, 7, 8, 10], MAJ = [0, 2, 4, 5, 7, 9, 11];
    for (const k of KEYS) for (const root of ROOTS) for (const sym of ['', 'm']) {
      const c = read(root + sym), r = readIn(c, k, 'beginner');
      if (!r.job || r.job.inside || !r.job.why.length) continue;
      const p = plainHead(r.job.why[0].head, k.key.tonic), rel = c.notes.map(n => (pcOf(n) - pcOf(k.key.tonic) + 12) % 12);
      if (p === `Borrowed from ${k.key.tonic} minor`) expect(rel.every(x => NAT.includes(x)), `${k.keyName} ${c.name}`).toBe(true);
      if (p === `Borrowed from ${k.key.tonic} major`) expect(rel.every(x => MAJ.includes(x)), `${k.keyName} ${c.name}`).toBe(true);
      if (p === 'Home, turned minor' || p === 'Home, turned major') expect(pcOf(c.root)).toBe(pcOf(k.key.tonic));
      if (p === 'A half step above home') expect((pcOf(c.root) - pcOf(k.key.tonic) + 12) % 12).toBe(1);
    }
  });
});

// RR5.4 (H5): a tip is shown only at a level that has the control it points at
describe('Beginner’s tips (RR5.4, H5)', () => {
  // what Beginner's screen does not offer (the ui-check scenario `beginner-tips` holds that these are really absent)
  const MISSING = /\bVL\b|\bTD\b|TD₁₂|Triads 6–4|\bmodes?\b|Lead over the chord|both pentatonics|Pick a scale|blues scale or major pentatonic|Every number on the neck|All boxes|marks the seventh/;
  const ALL = [...MAP_TIPS, ...NECK_TIPS];
  it('no tip Beginner is offered points at a control Beginner lacks, or uses a listed term', () => {
    const offered = ALL.filter(t => tipFits(t, 'beginner'));
    expect(offered.length).toBeGreaterThan(8);
    for (const t of offered) { const x = tipText(t, 'beginner'); expect(x, x).not.toMatch(MISSING); expect(jargon(x), x).toEqual([]); }
  });
  it('each help card still has a tip at Beginner in each view, and the higher levels lose none', () => {
    for (const tips of [MAP_TIPS, NECK_TIPS]) for (const view of ['key', 'blues'] as const)
      expect(tips.filter(t => t.view === view && tipFits(t, 'beginner')).length, view).toBeGreaterThanOrEqual(1);
    for (const t of ALL) { expect(tipFits(t, 'intermediate')).toBe(true); expect(tipFits(t, 'advanced')).toBe(true); expect(tipText(t, 'advanced')).toBe(t.text); }
  });
  it('the tips held back are the ones whose control Beginner lacks: the lead marks, both pentatonics, the triads, the modes, the scale choice', () => {
    expect(ALL.filter(t => t.min === 'intermediate').map(t => t.text.slice(0, 22))).toEqual([
      'Lead over the chord ma', 'Turn on both pentatoni', 'Triads 6–4 puts the ch', 'The chord’s scale, nam', 'Pick another mode besi', 'Pick a scale beside th']);
  });
});

// RR5.4 (H4): a Beginner's ⓘ popup
describe('Beginner’s ⓘ popups (RR5.4, H4)', () => {
  const ctx = (home: [number, '' | 'm'], sel: InfoContext['sel'] = null): InfoContext => ({
    home, homeName: tonicName(...home) + home[1], keyName: `${tonicName(...home)} ${home[1] ? 'minor' : 'major'}`, rows: [], sel, selRow: null, level: 'beginner' });
  const hard = (x: string) => [...jargon(x), ...(/\bTD\b|TD₁₂|\bVL\b/.test(x) ? ['TD or VL'] : [])];
  it('in all 24 keys the plain answers for the scale boundary, the color code, the moves and the pentatonic use no listed term and no TD or VL', () => {
    for (let r = 0; r < 12; r++) for (const k of ['', 'm'] as const) for (const key of ['scale', 'color', 'moves', 'pentatonic']) {
      const p = INFO[key].plain!;
      for (const sel of [null, triadAt('up', 1, 0), triadAt('dn', -1, 0)]) {
        const txt = `${p.lead ?? ''} ${p.fact ? p.fact(ctx([r, k], sel)) : ''}`;
        expect(hard(txt), `${key} in ${tonicName(r, k)}${k}: ${txt}`).toEqual([]);
      }
    }
  });
  it('RR5.7 (RSB4, RSB7): the blues moves, the lead, the neck, the Chord box and the bends answer Beginner without guide tones, harmonics, modes, All boxes, triads or a second pentatonic', () => {
    const LACKS = /guide tone|harmonic|\bmodes?\b|all five|All boxes|triads|major pentatonic|the two pentatonics/i;
    for (const key of ['bluesMoves', 'fit', 'keyNeck', 'chordText']) {
      const lead = INFO[key].plain?.lead;
      expect(lead, key).toBeTruthy();
      expect(lead!, key).not.toMatch(LACKS);
      expect(hard(lead!), key).toEqual([]);
    }
    for (let r = 0; r < 12; r++) for (const key of ['bluesMoves', 'fit', 'keyNeck', 'chordText', 'bends']) {
      const p = INFO[key].plain, f = p?.fact ? p.fact(ctx([r, 'm'])) : INFO[key].fact(ctx([r, 'm']));
      expect(f, `${key}: ${f}`).not.toMatch(LACKS);
    }
    // the ♭3 curl: a half step, from the ♭3 to the chord's 3rd
    expect(INFO.bends.fact(ctx([9, 'm']))).toContain('in the half step between the ♭3 and the chord’s 3rd');
  });
  it('RSB11: Beginner’s circle popup says "home", as the rest of its screen does, and is otherwise the standard fact', () => {
    for (let r = 0; r < 12; r++) for (const k of ['', 'm'] as const) {
      const f = INFO.circle.plain!.fact!(ctx([r, k]));
      expect(f).not.toMatch(/tonic/);
      expect(f).toMatch(k ? /four fifths below home to two above/ : /a fifth below home to five above/);
      expect(hard(f), f).toEqual([]);
    }
  });
  it('the pentatonic’s plain fact names the two notes the minor scale loses, and what is left has no half step', () => {
    for (let r = 0; r < 12; r++) {
      const c = ctx([r, 'm']), f = INFO.pentatonic.plain!.fact!(c), m = f.match(/scale, (\S+) and (\S+), and the pentatonic/)!;
      const rel = [m[1], m[2]].map(n => (pcOf(n) - r + 12) % 12);
      expect(rel).toEqual([2, 8]);                                               // the 2 and the ♭6
      const left = [0, 2, 3, 5, 7, 8, 10].filter(x => !rel.includes(x));
      expect(left).toEqual([0, 3, 5, 7, 10]);                                    // 1 ♭3 4 5 ♭7
      for (let i = 0; i < 5; i++) expect((left[(i + 1) % 5] - left[i] + 12) % 12).toBeGreaterThan(1);
    }
  });
  it('the moves’ plain fact is a true loop: six chords, P and L in turn, back to the start', () => {
    const f = INFO.moves.plain!.fact!(ctx([0, ''], triadAt('up', 1, 0)));
    expect(f).toMatch(/^Alternate P and L from G and after six chords you are back where you started: G → Gm → E♭ → E♭m → B → Bm → G\./);
    expect(f).not.toMatch(/hexatonic/);
  });
  it('the standard answers keep their terms at the higher levels (the scale’s tritone, the hexatonic cycle), and the color fact names TD₁₂', () => {
    expect(INFO.scale.fact({ ...ctx([0, '']), level: 'intermediate' })).toMatch(/The tritone here is B–F/);
    expect(INFO.moves.fact({ ...ctx([0, '']), level: 'advanced' })).toMatch(/hexatonic cycle/);
    expect(readFileSync('src/view/infoFacts.ts', 'utf8')).toMatch(/\(TD₁₂ < 5\.5\)/);
  });
});

// RR5.10 (RSA1, RSA2): "the tension chord" is the key's V and nothing else
describe('only the key’s V is "the tension chord" (RR5.10)', () => {
  const rel = (k: ChordCtx, root: string) => (pcOf(root) - pcOf(k.key.tonic) + 12) % 12;
  it('in all 24 keys, for every chord type on every root: a row named "…the tension chord" lands on the key’s V or its leading-tone chord', () => {
    const bad = new Set<string>(); let n = 0;
    for (const k of KEYS) for (const root of ROOTS) for (const t of CHORD_TYPES) {
      let c: TypedChord; try { c = read(root + t.sym); } catch { continue; }
      const r = readIn(c, k, 'beginner');
      for (const m of [...r.goes, ...r.leads]) {
        if (!/^(The run-up to|Straight to|On to) the tension chord/.test(plainTerm(m.term, m.landsHome ?? m.home))) continue;
        n++;
        const target = m.dir === 'out' ? m.other.root : c.root, at = rel(k, target);
        if (at !== 7 && at !== 11) bad.add(`${k.keyName}: ${c.name} ${m.dir === 'out' ? '→' : '←'} ${m.other.name} "${plainTerm(m.term)}" (${m.term})`);
      }
    }
    expect([...bad]).toEqual([]);
    expect(n).toBeGreaterThan(300);
  }, 60_000);
  it('a chord with a major 7th on the 5th degree takes no dominant move at any level: Gmaj7 = G B D F♯ has no tritone, and F♯ is outside C major', () => {
    for (const k of KEYS) for (const sym of ['maj7', 'maj9']) for (const lv of ['beginner', 'intermediate', 'advanced'] as const) {
      const five = spellUp(k.key.tonic, 4, 7), c = read(five + sym), r = readIn(c, k, lv);
      const notes = c.notes.map(pcOf), has = (a: number, b: number) => notes.includes((pcOf(five) + a) % 12) && notes.includes((pcOf(five) + b) % 12);
      expect(has(4, 10), c.name).toBe(false);                                  // no 3 with ♭7: no tritone
      for (const m of r.goes) expect(`${m.term} ${plainTerm(m.term, m.home)}`, `${k.keyName} ${c.name} → ${m.other.name} (${lv})`).not.toMatch(/cadence|strongest ending|tension/i);
      for (const m of r.leads) expect(`${m.term} ${plainTerm(m.term)}`, `${k.keyName} ${m.other.name} → ${c.name} (${lv})`).not.toMatch(/dominant|tension chord/i);
    }
    // the plain V, V7, V6 and Vadd9 keep them
    const C = KEYS[0];
    for (const s of ['G', 'G7', 'G6', 'Gadd9']) expect(readIn(read(s), C, 'intermediate').goes.some(m => m.other.name === 'C' && /cadence/i.test(m.term)), s).toBe(true);
  });
  it('an applied ii–V is named by its root motion, which is true of it: the root falls a 5th', () => {
    const C = KEYS[0], r = readIn(read('G°'), C, 'beginner'), row = r.goes.find(m => m.other.name === 'C');
    if (row) { expect(plainTerm(row.term, true)).not.toMatch(/tension chord/); expect((pcOf('C') - pcOf('G') + 12) % 12).toBe(5); }
    expect(plainTerm('Minor ii–V, applied')).toBe('Falls a 5th: a strong, natural move');
    expect(plainTerm('Minor ii–V')).toBe('The run-up to the tension chord');
  });
});
