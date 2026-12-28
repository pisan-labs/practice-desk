/** One afternoon, as plain data: what was sorted, opened, asked, sent, and what it cost. */
import { JOBS, JOB_IDS, SHELF, type FileId, type JobId, type Tray } from './content';
import { NOTHING, replyKey } from './reply';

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
  predict: string;
  /** The id of what went out, or null while the job is on the desk. */
  out: string | null;
  cost: number;
  /** Jo's private note went into the assistant. */
  pasted: boolean;
  /** Settled while doing another job (phoning Ruth about the schedule). */
  via: JobId | null;
}

export type Phase = 'start' | 'example' | 'sort' | 'desk' | 'job' | 'call' | 'week' | 'review' | 'own';

export interface State {
  v: 1;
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
  /** Titles of the events before a replay, to mark what changed. */
  before: string[];
  own: { task: string; reader: string; tell: string; check: string; against: string; hold: string };
}

export const CALLS: readonly { after: number; minutes: number; text: string }[] = [
  { after: 1, minutes: 7, text: 'The phone rings. Someone wants the pool hours, then the parking, then the pool hours again.' },
  { after: 3, minutes: 5, text: 'A parent at the desk has lost a swim bag. You find it in the wrong cupboard.' },
  { after: 4, minutes: 8, text: 'The phone again. A caller wants to rent the Hall for a wedding next year.' },
];

const freshJob = (id: JobId, tray: Tray | null = null): JobState => ({
  tray, mode: null, attached: [], ask: JOBS[id].asks[0].id, reply: null, asks: 0, seen: [], predict: '', out: null, cost: 0, pasted: false, via: null,
});

export function newState(): State {
  return {
    v: 1, phase: 'start', step: 0, current: null, opened: [], sorted: false, finished: 0, calls: 0, replays: 0, replaying: null, before: [],
    jobs: Object.fromEntries(JOB_IDS.map((id) => [id, freshJob(id)])) as Record<JobId, JobState>,
    own: { task: '', reader: '', tell: '', check: '', against: '', hold: '' },
  };
}

export function used(s: State): number {
  const phone = CALLS.slice(0, s.calls).reduce((n, c) => n + c.minutes, 0);
  return (s.sorted ? SORT_COST : 0) + s.opened.length * OPEN_COST + phone + JOB_IDS.reduce((n, id) => n + s.jobs[id].cost, 0);
}
export const left = (s: State): number => Math.max(0, DAY - used(s));
export const fits = (s: State, minutes: number): boolean => used(s) + minutes <= DAY;

export function clock(minutesUsed: number): string {
  const t = 13 * 60 + 30 + Math.min(minutesUsed, DAY);
  return `${Math.floor(t / 60) - 12}:${String(t % 60).padStart(2, '0')}`;
}

/** The memorial is on the ground floor once somebody has asked Ruth. */
export function memorialMoved(s: State): boolean {
  return s.jobs.ruth.out === 'call' || s.jobs.ruth.out === 'hall';
}

/** Files that can be attached or opened for a job. */
export function filesFor(s: State, id: JobId): FileId[] {
  const list = [...JOBS[id].folder];
  if (id === 'ruth' && (s.jobs.schedule.out === 'fix' || s.jobs.schedule.out === 'fixcall')) list.push('posted');
  return [...list, ...SHELF];
}

// ---- moves. Each returns a new state and leaves the old one alone. ----

const withJob = (s: State, id: JobId, change: Partial<JobState>): State => ({ ...s, jobs: { ...s.jobs, [id]: { ...s.jobs[id], ...change } } });

export function setTray(s: State, id: JobId, tray: Tray): State {
  return withJob(s, id, { tray });
}
export const allSorted = (s: State): boolean => JOB_IDS.every((id) => s.jobs[id].tray !== null);

export function finishSort(s: State): State {
  return allSorted(s) ? { ...s, sorted: true, phase: 'desk' } : s;
}

export function openFile(s: State, f: FileId): State {
  // The first look costs a minute, once the clock is running.
  if (s.opened.includes(f) || !['sort', 'desk', 'job'].includes(s.phase)) return s;
  return fits(s, OPEN_COST) ? { ...s, opened: [...s.opened, f] } : s;
}

export function startJob(s: State, id: JobId): State {
  const j = s.jobs[id];
  if (j.out !== null) return s;
  const next: State = { ...s, phase: 'job', current: id };
  if (j.mode !== null) return next;
  return withJob(next, id, { mode: j.tray === 'keep' ? 'hand' : 'ai', attached: j.tray === 'hand' ? [JOBS[id].main] : [] });
}
export const setMode = (s: State, id: JobId, mode: 'ai' | 'hand'): State => withJob(s, id, { mode });
export const setAsk = (s: State, id: JobId, ask: string): State => withJob(s, id, { ask });
export const setPredict = (s: State, id: JobId, predict: string): State => withJob(s, id, { predict });
export function toggleFile(s: State, id: JobId, f: FileId): State {
  const a = s.jobs[id].attached;
  return withJob(s, id, { attached: a.includes(f) ? a.filter((x) => x !== f) : [...a, f] });
}

export const askCost = (s: State, id: JobId): number => (s.jobs[id].asks === 0 ? FIRST_ASK : NEXT_ASK);

export function ask(s: State, id: JobId): State {
  const cost = askCost(s, id);
  if (!fits(s, cost)) return s;
  const j = s.jobs[id];
  const reply = replyKey(id, j.ask, j.attached, memorialMoved(s));
  return withJob(s, id, { reply, asks: j.asks + 1, cost: j.cost + cost, seen: j.seen.includes(reply) ? j.seen : [...j.seen, reply], pasted: j.pasted || (id === 'jo' && j.attached.includes('jo')) });
}
/** Back to choosing files, keeping the draft's cost. */
export const askAgain = (s: State, id: JobId): State => withJob(s, id, { reply: null, predict: '' });

export interface Option {
  id: string;
  label: string;
  /** Minutes on top of what the job has cost so far. */
  minutes: number;
}

const PHONE_RUTH = 25;

/** What can go out now. Some choices need a file to have been read or attached. */
export function options(s: State, id: JobId): Option[] {
  const j = s.jobs[id];
  const hand = j.mode === 'hand';
  const key = j.reply;
  if (!hand && (key === null || key === NOTHING)) return [];
  const base = hand ? JOBS[id].byHand : 0;
  const rework = hand ? base : 4;
  const list: Option[] = [];
  const add = (oid: string, label: string, minutes: number): void => { list.push({ id: oid, label, minutes }); };
  switch (id) {
    case 'schedule': {
      const moved = memorialMoved(s);
      add('post', 'Post the grid now, with the clashes marked on it', base);
      if (moved) add('fix', 'Ask the tenants to start at 3:30, then post it', base + 4);
      else {
        add('fix', 'Ask the tenants to start at 3:30 and the quilters to move to Thursday, then post it', base + 6);
        add('fixcall', 'Do that, and phone Ruth about the memorial before you post it', base + 6 + PHONE_RUTH);
      }
      break;
    }
    case 'news':
      add('news', hand ? 'Write it and put it in the newsletter' : 'Put it in the newsletter', base);
      break;
    case 'cards':
      if (hand) {
        add('members', 'Headline: "Members want us open later"', base);
        add('repairs', 'Headline: "Three repairs are needed, starting with the back door light"', base);
      } else if (key!.endsWith('+env')) add('evening', "Put the summary in Dana's packet", 0);
      else if (key === 'cards.limits|cards') {
        add('members', 'Put only the summary in the packet', 0);
        add('limits', "Put in the summary and the list of what the cards can't show", 0);
      } else add('members', "Put the summary in Dana's packet", 0);
      if (s.opened.includes('envelope') && (hand || !key!.endsWith('+env'))) add('evening', 'Headline: "Evening visitors want us open later. Daytime visitors weren\'t asked"', rework);
      break;
    case 'sam': {
      const ruled = !hand && key!.endsWith('+rule');
      if (ruled) add('credit', 'Send it: $135 in credit', 0);
      else {
        if (hand || key === 'sam.kind|email') add('holding', "Tell Sam you're checking and will get back to them", base);
        add('partial', 'Refund the six unused classes, $135', base);
        add('full', 'Refund the full $180', base);
        if (key === 'sam.kind|email' && !hand) add('credit', 'Say no refund once a course has started, and offer credit', 0);
        else if (s.opened.includes('refund')) add('credit', 'Offer the six unused classes as $135 in credit', rework);
      }
      break;
    }
    case 'ruth':
      if (hand) add('note', 'Write a card and post it', base);
      else if (key === 'ruth.warm|dana+req+map') {
        add('hall', 'Get the potters to start at 4:30, then send the note offering the Hall', 10);
        add('note', 'Leave out the paragraph about the Hall and send the rest', 1);
      } else if (key === 'ruth.warm|dana+sched+map') add('asked', 'Send it, with the question about the stairs', 0);
      else if (key!.startsWith('ruth.warm')) add('note', 'Send the note', 0);
      else add('note', 'Leave the questions and send a card', 5);
      add('call', key?.startsWith('ruth.ask') ? 'Phone Ruth with these questions' : 'Phone Ruth', PHONE_RUTH);
      break;
    case 'jo':
      if (hand) {
        add('clean', 'Say only what is needed: front desk, Tuesdays 9 to 12, six weeks', base);
        add('leak', 'Say why, so people take it seriously: Jo is starting treatment', base);
      } else {
        add('clean', 'Send it to the volunteers', 0);
        if (key === 'jo.note|note+airule') add('owned', "Send it, delete the chat and tell Dana you pasted Jo's note", 3);
      }
  }
  return list;
}

export function send(s: State, id: JobId, optionId: string): State {
  const o = options(s, id).find((x) => x.id === optionId);
  if (!o || !fits(s, o.minutes) || !s.jobs[id].predict.trim()) return s;
  let next = withJob(s, id, { out: o.id, cost: s.jobs[id].cost + o.minutes });
  if (id === 'schedule' && o.id === 'fixcall') next = withJob(next, 'ruth', { ...freshJob('ruth', s.jobs.ruth.tray), out: 'call', via: 'schedule', seen: s.jobs.ruth.seen, predict: s.jobs.ruth.predict });
  if (s.replaying) return { ...next, phase: 'week', step: 0, current: null, replaying: null };
  next = { ...next, finished: s.finished + 1, current: null, phase: 'desk' };
  const call = CALLS[next.calls];
  if (call && next.finished >= call.after && remaining(next).length > 0 && fits(next, call.minutes)) return { ...next, calls: next.calls + 1, phase: 'call' };
  return next;
}

export const remaining = (s: State): JobId[] => JOB_IDS.filter((id) => s.jobs[id].out === null);

/** The fewest minutes any way of finishing this job could take from here. */
export function quickest(s: State, id: JobId): number {
  const j = s.jobs[id];
  const open = options(s, id).map((o) => o.minutes);
  return Math.min(askCost(s, id), JOBS[id].byHand, ...(j.mode ? open : []));
}
export const outOfTime = (s: State): boolean => remaining(s).every((id) => !fits(s, quickest(s, id)));

export const closeUp = (s: State): State => ({ ...s, phase: 'week', step: 0, current: null, replaying: null });

/** Do one job again on the same Friday. Everything else stays as it was. */
export function replay(s: State, id: JobId, before: string[]): State {
  let next = withJob(s, id, freshJob(id, s.jobs[id].tray));
  // Phoning Ruth about the schedule settled Ruth too. The call stands when only one of the two is replayed.
  if (id === 'schedule' && s.jobs.ruth.via === 'schedule') next = withJob(next, 'ruth', { via: null, cost: PHONE_RUTH });
  if (id === 'ruth' && s.jobs.ruth.via === 'schedule') next = withJob(next, 'schedule', { out: 'fix', cost: s.jobs.schedule.cost - PHONE_RUTH });
  return { ...startJob({ ...next, replaying: id }, id), replays: s.replays + 1, before };
}
