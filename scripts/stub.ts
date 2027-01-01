/** Empty replies for a week that has none yet, so that the tests of days, minutes and choices can run: npx vite-node scripts/stub.ts <desk> [clear]. */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { recordings, type Week } from '../src/core/later';

const [desk, clear] = process.argv.at(-1) === 'clear' ? [process.argv.at(-2)!, true] : [process.argv.at(-1)!, false];
const STUB = 'Not recorded yet. This stands here so that the rest can be tested.';
const week = ((await import(`../src/core/weeks/${desk}.ts`)) as Record<string, Week>)[`${desk.toUpperCase()}_WEEK`];
const read = <T>(f: string): Record<string, T> => (existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) as Record<string, T> : {});
const [repliesAt, checksAt] = [`src/data/week-replies/${desk}.json`, `src/data/week-checks/${desk}.json`];
const replies = read<string>(repliesAt);
const checks = read<{ is: string; note: string }>(checksAt);
for (const k of Object.keys(replies)) if (replies[k] === STUB) { delete replies[k]; if (checks[k]?.note === 'Not judged yet.') delete checks[k]; }
if (!clear) for (const t of week.days.flatMap((d) => Object.values(d.tasks))) for (const { key } of recordings(t)) { replies[key] ??= STUB; checks[key] ??= { is: 'fine', note: 'Not judged yet.' }; }
writeFileSync(repliesAt, `${JSON.stringify(replies, null, 2)}\n`);
writeFileSync(checksAt, `${JSON.stringify(checks, null, 2)}\n`);
console.log(`${Object.values(replies).filter((r) => r === STUB).length} of ${Object.keys(replies).length} replies for ${desk} are still empty`);
