// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PUBLISHED_HOST, UMAMI_ID, UMAMI_SRC, count, startCounting } from '../src/view/analytics';

const scripts = () => [...document.querySelectorAll(`script[src="${UMAMI_SRC}"]`)];
afterEach(() => { scripts().forEach(s => s.remove()); delete (globalThis as { umami?: unknown }).umami; });

describe('PRIV-1: anonymous visit counts, on the published site only', () => {
  it('a local run, a test or a build served elsewhere loads no counter and sends nothing', () => {
    for (const host of ['localhost', '127.0.0.1', 'example.org', '']) expect(startCounting(host, document)).toBe(false);
    expect(scripts()).toHaveLength(0);
  });
  it('the published site loads the counter once: its id, no auto-tracking of address changes, its own domain only', () => {
    expect(startCounting(PUBLISHED_HOST, document)).toBe(true);
    expect(startCounting(PUBLISHED_HOST, document)).toBe(false);
    const [s] = scripts();
    expect(scripts()).toHaveLength(1);
    expect(s.getAttribute('data-website-id')).toBe(UMAMI_ID);
    expect(s.getAttribute('data-auto-track')).toBe('false');
    expect(s.getAttribute('data-domains')).toBe(PUBLISHED_HOST);
  });
  it('an action is counted by its name alone, and counting never breaks the app (no counter, or one that throws)', () => {
    expect(() => count('open-book')).not.toThrow();
    const track = vi.fn();
    (globalThis as { umami?: unknown }).umami = { track };
    count('view-blues');
    expect(track).toHaveBeenCalledWith('view-blues');
    (globalThis as { umami?: unknown }).umami = { track: () => { throw new Error('blocked'); } };
    expect(() => count('level-beginner')).not.toThrow();
  });
});
