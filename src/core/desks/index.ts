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

/** Getters, because the desks and the engine import each other: nothing is read until the page asks. */
export const DESKS: Readonly<Record<DeskId, Desk>> = {
  get coordinator() { return COORDINATOR; },
  get clerk() { return CLERK; },
  get hr() { return HR; },
  get support() { return SUPPORT; },
  get clinic() { return CLINIC; },
  get instructor() { return INSTRUCTOR; },
  get payroll() { return PAYROLL; },
  get claims() { return CLAIMS; },
  get orders() { return ORDERS; },
  get paralegal() { return PARALEGAL; },
  get property() { return PROPERTY; },
  get sales() { return SALES; },
};
export const DESK_IDS: readonly DeskId[] = ['coordinator', 'clerk', 'hr', 'support', 'clinic', 'instructor', 'payroll', 'claims', 'orders', 'paralegal', 'property', 'sales'];
/** How the start page sorts them, so that twelve can be read at a glance. */
export const GROUPS: readonly { title: string; ids: readonly DeskId[] }[] = [
  { title: 'Numbers and records', ids: ['clerk', 'payroll', 'claims', 'orders'] },
  { title: 'Running an office or a building', ids: ['coordinator', 'hr', 'clinic', 'property'] },
  { title: 'Customers, clients and students', ids: ['support', 'sales', 'paralegal', 'instructor'] },
];
