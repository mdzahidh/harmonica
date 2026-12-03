import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { ARTICLES, GROUPS } from '../src/view/kbData';

const ids = new Set(ARTICLES.keys());
describe('the knowledge base', () => {
  it('every article has a title, a one-line summary and a known group', () => {
    for (const a of ARTICLES.values()) {
      expect(a.title, a.id).not.toBe(a.id);
      expect(a.summary.length, a.id).toBeGreaterThan(10);
      expect(a.summary, a.id).not.toMatch(/\n/);
      expect(GROUPS, a.id).toContain(a.group);
    }
  });
  it('every [[link]] and "see" names an article', () => {
    for (const a of ARTICLES.values()) {
      for (const m of a.body.matchAll(/\[\[([\w-]+)/g)) expect(ids, `${a.id} → ${m[1]}`).toContain(m[1]);
      for (const s of a.see) expect(ids, `${a.id} see ${s}`).toContain(s);
    }
  });
  it('every ⓘ and linked term in the app has its article', () => {
    const src = ['info', 'panel', 'notePanel', 'keyBasics', 'bluesPanel', 'chordShapes', 'neckDock', 'main'].map(f => readFileSync(`src/view/${f}.ts`, 'utf8')).join('\n');
    const keys = new Set([...src.matchAll(/(?:info|term)\('(\w+)'/g), ...src.matchAll(/sec\(\s*(?:'[^']*'|`[^`]*`)\s*,\s*'(\w+)'/g)].map(m => m[1]));
    const entries = [...readFileSync('src/view/info.ts', 'utf8').matchAll(/^ {2}(\w+): [{n]/gm)].map(m => m[1]);
    for (const k of [...keys, ...entries]) expect(ids, k).toContain(k);
  });
});
