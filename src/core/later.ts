/** Turns one afternoon at a desk into a whole work week. Each later task is data, so that a change to how a week works reaches every desk. */
import type { Truth } from './checks';
import { NOTHING } from './reply';
import { now, type State } from './state';
import type { Call, Day, DayPlan, Desk, DeskFile, FileId, Job, JobId } from './types';

/** What is known when a choice is offered, and when something comes of it. */
export interface Ctx {
  s: State;
  /** Done without Polly. */
  hand: boolean;
  /** The reply that was used, or ''. */
  key: string;
  /** Polly saw this file for that reply. */
  has: (f: FileId) => boolean;
  /** The learner has opened this file. */
  read: (f: FileId) => boolean;
  /** Either of the two. */
  knows: (f: FileId) => boolean;
  /** What went out for a task, on any day so far. */
  out: (id: JobId) => string | null;
  /** Polly has seen something private for this task. */
  pasted: (id: JobId) => boolean;
  /** Minutes of this afternoon that are gone. */
  now: number;
}
type Text = string | ((c: Ctx) => string);
const say = (t: Text, c: Ctx): string => (typeof t === 'string' ? t : t(c));

export interface Choice {
  id: string;
  label: Text;
  /** When the same thing is called something else by hand. */
  labelByHand?: Text;
  /** Minutes after Polly's draft. */
  min: number;
  /** Minutes on top of the time it takes by hand. False: only with Polly's draft. */
  hand?: number | false;
  if?: (c: Ctx) => boolean;
  /** For the lists: what went out, in the past tense. */
  sent: string;
}
/** What comes of a choice. With `clue` it went wrong, with `mixed` it was neither good nor bad. */
export interface Result { day: Day; title: Text; why: Text; text: Text; mixed?: boolean; clue?: Text; story?: string }
type Results = Result | readonly Result[];

/** One way to do a task, for the tests: the files, the request, and what goes out. */
export interface Best { files?: readonly FileId[]; ask?: string; read?: readonly FileId[]; hand?: boolean; out: string }

export interface LaterTask extends Omit<Job, 'folder'> {
  /** What lies in the folder. The main file, unless it says more. */
  folder?: readonly FileId[];
  /** A copy of the main file that answers the same request, for when the main file must not go in. */
  copy?: FileId;
  /** Other files that change the answer, from the folder or the shelf. */
  plus?: readonly FileId[];
  /** Requests that Polly can answer with no file at all. */
  alone?: readonly string[];
  /** What must not go into Polly. */
  private?: readonly FileId[];
  choices: readonly Choice[];
  /** By choice, and `none` for a task that was left undone. */
  comes: Readonly<Record<string, Results | ((c: Ctx) => Results)>>;
  /** Whatever else comes of it, whichever choice it was. */
  also?: (c: Ctx) => readonly Result[];
  /** When what happened this week changes what was the matter with a reply. */
  truth?: (c: Ctx) => Truth | null;
  best: Best;
}
export interface LaterDay { day: Day; date: string; minutes: number; opens: string; shelf: readonly FileId[]; calls: readonly Call[]; tasks: Readonly<Record<JobId, LaterTask>> }
export interface Week {
  /** The first day, where it was written before there were weeks. A job whose five days are all in `days` has none. */
  first?: {
    date: string;
    /** 150, unless it says something else. */
    minutes?: number;
    opens: string;
    /** What Polly needs to see for the tasks of the first day, where the main file is not enough. */
    needs?: Readonly<Record<JobId, readonly FileId[]>>;
    quick?: readonly JobId[];
    best: readonly (readonly [JobId, Best])[];
  };
  days: readonly LaterDay[];
  files: Readonly<Record<FileId, DeskFile>>;
  fileNow?: Desk['fileNow'];
}

export const mainsOf = (t: LaterTask): readonly FileId[] => [t.main, ...(t.copy ? [t.copy] : [])];
/** Every recording that a task needs, with the files that go into it, in order. */
export function recordings(t: LaterTask): { key: string; ask: string; files: FileId[] }[] {
  const plus = t.plus ?? [];
  return t.asks.flatMap((a) => [
    ...mainsOf(t).flatMap((m) => [...Array(2 ** plus.length).keys()].map((bits) => { const files = [m, ...plus.filter((_, i) => bits & (1 << i))]; return { key: `${a.id}|${files.join('+')}`, ask: a.text, files }; })),
    ...(t.alone?.includes(a.id) ? [{ key: `${a.id}|none`, ask: a.text, files: [] as FileId[] }] : []),
  ]);
}
const keyFor = (t: LaterTask, ask: string, has: (f: FileId) => boolean): string => {
  const m = mainsOf(t).find(has);
  return m ? `${ask}|${[m, ...(t.plus ?? []).filter(has)].join('+')}` : t.alone?.includes(ask) ? `${ask}|none` : NOTHING;
};
const list = (r: Results): readonly Result[] => (Array.isArray(r) ? r as readonly Result[] : [r as Result]);

export function ctxOf(s: State, id: JobId): Ctx {
  const j = s.jobs[id];
  const hand = j.mode === 'hand';
  const key = hand ? '' : j.reply ?? '';
  const inKey = key.split('|')[1]?.split('+') ?? [];
  const has = (f: FileId): boolean => inKey.includes(f);
  const read = (f: FileId): boolean => s.opened.includes(f);
  return { s, hand, key, has, read, knows: (f) => has(f) || read(f), out: (x) => s.jobs[x].out, pasted: (x) => s.jobs[x].pasted, now: now(s) };
}

/** A job whose whole week is data: who you are, and then five days, all alike. */
export type Front = Pick<Desk, 'id' | 'name' | 'card' | 'you' | 'facts' | 'gives' | 'sees' | 'example' | 'shelfName'>;
export const fiveDays = (front: Front, w: Week): Desk => withWeek({
  ...front, day: w.days[0].day, days: [], after: 'The days after', jobIds: [], jobs: {}, shelf: [], files: {}, calls: [],
  replyKey: () => NOTHING, isPrivate: () => false, options: () => undefined, week: () => undefined, sent: {},
}, w);

/** The desk, with four more days behind its own. Its first afternoon stays as it is. */
export function withWeek(base: Desk, w: Week): Desk {
  const tasks: Record<JobId, LaterTask> = Object.assign({}, ...w.days.map((d) => d.tasks)) as Record<JobId, LaterTask>;
  const jobs: Record<JobId, Job> = {
    ...Object.fromEntries(base.jobIds.map((id) => [id, { ...base.jobs[id], ...(w.first?.needs?.[id] && { needs: w.first.needs[id] }), ...(w.first?.quick?.includes(id) && { quick: true }) }])),
    ...Object.fromEntries(Object.entries(tasks).map(([id, t]) => [id, { title: t.title, brief: t.brief, byHand: t.byHand, folder: t.folder ?? [...mainsOf(t)], main: t.main, asks: t.asks, needs: t.needs, quick: t.quick }])),
  };
  const plan: DayPlan[] = [
    ...(w.first ? [{ day: base.day, date: w.first.date, minutes: w.first.minutes ?? 150, opens: w.first.opens, jobIds: base.jobIds, shelf: base.shelf, calls: base.calls }] : []),
    ...w.days.map((d) => ({ day: d.day, date: d.date, minutes: d.minutes, opens: d.opens, jobIds: Object.keys(d.tasks), shelf: d.shelf, calls: d.calls })),
  ];
  return {
    ...base,
    plan,
    jobIds: plan.flatMap((p) => p.jobIds),
    jobs,
    days: [...w.days.slice(w.first ? 0 : 1).map((d) => d.day), 'Later'],
    files: { ...base.files, ...w.files },
    fileNow: (s, f) => (f in w.files ? w.fileNow : base.fileNow)?.(s, f) ?? w.files[f] ?? base.files[f],
    replyKey: (s, id, ask, has) => (tasks[id] ? keyFor(tasks[id], ask, has) : base.replyKey(s, id, ask, has)),
    isPrivate: (id, has) => (tasks[id] ? (tasks[id].private ?? []).some(has) : base.isPrivate(id, has)),
    truth: (s, key) => {
      const id = Object.keys(tasks).find((x) => tasks[x].asks.some((a) => a.id === key.split('|')[0]));
      return (id ? tasks[id].truth?.(ctxOf(s, id)) : base.truth?.(s, key)) ?? null;
    },
    options: (s, id, add) => {
      const t = tasks[id];
      if (!t) { base.options(s, id, add); return; }
      const c = ctxOf(s, id);
      for (const o of t.choices) if ((o.if?.(c) ?? true) && !(c.hand && o.hand === false)) add(o.id, say(c.hand ? o.labelByHand ?? o.label : o.label, c), c.hand ? t.byHand + (o.hand || 0) : o.min);
    },
    week: (s, add) => {
      base.week(s, add);
      for (const d of w.days) for (const [id, t] of Object.entries(d.tasks)) {
        const c = ctxOf(s, id);
        const r = t.comes[c.out(id) ?? 'none'];
        for (const e of [...list(typeof r === 'function' ? r(c) : r), ...(t.also?.(c) ?? [])]) {
          add(e.day, id, say(e.title, c), e.mixed ? { mixed: say(e.why, c) } : say(e.why, c), say(e.text, c), e.clue === undefined ? undefined : { clue: say(e.clue, c), story: e.story });
        }
      }
    },
    sent: { ...base.sent, ...Object.fromEntries(Object.entries(tasks).flatMap(([id, t]) => t.choices.map((o) => [`${id}.${o.id}`, o.sent]))) },
  };
}

