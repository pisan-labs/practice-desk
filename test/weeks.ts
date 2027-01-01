/** Playing whole weeks: one move for each task, and the best week there is for the clerk. */
import { truthOf } from '../src/core/checks';
import * as S from '../src/core/state';
import { WEEKS } from '../src/core/desks';
import type { DeskId, FileId, JobId, Mode } from '../src/core/types';
import { lostOn } from '../src/core/week';

/** One task, with Polly or by hand. `files` are attached, `read` are only opened. */
export interface Move { files?: readonly FileId[]; ask?: string; read?: readonly FileId[]; out: string; hand?: boolean }
export function begin(desk: DeskId, mode: Mode): S.State { return { ...S.newState(desk), phase: 'sort', mode }; }
export function sortAll(s: S.State): S.State { for (const id of S.planOf(s).jobIds) s = S.setTray(s, id, 'together'); return S.finishSort(s); }
export function move(s: S.State, id: JobId, m: Move): S.State {
  if (s.phase === 'call') s = { ...s, phase: 'desk' };
  s = S.startJob(s, id);
  for (const f of m.read ?? []) s = S.openFile(s, f);
  if (m.hand) s = S.setMode(s, id, 'hand');
  else {
    for (const f of m.files ?? []) s = S.toggleFile(s, id, f);
    if (m.ask) s = S.setAsk(s, id, m.ask);
    s = S.ask(s, id);
    const key = s.jobs[id].reply!;
    s = S.setCheck(s, id, (S.deskOf(s).truth?.(s, key) ?? truthOf(key)).is);
  }
  const next = S.send(s, id, m.out);
  if (next.jobs[id].out !== m.out) throw new Error(`${id}: ${m.out} did not go out at ${S.clock(s)}. Open: ${S.options(s, id).map((o) => `${o.id} ${o.minutes}`).join(', ')}`);
  return next;
}
export function play(desk: DeskId, mode: Mode, days: readonly Record<JobId, Move>[]): S.State {
  let s = begin(desk, mode);
  days.forEach((d, i) => {
    if (i) s = S.startDay(s, lostOn(s, S.planOf(s).day));
    s = sortAll(s);
    for (const [id, m] of Object.entries(d)) s = move(s, id, m);
    s = S.nextDay(S.closeUp(s));
  });
  return s;
}

export const BEST: Record<JobId, Move>[] = [
  {
    bank: { files: ['bankmail', 'supplier'], ask: 'bank.check', out: 'hold' },
    batch: { files: ['invoices', 'paid'], ask: 'batch.flag', out: 'clean' },
    tarn: { files: ['tarnmail', 'paid'], out: 'told' },
    codes: { files: ['card', 'codes'], ask: 'codes.unsure', out: 'asked' },
    why: { files: ['ledger', 'events'], ask: 'why.check', out: 'checked' },
  },
  {
    match: { files: ['pell', 'dock'], ask: 'match.pay', out: 'both' },
    setup: { files: ['floristsafe'], ask: 'setup.gaps', out: 'ask' },
    late: { files: ['gantry', 'terms'], ask: 'late.owe', out: 'refuse' },
    disc: { files: ['lark'], ask: 'disc.when', out: 'thu' },
  },
  {
    stmt: { files: ['marlst', 'septled'], ask: 'stmt.diff', out: 'ask' },
    mott: { files: ['mottmail', 'calendar'], ask: 'mott.when', out: 'date' },
    power: { files: ['power', 'kitchen'], ask: 'power.how', out: 'est' },
    poster: { files: ['said'], ask: 'poster.three', out: 'short' },
  },
  {
    who: { files: ['open', 'terms'], ask: 'who.why', out: 'six' },
    twice: { files: ['services'], ask: 'twice.sure', out: 'look' },
    ivo: { files: ['ivoletter', 'tarncard'], ask: 'ivo.do', out: 'call' },
    kofi: { files: ['trips', 'rates'], ask: 'kofi.show', out: 'house' },
  },
  {
    heat: { files: ['heat', 'limits'], ask: 'heat.ok', out: 'priya' },
    cost: { files: ['hollis', 'paid'], ask: 'cost.miss', out: 'all' },
    lou: { files: ['scrib'], ask: 'lou.note', out: 'walk' },
    sum: { files: ['weeklog'], ask: 'sum.gaps', out: 'open' },
  },
];

/** The best week at any desk, from what its author says is best. In order, because some things can't wait. */
export function bestOf(desk: DeskId): readonly Record<JobId, Move>[] {
  if (desk === 'clerk') return BEST;
  const w = WEEKS[desk]!;
  return [...(w.first ? [Object.fromEntries(w.first.best)] : []), ...w.days.map((d) => Object.fromEntries(Object.entries(d.tasks).map(([id, t]) => [id, t.best])))];
}
