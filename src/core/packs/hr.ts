import type { Pack } from '../desks';
import { withWeek } from '../later';
import { HR } from '../desks/hr';
import { HR_WEEK } from '../weeks/hr';
import replies from '../../data/replies/hr.json';
import later from '../../data/week-replies/hr.json';
import truths from '../../data/checks/hr.json';
import laterTruths from '../../data/week-checks/hr.json';

export const PACK: Pack = { desk: withWeek(HR, HR_WEEK), week: HR_WEEK, replies: { ...replies, ...later }, truths: { ...truths, ...laterTruths } as Pack['truths'] };
