import type { Pack } from '../desks';
import { PERMITS } from '../desks/permits';
import { PERMITS_WEEK } from '../weeks/permits';
import replies from '../../data/week-replies/permits.json';
import truths from '../../data/week-checks/permits.json';

export const PACK: Pack = { desk: PERMITS, week: PERMITS_WEEK, replies, truths: truths as Pack['truths'] };
