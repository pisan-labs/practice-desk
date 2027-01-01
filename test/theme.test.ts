import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync('src/ui/styles.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const block = (re: RegExp): string => css.match(re)![1].replace(/\s+/g, ' ').trim();
const LIGHT = /:root\s*\{([^}]*)\}/;
const DARK = /:root\[data-theme="dark"\]\s*\{([^}]*)\}/;
const tokens = (re: RegExp): Record<string, string> => Object.fromEntries([...block(re).matchAll(/(--[\w-]+): (#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]]));
const lum = (hex: string): number => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string): number => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

describe('the palette', () => {
  it('is the same for the switch and for the device setting, and sets every colour', () => {
    expect(block(/:root:not\(\[data-theme="light"\]\)\s*\{([^}]*)\}/)).toBe(block(DARK));
    expect(Object.keys(tokens(DARK)).sort()).toEqual(Object.keys(tokens(LIGHT)).sort());
  });

  it('has every colour that the drawings use, and they use no other but white', () => {
    const files = [...readdirSync('src/img/jobs').map((f) => `src/img/jobs/${f}`), 'src/img/polly.svg', 'src/img/polly-perch.svg'];
    for (const f of files) for (const [, c] of readFileSync(f, 'utf8').matchAll(/(?:fill|stroke)="([^"]*)"/g)) {
      const name = c.match(/^var\((--pic-\w+)\)$/)?.[1];
      if (name) expect(Object.keys(tokens(LIGHT)), f).toContain(name);
      else expect(['none', '#fff', '#ffffff'], f).toContain(c);
    }
  });

  it.each([['light', LIGHT], ['dark', DARK]] as const)('meets WCAG AA in %s', (_, re) => {
    const t = tokens(re);
    for (const [fg, bg] of [['--text', '--bg'], ['--text', '--hover'], ['--text', '--soft'], ['--text', '--paper'], ['--muted', '--bg'], ['--muted', '--paper'], ['--muted', '--soft'], ['--muted', '--hover'], ['--accent', '--bg'], ['--accent', '--paper'], ['--accent', '--soft'], ['--accent', '--hover'], ['--press-text', '--press'], ['--sticky-text', '--sticky'], ['--trouble', '--bg'], ['--trouble', '--paper'], ['--time', '--bg']])
      expect(ratio(t[fg], t[bg]), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
  });
});
