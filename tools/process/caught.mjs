// What caught each fix: the count of the commits' `Caught-by:` lines (review, unit, snapshot, ui-check:<scenario>,
// nightly …), so a check that never catches anything can be seen and trimmed. A fix commit names what caught the
// bug in that line (CLAUDE.md, Running the checks). Usage: node tools/process/caught.mjs [since-ref]
import { execFileSync } from 'node:child_process';
import { ROOT } from './lib.mjs';

const since = process.argv[2], range = since ? [`${since}..HEAD`] : [];
const log = execFileSync('git', ['log', ...range, '--format=%h%x09%(trailers:key=Caught-by,valueonly,separator=%x2C)%x09%s'], { cwd: ROOT, encoding: 'utf8' });
const by = new Map(); let fixes = 0;
for (const line of log.split('\n')) {
  const [h, caught, subject] = line.split('\t');
  if (!caught?.trim()) continue;
  fixes++;
  for (const c of caught.split(',').map(x => x.trim()).filter(Boolean)) {
    const kind = c.split(':')[0];
    const e = by.get(kind) ?? { n: 0, eg: [] }; e.n++; if (e.eg.length < 3) e.eg.push(`${h} ${c} ${subject.slice(0, 60)}`); by.set(kind, e);
  }
}
console.log(`fixes with a Caught-by line${since ? ` since ${since}` : ''}: ${fixes}`);
for (const [k, e] of [...by].sort((a, b) => b[1].n - a[1].n)) console.log(`  ${k.padEnd(10)} ${String(e.n).padStart(3)}   e.g. ${e.eg.join(' · ')}`);
