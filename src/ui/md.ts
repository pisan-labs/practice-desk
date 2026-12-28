import { h } from './dom';
import { parse, type Block, type Span } from '../core/md';

const inline = (list: Span[]): (Node | string)[] => list.map((s) => (s.t === 'br' ? h('br') : s.t === 'strong' ? h('strong', {}, s.v) : s.v));

function block(b: Block): HTMLElement {
  switch (b.t) {
    case 'h': return h('p', { class: 'md-h' }, ...inline(b.spans));
    case 'p': return h('p', {}, ...inline(b.spans));
    case 'hr': return h('hr');
    case 'quote': return h('blockquote', {}, ...b.blocks.map(block));
    case 'table':
      return h('div', { class: 'scroll', tabindex: '0', role: 'region', 'aria-label': 'Weekly grid' },
        h('table', {}, h('thead', {}, h('tr', {}, ...b.head.map((c) => h('th', { scope: 'col' }, ...inline(c))))),
          h('tbody', {}, ...b.rows.map((r) => h('tr', {}, ...r.map((c, i) => (i ? h('td', {}, ...inline(c)) : h('th', { scope: 'row' }, ...inline(c)))))))));
    default: return h(b.t, {}, ...b.items.map((i) => h('li', {}, ...inline(i))));
  }
}
export const renderMd = (text: string): HTMLElement[] => parse(text).map(block);
