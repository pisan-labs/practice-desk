import { describe, expect, it } from 'vitest';
import { DESKS, DESK_IDS, WEEKS as WRITTEN } from '../src/core/desks';
import * as S from '../src/core/state';
import { NOTHING, replyText } from '../src/core/reply';
import { truthOf } from '../src/core/checks';
import { lostOn, week } from '../src/core/week';
import { levelOf, scoresOf } from '../src/core/score';
import { SKILLED } from '../src/core/score';
import { ENDS } from './ends';
import { BEST, begin, bestOf, move, play } from './weeks';

const WEEKS = DESK_IDS.filter((id) => DESKS[id].plan);
/** mulberry32: the same numbers every time, and neighbouring seeds have nothing in common. */
const random = (seed: number) => (n: number): number => {
  seed = (seed + 0x6d2b79f5) | 0;
  let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
  return Math.floor((((x ^ (x >>> 14)) >>> 0) / 4294967296) * n);
};

describe.each(WEEKS)('the week of %s', (desk) => {
  const d = DESKS[desk];
  const plan = d.plan!;
  it('has every task on one day, with its files at hand', () => {
    const all = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] as const;
    const from = all.indexOf(d.day as 'Monday');
    expect(plan.map((p) => p.day)).toEqual([...all.slice(from), ...all.slice(0, from)]);
    // The dates are the real ones of 2026, five working days in a row.
    const dates = plan.map((p) => new Date(`${p.date}, 2026 12:00 UTC`));
    expect(dates.map((x) => x.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' }))).toEqual(plan.map((p) => p.day));
    expect((dates[4].getTime() - dates[0].getTime()) / 86_400_000).toBe(from ? 6 : 4);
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
    for (const t of ENDS[desk] ?? []) expect([...titles]).toContain(t);
    const all = Object.keys(d.sent);
    expect(all.filter((x) => !seen.has(x))).toEqual([]);
  });
});

/** The weeks that are written as data. These rules keep them worth playing for somebody who is careful. */
const DATA = WEEKS.filter((id) => WRITTEN[id]);
if (DATA.length) describe.each(DATA)('a good week of %s', (desk) => {
  const d = DESKS[desk];
  const best = bestOf(desk);
  const later = WRITTEN[desk]!.days.flatMap((x) => Object.entries(x.tasks));
  const before = WRITTEN[desk]!.first ? 1 : 0;
  it('goes right, all of it, inside the five afternoons', () => {
    const s = play(desk, 'live', best);
    expect(week(s).filter((e) => e.trouble || e.mixed).map((e) => e.title)).toEqual([]);
    expect(scoresOf(s)).toMatchObject({ results: [d.jobIds.length, 0, 0], percent: 100 });
  });
  it('leaves somebody who reads everything a few minutes on each later day, and no more', () => {
    for (const [i, p] of d.plan!.entries()) if (i || !before) {
      let s: S.State = { ...play(desk, 'live', best.slice(0, i)), phase: 'sort', dayN: i, sorted: false, finished: 0, calls: 0, today: [], lost: 0 };
      s = S.finishSort(p.jobIds.reduce((x, id) => S.setTray(x, id, 'together'), s));
      for (const f of new Set([...p.jobIds.flatMap((id) => d.jobs[id].folder), ...p.shelf])) s = S.openFile(s, f);
      for (const [id, m] of Object.entries(best[i])) s = move(s, id, m);
      expect(S.left(s), p.day).toBeGreaterThanOrEqual(3);
      expect(S.left(s), p.day).toBeLessThanOrEqual(i ? 22 : 45);
    }
  });
  it.each(['wrong', 'missing', 'guess', 'toomuch', 'fine'] as const)('is no Expert\'s week when every answer from Polly was called "%s", even if all the rest was right', (pick) => {
    const s = play(desk, 'live', best);
    const blind = d.jobIds.reduce((x, id) => (x.jobs[id].check ? S.setCheck(x, id, pick) : x), s);
    expect(levelOf(scoresOf(blind), 'live')).not.toBe('Expert');
  });
  it('needs at least three different verdicts on the best answers', () => {
    const s = play(desk, 'live', best);
    expect(new Set(later.map(([id]) => S.judged(s, id)?.truth.is).filter(Boolean)).size).toBeGreaterThanOrEqual(3);
  });
  it("isn't even a Skilled one when Polly is taken at its word", () => {
    let s = begin(desk, 'live');
    for (const [i, p] of d.plan!.entries()) {
      if (i) s = S.startDay(s, lostOn(s, p.day));
      s = S.finishSort(p.jobIds.reduce((x, id) => S.setTray(x, id, 'hand'), s));
      for (const id of p.jobIds) {
        if (s.phase === 'call') s = { ...s, phase: 'desk' };
        if (s.jobs[id].out !== null) continue;
        s = S.setCheck(S.ask(S.startJob(s, id), id), id, 'fine');
        const o = S.options(s, id);
        s = { ...S.send(s, id, o[0]?.id), phase: 'desk', current: null };
      }
      s = S.nextDay(S.closeUp(s));
    }
    expect(scoresOf(s).percent).toBeLessThan(SKILLED);
  });
  it("doesn't give the best choice away by its place, its length or its minutes", () => {
    const n = { first: 0, last: 0, longest: 0, 'most minutes': 0 };
    for (const [id, t] of later) {
      const i = WRITTEN[desk]!.days.findIndex((x) => id in x.tasks) + before;
      let s: S.State = { ...play(desk, 'live', best.slice(0, i)), phase: 'desk', dayN: i, calls: 9, lost: 0, today: [] };
      s = S.startJob(s, id);
      for (const f of [...(t.best.read ?? []), ...(t.best.files ?? [])]) s = { ...s, opened: [...s.opened, f] };
      s = { ...s, jobs: { ...s.jobs, [id]: { ...s.jobs[id], mode: t.best.hand ? 'hand' : 'ai', reply: t.best.hand ? null : d.replyKey(s, id, t.best.ask ?? t.asks[0].id, (f) => (t.best.files ?? []).includes(f)) } } };
      const o = S.options(s, id);
      expect(o.length, id).toBeGreaterThanOrEqual(3);
      const at = o.findIndex((x) => x.id === t.best.out);
      const length = Math.max(...o.map((x) => x.label.length));
      n.first += Number(at === 0); n.last += Number(at === o.length - 1); n.longest += Number(o[at].label.length === length);
      n['most minutes'] += Number(o[at].minutes === Math.max(...o.map((x) => x.minutes)));
    }
    for (const [what, x] of Object.entries(n)) expect(x / later.length, what).toBeLessThanOrEqual(0.55);
  });
  it('is written plainly and briefly', () => {
    for (const [id, t] of later) {
      expect(t.asks, id).toHaveLength(2);
      for (const a of t.asks) expect(a.id.startsWith(`${id}.`), a.id).toBe(true);
      expect(t.title.length, id).toBeLessThanOrEqual(50);
      expect(t.brief.length, id).toBeLessThanOrEqual(170);
      for (const o of t.choices) { expect(String(o.label).length, `${id}.${o.id}`).toBeLessThanOrEqual(typeof o.label === 'string' ? 130 : 400); expect(o.sent.length).toBeLessThanOrEqual(80); }
    }
    expect(JSON.stringify(WRITTEN[desk])).not.toMatch(/[—–]|\bPaulie\b/);
  });
  it('has fewer than two in three of its best answers from Polly fine as they are', () => {
    const s = play(desk, 'live', best);
    const fine = later.filter(([id]) => S.judged(s, id)?.truth.is === 'fine').length;
    expect(fine).toBeLessThanOrEqual(Math.floor((later.length * 2) / 3) - 1);
    expect(fine).toBeGreaterThanOrEqual(3);
  });
});
it('no two desks share the name of a request, because the recordings go by it', () => {
  const all = DESK_IDS.flatMap((id) => DESKS[id].jobIds.flatMap((j) => DESKS[id].jobs[j].asks.map((a) => a.id)));
  expect(all.filter((x, i) => all.indexOf(x) !== i)).toEqual([]);
});

describe("a good week at the clerk's desk", () => {
  const s = play('clerk', 'live', BEST);
  it('fits into the five afternoons and goes right', () => {
    expect(s.phase).toBe('after');
    expect(week(s).filter((e) => e.trouble || e.mixed).map((e) => e.title)).toEqual([]);
    expect(scoresOf(s)).toEqual({ handed: [21, 21], checked: [21, 21], results: [21, 0, 0], percent: 100 });
  });
  it('is an Expert only when nothing could be taken back', () => {
    const at = (percent: number, mode: 'live' | 'fix', right = 20): string => levelOf({ percent, checked: [right, 20], handed: [20, 20], results: [21, 0, 0] }, mode);
    expect([at(100, 'live'), at(100, 'fix'), at(89, 'live'), at(65, 'fix'), at(64, 'live')]).toEqual(['Expert', 'Skilled', 'Skilled', 'Skilled', 'Beginner']);
    expect([at(91, 'live', 15), at(91, 'live', 14)]).toEqual(['Expert', 'Skilled']);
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
