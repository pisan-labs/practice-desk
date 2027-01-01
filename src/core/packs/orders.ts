import type { Pack } from '../desks';
import { withWeek } from '../later';
import { ORDERS } from '../desks/orders';
import { ORDERS_WEEK } from '../weeks/orders';
import replies from '../../data/replies/orders.json';
import later from '../../data/week-replies/orders.json';
import truths from '../../data/checks/orders.json';
import laterTruths from '../../data/week-checks/orders.json';

export const PACK: Pack = { desk: withWeek(ORDERS, ORDERS_WEEK), week: ORDERS_WEEK, replies: { ...replies, ...later }, truths: { ...truths, ...laterTruths } as Pack['truths'] };
