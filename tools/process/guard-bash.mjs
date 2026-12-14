// A PreToolUse hook on Bash (.claude/settings.json): refuses, before it runs, a command that would stop a batch
// run to ask Zahid for permission (CLAUDE.md, "Running commands"). A refusal comes back to the agent at once with
// the reason and the right way, so nothing waits. Rules:
//   1. the sandbox is never turned off (a bin tool that failed with a sandbox error was chained: run it alone);
//   2. no rm (it always asks): bash bin/tidy <file> removes a temporary tests/zz-* file;
//   3. bin/ui-check, shot, audit and nightly run alone, never chained (only then do they leave the sandbox).
// Anything it cannot read passes: the guard never blocks by accident.
import { readFileSync } from 'node:fs';

export function verdict(input) {
  const cmd = String(input?.tool_input?.command ?? ''), off = input?.tool_input?.dangerouslyDisableSandbox === true;
  if (off) return 'Never turn the sandbox off: it asks Zahid for permission (CLAUDE.md, "Running commands"). '
    + 'If a bin tool failed with a sandbox error, it was chained: run it alone, as `bash bin/<name> …`.';
  // the command with its quoted parts blanked, so that '…&…' or "a; b" in an argument is not read as shell syntax
  const bare = cmd.replace(/'[^']*'/g, "''").replace(/"(?:\\.|[^"\\])*"/g, '""');
  if (/(^|[;&|(\n`]|\$\(|\b(xargs|exec|sudo|then|do|else)\s)\s*rm(\s|$)/.test(bare))
    return 'No rm: it always asks Zahid for permission. Remove a temporary file by name with `bash bin/tidy tests/zz-<name>` '
      + '(or ./zz-<name>); put other temporary files in $TMPDIR, which needs no cleanup.';
  if (/\bbin\/(ui-check|shot|audit|nightly)\b/.test(bare) && /[;&|\n`]|\$\(/.test(bare.trim()))
    return 'Run bin/ui-check, bin/shot, bin/audit and bin/nightly alone, as their own command (no &&, ;, | or cd before them): '
      + 'only then do they leave the sandbox without asking. Split this into separate commands.';
  return null;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  let input = null;
  try { input = JSON.parse(readFileSync(0, 'utf8')); } catch { process.exit(0); }
  const why = verdict(input);
  if (why) process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: why } }));
  process.exit(0);
}
