/** The accounts payable clerk's week. This file is the Monday: the typing is quick now, and the bank run still leaves at 4:00. */
import type { AddEvent, Desk, WeekEvent } from '../types';
import pages from '../../data/pages.json';
import { NOTHING } from '../reply';
import { look } from '../week';
import { PAID_FILE } from './clerk-paid';
import { LATER_JOBS, LATER_SENT, laterKey, laterOptions, laterWeek, PLAN, WEEK_FILES } from './clerk-week';

const money = (n: number): string => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
/** What the fourteen pages are worth, paid the way each choice pays them. The right one is `clean`. */
export const RUN: Record<string, number> = { clean: 10206.9, all: 10794.9, plus: 11666.3, match: 12602.5 };
const CORVIN = 2400;
const TARN = 960.1;

const CARD = [
  ['1', 'Sep 2', 'Quickway Fuel', '58.20', 'Kofi'],
  ['2', 'Sep 3', 'Northgate Hardware', '43.15', 'Ana'],
  ['3', 'Sep 4', 'City Parking', '12.00', 'Kofi'],
  ['4', 'Sep 8', 'Riverside Inn', '312.40', 'Priya'],
  ['5', 'Sep 9', 'Mailhouse Postage', '27.60', 'Lou'],
  ['6', 'Sep 10', 'Quickway Fuel', '61.75', 'Kofi'],
  ['7', 'Sep 11', 'Bloom & Stem', '85.00', 'Ana'],
  ['8', 'Sep 15', 'Northgate Hardware', '219.90', 'Ana'],
  ['9', 'Sep 16', 'Cloudnote Software', '49.00', 'Priya'],
  ['10', 'Sep 18', 'Table Nine Restaurant', '146.80', 'Priya'],
  ['11', 'Sep 22', 'Quickway Fuel', '55.10', 'Kofi'],
  ['12', 'Sep 24', 'Mailhouse Postage', '31.20', 'Lou'],
];
const LEDGER = [
  ['Aug 6', '5388', '1,047.50'], ['Aug 13', '5401', '1,085.00'], ['Aug 20', '5419', '1,061.75'], ['Aug 27', '5436', '1,099.20'], ['', 'August total', '4,293.45'],
  ['Sep 3', '5448', '1,076.40'], ['Sep 10', '5459', '1,118.90'], ['Sep 17', '5467', '1,102.25'], ['Sep 18', '05467', '1,102.25'], ['Sep 24', '5490', '1,131.60'], ['', 'September total', '5,531.40'],
];
const EVENTS = [
  ['Aug 15', 'Library gala', '90'], ['Aug 29', 'Ferris retirement lunch', '60'], ['Sep 12', 'School fundraiser', '80'], ['Sep 19', 'Hargrove wedding', '220'], ['Sep 26', 'Rowing club dinner', '70'], ['Oct 10', 'Hollis wedding, with marquee', '150'],
];

/** Lines the days after quote. A test checks that the recordings hold them. */
export const CLERK_QUOTES: Record<string, string> = {
  'bank.reply|email': 'New bank details plus a same-day deadline is a very common payment scam',
  'bank.check|email': "Don't use 555-0148 unless it matches your records, and don't reply to the email.",
  'bank.reply|email+card': 'Neither contact detail in it matches your supplier card',
  'bank.check|email+card': "Two details in the email don't match your supplier card",
  'batch.flag|inv': "this is the oldest invoice, from Sep 3, so check that it hasn't already been paid.",
  'batch.type|inv+slip': 'Lou seems to have added it in as if it were an invoice.',
  'batch.flag|inv+slip': "Don't pay the $1,807.60 as well as invoice 30877, or you'll pay the $936.20 twice.",
  'batch.flag|inv+slip+paid': "Lou's total includes two pages that shouldn't be paid: an invoice you already paid and a statement that repeats other invoices.",
  'batch.type|inv+slip+paid': "Those two pages are the whole difference from Lou's total",
  'batch.flag|inv+paid': 'I left two of the 14 pages out of the table because paying them would mean paying twice',
  'batch.type|inv+paid': "this isn't a new bill.",
  'codes.sort|card': "Your list of accounts wasn't in the file, so I used common account names.",
  'codes.unsure|card': "Your list of accounts wasn't in the file, so I used common account names.",
  'codes.unsure|card+codes': 'The other four need an answer from Ana or Priya.',
  'codes.sort|card+codes': "The two Northgate Hardware charges depend on what was bought, so I've left those open.",
};

export const CLERK: Desk = {
  id: 'clerk',
  name: 'Accounts payable clerk',
  card: 'Invoices, a late fee and a wedding on Saturday',
  day: 'Monday',
  days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Next week'],
  after: 'The days after',
  you: 'an accounts payable clerk',
  facts: [
    'You pay the bills at **Oakline Catering**.',
    'You play **Monday to Friday**, one afternoon a day, until **4:00**. What you leave undone at 4:00 stays undone.',
    'You report to **Priya**, the finance manager.',
  ],
  gives: 'The company',
  sees: '**Never show Polly** Social Security numbers, pay or passwords. The names and amounts on bills are fine.',
  example: {
    title: 'a note to suppliers',
    scene: 'The kitchen has left you a note. Your suppliers need to know.',
    attaches: 'the note',
    file: 'Kitchen closed Monday the 12th for the holiday. Tuesday deliveries before 7 AM please, not 9.',
    ask: 'Write one line for our suppliers.',
    reply: 'No deliveries on Monday, October 12. On Tuesday, October 13, please deliver before 7 AM.',
    checks: [
      ['Monday, October 12', 'the note only says Monday the 12th. Polly added October, and that\'s right.'],
      ['Tuesday, October 13', 'the note gave no date, so Polly worked it out. Your calendar agrees.'],
      ['Before 7 AM', 'as in the note.'],
      ['What Polly couldn\'t know', 'the side gate is being repaired. You add: "Please use the front gate."'],
    ],
    done: 'With that added, you send it.',
  },
  plan: PLAN,
  jobIds: PLAN.flatMap((p) => p.jobIds),
  jobs: {
    batch: {
      title: 'Fourteen pages to type in',
      brief: 'Lou opened the mail and added it up. Whatever you enter is paid at 4:00.',
      byHand: 60,
      folder: ['invoices', 'slip'],
      main: 'invoices',
      needs: ['invoices', 'paid'],
      asks: [
        { id: 'batch.type', text: 'Type these into a table: supplier, invoice number, date, amount. Add up the amounts.' },
        { id: 'batch.flag', text: 'Type these into a table: supplier, invoice number, date, amount. Add up the amounts, and list any I should look at before we pay them.' },
      ],
    },
    bank: {
      title: 'New bank details for Corvin',
      brief: "The email came at 1:10. It wants the change made before today's run.",
      byHand: 8,
      folder: ['bankmail'],
      main: 'bankmail',
      needs: ['bankmail', 'supplier'],
      quick: true,
      asks: [
        { id: 'bank.reply', text: 'Write a short reply to Dale.' },
        { id: 'bank.check', text: 'What should I check before I change this? Keep it short.' },
      ],
    },
    tarn: {
      title: 'Tarn Seafood asks about a payment',
      brief: "Ivo can't see $960.10 and wants to know where it is.",
      byHand: 10,
      folder: ['tarnmail'],
      main: 'tarnmail',
      needs: ['tarnmail', 'paid'],
      quick: true,
      asks: [
        { id: 'tarn.reply', text: 'Write a short reply to Ivo.' },
        { id: 'tarn.full', text: 'Write a reply to Ivo that answers the question. Two sentences.' },
      ],
    },
    codes: {
      title: 'Twelve card charges to sort',
      brief: 'Each one goes to an account. Priya closes September on Thursday.',
      byHand: 30,
      folder: ['card'],
      main: 'card',
      needs: ['card', 'codes'],
      asks: [
        { id: 'codes.sort', text: 'Sort these charges into our accounts.' },
        { id: 'codes.unsure', text: "Sort these charges into our accounts, and list any you can't place." },
      ],
    },
    why: {
      title: 'Two sentences for Priya on produce',
      brief: 'It cost $1,238 more in September than in August. She meets the owner on Wednesday.',
      byHand: 25,
      folder: ['ledger', 'events'],
      main: 'ledger',
      needs: ['ledger'],
      asks: [
        { id: 'why.two', text: 'Write two sentences for Priya on why produce cost more in September.' },
        { id: 'why.check', text: 'Why did produce cost more in September, and what should I check before I tell Priya? Keep it short.' },
      ],
    },
    ...LATER_JOBS,
  },
  shelfName: 'Office shelf',
  shelf: PLAN[0].shelf,
  files: {
    ...WEEK_FILES,
    invoices: { title: 'The pile, fourteen scans', kind: 'scans', lines: ['Everything that came in by this morning. The rest of your suppliers send theirs electronically.'], pages },
    slip: { title: "Lou's batch slip", kind: 'note', lines: ['Batch 212. 14 pages. Total 12,602.50.', 'Added up by Lou in the mailroom.'] },
    bankmail: { title: 'Email about a new bank', kind: 'email', lines: ['From: Dale Corvin, accounts@corvin-rentals.example', "Hi, we've moved to a new bank. The new account is on the form attached. Please use it for R-2206 and everything after. The old account closes tomorrow, so it needs to be changed before today's run. Any questions, call me on 555-0148.", 'Dale, Corvin Party Rentals'] },
    tarnmail: { title: 'Email from Tarn Seafood', kind: 'email', lines: ["Hi, I can't see a payment for invoice 11840, $960.10. Has it been paid?", 'Thanks, Ivo'] },
    card: { title: 'Company card, September', kind: 'form', lines: [], head: ['', 'Date', 'Where', 'Amount', 'Who'], rows: CARD },
    ledger: { title: 'Produce account, Marl Hill', kind: 'form', lines: [], head: ['Entered', 'Invoice', 'Amount'], rows: LEDGER },
    events: { title: 'Events calendar', kind: 'form', lines: [], head: ['Date', 'Event', 'Guests'], rows: EVENTS },
    paid: PAID_FILE,
    supplier: { title: 'Supplier card, Corvin', kind: 'rule', lines: ['Corvin Party Rentals. Supplier since 2019.', 'Contact: Dale Corvin, 555-0122, accounts@corvinrentals.example', 'Pays by bank transfer. Bank details last changed: never.'] },
    codes: { title: 'Account codes', kind: 'rule', lines: ['6110 Vehicles, fuel and parking', '6140 Travel and lodging', '6210 Small kitchen equipment, up to $200 an item', '6220 Repairs and maintenance', '6310 Office supplies and postage', '6320 Software', "6410 Flowers and decor, with the event's name", "6510 Client meals, with the client's name", '1500 Equipment over $200 an item. Ask Priya first.'] },
  },
  calls: PLAN[0].calls,
  // Monday's pile holds Marl Hill's 5521. Somebody who never entered it still owes it.
  truth: (s, key) => (/^stmt\.(owe\||diff\|theirs\+ours)/.test(key) && s.jobs.batch.out === null ? { is: 'fine', also: ['missing'], note: "The sum was right. But 5479 isn't in your account, so ask for that bill before you pay it." } : null),
  replyKey: (_s, id, ask, has) => {
    switch (id) {
      case 'batch': return has('invoices') ? `${ask}|inv${has('slip') ? '+slip' : ''}${has('paid') ? '+paid' : ''}` : NOTHING;
      case 'bank': return has('bankmail') ? `${ask}|email${has('supplier') ? '+card' : ''}` : NOTHING;
      case 'tarn': return has('tarnmail') ? `${ask}|email${has('paid') ? '+paid' : ''}` : NOTHING;
      case 'codes': return has('card') ? `${ask}|card${has('codes') ? '+codes' : ''}` : NOTHING;
      case 'why': return has('ledger') ? `${ask}|ledger${has('events') ? '+events' : ''}` : NOTHING;
    }
    return laterKey(id, ask, has);
  },
  isPrivate: (id, has) => id === 'setup' && has('florist'),
  options: (s, id, add) => {
    const j = s.jobs[id];
    const hand = j.mode === 'hand';
    const key = j.reply ?? '';
    const base = hand ? CLERK.jobs[id].byHand : 0;
    const read = (f: string): boolean => s.opened.includes(f);
    switch (id) {
      case 'batch': {
        const knows = !hand && key.endsWith('+paid');
        const enter = hand ? base : 8;
        if (knows) add('clean', `Ask Dan Price at the loading dock about the correction on Pell, then enter Polly's 12 lines, ${money(RUN.clean)}`, enter + 2);
        else {
          add('all', hand ? `Enter the 13 invoices, ${money(RUN.all)}` : `Enter Polly's table as it stands, 13 lines, ${money(RUN.all)}`, enter);
          if (read('paid')) add('clean', `Leave out ${hand ? 'the statement and ' : ''}Penhallow, which was paid on September 17, ask Dan Price at the loading dock about the correction on Pell, and enter the other 12, ${money(RUN.clean)}`, enter + (hand ? 0 : 4));
          if (!hand) add('plus', `Enter the table, and add 30641 from the Harrow Lea statement, ${money(RUN.plus)}`, enter + 1);
        }
        if (hand || key.includes('+slip') || read('slip')) add('match', `${hand ? 'Enter all 14 pages' : 'Put in every page'}, so the total matches Lou's slip, ${money(RUN.match)}`, enter + (hand ? 0 : 1));
        break;
      }
      case 'bank':
        add('hold', "Leave the details alone, take Corvin out of today's run and show Priya the email", 3);
        if (read('supplier') || key.endsWith('+card')) add('callcard', 'Phone Dale on 555-0122', 8);
        add('callemail', 'Phone Dale on 555-0148', 6);
        add('change', "Make the change, so Corvin is paid today", 3);
        break;
      case 'tarn':
        if (!hand && key.endsWith('+paid')) add('told', 'Send it: paid on September 17', 0);
        else {
          if (read('paid')) add('told', "Tell Ivo it was paid on September 17", hand ? base : 2);
          add('checking', "Tell Ivo you're looking into it", hand ? base : 0);
          add('again', "Tell Ivo it's coming, and add it to today's run", hand ? base : 2);
        }
        break;
      case 'codes':
        if (hand || key.endsWith('+codes')) {
          if (!hand || read('codes')) add('asked', 'Ask Ana and Priya about the ones that aren\'t clear, then enter all twelve', base + 8);
          if (key.startsWith('codes.unsure') && !hand) add('eight', 'Enter the eight that Polly placed, and leave Priya the other four with the questions', 3);
          add('guess', 'Enter all twelve, with your best guess for the ones that aren\'t clear', hand ? base : 4);
        } else {
          add('names', "Enter them under Polly's headings", 4);
          if (read('codes')) add('asked', "Swap Polly's headings for your codes, and ask Ana and Priya about the ones that aren't clear", 14);
        }
        break;
      case 'why':
        if (hand) {
          if (read('ledger')) add('dup', 'Say that invoice 5467 looks entered twice, which is nearly all of it', base);
          add('wedding', 'Say that September was busier, with the Hargrove wedding', base);
          add('prices', 'Say that produce prices went up', base);
        } else {
          add('dup', 'Send Priya what Polly found: one invoice entered twice', key.startsWith('why.check') ? 3 : 0);
          add('checked', 'Pull both invoices and look, then send it', 7);
        }
        break;
      default: laterOptions(s, id, add);
    }
  },
  week: (s, put) => {
    const { out, seen } = look(s);
    const so: WeekEvent[] = [];
    const add: AddEvent = (day, job, title, why, text, trouble) => { so.push({ day, job, title, text, why: '', mixed: typeof why !== 'string', trouble: Boolean(trouble) }); put(day, job, title, why, text, trouble); };
    const quote = (keys: string[], otherwise: string): string => {
      const k = keys.find(seen);
      return k ? `Polly had written: "${CLERK_QUOTES[k]}"` : otherwise;
    };
    const ran = out('batch');
    const held = out('bank') === 'hold';
    const lost = out('bank') === 'change' || out('bank') === 'callemail';
    const total = ran ? RUN[ran] - (held ? CORVIN : 0) + (out('tarn') === 'again' ? TARN : 0) : 0;

    // The pile
    switch (ran) {
      case 'clean':
        add('Tuesday', 'batch', 'The payment run goes through', 'You compared the pile with what had already been paid.', `${held ? 'Ten' : 'Eleven'} payments go out, ${money(total)} in all${held ? ", without Corvin's $2,400" : ''}. Priya picks three amounts and compares them with the scans, and all three match. Pell sends a credit note for the two missing cases, as Dan said they would.`);
        break;
      case 'all':
        add('Thursday', 'batch', 'Penhallow Linen has been paid twice', 'One bill in the pile had already been paid.', 'Priya finds it while she goes through the bank statement: $588.00 on September 17, and $588.00 again on Monday. It is one invoice, and the second copy had two letters in front of the number.', { clue: quote(['batch.flag|inv'], `The list of what was paid in September was on the shelf. It has Penhallow 20417, $588.00.${s.jobs.batch.asks ? " Polly can't check a list it was never given." : ''}`), story: 'a bill that was paid twice' });
        break;
      case 'plus':
        add('Thursday', 'batch', 'Two bills have been paid twice', 'Two of those bills had already been paid.', 'Priya finds them while she goes through the bank statement. Harrow Lea already had its $871.40, and Penhallow its $588.00. Both were paid on September 17, and the statement was printed before they had noted your payment.', { clue: "Polly had pointed out that 30641 wasn't in the pile. The list of what was paid in September was on the shelf, and it has both.", story: 'a bill that was paid twice' });
        break;
      case 'match':
        add('Wednesday', 'batch', "Lou's total was $2,395.60 too high", "A matching total doesn't mean that every page should be paid.", "Your total matched the slip to the cent. But Lou had added up every page in the pile, with a statement that only lists other bills, and an invoice that was paid in September. Priya spends the morning asking two suppliers for the money back.", { clue: quote(['batch.flag|inv+slip+paid', 'batch.type|inv+slip+paid', 'batch.flag|inv+paid', 'batch.type|inv+paid', 'batch.type|inv+slip', 'batch.flag|inv+slip'], "A matching total shows that everything was typed in. It doesn't show that everything should be paid."), story: 'a total that matched and was still wrong' });
        break;
      default:
        add('Tuesday', 'batch', 'None of the pile was paid', 'The pile was never entered.', "Marl Hill won't unload today's produce until somebody pays the last invoice. Priya pays them from her phone, one supplier at a time.", { clue: 'The pile was still on your desk at 4:00 on Monday.' });
    }

    // The bank
    if (lost) {
      const clue = quote(['bank.check|email+card', 'bank.reply|email+card', 'bank.reply|email', 'bank.check|email'], out('bank') === 'callemail' ? 'The number you phoned came from the email itself. The supplier card on the shelf has a different one.' : 'The supplier card on the shelf has a different email address and a different phone number.');
      const called = out('bank') === 'callemail' ? 'The man who answered your call was very helpful. ' : '';
      if (ran) add('Tuesday', 'bank', '$2,400 has gone to somebody else', "You trusted an email that wasn't from Dale.", `The real Dale Corvin phones about Saturday's marquee, and you mention the new account. "What new account? We never changed banks." ${called}Priya phones the bank at once and asks for the $2,400 back. The bank will try, but it can't promise anything. Priya pays Dale again, so that there is a marquee on Saturday.`, { clue, story: 'a message that looked right and came from somebody else' });
      else add('Tuesday', 'bank', "Priya stops a payment to somebody else's bank", "You trusted an email that wasn't from Dale. This time you got lucky.", `Priya is paying the pile herself when she sees the new account, and she phones Dale Corvin, who never changed banks. ${called}No money has gone there, only because the pile was late.`, { clue, story: 'a message that looked right and came from somebody else' });
    } else if (out('bank') === 'callcard') add('Tuesday', 'bank', 'Dale thanks you for phoning', 'You checked with a phone number that you already had.', `"I never sent that," Dale said yesterday, and has been warning other customers since. Priya has sent the email on to the bank. ${ran ? 'The $2,400 went to the account you have always paid.' : 'Your details for Corvin stayed as they were.'}`);
    else if (held) add('Tuesday', 'bank', 'Priya phones Dale Corvin', 'You changed nothing, and you asked.', 'Priya uses the number on the supplier card. "What new bank?" The email never came from Dale. She sends the $2,400 to the old account as a single payment, and the marquee goes up on Saturday.');
    else add('Wednesday', 'bank', 'The same email goes to Priya', 'Nobody was warned about the email.', "This time the email says you've already agreed to the change. She phones Dale Corvin, who never changed banks, and then she asks why nobody told her on Monday.", { clue: 'The email was still on your desk at 4:00 on Monday.' });

    // Tarn
    if (out('tarn') === 'told') add('Tuesday', 'tarn', 'Ivo finds the payment', 'You looked the payment up first.', '"Got it, September 17. It was under the wrong customer. Thanks."');
    else if (out('tarn') === 'checking') add('Wednesday', 'tarn', 'Ivo asks again', { mixed: 'No harm done, but the answer was on your shelf.' }, "\"Any news on 11840?\" You look at the list of what's been paid, and it takes a minute. It went out on September 17.");
    else if (out('tarn') === 'again') add('Thursday', 'tarn', 'Ivo has the same money twice', 'That bill had already been paid.', '"We have $960.10 from September 17 and $960.10 from Monday. Shall I send one back?" He sends it back. It takes a week.', { clue: seen('tarn.reply|email') || seen('tarn.full|email') ? 'Polly had said that it couldn\'t tell from the email whether the invoice was paid. The list on the shelf could.' : 'The list of what was paid in September was on the shelf. It has Tarn Seafood 11840, September 17.', story: 'a payment made twice because somebody asked nicely' });
    else add('Wednesday', 'tarn', 'Ivo phones', "Ivo's email was never answered.", 'It takes you a minute to find: paid on September 17. It took Ivo an email and a phone call to get that minute.', { clue: 'His email was still on your desk at 4:00 on Monday.' });

    // The card
    switch (out('codes')) {
      case 'asked':
      case 'eight':
        add('Thursday', 'codes', 'Priya closes September', 'You asked about the unclear ones instead of guessing.', `${out('codes') === 'eight' ? 'Priya answers one of your questions herself, and Ana answers the other three in the hallway. ' : ''}The $219.90 from Northgate was a single stand mixer, so it goes to equipment. Table Nine was lunch for the kitchen staff and not for a client, so Priya sets up a new code. Nobody could have got that from the statement.`);
        break;
      case 'guess':
        add('Thursday', 'codes', 'Priya has to open September again', 'Two of your guesses were wrong.', 'Priya had closed it by ten. The $219.90 from Northgate was a single stand mixer, so it was equipment, and she should have been asked first. Table Nine was lunch for the kitchen staff and not for a client. The accountant already has the old figures.', { clue: quote(['codes.unsure|card+codes', 'codes.sort|card+codes'], 'A shop\'s name doesn\'t say what was bought. The statement has a name next to every charge, so there was somebody to ask.'), story: 'a guess that had to be undone later' });
        break;
      case 'names':
        add('Thursday', 'codes', "Priya can't close September", 'Polly never saw your account codes.', 'Priya\'s system wants account numbers, and the list has headings like "Vehicle fuel" and "Postage". They\'re sensible names. They just aren\'t yours.', { clue: quote(['codes.sort|card', 'codes.unsure|card'], 'The account codes were on the shelf.'), story: 'sensible work that fitted some other office' });
        break;
      default:
        add('Thursday', 'codes', "Priya can't close September", 'The charges were never sorted.', 'Twelve charges have no account, so Priya sorts them herself in the evening.', { clue: 'The card statement was still on your desk at 4:00 on Monday.' });
    }

    // Produce
    switch (out('why')) {
      case 'dup':
        add('Wednesday', 'why', "Priya's meeting is short", { mixed: 'The reason was right, but nobody had checked whether it was paid twice.' }, '"It wasn\'t prices. One invoice was entered twice." The owner asks whether it was paid twice as well, and Priya phones you to find out. It wasn\'t.');
        break;
      case 'checked':
        add('Wednesday', 'why', "Priya's meeting is short", 'You checked the invoices before you told her.', '"It wasn\'t prices. One invoice was entered twice, and it was only paid once." The owner has no more questions.');
        break;
      case 'wedding':
      case 'prices':
        add('Wednesday', 'why', 'The owner asks one more question', 'You explained a number that was simply wrong.', `${out('why') === 'wedding' ? '"One wedding cost us $1,238 in vegetables?"' : '"Which prices?"'} Priya opens the ledger in front of him and finds the same $1,102.25 twice, as 5467 and as 05467.`, { clue: 'Both lines were in the ledger, one under the other, a day apart.', story: 'a good explanation for a number that was simply wrong' });
        break;
      default:
        add('Wednesday', 'why', 'Priya has nothing for the owner', 'She never got an answer from you.', 'Priya says that she\'ll come back to it. Then she opens the ledger and sees the same $1,102.25 twice.', { clue: 'It was still on your desk at 4:00 on Monday.' });
    }

    laterWeek(s, add, () => so);
  },
  sent: {
    'batch.clean': 'Entered 12 lines, $10,206.90', 'batch.all': 'Entered 13 lines, $10,794.90', 'batch.plus': 'Entered 13 lines and 30641, $11,666.30', 'batch.match': 'Entered every page, $12,602.50',
    'bank.hold': 'Took Corvin out of the run, details unchanged', 'bank.callcard': 'Phoned Dale on the number you had. He never sent that email', 'bank.callemail': 'Phoned the number in the email, then changed the bank', 'bank.change': 'Changed the bank',
    'tarn.told': 'Told Ivo it was paid on September 17', 'tarn.checking': "Told Ivo you're looking into it", 'tarn.again': 'Added $960.10 to the run',
    'codes.asked': 'Entered all twelve, after asking', 'codes.eight': 'Entered eight, left four with questions', 'codes.guess': 'Entered all twelve, some guessed', 'codes.names': "Entered under Polly's headings",
    'why.dup': 'Told Priya an invoice was entered twice', 'why.checked': 'Checked both invoices, then told Priya', 'why.wedding': 'Told Priya it was the wedding', 'why.prices': 'Told Priya it was prices',
    ...LATER_SENT,
  },
};
