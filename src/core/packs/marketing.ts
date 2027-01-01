import type { Pack } from '../desks';
import { MARKETING } from '../desks/marketing';
import { MARKETING_WEEK } from '../weeks/marketing';
import replies from '../../data/week-replies/marketing.json';
import truths from '../../data/week-checks/marketing.json';

export const PACK: Pack = { desk: MARKETING, week: MARKETING_WEEK, replies, truths: truths as Pack['truths'] };
