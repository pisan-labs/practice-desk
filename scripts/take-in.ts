/**
 * Files recorded replies of a desk's later days: npx vite-node scripts/take-in.ts <desk> <folder with prompts> <folder with replies> [all].
 * Each reply has the file name of its prompt. They go to recordings/ and src/data/week-replies/<desk>.json, word for word.
 */
import { existsSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';

const [desk, prompts, replies] = process.argv.slice(-4).filter((x) => x !== 'all').slice(-3);
const store = `src/data/week-replies/${desk}.json`;
const all = JSON.parse(readFileSync(store, 'utf8')) as Record<string, string>;
const day = new Date().toISOString().slice(0, 10);
const missing: string[] = [];
for (const f of readdirSync(prompts).filter((x) => x.endsWith('.txt'))) {
  const key = f.slice(0, -4).replace('__', '|').replaceAll('-', '+');
  if (!existsSync(`${replies}/${f}`)) { if (!all[key]) missing.push(key); continue; }
  const reply = readFileSync(`${replies}/${f}`, 'utf8').trim();
  all[key] = reply;
  writeFileSync(`recordings/${f.slice(0, -4)}.md`, `<!-- ${key} · recorded ${day} · one try -->\n\n## Sent\n\n\`\`\`\`text\n${readFileSync(`${prompts}/${f}`, 'utf8').trim()}\n\`\`\`\`\n\n## Reply, word for word\n\n${reply}\n`);
}
// What no prompt asks for any more goes away, when this was the full set.
if (process.argv.includes('all')) for (const k of Object.keys(all)) { const f = `${k.replace('|', '__').replaceAll('+', '-')}`; if (!existsSync(`${prompts}/${f}.txt`)) { delete all[k]; if (existsSync(`recordings/${f}.md`)) unlinkSync(`recordings/${f}.md`); } }
writeFileSync(store, `${JSON.stringify(Object.fromEntries(Object.entries(all).sort(([a], [b]) => (a < b ? -1 : 1))), null, 2)}\n`);
console.log(`${Object.keys(all).length} replies for ${desk}${missing.length ? `. Still missing: ${missing.join(', ')}` : ''}`);
