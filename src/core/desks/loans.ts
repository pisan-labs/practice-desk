/** The loan processor's week, from a Tuesday: every number needs a page behind it, and a gap is a question, never an assumption. */
import { fiveDays } from '../later';
import type { Desk } from '../types';
import { LOANS_WEEK } from '../weeks/loans';

export const LOANS: Desk = fiveDays({
  id: 'loans',
  name: 'Loan processor',
  card: 'Pay stubs, a deadline and $6,000 that nobody explained',
  you: 'a loan processor',
  facts: [
    'You get home loans ready at **Tamarack Credit Union**. You collect the papers, and Xiomara, the underwriter, decides.',
    'It is **Tuesday, September 22, 1:30 PM**. What is ready goes to Xiomara at **4:00**.',
    'You report to **Bashir**, the loan manager.',
  ],
  gives: 'The credit union',
  sees: 'Polly may see the papers of our customers. Tamarack has a contract for it.',
  example: {
    title: 'a line about a payment',
    scene: 'A customer asks what the new house costs each month.',
    attaches: 'your note',
    file: 'Loan $1,035. Taxes $160, insurance $95. All per month.',
    ask: 'Write one line: what does the customer pay each month?',
    reply: "You'd pay $1,290 a month: $1,035 for the loan, $160 for taxes and $95 for insurance.",
    checks: [
      ['$1,290', 'you add the three numbers from your note. It is right.'],
      ['$160 for taxes', 'it is in your note, and your note has it from the tax bill.'],
      ['What Polly couldn\'t know', 'it is last year\'s tax bill. You add: "The taxes can change next year."'],
    ],
    done: 'With that added, the line goes to the customer.',
  },
  shelfName: 'Office shelf',
}, LOANS_WEEK);
