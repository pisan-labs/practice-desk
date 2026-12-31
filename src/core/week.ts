/** What the days after make of the afternoon. Pure: the same afternoon always gives the same days. */
import { deskOf, type State } from './state';
import type { JobId, WeekEvent } from './types';

/** What went out for a job, and whether a reply was ever on the screen. */
export const look = (s: State): { out: (id: JobId) => string | null; seen: (key: string) => boolean } => ({
  out: (id) => s.jobs[id].out,
  seen: (key) => Object.values(s.jobs).some((j) => j.seen.includes(key)),
});

export function week(s: State): WeekEvent[] {
  const d = deskOf(s);
  const events: WeekEvent[] = [];
  d.week(s, (day, job, title, text, trouble) => { events.push({ day, job, title, text, trouble: Boolean(trouble), ...trouble }); });
  return events.sort((a, b) => d.days.indexOf(a.day) - d.days.indexOf(b.day));
}

/** The days on which something happens. A day with nothing on it is not shown. */
export function busyDays(s: State): readonly string[] {
  const { days } = deskOf(s);
  const on = new Set(week(s).map((e) => e.day));
  return on.size ? days.filter((x) => on.has(x)) : days.slice(0, 1);
}

/** One line per job for the last table. */
export function cameBack(s: State, id: JobId): { text: string; trouble: boolean } {
  const mine = week(s).filter((e) => e.job === id);
  const bad = mine.filter((e) => e.trouble);
  return bad.length ? { text: bad.map((e) => e.title).join('. ') + '.', trouble: true } : { text: mine[0] ? `${mine[0].title}.` : 'Nothing.', trouble: false };
}

export const signature = (s: State): string[] => week(s).map((e) => `${e.job}: ${e.title}: ${e.text}`);
