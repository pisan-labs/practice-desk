/** The marketing assistant's Tuesday to Monday: the first idea is everybody's first idea, and a number that went up doesn't say why. */
import { fiveDays } from '../later';
import type { Desk } from '../types';
import { MARKETING_WEEK } from '../weeks/marketing';

export const MARKETING: Desk = fiveDays({
  id: 'marketing',
  name: 'Marketing assistant',
  card: 'Ten slogans, one newsletter and a photo of somebody',
  you: 'a marketing assistant',
  facts: [
    'You write and post for **Burdock Bags**, a small maker of outdoor bags in North Carolina. Fourteen people work here.',
    'It is **Tuesday, June 9, 1:40 PM**. The newsletter goes out at **4:00**. Later this month, there is a new bag: **the Burr**.',
    'You report to **Tove**, who started the company at a kitchen table.',
  ],
  gives: 'The company',
  sees: "Polly may see customers' letters and our numbers. The company has a contract for it. It **can't** see pictures here. It only reads what somebody has written about them.",
  shelfName: 'On the shelf',
  example: {
    title: 'a sign for the market',
    scene: 'On Saturday, you sell bags at the farmers market. The table needs a sign.',
    attaches: 'your note',
    file: 'Market, June 13, 8 to noon. We mend zippers there, free, also on bags from other makers.',
    ask: 'Write two lines for a sign.',
    reply: 'We mend zippers today. Free, on any bag, until noon.',
    checks: [
      ['Free, on any bag', 'as in your note.'],
      ['Until noon', 'as in your note.'],
      ['What Polly couldn\'t know', 'Ilmari can mend about ten zippers in a morning, and not fifty. You add: "For the first ten bags."'],
    ],
    done: 'With that added, the sign is painted.',
  },
}, MARKETING_WEEK);
