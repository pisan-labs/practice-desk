import type { Pack } from '../desks';
import { withWeek } from '../later';
import { CLAIMS } from '../desks/claims';
import { CLAIMS_WEEK } from '../weeks/claims';
import replies from '../../data/replies/claims.json';
import later from '../../data/week-replies/claims.json';
import truths from '../../data/checks/claims.json';
import laterTruths from '../../data/week-checks/claims.json';

export const PACK: Pack = { desk: withWeek(CLAIMS, CLAIMS_WEEK), week: CLAIMS_WEEK, replies: { ...replies, ...later }, truths: { ...truths, ...laterTruths } as Pack['truths'] };
