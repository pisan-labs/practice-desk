/** Pressing things at random on the drawn page. Three test files share it, so that they run side by side. */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DESKS, DESK_IDS } from '../src/core/desks';
import type { DeskId } from '../src/core/types';
import { mountApp } from '../src/ui/app';
import { demoAccount } from '../src/lib/demo-account';

/** The same numbers every time, so that a failure can be repeated. */
const random = (seed: number) => (n: number): number => {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return Math.floor((seed / 2147483648) * n);
};
export function pressAtRandom(ids: readonly DeskId[], presses = 1500, mustSee: readonly string[] = []): void {
  let root: HTMLElement;
  const text = (): string => root.textContent.replace(/\s+/g, ' ');
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal('scrollTo', () => undefined);
    Element.prototype.scrollIntoView = () => undefined;
    document.body.innerHTML = '<div id="app"></div>';
    root = document.getElementById('app')!;
    mountApp(root, true).attach(demoAccount());
  });
  describe('pressing things at random', () => {
    it.each(ids)('%s never breaks, never gets stuck and says why for every result', async (id) => {
      await Promise.resolve();
      const headings = new Set<string>();
      const rnd = random(DESK_IDS.indexOf(id) + 7);
      let results = 0;
      for (let i = 0; i < presses; i++) {
        // The pretended account answers a moment later, as the real one does.
        if (i % 5 === 0) await new Promise((r) => { setTimeout(r, 0); });
        headings.add(root.querySelector('h1')!.textContent);
        const buttons = [...root.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')];
        if (root.querySelector('h1')!.textContent === 'Practice using AI at work') { buttons.find((b) => b.textContent.includes(DESKS[id].name))!.click(); continue; }
        const all = buttons.filter((b) => !/Start over|start over|Skip to|Sign out|Download/.test(b.textContent));
        const radios = [...root.querySelectorAll<HTMLInputElement>('input[type=radio]:not(:checked), input[type=checkbox]')];
        if (radios.length && rnd(2)) radios[rnd(radios.length)].click();
        else {
          expect(all.length).toBeGreaterThan(0);
          // Closing up early ends most runs too soon, so it is pressed less often.
          const b = all[rnd(all.length)];
          if (!b.textContent.includes('Close up') || rnd(8) === 0) b.click();
        }
        expect(text()).not.toMatch(/undefined|NaN|\[object|\*\*|—/);
        for (const e of root.querySelectorAll('.event')) { results++; expect(e.querySelector('.verdict')).toBeTruthy(); expect(e.querySelector('h3 + p strong')!.textContent.length).toBeGreaterThan(10); }
      }
      expect(results).toBeGreaterThan(0);
      for (const x of mustSee) expect([...headings]).toContain(x);
    }, 60_000);
  });
}
