import type { Pack } from '../desks';
import { withWeek } from '../later';
import { CLINIC } from '../desks/clinic';
import { CLINIC_WEEK } from '../weeks/clinic';
import replies from '../../data/replies/clinic.json';
import later from '../../data/week-replies/clinic.json';
import truths from '../../data/checks/clinic.json';
import laterTruths from '../../data/week-checks/clinic.json';

export const PACK: Pack = { desk: withWeek(CLINIC, CLINIC_WEEK), week: CLINIC_WEEK, replies: { ...replies, ...later }, truths: { ...truths, ...laterTruths } as Pack['truths'] };
