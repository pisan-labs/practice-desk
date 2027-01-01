import type { Pack } from '../desks';
import { withWeek } from '../later';
import { SUPPORT } from '../desks/support';
import { SUPPORT_WEEK } from '../weeks/support';
import replies from '../../data/replies/support.json';
import later from '../../data/week-replies/support.json';
import truths from '../../data/checks/support.json';
import laterTruths from '../../data/week-checks/support.json';

export const PACK: Pack = { desk: withWeek(SUPPORT, SUPPORT_WEEK), week: SUPPORT_WEEK, replies: { ...replies, ...later }, truths: { ...truths, ...laterTruths } as Pack['truths'] };
