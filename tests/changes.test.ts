// The check picker (tools/process/changes.mjs): which checks a change needs. Its "needs a browser" branch is only
// taken by changes to the page, so it is tested here, not left to be found on first use.
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { classify, uiPlan } from '../tools/process/changes.mjs';

const cfg = JSON.parse(readFileSync('audit.json', 'utf8'));
describe('the check picker', () => {
  it('pure code needs no browser; wiring the smoke set in Chromium; drawing WebKit too; an article its scenario', () => {
    expect(uiPlan(['src/view/theory.ts', 'src/core/cd.ts'], cfg).scenarios).toEqual([]);
    const w = uiPlan(['src/view/main.ts'], cfg);
    expect(w.scenarios).toEqual(cfg.ui_smoke.scenarios); expect(w.browsers).toEqual(['chromium']);
    expect(uiPlan(['src/view/style.css'], cfg).browsers).toEqual(['webkit', 'chromium']);
    expect(uiPlan(['src/view/mapView.ts'], cfg).browsers).toEqual(['webkit', 'chromium']);
    expect(uiPlan(['src/kb/td.md'], cfg).scenarios).toEqual(['kb-articles']);
  });
  it('sorts files: the core (and physics) for the locked checks, the page modules as wiring', () => {
    const k = classify(['src/core/physics.ts', 'src/view/chordPanel.ts', 'src/view/plainWords.ts', 'tests/kb.test.ts', 'tools/process/lib.mjs']);
    expect([k.core, k.physics]).toEqual([true, true]);
    expect(k.wiring).toEqual(['src/view/chordPanel.ts']); expect(k.pure).toEqual(['src/core/physics.ts', 'src/view/plainWords.ts']);
    expect(k.tests).toEqual(['tests/kb.test.ts']); expect(k.process).toEqual(['tools/process/lib.mjs']);
  });
  it('UX.9: a book chapter is text, as an article is, so its book tests run (not traced by vitest related)', () => {
    const k = classify(['src/book/ch19-a-chords-own-scale.md', 'src/kb/keyNeck.md', 'src/book/contents.ts']);
    expect(k.kb).toEqual(['src/book/ch19-a-chords-own-scale.md', 'src/kb/keyNeck.md']);
    const runner = readFileSync('tools/process/test-changed.mjs', 'utf8');
    expect(runner).toMatch(/k\.kb\.length \? \['tests\/kb\.test\.ts', 'tests\/textsnap\.test\.ts', \.\.\.bookTests\]/);
    expect(runner).toMatch(/tests\/typeScale\.test\.ts/);
  });
  it('every smoke scenario exists', () => {
    const src = readFileSync('tools/process/uicheck/scenarios.mjs', 'utf8');
    for (const n of cfg.ui_smoke.scenarios) expect(src.includes(`name: '${n}'`), n).toBe(true);
  });
});
