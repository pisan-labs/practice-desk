import type { Pack } from '../desks';
import { SCHOOL } from '../desks/school';
import { SCHOOL_WEEK } from '../weeks/school';
import replies from '../../data/week-replies/school.json';
import truths from '../../data/week-checks/school.json';

export const PACK: Pack = { desk: SCHOOL, week: SCHOOL_WEEK, replies, truths: truths as Pack['truths'] };
