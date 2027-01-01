/** The afternoon so far, kept in this browser only. */
import { DESK_IDS } from './desks';
import { deskOf, newState, type State } from './state';

const KEY = 'practice-desk';
export function load(): State | null {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? 'null') as (Omit<State, 'v'> & { v: number }) | null;
    if (!raw) return null;
    // Until there were more desks, every afternoon was the coordinator's.
    const s = { ...raw, ...(raw.v === 1 && { desk: 'coordinator' }), v: 3 } as State;
    // Until January 2027 the check was a line of the learner's own.
    if (raw.v < 3) for (const j of Object.values(s.jobs)) { delete (j as { predict?: string }).predict; j.check = null; }
    return raw.v <= 3 && DESK_IDS.includes(s.desk) && Object.keys(newState(s.desk)).every((k) => k in s) && deskOf(s).jobIds.every((id) => id in s.jobs) ? s : null;
  } catch { return null; }
}
export function save(s: State): void { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* Storage blocked: a reload starts over. */ } }
export function wipe(): void { try { localStorage.removeItem(KEY); } catch { /* Nothing stored. */ } }
