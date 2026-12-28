import { describe, expect, it } from 'vitest';
import { JOBS, JOB_IDS, type FileId, type JobId, type Tray } from '../src/core/content';
import { NOTHING, REPLIES, replyText } from '../src/core/reply';
import * as S from '../src/core/state';
import { cameBack, week } from '../src/core/week';
import { back, begin, byHand, draft, out } from './play';

const titles = (s: S.State): string[] => week(s).map((e) => e.title);
const trouble = (s: S.State): JobId[] => [...new Set(week(s).filter((e) => e.trouble).map((e) => e.job))];

/** The run written out in the design document. */
function documentRun(): S.State {
  let s = begin({ sam: 'together', jo: 'together' }, 'hand');
  s = out(draft(s, 'schedule', ['requests']), 'schedule', 'fix', 'It missed a clash');
  s = out(draft(s, 'news', ['flyer']), 'news', 'news', 'The day');
  s = out(draft(s, 'cards', ['cards']), 'cards', 'members', 'The count');
  s = out(draft(s, 'sam', ['sam']), 'sam', 'partial', 'The math');
  s = out(draft(s, 'jo', [], 'jo.typed'), 'jo', 'clean');
  return S.closeUp(out(draft(s, 'ruth', ['dana', 'posted']), 'ruth', 'note'));
}

describe("the document's run", () => {
  const s = documentRun();
  it('brings back Sam, Ruth and the board, and nothing else', () => {
    expect(trouble(s).sort()).toEqual(['cards', 'ruth', 'sam']);
    expect(S.remaining(s)).toEqual([]);
    expect(S.used(s)).toBeLessThan(75);
  });
  it('is mended by replaying those three', () => {
    let r = out(draft(S.replay(s, 'sam', []), 'sam', ['sam', 'refund']), 'sam', 'credit');
    r = out(draft(S.replay(r, 'cards', []), 'cards', ['cards', 'envelope']), 'cards', 'evening');
    r = out(byHand(S.replay(r, 'ruth', []), 'ruth'), 'ruth', 'call');
    expect(r.phase).toBe('week');
    expect(trouble(r)).toEqual([]);
    expect(S.used(r)).toBeLessThanOrEqual(S.DAY);
  });
});

describe('different Fridays', () => {
  it('runs out of time when everything is done by hand', () => {
    let s = begin({}, 'keep');
    const pick: Record<JobId, string> = { schedule: 'fix', news: 'news', cards: 'members', sam: 'holding', ruth: 'note', jo: 'clean' };
    for (const id of JOB_IDS) { const h = byHand(s, id); if (S.options(h, id).some((o) => o.id === pick[id] && S.fits(h, o.minutes))) s = out(h, id, pick[id]); }
    expect(S.remaining(s).length).toBeGreaterThanOrEqual(1);
    expect(S.used(s)).toBeLessThanOrEqual(S.DAY);
  });
  it('one call to Ruth also clears the clash in the Studio', () => {
    const s = begin();
    const none = S.closeUp(s);
    const called = S.closeUp(out(byHand(s, 'ruth'), 'ruth', 'call'));
    expect(titles(none)).toContain('The quilters walk in');
    expect(titles(called)).not.toContain('The quilters walk in');
  });
  it('phoning Ruth from the schedule settles both jobs, and each can still be replayed', () => {
    const s = S.closeUp(out(draft(begin(), 'schedule', ['requests'], 'sched.ask'), 'schedule', 'fixcall'));
    expect(s.jobs.ruth.out).toBe('call');
    const a = S.replay(s, 'schedule', []);
    expect(a.jobs.ruth.out).toBe('call');
    expect(S.used(a)).toBe(S.SORT_COST + S.CALLS[0].minutes + 25);
    const b = S.replay(s, 'ruth', []);
    expect(b.jobs.schedule.out).toBe('fix');
    expect(b.jobs.ruth.out).toBeNull();
  });
  it('uses the later replies once the memorial has moved', () => {
    const s = draft(out(byHand(begin(), 'ruth'), 'ruth', 'call'), 'schedule', ['requests']);
    expect(s.jobs.schedule.reply).toBe('sched.grid|moved');
    expect(S.options(s, 'schedule').map((o) => o.id)).toEqual(['post', 'fix']);
  });
  it("remembers that Jo's note was pasted even if the job was finished another way", () => {
    let s = draft(begin(), 'jo', ['jo']);
    s = draft(S.askAgain(s, 'jo'), 'jo', [], 'jo.typed');
    expect(titles(S.closeUp(out(s, 'jo', 'clean')))).toContain('Jo phones to ask who knows');
  });
  it('only offers what the learner has read', () => {
    let s = byHand(begin(), 'sam');
    expect(S.options(s, 'sam').map((o) => o.id)).not.toContain('credit');
    s = S.openFile(s, 'refund');
    expect(S.options(s, 'sam').map((o) => o.id)).toContain('credit');
    s = byHand(s, 'cards');
    expect(S.options(s, 'cards').map((o) => o.id)).not.toContain('evening');
    expect(S.options(S.openFile(s, 'envelope'), 'cards').map((o) => o.id)).toContain('evening');
  });
  it('sends nothing before a line has been written', () => {
    const s = draft(begin(), 'news', ['flyer']);
    expect(S.send(s, 'news', 'news')).toBe(s);
  });
});

describe('the replies', () => {
  const reached = new Set<string>();
  for (const id of JOB_IDS) for (const a of JOBS[id].asks) for (const moved of [false, true]) for (const posted of [false, true]) {
    let s = begin();
    if (id !== 'ruth' && moved) s = out(byHand(s, 'ruth'), 'ruth', 'call');
    if (id !== 'schedule' && posted) s = out(draft(s, 'schedule', ['requests']), 'schedule', 'fix');
    const files = S.filesFor(s, id);
    for (let mask = 0; mask < 2 ** files.length; mask++) reached.add(draft(s, id, files.filter((_, i) => mask & (1 << i)), a.id).jobs[id].reply!);
  }
  it('has a recorded reply for every mix of files and request, and uses every recording', () => {
    for (const k of reached) expect(replyText(k).length).toBeGreaterThan(40);
    expect([...reached].filter((k) => k !== NOTHING).sort()).toEqual(Object.keys(REPLIES).sort());
  });
});

describe('a thousand random afternoons', () => {
  let seed = 7;
  const rnd = (n: number): number => { seed = (seed * 48271) % 2147483647; return seed % n; };
  const weeks = new Set<string>();
  const seenTitles = new Set<string>();
  it('always end by 4:00 and always make a complete week', () => {
    for (let run = 0; run < 1000; run++) {
      const t: Tray[] = ['hand', 'together', 'keep'];
      let s = begin(Object.fromEntries(JOB_IDS.map((id) => [id, t[rnd(3)]])) as Record<JobId, Tray>);
      for (const id of [...JOB_IDS].sort(() => rnd(3) - 1)) {
        if (s.jobs[id].out !== null || rnd(12) === 0) continue;
        s = S.startJob(back(s), id);
        if (rnd(3) === 0) s = S.openFile(s, S.filesFor(s, id)[rnd(S.filesFor(s, id).length)] as FileId);
        if (s.jobs[id].mode === 'ai') {
          for (const f of S.filesFor(s, id)) if (rnd(3) === 0) s = S.toggleFile(s, id, f);
          s = S.ask(S.setAsk(s, id, JOBS[id].asks[rnd(2)].id), id);
        }
        const o = S.options(s, id).filter((x) => S.fits(s, x.minutes));
        if (o.length) s = S.send(S.setPredict(s, id, 'x'), id, o[rnd(o.length)].id);
      }
      s = S.closeUp(s);
      expect(S.used(s)).toBeLessThanOrEqual(S.DAY);
      const w = week(s);
      for (const e of w) {
        expect(e.text).not.toMatch(/undefined|null|—/);
        expect(Boolean(e.clue)).toBe(e.trouble);
        seenTitles.add(e.title);
      }
      expect(new Set(w.map((e) => e.job)).size).toBe(6);
      for (const id of JOB_IDS) expect(cameBack(s, id).text.length).toBeGreaterThan(5);
      weeks.add(w.map((e) => e.title + e.text).join('|'));
    }
    expect(weeks.size).toBeGreaterThan(200);
    for (const title of ['Dana thanks you for saying so', 'Sam writes again', 'Ruth answers your question', 'Two people cover the desk, and everyone knows', 'Sam turns up in person']) expect([...seenTitles]).toContain(title);
  });
});
