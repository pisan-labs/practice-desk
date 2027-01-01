/** The certificate as a drawing: one page, letter size, always on white, made from what the account keeps. */
import perch from '../img/polly-perch.svg?raw';
import { CARDS } from './desks';
import type { Certificate } from './score';
import type { Mode } from './types';

export const MODES: Record<Mode, { name: string; line: string }> = {
  fix: { name: 'Learning week', line: 'Going back to fix things was allowed.' },
  live: { name: 'Real week', line: 'Nothing could be undone.' },
};
export const WIDTH = 816;
export const HEIGHT = 1056;
/** How often somebody went back is part of the truth. */
const modeLine = (c: Certificate): string => (c.mode === 'fix' && Number.isInteger(c.scores.again) ? `${c.scores.again === 0 ? 'No task was' : c.scores.again === 1 ? 'One task was' : `${c.scores.again} tasks were`} done again.` : MODES[c.mode].line);
/** The name as it is printed. Long ones get smaller, and no name is longer than this. */
export const NAME_MAX = 60;
export const cleanName = (x: string): string => x.normalize('NFC').replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, NAME_MAX).trim();

const xml = (x: string): string => x.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const dateOf = (iso: string): string => new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
export const jobOf = (c: Certificate): string => (CARDS as Partial<typeof CARDS>)[c.desk]?.name ?? 'Practice Desk';
export const fileName = (c: Certificate, type: string): string => `practice-desk-${c.desk}-${c.level}-${c.done.slice(0, 10)}.${type}`.toLowerCase();

/** The certificate in words, for a screen reader and for the list. */
export const describe = (c: Certificate): string => `Certificate of completion. ${c.name}, one week as ${jobOf(c).toLowerCase()} with an AI assistant. Level: ${c.level}, ${c.scores.percent} of 100. ${MODES[c.mode].name}. ${modeLine(c)} ${dateOf(c.done)}.`;

/** The parrot in its daytime colours. A picture can't read them from the page. */
const INK: Record<string, string> = { wall: '#d8e5e8', desk: '#8fb0b8', edge: '#6f949d', paper: '#ffffff', ink: '#15272d', soft: '#9fb4ba', acc: '#0b5f73', acc2: '#5aa3b3', yel: '#f2d65c', org: '#d9843b' };
const PARROT = perch.replace(/var\(--pic-([a-z0-9]+)\)/g, (_m, k: string) => INK[k]);

const SANS = "'Avenir Next', Avenir, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
const SERIF = "Georgia, 'Times New Roman', serif";

export function certificateSvg(c: Certificate): string {
  const mid = WIDTH / 2;
  const text = (y: number, size: number, words: string, more = ''): string => `<text x="${mid}" y="${y}" font-size="${size}" text-anchor="middle" ${more}>${xml(words)}</text>`;
  const nameSize = Math.max(22, Math.min(50, Math.floor(1180 / Math.max(1, [...c.name].length))));
  const { handed, checked, results, percent } = c.scores;
  const rows: [string, string][] = [
    ['Tasks handed over well', `${handed[0]} of ${handed[1]}`],
    ["Polly's answers judged right", `${checked[0]} of ${checked[1]}`],
    ['Tasks that went well', `${results[0]} of ${results[0] + results[1] + results[2]}`],
    ['Score', `${percent} of 100`],
  ];
  const parrot = PARROT.replace(/<\?xml[^>]*>/, '').replace(/^\s*<svg\b([^>]*)>/, (_m, a: string) => `<svg x="${mid - 82}" y="100" width="164" height="123"${a.replace(/\s(?:width|height|x|y|class|role|aria-[a-z]+)="[^"]*"/g, '')}>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}" role="img" aria-label="${xml(describe(c))}">`
    + `<rect width="${WIDTH}" height="${HEIGHT}" fill="#fff"/>`
    + `<rect x="34" y="34" width="${WIDTH - 68}" height="${HEIGHT - 68}" fill="none" stroke="#0b5f73" stroke-width="5"/><rect x="46" y="46" width="${WIDTH - 92}" height="${HEIGHT - 92}" fill="none" stroke="#bccbcf" stroke-width="1.5"/>`
    + parrot
    + `<g font-family="${SANS}" fill="#15272d">`
    + text(282, 17, 'HINTWISE PRACTICE DESK', 'letter-spacing="3" fill="#4b5f66"')
    + text(334, 42, 'Certificate of completion', `font-family="${SERIF}"`)
    + text(420, nameSize, c.name, 'font-weight="700"')
    + `<path d="M${mid - 210} 440h420" stroke="#bccbcf" stroke-width="1.5"/>`
    + text(476, 19, 'completed a simulated work week of five days as')
    + text(514, 27, jobOf(c), 'font-weight="700"')
    + text(544, 19, 'with an AI assistant')
    + `<rect x="${mid - 150}" y="576" width="300" height="92" rx="10" fill="#0b5f73"/>`
    + text(606, 15, 'LEVEL', 'fill="#d8e5e8" letter-spacing="3"') + text(650, 40, c.level, 'fill="#fff" font-weight="700"')
    + text(704, 17, `${MODES[c.mode].name}. ${modeLine(c)}`, 'fill="#15272d"')
    + rows.map(([a, b], i) => `<text x="${mid - 190}" y="${758 + i * 31}" font-size="18">${xml(a)}</text><text x="${mid + 190}" y="${758 + i * 31}" font-size="18" font-weight="700" text-anchor="end">${xml(b)}</text>${i < rows.length - 1 ? `<path d="M${mid - 190} ${767 + i * 31}h380" stroke="#d8e5e8" stroke-width="1.5"/>` : ''}`).join('')
    + text(904, 19, dateOf(c.done), 'font-weight="700"')
    + `<g fill="#4b5f66">${text(944, 14, 'A practice exercise by HintWise, and not a professional qualification.')}${text(964, 14, 'HintWise did not check who played. The three levels are Beginner, Skilled and Expert.')}${text(984, 14, 'practice-desk.hintwise.org')}</g>`
    + '</g></svg>';
}
