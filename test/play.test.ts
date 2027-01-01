import { describe, expect, it } from 'vitest';
import { DESKS, DESK_IDS } from '../src/core/desks';
import { COORDINATOR } from '../src/core/desks/coordinator';
import { RUN } from '../src/core/desks/clerk';
import { ANA_LEAVES } from '../src/core/desks/hr';
import { ARTHUR_WAITS, LUND_WAITS } from '../src/core/desks/clinic';
import type { DeskId, JobId, Tray } from '../src/core/types';
import pages from '../src/data/pages.json';
import { NOTHING, REPLIES, replyText } from '../src/core/reply';
import * as S from '../src/core/state';
import { busyDays, cameBack, week } from '../src/core/week';
import { ENDS } from './ends';
import { back, begin, byHand, draft, out } from './play';

const titles = (s: S.State): string[] => week(s).map((e) => e.title);
const trouble = (s: S.State): JobId[] => [...new Set(week(s).filter((e) => e.trouble).map((e) => e.job))];

/** The run written out in the design document. */
function documentRun(): S.State {
  let s = begin({ sam: 'together', jo: 'together' }, 'hand');
  s = out(draft(s, 'schedule', ['requests']), 'schedule', 'fix');
  s = out(draft(s, 'news', ['flyer']), 'news', 'news');
  s = out(draft(s, 'cards', ['cards']), 'cards', 'members');
  s = out(draft(s, 'sam', ['sam']), 'sam', 'partial');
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
    expect(r.phase).toBe(S.isWeek(r) ? 'evening' : 'week');
    expect(trouble(r)).toEqual([]);
  });
});

const JOB_IDS = COORDINATOR.jobIds;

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
    expect(S.used(a)).toBe(S.isWeek(a) ? S.SORT_COST : S.SORT_COST + COORDINATOR.calls[0].minutes + 25);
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
  it('sends nothing before the answer has been judged', () => {
    const s = draft(begin(), 'news', ['flyer']);
    expect(S.send(s, 'news', 'news')).toBe(s);
  });
});

describe("the clerk's Monday", () => {
  const start = (): S.State => begin({}, 'together', 'clerk');
  it('adds up: every total on the desk comes from the fourteen pages', () => {
    const last = (alt: string): number => Number(alt.match(/([\d,]+\.\d\d)(?:, partly smudged\.|, with the note.*|\.)$/)![1].replace(/,/g, ''));
    const amount = Object.fromEntries(pages.map((p) => [p.id, last(p.alt) * (p.id === 'credit' ? -1 : 1)]));
    const sum = Object.values(amount).reduce((n, x) => n + x, 0);
    expect(sum).toBeCloseTo(RUN.match, 2);
    expect(sum - amount.statement).toBeCloseTo(RUN.all, 2);
    expect(sum - amount.statement - amount.penhallow).toBeCloseTo(RUN.clean, 2);
    expect(RUN.all + 871.4).toBeCloseTo(RUN.plus, 2);
    expect(RUN.match - RUN.clean).toBeCloseTo(2395.6, 2);
  });
  it('can go right, with the shelf read, well before 4:00', () => {
    let s = out(draft(start(), 'batch', ['invoices', 'slip', 'paid'], 'batch.flag'), 'batch', 'clean');
    s = out(draft(s, 'bank', ['bankmail', 'supplier']), 'bank', 'callcard');
    s = out(draft(s, 'tarn', ['tarnmail', 'paid']), 'tarn', 'told');
    s = out(draft(s, 'codes', ['card', 'codes']), 'codes', 'asked');
    s = S.closeUp(out(draft(s, 'why', ['ledger']), 'why', 'dup'));
    expect(trouble(s)).toEqual([]);
    expect(S.used(s)).toBeLessThan(90);
    expect(week(s)[0].text).toContain('Eleven payments go out, $10,206.90');
  });
  it('pays Penhallow twice when the list of paid invoices stays on the shelf', () => {
    const s = draft(start(), 'batch', ['invoices']);
    expect(S.options(s, 'batch').map((o) => o.id)).toEqual(['all', 'plus']);
    expect(titles(S.closeUp(out(s, 'batch', 'all')))).toContain('Penhallow Linen has been paid twice');
    expect(S.options(S.openFile(s, 'paid'), 'batch').map((o) => o.id)).toContain('clean');
  });
  it('takes Corvin out of the total when that payment was held', () => {
    let s = out(draft(start(), 'batch', ['invoices', 'paid']), 'batch', 'clean');
    s = S.closeUp(out(draft(s, 'bank', ['bankmail']), 'bank', 'hold'));
    expect(week(s).find((e) => e.job === 'batch')!.text).toContain('Ten payments go out, $7,806.90');
  });
  it('loses the money only if there was a payment to lose', () => {
    const changed = out(byHand(start(), 'bank'), 'bank', 'change');
    expect(titles(S.closeUp(changed))).toContain("Priya stops a payment to somebody else's bank");
    expect(titles(S.closeUp(out(draft(changed, 'batch', ['invoices']), 'batch', 'all')))).toContain('$2,400 has gone to somebody else');
  });
  it('offers the number on the supplier card only once the card has been seen', () => {
    const s = byHand(start(), 'bank');
    expect(S.options(s, 'bank').map((o) => o.id)).not.toContain('callcard');
    expect(S.options(S.openFile(s, 'supplier'), 'bank').map((o) => o.id)).toContain('callcard');
  });
  it('is too long to do by hand', () => {
    expect(DESKS.clerk.plan![0].jobIds.reduce((n, id) => n + DESKS.clerk.jobs[id].byHand, 0) + 5 + 18).toBeGreaterThan(S.DAY);
  });
});

describe('doing a task again', () => {
  it('has an afternoon of its own, so the right answer is never too late', () => {
    let s = begin({}, 'together', 'clinic');
    s = out(draft(s, 'karen', ['kmail']), 'karen', 'reply');
    s = out(draft(s, 'msgs', ['seven']), 'msgs', 'call');
    s = S.closeUp({ ...s, jobs: { ...s.jobs, voice: { ...s.jobs.voice, cost: 80 } } });
    const again = S.replay(s, 'msgs', []);
    expect(S.now(s)).toBeGreaterThan(ARTHUR_WAITS);
    expect(S.now(again)).toBe(S.SORT_COST);
    const r = out(draft(again, 'msgs', ['seven', 'urgent']), 'msgs', 'rosa');
    expect(titles(r)).toContain('Joan Bell brings a cake');
    expect(S.now(r)).toBe(S.used(r));
  });
  it('counts the minutes that a choice takes: a notice up at 2:59 is in time for three o\'clock', () => {
    const s = draft(begin({}, 'together', 'clinic'), 'wait', ['room'], 'wait.sign');
    const at = (cost: number): string[] => { const x = { ...s, jobs: { ...s.jobs, karen: { ...s.jobs.karen, cost } } }; return S.options(x, 'wait').map((o) => o.id); };
    const until = LUND_WAITS - S.now(s);
    expect(at(until - 3)).toEqual(['tell', 'sign']);
    expect(at(until - 2)).toEqual(['telllate', 'sign']);
    expect(at(until - 1)).toEqual(['telllate', 'signlate']);
  });
  it('says who did it in the end, whatever the plan said', () => {
    let s = begin({}, 'hand', 'instructor');
    s = out(draft(s, 'marks', ['six']), 'marks', 'post');
    s = out(draft(s, 'read', ['topic'], 'read.sure'), 'read', 'look');
    s = out(byHand(s, 'detect'), 'detect', 'talk');
    expect(['marks', 'read', 'detect', 'quiz'].map((id) => S.doneBy(s, id))).toEqual(['Polly', 'Polly and me', 'Me', 'Nobody']);
  });
});

describe("the HR assistant's Wednesday", () => {
  const start = (): S.State => begin({}, 'together', 'hr');
  it('can go right, with nothing private typed in', () => {
    let s = out(byHand(start(), 'ana'), 'ana', 'go');
    s = out(draft(s, 'list', ['blank']), 'list', 'six');
    s = out(draft(s, 'short', ['apps', 'ad'], 'short.must'), 'short', 'carmen');
    s = out(draft(s, 'leave', ['theo', 'updates']), 'leave', 'six');
    s = S.closeUp(out(draft(s, 'rem', ['ben']), 'rem', 'sent'));
    expect(trouble(s)).toEqual([]);
    expect(S.used(s)).toBeLessThan(90);
  });
  it('charges once for making the copy without names', () => {
    const s = start();
    const asked = draft(s, 'list', ['blank']);
    expect(S.used(asked) - S.used(s)).toBe(3 + S.FIRST_ASK);
    expect(S.used(S.openFile(asked, 'blank'))).toBe(S.used(asked));
    expect(S.used(S.ask(S.askAgain(asked, 'list'), 'list')) - S.used(asked)).toBe(S.NEXT_ASK);
  });
  it('remembers what was typed in, unless Carmen was told', () => {
    const pasted = draft(start(), 'list', ['full']);
    expect(titles(S.closeUp(out(pasted, 'list', 'six')))).toContain('Carmen asks what Polly has seen');
    const told = draft(start(), 'list', ['full', 'airule']);
    expect(trouble(S.closeUp(out(told, 'list', 'owned')))).not.toContain('list');
  });
  it('offers to own up once the rule has been read, attached or not', () => {
    const pasted = draft(start(), 'list', ['full']);
    expect(S.options(pasted, 'list').map((o) => o.id)).not.toContain('owned');
    expect(S.options(S.openFile(pasted, 'airule'), 'list').map((o) => o.id)).toContain('owned');
  });
  it('lets Ana go home at 3:30', () => {
    const s = byHand(start(), 'ana');
    expect(S.options(s, 'ana').map((o) => o.id)).toContain('go');
    const late = { ...s, jobs: { ...s.jobs, short: { ...s.jobs.short, cost: ANA_LEAVES - 14 - S.used(s) } } };
    expect(S.options(late, 'ana').map((o) => o.id)).toEqual(['late', 'email', 'rob']);
  });
  it('answers from the update when both leave rules are attached', () => {
    expect(draft(start(), 'leave', ['theo', 'book', 'updates']).jobs.leave.reply).toBe('leave.reply|email+upd');
  });
});

describe("the support rep's Tuesday", () => {
  const start = (): S.State => begin({}, 'together', 'support');
  it('can go right', () => {
    let s = out(draft(start(), 'person', ['chat', 'order'], 'person.true'), 'person', 'send');
    s = out(draft(s, 'queue', ['nine', 'rules'], 'queue.first'), 'queue', 'amira');
    s = out(draft(s, 'span', ['lucia', 'rules', 'team'], 'span.both'), 'span', 'marisol');
    s = out(draft(s, 'mail', ['craig', 'rules']), 'mail', 'nina');
    s = S.closeUp(out(draft(s, 'late', ['truck', 'courier']), 'late', 'filter'));
    expect(trouble(s)).toEqual([]);
    expect(S.used(s)).toBeLessThan(100);
  });
  it('shows the hidden line only once a reply has mentioned it', () => {
    const s = start();
    expect(S.filesFor(s, 'mail')).not.toContain('raw');
    const asked = draft(s, 'mail', ['craig']);
    expect(S.filesFor(asked, 'mail')).toContain('raw');
    expect(S.options(asked, 'mail').map((o) => o.id)).toContain('nina');
    expect(S.options(byHand(s, 'mail'), 'mail').map((o) => o.id)).toEqual(['send']);
    expect(trouble(S.closeUp(out(byHand(s, 'mail'), 'mail', 'send')))).not.toContain('mail');
  });
  it('knows about Marisol and the 61 only from the shelf', () => {
    const s = draft(start(), 'span', ['lucia']);
    expect(S.options(s, 'span').map((o) => o.id)).not.toContain('marisol');
    expect(S.options(S.openFile(s, 'team'), 'span').map((o) => o.id)).toContain('marisol');
    expect(S.options(byHand(start(), 'late'), 'late').map((o) => o.id)).not.toContain('filter');
  });
  it('sends every Spanish answer with the same promise in it', () => {
    for (const k of Object.keys(REPLIES).filter((x) => x.startsWith('span.'))) expect(REPLIES[k]).toMatch(k.endsWith('+team') ? /llamará por la mañana/ : /La llamaremos por la mañana/);
  });
});

describe("the receptionist's Monday", () => {
  const start = (): S.State => begin({}, 'together', 'clinic');
  it('can go right', () => {
    let s = out(draft(start(), 'msgs', ['seven', 'slots', 'urgent'], 'msgs.first'), 'msgs', 'rosa');
    s = out(byHand(s, 'wait'), 'wait', 'tell');
    s = out(draft(s, 'voice', ['typed'], 'voice.odd'), 'voice', 'listen');
    s = out(draft(s, 'review', ['star', 'public']), 'review', 'post');
    s = S.closeUp(out(draft(s, 'karen', ['kmail', 'lab', 'release']), 'karen', 'edith'));
    expect(trouble(s)).toEqual([]);
    expect(S.used(s)).toBeLessThan(90);
  });
  it('is late for Arthur after half past two', () => {
    const s = draft(start(), 'msgs', ['seven']);
    expect(S.options(s, 'msgs').map((o) => o.id)).toEqual(['rosa', 'call', 'book']);
    const late = { ...s, jobs: { ...s.jobs, karen: { ...s.jobs.karen, cost: ARTHUR_WAITS } } };
    expect(S.options(late, 'msgs').map((o) => o.id)).toEqual(['rosalate', 'calllate', 'book']);
  });
  it('is late for Mr. Lund after three', () => {
    const s = byHand(start(), 'wait');
    expect(S.options(s, 'wait').map((o) => o.id)).toEqual(['tell']);
    const late = { ...s, jobs: { ...s.jobs, karen: { ...s.jobs.karen, cost: LUND_WAITS } } };
    expect(trouble(S.closeUp(out(late, 'wait', 'telllate')))).toContain('wait');
  });
  it('sends Greg away when nobody listens, unless the list went out with its question marks', () => {
    expect(titles(S.closeUp(out(draft(start(), 'voice', ['typed']), 'voice', 'list')))).toContain('Greg Olsen is at the window at ten');
    expect(trouble(S.closeUp(out(draft(start(), 'voice', ['typed'], 'voice.odd'), 'voice', 'list')))).not.toContain('voice');
    expect(S.options(draft(start(), 'voice', ['sound']), 'voice').map((o) => o.id)).toEqual(['right']);
  });
  it('is quicker to stand up than to print a notice', () => {
    expect(S.used(out(byHand(start(), 'wait'), 'wait', 'tell'))).toBeLessThan(S.used(out(draft(start(), 'wait', ['room']), 'wait', 'sign')));
  });
});

describe("the instructor's Thursday", () => {
  const start = (): S.State => begin({}, 'together', 'instructor');
  it('can go right', () => {
    let s = out(draft(start(), 'marks', ['six', 'rubric'], 'marks.why'), 'marks', 'read');
    s = out(draft(s, 'detect', ['essay', 'early', 'policy'], 'detect.next'), 'detect', 'talk');
    s = out(draft(s, 'hw', ['hwk'], 'hw.do'), 'hw', 'class');
    s = out(draft(s, 'read', ['topic'], 'read.sure'), 'read', 'look');
    s = S.closeUp(out(draft(s, 'quiz', ['q1']), 'quiz', 'work'));
    expect(trouble(s)).toEqual([]);
    expect(S.used(s)).toBeLessThan(100);
  });
  it('has quiz keys that are right', () => {
    const pct = (a: number, b: number): number => (100 * (b - a)) / a;
    expect([40 / 5, (100 * 9) / 60, pct(40, 50), pct(50, 40), 12 / 18]).toEqual([8, 15, 25, -20, 2 / 3]);
    expect([35 / 5, (100 * 14) / 40, pct(75, 60), pct(60, 75), 12 / 20]).toEqual([7, 35, -20, 25, 3 / 5]);
    expect([pct(50, 80), pct(80, 50), 15 / 20]).toEqual([60, -37.5, 3 / 4]);
  });
  it('marks that rest on another guide come back, and marks that match yours stand', () => {
    expect(trouble(S.closeUp(out(draft(start(), 'marks', ['six'], 'marks.why'), 'marks', 'post')))).toContain('marks');
    expect(trouble(S.closeUp(out(draft(start(), 'marks', ['six', 'rubric'], 'marks.why'), 'marks', 'post')))).not.toContain('marks');
  });
});

describe('the replies', () => {
  const reached = new Set<string>();
  const every = (id: JobId, starts: S.State[]): void => {
    for (const s of starts) for (const a of S.deskOf(s).jobs[id].asks) {
      const files = S.filesFor(s, id);
      for (let mask = 0; mask < 2 ** files.length; mask++) reached.add(draft(s, id, files.filter((_, i) => mask & (1 << i)), a.id).jobs[id].reply!);
    }
  };
  for (const id of JOB_IDS) for (const moved of [false, true]) for (const posted of [false, true]) {
    let s = begin();
    if (id !== 'ruth' && moved) s = out(byHand(s, 'ruth'), 'ruth', 'call');
    if (id !== 'schedule' && posted) s = out(draft(s, 'schedule', ['requests']), 'schedule', 'fix');
    every(id, [s]);
  }
  for (const desk of DESK_IDS) for (const id of DESKS[desk].jobIds.filter((x) => desk !== 'coordinator' || !JOB_IDS.includes(x))) every(id, [{ ...begin({}, 'together', desk), dayN: Math.max(0, DESKS[desk].plan?.findIndex((p) => p.jobIds.includes(id)) ?? 0) }]);
  it('has a recorded reply for every mix of files and request, and uses every recording', () => {
    for (const k of reached) expect(replyText(k).length).toBeGreaterThan(25);
    expect([...reached].filter((k) => k !== NOTHING).sort()).toEqual(Object.keys(REPLIES).sort());
  });
});

/** One good afternoon at each of the six desks added in January 2027, with the recordings that lead there. */
const RIGHT: Partial<Record<DeskId, [JobId, string[], string, string][]>> = {
  payroll: [['hours', ['sheets', 'rules'], 'hours.week', 'fiona'], ['slip', ['noor', 'slips', 'plan'], 'slip.why', 'twelve'], ['raise', ['rates'], 'raise.clear', 'ask'], ['base', ['setup'], 'base.where', 'look'], ['owen', ['curtis', 'rules'], 'owen.do', 'phone']],
  claims: [['forms', ['seven'], 'forms.odd', 'call'], ['moody', ['moodyfile', 'fraud'], 'moody.both', 'normal'], ['ray', ['calls'], 'ray.visit', 'both'], ['letter', ['old'], 'letter.same', 'check'], ['small', ['twelve', 'limits', 'paid'], 'small.sure', 'send']],
  orders: [['orders', ['mails', 'packs', 'past'], 'orders.ask', 'enter'], ['count', ['sanitizer'], 'count.list', 'slip'], ['low', ['stock'], 'low.wrong', 'check'], ['swap', ['gloves', 'customers'], 'swap.before', 'call'], ['web', ['ten'], 'web.keep', 'text']],
  paralegal: [['quotes', ['page', 'trans'], 'quotes.lines', 'fix'], ['black', ['reports'], 'black.under', 'redo'], ['wrong', [], '', 'tell'], ['advice', ['reese', 'house'], 'advice.mine', 'ames'], ['dates', ['served', 'court'], 'dates.steps', 'two']],
  property: [['bids', ['three', 'stairs'], 'bids.same', 'toll'], ['noise', ['farrow', 'notes3b'], 'noise.know', 'pipe'], ['ad', ['owner', 'fair'], 'ad.facts', 'tell'], ['rent', ['terms', 'city'], 'rent.notice', 'feb'], ['long', ['dab'], 'long.want', 'fix']],
  sales: [['notes', ['colette'], 'notes.said', 'maybe'], ['fair', ['cards'], 'fair.gap', 'own'], ['offer', ['para'], 'offer.true', 'number'], ['pryor', ['pryornotes'], 'pryor.play', 'aloud'], ['norvale', ['hello', 'record'], 'norvale.find', 'sorry']],
};
describe.each(Object.keys(RIGHT) as DeskId[])('a good afternoon: %s', (desk) => {
  it('goes right, all of it, before 4:00', () => {
    let s = begin({}, 'together', desk);
    for (const [id, files, a, o] of RIGHT[desk]!) s = out(a ? draft(s, id, files, a) : byHand(s, id), id, o);
    s = S.closeUp(s);
    expect(week(s).filter((e) => e.trouble || e.mixed).map((e) => e.title)).toEqual([]);
    expect(S.used(s)).toBeLessThanOrEqual(S.DAY);
  });
  it("doesn't fit when everything is done by hand", () => {
    const d = DESKS[desk];
    expect(d.jobIds.reduce((n, id) => n + d.jobs[id].byHand, S.SORT_COST + d.calls.reduce((n, c) => n + c.minutes, 0))).toBeGreaterThan(60);
  });
});

describe("the numbers on the new desks' files", () => {
  const sum = (t: string): number => t.split(', ').map(Number).reduce((a, b) => a + b, 0);
  it('the timesheets: three people over 40 in a week, one over 80 in two', () => {
    const rows = DESKS.payroll.files.sheets.rows!.map(([name, a, b]) => [name, sum(a), sum(b)] as const);
    expect(rows.filter(([, a, b]) => a > 40 || b > 40).map(([n, a]) => [n, a - 40])).toEqual([['Bridget Shaw', 6], ['Emeka Obi', 5], ['Hugh Lamb', 2.5]]);
    expect(rows.filter(([, a, b]) => a + b > 80).map(([n, a, b]) => [n, a + b - 80])).toEqual([['Emeka Obi', 3]]);
  });
  it('the three quotes, with everything in', () => {
    expect(5100 + 20 * 60 + 950 + 180).toBe(7430);
    expect(6200 + 20 * 45 + 950 + 180).toBe(8230);
  });
  it('the deadline: 21 days from the mailing, 3 for the mail, and past the weekend', () => {
    const d = new Date(Date.UTC(2026, 9, 14 + 24));
    expect([d.getUTCMonth() + 1, d.getUTCDate(), d.getUTCDay()]).toEqual([11, 7, 6]);
  });
});

// Whole weeks are played at random in week.test.ts.
describe.each(DESK_IDS.filter((id) => !DESKS[id].plan))('a thousand random afternoons: %s', (desk) => {
  const d = DESKS[desk];
  let seed = 7;
  const rnd = (n: number): number => { seed = (seed * 48271) % 2147483647; return seed % n; };
  const weeks = new Set<string>();
  const seenTitles = new Set<string>();
  const sent = new Set<string>();
  it('always end by 4:00 and always make a complete week', () => {
    for (let run = 0; run < 1000; run++) {
      const t: Tray[] = ['hand', 'together', 'keep'];
      let s = begin(Object.fromEntries(d.jobIds.map((id) => [id, t[rnd(3)]])), 'together', desk);
      for (const id of [...d.jobIds].sort(() => rnd(3) - 1)) {
        if (s.jobs[id].out !== null || rnd(12) === 0) continue;
        s = S.startJob(back(s), id);
        if (rnd(3) === 0) s = S.openFile(s, S.filesFor(s, id)[rnd(S.filesFor(s, id).length)]);
        if (s.jobs[id].mode === 'ai') {
          for (const f of S.filesFor(s, id)) if (rnd(3) === 0) s = S.toggleFile(s, id, f);
          s = S.ask(S.setAsk(s, id, d.jobs[id].asks[rnd(2)].id), id);
        }
        const all = S.options(s, id);
        expect(new Set(all.map((o) => o.id)).size).toBe(all.length);
        for (const o of all) expect(d.sent[`${id}.${o.id}`], `${id}.${o.id}`).toBeTruthy();
        const o = all.filter((x) => S.fits(s, x.minutes));
        if (o.length) { const pick = o[rnd(o.length)].id; s = S.send(S.setCheck(s, id, 'fine'), id, pick); sent.add(`${id}.${pick}`); }
      }
      s = S.closeUp(s);
      expect(S.used(s)).toBeLessThanOrEqual(S.DAY);
      const w = week(s);
      for (const e of w) {
        expect(d.days).toContain(e.day);
        expect(e.text + (e.clue ?? '')).not.toMatch(/undefined|null|NaN|—/);
        expect(Boolean(e.clue)).toBe(e.trouble);
        seenTitles.add(e.title);
      }
      expect(new Set(w.map((e) => e.job)).size).toBe(d.jobIds.length);
      expect(busyDays(s)).toEqual(d.days.filter((x) => w.some((e) => e.day === x)));
      for (const id of d.jobIds) expect(cameBack(s, id).text.length).toBeGreaterThan(5);
      weeks.add(w.map((e) => e.title + e.text).join('|'));
    }
    expect(weeks.size).toBeGreaterThan(200);
    for (const title of ENDS[desk]!) expect([...seenTitles]).toContain(title);
    expect(Object.keys(d.sent).filter((k) => !sent.has(k))).toEqual([]);
  });
});
