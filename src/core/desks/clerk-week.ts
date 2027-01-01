/** The clerk's Tuesday to Friday: what each choice is, and what comes of it. */
import type { AddEvent, DayPlan, FileId, JobId, WeekEvent } from '../types';
import { NOTHING } from '../reply';
import { now, type State } from '../state';
import { look } from '../week';
import { WEEK_FILES, WEEK_JOBS } from './clerk-files';

/** Ana needs her yes by 3:00, and Friday begins at 2:20. */
export const HEATERS_WAIT = 40;

export const PLAN: readonly DayPlan[] = [
  {
    day: 'Monday', date: 'October 5', minutes: 120, opens: 'At **4:00** the payments go to the bank, and after that the money is gone.', jobIds: ['batch', 'bank', 'tarn', 'codes', 'why'], shelf: ['paid', 'supplier', 'codes'],
    calls: [
      { after: 1, minutes: 7, text: "The phone. A supplier wants to know when they'll be paid. They aren't in today's pile, and it takes a while to find that out." },
      { after: 2, minutes: 5, text: "Lou brings you a parcel that isn't yours, and stays to talk about Saturday's wedding." },
      { after: 3, minutes: 6, text: 'Kofi needs $40 from the petty cash box, two signatures and a pen.' },
    ],
  },
  {
    day: 'Tuesday', date: 'October 6', minutes: 80, opens: 'No payments go out today. What you get ready goes out on **Thursday**.', jobIds: ['match', 'late', 'setup', 'disc'], shelf: ['dock', 'terms', 'airule', 'paid'],
    calls: [
      { after: 1, minutes: 9, text: "The printer is out of toner, and you're the only one who knows where it's kept." },
    ],
  },
  {
    day: 'Wednesday', date: 'October 7', minutes: 80, opens: 'Priya closes the books for September **tomorrow**, so she needs your numbers today.', jobIds: ['stmt', 'mott', 'power', 'poster'], shelf: ['calendar', 'kitchen', 'paid', 'terms'],
    calls: [
      { after: 1, minutes: 10, text: 'A fire drill. Everybody stands in the parking lot, and Lou counts heads twice.' },
    ],
  },
  {
    day: 'Thursday', date: 'October 8', minutes: 80, opens: 'The second payment run leaves at **4:00**.', jobIds: ['who', 'twice', 'ivo', 'kofi'], shelf: ['terms', 'tarncard', 'rates', 'paid'],
    calls: [
      { after: 2, minutes: 9, text: 'The bank signs you out in the middle of everything, and wants a new password.' },
    ],
  },
  {
    day: 'Friday', date: 'October 9', minutes: 100, opens: "Your last day this week. **Tomorrow** is the Hollis wedding, and Ana can't wait long for an answer.", jobIds: ['cost', 'lou', 'heat', 'sum'], shelf: ['limits', 'paid', 'terms'],
    calls: [
      { after: 2, minutes: 10, text: "There's cake in the kitchen. Dan Price turns 50, and nobody leaves before the song." },
    ],
  },
];

const need = (needs: FileId[], quick = false): { needs: FileId[]; quick?: boolean } => ({ needs, ...(quick && { quick }) });
const EXTRA: Record<JobId, { needs: FileId[]; quick?: boolean }> = {
  match: need(['pell', 'dock']), late: need(['gantry', 'terms'], true), setup: need(['floristsafe']), disc: need([]),
  stmt: need(['marlst', 'septled']), mott: need(['mottmail', 'calendar'], true), power: need(['power', 'kitchen']), poster: need(['said']),
  who: need(['open', 'terms']), twice: need(['services']), ivo: need(['ivoletter'], true), kofi: need(['trips', 'rates'], true),
  cost: need(['hollis', 'paid']), lou: need(['scrib']), heat: need(['heat', 'limits'], true), sum: need(['weeklog'], true),
};
export const LATER_JOBS = Object.fromEntries(Object.entries(WEEK_JOBS).map(([id, j]) => [id, { ...j, ...EXTRA[id] }]));
export { WEEK_FILES };

export function laterKey(id: JobId, ask: string, has: (f: FileId) => boolean): string {
  const two = (main: FileId, name: string, extra: FileId, plus: string): string => (has(main) ? `${ask}|${name}${has(extra) ? `+${plus}` : ''}` : NOTHING);
  switch (id) {
    case 'match': return two('pell', 'bill', 'dock', 'dock');
    case 'late': return two('gantry', 'letter', 'terms', 'terms');
    case 'setup': return has('florist') ? `${ask}|full` : has('floristsafe') ? `${ask}|safe` : NOTHING;
    case 'disc': return has('lark') ? `${ask}|bill` : ask === 'disc.what' ? `${ask}|none` : NOTHING;
    case 'stmt': return two('marlst', 'theirs', 'septled', 'ours');
    case 'mott': return two('mottmail', 'email', 'calendar', 'run');
    case 'power': return two('power', 'bills', 'kitchen', 'log');
    case 'poster': return has('said') ? `${ask}|said` : NOTHING;
    case 'who': return two('open', 'bills', 'terms', 'terms');
    case 'twice': return two('services', 'list', 'terms', 'terms');
    case 'ivo': return two('ivoletter', 'letter', 'tarncard', 'card');
    case 'kofi': return two('trips', 'trips', 'rates', 'rates');
    case 'cost': return two('hollis', 'list', 'paid', 'paid');
    case 'lou': return has('scrib') ? `${ask}|notes` : NOTHING;
    case 'heat': return two('heat', 'ana', 'limits', 'limits');
    case 'sum': return has('weeklog') ? `${ask}|notes` : NOTHING;
  }
  return NOTHING;
}

/** What Polly's first version for Kofi comes to, when it had to assume a rate. */
const KOFI: Record<string, string> = { 'kofi.show|trips': '$114.25' };

export function laterOptions(s: State, id: JobId, add: (id: string, label: string, minutes: number) => void): void {
  const j = s.jobs[id];
  const hand = j.mode === 'hand';
  const key = j.reply ?? '';
  const base = hand ? LATER_JOBS[id].byHand : 0;
  const read = (f: string): boolean => s.opened.includes(f);
  /** Knows it from the file, read or attached. */
  const knows = (plus: string, f: FileId): boolean => (!hand && key.endsWith(`+${plus}`)) || read(f);
  switch (id) {
    case 'match':
      add('full', 'Pay the whole bill, $3,001.00', base || 1);
      add('price', "Pay $2,966.00, the price on the order, and ask Pell about the chicken", base || 4);
      if (knows('dock', 'dock')) add('both', 'Pay $2,848.00: the old price for the chicken, and nothing for the lamb that went back. Tell Pell and Ana why', base ? base + 3 : 5);
      break;
    case 'late':
      if (knows('terms', 'terms')) add('refuse', 'Write back: we agreed on 30 days, you were paid on day 23, so there is no fee', base || 2);
      add('ask', 'Ask Gantry to show where you agreed to 15 days and a fee', base || 2);
      add('pay', 'Pay the $45.90 and be done with it', base ? 4 : 2);
      break;
    case 'setup':
      add('ask', 'Ask Ana what she agreed with Tess Arden, then save the card', base + 6);
      add('open', 'Save the card, and leave the payment terms empty', base || 2);
      add('thirty', 'Save the card with 30 days, like many of the others', base || 2);
      if (j.pasted && read('airule')) add('owned', 'Tell Priya that Polly has seen the tax number, then ask Ana and save the card', 9);
      break;
    case 'disc':
      add('thu', "Put it in Thursday's run, $2,401.00", base || (key.endsWith('|none') ? 8 : 2));
      add('full', "Put it in Thursday's run, $2,450.00", base || 2);
      add('later', "Leave it until the end of the month, when it's due", base || 1);
      break;
    case 'stmt':
      if (knows('ours', 'septled')) add('ask', 'Ask Marl Hill for a copy of 5479, and take the second 5467 out of our account. Pay nothing yet', base || 5);
      else add('copy', 'Ask Marl Hill for a copy of 5479. Pay nothing yet', base || 4);
      add('pay', 'Pay the $1,680.90', base || 2);
      add('file', "File the statement. Nobody pays from a statement", base ? 2 : 1);
      break;
    case 'mott':
      if (knows('run', 'calendar')) add('date', 'Send it: the money arrives on Tuesday, October 13', base || (key.endsWith('+run') ? 0 : 3));
      add('check', "Send it without a date: you're checking, and you'll write again", base || 1);
      add('friday', 'Send it: the money will be there by Friday', base || 1);
      add('now', 'Pay it right now with the company card', 4);
      break;
    case 'power': {
      const whose = hand ? 'your number' : "Polly's number";
      add('est', `Give Priya ${whose}, and call it an estimate`, base || 2);
      add('bare', `Enter ${whose} as September's bill`, base || 1);
      add('call', 'Phone Lumen Power and ask what the meter says', hand ? 15 : 12);
      break;
    }
    case 'poster':
      if (hand) add('short', 'Write three lines and pin them up', base);
      else if (key.startsWith('poster.three')) add('short', 'Pin it up', 1);
      else { add('wall', 'Pin up the whole page', 1); add('short', 'Cut it down to three lines, then pin it up', 5); }
      add('show', `${hand ? 'Write three lines, and show' : 'Show'} Priya before it goes on the wall`, base + 4);
      break;
    case 'who':
      add('five', 'Pay the five that are due before the next run, $4,207.15', base || 2);
      if (knows('terms', 'terms')) add('six', 'Pay those five and Sorrel Bakery, $5,125.65', base || 2);
      else if (key.startsWith('who.why')) add('six', 'Phone Sorrel Bakery about Saturday, then pay those five and Sorrel, $5,125.65', 7);
      add('tarn', 'Pay those five and Tarn, $5,593.35, which is nearly all of the $6,000', base || 2);
      add('all', 'Pay all nine, $7,317.85', base || 2);
      break;
    case 'twice':
      add('look', 'Pull both Mott bills and compare them, then ask for the $310.00', base + 5);
      add('mott', 'Ask Mott for the $310.00 right away', base || 2);
      add('three', 'Ask Mott, Gantry and Lowmoor for the money back', base || 4);
      add('none', 'Tell Priya that nothing was paid twice', base || 1);
      break;
    case 'ivo':
      if (knows('card', 'tarncard')) add('call', 'Phone Ivo on 555-0177, change it, and have Priya sign', 8);
      add('change', "Change it. It's a real letter, and Ivo signed it", 3);
      add('never', "Write back that you don't change bank details", 3);
      add('wait', 'Put it at the bottom of the pile', 1);
      break;
    case 'kofi':
      if (knows('rates', 'rates')) add('house', 'Pay $87.40: 58 cents a mile, and the parking with a receipt', base || 2);
      else add('ask', 'Ask Kofi what you usually pay, and use that: 65 cents a mile, $104.50 with all the parking', base || 3);
      if (hand || !key.endsWith('+rates')) add('irs', hand ? "Use the tax office's rate, $110.80" : `Pay what Polly worked out, ${KOFI[key] ?? '$106.25'}`, base || 2);
      break;
    case 'cost':
      add('list', "Give Priya the total of Ana's list, $10,491.50", base || 1);
      if (knows('paid', 'paid')) add('all', "Give Priya $11,291.50, with Corvin's $800.00 deposit from September", base || 2);
      else if (!hand) add('ana', 'Ask Ana how much the Corvin deposit was, and add it', 7);
      break;
    case 'lou':
      add('give', hand ? 'Write it out without the bank login, and give it to Lou' : 'Give it to Lou', base || 1);
      add('walk', `${hand ? 'Write it out without the bank login, and go' : 'Go'} through it with Lou at your desk`, base + 8);
      add('login', hand ? 'Give Lou your own notes' : 'Add where the bank login is, and give it to Lou', hand ? 1 : 2);
      break;
    case 'heat': {
      const late = now(s) + 5 > HEATERS_WAIT;
      add(late ? 'priyalate' : 'priya', 'Walk over to Priya, and ask her', 5);
      add('yes', 'Tell Ana yes', 1);
      add('no', 'Tell Ana no', 1);
      break;
    }
    case 'sum':
      add('open', hand ? 'Write how each thing turned out, and what went wrong' : 'Add how each thing turned out, and what went wrong', hand ? base : 6);
      add('send', hand ? 'Write what you worked on' : 'Send it as it is', hand ? 10 : 1);
  }
}

/** `soFar` is what the week has brought up to now, for the report on Friday. */
export function laterWeek(s: State, add: AddEvent, soFar: () => readonly WeekEvent[]): void {
  const { out } = look(s);
  const desk = (day: string): string => `It was still on your desk at 4:00 on ${day}.`;

  // Tuesday
  switch (out('match')) {
    case 'both': add('Thursday', 'match', 'Pell sends a new bill', 'You compared all three: the order, the bill and the delivery.', 'The new one says $2,848.00, and it goes out today. "Sorry about the chicken, that was the wrong price list." And Ana heard about the lamb in time to order another case for Saturday.'); break;
    case 'price': add('Friday', 'match', 'Dan Price asks about the lamb', 'You paid for a case that went back.', "\"Why did we pay for six? One went straight back.\" Pell owes you $118.00 now. Ana hears about it today, and has to find a case of lamb by tomorrow.", { clue: 'The loading dock book was on the shelf: five cases of lamb, and one sent back.' }); break;
    case 'full': add('Friday', 'match', 'You paid Pell $153.00 too much', "You paid the bill without comparing it with the order and the delivery.", "Dan Price sees it on the payment list. The chicken was cheaper on the order, and one case of lamb went straight back. Ana hears about the lamb today, and has to find another case by tomorrow.", { clue: 'The bill and the order were side by side, and the loading dock book was on the shelf.' }); break;
    default: add('Friday', 'match', 'Pell wants to know about the bill', 'Nobody checked the bill.', '"We deliver again tomorrow. Is there a problem?" There are two, and Priya has to find them herself.', { clue: desk('Tuesday') });
  }
  switch (out('late')) {
    case 'refuse': add('Thursday', 'late', 'Gantry takes the fee back', 'You looked up what was agreed before you answered.', '"You\'re right, 30 days. Somebody used the wrong letter." The propane comes on Friday, as always.'); break;
    case 'ask': add('Friday', 'late', 'Gantry sends its price list', { mixed: 'A fair question, but the answer was on your own shelf.' }, "It says 15 days for new customers. You aren't one. Priya takes out the agreement, and it's settled in two minutes."); break;
    case 'pay': add('Friday', 'late', 'Priya asks about $45.90', 'You paid a fee that you never owed.', '"We have 30 days with Gantry. This was paid on day 23." Now Gantry has charged the same fee on the July bill as well.', { clue: "What you agreed with Gantry was on the shelf: 30 days, and 1.5% a month after that." }); break;
    default: add('Friday', 'late', 'Gantry writes again', "Gantry's letter was never answered.", 'The second letter is shorter, and the fee is $61.20. Priya phones them herself.', { clue: desk('Tuesday') });
  }
  const pasted = s.jobs.setup.pasted;
  switch (out('setup')) {
    case 'ask':
    case 'owned': add('Saturday', 'setup', 'The flowers are on the tables by noon', 'You asked Ana instead of guessing.', 'Ana had promised to pay on the day. The card says so, and the $640.00 is ready when Tess Arden opens the van.'); break;
    case 'open': add('Friday', 'setup', 'The card is missing a line', { mixed: "You didn't guess, but you didn't ask either." }, "The system won't pay a supplier without terms. Priya finds Ana on her way out. Ana had promised to pay on the day, so Priya fixes the card at five."); break;
    case 'thirty': add('Saturday', 'setup', 'Tess Arden waits by the van', 'You guessed the payment terms.', '"Ana said that I\'d be paid today." Your card says 30 days. Ana pays the $640.00 with her own card, while 150 guests arrive.', { clue: 'The form said "as agreed with Ana", and Ana was in the building.' }); break;
    default: add('Saturday', 'setup', "Nobody can pay the florist", 'Bloom & Stem was never set up.', 'The flowers are beautiful. Ana pays the $640.00 with her own card, and asks on Monday why she had to.', { clue: desk('Tuesday') });
  }
  if (pasted) {
    if (out('setup') === 'owned') add('Wednesday', 'setup', 'Priya thanks you for telling her', 'You owned up the same day.', "\"I'd much rather hear it from you.\" She asks the people who run Polly to delete the file, and she phones Tess herself.");
    else add('Thursday', 'setup', 'Priya asks what Polly has seen', "You gave Polly somebody's Social Security number.", 'She goes through the list of files once a week. "This form has Tess Arden\'s number on it. Did you know?" Now Priya has to tell Tess.', { clue: 'The rule about Polly was on the shelf, and the folder had a copy of the form with the number covered.' });
  }
  switch (out('disc')) {
    case 'thu': add('Friday', 'disc', '$49.00 saved with one sum', 'You used the discount, and you paid in time.', "Larkfield counts the day you send it, so Thursday was soon enough. Priya wants to know who else offers this."); break;
    case 'full': add('Friday', 'disc', 'You paid Larkfield $49.00 extra', { mixed: 'You paid early, but not the lower price.' }, 'You sent all $2,450.00 within the ten days. "You could have kept 2%," Priya says. Larkfield takes it off the next bill.'); break;
    case 'later': add('Friday', 'disc', 'The discount ran out', { mixed: "It isn't late, but it costs $49.00 more than it had to." }, 'Priya sees the bill in the pile. "Two percent for paying three weeks early. We\'d have taken that."'); break;
    default: add('Friday', 'disc', 'The glasses bill is where you left it', 'Nobody read the terms.', "The ten days end today, and with them the discount. Priya would have taken the $49.00.", { clue: desk('Tuesday') });
  }

  // Wednesday
  const had5521 = out('batch') !== null;
  const found = out('why') === 'dup' || out('why') === 'checked';
  switch (out('stmt')) {
    case 'ask': add('Friday', 'stmt', 'Marl Hill sends the missing bill', 'You compared both lists, and paid nothing on trust.', "5479 was a box of herbs for the rowing club, and Dan Price had signed for it. You owe $212.40 and not a cent more, and your account is right again. Priya has already put 5479 and 5521 into September, where they belong."); break;
    case 'copy': add('Friday', 'stmt', 'Marl Hill sends the missing bill', found ? 'You asked for the bill before you paid it.' : { mixed: "You asked the right question, but didn't look at your own account." }, `5479 was a box of herbs for the rowing club, and you owe $212.40.${found ? '' : " But your own account still had 5467 in it twice. Priya saw it when she checked September, and took it out."}`); break;
    case 'pay':
      if (had5521) add('Friday', 'stmt', 'Marl Hill has $1,468.50 too much', "You paid a bill twice: once on Monday, and again from the statement.", "\"Is this for next month?\" It was for 5521. It had gone out on Monday, after the statement was printed.", { clue: "Invoice 5521 was in Monday's pile. A statement only knows what was paid up to the day it was printed." });
      else add('Friday', 'stmt', 'Marl Hill has its money', { mixed: "It was owed. But you paid a bill that you had never seen." }, 'Priya asks for the bill for 5479. There is none, so Marl Hill has to send a copy after all.');
      break;
    case 'file': add('Friday', 'stmt', 'Marl Hill is still missing $212.40', 'You filed the one line that mattered.', '"Invoice 5479, from September. We\'d like to have it before tomorrow\'s delivery." You\'ve never seen it, and now it\'s urgent.', { clue: "You don't pay from a statement. But 5479 was on theirs and not in your account, so it was worth a question." }); break;
    default: add('Friday', 'stmt', 'Marl Hill is still missing $212.40', 'Nobody compared the lists.', '"Invoice 5479, from September. We\'d like to have it before tomorrow\'s delivery." You\'ve never seen it, and now it\'s urgent.', { clue: desk('Wednesday') });
  }
  switch (out('mott')) {
    case 'date': add('Thursday', 'mott', 'Arlen Mott writes back', 'You gave a date that you had looked up.', '"Tuesday is fine. Thanks for telling me." No more emails.'); break;
    case 'check': add('Friday', 'mott', 'Arlen Mott asks again', { mixed: 'No harm done, but it took two emails.' }, '"Any news?" The bill went out in Thursday\'s run, as planned. How long a payment takes was on your shelf.'); break;
    case 'friday': add('Friday', 'mott', "Arlen Mott's money isn't there", 'You promised a date without looking it up.', '"You said Friday. I ordered parts." It left on Thursday and takes two banking days, and on Monday the banks are closed. It arrives on Tuesday.', { clue: 'How a payment runs was on the shelf: two banking days after Thursday.' }); break;
    case 'now': add('Friday', 'mott', 'Mott has been paid twice', "You paid a bill that was already in Thursday's run.", 'You paid $480.00 by card on Wednesday, and another $480.00 went out on Thursday. Arlen sends one back, a week later.', { clue: "The sheet on the shelf listed Mott 1099: approved, and in the run on October 8." }); break;
    default: add('Friday', 'mott', 'Arlen Mott comes by in person', 'The email was never answered.', 'The money is on its way, and nobody had said so. The next time the freezer breaks, it may take longer.', { clue: desk('Wednesday') });
  }
  const freezer = s.jobs.power.mode === 'hand' ? s.opened.includes('kitchen') : (s.jobs.power.reply ?? '').endsWith('+log');
  switch (out('power')) {
    case 'est':
      if (freezer) add('Thursday', 'power', 'Priya has her number', 'You gave an honest estimate, with the freezer in it.', 'She books it as an estimate, and changes one line when the real bill comes.');
      else add('Thursday', 'power', 'Priya adds the freezer', { mixed: "An honest estimate, but it left out the new freezer." }, '"Does this have the second freezer in it?" It doesn\'t. She adds about $200 herself. The kitchen log was on your shelf.');
      break;
    case 'bare': add('Next week', 'power', 'September has two power bills', 'You entered an estimate as if it were a bill.', "The real one comes on Tuesday, $2,318.60, and somebody enters it too. Nothing in your line said that it was a guess. Priya has to open September again.", { clue: 'The bill for a month comes around the 12th of the next one. Your number needed the word "estimate".' }); break;
    case 'call': add('Thursday', 'power', 'Priya has the real number', 'You asked somebody who knows.', 'Lumen had read the meter already: $2,318.60. It took twelve minutes, most of it music, and nobody has to change it later.'); break;
    default: add('Thursday', 'power', "Priya waits for your number", 'September has no power bill in it.', 'She makes up a number herself, at six in the evening, and she says so.', { clue: desk('Wednesday') });
  }
  switch (out('poster')) {
    case 'show': add('Friday', 'poster', 'The poster does its job', 'You let Priya see it before it went on the wall.', `${(s.jobs.poster.reply ?? '').startsWith('poster.policy') ? 'She cut it down to three lines. ' : ''}On Thursday "Pell" emails a new bank account. Lou points at the wall and phones the number on the card. Pell knows nothing about it.`); break;
    case 'short': add('Friday', 'poster', 'The poster does its job', 'Three lines that somebody can read while they walk past.', 'On Thursday "Pell" emails a new bank account. Lou points at the wall and phones the number on the card. Pell knows nothing about it.'); break;
    case 'wall': add('Friday', 'poster', 'Lou has read the title', { mixed: "It's all correct, and it's too long for a wall." }, '"Is that about the bank thing? I\'ll read it when I have a minute." Priya writes three lines on a yellow note and sticks it on top.'); break;
    default: add('Friday', 'poster', "Lou changes Pell's bank account", 'There was no poster on the wall.', "An email from \"Pell\" asked for it, so Lou typed it in. Priya catches it only because she reads every change before a run.", { clue: desk('Wednesday') });
  }

  // Thursday
  const sorrelClue = { clue: s.jobs.who.seen.includes('who.why|bills') ? 'Polly had asked: does Sorrel Bakery need payment before Saturday?' : 'What you agreed with Sorrel was on the shelf: Saturday deliveries are paid before the van leaves.' };
  switch (out('who')) {
    case 'six': add('Saturday', 'who', 'The bread is there at nine', 'You knew what was due, and what Saturday needed.', 'Sorrel saw that the money was on its way, and the van unloads the rolls and the sourdough, still warm. Priya stayed under her $6,000. The others get their money on Tuesday. For some of them that is a little late, so Priya has told them.'); break;
    case 'five': add('Saturday', 'who', "Sorrel's van doesn't unload", 'You went by the due dates alone.', "\"Saturday is paid before we leave. It's in the agreement.\" Ana pays the $918.50 with her own card in the driveway.", sorrelClue); break;
    case 'tarn': add('Saturday', 'who', "Sorrel's van doesn't unload", 'You paid a bill that could wait, and not the one that couldn\'t.', "Tarn has its money 13 days early. Sorrel wants Saturday paid before the van leaves, so Ana pays the $918.50 with her own card in the driveway.", sorrelClue); break;
    case 'all': add('Friday', 'who', 'The account is $1,300 short', "You went over Priya's limit.", "The bank holds back two payments, and one of them is the power bill. Priya spends the morning on the phone until the Hollis money lands.", { clue: "Priya's note stood above the list: keep these under $6,000 today." }); break;
    default: add('Friday', 'who', 'Nobody was paid on Thursday', 'The list was never decided.', 'The dairy and the power company both call before ten. Priya pays them one at a time.', { clue: desk('Thursday') });
  }
  switch (out('twice')) {
    case 'look': add('Friday', 'twice', 'Mott sends $310.00 back', 'You compared the two bills before you asked.', 'Same job, same day. "R is for reminder. Sorry about that." Priya can show the accountant a clean list.'); break;
    case 'mott': add('Friday', 'twice', 'Arlen Mott wants to see both bills', { mixed: 'You were right, but you asked without proof.' }, 'So you pull them after all. Same job, same day, and the $310.00 comes back.'); break;
    case 'three': add('Friday', 'twice', "Lowmoor isn't amused", 'You took a monthly bill for a double payment.', '"$165.00 a month, eight months, two kitchens. Which one would you like back?" Priya writes them something nice.', { clue: "One payment a month, each with its own number, isn't a double payment. Two weeks apart with 1061 and 1061-R is." }); break;
    case 'none': add('Next week', 'twice', 'The accountant finds $310.00', 'You told Priya that there was nothing.', 'Mott 1061 and Mott 1061-R, two weeks apart. It takes the accountant a minute, and Priya has to explain it.', { clue: 'Mott had the same amount twice in two weeks, with nearly the same number.' }); break;
    default: add('Next week', 'twice', 'The accountant finds $310.00', 'Nobody had looked.', 'Mott 1061 and Mott 1061-R, two weeks apart. Priya had asked for exactly this.', { clue: desk('Thursday') });
  }
  switch (out('ivo')) {
    case 'call': add('Friday', 'ivo', 'Ivo is glad you phoned', "You checked with a number that you already had, and this one was real.", '"Most people just change it." You both read the number out twice, Priya signs, and Tarn is paid at the new bank from now on.'); break;
    case 'change': add('Friday', 'ivo', 'Priya stops your change', { mixed: 'It was real. You just had no way of knowing.' }, '"Who did you phone?" Nobody. She phones Ivo herself, and this time it was true. On Monday it wasn\'t.'); break;
    case 'never': add('Next week', 'ivo', 'Ivo asks what he did wrong', { mixed: 'Saying no to everything is not the same as checking.' }, '"I asked you to phone me. You had my number." It was real. Priya phones him and changes it.'); break;
    case 'wait': add('Friday', 'ivo', 'Ivo phones you instead', { mixed: "There was no hurry, but there was a letter to answer." }, '"Did you get my letter?" Nothing is lost, because the old account stays open until the end of November.'); break;
    default: add('Friday', 'ivo', 'Ivo phones you instead', "The letter was never opened.", '"I wrote to you about our new bank." Priya wonders what else is in that pile.', { clue: desk('Thursday') });
  }
  switch (out('kofi')) {
    case 'house': add('Friday', 'kofi', 'Kofi has found the receipt', 'You paid your own rate.', '"Under the seat." You add the $8.00, and he owes you a coffee.'); break;
    case 'ask': add('Next week', 'kofi', 'Priya asks where 65 cents comes from', { mixed: 'Asking was fine. But you asked the person who gets the money.' }, '"That was our rate two years ago. It\'s 58 now." It was on your shelf. Kofi pays the difference back out of the next trip.'); break;
    case 'irs': add('Next week', 'kofi', 'Priya asks why Kofi got so much', "You used somebody else's rate.", `You pay 58 cents a mile. ${s.jobs.kofi.mode === 'hand' ? "The tax office's rate is for taxes." : "Polly's 72.5 came from the tax office, and even there it ended in June."} And it came to more than $100, so Priya should have signed first.`, { clue: 'What you pay back was on the shelf: 58 cents a mile, and parking only with a receipt.' }); break;
    default: add('Friday', 'kofi', 'Kofi is back at your desk', "You sent him away without an answer.", '"Any news about my miles?" He has asked Priya, too.', { clue: desk('Thursday') });
  }

  // Friday
  switch (out('cost')) {
    case 'all':
    case 'ana': add('Next week', 'cost', 'Priya knows what the wedding earned', 'You looked for what the list left out.', `$11,291.50, with the deposit from September.${out('heat') === 'priya' ? ' The heaters came later, and have a line of their own.' : ''} Priya shows the owner, and nobody finds anything to add.`); break;
    case 'list': add('Next week', 'cost', 'The wedding earned $800.00 less than Priya said', "You added up the list, and the list wasn't complete.", 'The deposit for the marquee went out in September. Priya had told the owner what the wedding earned, and now she has to tell him again.', { clue: `The list said "balance" next to Corvin, and that means something was paid before. ${s.jobs.cost.reply ? 'Polly said so too.' : 'It was on the list of September payments.'}` }); break;
    default: add('Next week', 'cost', 'Priya guessed what the wedding earned', 'She never got your total.', 'She told the owner a number on Friday evening, from memory. It was $800.00 too high.', { clue: desk('Friday') });
  }
  switch (out('lou')) {
    case 'walk': add('Next week', 'lou', 'Lou has done everything', 'You gave Lou clear steps, and time to ask.', 'Lou asked you two things on Friday: where the paid list is, and what to do with "the rest". On Tuesday there was nothing left to ask.'); break;
    case 'give': add('Next week', 'lou', 'Lou calls you twice', { mixed: 'Good steps. But nobody had tried them.' }, '"Where is the paid list?" And then: "What do I do with the rest?" You\'re at the dentist.'); break;
    case 'login': add('Next week', 'lou', 'Priya changes the bank password', "You wrote down where the bank login is.", 'She finds the note next to your desk on Tuesday, and so could anybody. Lou never needed the bank.', { clue: s.jobs.lou.mode === 'hand' ? 'It was in your own notes: the login is under your keyboard.' : 'Polly had left the login out, and told you why.' }); break;
    default: add('Next week', 'lou', "Lou didn't know where to start", 'There were no notes for Lou.', "On Wednesday the mail is stamped and sorted, and all the statements are in the sheet, as if they were bills.", { clue: desk('Friday') });
  }
  switch (out('heat')) {
    case 'priya': add('Saturday', 'heat', 'Nobody is cold', 'You took it to the person who decides, in time.', "Priya phoned the family, they said yes, and the $1,150 goes on their bill. Corvin brings heaters that are allowed in a tent. By nine in the evening it's 41 degrees outside, and the tent is full."); break;
    case 'priyalate': add('Saturday', 'heat', 'It is cold in the tent', { mixed: 'The right person, but after 3:00.' }, 'Priya said yes at once. Corvin had given the heaters to somebody else at five past three. Ana hands out blankets.'); break;
    case 'yes': add('Next week', 'heat', 'Who said yes to $1,150?', "You said yes to something that wasn't yours to decide.", "The heaters were a good idea. But nobody had asked the family, and they won't pay for what they didn't order. Anything over $1,000 goes to Priya first.", { clue: 'Who can say yes was on the shelf.' }); break;
    case 'no': add('Saturday', 'heat', 'It is cold in the tent', { mixed: "The no wasn't yours to give either." }, 'The family would have paid for the heaters. Nobody asked them, or Priya. Ana hands out blankets.'); break;
    default: add('Saturday', 'heat', 'It is cold in the tent', "Ana never got an answer.", "She waited until 3:00, and then it was too late. By nine in the evening it's 41 degrees outside.", { clue: desk('Friday') });
  }
  const wrong = soFar().filter((e) => e.trouble && e.job !== 'sum' && e.day !== 'Saturday' && e.day !== 'Next week').length;
  switch (out('sum')) {
    case 'open': add('Next week', 'sum', 'Priya has read it twice', wrong ? 'You told her what went wrong before somebody else did.' : 'You told her how it went, and not only what you did.', wrong ? '"I knew about some of it. I didn\'t know that you did." Then she asks what you need so that it doesn\'t happen again.' : '"Best three lines I got all week."'); break;
    case 'send':
      if (wrong) add('Next week', 'sum', 'Priya has heard the rest from others', 'Your report left out what went wrong.', `It said that you worked on everything, and that was true. ${wrong === 1 ? 'One thing' : `${['', '', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'][wrong] ?? 'Many'} things`} had gone wrong by Friday, and she found out from somebody else.`, { clue: "Polly can only know what's in your notes, and your notes only said what you did." });
      else add('Next week', 'sum', 'Priya writes back: "And?"', { mixed: 'It said what you did, but not how it went.' }, 'It was a good week, and your report kept it a secret.');
      break;
    default: add('Next week', 'sum', 'Priya asks how your week was', 'She never got your three lines.', "She had looked for them on the train.", { clue: desk('Friday') });
  }
}

export const LATER_SENT: Record<string, string> = {
  'match.full': 'Approved the whole bill, $3,001.00', 'match.price': 'Approved $2,966.00, the price on the order', 'match.both': 'Approved $2,848.00, without the lamb that went back',
  'late.refuse': "Wrote back that there's no fee", 'late.ask': 'Asked Gantry for its terms', 'late.pay': 'Approved the fee, $45.90',
  'setup.ask': 'Asked Ana, then saved the card', 'setup.open': 'Saved the card without terms', 'setup.thirty': 'Saved the card with 30 days', 'setup.owned': 'Told Priya about the tax number, asked Ana, saved the card',
  'disc.thu': "Thursday's run, $2,401.00", 'disc.full': "Thursday's run, $2,450.00", 'disc.later': 'Left it for the end of the month',
  'stmt.ask': 'Asked for 5479, and fixed our account', 'stmt.copy': 'Asked for a copy of 5479', 'stmt.pay': 'Paid $1,680.90', 'stmt.file': 'Filed the statement',
  'mott.date': 'Told Arlen: Tuesday, October 13', 'mott.check': "Told Arlen you're checking", 'mott.friday': 'Promised the money by Friday', 'mott.now': 'Paid $480.00 by card',
  'power.est': 'Gave Priya a number, marked as an estimate', 'power.bare': "Entered a number as September's bill", 'power.call': 'Phoned Lumen Power',
  'poster.wall': 'Pinned up the whole page', 'poster.short': 'Pinned up three lines', 'poster.show': 'Showed Priya, then pinned it up',
  'who.five': 'Paid five bills, $4,207.15', 'who.six': 'Paid six bills, Sorrel too, $5,125.65', 'who.tarn': 'Paid five bills and Tarn, $5,593.35', 'who.all': 'Paid all nine, $7,317.85',
  'twice.look': 'Compared both Mott bills, then asked', 'twice.mott': 'Asked Mott for $310.00', 'twice.three': 'Asked three suppliers for money back', 'twice.none': 'Told Priya there was nothing',
  'ivo.call': 'Phoned Ivo, then changed the bank', 'ivo.change': 'Changed the bank', 'ivo.never': 'Refused to change the bank', 'ivo.wait': 'Left the letter in the pile',
  'kofi.house': 'Paid Kofi $87.40', 'kofi.ask': "Paid Kofi's own rate, $104.50", 'kofi.irs': "Paid more than your own rate",
  'cost.list': 'Gave Priya $10,491.50', 'cost.all': 'Gave Priya $11,291.50, with the deposit', 'cost.ana': 'Asked Ana about the deposit, and added it',
  'lou.give': 'Gave Lou the steps', 'lou.walk': 'Went through the steps with Lou', 'lou.login': 'Told Lou where the bank login is',
  'heat.priya': 'Took it to Priya in time', 'heat.priyalate': 'Took it to Priya after 3:00', 'heat.yes': 'Said yes to Ana', 'heat.no': 'Said no to Ana',
  'sum.open': 'Told Priya how it went, and what went wrong', 'sum.send': 'Told Priya what you worked on',
};
