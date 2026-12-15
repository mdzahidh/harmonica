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
