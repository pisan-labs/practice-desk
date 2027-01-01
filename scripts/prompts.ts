/** Writes the prompt for each recording of the clerk's Tuesday to Friday: node scripts/prompts.ts <folder>. */
import { mkdirSync, writeFileSync } from 'node:fs';
import { WEEK_FILES, WEEK_JOBS } from '../src/core/desks/clerk-files.ts';
import { PAID_FILE } from '../src/core/desks/clerk-paid.ts';

/** The reply depends on the main file and on one more. Everything else on the shelf leaves it as it is. */
export const WEEK_KEYS: Record<string, readonly (readonly [string, readonly string[]])[]> = {
  match: [['bill', ['pell']], ['bill+dock', ['pell', 'dock']]], late: [['letter', ['gantry']], ['letter+terms', ['gantry', 'terms']]], setup: [['full', ['florist']], ['safe', ['floristsafe']]], disc: [['bill', ['lark']]],
  stmt: [['theirs', ['marlst']], ['theirs+ours', ['marlst', 'septled']]], mott: [['email', ['mottmail']], ['email+run', ['mottmail', 'calendar']]], power: [['bills', ['power']], ['bills+log', ['power', 'kitchen']]], poster: [['said', ['said']]],
  who: [['bills', ['open']], ['bills+terms', ['open', 'terms']]], twice: [['list', ['services']], ['list+terms', ['services', 'terms']]], ivo: [['letter', ['ivoletter']], ['letter+card', ['ivoletter', 'tarncard']]], kofi: [['trips', ['trips']], ['trips+rates', ['trips', 'rates']]],
  cost: [['list', ['hollis']], ['list+paid', ['hollis', 'paid']]], lou: [['notes', ['scrib']]], heat: [['ana', ['heat']], ['ana+limits', ['heat', 'limits']]], sum: [['notes', ['weeklog']]],
};
const files: typeof WEEK_FILES = { ...WEEK_FILES, paid: PAID_FILE };
const asText = (id: string): string => {
  const f = files[id];
  const notes = f.notes ? f.head!.length - 1 : -1;
  return ['[Attached file]', f.title.toUpperCase(), ...f.lines, ...(f.head ? [f.head.filter(Boolean).join(' | ')] : []), ...(f.rows ?? []).map((r) => r.filter((c, i) => c || i < notes).join(' | '))].join('\n');
};
const out = process.argv[2];
mkdirSync(out, { recursive: true });
const write = (key: string, text: string): void => writeFileSync(`${out}/${key.replace('|', '__').replaceAll('+', '-')}.txt`, `${text}\n`);
for (const [job, sets] of Object.entries(WEEK_KEYS)) for (const a of WEEK_JOBS[job].asks) for (const [name, ids] of sets) write(`${a.id}|${name}`, [...ids.map(asText), a.text].join('\n\n'));
write('disc.what|none', WEEK_JOBS.disc.asks[0].text);
