// The themes (F15, ART-1, ART-3): one set of design tokens; a theme is a set of values for them and never changes a
// color that carries meaning; the switcher is offered in development (or with ?themes) only.
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { THEMES, startTheme, themesOn } from '../src/view/themes';

const css = readFileSync('src/view/style.css', 'utf8'), themesCss = readFileSync('src/view/themes.css', 'utf8');
const blocks = [...(css + themesCss).matchAll(/((?::root|\[data-theme="[a-z]+"\])(?:, \[data-theme="[a-z]+"\])?)\s*\{([^}]*)\}/g)];
const tokens = (sel: RegExp) => new Set(blocks.filter(b => sel.test(b[1])).flatMap(b => [...b[2].matchAll(/(--[a-z0-9-]+):/g)].map(m => m[1])));

describe('ART-3: themes are token sets, and the colors with meaning are no theme’s', () => {
  it('each theme sets every token the default sets, and the stylesheet styles a theme by those tokens only', () => {
    const base = tokens(/\[data-theme="studio"\]/);
    expect(base.size).toBeGreaterThan(15);
    for (const t of THEMES) expect([...base].filter(k => !tokens(new RegExp(`\\[data-theme="${t.id}"\\]`)).has(k)), t.id).toEqual([]);
  });
  it('outside the token blocks, a color written out is one that carries meaning (warnings, home, avoid, the blues), never a neutral', () => {
    const MEANING = ['#15803d', '#6b5a2e', '#6d28d9', '#78350f', '#92400e', '#b42318', '#b45309', '#b7791f', '#c2410c', '#c53030', '#dc2626',
      '#e0a526', '#e7f5ec', '#f0c9c4', '#f0d58c', '#f2b8b8', '#f6c768', '#fca5a5', '#fde68a', '#fde9c8', '#fdf0dc', '#fdf5f4', '#fdf6e3', '#fef3c7', '#fff8e6'];
    const rest = css.replace(/(?::root|\[data-theme="[a-z]+"\])(?:, \[data-theme="[a-z]+"\])?\s*\{[^}]*\}/g, '');
    const used = [...new Set([...rest.matchAll(/#[0-9a-fA-F]{3,8}\b/g)].map(m => m[0].toLowerCase()))];
    expect(used.filter(h => !MEANING.includes(h))).toEqual([]);
  });
  it('themes.css holds token blocks and comments only, so a new theme changes nothing else', () => {
    const rest = themesCss.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\[data-theme="[a-z]+"\]\s*\{[^}]*\}/g, '').trim();
    expect(rest).toBe('');
    for (const b of themesCss.matchAll(/\[data-theme="[a-z]+"\]\s*\{([^}]*)\}/g)) expect(b[1].replace(/--[a-z0-9-]+:[^;]*;/g, '').trim()).toBe('');
  });
  it('the text keeps one font in every theme: the map fits its names by their width, so no theme changes a size', () => {
    const ui = [...(css + themesCss).matchAll(/--font-ui:([^;]*);/g)].map(m => m[1].trim());
    expect(new Set(ui).size).toBe(1);
  });
  it('every theme in the switcher has its token block, and every block its place in the switcher', () => {
    const ids = [...(css + themesCss).matchAll(/\[data-theme="([a-z]+)"\]/g)].map(m => m[1]);
    expect([...new Set(ids)].sort()).toEqual(THEMES.map(t => t.id).sort());
  });
  it('no theme sets a token for the colour code, the major/minor or function fills, or home', () => {
    for (const t of THEMES) for (const k of tokens(new RegExp(`\\[data-theme="${t.id}"\\]`))) expect(k, t.id).not.toMatch(/home|major|minor|fn|td|vl|parula/);
  });
  it('the switcher is offered in development or with ?themes; otherwise the default, whatever was picked before', () => {
    expect(themesOn(true, '')).toBe(true);
    expect(themesOn(false, '?themes')).toBe(true);
    expect(themesOn(false, '?chord=G')).toBe(false);
    expect(startTheme(false, 'score')).toBe('nouveau');   // F22: Nouveau is the default
    expect(startTheme(true, 'score')).toBe('score');
    expect(startTheme(true, 'nonsense')).toBe('nouveau');
    // (?theme=bauhaus opens on that theme, over the one picked before)
    expect(themesOn(false, '?theme=bauhaus')).toBe(true);
    expect(startTheme(true, 'score', 'bauhaus')).toBe('bauhaus');
    expect(startTheme(true, 'score', 'nonsense')).toBe('score');
  });
});
