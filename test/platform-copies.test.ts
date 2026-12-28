import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

// The HintWise footer and visit counter are copies from claude-built-apps,
// byte for byte. When the source changes, copy it again and update the hash.
const sha = (t: string): string => createHash('sha256').update(t).digest('hex');

it('the footer is the shared one', () => {
  const footers = readFileSync('index.html', 'utf8').match(/<site-footer[\s\S]*?<\/site-footer>/g) ?? [];
  expect(footers.map(sha)).toEqual(['7c59afd6e769be43bad5dd25bea09d968c38fc933e401fb0a87100fef8808632']);
});
it('the visit counter is the shared one', () => {
  expect(sha(readFileSync('public/hw-events.js', 'utf8'))).toBe('60a5d0f1b298e7e2d9f2d64108bdc6a4543488d6abb60d5f3cb6506d20eba9ff');
});
