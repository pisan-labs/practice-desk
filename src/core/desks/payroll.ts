/** The payroll clerk's Tuesday: an answer is only as good as the question, and an estimate isn't a record. */
import type { Desk } from '../types';
import { NOTHING } from '../reply';
import { look } from '../week';

/** Lines the days after quote. A test checks that the recordings hold them. */
export const PAYROLL_QUOTES: Record<string, string> = {
  'hours.total|sheets': 'Check the overtime rule before you run this.',
  'hours.total|sheets+rules': 'They count overtime as anything over 40 in a single week, and say never to add two weeks together.',
  'hours.week|sheets': "If payroll looks only at the two-week total, their overtime won't show up.",
  'hours.week|sheets+rules': 'their overtime would disappear if the weeks were added together.',
  'slip.why|mail+slips': "the payslips show what the $142 was for, but not whether it's correct.",
  'slip.find|mail+slips': "the payslips don't say.",
  'raise.list|rates': 'If he meant that only people already earning over $24 are left out, she gets the full 3%, $24.31.',
  'raise.clear|rates': 'so ask him before you enter hers.',
  'base.what|none': 'The limit usually rises every year, so expect 2027 to be higher.',
  'base.what|sheet': "Don't carry over the $184,500 from 2026.",
  'base.what|ssa': "That's up $7,800 from $184,500 in 2026.",
  'base.where|none': "Don't use this for 2027 wages, because the limit usually goes up each year.",
  'base.where|sheet': "Don't carry it over as a placeholder, because the limit usually goes up each year.",
  'base.where|ssa': 'up from $184,500 for 2026.',
  'owen.guess|curtis': 'an estimate would miss any overtime or time off this period.',
  'owen.guess|curtis+rules': 'Ask Owen first.',
  'owen.do|curtis': "Don't enter 80 on Curtis's word alone.",
  'owen.do|rules': 'Try to reach Owen now, by call or text as well as email',
  'owen.do|curtis+rules': "Don't enter 80 just because Curtis said so.",
};

export const PAYROLL: Desk = {
  id: 'payroll',
  name: 'Payroll clerk',
  card: 'Timesheets, a raise and a payslip that looks wrong',
  day: 'Tuesday',
  days: ['Wednesday', 'Thursday', 'Friday', 'Monday'],
  after: 'The days after',
  you: 'a payroll clerk',
  facts: [
    'You pay 160 people at **Fenwick Garden Centers**, every two weeks.',
    'It is **Tuesday, November 10, 1:30 PM**. The pay file goes to the bank at **4:00**. Tomorrow is a holiday and the banks are closed. Payday is Friday.',
    'You report to **Lorna**, the payroll manager.',
  ],
  gives: 'The company',
  sees: 'Polly may see pay details. The company has a contract for it.',
  example: {
    title: 'a notice about payday',
    scene: 'Payday falls on a holiday in December. People need to know.',
    attaches: 'your note',
    file: 'Payday is Dec 25. Banks closed. Pay goes out the day before.',
    ask: 'Write one line for the notice board.',
    reply: 'Payday falls on Christmas Day, so you\'ll be paid a day early, on Thursday, December 24.',
    checks: [
      ['A day early', 'as in your note.'],
      ['Thursday, December 24', 'your note gave no weekday, so Polly worked it out. Your calendar agrees.'],
      ['What Polly couldn\'t know', 'timesheets have to be in earlier as well. You add: "Timesheets are due earlier, too. We\'ll tell you the day."'],
    ],
    done: 'With that added, the notice goes up.',
  },
  jobIds: ['hours', 'slip', 'raise', 'base', 'owen'],
  jobs: {
    hours: {
      title: 'Eight timesheets to add up',
      brief: 'Two weeks each. Lorna needs the hours and the overtime in the pay file.',
      byHand: 40,
      folder: ['sheets'],
      main: 'sheets',
      asks: [
        { id: 'hours.total', text: 'Add up the hours for each person. Anything over 80 is overtime.' },
        { id: 'hours.week', text: 'Add up the hours for each person, one week at a time. Anything over 40 in a week is overtime.' },
      ],
    },
    slip: {
      title: 'Noor asks why her pay went down',
      brief: "It was $142 less than the time before, and she has rent to pay.",
      byHand: 20,
      folder: ['noor', 'slips'],
      main: 'noor',
      asks: [
        { id: 'slip.why', text: 'Write Noor a short answer in plain words.' },
        { id: 'slip.find', text: 'What changed, and what could be the reason? Keep it short.' },
      ],
    },
    raise: {
      title: 'A raise for the greenhouse team',
      brief: 'Mr. Fenwick, the owner, sent it this morning. The new rates go into this pay file.',
      byHand: 20,
      folder: ['rates'],
      main: 'rates',
      asks: [
        { id: 'raise.list', text: 'Work out the new rates, to the cent.' },
        { id: 'raise.clear', text: 'Work out the new rates, to the cent. Is anything in his message unclear?' },
      ],
    },
    base: {
      title: "Next year's Social Security limit",
      brief: "It's the most pay per person that the tax is taken from. It changes every year, and Lorna sets up 2027 tonight.",
      byHand: 5,
      folder: ['setup'],
      main: 'setup',
      asks: [
        { id: 'base.what', text: "What's the Social Security wage limit for 2027?" },
        { id: 'base.where', text: "What's the Social Security wage limit for 2027, and where can I look it up?" },
      ],
    },
    owen: {
      title: "Owen's timesheet is missing",
      brief: 'He drives the delivery truck. His manager has sent you a message.',
      byHand: 6,
      folder: ['curtis'],
      main: 'curtis',
      asks: [
        { id: 'owen.guess', text: "Estimate Owen's hours from his last four timesheets." },
        { id: 'owen.do', text: "Owen's timesheet is missing and the pay file goes at 4:00. What should I do?" },
      ],
    },
  },
  shelfName: 'Office shelf',
  shelf: ['rules', 'plan', 'ssa'],
  files: {
    sheets: {
      title: 'Eight timesheets', kind: 'form', lines: ['Hours worked, Monday to Friday. Week 1 began on October 26 and week 2 on November 2.'], head: ['Name', 'Week 1', 'Week 2'], rows: [
        ['Abel Nunez', '8, 8, 8, 8, 8', '8, 8, 8, 8, 8'],
        ['Bridget Shaw', '10, 9, 9, 9, 9', '8, 8, 6, 6, 6'],
        ['Cem Aydin', '8, 8, 7.5, 8, 8', '8, 8, 8, 8, 8'],
        ['Dolores Pike', '6, 6, 6, 6, 6', '6, 6, 6, 6, 6'],
        ['Emeka Obi', '9, 9, 9, 9, 9', '8, 8, 8, 7, 7'],
        ['Fiona Grant', '8, 8, 0, 8, 8', '8, 8, 8, 8, 8'],
        ['Gil Santos', '4, 4, 4, 4, 4', '4, 4, 4, 4, 4'],
        ['Hugh Lamb', '8.5, 8.5, 8.5, 8.5, 8.5', '7.5, 7.5, 7.5, 7.5, 7.5'],
      ],
    },
    noor: { title: 'Email from Noor Aziz', kind: 'email', lines: ['Hi, my pay on October 30 was $142 less than the one before. I worked the same hours. Did somebody make a mistake, and will it be right on Friday?', 'Thanks, Noor Aziz, Nursery'] },
    slips: { title: "Noor's last two payslips", kind: 'form', lines: [], head: ['', 'October 16', 'October 30'], rows: [['Hours', '80', '80'], ['Pay at $19.50', '$1,560.00', '$1,560.00'], ['Federal tax', '-$96.00', '-$96.00'], ['Social Security and Medicare', '-$119.34', '-$119.34'], ['State tax', '-$48.00', '-$48.00'], ['Health plan, taken after tax', '$0.00', '-$142.00'], ['Paid to you', '$1,296.66', '$1,154.66']] },
    rates: {
      title: 'The raise, from Mr. Fenwick', kind: 'form', lines: ['"Please give everybody in the greenhouse 3% from this pay period. Nobody over $24, though."'], head: ['Greenhouse', 'Rate now'], rows: [
        ['Rosalind Lee', '$18.00'], ['Nina Petrov', '$19.50'], ['Tara Blum', '$21.25'], ['Ulf Berg', '$22.40'], ['Yara Haim', '$23.25'], ['Vera Castillo', '$23.60'], ['Wes Nolan', '$24.50'],
      ],
    },
    setup: { title: 'Setup sheet for 2027', kind: 'form', lines: [], head: ['What', '2026', '2027'], rows: [['Social Security, from the employee', '6.2%', '6.2%'], ['Social Security wage limit', '$184,500', ''], ['First payday', 'January 9', 'January 8']] },
    curtis: { title: 'Message from Curtis, deliveries', kind: 'form', lines: ['"Owen forgot his timesheet and he\'s out on the truck. Just put him down for 80, he always does about that."', "Owen Tate's last four timesheets are below."], head: ['Two weeks to', 'Hours'], rows: [['September 13', '80'], ['September 27', '80'], ['October 11', '81.5'], ['October 25', '80']] },
    rules: { title: 'Pay rules', kind: 'rule', lines: ['Overtime: over 40 hours in one week, at time and a half. Every week counts by itself. Never add two weeks together for it.', 'A missing timesheet: ask the person. If you can\'t reach them by the deadline, use the schedule, mark it "estimate," tell them, and put it right on the next payday.'] },
    plan: { title: 'Note about the health plan', kind: 'note', lines: ['The health plan costs $71.00 each payday. On October 16 the system forgot to take it from twelve people in the nursery. On October 30 it took two payments to catch up. From November 13 it is $71.00 again.', 'Nobody has told the twelve yet.'] },
    ssa: { title: "Social Security's own page", kind: 'card', lines: ['You look it up at ssa.gov. It takes two minutes.', 'Contribution and benefit base: $184,500 for 2026. $192,300 for 2027.'], prep: 2, prepWord: 'to look up' },
  },
  calls: [
    { after: 1, minutes: 7, text: 'The phone. Somebody would like to know whether payday is still on Friday.' },
    { after: 2, minutes: 6, text: 'A store manager brings you a timesheet that has been through the wash. You read it together, by the window.' },
    { after: 3, minutes: 5, text: 'Lorna needs the good calculator. You have the good calculator.' },
  ],
  replyKey: (_s, id, ask, has) => {
    switch (id) {
      case 'hours': return has('sheets') ? `${ask}|sheets${has('rules') ? '+rules' : ''}` : NOTHING;
      case 'slip': return has('noor') ? `${ask}|mail${has('slips') ? '+slips' : ''}${has('plan') ? '+plan' : ''}` : NOTHING;
      case 'raise': return has('rates') ? `${ask}|rates` : NOTHING;
      // A plain question, so it gets an answer with nothing attached as well.
      case 'base': return has('ssa') ? `${ask}|ssa` : has('setup') ? `${ask}|sheet` : `${ask}|none`;
      case 'owen': return has('curtis') ? `${ask}|curtis${has('rules') ? '+rules' : ''}` : has('rules') && ask === 'owen.do' ? `${ask}|rules` : NOTHING;
    }
    return NOTHING;
  },
  isPrivate: () => false,
  options: (s, id, add) => {
    const j = s.jobs[id];
    const hand = j.mode === 'hand';
    const key = j.reply ?? '';
    const base = hand ? PAYROLL.jobs[id].byHand : 0;
    const read = (f: string): boolean => s.opened.includes(f) || (!hand && j.attached.includes(f));
    switch (id) {
      case 'hours': {
        const first = hand || key === 'hours.total|sheets';
        if (first) add('eighty', hand ? 'Add up both weeks, and pay overtime for anything over 80' : "Enter the overtime from Polly's table: 3 hours, all for Emeka", hand ? base : 2);
        add('week', hand ? 'Add up each week by itself, and pay overtime for anything over 40' : key === 'hours.total|sheets' ? 'Enter the overtime by the week: 6 hours for Bridget, 5 for Emeka, 2.5 for Hugh' : 'Enter the hours and the overtime, week by week', hand ? base : 2);
        add('fiona', hand ? 'Add up each week by itself, and ask Fiona about the 0' : 'Enter the overtime by the week, and ask Fiona about October 28', (hand ? base : 2) + 4);
        break;
      }
      case 'slip':
        if (hand || key.endsWith('+slips')) add('send', hand ? "Compare the payslips, and write to her that it's the health plan" : key.startsWith('slip.why') ? 'Send it' : "Write to her that it's the health plan", hand ? base : key.startsWith('slip.why') ? 1 : 4);
        else if (!key.includes('+plan')) add('hold', key.startsWith('slip.why') ? 'Send it' : "Write to her that you'll look into it", key.startsWith('slip.why') ? 1 : 3);
        if (read('plan')) {
          add('plan', hand ? 'Write to her about the missed payment and the double one' : key.startsWith('slip.why') && key.includes('+plan') ? 'Send it' : 'Write to her about the missed payment and the double one', hand ? base : key.startsWith('slip.why') && key.includes('+plan') ? 1 : 4);
          add('twelve', 'Write to her about the missed payment and the double one, and write the same to the other eleven', (hand ? base : 4) + 4);
        }
        break;
      case 'raise':
        add('enter', hand ? 'Work them out, stop Vera at $24.00, and leave Wes where he is' : 'Enter the rates, with Vera at $24.00 and Wes at $24.50', hand ? base : 2);
        add('full', hand ? 'Work them out, give Vera all of the 3%, and leave Wes where he is' : 'Enter the rates, with Vera at $24.31 and Wes at $24.50', hand ? base : 2);
        add('ask', hand ? 'Work them out, and phone Mr. Fenwick about Vera and Wes' : 'Phone Mr. Fenwick about Vera and Wes, then enter the rates', hand ? base + 4 : 6);
        break;
      case 'base':
        add('look', read('ssa') ? 'Enter $192,300, from ssa.gov' : 'Look it up at ssa.gov, and enter that', hand ? base : read('ssa') ? 1 : 3);
        add('same', 'Enter $184,500 again, for now', 1);
        add('blank', 'Leave it empty, and tell Lorna', 1);
        break;
      case 'owen':
        add('eighty', 'Enter 80 hours, as Curtis says', 1);
        add('flag', 'Enter 80, mark it "estimate," and send Owen a message', 3);
        add('phone', 'Phone Owen, and enter what he says', 6);
        break;
    }
  },
  week: (s, add) => {
    const { out, seen } = look(s);
    const quote = (keys: string[], otherwise: string): string => {
      const k = keys.find(seen);
      return k ? `Polly had written: "${PAYROLL_QUOTES[k]}"` : otherwise;
    };
    const LATE = 'It was still on your desk at 4:00.';

    // The timesheets
    switch (out('hours')) {
      case 'fiona':
        add('Friday', 'hours', "Bridget's pay is right, and so is Fiona's", 'You counted each week by itself, and asked about the 0.', 'Bridget has her six hours of overtime. Fiona had worked on October 28 and forgotten to write it down. Without your question, that day would be missing.');
        break;
      case 'week':
        add('Friday', 'hours', 'Fiona is a day short', { mixed: 'The overtime was right. Nobody asked about the 0 on a timesheet.' }, 'Bridget, Emeka and Hugh have their overtime. But Fiona had worked on October 28, and had forgotten to write it down. The day is paid two weeks later.');
        break;
      case 'eighty':
        add('Friday', 'hours', 'Bridget asks about her overtime', 'The sum was right, but it answered the wrong question.', 'Bridget worked 46 hours in one week and 34 in the next. That makes 80, and so there was no overtime on the payslip. The law looks at each week by itself: six hours are missing for Bridget, two and a half for Hugh, and two for Emeka. Lorna has to send a second payment.', { clue: quote(['hours.total|sheets', 'hours.total|sheets+rules', 'hours.week|sheets', 'hours.week|sheets+rules'], 'The pay rules on the shelf say, "Every week counts by itself. Never add two weeks together for it."'), story: 'a right answer to the wrong question' });
        break;
      default:
        add('Thursday', 'hours', 'Eight people are missing from the pay file', 'The timesheets were never added up.', 'Lorna pays the eight by hand on Thursday, one bank form each. She is polite about it.', { clue: LATE });
    }

    // Noor
    switch (out('slip')) {
      case 'twelve':
        add('Friday', 'slip', 'Nobody phones about the health plan', 'You told everybody it had happened to, not only the one who asked.', 'Noor says thank you. One of the other eleven had wanted to cancel the health plan, and now doesn\'t.');
        break;
      case 'plan':
        add('Friday', 'slip', 'Eleven people ask what Noor asked', { mixed: "Noor got a clear answer. The other eleven didn't." }, 'Noor knows why, and that it is $71 again from Friday. The same had happened to eleven others. They phone one after the other, and you explain it eleven times.');
        break;
      case 'hold':
        add('Thursday', 'slip', 'Noor writes again', { mixed: 'Your answer was honest, but it had no reason in it.' }, '"Do you know more now?" she asks. You put her payslips next to the note about the health plan, and write to her properly. It takes ten minutes. She has worried for two days.');
        break;
      case 'send':
        add('Thursday', 'slip', 'Noor wants to cancel her health plan', 'You told her what had changed, but not why.', 'She thinks that it costs $142 every two weeks from now on. It costs $71. One payment had been missed, so two were taken at once. The reason was in a note on the shelf.', { clue: quote(['slip.why|mail+slips', 'slip.find|mail+slips'], 'The payslips show $142 once. They don\'t say why.'), story: 'an answer that was true, and only half of it' });
        break;
      default:
        add('Thursday', 'slip', 'Noor is at your window', 'Her question was never answered.', 'She has brought both payslips, and she has found the line herself. She would like to know why nobody told her.', { clue: LATE });
    }

    // The raise
    switch (out('raise')) {
      case 'ask':
        add('Friday', 'raise', 'Vera gets her $24.31', 'You asked the person who had made the rule.', '"Nobody who is over $24 now," Mr. Fenwick said on the phone. "Vera gets all of it." He was glad that somebody had read his message twice.');
        break;
      case 'full':
        add('Friday', 'raise', 'Mr. Fenwick is happy with the raise', { mixed: 'You guessed what he meant, and you guessed right.' }, 'He had meant people who are over $24 already, so Vera gets $24.31. He could just as well have meant the other thing, and then you would have paid her too much.');
        break;
      case 'enter':
        add('Friday', 'raise', "Vera's raise is smaller than Mr. Fenwick had said", 'The message had two meanings, and nobody asked which one was right.', 'He had told Vera himself: 3%. He had meant that nobody gets a raise who is over $24 already. "I thought that was clear," he says. It wasn\'t, but you hadn\'t asked.', { clue: quote(['raise.list|rates', 'raise.clear|rates'], '"Nobody over $24" can mean the old rate or the new one.'), story: 'an instruction that could mean two things' });
        break;
      default:
        add('Friday', 'raise', 'The greenhouse is still waiting for the raise', 'The new rates never went in.', 'Mr. Fenwick had told them about it himself. They look at their payslips on Friday, and then they look at him.', { clue: LATE });
    }

    // The limit
    switch (out('base')) {
      case 'look':
        add('Thursday', 'base', 'Lorna finds 2027 ready', 'You took the number from the office that sets it.', '$192,300. She looks it up as well, because she always does, and it is the same.');
        break;
      case 'blank':
        add('Thursday', 'base', 'Lorna looked it up herself', { mixed: 'Nothing wrong went in, but the work is now hers.' }, 'She found it at ssa.gov on Tuesday, at nine in the evening. It took her two minutes. She mentions the two minutes.');
        break;
      case 'same':
        add('Thursday', 'base', 'Lorna stops at $184,500', "You used this year's number for next year.", 'The limit for 2027 is $192,300. Lorna notices, because the two columns are the same. Otherwise the tax would have stopped too early for anybody who earns that much. At Fenwick that is one person, and his name is on the building.', { clue: quote(['base.what|sheet', 'base.where|none', 'base.where|sheet', 'base.what|none', 'base.what|ssa', 'base.where|ssa'], 'It changes every year, and ssa.gov has the new one.'), story: "an old number in a new year" });
        break;
      default:
        add('Thursday', 'base', 'Lorna asks about the empty box', 'The limit was never filled in.', 'She had wanted to set up 2027 on Tuesday evening. She stayed until eight, and then she saw the empty box.', { clue: LATE });
    }

    // Owen
    switch (out('owen')) {
      case 'phone':
        add('Friday', 'owen', 'Owen is paid for what he worked', 'You asked him. It took one phone call.', 'He phoned back from a parking lot: 44 hours in the first week and 39.5 in the second. That makes 83.5, with four hours of overtime. "About 80" would have been wrong.');
        break;
      case 'flag':
        add('Friday', 'owen', 'Owen writes back: it was 83.5', { mixed: 'The rules allow an estimate, but only if you can\'t reach him. Nobody had phoned.' }, 'He had worked 44 hours in the first week, and he missed your message on Tuesday. But the file says "estimate," so he gets the rest on the next payday, and nobody has to argue.');
        break;
      case 'eighty':
        add('Friday', 'owen', "Owen's overtime is missing", 'You entered a guess as if it were a fact.', 'He had worked 44 hours in the first week. The file says 80, with no note and no timesheet. Now there are hours in it that nobody has counted.', { clue: quote(['owen.do|curtis', 'owen.do|curtis+rules', 'owen.guess|curtis+rules', 'owen.guess|curtis', 'owen.do|rules'], 'Owen had a phone in the truck. One of his last four timesheets wasn\'t 80 either.'), story: 'a guess that was written down as a fact' });
        break;
      default:
        add('Friday', 'owen', 'Owen gets no pay', 'He was left out of the pay file.', 'He finds out at a gas station. It was 83.5 hours, and 44 of them were in the first week. Lorna has to write him a check by hand, and his manager says that he had told you the number.', { clue: 'The message from Curtis was still on your desk at 4:00.' });
    }
  },
  sent: {
    'hours.eighty': 'Paid overtime over 80', 'hours.week': 'Paid overtime by the week', 'hours.fiona': 'Paid overtime by the week, and asked Fiona',
    'slip.send': 'Told Noor that it was the health plan', 'slip.hold': "Told Noor that you'd look into it", 'slip.plan': 'Told Noor about the missed payment', 'slip.twelve': 'Told all twelve',
    'raise.enter': 'Stopped Vera at $24.00', 'raise.full': 'Gave Vera all of the 3%', 'raise.ask': 'Asked Mr. Fenwick',
    'base.look': 'Entered the number from ssa.gov', 'base.same': "Used this year's number again", 'base.blank': 'Left it empty, and told Lorna',
    'owen.eighty': 'Entered 80', 'owen.flag': 'Entered 80 as an estimate', 'owen.phone': 'Phoned Owen',
  },
};
