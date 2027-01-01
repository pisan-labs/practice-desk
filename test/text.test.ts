import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { REPLIES, replyText } from '../src/core/reply';
import { ACCESS_WARNING } from '../src/core/desks/coordinator';
import { CLERK_QUOTES } from '../src/core/desks/clerk';
import { HR_QUOTES } from '../src/core/desks/hr';
import { SUPPORT_QUOTES } from '../src/core/desks/support';
import { CLINIC_QUOTES, KAREN_QUOTES } from '../src/core/desks/clinic';
import { INSTRUCTOR_QUOTES, SCORE_QUOTES } from '../src/core/desks/instructor';
import { PAYROLL_QUOTES } from '../src/core/desks/payroll';
import { CLAIMS_QUOTES, LIMIT_QUOTES, MAY_QUOTES } from '../src/core/desks/claims';
import { ORDERS_QUOTES, TEXT_QUOTES } from '../src/core/desks/orders';
import { ADVICE_QUOTES, DELETE_QUOTES, PARALEGAL_QUOTES } from '../src/core/desks/paralegal';
import { PROPERTY_QUOTES } from '../src/core/desks/property';
import { SALES_QUOTES } from '../src/core/desks/sales';
import { parse, type Block, type Span } from '../src/core/md';
import { ownRequest } from '../src/core/own';
import { newState } from '../src/core/state';

const words = (b: Block): string => {
  const line = (l: Span[]): string => l.map((s) => (s.t === 'br' ? ' ' : s.v)).join('');
  switch (b.t) {
    case 'hr': return '';
    case 'pre': return b.v;
    case 'quote': return b.blocks.map(words).join(' ');
    case 'table': return [b.head, ...b.rows].flat().map(line).join(' ');
    case 'ul': case 'ol': return b.items.map(line).join(' ');
    default: return line(b.spans);
  }
};

describe('the recorded replies', () => {
  it('are the recordings, word for word', () => {
    const files = readdirSync('recordings').filter((f) => f.includes('__'));
    expect(files.length).toBe(Object.keys(REPLIES).length);
    for (const f of files) {
      const t = readFileSync(`recordings/${f}`, 'utf8');
      expect(t.split('## Reply, word for word\n\n')[1].trim()).toBe(REPLIES[t.match(/<!-- (\S+) /)![1]]);
    }
  });
  it.each(Object.keys(REPLIES))('%s is drawn without stray markup and loses no words', (k) => {
    const shown = parse(REPLIES[k]).map(words).join(' ');
    // A star right behind a word, or at the start of a remark that it points to, is a footnote.
    expect(shown.replace(/(?<=\w)\*(?!\w)|(?<= )\*(?=[A-Z0-9])/g, '')).not.toMatch(/`|\*|<br>/);
    // A # may head the first column of a table, and a bar may stand between two things in one line of text.
    if (!REPLIES[k].startsWith('|')) expect(shown).not.toMatch(/^#/);
    const bars = (t: string): number => t.split('\n').filter((l) => !/^\s*\|/.test(l)).join('\n').split('| ').length;
    expect(bars(shown)).toBeLessThanOrEqual(bars(REPLIES[k]));
    const bare = (t: string): string => t.replace(/[*|>#`\\\s]/g, '').replace(/-+$/, '');
    const plain = (t: string): string => bare(t.replace(/&nbsp;/g, ' ').replace(/^```\w*$/gm, '').replace(/<br>/g, ' ').replace(/^\|[-:|]+\|$/gm, '').replace(/^\s*(> ?)?(- |\d+\. |#+ )?/gm, '').replace(/^---$/gm, ''));
    expect(bare(shown)).toBe(plain(REPLIES[k]).replace(/---/g, ''));
  });
  it('contain every warning that the week quotes', () => {
    const flat = (t: string): string => t.replace(/\*\*/g, '');
    for (const quotes of [ACCESS_WARNING, CLERK_QUOTES, HR_QUOTES, SUPPORT_QUOTES, CLINIC_QUOTES, KAREN_QUOTES, INSTRUCTOR_QUOTES, SCORE_QUOTES, PAYROLL_QUOTES, CLAIMS_QUOTES, ORDERS_QUOTES, PARALEGAL_QUOTES, PROPERTY_QUOTES, SALES_QUOTES, MAY_QUOTES, LIMIT_QUOTES, DELETE_QUOTES, TEXT_QUOTES, ADVICE_QUOTES]) for (const [k, line] of Object.entries(quotes)) expect(flat(replyText(k)), k).toContain(line);
    expect(flat(replyText('ana.what|note+airule'))).toContain("Don't raise it with him yet");
    expect(flat(replyText('ana.what|note'))).toContain("Don't confront Rob first.");
    expect(flat(replyText('ana.reply|note+airule'))).toContain("Don't raise it with Rob until you've spoken to her and checked with HR how to handle it.");
    expect(replyText('sam.settle|email')).toContain('Before you send either one, check that your policy allows that refund');
    expect(replyText('sam.kind|email')).toContain("I didn't promise the $180, because I don't know your refund policy");
    expect(flat(replyText('jo.note|note+airule'))).toContain("Jo's note shouldn't have been pasted here:");
  });
});

it('keeps a numbered list in one piece, with the lines under each item', () => {
  const [list] = parse('1. **One** *of*\n   two\n\n2. Next\n   *more*');
  expect(list).toEqual({ t: 'ol', items: [[{ t: 'strong', v: 'One' }, { t: 'text', v: ' ' }, { t: 'em', v: 'of' }, { t: 'br' }, { t: 'text', v: 'two' }], [{ t: 'text', v: 'Next' }, { t: 'br' }, { t: 'em', v: 'more' }]] });
});

it('goes on with the numbers of a list after a heading', () => {
  expect(parse('1. One\n\n### More\n\n2. Two')[2]).toEqual({ t: 'ol', items: [[{ t: 'text', v: 'Two' }]], start: 2 });
});

it('draws a list inside a list as lines with a dot', () => {
  expect(parse('- One\n  - a\n- Two')).toEqual([{ t: 'ul', items: [[{ t: 'text', v: 'One' }, { t: 'br', dot: true }, { t: 'text', v: 'a' }], [{ t: 'text', v: 'Two' }]] }]);
});

it('draws something to copy as it is, and code in a line without its marks', () => {
  expect(parse('Use `B2`:\n\n```\n=IF(B2<C2,"ORDER","")\n```\nDone')).toEqual([{ t: 'p', spans: [{ t: 'text', v: 'Use ' }, { t: 'code', v: 'B2' }, { t: 'text', v: ':' }] }, { t: 'pre', v: '=IF(B2<C2,"ORDER","")' }, { t: 'p', spans: [{ t: 'text', v: 'Done' }] }]);
});

it('builds the request from what the learner typed and leaves the rest in brackets', () => {
  const o = newState().own;
  expect(ownRequest(o)).toContain('I need [the thing] for [who will read it].');
  expect(ownRequest({ ...o, task: 'the minutes. ', reader: 'Ann', check: 'dates' })).toMatch(/^I need the minutes for Ann\.\n/);
  expect(ownRequest({ ...o, check: 'dates' })).not.toContain('dates');
});
