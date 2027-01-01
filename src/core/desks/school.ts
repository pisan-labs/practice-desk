/** The school secretary's week: who is asking, and what may they have? */
import { fiveDays } from '../later';
import type { Desk } from '../types';
import { SCHOOL_WEEK } from '../weeks/school';

export const SCHOOL: Desk = fiveDays({
  id: 'school',
  name: 'School secretary',
  card: 'Notes from home, a list with a gap and somebody at the window',
  you: 'a school secretary',
  facts: [
    'You sit in the front office of **Thistle Hill Elementary**, a public school with 290 children. School ends at 3:00, and the buses leave at 3:10.',
    'It is **Thursday, September 10, 1:50 PM**. At **4:00**, messages go out to the families, and the office closes.',
    'You report to **Bernadette**, the principal. **Callum** is the nurse.',
  ],
  gives: 'The school',
  sees: 'Polly may see what is in the children\'s folders. The school district has a contract for it. Nobody outside may see it just because Polly has written it down.',
  example: {
    title: 'a sign for the front door',
    scene: 'The doorbell is broken. Visitors need to know what to do.',
    attaches: 'your note',
    file: 'Bell broken. Somebody comes on Monday. Until then: knock, or phone 555-0100.',
    ask: 'Write a sign for our front door.',
    reply: 'Our doorbell is broken until Monday, September 14. Please knock, or call the office at 555-0100.',
    checks: [
      ['Knock, or 555-0100', 'as in your note.'],
      ['Until Monday, September 14', 'your note says that somebody comes on Monday. It doesn\'t say that the bell will work then. You take it out.'],
      ['What Polly couldn\'t know', 'not every family here reads English. You draw a hand that knocks.'],
    ],
    done: 'With that changed, the sign goes up.',
  },
  shelfName: 'On the shelf',
}, SCHOOL_WEEK);
