/** The city permit clerk's week: the same answer for everybody, and anybody may read it. */
import { fiveDays } from '../later';
import type { Desk } from '../types';
import { PERMITS_WEEK } from '../weeks/permits';

export const PERMITS: Desk = fiveDays({
  id: 'permits',
  name: 'City permit clerk',
  card: 'A fence, a deck and a neighbor who wants to know',
  you: 'a permit clerk',
  facts: [
    'You work at the counter of the building department in **Wrenfield**, a city of 23,000 people. It has its own code.',
    'It is **Friday, May 15, 1:55 PM**. The counter closes at **4:00**, and today\'s answers go out then.',
    'You report to **Gloria**, the building official. **Desmond** is the inspector.',
    'Anybody may ask to read what you write.',
  ],
  gives: 'The city',
  sees: 'Polly may see what is in our files. What goes out is another question.',
  example: {
    title: 'a line for the door',
    scene: 'In June, the counter stays open longer on one day of the week.',
    attaches: 'your note',
    file: 'From June 2: Tuesdays open until 6. Other days until 4, as always.',
    ask: 'Write two lines for the door.',
    reply: 'From June 2, we are open until 6:00 PM every Tuesday. On all other weekdays, we close at 4:00 PM, as always.',
    checks: [
      ['6:00 and 4:00', 'as in your note.'],
      ['June 2', 'your calendar says that it is a Tuesday. So the first long day is right.'],
      ['What Polly couldn\'t know', 'the cash box closes at 5:30. You add: "Please pay before 5:30."'],
    ],
    done: 'With that added, it goes on the door.',
  },
  shelfName: 'On the shelf',
}, PERMITS_WEEK);
