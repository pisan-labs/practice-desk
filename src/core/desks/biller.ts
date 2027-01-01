/** The medical biller's week: bill what happened, and not what gets paid. */
import { fiveDays } from '../later';
import type { Desk } from '../types';
import { BILLER_WEEK } from '../weeks/biller';

export const BILLER: Desk = fiveDays({
  id: 'biller',
  name: 'Medical biller',
  card: 'A claim that came back, and a patient who asks about $212',
  you: 'a medical biller',
  facts: [
    'You send the bills for three doctors at **Heron Point Orthopedics**: Dr. Ikeda, Dr. Pohl and Dr. Sundaram. They look after bones and joints.',
    'It is **Monday, September 14, 1:40 PM**. Every day at **4:00**, the claims go out to the insurers.',
    'You report to **Inga**, the office manager.',
  ],
  gives: 'The practice',
  sees: 'Polly may see bills and charts. The practice has a contract for it.',
  example: {
    title: 'a line for the bottom of the bill',
    scene: 'From October 1, people can pay their bills online. They need to know.',
    attaches: 'your note',
    file: 'Paying online from Oct 1. Checks are still OK. Bill number has to be on the check.',
    ask: 'Write two lines for the bottom of our bills.',
    reply: 'From Thursday, October 1, you can pay this bill online. You can still pay by check. Please write your bill number on it.',
    checks: [
      ['Checks are still OK', 'as in your note.'],
      ['Thursday, October 1', 'your note gave no weekday, so Polly worked it out. Your calendar agrees.'],
      ['What Polly couldn\'t know', 'where the page is. You add: "You will find it at heronpoint.example/pay."'],
    ],
    done: 'With that added, it goes on the bills.',
  },
  shelfName: 'On the shelf',
}, BILLER_WEEK);
