/** Files drawn as the paper they are. */
import { h } from './dom';
import type { DeskFile } from '../core/types';

const scans = import.meta.glob<string>('../img/*.webp', { eager: true, query: '?inline', import: 'default' });

/** With `notes`, the last column goes on a line of its own, so that a narrow screen can't hide it. */
const table = (head: readonly string[], rows: readonly (readonly string[])[], notes = false): HTMLElement => {
  const n = head.length - (notes ? 1 : 0);
  return h('div', { class: 'scroll', tabindex: '0', role: 'group', 'aria-label': 'Table' }, h('table', { class: 'requests' }, h('thead', {}, h('tr', {}, ...head.slice(0, n).map((c) => h('th', { scope: 'col' }, c)))),
    h('tbody', {}, ...rows.flatMap((r) => [
      h('tr', {}, ...r.slice(0, n).map((c) => h('td', {}, c))),
      ...(notes && r[n] ? [h('tr', { class: 'notes' }, h('td', {}), h('td', { colspan: n - 1 }, h('strong', {}, `${head[n]}: `), r[n]))] : []),
    ]))));
};

export function drawFile(f: DeskFile): HTMLElement {
  const p = f.lines.map((l) => h('p', {}, l));
  if (f.pages) return h('div', { class: 'scans' }, ...p, h('ol', {}, ...f.pages.map((g) => h('li', {}, h('img', { src: scans[`../img/${g.id}.webp`], alt: g.alt, width: 440, loading: 'lazy' })))));
  if (f.rows) return h('div', { class: 'paper form' }, ...p, table(f.head ?? [], f.rows, f.notes));
  if (f.kind === 'card' && f.lines.length > 2) {
    // A question on top belongs to all the cards, so it isn't one of them.
    const top = f.lines[0].startsWith('The question:');
    return h('div', {}, top && p[0], h('ol', { class: 'cards' }, ...f.lines.slice(top ? 1 : 0).map((l) => h('li', {}, l))));
  }
  return h('div', { class: `paper ${f.kind}` }, ...p);
}
