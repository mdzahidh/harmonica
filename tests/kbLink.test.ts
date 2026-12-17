// @vitest-environment happy-dom
// F47: the book is its own chunk, loaded in the background; a click before it has arrived shows the spinner, then the book.
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';

describe('the book loads apart from the main screen (F47)', () => {
  it('opening the book before it has arrived shows one spinner with a label, then the book at its address', async () => {
    const link = await import('../src/view/kbLink');
    link.open('harmonics');
    const wait = document.querySelector('.busy-over');
    expect(wait?.querySelector('.spin')).not.toBeNull();
    expect(wait?.textContent).toBe('Opening the book…');
    const kb = await link.loadBook();
    await new Promise(r => setTimeout(r, 0));
    expect(document.querySelector('.busy-over')).toBeNull();
    expect(document.querySelector('aside.kb')?.hasAttribute('hidden')).toBe(false);
    expect(kb.kbAt()).toMatch(/^book:ch01/);
    kb.close();
  });
  it('F61: the book opens again where the reader left it; opened from the app elsewhere, Back returns there', async () => {
    const kb = await import('../src/view/kbLink').then(l => l.loadBook());
    kb.open('book:ch05#five-limit'); kb.close();
    kb.open();
    expect(kb.kbAt()).toBe('book:ch05#five-limit');
    expect(localStorage.getItem('tonnetz-book-place')).toBe('book:ch05#five-limit');
    kb.close();
    kb.open('harmonics');                          // an ⓘ in the app: the book opens at its article
    expect(kb.kbAt()).toMatch(/^book:ch01/);
    const back = document.querySelector<HTMLButtonElement>('aside.kb button[aria-label="Back"]')!;
    expect(back.hidden).toBe(false);
    back.click();
    expect(kb.kbAt()).toBe('book:ch05#five-limit');
    kb.close();
  });
  it('the main screen imports the book only through kbLink, and kbLink only by a dynamic import', () => {
    for (const f of ['main', 'info', 'guide', 'keyBasics', 'bluesPanel']) {
      const src = readFileSync(`src/view/${f}.ts`, 'utf8');
      expect(src, f).not.toMatch(/from '\.\/kb'|from '\.\.\/book\//);
    }
    const lk = readFileSync('src/view/kbLink.ts', 'utf8');
    expect(lk).toMatch(/import\('\.\/kb'\)/);
    expect(lk.replace(/import type [^\n]*\n/g, '')).not.toMatch(/from '\.\/kb'|from '\.\.\/book\//);
  });
});
