/** The later days of each job. The clerk's were written first, and are in desks/clerk-week.ts. */
import type { Week } from '../later';
import type { DeskId } from '../types';
import { COORDINATOR_WEEK } from './coordinator';
import { HR_WEEK } from './hr';
import { SUPPORT_WEEK } from './support';
import { CLINIC_WEEK } from './clinic';
import { INSTRUCTOR_WEEK } from './instructor';
import { PAYROLL_WEEK } from './payroll';
import { CLAIMS_WEEK } from './claims';
import { ORDERS_WEEK } from './orders';
import { PARALEGAL_WEEK } from './paralegal';
import { PROPERTY_WEEK } from './property';
import { SALES_WEEK } from './sales';

export const WEEKS: Partial<Record<DeskId, Week | null>> = {
  get coordinator() { return COORDINATOR_WEEK; },
  get hr() { return HR_WEEK; },
  get support() { return SUPPORT_WEEK; },
  get clinic() { return CLINIC_WEEK; },
  get instructor() { return INSTRUCTOR_WEEK; },
  get payroll() { return PAYROLL_WEEK; },
  get claims() { return CLAIMS_WEEK; },
  get orders() { return ORDERS_WEEK; },
  get paralegal() { return PARALEGAL_WEEK; },
  get property() { return PROPERTY_WEEK; },
  get sales() { return SALES_WEEK; },
};
