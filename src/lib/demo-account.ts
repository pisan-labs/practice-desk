/** A pretended sign-in for the copy in a single file, which has no server. Everything stays in this browser. */
import { asCertificate, asWeek, forAccount, type Account, type Person, type Records } from '../core/account';
import type { Certificate } from '../core/score';
import { h } from '../ui/dom';

const KEY = 'practice-desk-demo';
interface Kept { in: boolean; weeks: Record<string, unknown>; certificates: unknown[] }
let memory: Kept = { in: false, weeks: {}, certificates: [] };
const read = (): Kept => { try { return { ...memory, ...(JSON.parse(localStorage.getItem(KEY) ?? 'null') as Kept | null) }; } catch { return memory; } };
const write = (k: Kept): void => { memory = k; try { localStorage.setItem(KEY, JSON.stringify(k)); } catch { /* Kept for this page only. */ } };
const ME: Person = { id: 'demo', email: 'you@example.com', name: '' };

export function demoAccount(): Account {
  let tell: (p: Person | null) => void = () => undefined;
  const set = (on: boolean): void => { write({ ...read(), in: on }); draw(); tell(on ? ME : null); };
  let host: HTMLElement | null = null;
  const draw = (): void => {
    host?.replaceChildren(read().in
      ? h('button', { type: 'button', class: 'plain', onclick: () => set(false) }, 'Sign out')
      : h('button', { type: 'button', class: 'plain', onclick: () => set(true) }, 'Pretend to sign in'));
  };
  const records: Records = {
    weeks: async () => Object.values(read().weeks).map(asWeek).filter((s) => s !== null),
    saveWeek: async (s) => { const k = read(); write({ ...k, weeks: { ...k.weeks, [s.desk]: forAccount(s) } }); },
    dropWeek: async (desk) => { const k = read(); const weeks = { ...k.weeks }; delete weeks[desk]; write({ ...k, weeks }); },
    certificates: async () => read().certificates.map(asCertificate).filter((c) => c !== null),
    addCertificate: async (c) => { const made: Certificate = { ...c, id: `demo-${Date.now()}-${read().certificates.length}`, done: new Date().toISOString() }; const k = read(); write({ ...k, certificates: [made, ...k.certificates] }); return made; },
    dropCertificate: async (id) => { const k = read(); write({ ...k, certificates: k.certificates.filter((c) => (c as Certificate).id !== id) }); },
  };
  return { demo: true, mount: (x) => { host = x; draw(); }, watch: (cb) => { tell = cb; cb(read().in ? ME : null); }, records: () => records };
}
