import type { Pack } from '../desks';
import { withWeek } from '../later';
import { SALES } from '../desks/sales';
import { SALES_WEEK } from '../weeks/sales';
import replies from '../../data/replies/sales.json';
import later from '../../data/week-replies/sales.json';
import truths from '../../data/checks/sales.json';
import laterTruths from '../../data/week-checks/sales.json';

export const PACK: Pack = { desk: withWeek(SALES, SALES_WEEK), week: SALES_WEEK, replies: { ...replies, ...later }, truths: { ...truths, ...laterTruths } as Pack['truths'] };
