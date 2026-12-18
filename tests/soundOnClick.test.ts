// @vitest-environment happy-dom
// DO-8: sound plays only when the user starts it. Every chapter of the book, drawn at every level, opens no audio
// context (a browser makes sound only through one); a play button's click is what opens it.
import { describe, expect, it } from 'vitest';
import { ALL_CHAPTERS } from '../src/book/book';

const hooks = (level: 'beginner' | 'intermediate' | 'advanced') => ({ markdown: (t: string) => { const p = document.createElement('p'); p.textContent = t; return [p]; }, level, show() {}, go() {} });

describe('DO-8: sound only on the user’s action', () => {
  it('drawing every chapter at every level opens no audio context; a play button’s click does', async () => {
    let made = 0;
    class P { value = 0; setValueCurveAtTime() {} setTargetAtTime() {} cancelScheduledValues() {} setValueAtTime() {} linearRampToValueAtTime() {} }
    class Node { connect() {} disconnect() {} }
    class Ctx { currentTime = 0; sampleRate = 48000; state = 'running'; destination = new Node();
      constructor() { made++; }
      createGain() { return Object.assign(new Node(), { gain: new P() }); }
      createOscillator() { return Object.assign(new Node(), { frequency: new P(), type: '', start() {}, stop() {}, addEventListener() {} }); }
      createDynamicsCompressor() { return Object.assign(new Node(), { threshold: new P(), knee: new P(), ratio: new P(), attack: new P(), release: new P() }); }
      resume() { return Promise.resolve(); } }
    Object.assign(window, { AudioContext: Ctx });
    const { renderChapter } = await import('../src/book/render');
    let buttons = 0;
    for (const c of ALL_CHAPTERS) for (const lv of ['beginner', 'intermediate', 'advanced'] as const) {
      const page = document.createElement('article'); document.body.append(page);
      const stop = renderChapter(page, c, hooks(lv));
      buttons += page.querySelectorAll('button.book-listen').length;
      expect(made, `${c.id} at ${lv}`).toBe(0);
      stop(); page.remove();
    }
    expect(buttons).toBeGreaterThan(0);
    // and a click on a listen button is what makes the sound
    const page = document.createElement('article'); document.body.append(page);
    const c = ALL_CHAPTERS.find(x => { const p = document.createElement('article'); const s = renderChapter(p, x, hooks('advanced')); const has = !!p.querySelector('button.book-listen'); s(); return has; })!;
    const stop = renderChapter(page, c, hooks('advanced'));
    page.querySelector<HTMLButtonElement>('button.book-listen')!.click();
    expect(made).toBe(1);
    stop(); page.remove();
  });
});
