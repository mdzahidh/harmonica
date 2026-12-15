// The design tokens (F15, F22, ART-1, ART-3): the app's one look is one set of tokens; the colors that carry meaning
// are not tokens, and no neutral is written out anywhere else.
import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';

const css = readFileSync('src/view/style.css', 'utf8');
const blocks = [...css.matchAll(/(:root(?:, \[data-theme="[a-z]+"\])?)\s*\{([^}]*)\}/g)];
const tokens = new Set(blocks.flatMap(b => [...b[2].matchAll(/(--[a-z0-9-]+):/g)].map(m => m[1])));

describe('ART-1, ART-3: one set of design tokens, and the colors with meaning are not tokens', () => {
  it('the tokens are set once, with Nouveau\'s values (F22), and no other theme is left', () => {
    expect(tokens.size).toBeGreaterThan(15);
    expect(css).not.toMatch(/\[data-theme=/);
    expect(existsSync('src/view/themes.css') || existsSync('src/view/themes.ts')).toBe(false);
    expect(css).toMatch(/--bg: #f5f0e4;/);
    expect(css).toMatch(/--accent: #3d6457;/);
  });
  it('outside the token blocks, a color written out is one that carries meaning (warnings, home, avoid, the blues), never a neutral', () => {
    const MEANING = ['#15803d', '#6b5a2e', '#6d28d9', '#78350f', '#92400e', '#b42318', '#b45309', '#b7791f', '#c2410c', '#c53030', '#dc2626',
      '#e0a526', '#e7f5ec', '#f0c9c4', '#f0d58c', '#f2b8b8', '#f6c768', '#fca5a5', '#fde68a', '#fde9c8', '#fdf0dc', '#fdf5f4', '#fdf6e3', '#fef3c7', '#fff8e6'];
    const rest = css.replace(/:root(?:, \[data-theme="[a-z]+"\])?\s*\{[^}]*\}/g, '');
    const used = [...new Set([...rest.matchAll(/#[0-9a-fA-F]{3,8}\b/g)].map(m => m[0].toLowerCase()))];
    expect(used.filter(h => !MEANING.includes(h))).toEqual([]);
  });
  it('no token is named for the colour code, the major/minor or function fills', () => {
    for (const k of tokens) expect(k).not.toMatch(/major|minor|fn|td|vl|parula/);
  });
});
