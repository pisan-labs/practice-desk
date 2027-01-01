import type { Desk, DeskId } from '../types';
import { COORDINATOR } from './coordinator';
import { CLERK } from './clerk';
import { HR } from './hr';
import { SUPPORT } from './support';
import { CLINIC } from './clinic';
import { INSTRUCTOR } from './instructor';
import { PAYROLL } from './payroll';
import { CLAIMS } from './claims';
import { ORDERS } from './orders';
import { PARALEGAL } from './paralegal';
import { PROPERTY } from './property';
import { SALES } from './sales';
import { withWeek } from '../later';
import { WEEKS } from '../weeks';

const made = new Map<DeskId, Desk>();
/** The desk with its week behind it, once somebody has written one. */
function whole(d: Desk): Desk {
  const w = WEEKS[d.id];
  const x = made.get(d.id) ?? (w ? withWeek(d, w) : d);
  made.set(d.id, x);
  return x;
}
/** Getters, because the desks and the engine import each other: nothing is read until the page asks. */
export const DESKS: Readonly<Record<DeskId, Desk>> = {
  get coordinator() { return whole(COORDINATOR); },
  get clerk() { return CLERK; },
  get hr() { return whole(HR); },
  get support() { return whole(SUPPORT); },
  get clinic() { return whole(CLINIC); },
  get instructor() { return whole(INSTRUCTOR); },
  get payroll() { return whole(PAYROLL); },
  get claims() { return whole(CLAIMS); },
  get orders() { return whole(ORDERS); },
  get paralegal() { return whole(PARALEGAL); },
  get property() { return whole(PROPERTY); },
  get sales() { return whole(SALES); },
};
export const DESK_IDS: readonly DeskId[] = ['coordinator', 'clerk', 'hr', 'support', 'clinic', 'instructor', 'payroll', 'claims', 'orders', 'paralegal', 'property', 'sales'];
/** How the start page sorts them, so that twelve can be read at a glance. */
export const GROUPS: readonly { title: string; ids: readonly DeskId[] }[] = [
  { title: 'Numbers and records', ids: ['clerk', 'payroll', 'claims', 'orders'] },
  { title: 'Running an office or a building', ids: ['coordinator', 'hr', 'clinic', 'property'] },
  { title: 'Customers, clients and students', ids: ['support', 'sales', 'paralegal', 'instructor'] },
];
