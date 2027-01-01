// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CARDS, DESKS, DESK_IDS, GROUPS } from '../src/core/desks';
import * as S from '../src/core/state';
import { load, readySaved, save } from '../src/core/store';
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

it('the start page shows every job once, in three groups', () => {
  expect(GROUPS.map((g) => g.ids.length)).toEqual([6, 6, 6]);
  expect([...root.querySelectorAll('.profession > strong')].map((x) => x.textContent).sort()).toEqual(DESK_IDS.map((id) => DESKS[id].name).sort());
});

it('has a row for every job on a wide screen, so that no card lies on top of another', () => {
  const rows = /\.professions \{[^}]*grid-template-rows: repeat\((\d+), auto\)/.exec(readFileSync('src/ui/styles.css', 'utf8'))![1];
  expect(Number(rows)).toBe(Math.max(...GROUPS.map((g) => g.ids.length)) + 1);
});

describe('a job that is loaded when somebody sits down', () => {
  const wait = (): Promise<void> => new Promise((r) => { setTimeout(r, 20); });
  it('has the same name and the same line on its card', () => {
    for (const id of DESK_IDS) expect(CARDS[id], id).toEqual({ name: DESKS[id].name, card: DESKS[id].card });
  });
  it('says "One moment", and then opens', async () => {
    delete (DESKS as Partial<typeof DESKS>).payroll;
    press('Payroll clerk');
    expect(text()).toContain('One moment.');
    await wait();
    expect(root.querySelector('h1')!.textContent).toBe('You are a payroll clerk');
  });
  it('opens the one that was pressed last', async () => {
    delete (DESKS as Partial<typeof DESKS>).payroll;
    press('Payroll clerk');
    press('Sales rep');
    await wait();
    expect(root.querySelector('h1')!.textContent).toBe('You are a sales rep');
  });
  it('is there before a saved week is read, and what is saved is never lost', async () => {
    save({ ...S.newState('payroll'), phase: 'sort', mode: 'live' });
    delete (DESKS as Partial<typeof DESKS>).payroll;
    expect(load()).toBeNull();
    await readySaved();
    expect(load()).toMatchObject({ desk: 'payroll', phase: 'sort', mode: 'live' });
  });
});

it('the front page shows Polly once, with words for somebody who can\'t see the picture', () => {
  const shown = [...root.querySelectorAll('.opening .perch')];
  expect(shown).toHaveLength(1);
  expect(shown[0].getAttribute('role')).toBe('img');
  expect(shown[0].getAttribute('aria-label')).toMatch(/^Polly, .*parrot/);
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
    expect(root.querySelector('.meet .perch')!.getAttribute('aria-label')).toContain('parrot');
    localStorage.clear();
    mountApp(root);
  }
});

describe('the start of an afternoon', () => {
  it.each(DESK_IDS)('%s says who you are, what is due, who Polly is and what a check is', (id) => {
    const d = DESKS[id];
    press(d.name);
    expect(root.querySelector('h1')!.textContent).toBe(`You are ${d.you}`);
    for (const part of ['4:00', d.plan ? 'about four tasks a day' : `${['', '', '', '', '', 'five', 'six'][d.jobIds.length]} tasks`, 'a new AI assistant, Polly', 'Good at', 'Bad at', 'you check everything']) expect(text()).toContain(part);
    press('See a quick example');
    press('Ask Polly');
    expect(text()).toContain(d.example.reply);
    press('Check the answer');
    for (const [what] of d.example.checks) expect(text()).toContain(what);
    press('Start my tasks');
    if (d.plan) { expect(root.querySelector('h1')!.textContent).toBe('Two ways to play the week'); press('Start a real week'); }
    expect(root.querySelector('h1')!.textContent.toLowerCase()).toContain('who does each task?');
  });
});

it('asks what you think of the answer, keeps the choice marked, and then lets it go out', () => {
  press('Accounts payable clerk'); press('Skip to my tasks'); press('Start a learning week');
  for (let i = 0; i < 5; i++) root.querySelectorAll<HTMLInputElement>('.trays label:first-child input')[i].click();
  press('Start the afternoon'); press('Tarn Seafood'); press("Get Polly's draft");
  expect(text()).toContain("What do you think of Polly's answer?");
  expect([...root.querySelectorAll('.judge strong')].map((x) => x.textContent)).toEqual(expect.arrayContaining(['Wrong fact', 'Something missing', "It's a guess", 'Says too much', 'Looks fine']));
  expect(root.querySelectorAll('.option:not(:disabled)')).toHaveLength(0);
  const pick = root.querySelector<HTMLInputElement>('input[value=fine]')!;
  pick.click();
  expect(root.querySelector<HTMLInputElement>('input[value=fine]')!.checked).toBe(true);
  // Opening a file draws the page again, and the choice is still marked.
  press('Paid in September');
  expect(root.querySelector<HTMLInputElement>('input[value=fine]')!.checked).toBe(true);
  press("Tell Ivo you're looking into it");
  press('Back to the desk'); press('Close up and leave the rest'); press('Yes, close up');
  expect(root.querySelector('h1')!.textContent).toBe('Monday is done');
  expect(text()).toContain("You said about Polly's answer: Looks fine. It was: Something missing.");
});
