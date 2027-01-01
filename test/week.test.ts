import { describe, expect, it } from 'vitest';
import { DESKS, DESK_IDS } from '../src/core/desks';
import * as S from '../src/core/state';
import { NOTHING, replyText } from '../src/core/reply';
import { truthOf } from '../src/core/checks';
import { lostOn, week } from '../src/core/week';
import { levelOf, scoresOf } from '../src/core/score';
import type { DeskId } from '../src/core/types';
import { BEST, begin, move, play } from './weeks';

const WEEKS = DESK_IDS.filter((id) => DESKS[id].plan);
/** mulberry32: the same numbers every time, and neighbouring seeds have nothing in common. */
const random = (seed: number) => (n: number): number => {
  seed = (seed + 0x6d2b79f5) | 0;
  let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
  return Math.floor((((x ^ (x >>> 14)) >>> 0) / 4294967296) * n);
};

const ENDS: Partial<Record<DeskId, string[]>> = {
  clerk: ["Lou's total was $2,395.60 too high", 'Two bills have been paid twice', 'None of the pile was paid', 'The same email goes to Priya', 'The owner asks one more question', "Priya can't close September", 'Ivo has the same money twice', 'Marl Hill has $1,468.50 too much', 'Marl Hill has its money', 'Priya asks what Polly has seen', 'The account is $1,300 short', "Sorrel's van doesn't unload", 'It is cold in the tent', 'Priya changes the bank password', 'Priya has heard the rest from others'],
};
describe.each(WEEKS)('the week of %s', (desk) => {
  const d = DESKS[desk];
  const plan = d.plan!;
  it('has every task on one day, with its files at hand', () => {
    expect(plan.map((p) => p.day)).toEqual(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']);
    expect(new Set(plan.flatMap((p) => p.jobIds)).size).toBe(d.jobIds.length);
    for (const p of plan) {
      for (const f of p.shelf) expect(d.files[f], f).toBeTruthy();
      for (const id of p.jobIds) for (const f of [d.jobs[id].main, ...(d.jobs[id].needs ?? [])]) expect([...d.jobs[id].folder, ...p.shelf], `${id} ${f}`).toContain(f);
    }
  });
  it('has a recorded answer for everything that can be attached, and a judgement for each', () => {
    const s0 = begin(desk, 'live');
    for (const [dayN, p] of plan.entries()) {
      const s = { ...s0, dayN };
      for (const id of p.jobIds) {
        const files = S.filesFor(s, id);
        for (let bits = 0; bits < 2 ** files.length; bits++) for (const a of d.jobs[id].asks) {
          const key = d.replyKey(s, id, a.id, (f) => files.some((x, i) => x === f && bits & (1 << i)));
          if (key !== NOTHING) { expect(replyText(key).length).toBeGreaterThan(20); expect(truthOf(key).note.length).toBeGreaterThan(10); }
        }
      }
    }
  });
  it('brings things back on a later day, says why, and gives a clue only for trouble', () => {
    const seen = new Set<string>();
    const titles = new Set<string>();
    for (let n = 0; n < 400; n++) {
      const rnd = random(n + 11);
      // Some begin in the middle, where nothing has been read yet.
      const from = n % 3 ? 0 : n % 2 ? plan.length - 1 : rnd(plan.length);
      let s = { ...begin(desk, n % 2 ? 'live' : 'fix'), dayN: from };
      for (let day = from; day < plan.length; day++) {
        if (day) s = S.startDay(s, lostOn(s, S.planOf(s).day));
        for (const id of S.planOf(s).jobIds) s = S.setTray(s, id, (['hand', 'together', 'keep'] as const)[rnd(3)]);
        s = S.finishSort(s);
        for (let i = 0; i < 9 && S.remaining(s).length && !S.outOfTime(s); i++) {
          if (s.phase === 'call') s = { ...s, phase: 'desk' };
          const todo = S.remaining(s);
          const id = todo[rnd(todo.length)];
          s = S.startJob(s, id);
          for (const f of S.filesFor(s, id)) { if (rnd(8) === 0) s = S.openFile(s, f); if (rnd(2) && s.jobs[id].mode === 'ai') s = S.toggleFile(s, id, f); }
          s = S.setAsk(s, id, d.jobs[id].asks[rnd(2)].id);
          if (s.jobs[id].mode === 'ai') { s = S.ask(s, id); s = S.setCheck(s, id, (['wrong', 'missing', 'guess', 'toomuch', 'fine'] as const)[rnd(5)]); }
          const o = S.options(s, id);
          if (o.length) s = S.send(s, id, o[rnd(o.length)].id);
          if (s.current) s = { ...s, phase: 'desk', current: null };
          expect(S.used(s)).toBeLessThanOrEqual(S.length(s));
        }
        s = S.nextDay(S.closeUp(s));
      }
      const events = week(s);
      for (const id of d.jobIds) {
        const mine = events.filter((e) => e.job === id);
        expect(mine.length, id).toBeGreaterThan(0);
        if (s.jobs[id].out) expect(d.sent[`${id}.${s.jobs[id].out}`], `${id}.${s.jobs[id].out}`).toBeTruthy();
        const on = plan.findIndex((p) => p.jobIds.includes(id));
        for (const e of mine) {
          expect(d.days.indexOf(e.day), `${id} ${e.title}`).toBeGreaterThanOrEqual(on);
          expect(Boolean(e.clue)).toBe(e.trouble);
          expect(`${e.title} ${e.why} ${e.text} ${e.clue ?? ''}`).not.toMatch(/undefined$|undefined |NaN|—|null/);
          expect(e.why.length).toBeGreaterThan(10);
          titles.add(e.title);
          seen.add(`${id}.${s.jobs[id].out}`);
        }
      }
      const { percent } = scoresOf(s);
      expect(percent).toBeLessThan(80);
    }
    // Every choice was met at least once, so every text above was read by this test.
    for (const t of ENDS[desk]!) expect([...titles]).toContain(t);
    const all = Object.keys(d.sent);
    expect(all.filter((x) => !seen.has(x))).toEqual([]);
  });
});

describe("a good week at the clerk's desk", () => {
  const s = play('clerk', 'live', BEST);
  it('fits into the five afternoons and goes right', () => {
    expect(s.phase).toBe('after');
    expect(week(s).filter((e) => e.trouble || e.mixed).map((e) => e.title)).toEqual([]);
    expect(scoresOf(s)).toEqual({ handed: [21, 21], checked: [21, 21], results: [21, 0, 0], percent: 100 });
  });
  it('is an Expert only when nothing could be taken back', () => {
    expect([levelOf(100, 'live'), levelOf(100, 'fix'), levelOf(84, 'live'), levelOf(65, 'fix'), levelOf(64, 'live')]).toEqual(['Expert', 'Skilled', 'Skilled', 'Skilled', 'Beginner']);
  });
});

describe("the clerk's afternoons", () => {
  /** Somebody careful opens every file of the day, and then does everything well. */
  it.each([0, 1, 2, 3, 4])('day %i leaves a careful player a little room, and is too short to waste', (n) => {
    const plan = DESKS.clerk.plan![n];
    let s = S.finishSort(plan.jobIds.reduce((x, id) => S.setTray(x, id, 'together'), { ...begin('clerk', 'live'), dayN: n }));
    for (const f of new Set([...plan.jobIds.flatMap((id) => DESKS.clerk.jobs[id].folder), ...plan.shelf])) s = S.openFile(s, f);
    for (const [id, m] of Object.entries(BEST[n])) s = move(s, id, m);
    expect(S.left(s)).toBeGreaterThanOrEqual(10);
    expect(S.left(s)).toBeLessThanOrEqual(45);
  });
});

describe('going back in a learning week', () => {
  const bad = play('clerk', 'fix', [{ codes: { files: ['card'], out: 'names' } }, { match: { files: ['pell'], out: 'full' } }, {}]);
  it("finds the shelf, the hours and the files of the task's own day", () => {
    expect(S.planOf(bad).day).toBe('Thursday');
    const again = S.replay(bad, 'codes', ['x']);
    expect(S.filesFor(again, 'codes')).toContain('codes');
    expect(S.length(again)).toBe(120);
    expect(S.filesFor(S.replay(bad, 'match', ['x']), 'match')).toContain('dock');
  });
  it('mends what came back, gives the minutes back, and returns to the same page', () => {
    expect(lostOn(bad, 'Thursday')).toBeGreaterThan(0);
    const fixed = move(S.replay(bad, 'codes', ['x']), 'codes', BEST[0].codes);
    expect(fixed).toMatchObject({ phase: 'morning', dayN: 3, replaying: null, was: null, fixed: ['codes'] });
    expect(lostOn(fixed, 'Thursday')).toBe(lostOn(bad, 'Thursday') - 10);
  });
  it('can be left, with everything as it was, also after a reload', () => {
    const again = JSON.parse(JSON.stringify(S.ask(S.replay(bad, 'match', ['x']), 'match'))) as S.State;
    expect(S.leaveIt(again).jobs).toEqual(bad.jobs);
    expect(S.leaveIt(again)).toMatchObject({ phase: 'morning', replaying: null, fixed: [] });
  });
});
