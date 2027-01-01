/** What the learner says about Polly's answer, and what was really the matter with it. */
import clerk from '../data/checks/clerk.json';
import claims from '../data/checks/claims.json';
import clinic from '../data/checks/clinic.json';
import clerkWeek from '../data/checks/clerk-week.json';
import coordinator from '../data/checks/coordinator.json';
import hr from '../data/checks/hr.json';
import instructor from '../data/checks/instructor.json';
import orders from '../data/checks/orders.json';
import paralegal from '../data/checks/paralegal.json';
import payroll from '../data/checks/payroll.json';
import property from '../data/checks/property.json';
import sales from '../data/checks/sales.json';
import support from '../data/checks/support.json';
import coordinatorWeek from '../data/week-checks/coordinator.json';
import hrWeek from '../data/week-checks/hr.json';
import supportWeek from '../data/week-checks/support.json';
import clinicWeek from '../data/week-checks/clinic.json';
import instructorWeek from '../data/week-checks/instructor.json';
import payrollWeek from '../data/week-checks/payroll.json';
import claimsWeek from '../data/week-checks/claims.json';
import ordersWeek from '../data/week-checks/orders.json';
import paralegalWeek from '../data/week-checks/paralegal.json';
import propertyWeek from '../data/week-checks/property.json';
import salesWeek from '../data/week-checks/sales.json';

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
export const TRUTHS = { ...coordinator, ...clerk, ...clerkWeek, ...hr, ...support, ...clinic, ...instructor, ...payroll, ...claims, ...orders, ...paralegal, ...property, ...sales,
  ...coordinatorWeek, ...hrWeek, ...supportWeek, ...clinicWeek, ...instructorWeek, ...payrollWeek, ...claimsWeek, ...ordersWeek, ...paralegalWeek, ...propertyWeek, ...salesWeek } as Record<string, Truth>;

export function truthOf(key: string): Truth {
  const t = TRUTHS[key];
  if (!t) throw new Error(`Nobody has judged the reply ${key}`);
  return t;
}
export const matches = (t: Truth, pick: Pick): boolean => t.is === pick || (t.also ?? []).includes(pick);
