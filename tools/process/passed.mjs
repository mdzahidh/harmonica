// What has passed on which code: bin/test, bin/ui-check and bin/audit each note a pass here, with the code it was on
// (git's id of the committed tree, taken only when nothing is uncommitted), so that bin/deploy runs a check again only
// when the code has changed since it last passed. A run on uncommitted changes notes nothing.
//
//   node tools/process/passed.mjs note <kind>       note that <kind> has passed on the code as it is now
//   node tools/process/passed.mjs has <kind> [...]  exit 0 if any of these kinds passed on the code as it is now
//
// Kinds: test (the whole bin/test), ui:<browser>:<full|sample|smoke> (a whole ui-check, or its smoke set, with no
// failure an open finding does not explain), audit (no High finding).
import { pathToFileURL } from 'node:url';
import { git, now, readJson, write } from './lib.mjs';

const FILE = '.passed.json';

/** the committed code's id, or null while anything is uncommitted (the same rule as bin/deploy's) */
export const codeId = () => (git('status', '--porcelain') ? null : git('rev-parse', 'HEAD^{tree}') || null);

export function note(kind) {
  const id = codeId(); if (!id) return false;
  const all = readJson(FILE, {}); all[kind] = { code: id, when: now() };
  write(FILE, JSON.stringify(all, null, 1)); return true;
}

/** the first of these kinds that passed on the code as it is now: { kind, when }, or null */
export function passed(...kinds) {
  const id = codeId(), all = readJson(FILE, {}); if (!id) return null;
  for (const k of kinds) if (all[k]?.code === id) return { kind: k, when: all[k].when };
  return null;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [cmd, ...kinds] = process.argv.slice(2);
  if (cmd === 'note' && kinds.length === 1) process.exit(note(kinds[0]) ? 0 : 0);
  if (cmd === 'has' && kinds.length) { const p = passed(...kinds); if (p) console.log(`already passed on this code (${p.kind}, ${p.when})`); process.exit(p ? 0 : 1); }
  console.error('node tools/process/passed.mjs note <kind> | has <kind> [...]'); process.exit(2);
}
