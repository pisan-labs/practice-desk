import type { Pack } from '../desks';
import { withWeek } from '../later';
import { PAYROLL } from '../desks/payroll';
import { PAYROLL_WEEK } from '../weeks/payroll';
import replies from '../../data/replies/payroll.json';
import later from '../../data/week-replies/payroll.json';
import truths from '../../data/checks/payroll.json';
import laterTruths from '../../data/week-checks/payroll.json';

export const PACK: Pack = { desk: withWeek(PAYROLL, PAYROLL_WEEK), week: PAYROLL_WEEK, replies: { ...replies, ...later }, truths: { ...truths, ...laterTruths } as Pack['truths'] };
