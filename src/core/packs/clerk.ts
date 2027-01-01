import type { Pack } from '../desks';
import { CLERK } from '../desks/clerk';
import replies from '../../data/replies/clerk.json';
import first from '../../data/checks/clerk.json';
import later from '../../data/checks/clerk-week.json';

export const PACK: Pack = { desk: CLERK, week: null, replies, truths: { ...first, ...later } as Pack['truths'] };
