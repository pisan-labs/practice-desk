import type { Pack } from '../desks';
import { withWeek } from '../later';
import { INSTRUCTOR } from '../desks/instructor';
import { INSTRUCTOR_WEEK } from '../weeks/instructor';
import replies from '../../data/replies/instructor.json';
import later from '../../data/week-replies/instructor.json';
import truths from '../../data/checks/instructor.json';
import laterTruths from '../../data/week-checks/instructor.json';

export const PACK: Pack = { desk: withWeek(INSTRUCTOR, INSTRUCTOR_WEEK), week: INSTRUCTOR_WEEK, replies: { ...replies, ...later }, truths: { ...truths, ...laterTruths } as Pack['truths'] };
