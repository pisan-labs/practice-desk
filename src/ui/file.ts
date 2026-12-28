/** Files drawn as the paper they are. */
import { h } from './dom';
import { FILES, type FileId } from '../core/content';

export const fileTitle = (id: FileId): string => (id === 'posted' ? "Next week's posted schedule" : FILES[id].title);

const POSTED: readonly (readonly string[])[] = [
  ['Chess club', 'Hall', 'Mon 6 to 8 PM'], ['Tai chi', 'Studio', 'Mon 6 to 7 PM'], ['Blood drive', 'Hall', 'Tue 9 AM to 3 PM'], ['Toddler music', 'Studio', 'Tue 10 to 11 AM'],
  ["Tenants' meeting", 'Hall', 'Tue 3:30 to 5:30 PM'], ['Memorial, Erik Lindqvist', 'Studio', 'Wed 1 to 4 PM'], ['Pottery sale setup', 'Hall', 'Wed 3 to 6 PM'], ['Quilting', 'Studio', 'Thu 3 to 5 PM'],
];
const table = (rows: readonly (readonly string[])[], mark = false): HTMLElement =>
  h('table', { class: 'requests' }, h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Who'), h('th', { scope: 'col' }, 'Room'), h('th', { scope: 'col' }, 'When'))),
    h('tbody', {}, ...rows.map((r) => {
      const moved = mark && (r[0].startsWith('Memorial') || r[0].startsWith('Pottery'));
      const cells = !moved ? r : r[0].startsWith('Memorial') ? [r[0], 'Hall (moved by phone)', r[2]] : [r[0], r[1], 'Wed 4:30 to 7:30 PM (moved by phone)'];
      return h('tr', {}, ...cells.map((c) => h('td', {}, c)));
    })));

export function drawFile(id: FileId, moved: boolean): HTMLElement {
  if (id === 'posted') return h('div', { class: 'paper form' }, table(POSTED, moved));
  const f = FILES[id];
  const p = f.lines.map((l) => h('p', {}, l));
  if (f.rows) return h('div', { class: 'paper form' }, ...p, table(f.rows, moved));
  if (f.kind === 'card') return h('ol', { class: 'cards' }, ...f.lines.map((l) => h('li', {}, l)));
  return h('div', { class: `paper ${f.kind}` }, ...p);
}
