import type { Pack } from '../desks';
import { LOANS } from '../desks/loans';
import { LOANS_WEEK } from '../weeks/loans';
import replies from '../../data/week-replies/loans.json';
import truths from '../../data/week-checks/loans.json';

export const PACK: Pack = { desk: LOANS, week: LOANS_WEEK, replies, truths: truths as Pack['truths'] };
