// The process map (docs/GOALS.md §6): goals → capabilities → features → requirements → tests, and the register
// of review findings. A problem in the map (a requirement in no feature, a link to a test that does not exist,
// a finding that names no requirement) fails here, so the docs cannot drift from the tests.
import { describe, expect, it } from 'vitest';
// @ts-expect-error plain JavaScript modules, shared with bin/audit and bin/goal-health
import { loadMap, loadPlan, mapProblems, planProblems } from '../tools/process/lib.mjs';
// @ts-expect-error
import { CHECK_IDS } from '../tools/process/audit.mjs';
// @ts-expect-error
import { SCENARIOS } from '../tools/process/uicheck/scenarios.mjs';

describe('the map from goals to tests', () => {
  const map = loadMap();
  it('has no problem', () => expect(mapProblems(map, SCENARIOS.map((s: { name: string }) => s.name), CHECK_IDS)).toEqual([]));
  it('every goal has requirements, and every capability a name', () => {
    expect(map.goals.length).toBeGreaterThanOrEqual(9);
    for (const r of map.reqs) expect(map.caps[r.cap], r.id).toBeTruthy();
  });
  it('the release plan covers every finding the release must close (docs/TASKS.md)', () => expect(planProblems(map, loadPlan())).toEqual([]));
  it('every ui-check scenario says in plain words what a user does and sees', () => {
    for (const s of SCENARIOS) expect(s.does.length, s.name).toBeGreaterThan(30);
  });
});
