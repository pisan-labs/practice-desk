import type { Pack } from '../desks';
import { withWeek } from '../later';
import { PROPERTY } from '../desks/property';
import { PROPERTY_WEEK } from '../weeks/property';
import replies from '../../data/replies/property.json';
import later from '../../data/week-replies/property.json';
import truths from '../../data/checks/property.json';
import laterTruths from '../../data/week-checks/property.json';

export const PACK: Pack = { desk: withWeek(PROPERTY, PROPERTY_WEEK), week: PROPERTY_WEEK, replies: { ...replies, ...later }, truths: { ...truths, ...laterTruths } as Pack['truths'] };
