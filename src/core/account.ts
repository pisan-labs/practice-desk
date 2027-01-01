/** What the page needs from a sign-in. The real one is in src/signin-boot.ts, a pretended one in src/lib/demo-account.ts. */
import { LEVELS, type Certificate } from './score';
import type { State } from './state';
import { readyFor, revive } from './store';

export interface Person {
  id: string;
  email: string | null;
  /** From a Google account. Empty after an emailed code. */
  name: string;
}
export type NewCertificate = Omit<Certificate, 'id' | 'done'>;
/** One person's weeks and certificates. Everything throws when it fails. */
export interface Records {
  weeks(): Promise<State[]>;
  saveWeek(s: State): Promise<void>;
  dropWeek(desk: State['desk']): Promise<void>;
  certificates(): Promise<Certificate[]>;
  addCertificate(c: NewCertificate): Promise<Certificate>;
  dropCertificate(id: string): Promise<void>;
}
export interface Account {
  /** Draws the sign-in buttons, or the person and "Sign out". */
  mount(host: HTMLElement): void;
  /** Calls back once it is known who is there, and again on every change. */
  watch(cb: (p: Person | null) => void): void;
  records(p: Person): Records;
  /** True in a copy that only pretends. */
  demo?: boolean;
}

/** What goes to the account: the choices, without what people typed about their own work. */
export const forAccount = (s: State): State => ({ ...s, own: { task: '', reader: '', tell: '', check: '', against: '', hold: '' }, before: [] });

const pair = (x: unknown, n: number): boolean => Array.isArray(x) && x.length === n && x.every((i) => Number.isInteger(i) && i >= 0);
/** A row as it was stored, or null when it makes no sense. */
export function asCertificate(x: unknown): Certificate | null {
  const c = x as Certificate | null;
  if (!c || typeof c !== 'object' || typeof c.id !== 'string' || typeof c.name !== 'string' || typeof c.desk !== 'string' || Number.isNaN(Date.parse(c.done))) return null;
  if (!LEVELS.includes(c.level) || !['fix', 'live'].includes(c.mode)) return null;
  const s = c.scores;
  if (!s || !pair(s.handed, 2) || !pair(s.checked, 2) || !pair(s.results, 3) || !Number.isFinite(s.percent)) return null;
  return { id: c.id, desk: c.desk, mode: c.mode, level: c.level, name: c.name, done: c.done, scores: s };
}
const asWeek = (x: unknown): State | null => { const s = revive(x); return s?.mode ? s : null; };
/** The weeks of an account, as they were stored. Each needs its job loaded, and it throws when that fails: better no list than half of one. */
export async function asWeeks(rows: readonly unknown[]): Promise<State[]> {
  await Promise.all(rows.map(readyFor));
  return rows.map(asWeek).filter((s) => s !== null);
}
