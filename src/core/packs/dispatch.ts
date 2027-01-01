import type { Pack } from '../desks';
import { DISPATCH } from '../desks/dispatch';
import { DISPATCH_WEEK } from '../weeks/dispatch';
import replies from '../../data/week-replies/dispatch.json';
import truths from '../../data/week-checks/dispatch.json';

export const PACK: Pack = { desk: DISPATCH, week: DISPATCH_WEEK, replies, truths: truths as Pack['truths'] };
