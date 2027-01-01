/** All the jobs. The start page knows only their cards. Everything else about a job is loaded when somebody sits down at it, because its recorded answers are long. */
import { TRUTHS, type Truth } from '../checks';
import type { Week } from '../later';
import { REPLIES } from '../reply';
import type { Desk, DeskId } from '../types';

/** All that one job brings along. */
export interface Pack { desk: Desk; week: Week | null; replies: Readonly<Record<string, string>>; truths: Readonly<Record<string, Truth>> }

/** What the start page says about each job. */
export const CARDS: Readonly<Record<DeskId, { name: string; card: string }>> = {
  coordinator: { name: 'Office coordinator', card: 'Rooms, refunds, newsletters and a ringing phone' },
  clerk: { name: 'Accounts payable clerk', card: 'Invoices, a late fee and a wedding on Saturday' },
  hr: { name: 'HR assistant', card: 'Applications, a question about leave and a note under the door' },
  support: { name: 'Customer support rep', card: 'A full queue, and a man who asks whether you are real' },
  clinic: { name: 'Medical office receptionist', card: 'Messages from patients, and voicemails typed by a phone' },
  instructor: { name: 'College instructor', card: 'Answers to mark, and an essay that a detector calls AI' },
  payroll: { name: 'Payroll clerk', card: 'Timesheets, a raise and a payslip that looks wrong' },
  claims: { name: 'Insurance claims processor', card: 'Claim forms, an odd file and a letter nobody can read' },
  orders: { name: 'Order entry and inventory clerk', card: 'Orders to type in, a count that is off and 600 rows' },
  paralegal: { name: 'Paralegal', card: "Quotes, a deadline and an email that isn't for you" },
  property: { name: 'Property manager', card: 'Three quotes, a noisy neighbor and a letter full of legal words' },
  sales: { name: 'Sales rep', card: 'Call notes, follow-ups and a hard talk to practice' },
  biller: { name: 'Medical biller', card: 'A claim that came back, and a patient who asks about $212' },
  loans: { name: 'Loan processor', card: 'Pay stubs, a deadline and $6,000 that nobody explained' },
  dispatch: { name: 'Truck dispatcher', card: 'Eleven trucks, a low bridge and snow on the way' },
  school: { name: 'School secretary', card: 'Notes from home, a list with a gap and somebody at the window' },
  permits: { name: 'City permit clerk', card: 'A fence, a deck and a neighbor who wants to know' },
  marketing: { name: 'Marketing assistant', card: 'Ten slogans, one newsletter and a photo of somebody' },
};
export const DESK_IDS = Object.keys(CARDS) as readonly DeskId[];
/** How the start page sorts them, so that all of them can be read at a glance. */
export const GROUPS: readonly { title: string; ids: readonly DeskId[] }[] = [
  { title: 'Numbers and records', ids: ['clerk', 'payroll', 'claims', 'orders', 'biller', 'loans'] },
  { title: 'Keeping a place running', ids: ['coordinator', 'hr', 'clinic', 'property', 'dispatch', 'school'] },
  { title: 'Customers, clients and the public', ids: ['support', 'sales', 'paralegal', 'instructor', 'permits', 'marketing'] },
];

const PACKS: Readonly<Record<DeskId, () => Promise<{ PACK: Pack }>>> = {
  coordinator: () => import('../packs/coordinator'),
  clerk: () => import('../packs/clerk'),
  hr: () => import('../packs/hr'),
  support: () => import('../packs/support'),
  clinic: () => import('../packs/clinic'),
  instructor: () => import('../packs/instructor'),
  payroll: () => import('../packs/payroll'),
  claims: () => import('../packs/claims'),
  orders: () => import('../packs/orders'),
  paralegal: () => import('../packs/paralegal'),
  property: () => import('../packs/property'),
  sales: () => import('../packs/sales'),
  biller: () => import('../packs/biller'),
  loans: () => import('../packs/loans'),
  dispatch: () => import('../packs/dispatch'),
  school: () => import('../packs/school'),
  permits: () => import('../packs/permits'),
  marketing: () => import('../packs/marketing'),
};
/** The jobs that have been loaded so far. */
export const DESKS = {} as Record<DeskId, Desk>;
export const WEEKS: Partial<Record<DeskId, Week | null>> = {};
export const isLoaded = (id: DeskId): boolean => id in DESKS;
export async function loadDesk(id: DeskId): Promise<void> {
  if (isLoaded(id)) return;
  const { PACK } = await PACKS[id]();
  Object.assign(REPLIES, PACK.replies);
  Object.assign(TRUTHS, PACK.truths);
  WEEKS[id] = PACK.week;
  DESKS[id] = PACK.desk;
}
