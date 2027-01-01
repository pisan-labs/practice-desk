import { describe, expect, it } from 'vitest';
import { isPick, PICKS, TRUTHS, type Pick } from '../src/core/checks';
import { DESKS, DESK_IDS } from '../src/core/desks';
import { REPLIES } from '../src/core/reply';

describe("what was the matter with Polly's answers", () => {
  it('is known for every recorded reply, and for nothing else', () => {
    expect(Object.keys(TRUTHS).sort()).toEqual(Object.keys(REPLIES).sort());
  });
  it.each(Object.entries(TRUTHS))('%s has one clear note', (_, t) => {
    expect(isPick(t.is)).toBe(true);
    for (const p of t.also ?? []) { expect(isPick(p)).toBe(true); expect(p).not.toBe(t.is); }
    // "You were right" must never stand above a fault that somebody called fine.
    if (t.is !== 'fine') expect(t.also ?? []).not.toContain('fine');
    expect(t.note.length).toBeLessThanOrEqual(110);
    expect(t.note).toMatch(/^[A-Z0-9].*[.?]$/);
    expect(t.note).not.toMatch(/[—–;_|]|Paulie/);
  });
  it.each(DESK_IDS)('at %s, neither "fine" nor a fault is always the right guess', (id) => {
    const mine = Object.entries(TRUTHS).filter(([k]) => DESKS[id].jobIds.includes(k.split('.')[0]));
    const fine = mine.filter(([, t]) => t.is === 'fine').length;
    expect(fine / mine.length).toBeGreaterThan(0.25);
    expect(fine / mine.length).toBeLessThan(0.85);
  });
  it('uses every one of the five', () => {
    for (const p of Object.keys(PICKS) as Pick[]) expect(Object.values(TRUTHS).some((t) => t.is === p), p).toBe(true);
  });
});
