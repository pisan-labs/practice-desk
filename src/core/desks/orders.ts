/** The order clerk's Thursday: five of what, and what does the shelf say? */
import type { Desk } from '../types';
import { NOTHING } from '../reply';
import { look } from '../week';

/** Lines the days after quote. A test checks that the recordings hold them. */
export const ORDERS_QUOTES: Record<string, string> = {
  'orders.ask|mails+past': "Don't enter 10 cases.",
  'orders.ask|mails': 'do you sell them by the single roll or only by the case?',
  'count.why|count': "Also make sure you aren't billed for 300.",
  'count.list|count': "Don't change the system to 142 until you know the cause.",
  'low.make|stock': 'filter column D for CHECK and fix those rows first',
  'low.wrong|stock': 'Filter column D for CHECK, then enter a plain number',
  'swap.near|gloves': "Don't send the latex unless Sunrise specifically says it's fine.",
  'swap.near|gloves+cards': 'Their card says no latex in the building, because one of the hygienists is allergic.',
  'swap.before|gloves': "Don't send latex unless they clearly say it's OK.",
  'swap.before|gloves+cards': "Don't put a substitute on the truck until they've said yes.",
  'web.table|ten': 'Before you paste, set the item number column to Text.',
  'web.keep|ten': 'Set the column to text before you paste.',
};
/** The same two replies, on what a short formula does with a word. */
export const TEXT_QUOTES: Record<string, string> = {
  'low.make|stock': 'the sheet reads this as text',
  'low.wrong|stock': '"2 cs" is text, and Excel and Google Sheets treat text as larger than any number.',
};

export const ORDERS: Desk = {
  id: 'orders',
  name: 'Order entry and inventory clerk',
  card: 'Orders to type in, a count that is off and 600 rows',
  day: 'Thursday',
  days: ['Friday', 'Monday', 'Tuesday', 'Wednesday'],
  after: 'The days after',
  you: 'an order entry and inventory clerk',
  facts: [
    'You work at **Kessler Supply**, which sells gloves, soap and paper to schools and small clinics.',
    'It is **Thursday, November 5, 1:30 PM**. The truck is loaded at **4:00**.',
    'You report to **Dominic**, the warehouse manager.',
  ],
  gives: 'The company',
  example: {
    title: 'a label for a shelf',
    scene: 'A new floor cleaner has arrived. The shelf needs a label.',
    attaches: 'the delivery note',
    file: 'Lemon floor cleaner, 1 gal. Item 02960. 48 pcs. Keep above 40 F.',
    ask: 'Write a label for the shelf. Two lines.',
    reply: 'Lemon floor cleaner, 1 gallon. Item 02960. Keep above 40°F.',
    checks: [
      ['The item number', '02960, as on the delivery note.'],
      ['The size', '1 gallon, as on the delivery note.'],
      ['The temperature', 'it is there.'],
      ['What Paulie couldn\'t know', 'the old cleaner has nearly the same name. You add: "New formula. Don\'t mix with 02950."'],
    ],
    done: 'With that added, you print it.',
  },
  jobIds: ['orders', 'count', 'low', 'swap', 'web'],
  jobs: {
    orders: {
      title: 'Six orders to type in',
      brief: 'They came by email. Whatever you enter is picked and loaded at 4:00.',
      byHand: 30,
      folder: ['mails'],
      main: 'mails',
      asks: [
        { id: 'orders.type', text: 'Type these into a table: customer, item, quantity.' },
        { id: 'orders.ask', text: 'Type these into a table: customer, item, quantity. List anything I should find out before I enter it.' },
      ],
    },
    count: {
      title: 'The system says 412, the shelf says 142',
      brief: 'Hand sanitizer. Dominic wants one right number today.',
      byHand: 12,
      folder: ['sanitizer'],
      main: 'sanitizer',
      asks: [
        { id: 'count.why', text: 'Why are these two numbers different?' },
        { id: 'count.list', text: 'List what could explain this, and what I could go and look at for each.' },
      ],
    },
    low: {
      title: 'Mark what is running low',
      brief: 'The stock sheet has 600 rows. Dominic orders on Friday from the ones that say ORDER.',
      byHand: 60,
      folder: ['stock'],
      main: 'stock',
      asks: [
        { id: 'low.make', text: "Give me a formula for column D that says ORDER when there's less on hand than the minimum." },
        { id: 'low.wrong', text: "Give me a formula for column D that says ORDER when there's less on hand than the minimum. Which of these rows would it get wrong?" },
      ],
    },
    swap: {
      title: 'Sunrise Dental needs gloves today',
      brief: 'They want four boxes of nitrile gloves, size small, on the truck. You have none.',
      byHand: 8,
      folder: ['gloves'],
      main: 'gloves',
      asks: [
        { id: 'swap.near', text: "What's the closest thing we have?" },
        { id: 'swap.before', text: 'What should I find out before I send them something else?' },
      ],
    },
    web: {
      title: 'Ten item numbers for the website',
      brief: 'The web team wants them in a spreadsheet by 4:00. They load it without looking.',
      byHand: 15,
      folder: ['ten'],
      main: 'ten',
      asks: [
        { id: 'web.table', text: 'Put these in a table that I can paste into a spreadsheet.' },
        { id: 'web.keep', text: 'Put these in a table that I can paste into a spreadsheet, and tell me how to keep the item numbers exactly as they are.' },
      ],
    },
  },
  shelfName: 'Office shelf',
  shelf: ['packs', 'past', 'customers'],
  files: {
    mails: {
      title: 'Six emails', kind: 'card', lines: [
        'Maple Street School: "10 boxes of the blue nitrile gloves, medium, please."',
        'Hillside Home: "5 hand soap refills."',
        'Corner Gym: "2 dozen spray bottles."',
        'Riverside Day Care: "12 rolls of paper towels. We\'re nearly out!"',
        "Dr. Fenn's office: \"Same as last month, but twice as much table paper.\"",
        'St. Anne\'s Church: "1 case of trash bags, the big ones."',
      ],
    },
    sanitizer: { title: 'Hand sanitizer, item 00733', kind: 'form', lines: ['Counted this morning on shelf 14: 142 bottles.', 'In the system: 412 bottles.'], head: ['Date', 'What', 'Bottles', 'In the system'], rows: [['Oct 29', 'Count', '', '112'], ['Nov 3', 'Delivery', '+300', '412'], ['Nov 5', 'Nothing has shipped', '', '412']] },
    stock: { title: 'The first rows of the stock sheet', kind: 'form', lines: ['600 rows like these. Column D is empty.'], head: ['Row', 'A: Item', 'B: On hand', 'C: Minimum'], rows: [['2', 'Floor cleaner', '40', '25'], ['3', 'Mop heads', '8', '20'], ['4', 'Bleach', '2 cs', '30'], ['5', 'Face masks', '', '50'], ['6', 'Paper cups', '95', '100'], ['7', 'Sponges', '60', '60']] },
    gloves: { title: 'Gloves, size small', kind: 'form', lines: ['Sunrise Dental: "Four boxes of nitrile, small, on today\'s truck please. We have patients from 8."'], head: ['What', 'Boxes'], rows: [['Nitrile, small', '0. More on Tuesday'], ['Latex, small', '60'], ['Vinyl, small', '22'], ['Nitrile, medium', '140']] },
    ten: { title: 'Ten item numbers', kind: 'form', lines: [], head: ['Item', 'Name'], rows: [['00417', 'Nitrile gloves, medium'], ['01180', 'Table paper'], ['3-10', 'Mop handle'], ['00852', 'Spray bottle'], ['12-2', 'Hose connector'], ['03066', 'Paper towels'], ['02231', 'Hand soap refill'], ['4-11', 'Bottle brush'], ['00733', 'Hand sanitizer'], ['01904', 'Trash bags, 55 gallon']] },
    packs: { title: 'Product list', kind: 'form', lines: ['The system counts in whatever stands under "Sold by."'], head: ['Item', 'Name', 'Sold by'], rows: [['00417', 'Nitrile gloves, blue, medium', 'case of 10 boxes'], ['01180', 'Table paper', 'case of 12 rolls'], ['02231', 'Hand soap refill', 'each'], ['00852', 'Spray bottle', 'each'], ['03066', 'Paper towels', 'case of 12 rolls'], ['01904', 'Trash bags, 55 gallon', 'case of 100'], ['01903', 'Trash bags, 13 gallon', 'case of 200']] },
    past: { title: 'Orders in October', kind: 'form', lines: [], head: ['Customer', 'Item', 'Quantity'], rows: [["Dr. Fenn's office", 'Table paper', '1 case'], ["Dr. Fenn's office", 'Nitrile gloves, blue, medium', '2 cases'], ["Dr. Fenn's office", 'Hand soap refill', '4'], ['Hillside Home', 'Hand soap refill', '5'], ['Sunrise Dental', 'Nitrile gloves, small', '1 case']] },
    customers: { title: 'Customer cards', kind: 'rule', lines: ["Maple Street School: the back gate is locked after 3.", 'Riverside Day Care: ring twice.', 'Sunrise Dental: no latex in the building. One of the hygienists is allergic.', "St. Anne's Church: leave it with the office, not in the church."] },
  },
  calls: [
    { after: 1, minutes: 7, text: 'The phone. A school has ordered 40 mops and would like to talk about it.' },
    { after: 2, minutes: 6, text: 'A driver needs a signature for eleven pallets. Ten of them are yours.' },
    { after: 3, minutes: 5, text: 'The label printer prints one label, and then the same label, and then the same label.' },
  ],
  replyKey: (_s, id, ask, has) => {
    switch (id) {
      case 'orders': return has('mails') ? `${ask}|mails${has('packs') ? '+packs' : ''}${has('past') ? '+past' : ''}` : NOTHING;
      case 'count': return has('sanitizer') ? `${ask}|count` : NOTHING;
      // Anybody can write a formula without seeing the sheet. It just can't know what is in it.
      case 'low': return has('stock') ? `${ask}|stock` : ask === 'low.make' ? `${ask}|none` : NOTHING;
      case 'swap': return has('gloves') ? `${ask}|gloves${has('customers') ? '+cards' : ''}` : NOTHING;
      case 'web': return has('ten') ? `${ask}|ten` : NOTHING;
    }
    return NOTHING;
  },
  isPrivate: () => false,
  options: (s, id, add) => {
    const j = s.jobs[id];
    const hand = j.mode === 'hand';
    const key = j.reply ?? '';
    const base = hand ? ORDERS.jobs[id].byHand : 0;
    switch (id) {
      case 'orders':
        add('enter', hand ? 'Type in the numbers that the customers wrote' : 'Enter the numbers from the table', hand ? base - 10 : 3);
        if (hand || !key.endsWith('+packs+past')) add('fix', hand ? 'Type them in, with the product list and the October orders next to you' : 'Go through the table with the product list and the October orders, then enter it', hand ? base : 10);
        break;
      case 'count':
        add('set', 'Change the system to 142', 1);
        add('again', 'Have somebody else count the shelf, then change the system to 142', 5);
        add('slip', 'Look up the delivery slip from November 3, then correct what is wrong', hand ? base : 6);
        break;
      case 'low':
        if (hand) add('own', 'Go through all 600 rows yourself', base);
        if (hand || key !== 'low.make|stock') add('simple', hand ? 'Write a short formula, and send the sheet' : key === 'low.make|none' ? 'Use the formula, and send the sheet' : 'Use the first formula, because it\'s short, and send the sheet', hand ? 5 : 2);
        if (key === 'low.make|none' && !hand) add('check', 'Look for rows where there is no number, sort them out, then use the formula', 15);
        else if (!hand) {
          add('fill', 'Use the formula that says CHECK, and send the sheet', 2);
          add('check', 'Use the formula that says CHECK, go and look at each of those rows, then send the sheet', 12);
        }
        break;
      case 'swap':
        add('latex', 'Send four boxes of latex. The size is right', 2);
        add('vinyl', 'Send four boxes of vinyl. The size is right, and it isn\'t latex', 2);
        add('call', 'Phone Sunrise Dental, and ask what would help until Tuesday', hand ? base : 6);
        break;
      case 'web':
        add('paste', hand ? 'Type them into a new sheet, and send it' : 'Paste the table into a new sheet, and send it', hand ? base : 2);
        add('text', hand ? 'Set the column to text, type them in, look at them, and send it' : 'Set the column to text, paste the table, look at it, and send it', hand ? base + 2 : 5);
        break;
    }
  },
  week: (s, add) => {
    const { out, seen } = look(s);
    const quote = (keys: string[], otherwise: string, from = ORDERS_QUOTES): string => {
      const k = keys.find(seen);
      return k ? `Paulie had written: "${from[k]}"` : otherwise;
    };
    const sentOf = (id: string): string => (s.jobs[id].mode === 'ai' ? s.jobs[id].reply ?? '' : '');
    const LATE = 'It was still on your desk at 4:00.';

    // The six emails
    const typed = sentOf('orders');
    switch (out('orders')) {
      case 'fix':
        add('Friday', 'orders', 'Six orders arrive, and nobody phones', 'You looked up what the system counts in.', 'Ten boxes of gloves went in as one case, and so did twelve rolls of paper towels. Dr. Fenn\'s office got exactly what they had in October, with twice the table paper.');
        break;
      case 'enter':
        if (typed.endsWith('+packs+past')) add('Friday', 'orders', 'Six orders arrive, and nobody phones', 'Paulie knew what the system counts in, because you had attached the list.', 'Ten boxes of gloves went in as one case, and so did twelve rolls of paper towels. Dr. Fenn\'s office got exactly what they had in October, with twice the table paper.');
        else if (typed.endsWith('+packs')) add('Friday', 'orders', "Dr. Fenn's office didn't get anything", { mixed: 'Five orders were right. The sixth needed a list that you hadn\'t attached.' }, '"Same as last month" was in the October orders, on your shelf. You look it up on Friday, and it goes out with the next truck. They had just enough table paper, if nobody rolled over.');
        else add('Friday', 'orders', 'Riverside Day Care has 144 rolls of paper towels', 'The customers wrote rolls and boxes. The system counts in cases.', `Twelve rolls went in as twelve, and that is twelve cases. They are in the hallway, and the children have built something. Maple Street School has a hundred boxes of gloves.${typed.endsWith('+past') ? '' : ' Dr. Fenn\'s office got nothing, because nobody had looked up last month.'}`, { clue: `${quote(['orders.ask|mails+past', 'orders.ask|mails'], '')} The product list on the shelf says what each thing is sold by.`.trim(), story: 'a number that was right, in the wrong unit' });
        break;
      default:
        add('Friday', 'orders', 'The truck left without the six orders', 'They were never entered.', 'Riverside Day Care is out of paper towels. They had written "nearly," on Thursday.', { clue: LATE });
    }

    // The sanitizer
    switch (out('count')) {
      case 'slip':
        add('Monday', 'count', "A bill for 300 bottles goes back", 'You looked for the reason, and not only for the right number.', 'The delivery slip says 30. Somebody had typed 300. The supplier had billed 300 as well, and you send the bill back with a copy of the slip. 142 is right, and now everybody knows why.');
        break;
      case 'again':
        add('Monday', 'count', 'The bill says 300', { mixed: '142 was right, but nobody had asked where the other 270 went.' }, 'The second count is 142 too. Then the supplier\'s bill comes, for 300 bottles. Now you look up the delivery slip, and it says 30. You could have known that on Thursday.');
        break;
      case 'set':
        add('Tuesday', 'count', 'The supplier has been paid for 300 bottles', 'You corrected the number, and the mistake stayed.', 'The delivery was 30, and the system still says that 300 arrived. So the bill for 300 was paid on Monday. You changed the stock to 142, and that hid the only sign that something was wrong.', { clue: quote(['count.list|count', 'count.why|count'], '112 and 30 make 142. The system had 112 and 300.'), story: 'a number that was corrected too quickly' });
        break;
      default:
        add('Friday', 'count', 'Dominic has sold 200 bottles', 'The system still says 412.', 'There are 142 on the shelf, and a school that would like 200. Dominic asks which number he should believe.', { clue: LATE });
    }

    // The 600 rows
    switch (out('low')) {
      case 'check':
        add('Monday', 'low', 'Everything that was low is on its way', 'You looked at the rows that the formula couldn\'t read.', 'There were eleven of them. Nine had letters where a number should be, and two had never been counted. Bleach had "2 cs," and that is 24 bottles, so it was ordered. It took a few minutes, and not an hour.');
        break;
      case 'own':
        add('Monday', 'low', 'Everything that was low is on its way', { mixed: 'It was right, and it took you an hour.' }, 'You found the two cases of bleach, because you read all 600 rows. On Friday Dominic asks whether you could do it every week.');
        break;
      case 'fill':
        add('Tuesday', 'low', 'There is no bleach', 'The formula said CHECK, and nobody checked.', 'Dominic ordered everything that said ORDER. Eleven rows said CHECK, and he took that for "checked." One of them was bleach.', { clue: quote(['low.make|stock', 'low.wrong|stock'], 'Bleach had "2 cs" where a number should be.'), story: 'a warning that the next person didn\'t understand' });
        break;
      case 'simple':
        add('Tuesday', 'low', 'There is no bleach', 'The formula can\'t read "2 cs," and it doesn\'t say so.', 'To a spreadsheet "2 cs" is a word, and a word is more than any number. So bleach never said ORDER. Nine rows were like that. The sheet looked finished.', { clue: quote(['low.wrong|stock', 'low.make|stock'], 'The sheet had six rows to try it on, and one of them said "2 cs."', TEXT_QUOTES), story: 'a formula that was wrong without a sound' });
        break;
      default:
        add('Monday', 'low', 'Dominic ordered by heart', 'The sheet was never done.', 'He is good at it. He forgot the bleach, the masks and the paper cups, and he ordered sponges twice.', { clue: LATE });
    }

    // The gloves
    switch (out('swap')) {
      case 'call':
        add('Friday', 'swap', 'Sunrise Dental is fine until Tuesday', 'You asked them, before you sent something else.', 'They had one box left, and two people there can wear a medium. So you sent a box of those. "And no latex, please," they said. One of the hygienists is allergic. The small ones go out on Tuesday.');
        break;
      case 'vinyl':
        add('Friday', 'swap', 'Four boxes come back', { mixed: 'It was safe, but it wasn\'t what they can work with.' }, 'The vinyl gloves tear when somebody works in them, and the dentist won\'t use them. Two people there could have worn a medium, if you had asked. They had one box left, and they make it last until Tuesday.');
        break;
      case 'latex':
        add('Friday', 'swap', 'A hygienist is at the doctor', 'The right size was the one thing they can\'t have.', 'It was the latex. Somebody had put the box in the room and opened it. It ended well, and that was luck. The customer card says, "no latex in the building."', { clue: quote(['swap.near|gloves+cards', 'swap.before|gloves+cards', 'swap.near|gloves', 'swap.before|gloves'], 'The customer cards were on the shelf.'), story: 'a replacement that looked nearly the same' });
        break;
      default:
        add('Friday', 'swap', 'Sunrise Dental has no gloves', 'Nobody answered them.', 'They had patients from 8. At 7:40 somebody drove to the drugstore.', { clue: LATE });
    }

    // The website
    switch (out('web')) {
      case 'text':
        add('Friday', 'web', 'Ten products are on the website', 'You looked at the numbers once they were in the sheet.', '00417 still has its zeros, and 3-10 is still a mop handle. The web team loaded the sheet without looking, as they had said.');
        break;
      case 'paste':
        add('Friday', 'web', 'The mop handle is called March 10', 'The spreadsheet changed the numbers when they went in.', 'It took the zeros off seven of them, and made dates out of three. 00417 is now 417, and the website doesn\'t know a 417. ' + (sentOf('web') ? 'Paulie\'s table was right. The sheet wasn\'t.' : 'You had typed every one of them correctly.'), { clue: quote(['web.table|ten', 'web.keep|ten'], 'The first number had been 00417, and the sheet showed 417.'), story: 'a program that corrected them without asking' });
        break;
      default:
        add('Friday', 'web', 'The website has ten empty boxes', 'The numbers were never sent.', 'Each one says "Name of product." Two people have ordered it.', { clue: LATE });
    }
  },
  sent: {
    'orders.enter': 'Entered the six orders', 'orders.fix': 'Checked the units, then entered them',
    'count.set': 'Changed the system to 142', 'count.again': 'Had it counted again', 'count.slip': 'Looked up the delivery slip',
    'low.own': 'Went through 600 rows', 'low.simple': 'Used the short formula', 'low.fill': 'Used the formula with CHECK', 'low.check': 'Looked at the odd rows, and used a formula',
    'swap.latex': 'Sent latex', 'swap.vinyl': 'Sent vinyl', 'swap.call': 'Phoned Sunrise Dental',
    'web.paste': 'Put them in a new sheet', 'web.text': 'Set the column to text, and looked',
  },
};
