/** The afternoon so far, kept in this browser only. */
import { DESK_IDS } from './desks';
import { deskOf, newState, type State } from './state';

const KEY = 'practice-desk';
export function load(): State | null {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? 'null') as (Omit<State, 'v'> & { v: number }) | null;
    if (!raw) return null;
    // Until there were more desks, every afternoon was the coordinator's.
    const s = (raw.v === 1 ? { ...raw, v: 2, desk: 'coordinator' } : raw) as State;
    return s.v === 2 && DESK_IDS.includes(s.desk) && Object.keys(newState(s.desk)).every((k) => k in s) && deskOf(s).jobIds.every((id) => id in s.jobs) ? s : null;
  } catch { return null; }
}
export function save(s: State): void { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* Storage blocked: a reload starts over. */ } }
export function wipe(): void { try { localStorage.removeItem(KEY); } catch { /* Nothing stored. */ } }
