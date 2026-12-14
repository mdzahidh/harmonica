// bin/goal-health: how well the app meets its goals (docs/GOALS.md §6), and the dashboard.
//
//   bin/goal-health             run the unit tests, read the last ui-check and audit, print each goal's score
//   bin/goal-health --last      the same from the last results, running nothing
//   bin/goal-health --features  every feature under its capability, with its tests per browser
//   bin/goal-health --json      the scores as JSON (the nightly run reads it)
//
// The dashboard is .goal-health/index.html, rebuilt on every run.
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { FILES, OUT, ROOT, TARGETS, WEIGHT, commit, loadMap, mapProblems, now, openFindings, readJson, write } from './lib.mjs';
import { CHECK_IDS } from './audit.mjs';
import { SCENARIOS } from './uicheck/scenarios.mjs';

export function runUnit() {
  write(OUT.unit, '{}');
  spawnSync('npx', ['vitest', 'run', '--reporter=json', `--outputFile=${OUT.unit}`], { cwd: ROOT, stdio: 'ignore' });
}

/** The result of one link: 'pass', 'fail', 'none' (not run yet, or not on that browser), 'known' (fails, and an
 *  open finding says so). */
function linkResult(l, unit, ui, audit, target) {
  if (l.kind === 'unit') {
    const file = (unit.testResults || []).find(f => f.name.endsWith('/' + l.file));
    const tests = file ? file.assertionResults.filter(a => a.title === l.name || a.ancestorTitles.includes(l.name)) : [];
    return !tests.length ? 'none' : tests.every(a => a.status === 'passed') ? 'pass' : 'fail';
  }
  if (l.kind === 'audit') { const c = audit?.checks?.[l.name]; return !c || c.skipped ? 'none' : c.ok ? 'pass' : 'fail'; }
  const s = ui?.targets?.[target]?.scenarios?.[l.name];
  return !s ? 'none' : s.ok ? 'pass' : s.known ? 'known' : 'fail';
}

export function health(map, unit, ui, audit) {
  const open = openFindings(map);
  const reqs = map.reqs.map(r => {
    const results = r.links.map(l => ({ ...l, on: l.kind === 'ui' ? Object.fromEntries(TARGETS.map(t => [t, linkResult(l, unit, ui, audit, t)])) : { all: linkResult(l, unit, ui, audit) } }));
    const all = results.flatMap(l => Object.values(l.on)), found = open[r.id] || [];
    const fails = all.some(x => x === 'fail' || x === 'known'), high = found.some(f => f.sev === 'High');
    let score, why;
    if (r.status === '⬜') [score, why] = [0, 'a gap'];
    else if (fails) [score, why] = [0, 'a linked test fails'];
    else if (high) [score, why] = [0, 'an open High finding'];
    else if (r.status === '🟡') [score, why] = [0.5, 'partly built'];
    else if (!r.links.length) [score, why] = [0.5, 'no automated test'];
    else if (found.length) [score, why] = [0.5, 'an open finding'];
    else if (all.includes('none')) [score, why] = [0.5, 'a test not run yet'];
    else [score, why] = [1, ''];
    return { ...r, results, findings: found, score, why };
  });
  const roll = list => { const w = list.reduce((s, r) => s + WEIGHT[r.pri], 0); return w ? Math.round(100 * list.reduce((s, r) => s + r.score * WEIGHT[r.pri], 0) / w) : null; };
  return {
    when: now(), commit: commit(), reqs,
    goals: map.goals.map(g => ({ ...g, score: roll(reqs.filter(r => r.goals.includes(g.id))), n: reqs.filter(r => r.goals.includes(g.id)).length })),
    caps: Object.entries(map.caps).map(([id, name]) => ({ id, name, score: roll(reqs.filter(r => r.cap === id)) })),
    features: map.features.map(f => ({ ...f, score: roll(reqs.filter(r => f.reqs.includes(r.id))) })),
    untested: reqs.filter(r => r.status !== '⬜' && !r.links.length).map(r => r.id),
  };
}

// ------------------------------------------------------------------------------------------------ the dashboard
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
const bar = s => s === null ? '<span class="na">no requirements</span>' : `<span class="bar"><i style="width:${s}%" class="${s >= 80 ? 'good' : s >= 50 ? 'mid' : 'low'}"></i></span><b class="pct">${s}%</b>`;
const dot = x => `<span class="dot ${x}" title="${{ pass: 'passes', fail: 'fails', known: 'fails; an open finding says so', none: 'not run yet' }[x]}"></span>`;

function dashboard(h, map, problems, ui, audit, prev) {
  const delta = g => { const p = prev?.goals?.find(x => x.id === g.id)?.score; return p == null || g.score == null || p === g.score ? '' : `<span class="delta">${g.score > p ? '+' : ''}${g.score - p}</span>`; };
  const reqRow = r => `<tr><td class="id">${r.id}</td><td>${md(r.text)}${r.findings.length ? `<div class="found">Open findings: ${r.findings.map(f => `<span class="sev ${f.sev}">${f.id}</span>`).join(' ')}</div>` : ''}</td><td>${r.pri}</td><td>${r.status}</td><td class="tests">${
    r.results.map(l => `<div>${Object.values(l.on).map(dot).join('')} <span class="k">${l.kind === 'unit' ? l.alias : l.kind === 'ui' ? 'ui-check' : 'audit'}</span> ${esc(l.name)}</div>`).join('') || '<span class="na">none</span>'}${r.manual ? `<div class="na">manual: ${esc(r.manual)}</div>` : ''}</td><td class="score s${r.score * 2}" title="${r.why}">${r.score}</td></tr>`;
  const part = rs => { const w = rs.reduce((t, r) => t + WEIGHT[r.pri], 0); return w ? Math.round(100 * rs.reduce((t, r) => t + r.score * WEIGHT[r.pri], 0) / w) : null; };   // the capability's score over this goal's requirements only
  const capBlock = (c, rs) => `<details><summary><span class="chev"></span><span class="cap">${c.id}</span> ${esc(c.name)} ${bar(part(rs))}</summary><table><tr><th>ID</th><th>Requirement</th><th>Pri</th><th></th><th>Verified by (${TARGETS.join(', ')} for ui-check)</th><th>Score</th></tr>${rs.map(reqRow).join('')}</table></details>`;
  const goalBlock = g => { const rs = h.reqs.filter(r => r.goals.includes(g.id)), cs = h.caps.filter(c => rs.some(r => r.cap === c.id));
    return `<details class="goal"><summary><span class="chev"></span><span class="gid">${g.id}</span><span class="gname">${esc(g.name)}</span>${bar(g.score)}${delta(g)}</summary><p class="line">${md(g.line)}</p>${cs.map(c => capBlock(c, rs.filter(r => r.cap === c.id))).join('')}</details>`; };
  const scen = SCENARIOS.map(s => `<tr><td class="id">${s.name}</td><td>${esc(s.does)}${s.finding ? ` <span class="na">(${s.finding})</span>` : ''}</td>${TARGETS.map(t => { const r = ui?.targets?.[t]?.scenarios?.[s.name]; return `<td>${dot(!r ? 'none' : r.ok ? 'pass' : r.known ? 'known' : 'fail')}${r && !r.ok ? `<div class="na">${esc((r.detail || '').slice(0, 300))}</div>` : ''}</td>`; }).join('')}</tr>`).join('');
  const openF = map.findings.filter(f => f.open), sevN = s => openF.filter(f => f.sev === s).length;
  const html = `<!doctype html><meta charset="utf-8"><title>Tonnetz: goal health</title><meta name="viewport" content="width=device-width, initial-scale=1">
<style>
:root{--bg:#fbfaf7;--ink:#1f2328;--soft:#5b6370;--line:#e3dfd6;--card:#fff;--good:#2f7d4f;--mid:#b7791f;--low:#b83232}
@media (prefers-color-scheme:dark){:root{--bg:#16181c;--ink:#e8e6e1;--soft:#a3a8b0;--line:#30343b;--card:#1d2025;--good:#5cba82;--mid:#e0a94a;--low:#ef6b6b}}
body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:1180px;margin:0 auto;padding:28px 20px 60px}h1{font:600 26px/1.2 ui-serif,Georgia,serif;margin:0 0 4px}h2{font:600 19px ui-serif,Georgia,serif;margin:34px 0 10px}
.meta,.na,.line{color:var(--soft)}.na{font-size:13px}.line{margin:2px 0 12px 22px}
details{background:var(--card);border:1px solid var(--line);border-radius:10px;margin:8px 0;padding:0 14px}details details{margin:6px 0 10px;background:transparent}
summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;padding:11px 0}summary::-webkit-details-marker{display:none}
.chev{width:8px;height:8px;border-right:2px solid var(--ink);border-bottom:2px solid var(--ink);transform:rotate(-45deg);transition:transform .15s;flex:none;margin:0 4px 0 2px}
details[open]>summary>.chev{transform:rotate(45deg)}
.gid,.cap,.id{font:600 13px ui-monospace,Menlo,monospace}.gname{font-weight:600;flex:1}.cap{color:var(--soft)}
.bar{display:inline-block;width:150px;height:8px;border-radius:4px;background:var(--line);overflow:hidden;margin-left:auto}.bar i{display:block;height:100%}
.good{background:var(--good)}.mid{background:var(--mid)}.low{background:var(--low)}.pct{width:44px;text-align:right}.delta{color:var(--soft);font-size:13px;width:28px}
table{border-collapse:collapse;width:100%;margin:0 0 12px;font-size:14px}th{text-align:left;color:var(--soft);font-weight:500;font-size:12px}td,th{border-top:1px solid var(--line);padding:7px 8px;vertical-align:top}
.tests div{margin:1px 0}.k{color:var(--soft);font-size:12px}.score{font-weight:600;text-align:right}.s0{color:var(--low)}.s1{color:var(--mid)}.s2{color:var(--good)}
.dot{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:3px;vertical-align:-1px}.dot.pass{background:var(--good)}.dot.fail{background:var(--low)}.dot.known{background:transparent;border:2px solid var(--low);box-sizing:border-box}.dot.none{background:var(--line)}
.sev{font:600 12px ui-monospace,Menlo,monospace;padding:1px 6px;border-radius:9px;border:1px solid currentColor}.sev.High{color:var(--low)}.sev.Medium{color:var(--mid)}.sev.Low{color:var(--soft)}
.found{margin-top:4px;font-size:13px;color:var(--soft)}code{font:13px ui-monospace,Menlo,monospace}.tiles{display:flex;gap:12px;flex-wrap:wrap;margin:16px 0}
.tile{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px 16px;min-width:120px}.tile b{display:block;font-size:22px}ul{margin:6px 0;padding-left:22px}
</style><main>
<h1>Tonnetz: goal health</h1><div class="meta">${h.when} · ${h.commit} · goal → capability → requirement → test (docs/GOALS.md)</div>
<div class="tiles"><div class="tile"><b>${h.reqs.length}</b>requirements</div><div class="tile"><b>${h.reqs.filter(r => r.score === 1).length}</b>fully met</div>
<div class="tile"><b style="color:var(--low)">${sevN('High')}</b>open High findings</div><div class="tile"><b>${sevN('Medium')}</b>open Medium</div><div class="tile"><b>${sevN('Low')}</b>open Low</div>
<div class="tile"><b>${h.untested.length}</b>built, no automated test</div><div class="tile"><b>${problems.length}</b>problems in the map</div></div>
<h2>Goals</h2>${h.goals.map(goalBlock).join('')}
<h2>UI scenarios</h2><div class="meta">What a user does and sees, walked in each browser by bin/ui-check. A ring means it fails and an open finding already says so.</div>
<table><tr><th>Scenario</th><th>What it walks</th>${TARGETS.map(t => `<th>${t}${ui?.targets?.[t] ? `<div>${esc(ui.targets[t].when)} · ${esc(ui.targets[t].commit)}</div>` : ''}</th>`).join('')}</tr>${scen}</table>
${TARGETS.map(t => ui?.targets?.[t]?.rules?.length ? `<details><summary><span class="chev"></span>${ui.targets[t].rules.length} UI-rule findings in ${t}</summary><ul>${ui.targets[t].rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul></details>` : '').join('')}
<h2>Audit</h2><div class="meta">${audit ? `Automated audit of ${esc(audit.when)} on ${esc(audit.commit)}${audit.quick ? ' (quick)' : ''}: ${['High', 'Medium', 'Low'].map(s => `${audit.findings.filter(f => f.sev === s).length} ${s}`).join(' · ')}` : 'No automated audit has run yet (bin/audit).'}</div>
${audit ? `<table><tr><th>Check</th><th>Sev</th><th>Finding</th></tr>${audit.findings.map(f => `<tr><td class="id">${esc(f.check)}</td><td><span class="sev ${f.sev}">${f.sev}</span></td><td>${md(f.what)}</td></tr>`).join('') || '<tr><td colspan="3" class="na">No findings.</td></tr>'}</table>` : ''}
<h2>Open review findings</h2><div class="meta">The musician's and teacher's review (AUDIT.md). The register is audits/FINDINGS.md; each report has the evidence.</div>
<table><tr><th>ID</th><th>Sev</th><th>Finding</th><th>Requirement</th><th>Report</th></tr>${openF.map(f => `<tr><td class="id">${esc(f.id)}</td><td><span class="sev ${f.sev}">${f.sev}</span></td><td>${md(f.what)}</td><td class="id">${f.reqs.join(', ')}</td><td class="na">${esc(f.report)}</td></tr>`).join('')}</table>
${problems.length ? `<h2>Problems in the map</h2><ul>${problems.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
</main>`;
  write(OUT.dashboard, html);
}

// ------------------------------------------------------------------------------------------------------ run
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = new Set(process.argv.slice(2));
  if (args.has('--help')) { console.log('bin/goal-health [--last] [--features] [--json]   (see the top of tools/process/goal-health.mjs)'); process.exit(0); }
  if (!args.has('--last')) runUnit();
  const map = loadMap(), problems = mapProblems(map, SCENARIOS.map(s => s.name), CHECK_IDS);
  const unit = readJson(OUT.unit, {}), ui = readJson(OUT.ui), audit = readJson(OUT.audit), prev = readJson(OUT.health);
  const h = health(map, unit, ui, audit);
  dashboard(h, map, problems, ui, audit, prev);
  write(OUT.health, JSON.stringify({ when: h.when, commit: h.commit, goals: h.goals.map(g => ({ id: g.id, score: g.score })), features: h.features.map(f => ({ name: f.name, score: f.score })), untested: h.untested, problems }, null, 1));
  if (args.has('--json')) { console.log(JSON.stringify({ goals: h.goals, untested: h.untested, problems })); process.exit(0); }
  const pad = (s, n) => String(s).padEnd(n);
  console.log(`Goal health · ${h.when} · ${h.commit}\n`);
  for (const g of h.goals) console.log(`  ${pad(g.id, 4)} ${pad(g.score === null ? '  –' : String(g.score).padStart(3) + '%', 5)} ${g.name}  (${g.n} requirements)`);
  if (args.has('--features')) for (const [cap, name] of Object.entries(map.caps)) {
    console.log(`\n${cap} — ${name}`);
    for (const f of h.features.filter(f => f.cap === cap)) {
      console.log(`  ${pad(f.name, 26)} ${String(f.score ?? '–').padStart(3)}%  ${f.reqs.join(', ')}`);
      for (const r of h.reqs.filter(r => f.reqs.includes(r.id))) for (const l of r.results)
        console.log(`      ${pad(r.id, 9)} ${pad(l.kind === 'unit' ? l.alias : l.kind, 9)} ${Object.entries(l.on).map(([t, x]) => (t === 'all' ? '' : t + ' ') + x).join(' · ')}  ${l.name}`);
    }
  }
  const unitFails = (unit.testResults || []).flatMap(f => f.assertionResults.filter(a => a.status === 'failed').map(a => a.fullName));
  if (unitFails.length) console.log(`\nFailing unit tests (${unitFails.length}):\n` + unitFails.map(x => '  ' + x).join('\n'));
  if (h.untested.length) console.log(`\nBuilt, with no automated test (${h.untested.length}): ${h.untested.join(', ')}`);
  if (problems.length) console.log(`\nProblems in the map (${problems.length}):\n` + problems.map(x => '  ' + x).join('\n'));
  const open = map.findings.filter(f => f.open);
  console.log(`\nOpen review findings: ${['High', 'Medium', 'Low'].map(s => `${open.filter(f => f.sev === s).length} ${s}`).join(' · ')}   (${FILES.findings})`);
  console.log(`Dashboard: ${OUT.dashboard}`);
}
