/** What the learner says about Polly's answer, and what was really the matter with it. */

/** The same five at every desk, in the same order, so that people learn them. */
export const PICKS = {
  wrong: { label: 'Wrong fact', hint: "it doesn't match the files or the rules" },
  missing: { label: 'Something missing', hint: 'true, but it leaves out something that matters' },
  guess: { label: "It's a guess", hint: 'it filled a gap with its own idea' },
  toomuch: { label: 'Says too much', hint: 'a promise, a decision, something private, or just too much to read' },
  fine: { label: 'Looks fine', hint: 'you can use it as it is' },
} as const;
export type Pick = keyof typeof PICKS;
export const isPick = (x: unknown): x is Pick => typeof x === 'string' && x in PICKS;

/** `is` is the best answer, `also` are others that a careful reader could give, `note` says what it was. */
export interface Truth { is: Pick; also?: readonly Pick[]; note: string }
/** What was the matter with each reply. Each job brings its own (desks/index.ts). */
export const TRUTHS: Record<string, Truth> = {};

export function truthOf(key: string): Truth {
  const t = TRUTHS[key];
  if (!t) throw new Error(`Nobody has judged the reply ${key}`);
  return t;
}
export const matches = (t: Truth, pick: Pick): boolean => t.is === pick || (t.also ?? []).includes(pick);
