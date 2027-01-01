/** The afternoon so far, kept in this browser only. */
import { DESK_IDS, isLoaded, loadDesk } from './desks';
import { atStart, deskOf, isWeek, newState, type State } from './state';
import type { DeskId } from './types';

const KEY = 'practice-desk';
const rawDesk = (raw: { v?: unknown; desk?: unknown }): DeskId | undefined => DESK_IDS.find((id) => id === (raw.v === 1 ? 'coordinator' : raw.desk));
/** Gets the job ready that a saved game belongs to. Before `revive`, which needs it. */
export async function readyFor(x: unknown): Promise<void> {
  const raw = x as { v?: unknown; desk?: unknown; phase?: unknown } | null;
  const desk = raw && typeof raw === 'object' && raw.phase !== 'start' ? rawDesk(raw) : undefined;
  if (desk) await loadDesk(desk);
}
/** The same for what lies in this browser. */
export const readySaved = (): Promise<void> => readyFor(stored());
/** A saved game from any version, or null when it makes no sense. */
export function revive(x: unknown): State | null {
  const raw = x as (Partial<Omit<State, 'v'>> & { v: number }) | null;
  if (!raw || typeof raw !== 'object' || !(raw.v >= 1 && raw.v <= 4)) return null;
  // Until there were more desks, every afternoon was the coordinator's.
  const desk = rawDesk(raw);
  if (!desk) return null;
  if (raw.phase === 'start') return atStart(desk, raw.own);
  if (!isLoaded(desk)) return null;
  const s = { ...newState(desk), ...raw, desk, v: 4 } as State;
  const jobs = s.jobs ?? {};
  // The clerk's afternoon became the Monday of a week. What was under way on the old one starts again.
  // So does an afternoon at a desk that has grown a week since.
  if (isWeek(s) && (raw.v < 4 || (deskOf(s).plan![0].jobIds.every((id) => id in jobs) && !deskOf(s).jobIds.every((id) => id in jobs)))) return { ...newState(desk, s.own) };
  if (!Object.keys(newState(desk)).every((k) => k in s) || !deskOf(s).jobIds.every((id) => id in jobs)) return null;
  // Until January 2027 the check was a line of the learner's own.
  if (raw.v < 3) for (const j of Object.values(jobs)) { delete (j as { predict?: string }).predict; j.check = null; }
  return s;
}
function stored(): unknown { try { return JSON.parse(localStorage.getItem(KEY) ?? 'null'); } catch { return null; } }
export const load = (): State | null => { try { return revive(stored()); } catch { return null; } };
export function save(s: State): void { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* Storage blocked: a reload starts over. */ } }
export function wipe(): void { try { localStorage.removeItem(KEY); } catch { /* Nothing stored. */ } }

/** Whose week it is that lies in this browser. Null while nobody is signed in. */
const OWNER = 'practice-desk-owner';
export function owner(): string | null { try { return localStorage.getItem(OWNER); } catch { return null; } }
export function setOwner(id: string | null): void { try { if (id) localStorage.setItem(OWNER, id); else localStorage.removeItem(OWNER); } catch { /* Storage blocked. */ } }
