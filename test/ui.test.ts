// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DESKS, DESK_IDS, GROUPS } from '../src/core/desks';
import { mountApp } from '../src/ui/app';
import { ALT } from '../src/ui/pictures';

let root: HTMLElement;
const text = (): string => root.textContent.replace(/\s+/g, ' ');
const buttons = (): HTMLButtonElement[] => [...root.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')];
const press = (label: string): void => {
  const b = buttons().find((x) => x.textContent.includes(label));
  if (!b) throw new Error(`No button "${label}" on: ${text().slice(0, 300)}`);
  b.click();
};
beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal('scrollTo', () => undefined);
  Element.prototype.scrollIntoView = () => undefined;
  document.body.innerHTML = '<div id="app"></div>';
  root = document.getElementById('app')!;
  mountApp(root);
});

it('the start page shows every job once, in three groups of four', () => {
  expect(GROUPS.map((g) => g.ids.length)).toEqual([4, 4, 4]);
  expect([...root.querySelectorAll('.profession strong')].map((x) => x.textContent).sort()).toEqual(DESK_IDS.map((id) => DESKS[id].name).sort());
});

it('every job has its own picture: decoration beside its name, described on its first page', () => {
  const shown = [...root.querySelectorAll('.profession .picture')];
  expect(shown).toHaveLength(DESK_IDS.length);
  expect(new Set(shown.map((x) => x.innerHTML)).size).toBe(DESK_IDS.length);
  for (const x of shown) expect(x.getAttribute('aria-hidden')).toBe('true');
  for (const id of DESK_IDS) {
    press(DESKS[id].name);
    const own = root.querySelector('.opening .picture')!;
    expect(own.getAttribute('aria-label')).toBe(ALT[id]);
    expect(own.getAttribute('role')).toBe('img');
    expect(root.querySelector('h2 .badge')).not.toBeNull();
    localStorage.clear();
    mountApp(root);
  }
});

describe('the start of an afternoon', () => {
  it.each(DESK_IDS)('%s says who you are, what is due, who Paulie is and what a check is', (id) => {
    const d = DESKS[id];
    press(d.name);
    expect(root.querySelector('h1')!.textContent).toBe(`You are ${d.you}`);
    for (const part of ['4:00', `${['', '', '', '', '', 'five', 'six'][d.jobIds.length]} tasks`, 'a new AI assistant, Paulie', 'Good at', 'Bad at', 'you check everything']) expect(text()).toContain(part);
    press('See a quick example');
    press('Ask Paulie');
    expect(text()).toContain(d.example.reply);
    press('Check the answer');
    for (const [what] of d.example.checks) expect(text()).toContain(what);
    press('Start my tasks');
    expect(root.querySelector('h1')!.textContent).toBe('Who does each task?');
  });
});

/** The same numbers every time, so that a failure can be repeated. */
const random = (seed: number) => (n: number): number => {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return Math.floor((seed / 2147483648) * n);
};
describe('pressing things at random', () => {
  it.each(DESK_IDS)('%s never breaks, never gets stuck and says why for every result', (id) => {
    const rnd = random(DESK_IDS.indexOf(id) + 7);
    let results = 0;
    for (let i = 0; i < 1500; i++) {
      const all = buttons().filter((b) => !/Start over|start over|Skip to/.test(b.textContent));
      if (root.querySelector('h1')!.textContent === 'Practice using AI at work') { press(DESKS[id].name); continue; }
      const radios = [...root.querySelectorAll<HTMLInputElement>('input[type=radio]:not(:checked), input[type=checkbox]')];
      if (radios.length && rnd(2)) radios[rnd(radios.length)].click();
      else {
        expect(all.length).toBeGreaterThan(0);
        // Closing up early ends most runs too soon, so it is pressed less often.
        const b = all[rnd(all.length)];
        if (!b.textContent.includes('Close up early') || rnd(8) === 0) b.click();
      }
      expect(text()).not.toMatch(/undefined|NaN|\[object|\*\*|—/);
      for (const e of root.querySelectorAll('.event')) { results++; expect(e.querySelector('.verdict')).toBeTruthy(); expect(e.querySelector('h3 + p strong')!.textContent.length).toBeGreaterThan(10); }
    }
    expect(results).toBeGreaterThan(0);
  });
});
