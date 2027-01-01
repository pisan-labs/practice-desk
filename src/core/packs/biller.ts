import type { Pack } from '../desks';
import { BILLER } from '../desks/biller';
import { BILLER_WEEK } from '../weeks/biller';
import replies from '../../data/week-replies/biller.json';
import truths from '../../data/week-checks/biller.json';

export const PACK: Pack = { desk: BILLER, week: BILLER_WEEK, replies, truths: truths as Pack['truths'] };
