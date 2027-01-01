import type { Pack } from '../desks';
import { withWeek } from '../later';
import { COORDINATOR } from '../desks/coordinator';
import { COORDINATOR_WEEK } from '../weeks/coordinator';
import replies from '../../data/replies/coordinator.json';
import later from '../../data/week-replies/coordinator.json';
import truths from '../../data/checks/coordinator.json';
import laterTruths from '../../data/week-checks/coordinator.json';

export const PACK: Pack = { desk: withWeek(COORDINATOR, COORDINATOR_WEEK), week: COORDINATOR_WEEK, replies: { ...replies, ...later }, truths: { ...truths, ...laterTruths } as Pack['truths'] };
