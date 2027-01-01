/** The dispatcher's Wednesday to Tuesday: a plan is only as new as what it was made from, and a driver's no is the last word on safety. */
import { fiveDays } from '../later';
import type { Desk } from '../types';
import { DISPATCH_WEEK } from '../weeks/dispatch';

export const DISPATCH: Desk = fiveDays({
  id: 'dispatch',
  name: 'Truck dispatcher',
  card: 'Eleven trucks, a low bridge and snow on the way',
  you: 'a truck dispatcher',
  facts: [
    'You plan the work of eleven trucks at **Redfern Haulage** in Spokane, Washington.',
    "It is **Wednesday, December 2, 1:30 PM**. Tomorrow's loads have to be given out by **4:00**.",
    'You report to **Anatol**, the fleet manager.',
    'When a driver says that it isn\'t safe, that is the last word. Nobody here argues with it.',
  ],
  gives: 'The company',
  sees: "Polly may see the drivers' hours and messages. The company has a contract for it. It **can't** see the road, or where a truck is now.",
  shelfName: 'Office shelf',
  example: {
    title: 'a text for a driver',
    scene: 'A store has moved a delivery. The driver has to know.',
    attaches: 'your note',
    file: 'Store in Moses Lake: not 9:00 on Friday, but 11:00. Other dock, the one in the back.',
    ask: 'Write a short text for the driver.',
    reply: 'Moses Lake has moved Friday\'s delivery from 9:00 to 11:00. Please use the dock in the back.',
    checks: [
      ['9:00 to 11:00, on Friday', 'as in your note.'],
      ['The dock in the back', 'as in your note.'],
      ['What Polly couldn\'t know', 'the driver is on the road, and mustn\'t read a text while driving. You send it when the truck is parked.'],
    ],
    done: 'The driver has parked, and the text goes out.',
  },
}, DISPATCH_WEEK);
