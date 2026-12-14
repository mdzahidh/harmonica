import { describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
// @ts-expect-error: a plain .mjs process tool
import { verdict } from '../tools/process/guard-bash.mjs';

const run = (command: string, off = false) => verdict({ tool_input: { command, ...(off ? { dangerouslyDisableSandbox: true } : {}) } });

describe('the Bash guard: no command stops a batch run to ask for permission (CLAUDE.md, Running commands)', () => {
  it('refuses the three forms that ask', () => {
    expect(run('bash bin/ui-check --only td-words', true)).toMatch(/sandbox off/);
    for (const c of ['rm tests/zz-a.test.ts', 'node x.mjs; rm zz-x.mjs', 'ls && rm -f a', 'find . | xargs rm', 'echo $(rm a)', 'if true; then rm a; fi'])
      expect(run(c), c).toMatch(/No rm/);
    for (const c of ['cd /path/to/repo && bash bin/ui-check --only x', 'npx tsc --noEmit && bash bin/shot /', 'bash bin/audit | tail', 'bash bin/ui-check; echo done'])
      expect(run(c), c).toMatch(/alone/);
  });
  it('passes what runs without asking', () => {
    for (const c of ['bash bin/ui-check --only td-words,one-name', "bash bin/shot '/?view=blues&kb=bluesBasics' --name x", 'bash bin/audit --quick',
      'bash bin/tidy tests/zz-probe.test.ts', 'npx vitest run && git status --short', 'git rm -q old.txt', "grep -n 'rm a; b' file", 'echo "x; rm y" > $TMPDIR/n', 'npm run check:story'])
      expect(run(c), c).toBeNull();
  });
  it('as a hook: reads the tool call on stdin and answers with a refusal, or nothing', () => {
    const hook = (input: unknown) => execFileSync('node', ['tools/process/guard-bash.mjs'], { input: JSON.stringify(input) }).toString();
    expect(JSON.parse(hook({ tool_name: 'Bash', tool_input: { command: 'rm a' } })).hookSpecificOutput).toMatchObject({ hookEventName: 'PreToolUse', permissionDecision: 'deny' });
    expect(hook({ tool_name: 'Bash', tool_input: { command: 'ls' } })).toBe('');
    expect(execFileSync('node', ['tools/process/guard-bash.mjs'], { input: 'not json' }).toString()).toBe('');
  });
});
