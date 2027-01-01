/** One afternoon, or a week of them, as plain data: what was sorted, opened, asked, sent, and what it cost. */
import { DESKS } from './desks';
import { matches, truthOf, type Pick, type Truth } from './checks';
import { NOTHING } from './reply';
import { TRAYS, type Desk, type DeskFile, type DeskId, type FileId, type JobId, type Mode, type Option, type Tray } from './types';

/** 1:30 to 4:00. */
export const DAY = 150;
export const SORT_COST = 5;
export const FIRST_ASK = 3;
export const NEXT_ASK = 2;
const OPEN_COST = 1;

export interface JobState {
  tray: Tray | null;
  /** How the job is being done now. Starts from the tray and can change. */
  mode: 'ai' | 'hand' | null;
  attached: FileId[];
  ask: string;
  reply: string | null;
  asks: number;
  /** Every reply seen, so the week can quote a warning that was passed over. */
  seen: string[];
  /** What the learner said about the reply on the screen. Not asked when they do it by hand. */
  check: Pick | null;
  /** The id of what went out, or null while the job is on the desk. */
  out: string | null;
  cost: number;
  /** Something private went into the assistant. */
  pasted: boolean;
  /** Settled while doing another job (phoning Ruth about the schedule). */
  via: JobId | null;
}

/** `week` and `review` end a single afternoon. A whole week goes evening, morning, and then `after` and `score`. */
export type Phase = 'start' | 'example' | 'mode' | 'sort' | 'desk' | 'job' | 'call' | 'week' | 'review' | 'evening' | 'morning' | 'after' | 'score' | 'own';

export interface State {
  v: 4;
  desk: DeskId;
  phase: Phase;
  step: number;
  jobs: Record<JobId, JobState>;
  current: JobId | null;
  opened: FileId[];
  sorted: boolean;
  finished: number;
  /** Phone interruptions taken so far. */
  calls: number;
  replays: number;
  replaying: JobId | null;
  /** Minutes to take off the clock in a replay, which is played as the first task of the afternoon. */
  shift?: number;
  /** Titles of the events before a replay, to mark what changed. */
  before: string[];
  /** The rest is for a whole week. */
  mode: Mode | null;
  /** 0 is the first day of the week at this desk. */
  dayN: number;
  /** Today is over: what was left undone stays undone. */
  closed: boolean;
  /** Files read today, which is when they cost a minute. */
  today: FileId[];
  /** Minutes that today's trouble takes before anything else. */
  lost: number;
  /** Where to go back to after fixing something, and what was fixed. */
  back: Phase | null;
  fixed: JobId[];
  /** The certificate of this week, once it has been made. */
  cert: string | null;
  /** What a task was like before it was taken back, for somebody who changes their mind. */
  was: JobState | null;
  /** When it was last changed, to tell which of two copies is newer. */
  at?: number;
  own: { task: string; reader: string; tell: string; check: string; against: string; hold: string };
}

export const deskOf = (s: State): Desk => DESKS[s.desk];

export const freshJob = (d: Desk, id: JobId, tray: Tray | null = null): JobState => ({
  tray, mode: null, attached: [], ask: d.jobs[id].asks[0].id, reply: null, asks: 0, seen: [], check: null, out: null, cost: 0, pasted: false, via: null,
});

const NO_WORDS: State['own'] = { task: '', reader: '', tell: '', check: '', against: '', hold: '' };
/** The start page. It needs nothing of the job itself, so the job doesn't have to be loaded yet. */
export const atStart = (desk: DeskId = 'coordinator', own = NO_WORDS): State => ({
  v: 4, desk, phase: 'start', step: 0, current: null, opened: [], sorted: false, finished: 0, calls: 0, replays: 0, replaying: null, before: [],
  mode: null, dayN: 0, closed: false, today: [], lost: 0, back: null, fixed: [], cert: null, was: null, jobs: {}, own,
});
/** A new afternoon. The learner's own request survives a change of desk. */
export function newState(desk: DeskId = 'coordinator', own?: State['own']): State {
  const d = DESKS[desk];
  return { ...atStart(desk, own), jobs: Object.fromEntries(d.jobIds.map((id) => [id, freshJob(d, id)])) };
}

type Today = { minutes: number; day: Desk['day']; jobIds: readonly JobId[]; shelf: readonly FileId[]; calls: Desk['calls'] };
/** Today's tasks, shelf and interruptions. A single afternoon is its own plan. */
export const planOf = (s: State): Today => { const d = deskOf(s); return d.plan ? d.plan[s.dayN] : { ...d, minutes: DAY }; };
/** The day a task belongs to. Somebody who goes back to the first day finds its shelf and its hours. */
export const planFor = (s: State, id: JobId): Today => deskOf(s).plan?.find((p) => p.jobIds.includes(id)) ?? planOf(s);
/** How long this afternoon is. */
export const length = (s: State): number => (isWeek(s) && s.replaying ? planFor(s, s.replaying) : planOf(s)).minutes;
export const isWeek = (s: State): boolean => s.phase !== 'start' && Boolean(deskOf(s).plan);
export const lastDay = (s: State): boolean => s.dayN >= (deskOf(s).plan?.length ?? 1) - 1;
/** Whether the day of this job is over. Until then nothing comes of it. */
export function isPast(s: State, id: JobId): boolean {
  const { plan } = deskOf(s);
  if (!plan) return true;
  const n = plan.findIndex((p) => p.jobIds.includes(id));
  return n < s.dayN || (n === s.dayN && s.closed);
}

/** Reading a file takes a minute. A copy that has to be made first takes longer. */
export const openCost = (s: State, f: FileId): number => deskOf(s).files[f].prep ?? OPEN_COST;

export function used(s: State): number {
  const read = (isWeek(s) ? s.today : s.opened).reduce((n, f) => n + openCost(s, f), 0);
  // In a week, a task done again has an afternoon of its own.
  if (isWeek(s) && s.replaying) return SORT_COST + read + s.jobs[s.replaying].cost;
  const { calls, jobIds } = planOf(s);
  const phone = calls.slice(0, s.calls).reduce((n, c) => n + c.minutes, 0);
  return (s.sorted ? SORT_COST : 0) + s.lost + read + phone + jobIds.reduce((n, id) => n + s.jobs[id].cost, 0);
}
/** What the clock on the wall says. Some things can only be done before a certain time. */
export const now = (s: State): number => used(s) - (s.shift ?? 0);
export const left = (s: State): number => Math.max(0, length(s) - used(s));
export const fits = (s: State, minutes: number): boolean => used(s) + minutes <= length(s);

export function clock(s: State, minutesUsed = used(s)): string {
  const t = 16 * 60 - length(s) + Math.min(minutesUsed, length(s));
  return `${Math.floor(t / 60) - 12}:${String(t % 60).padStart(2, '0')}`;
}

/** Files that can be attached or opened for a job, each once: one can lie in the folder and on the shelf. */
export function filesFor(s: State, id: JobId): FileId[] {
  const d = deskOf(s);
  return [...new Set([...d.jobs[id].folder, ...(d.extra?.(s, id) ?? []), ...planFor(s, id).shelf])];
}
export const fileOf = (s: State, f: FileId): DeskFile => deskOf(s).fileNow?.(s, f) ?? deskOf(s).files[f];

// ---- moves. Each returns a new state and leaves the old one alone. ----

export const withJob = (s: State, id: JobId, change: Partial<JobState>): State => ({ ...s, jobs: { ...s.jobs, [id]: { ...s.jobs[id], ...change } } });

export function setTray(s: State, id: JobId, tray: Tray): State {
  return withJob(s, id, { tray });
}
export const allSorted = (s: State): boolean => planOf(s).jobIds.every((id) => s.jobs[id].tray !== null);

export function finishSort(s: State): State {
  return allSorted(s) ? { ...s, sorted: true, phase: 'desk' } : s;
}

export function openFile(s: State, f: FileId): State {
  // The first look costs a minute, once the clock is running.
  if (s.opened.includes(f) || !['sort', 'desk', 'job'].includes(s.phase)) return s;
  return fits(s, openCost(s, f)) ? { ...s, opened: [...s.opened, f], today: [...s.today, f] } : s;
}

export function startJob(s: State, id: JobId): State {
  const j = s.jobs[id];
  if (j.out !== null) return s;
  const next: State = { ...s, phase: 'job', current: id };
  if (j.mode !== null) return next;
  return withJob(next, id, { mode: j.tray === 'keep' ? 'hand' : 'ai', attached: j.tray === 'hand' ? [deskOf(s).jobs[id].main] : [] });
}
export const setMode = (s: State, id: JobId, mode: 'ai' | 'hand'): State => withJob(s, id, { mode });
export const setAsk = (s: State, id: JobId, ask: string): State => withJob(s, id, { ask });
export const setCheck = (s: State, id: JobId, check: Pick): State => withJob(s, id, { check });
export function toggleFile(s: State, id: JobId, f: FileId): State {
  const a = s.jobs[id].attached;
  return withJob(s, id, { attached: a.includes(f) ? a.filter((x) => x !== f) : [...a, f] });
}

/** Copies that would have to be made before these files can be attached. */
const toMake = (s: State, id: JobId): FileId[] => s.jobs[id].attached.filter((f) => deskOf(s).files[f].prep && !s.opened.includes(f));
export const askCost = (s: State, id: JobId): number => (s.jobs[id].asks === 0 ? FIRST_ASK : NEXT_ASK);
/** The request, and any copy made for it. */
export const askTotal = (s: State, id: JobId): number => askCost(s, id) + toMake(s, id).reduce((n, f) => n + openCost(s, f), 0);

export function ask(s: State, id: JobId): State {
  if (!fits(s, askTotal(s, id))) return s;
  const j = s.jobs[id];
  const d = deskOf(s);
  const has = (f: FileId): boolean => j.attached.includes(f);
  const reply = d.replyKey(s, id, j.ask, has);
  return withJob({ ...s, opened: [...s.opened, ...toMake(s, id)], today: [...s.today, ...toMake(s, id)] }, id, { reply, asks: j.asks + 1, cost: j.cost + askCost(s, id), seen: j.seen.includes(reply) ? j.seen : [...j.seen, reply], pasted: j.pasted || d.isPrivate(id, has) });
}
/** Back to choosing files, keeping the draft's cost. */
export const askAgain = (s: State, id: JobId): State => withJob(s, id, { reply: null, check: null });

/** What can go out now. Some choices need a file to have been read or attached. */
export function options(s: State, id: JobId): Option[] {
  const j = s.jobs[id];
  if (j.mode !== 'hand' && (j.reply === null || j.reply === NOTHING)) return [];
  const list: Option[] = [];
  deskOf(s).options(s, id, (oid, label, minutes) => { list.push({ id: oid, label, minutes }); });
  return list;
}

/** Whether Polly's answer still waits to be judged. Work done by hand has none. */
export const canSend = (s: State, id: JobId): boolean => s.jobs[id].mode === 'hand' || s.jobs[id].check !== null;

/** What the learner said about the answer they used, next to what it was. Null when they used none. */
export function judged(s: State, id: JobId): { pick: Pick; right: boolean; truth: Truth } | null {
  const j = s.jobs[id];
  if (j.mode !== 'ai' || j.check === null || j.out === null || !j.reply || j.reply === NOTHING) return null;
  const truth = deskOf(s).truth?.(s, j.reply) ?? truthOf(j.reply);
  return { pick: j.check, right: matches(truth, j.check), truth };
}

/** Whether reading one more file would put another choice on the list. */
export const canUnlock = (s: State, id: JobId): boolean => {
  const n = options(s, id).length;
  return filesFor(s, id).some((f) => !s.opened.includes(f) && options({ ...s, opened: [...s.opened, f] }, id).length > n);
};

export function send(s: State, id: JobId, optionId: string): State {
  const o = options(s, id).find((x) => x.id === optionId);
  if (!o || !fits(s, o.minutes) || !canSend(s, id)) return s;
  let next = withJob(s, id, { out: o.id, cost: s.jobs[id].cost + o.minutes });
  next = deskOf(s).afterSend?.(s, next, id, o.id) ?? next;
  if (s.replaying && s.back) return { ...next, phase: s.back, current: null, replaying: null, back: null, was: null, fixed: [...s.fixed.filter((x) => x !== id), id] };
  if (s.replaying) return { ...next, phase: 'week', step: 0, current: null, replaying: null, shift: 0 };
  next = { ...next, finished: s.finished + 1, current: null, phase: 'desk' };
  const call = planOf(s).calls[next.calls];
  if (call && next.finished >= call.after && remaining(next).length > 0 && fits(next, call.minutes)) return { ...next, calls: next.calls + 1, phase: 'call' };
  return next;
}

export const remaining = (s: State): JobId[] => planOf(s).jobIds.filter((id) => s.jobs[id].out === null);

/** The fewest minutes any way of finishing this job could take from here. */
export function quickest(s: State, id: JobId): number {
  const j = s.jobs[id];
  const open = options(s, id).map((o) => o.minutes);
  return Math.min(askCost(s, id), deskOf(s).jobs[id].byHand, ...(j.mode ? open : []));
}
/** A rough guess at what a task costs. Reading and interruptions come on top. */
export const guess = (s: State, id: JobId, tray: Tray): number => ({ hand: 8, together: 12, keep: deskOf(s).jobs[id].byHand })[tray];
export const planned = (s: State): number => planOf(s).jobIds.reduce((n, id) => { const t = s.jobs[id].tray; return t ? n + guess(s, id, t) : n; }, SORT_COST + s.lost);
/** Who did it in the end, whatever the plan said. */
export function doneBy(s: State, id: JobId): string {
  const j = s.jobs[id];
  if (j.out === null) return 'Nobody';
  if (j.via) return 'Me';
  if (j.mode === 'hand') return TRAYS.keep.label;
  const { main, asks } = deskOf(s).jobs[id];
  return j.tray === 'hand' && j.asks === 1 && j.ask === asks[0].id && j.attached.length === 1 && j.attached[0] === main ? TRAYS.hand.label : TRAYS.together.label;
}
export const outOfTime = (s: State): boolean => remaining(s).every((id) => !fits(s, quickest(s, id)));

export const closeUp = (s: State): State => (isWeek(s) ? { ...s, phase: 'evening', step: 0, current: null, closed: true, before: [], replays: 0 } : { ...s, phase: 'week', step: 0, current: null, replaying: null, shift: 0 });

/** From the evening to the next morning, or past the last one. */
export const nextDay = (s: State): State => (lastDay(s) ? { ...s, phase: 'after', step: 0, replays: 0, before: [] } : { ...s, dayN: s.dayN + 1, closed: false, phase: 'morning', step: 0, replays: 0, before: [] });
/** From the morning to the desk. `lost` is what the morning's trouble costs. */
export const startDay = (s: State, lost: number): State => ({ ...s, phase: 'sort', step: 0, sorted: false, finished: 0, calls: 0, today: [], lost });

/** Out of a task that was taken back, with everything as it was. */
export const leaveIt = (s: State): State => ({ ...withJob(s, s.replaying!, s.was ?? {}), phase: s.back!, current: null, replaying: null, back: null, was: null, replays: s.replays - 1 });

/** Do one job again on the same afternoon. Everything else stays as it was. */
export function replay(s: State, id: JobId, before: string[]): State {
  let next = withJob(s, id, freshJob(deskOf(s), id, s.jobs[id].tray));
  next = deskOf(s).beforeReplay?.(s, next, id) ?? next;
  if (isWeek(s)) return { ...startJob({ ...next, today: [], replaying: id, back: s.phase, was: s.jobs[id] }, id), replays: s.replays + 1, before };
  return { ...startJob({ ...next, replaying: id, shift: Math.max(0, used(next) - SORT_COST) }, id), replays: s.replays + 1, before };
}
