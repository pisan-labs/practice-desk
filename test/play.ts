import { DESKS } from '../src/core/desks';
import type { DeskId, FileId, JobId, Tray } from '../src/core/types';
import type { Pick } from '../src/core/checks';
import * as S from '../src/core/state';

export function begin(trays: Partial<Record<JobId, Tray>> = {}, fallback: Tray = 'together', desk: DeskId = 'coordinator'): S.State {
  let s: S.State = { ...S.newState(desk), phase: 'sort', mode: DESKS[desk].plan ? 'live' : null };
  for (const id of S.planOf(s).jobIds) s = S.setTray(s, id, trays[id] ?? fallback);
  return S.finishSort(s);
}
/** Takes a job from the desk to a draft with the given files and request. */
export function draft(s: S.State, id: JobId, files: FileId[], ask?: string): S.State {
  s = S.setMode(S.startJob(back(s), id), id, 'ai');
  for (const f of s.jobs[id].attached) s = S.toggleFile(s, id, f);
  for (const f of files) s = S.toggleFile(s, id, f);
  if (ask) s = S.setAsk(s, id, ask);
  return S.ask(s, id);
}
export const out = (s: S.State, id: JobId, option: string, check: Pick = 'fine'): S.State => {
  const next = S.send(S.setCheck(s, id, check), id, option);
  if (next.jobs[id].out !== option) throw new Error(`${option} did not go out for ${id}: ${S.options(s, id).map((o) => o.id).join(', ')}`);
  return next;
};
export const byHand = (s: S.State, id: JobId): S.State => S.setMode(S.startJob(back(s), id), id, 'hand');
export const back = (s: S.State): S.State => ({ ...s, phase: 'desk', current: null });
