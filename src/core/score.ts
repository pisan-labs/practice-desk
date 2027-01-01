/** What a whole week is worth, and the level on the certificate. */
import { NOTHING } from './reply';
import { deskOf, judged, type State } from './state';
import type { DeskId, JobId, Mode } from './types';
import { cameBack } from './week';

export const LEVELS = ['Beginner', 'Skilled', 'Expert'] as const;
export type Level = (typeof LEVELS)[number];
export const SKILLED = 65;
export const EXPERT = 85;

/** A quarter for handing over, a quarter for checking, and half for how the tasks went. */
export interface Scores {
  /** Tasks handed over well, out of how many. */
  handed: readonly [number, number];
  /** Polly's answers judged right, out of how many. */
  checked: readonly [number, number];
  /** Went well, mixed, went wrong. */
  results: readonly [number, number, number];
  percent: number;
  /** Tasks that were done again, in a learning week. */
  again?: number;
}

/**
 * Whether Polly got what the task needs and nothing that it must not see. A short task done by hand counts too.
 * Null for a long task done by hand: that is neither.
 */
export function handedWell(s: State, id: JobId): boolean | null {
  const j = s.jobs[id];
  const J = deskOf(s).jobs[id];
  if (j.pasted) return false;
  if (j.out === null) return j.reply === null ? null : false;
  if (j.mode === 'hand') return J.quick ? true : null;
  if (!j.reply || j.reply === NOTHING) return false;
  return (J.needs ?? [J.main]).every((f) => j.attached.includes(f));
}

/** The files that were missing when it was handed over. */
export const lacked = (s: State, id: JobId): string[] => { const d = deskOf(s); return (d.jobs[id].needs ?? [d.jobs[id].main]).filter((f) => !s.jobs[id].attached.includes(f)).map((f) => d.files[f].title); };

/** Nobody gets a full mark for three good tasks out of twenty-one, so each part counts at least half of them. */
const part = (marks: boolean[], all: number): readonly [number, number] => [marks.filter(Boolean).length, Math.max(marks.length, Math.ceil(all / 2))];

export function scoresOf(s: State): Scores {
  const ids = deskOf(s).jobIds;
  const handed = part(ids.map((id) => handedWell(s, id)).filter((x) => x !== null), ids.length);
  const checked = part(ids.map((id) => judged(s, id)?.right).filter((x) => x !== undefined), ids.length);
  const verdicts = ids.map((id) => cameBack(s, id).verdict);
  const n = (v: string): number => verdicts.filter((x) => x === v).length;
  const results = [n('good'), n('mixed'), n('bad')] as const;
  const share = ([a, b]: readonly [number, number]): number => a / b;
  return { handed, checked, results, percent: Math.round(25 * share(handed) + 25 * share(checked) + (50 * (results[0] + results[1] / 2)) / ids.length), ...(s.mode === 'fix' && { again: s.fixed.length }) };
}

/** Going back to fix things can take somebody to Skilled. Expert has to be earned the first time. */
export const levelOf = (percent: number, mode: Mode): Level => (percent >= EXPERT && mode === 'live' ? 'Expert' : percent >= SKILLED ? 'Skilled' : 'Beginner');

/** One finished week, as it is kept in the account. The certificate is drawn from this, now and years later. */
export interface Certificate { id: string; desk: DeskId; mode: Mode; level: Level; name: string; done: string; scores: Scores }
