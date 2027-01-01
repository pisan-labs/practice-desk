import { h } from './dom';
import { parse, spans, type Block, type Span } from '../core/md';

const inline = (list: Span[]): (Node | string)[] => list.flatMap((s) => (s.t === 'br' ? (s.dot ? [h('br'), '• '] : h('br')) : s.t === 'text' ? s.v : h(s.t, {}, s.v)));

function block(b: Block): HTMLElement {
  switch (b.t) {
    case 'h': return h('p', { class: 'md-h' }, ...inline(b.spans));
    case 'p': return h('p', {}, ...inline(b.spans));
    case 'hr': return h('hr');
    case 'pre': return h('pre', { class: 'code', tabindex: '0', role: 'region', 'aria-label': 'To copy' }, b.v);
    case 'quote': return h('blockquote', {}, ...b.blocks.map(block));
    case 'table':
      return h('div', { class: 'scroll', tabindex: '0', role: 'region', 'aria-label': 'Table' },
        h('table', {}, h('thead', {}, h('tr', {}, ...b.head.map((c) => h('th', { scope: 'col' }, ...inline(c))))),
          h('tbody', {}, ...b.rows.map((r) => h('tr', {}, ...r.map((c, i) => (i ? h('td', {}, ...inline(c)) : h('th', { scope: 'row' }, ...inline(c)))))))));
    default: return h(b.t, b.t === 'ol' && b.start ? { start: String(b.start) } : {}, ...b.items.map((i) => h('li', {}, ...inline(i))));
  }
}
export const renderMd = (text: string): HTMLElement[] => parse(text).map(block);
/** One line with **bold** in it. */
export const rich = (text: string): (Node | string)[] => inline(spans(text));
