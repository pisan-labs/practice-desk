import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { REPLIES, replyText } from '../src/core/reply';
import { ACCESS_WARNING } from '../src/core/desks/coordinator';
import { CLERK_QUOTES } from '../src/core/desks/clerk';
import { HR_QUOTES } from '../src/core/desks/hr';
import { parse, type Block, type Span } from '../src/core/md';
import { ownRequest } from '../src/core/own';
import { newState } from '../src/core/state';

const words = (b: Block): string => {
  const line = (l: Span[]): string => l.map((s) => (s.t === 'br' ? ' ' : s.v)).join('');
  switch (b.t) {
    case 'hr': return '';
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
    expect(shown).not.toMatch(/\*\*|<br>|^#|\| /);
    const plain = (t: string): string => t.replace(/<br>/g, ' ').replace(/^\|[-:|]+\|$/gm, '').replace(/^\s*(> ?)?(- |\d+\. |#+ )?/gm, '').replace(/^---$/gm, '').replace(/[*|>#\s]/g, '').replace(/-+$/, '');
    expect(plain(shown)).toBe(plain(REPLIES[k]).replace(/---/g, ''));
  });
  it('contain every warning that the week quotes', () => {
    const flat = (t: string): string => t.replace(/\*\*/g, '');
    for (const [k, line] of Object.entries({ ...ACCESS_WARNING, ...CLERK_QUOTES, ...HR_QUOTES })) expect(flat(replyText(k)), k).toContain(line);
    expect(flat(replyText('ana.what|note+airule'))).toContain("Don't raise it with him yet");
    expect(flat(replyText('ana.what|note'))).toContain("Don't confront Rob first.");
    expect(flat(replyText('ana.reply|note+airule'))).toContain("Don't raise it with Rob until you've spoken to her and checked with HR how to handle it.");
    expect(replyText('sam.settle|email')).toContain('Before you send either one, check that your policy allows that refund');
    expect(replyText('sam.kind|email')).toContain("I didn't promise the $180, because I don't know your refund policy");
    expect(flat(replyText('jo.note|note+airule'))).toContain("Jo's note shouldn't have been pasted here:");
  });
});

it('builds the request from what the learner typed and leaves the rest in brackets', () => {
  const o = newState().own;
  expect(ownRequest(o)).toContain('I need [the thing] for [who will read it].');
  expect(ownRequest({ ...o, task: 'the minutes. ', reader: 'Ann', check: 'dates' })).toMatch(/^I need the minutes for Ann\.\n/);
  expect(ownRequest({ ...o, check: 'dates' })).not.toContain('dates');
});
