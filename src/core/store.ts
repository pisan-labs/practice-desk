/** The afternoon so far, kept in this browser only. */
import { newState, type State } from './state';

const KEY = 'practice-desk';
export function load(): State | null {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? 'null') as State | null;
    return s && s.v === 1 && Object.keys(newState()).every((k) => k in s) ? s : null;
  } catch { return null; }
}
export function save(s: State): void { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* Storage blocked: a reload starts over. */ } }
export function wipe(): void { try { localStorage.removeItem(KEY); } catch { /* Nothing stored. */ } }
