/** What the days after make of the afternoon. Pure: the same afternoon always gives the same days. */
import { deskOf, isPast, type State } from './state';
import type { Day, JobId, WeekEvent } from './types';

/** What went out for a job, and whether a reply was ever on the screen. */
export const look = (s: State): { out: (id: JobId) => string | null; seen: (key: string) => boolean } => ({
  out: (id) => s.jobs[id].out,
  seen: (key) => Object.values(s.jobs).some((j) => j.seen.includes(key)),
});

export function week(s: State): WeekEvent[] {
  const d = deskOf(s);
  const events: WeekEvent[] = [];
  d.week(s, (day, job, title, why, text, trouble) => { if (isPast(s, job)) events.push({ day, job, title, text, why: typeof why === 'string' ? why : why.mixed, mixed: typeof why !== 'string', trouble: Boolean(trouble), ...trouble }); });
  return events.sort((a, b) => d.days.indexOf(a.day) - d.days.indexOf(b.day));
}

/** The days on which something happens. A day with nothing on it is not shown. */
export function busyDays(s: State): readonly string[] {
  const { days } = deskOf(s);
  const on = new Set(week(s).map((e) => e.day));
  return on.size ? days.filter((x) => on.has(x)) : days.slice(0, 1);
}

/** Every problem that comes back takes this long to sort out that day. */
export const MESS = 10;
/** A bad day leaves less time for the next one, but never so little that it can't go better. */
export const MOST_MESS = 30;
export const onDay = (s: State, day: Day): WeekEvent[] => week(s).filter((e) => e.day === day);
export const lostOn = (s: State, day: Day): number => Math.min(MOST_MESS, MESS * onDay(s, day).filter((e) => e.trouble).length);

/** One line per job for the last table. */
export function cameBack(s: State, id: JobId): { text: string; trouble: boolean; verdict: Verdict } {
  const mine = week(s).filter((e) => e.job === id);
  const worst = mine.filter((e) => e.trouble).length ? mine.filter((e) => e.trouble) : mine.filter((e) => e.mixed);
  const shown = worst.length ? worst : mine.slice(0, 1);
  return { text: [...new Set(shown.map((e) => e.why))].join(' ') || 'Nothing.', trouble: shown.some((e) => e.trouble), verdict: shown.length ? verdictOf(shown[0]) : 'good' };
}

export type Verdict = 'good' | 'mixed' | 'bad';
export const verdictOf = (e: WeekEvent): Verdict => (e.trouble ? 'bad' : e.mixed ? 'mixed' : 'good');

export const signature = (s: State): string[] => week(s).map((e) => `${e.job}: ${e.title}: ${e.text}`);
