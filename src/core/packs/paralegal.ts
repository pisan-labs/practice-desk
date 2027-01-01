import type { Pack } from '../desks';
import { withWeek } from '../later';
import { PARALEGAL } from '../desks/paralegal';
import { PARALEGAL_WEEK } from '../weeks/paralegal';
import replies from '../../data/replies/paralegal.json';
import later from '../../data/week-replies/paralegal.json';
import truths from '../../data/checks/paralegal.json';
import laterTruths from '../../data/week-checks/paralegal.json';

export const PACK: Pack = { desk: withWeek(PARALEGAL, PARALEGAL_WEEK), week: PARALEGAL_WEEK, replies: { ...replies, ...later }, truths: { ...truths, ...laterTruths } as Pack['truths'] };
