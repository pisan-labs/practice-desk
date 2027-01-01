/** Writes the prompt for each recording of a desk's later days: npx vite-node scripts/prompts.ts <desk> <folder> [new]. With `new`, only what has no recording yet. */
import { mkdirSync, writeFileSync } from 'node:fs';
import { DESKS, loadDesk } from '../src/core/desks';
import { PAID_FILE } from '../src/core/desks/clerk-paid';
import { WEEK_FILES, WEEK_JOBS } from '../src/core/desks/clerk-files';
import { recordings, type Week } from '../src/core/later';
import { REPLIES } from '../src/core/reply';
import type { DeskFile, DeskId } from '../src/core/types';

const asText = (f: DeskFile): string => {
  const notes = f.notes ? f.head!.length - 1 : -1;
  return ['[Attached file]', f.title.toUpperCase(), ...f.lines, ...(f.head ? [f.head.filter(Boolean).join(' | ')] : []), ...(f.rows ?? []).map((r) => r.filter((c, i) => c || i < notes).join(' | '))].join('\n');
};
/** The clerk's Tuesday to Friday came first, and has a list of its own: what each reply depends on. */
const CLERK_KEYS: Record<string, readonly (readonly [string, readonly string[]])[]> = {
  match: [['bill', ['pell']], ['bill+dock', ['pell', 'dock']]], late: [['letter', ['gantry']], ['letter+terms', ['gantry', 'terms']]], setup: [['full', ['florist']], ['safe', ['floristsafe']]], disc: [['bill', ['lark']]],
  stmt: [['theirs', ['marlst']], ['theirs+ours', ['marlst', 'septled']]], mott: [['email', ['mottmail']], ['email+run', ['mottmail', 'calendar']]], power: [['bills', ['power']], ['bills+log', ['power', 'kitchen']]], poster: [['said', ['said']]],
  who: [['bills', ['open']], ['bills+terms', ['open', 'terms']]], twice: [['list', ['services']], ['list+terms', ['services', 'terms']]], ivo: [['letter', ['ivoletter']], ['letter+card', ['ivoletter', 'tarncard']]], kofi: [['trips', ['trips']], ['trips+rates', ['trips', 'rates']]],
  cost: [['list', ['hollis']], ['list+paid', ['hollis', 'paid']]], lou: [['notes', ['scrib']]], heat: [['ana', ['heat']], ['ana+limits', ['heat', 'limits']]], sum: [['notes', ['weeklog']]],
};
const [desk, out, only] = process.argv.slice(-3).includes('new') ? process.argv.slice(-3) : [...process.argv.slice(-2), ''];
mkdirSync(out, { recursive: true });
await loadDesk(desk as DeskId);
let n = 0;
const write = (key: string, files: readonly DeskFile[], text: string): void => {
  if (only && REPLIES[key]) return;
  writeFileSync(`${out}/${key.replace('|', '__').replaceAll('+', '-')}.txt`, `${[...files.map(asText), text].join('\n\n')}\n`);
  n++;
};
if (desk === 'clerk') {
  const files: typeof WEEK_FILES = { ...WEEK_FILES, paid: PAID_FILE };
  for (const [job, sets] of Object.entries(CLERK_KEYS)) for (const a of WEEK_JOBS[job].asks) for (const [name, ids] of sets) write(`${a.id}|${name}`, ids.map((f) => files[f]), a.text);
  write('disc.what|none', [], WEEK_JOBS.disc.asks[0].text);
} else {
  const week = ((await import(`../src/core/weeks/${desk}.ts`)) as Record<string, Week | null>)[`${desk.toUpperCase()}_WEEK`];
  if (!week) throw new Error(`${desk} has no week yet`);
  for (const d of week.days) for (const t of Object.values(d.tasks)) for (const r of recordings(t)) write(r.key, r.files.map((f) => DESKS[desk as DeskId].files[f]), r.ask);
}
console.log(`${n} prompts in ${out}`);
