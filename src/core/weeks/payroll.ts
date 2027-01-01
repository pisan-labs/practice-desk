/** The payroll clerk's Wednesday to Monday: every rule has a date. Wages go by the day of the work, and taxes and limits go by the payday. */
import type { Ctx, Result, Week } from '../later';
import { leftOnDesk } from '../words';
import { PAYROLL_FILES } from './payroll-files';

/** Thursday begins at 2:45. Until 3:20, the bank can still take a payment out of the file. */
const BANK_SHUT = 35;
const PHONE = 8;
const inTime = (c: Ctx): boolean => c.now + PHONE <= BANK_SHUT;
/** Every one of Polly's drafts holds what this choice needs, also without the file. By hand, somebody has to read it first. */
const orPolly = (f: string) => (c: Ctx): boolean => !c.hand || c.knows(f);
/** The stores got an answer with a hole where the holiday rule belongs. */
const noRule = (c: Ctx): Result => ({
  day: 'Monday', title: 'The stores ask, "Which rule?"', why: "Polly hadn't seen the holiday rule, so its answer left the important part open.",
  text: `${c.key.startsWith('pahol.short') ? 'Where the pay should be, it says "rate from our policy."' : 'For Abel, it was double "only if our policy says so."'} So each store decided for itself. Now you have to phone all five.`,
  clue: 'The rule for holidays was on the shelf. Polly had only seen the questions.',
});

const allTheSame: Result = { day: 'Monday', title: 'Five stores, and all five are the same', why: 'Everybody got the same clear answer, on the day when they needed it.', text: 'You look at last week. The holiday is in its own column everywhere, and Emeka has 40 hours and no overtime. You had planned an hour for this. It takes five minutes.' };

export const PAYROLL_WEEK: Week = {
  first: {
    date: 'November 10',
    opens: 'The pay file goes to the bank at **4:00**.',
    needs: { hours: ['sheets', 'rules'], slip: ['noor', 'slips', 'plan'] },
    quick: ['owen', 'base'],
    best: [
      ['hours', { files: ['sheets', 'rules'], ask: 'hours.week', out: 'fiona' }],
      ['slip', { files: ['noor', 'slips', 'plan'], ask: 'slip.why', out: 'twelve' }],
      ['raise', { files: ['rates'], ask: 'raise.clear', out: 'ask' }],
      ['base', { files: ['setup'], ask: 'base.where', out: 'look' }],
      ['owen', { files: ['curtis', 'rules'], ask: 'owen.do', out: 'phone' }],
    ],
  },
  files: PAYROLL_FILES,
  days: [
    {
      day: 'Wednesday', date: 'November 11', minutes: 75,
      opens: 'It is a holiday. The banks are closed, and the garden centers are open. So are you.',
      shelf: ['pawfive', 'pacourt', 'pahand'],
      calls: [
        { after: 1, minutes: 10, text: 'The phone. Somebody would like to know if the bank is open today. It isn\'t. They would like to know why you are.' },
        { after: 3, minutes: 9, text: 'A delivery of 300 Christmas trees has come to the wrong door. It is your door.' },
      ],
      tasks: {
        pahol: {
          title: 'How to write down a holiday',
          brief: 'Three stores have asked, and the other two will. Your answer goes out as a text message, and they read it between two customers.',
          byHand: 15, main: 'paholq', plus: ['pahand'], needs: ['paholq', 'pahand'],
          asks: [{ id: 'pahol.short', text: 'Write one short answer that all the stores can use.' }, { id: 'pahol.each', text: 'Answer each question in one line, and then explain the rule.' }],
          choices: [
            { id: 'book', label: 'Add the whole page about holidays from the handbook, so that nobody has to ask again, and send it', min: 3, sent: 'Sent the answer with the whole rule' },
            { id: 'all', label: 'Send it to all five stores now', labelByHand: 'Write a few lines, and send them to all five stores', min: 1, sent: 'Sent the answer to all five stores' },
            { id: 'cut', label: 'Cut it to a few lines, and send them to all five stores', min: 4, hand: false, sent: 'Sent a few lines to all five stores' },
            { id: 'three', label: 'Send each of the three stores the answer to its own question', min: 5, sent: 'Answered the three that had asked' },
            { id: 'fix', label: 'Tell them to write it down as they like. You put it right when the timesheets are in', min: 1, hand: -12, sent: 'Told them to write it down as they like' },
          ],
          comes: {
            cut: (c) => (c.has('pahand') ? allTheSame : noRule(c)),
            all: (c) => (c.hand ? allTheSame : c.has('pahand')
              ? { day: 'Monday', title: 'On a phone, the table falls apart', why: 'It was all correct, and it was made for a page and not for a text message.', text: '"Is it 8 or 16 for Abel?" The numbers are there, but nobody can tell which column they belong to. You write it again, in a few lines, and now all five understand it.', mixed: true }
              : noRule(c)),
            three: (c) => (c.hand || c.has('pahand')
              ? { day: 'Monday', title: 'Two stores have done it another way', why: 'You answered the ones who asked. The others had the same question.', text: 'One has written double hours, and one has written nothing at all. "Nobody told us." It takes two phone calls.', mixed: true }
              : noRule(c)),
            book: (c) => (c.hand || c.has('pahand')
              ? { day: 'Monday', title: 'Route 9 stopped reading after line four', why: 'It was all correct, and too long for somebody who has a minute.', text: '"We thought the rest was about other holidays." Abel has written nothing down. You phone them, and it takes two sentences.', mixed: true }
              : noRule(c)),
            fix: { day: 'Monday', title: '48 hours, 16 hours, and a smiley face', why: 'You left it open, so everybody made up a rule.', text: 'Nobody can tell from the timesheets who really worked on Wednesday. You have to ask all of them, and some don\'t remember.', clue: 'There were three messages, and they had three different ideas. The rule was on the shelf.' },
            none: { day: 'Monday', title: 'Five stores have five rules', why: 'The three messages were never answered.', text: 'The nursery has written eight hours of overtime for Emeka, who was at home that day. You phone one store after the other.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['paholq', 'pahand'], ask: 'pahol.short', out: 'cut' },
        },
        paform: {
          title: 'A tax form with two empty steps',
          brief: 'Tevita is new, and would like you to fill in the rest. The first pay is on November 27.',
          byHand: 12, main: 'pawfour', plus: ['pawfive'], needs: ['pawfour', 'pawfive'],
          asks: [{ id: 'paform.what', text: 'What is missing on this form?' }, { id: 'paform.reply', text: 'Write Tevita a short, friendly answer: what is missing, and where to get help.' }],
          choices: [
            { id: 'two', label: 'Fill in step 2 for Tevita, since the note says that both of them work, and have Tevita sign it', min: 5, sent: 'Filled in step 2 for Tevita' },
            { id: 'later', label: 'Enter it as it is. Tevita can sign it on payday', min: 2, hand: -5, sent: 'Entered the form without a signature' },
            { id: 'single', label: 'Enter Tevita as single for now, as our rule says', min: 2, hand: -5, if: (c) => c.knows('pawfive'), sent: 'Entered Tevita as single' },
            { id: 'back', label: 'Give the form back to Tevita with a short answer, and with the page that helps', min: 3, sent: 'Gave the form back, with a page that helps' },
          ],
          comes: {
            back: (c) => (c.hand || c.has('pawfive')
              ? { day: 'Friday', title: 'The form is back, and it is signed', why: 'You said what was missing, and left the answers to Tevita.', text: 'Tevita did it at the kitchen table last night. "It asked what my wife earns. You couldn\'t have known that." On November 27, the tax will be right from the start.' }
              : { day: 'Friday', title: 'Tevita has checked a box because of you', why: "Polly's answer said which box is the simplest. Tevita took that as your advice.", text: '"You wrote that it is the simplest way." Maybe it is right for the two of them, and maybe not. You send Tevita to the page from the tax office, and that means one more form.', mixed: true }),
            two: { day: 'Later', title: 'Tevita asks who filled in step 2', why: 'You gave tax advice, and it was your answer and not theirs.', text: '"We used the page from the tax office last night, and it says something else for the two of us. Why did you write this?" You have no good answer. They fill in a new form, and you enter it again.', clue: 'The rule on the shelf said, "We never add or change anything on it." Step 2 was for Tevita to answer.' },
            later: { day: 'Friday', title: 'Lorna sends the form back', why: 'A form without a signature doesn\'t count.', text: '"We can\'t use this one. Until we have a good one, it\'s single, with nothing else." Tevita has to start again, and had thought that it was done.', clue: 'Step 5 was empty. Your rule was on the shelf: without a signature, it isn\'t valid.' },
            single: { day: 'Friday', title: 'Tevita has heard nothing', why: 'The rule was right. But Tevita doesn\'t know about it.', text: '"Is my form all right?" You have to explain it after all. Tevita would have paid more tax than necessary, and wouldn\'t have known why.', mixed: true },
            none: { day: 'Friday', title: 'Tevita asks about the form', why: 'Nobody had looked at it.', text: '"You would have told me if something was wrong, right?" Two steps are empty. You would have, yes.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['pawfour', 'pawfive'], ask: 'paform.reply', out: 'back' },
        },
        paorder: {
          title: "A court order for Milo's pay",
          brief: "Milo works in the warehouse, and doesn't know yet that it has come.",
          byHand: 25, main: 'pawrit', plus: ['pacourt'], needs: ['pawrit', 'pacourt'],
          asks: [{ id: 'paorder.how', text: "How much do we take out of Milo's pay for this?" }, { id: 'paorder.steps', text: "How much do we take out of Milo's pay for this, and from which payday on? Show the steps." }],
          choices: [
            { id: 'full', label: 'Take a quarter of the pay after taxes, $346.00, from November 27 on, and tell Milo yourself tomorrow', min: 9, sent: 'Took $346.00 from November 27 on' },
            { id: 'quiet', label: 'Take $136.00 from December 11 on, and tell Milo yourself tomorrow', min: 9, if: (c) => c.knows('pacourt'), sent: 'Took $136.00 from December 11 on, and told Milo alone' },
            { id: 'boss', label: "Take $136.00 from December 11 on, and have Milo's manager hand over the copy in the morning", min: 2, if: (c) => c.knows('pacourt'), sent: "Took $136.00, and sent the copy to Milo's manager" },
            { id: 'early', label: "Take $136.00 from the next payday on, November 27, and tell Milo yourself tomorrow", min: 9, sent: 'Took $136.00 from November 27 on' },
          ],
          comes: {
            quiet: { day: 'Friday', title: 'Milo knows, and nobody else does', why: 'The amount was right, the date was right, and only Milo heard it from you.', text: '"I thought they would take half." You show the sum: $136.00, and the money for the child comes first. Milo will phone the furniture store about the rest. Nobody in the warehouse asks anything.' },
            full: { day: 'Later', title: "Milo can't pay the rent", why: 'You forgot that the child support is part of the quarter.', text: 'On November 27, $556.00 was gone, and not $346.00. "That can\'t be right." It isn\'t. Lorna writes a check, and the furniture store has to send money back.', clue: 'The rule was on the shelf: all orders together 25%, and child support is part of it. And only from the first full pay period on.' },
            boss: { day: 'Friday', title: 'The whole warehouse is being kind to Milo', why: 'You told somebody who didn\'t have to know.', text: 'The manager had meant well, and had told only one person. "Did you need to tell them?" Milo asks. You didn\'t.', clue: 'The rule on the shelf said, "Nobody else hears about it, only Lorna." You were to tell Milo yourself.' },
            early: { day: 'Later', title: 'The money came out two weeks too early', why: 'You started in a pay period that was already running.', text: 'The order came on November 10, and that pay period had begun on November 9. Milo had counted on those $136.00. Lorna pays them back, and the letter to the court is hers, too.', clue: 'The rule was on the shelf: "Start with the first full pay period after the order came." That is November 23.' },
            none: { day: 'Later', title: 'The furniture store\'s lawyer writes to Fenwick', why: 'The order stayed in the pile.', text: 'If a company doesn\'t answer an order like this, it may have to pay the money itself. Lorna reads that sentence to you twice.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['pawrit', 'pacourt'], ask: 'paorder.steps', out: 'quiet' },
        },
        pagate: {
          title: 'Two jackets and a key',
          brief: 'Patrice, who runs the Route 9 store, sounds angry. You have known Rhea for six years.',
          byHand: 9, quick: true, main: 'parhea', needs: ['parhea'],
          asks: [{ id: 'pagate.may', text: 'May we hold the paycheck?' }, { id: 'pagate.reply', text: 'Write Patrice a short answer.' }],
          choices: [
            { id: 'hold', label: 'Hold the paycheck until the key and the jackets are back', min: 1, hand: -7, sent: "Held Rhea's last paycheck" },
            { id: 'ninety', label: 'Pay on time, with the 11 hours, and take off $90 for the jackets', min: 2, hand: -6, sent: 'Took $90 off the last paycheck' },
            { id: 'phone', label: 'Tell Patrice that Rhea gets all of it on November 27, and phone Rhea about the key', min: 12, sent: 'Paid all of it, and phoned Rhea about the key' },
            { id: 'rule', label: 'Send Patrice the rule. Rhea gets all of it on November 27, and the key is a matter for the store', min: 2, hand: -5, sent: 'Sent Patrice the rule' },
          ],
          comes: {
            phone: { day: 'Monday', title: 'The key is on your desk', why: 'You kept the pay and the key apart, and you picked up the phone.', text: '"Oh no, they\'re in my car!" Rhea said on the phone. Everything came back on the last day, washed and folded, with a card for the store. Patrice has read the card, and is a little ashamed.' },
            hold: { day: 'Later', title: 'A letter from the state', why: 'You held back pay that somebody had earned.', text: 'Rhea had brought the key back on the last day, and nobody had told you. Then no money came on November 27. Lorna pays at once, and answers the letter.', clue: 'The rule was under the email: "We never hold it back."' },
            ninety: { day: 'Later', title: 'Rhea asks what the $90 is', why: 'You took something off, and nobody had signed for it.', text: 'The jackets had been back since Saturday. "You could have asked me." Lorna pays the $90, and phones Rhea herself.', clue: 'The rule was under the email: something can be taken off only if the person has signed for it.' },
            rule: { day: 'Monday', title: 'Patrice has written to Rhea', why: 'You were right about the pay. About the key, nobody phoned.', text: 'It wasn\'t a nice message. Rhea brings the jackets and the key to you this morning, and not to the store. "Six years," Rhea says. "One of you could have phoned."', mixed: true },
            none: { day: 'Friday', title: 'Patrice has told Rhea that there is no check', why: 'You never answered, so Patrice decided.', text: 'Rhea phones you, and is very quiet. You say that it will come on November 27, and all of it. It would have been better to say it first.', clue: leftOnDesk('Wednesday') },
          },
          best: { hand: true, out: 'phone' },
        },
      },
    },
    {
      day: 'Thursday', date: 'November 12', minutes: 75,
      opens: '**Tomorrow** is payday. Until **3:20**, the bank can take a payment out of the file, if you phone.',
      shelf: ['passa', 'pavacr'],
      calls: [
        { after: 2, minutes: 12, text: 'The printer for the payslips makes a new noise. Two colleagues come to listen to it with you.' },
        { after: 3, minutes: 10, text: 'A store has sent back a box of blank timesheets. They had asked for flower pots.' },
      ],
      tasks: {
        paodd: {
          title: 'Ten payslips that stand out',
          brief: 'Phone the bank by 3:20 if one is wrong. Lorna is out until 4:00. On Tuesday she gave Idris a card, and said that there would be something extra for 20 years.',
          byHand: 15, main: 'paten', needs: ['paten'],
          asks: [{ id: 'paodd.look', text: 'Is anything odd in this list?' }, { id: 'paodd.each', text: 'Go through the list line by line, and explain each change.' }],
          choices: [
            { id: 'both', label: "Phone the bank, and take out Hanne's payment and Idris's until Lorna is back", min: PHONE + 2, if: inTime, sent: 'Took out Hanne and Idris' },
            { id: 'hanne', label: "Look at Hanne's timesheet, phone the bank, take out the payment, and have a check ready tomorrow", min: PHONE, if: inTime, sent: 'Took out Hanne, and wrote a check' },
            { id: 'warn', label: 'The bank can\'t stop it anymore. Phone Hanne now, and say that two weeks are paid twice', min: PHONE, if: (c) => !inTime(c), sent: 'Phoned Hanne, after the bank had closed the file' },
            { id: 'lorna', label: 'Put the list on Lorna\'s desk, with a note about what looks odd', min: 2, hand: -5, sent: 'Left the list for Lorna' },
            { id: 'next', label: 'Let it go out, and put right what is wrong on the next payday', min: 1, hand: -5, sent: 'Let it go out' },
          ],
          comes: {
            hanne: { day: 'Friday', title: 'Hanne gets a check, and a short story', why: 'You found the one line that was wrong, and there was still time.', text: 'The timesheet says 80 hours, and somebody had typed it in twice. Hanne has the right money on the right day. And Idris shows everybody the payslip with the $500.' },
            both: { day: 'Friday', title: "Idris's $500 isn't there", why: 'You stopped a payment that was right.', text: '"Twenty years," Idris says, and smiles, but isn\'t happy. You write the check while they wait. Hanne\'s check is ready, and that one was right.', clue: 'Lorna had said that there would be something extra for Idris. That was the $500.' },
            warn: { day: 'Friday', title: 'Hanne has left the money alone', why: 'It was too late for the bank, but not for a phone call.', text: 'The money is in the bank this morning, twice. "I won\'t touch it," Hanne had said. So you can still ask the bank to take the payment back, and Hanne gets a new one with the right amount. It takes a letter and a few days.', mixed: true },
            lorna: { day: 'Friday', title: 'Lorna found it at 4:10', why: 'She could have stopped it until 3:20, and she wasn\'t there.', text: 'This morning, Hanne has two weeks of pay too much in the bank. Lorna can still ask the bank to take the payment back, but only for a few days. Hanne gets a letter, and a new payment with the right amount.', clue: 'The bank needed the phone call by 3:20, and Lorna was out until 4:00.' },
            next: { day: 'Friday', title: 'Hanne is rich for a day', why: 'You let a mistake go out that you could have stopped.', text: 'Hanne had thought that it was a present, and has already spent some of it. Two weeks of pay isn\'t a small thing. It comes back in small steps now, until spring.', clue: '160 hours in two weeks is 16 hours on each working day. Until 3:20, one phone call was enough.' },
            none: { day: 'Friday', title: 'Hanne has been paid twice', why: 'Nobody looked at the list before 3:20.', text: 'The same timesheet was in there two times. Hanne has two weeks of pay too much. Now somebody has to ask the bank to take it back, and Hanne needs a letter and a new payment.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['paten'], ask: 'paodd.look', out: 'hanne' },
        },
        pavac: {
          title: 'Will Wes have enough vacation?',
          brief: 'He books his flights tonight, and would like to know it before that.',
          byHand: 15, main: 'pawes', plus: ['pavacr'], needs: ['pawes', 'pavacr'],
          asks: [{ id: 'pavac.yes', text: 'Does he have enough?' }, { id: 'pavac.steps', text: 'How many of these days can he take with pay? Show the steps.' }],
          choices: [
            { id: 'yes', label: 'Tell him yes, and that all of his days are paid', min: 1, hand: -10, sent: 'Told Wes yes' },
            { id: 'minus', label: 'Tell him yes, and let him borrow the missing 9.52 hours from next year', min: 3, if: orPolly('pavacr'), sent: 'Let Wes borrow the missing hours' },
            { id: 'eleven', label: 'Tell him: 11 of the 13 days are paid. December 30 and 31 are not, and his manager has to agree', min: 1, if: orPolly('pavacr'), sent: 'Told Wes: 11 of 13 days' },
            { id: 'wait', label: 'Tell him that nobody can say for sure before December 11, and that he should book late', min: 1, hand: -8, sent: 'Told Wes to wait' },
          ],
          comes: {
            eleven: { day: 'Monday', title: 'Wes flies back on the 29th', why: 'He got the exact days, and he got them before he booked.', text: '"So I work on the 30th and the 31st, and nobody has to do me a favor." He has booked it, and he knows what it costs. He brings you a small cactus.' },
            minus: { day: 'Later', title: 'Lorna takes the hours back', why: 'Nobody can take vacation here before they have earned it.', text: '"If he may, 160 people may." The two days become unpaid after all, and he hears about it in January, when his pay is $392 smaller. "You had said yes."', clue: 'The rule was on the shelf: a vacation day needs hours that you have on that day. "Nothing in advance."' },
            yes: { day: 'Later', title: 'Wes has two days without pay', why: 'The hours were two days short, and you told him yes.', text: 'His pay on January 8 is $392 smaller, right after the holidays. "I had asked you," he says. He had.', clue: 'It was 13 days, and that is 104 hours. With four more paydays, he gets to 94.48.' },
            wait: { day: 'Monday', title: 'The flight costs $210 more today', why: 'He had asked in time, and everything for an answer was there.', text: 'You do the sum together now: 11 of the 13 days. He books the same flight as on Thursday, for another price.', mixed: true },
            none: { day: 'Monday', title: 'Wes has booked without you', why: 'He asked, and he heard nothing.', text: "He took that as a yes. Two of his days won't be paid. Now he knows it, and the flight can't be changed.", clue: leftOnDesk('Thursday') },
          },
          best: { files: ['pawes', 'pavacr'], ask: 'pavac.steps', out: 'eleven' },
        },
        paname: {
          title: "A name that doesn't match",
          brief: 'Itzel was so happy when the new name was on the payslip in September. The W-2 forms are printed in January.',
          byHand: 14, main: 'paitzel', plus: ['passa'], needs: ['paitzel', 'passa'],
          asks: [{ id: 'paname.write', text: 'Write Itzel a short, friendly message about this.' }, { id: 'paname.why', text: "Why doesn't it match, and what should I do now?" }],
          choices: [
            { id: 'keep', label: 'Leave the new name, and tell Itzel to get the card before the W-2 forms are printed', min: 2, sent: 'Left the new name in the system' },
            { id: 'number', label: "Ask the store manager to check Itzel's card, in case somebody typed in the wrong number", min: 5, hand: -6, sent: "Asked the manager to check Itzel's card" },
            { id: 'old', label: 'Go back to Zamora in payroll until the new card is there, and tell Itzel why, and how to get it', min: 3, sent: 'Went back to the old name, and told Itzel why' },
            { id: 'jan', label: 'Make a note to look at it again in January, before the W-2 forms', min: 1, hand: -12, sent: 'Made a note for January' },
          ],
          comes: {
            old: { day: 'Monday', title: 'Itzel has an appointment', why: 'You used the name on the card, and explained it in a kind way.', text: '"I had no idea that it mattered for that!" The card will come in December. The name badge still says Novotny, and it stays that way.' },
            keep: { day: 'Later', title: "Itzel's W-2 comes back", why: 'You waited for a card, and it didn\'t come.', text: 'The season was busy, and Itzel forgot. Now the yearly form has a name that Social Security doesn\'t know. You write a corrected one, and Itzel has to wait with the taxes.', clue: 'The rule was on the shelf: change payroll only when the new card is there. Until then, the old name stays.' },
            number: { day: 'Monday', title: 'Itzel is asked for papers in front of customers', why: 'You sent somebody to check a person, and the reason was in your own system.', text: '"Does somebody think that I\'m not who I am?" It was only the wedding. You drive over, and you apologize.', clue: 'The name had changed on September 21, and Itzel had written that there was no new card yet.' },
            jan: { day: 'Later', title: 'In January, 160 forms are waiting', why: 'You moved a small thing into the busiest week of the year.', text: 'You find the note, and there is still no card. Itzel gets the form with the old name after all, two days late.', mixed: true },
            none: { day: 'Later', title: "Itzel's yearly form has a name that nobody knows", why: 'The message from Social Security stayed where it was.', text: 'The name on the form isn\'t the name on the card. You write a corrected one, in the busiest week of the year.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['paitzel', 'passa'], ask: 'paname.write', out: 'old' },
        },
        paline: {
          title: 'One line on 160 payslips',
          brief: 'The system prints only the first 120 characters, and gives no warning. When timesheets are early, people write their planned hours for the rest, as always.',
          byHand: 9, quick: true, main: 'panews', needs: ['panews'],
          asks: [{ id: 'paline.write', text: 'Write this as a message for the payslips.' }, { id: 'paline.one', text: 'What do people have to do? Write that as one line, 120 characters at most.' }],
          choices: [
            { id: 'note', label: "Put in Lorna's own words, as she wrote them", min: 1, hand: -8, sent: "Printed Lorna's note" },
            { id: 'print', label: 'Print it on all 160', labelByHand: 'Write one line about November 20, and print it on all 160', min: 1, sent: 'Printed one message on all 160' },
            { id: 'board', label: 'Print "Important news on the board, please read," and put up the whole note in the stores', min: 4, hand: 0, sent: 'Sent them all to the board' },
            { id: 'test', label: 'Print one, show it to four people, change it together, and print it again', min: 15, hand: 12, sent: 'Tried it with four people, then printed it' },
          ],
          comes: {
            print: (c) => (c.hand || c.key.startsWith('paline.one')
              ? { day: 'Friday', title: 'Three people wave their payslips at you', why: 'One line, one date, and nothing else.', text: '"The 20th, got it." Owen has written it on the back of his hand.' }
              : { day: 'Friday', title: 'The message stops at "Novemb"', why: 'It was too long for the payslip. Luckily, the date stood at the top.', text: '"Timesheets are due early," it says, and the day, too. Then it breaks off in the middle of a word. "What comes after Novemb?" people ask at the window, all morning.', mixed: true }),
            note: { day: 'Friday', title: 'Everybody was wonderful', why: 'Only the thank-you and the payday fit into 120 characters.', text: 'It ends in the middle of the word Thanksgiving. Nobody knows that the timesheets are due early. Lorna would like to know who read it before it was printed.', clue: 'The system prints only the first 120 characters. The date for the timesheets comes much later.' },
            board: { day: 'Monday', title: 'Nobody has been at the board', why: 'You asked for two steps, and people took none.', text: 'The note looks nice. Two stores have hung it behind a door. Now you phone all five about the timesheets.', mixed: true },
            test: { day: 'Friday', title: 'Four people are proud of one line', why: 'You had tried it out, and it was clear.', text: 'Everybody knows the date. Each of the four says that the best word in it was their idea.' },
            none: { day: 'Friday', title: 'Nothing on 160 payslips', why: 'The message never went in.', text: 'Lorna looks at her own payslip first. Then she looks at you. The stores get a phone call each, and that is five of them.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['panews'], ask: 'paline.one', out: 'print' },
        },
      },
    },
    {
      day: 'Friday', date: 'November 13', minutes: 75,
      opens: '**Payday.** People have their payslips, and they come to your window.',
      shelf: ['paot', 'pabon', 'pairs'],
      calls: [
        { after: 1, minutes: 9, text: 'Somebody asks if you can pay them on Thursdays from now on, because Fridays are so full.' },
        { after: 3, minutes: 9, text: 'Mr. Fenwick comes by on payday, as always, and asks if there is enough money. There is. He is glad every time.' },
      ],
      tasks: {
        patax: {
          title: '"Who has my money?"',
          brief: 'Nine others had overtime, and ask the same. So a copy of your answer to Bogdan goes on the wall in the warehouse.',
          byHand: 15, main: 'pabog', plus: ['paot'], needs: ['pabog', 'paot'],
          asks: [{ id: 'patax.calm', text: 'Write Bogdan a short, friendly answer.' }, { id: 'patax.sum', text: 'Write Bogdan a short, friendly answer, and say how much of this overtime counts.' }],
          choices: [
            { id: 'back', label: 'Add that all the tax on the $300.00 comes back in spring, send it, and hang up the copy', min: 2, sent: 'Promised that all of the tax comes back' },
            { id: 'stop', label: 'Take no more tax out of overtime from the next payday on, and write that on the wall', min: 6, sent: 'Took no more tax out of overtime' },
            { id: 'send', label: 'Send it to Bogdan, and hang up the copy', min: 1, hand: false, sent: 'Hung up a copy of the answer to Bogdan' },
            { id: 'wall', label: 'Send it to Bogdan, and hang up a version with a made-up example', labelByHand: 'Explain it to Bogdan, and hang up a version with a made-up example', min: 4, sent: 'Explained it to Bogdan, and to the wall with a made-up example' },
            { id: 'much', label: 'Add how much Bogdan will save in spring, about $12, send it, and hang up the copy', min: 3, sent: 'Hung up an amount for spring' },
          ],
          comes: {
            wall: (c) => (c.hand || c.has('paot')
              ? { day: 'Monday', title: 'The warehouse has read the wall', why: 'You said what is true, promised nothing, and kept one payslip off the wall.', text: '"The tax office has it, and the half counts in spring." Under your page, somebody has written, "Keep your W-2! Box 12!" Nobody has come to your window about it since.' }
              : { day: 'Monday', title: 'Bogdan has one more question', why: 'What you wrote was true, and it was nobody\'s payslip. Only the place to find the amount was missing.', text: '"And where do I see it in spring?" You look it up together, on the page from the tax office: on the W-2, in box 12. Bogdan writes that under your page on the wall.' }),
            send: { day: 'Monday', title: 'The whole warehouse knows what Bogdan earns', why: 'The answer was right for Bogdan. On the wall, it was a payslip for everybody to read.', text: 'Petra earns 50 cents more, and Cem 75 cents less, and now they both know it. Bogdan has taken the page down. "I asked you, and not all of them."', clue: 'Polly\'s example was Bogdan\'s own pay: $20.00 an hour, 10 hours of overtime, $300.00. And you knew about the wall.' },
            back: { day: 'Later', title: 'Bogdan had counted on more', why: 'You promised something that isn\'t up to you.', text: 'In spring, a few dollars come back, and not all of the tax. "But you wrote that." The page still hangs in the warehouse, and it has your name on it.', clue: 'The page on the shelf said it: only the extra half counts, so $100.00 of the $300.00. And it depends on the whole tax return.' },
            stop: { day: 'Monday', title: 'Lorna turns it on again', why: 'You changed what the law says that we have to take.', text: '"Employers still take it out, the same as before. If not, we pay it." She found it in time. Now there is a second page on the wall, and it says the opposite of the first.', clue: 'The page on the shelf said, "Employers still take tax out of overtime pay, the same as before."' },
            much: { day: 'Later', title: 'For Bogdan it was $10, and for the next person $22', why: 'You named an amount, and you didn\'t know their tax returns.', text: 'Everybody in the warehouse has compared with your $12. Nobody has lost anything, but you have explained it nine times.', mixed: true },
            none: { day: 'Monday', title: 'The warehouse has found an answer', why: 'Nobody heard from you.', text: '"Fenwick keeps it." That was the answer. You have to go there and explain it ten times.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['pabog', 'paot'], ask: 'patax.sum', out: 'wall' },
        },
        pabonus: {
          title: '$200 for each driver',
          brief: 'It goes out today, by check. This morning you heard what Owen really worked in those two weeks.',
          byHand: 20, main: 'padriv', plus: ['pabon'], needs: ['padriv', 'pabon'],
          asks: [{ id: 'pabonus.pay', text: 'What does each driver get?' }, { id: 'pabonus.steps', text: 'Does the bonus change their overtime pay? Show the steps for each driver.' }],
          choices: [
            { id: 'flat', label: 'Pay $200.00 to each of the four, as Curtis promised', min: 2, hand: -14, sent: 'Paid $200.00 each' },
            { id: 'owen', label: 'Pay $200.00 each, plus $6.52 for Rafe, $10.00 for Stellan and $4.55 for Owen', min: 6, if: orPolly('pabon'), sent: 'Paid the extra to Rafe, Stellan and Owen' },
            { id: 'sheet', label: 'Pay $200.00 each, plus $6.52 for Rafe and $10.00 for Stellan', min: 2, if: orPolly('pabon'), sent: 'Paid the extra to Rafe and Stellan' },
            { id: 'dec', label: 'Pay $200.00 each today, and ask Lorna on Monday if there is anything to add', min: 2, hand: -12, sent: 'Paid $200.00 each, and asked Lorna about the rest' },
          ],
          comes: {
            owen: { day: 'Monday', title: 'Lorna finds $4.55, and nods', why: 'You used the hours that were true, and not the ones on the list.', text: '"Most people would have missed that." Owen has bought a coffee with it. He says that it was the best coffee of the year.' },
            sheet: { day: 'Monday', title: 'Owen asks why Rafe got more', why: 'You used a list that was older than what you knew.', text: '"I had four hours of overtime, too." It is $4.55. "But it isn\'t about the $4.55," he says, and you believe him.', clue: "The list was printed on Tuesday morning. On Friday, you had heard that Owen worked 44 hours in the first week." },
            flat: { day: 'Later', title: 'Lorna finds it in the yearly check', why: 'A promised bonus counts for the overtime, too.', text: 'It is $21.07 for three people. But the same rule holds for every bonus since January, and for all 160. She starts with the letter A.', clue: 'The rule was on the shelf: a bonus that was promised for good work is part of the pay.' },
            dec: { day: 'Monday', title: 'Lorna sends you your own rule', why: 'It was honest to ask, and the answer was on your shelf.', text: 'You do the sum now: $6.52, $10.00 and $4.55. Three more checks go out, and three drivers ask what this one is for.', mixed: true },
            none: { day: 'Monday', title: 'Curtis asks where the checks are', why: 'The bonus never went out.', text: '"I had promised it to them for payday." He had told them in the morning, with a little speech.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['padriv', 'pabon'], ask: 'pabonus.steps', out: 'owen' },
        },
        pawait: {
          title: 'Tevita is at the window',
          brief: '"Everybody else was paid today. Did I do something wrong?" Tevita has $31 left. Lorna is next door until 4:00.',
          byHand: 10, quick: true, main: 'patev', needs: ['patev'],
          asks: [{ id: 'pawait.why', text: 'Why was Tevita not paid today?' }, { id: 'pawait.note', text: 'Write three friendly lines for Tevita about when we pay.' }],
          choices: [
            { id: 'sheet', label: 'Give Tevita a sheet with all the paydays, and say that the first one is November 27', min: 2, hand: -7, sent: 'Gave Tevita a sheet with the paydays' },
            { id: 'monday', label: 'Say that it was a mistake, and that the money for this week will be there on Monday', min: 1, hand: -8, sent: 'Promised Tevita the money for Monday' },
            { id: 'manager', label: "Send Tevita to the manager at Lake Street, who should have explained this on the first day", min: 1, hand: -8, sent: "Sent Tevita to the manager" },
            { id: 'sit', label: 'Get a chair for Tevita, explain the two weeks, and go to Lorna together about an advance', min: 15, hand: 2, sent: 'Explained it, and got an advance' },
          ],
          comes: {
            sit: (c) => ({ day: 'Monday', title: 'Tevita is at work, with a sandwich', why: 'You answered the question, and you heard the other one behind it.', text: `Nothing was wrong. Lorna signed a check for $300.00, and wrote down that it comes off on November 27. ${c.out('paform') === 'back' ? '"First the form, and now this," Tevita says. "My wife says that I should stay here."' : '"My wife says that I should stay here," Tevita says.'}` }),
            sheet: { day: 'Monday', title: 'Tevita has walked to work', why: 'The date was right, and it was two weeks away.', text: 'It is four miles, and there was no money for the bus. Somebody in the store lent Tevita $50. You hear about the advance rule from Lorna, who had thought that you knew.', clue: 'Tevita had $31 left. The sheet in the folder said that an advance is possible on the same day.' },
            monday: { day: 'Monday', title: 'There is no money on Monday', why: 'You promised a day without looking it up.', text: '"I told the landlord that it comes today." That week is paid on November 27, as for everybody. You go to Lorna together now, three days late.', clue: 'November 9 to 22 is paid on November 27. It was on the sheet in the folder.' },
            manager: { day: 'Monday', title: 'The manager sent Tevita back to you', why: 'Nobody took the question, so Tevita carried it around.', text: 'And it was ten past four by then, and your window was closed. "It\'s all right," says Tevita, who borrowed $40 from a cousin.', clue: 'You had everything on your desk: the dates, and the rule for an advance. Lorna was next door.' },
            none: { day: 'Monday', title: 'Tevita stood there until 4:00', why: 'Nobody had time for the one person at the window.', text: 'Somebody from the nursery has lent Tevita $50, and has told everybody how that came about.', clue: leftOnDesk('Friday') },
          },
          best: { hand: true, out: 'sit' },
        },
        pasave: {
          title: 'The most that Constance may save',
          brief: 'Constance turns 50 next June, and has already ordered the boat for the party. You set up the amount today.',
          byHand: 12, main: 'pacons', plus: ['pairs'], needs: ['pacons', 'pairs'],
          asks: [{ id: 'pasave.each', text: 'How much is that each payday?' }, { id: 'pasave.both', text: 'Answer both questions, and show the steps.' }],
          choices: [
            { id: 'most', label: 'Set up $1,307.69 for each of the 26 paydays, beginning on January 8', min: 2, if: (c) => c.knows('pairs'), sent: 'Set up $1,307.69 from January 8 on' },
            { id: 'june', label: 'Set up $980.76 from January 8 on, and a higher amount from the birthday in June', min: 5, if: (c) => c.knows('pairs'), sent: 'Set up $980.76, and more from June on' },
            { id: 'plain', label: 'Set up $980.76 for each of the 26 paydays, beginning on January 8', min: 2, if: (c) => c.knows('pairs'), sent: 'Set up $980.76 from January 8 on' },
            { id: 'this', label: "Set up $942.30 for each of the 26 paydays, and look at it again in spring", min: 2, sent: "Set up $942.30, with this year's limit" },
            { id: 'second', label: 'Begin on January 22, and split the most for the year over those 25 paydays', min: 2, sent: 'Left out January 8' },
          ],
          comes: {
            most: { day: 'Later', title: 'Constance saves $33,999.94', why: 'You knew about the birthday, and the rule looks at the end of the year.', text: '"And I thought that I had to wait for June." Six cents are missing for the limit. Constance says that Fenwick may keep them.' },
            plain: { day: 'Later', title: 'Constance asks about the other $8,500', why: 'You used the limit for people under 50, and you knew about the birthday.', text: 'The bank had sent a letter: whoever is 50 at the end of the year may put in more. Now it is April, and the rest has to fit into fewer paydays.', clue: 'You knew about June. The news said, "50 or older at the end of 2027."' },
            june: { day: 'Later', title: 'The second half of the year is tight', why: 'It adds up in the end, but it didn\'t have to wait for June.', text: 'The rule looks at December 31, and not at the birthday. Constance had asked for the same amount each payday. Now it is small until June, and very big after that.', mixed: true },
            this: { day: 'Later', title: 'Nobody remembered to change it', why: "You used this year's number, and next year's had come out yesterday.", text: 'In December, Constance finds that $1,000 more would have been possible, and $8,500 on top of that. The year is over, and so is the chance.', clue: 'The new number was on the shelf: $25,500 in 2027. It was one day old.' },
            second: { day: 'Later', title: 'Constance asks about January 8', why: 'You went by the days of the work. This limit goes by the payday.', text: '"Nothing was taken out on January 8. Wasn\'t that the first one?" It was. December\'s work is paid in January, so it counts for 2027. You set up everything again.', clue: 'The news on the shelf said, "The payday decides which year it is, and not the days that somebody worked."' },
            none: { day: 'Later', title: 'Constance has saved nothing in January', why: 'The amount was never set up.', text: 'The limit is the same, and two paydays are gone. So each of the others has to be bigger. Constance writes you a very short email.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['pacons', 'pairs'], ask: 'pasave.both', out: 'most' },
        },
      },
    },
    {
      day: 'Monday', date: 'November 16', minutes: 80,
      opens: 'Payday is over. **January** is next, and Lorna wants to set it up this week.',
      shelf: ['pastate', 'padates', 'paown', 'pataken'],
      calls: [
        { after: 1, minutes: 9, text: 'Somebody has found a payslip in a flower pot. It is from 2019. You talk about 2019 for a while.' },
        { after: 3, minutes: 8, text: 'The calculator is back from Lorna. It now has a label with your name on it, in her handwriting.' },
      ],
      tasks: {
        palow: {
          title: 'The new lowest pay from January',
          brief: 'Lorna would like to enter the raises tonight, and then she won\'t look at them again until spring.',
          byHand: 18, main: 'paunder', plus: ['pastate'], needs: ['paunder', 'pastate'],
          asks: [{ id: 'palow.who', text: 'Who needs a raise, and to how much?' }, { id: 'palow.when', text: 'Who needs a raise, to how much, and from which day on? One line for each person.' }],
          choices: [
            { id: 'title', label: 'Give Lorna the list: everybody who is still here in January goes up to $15.50, from January 1', min: 1, if: (c) => !c.knows('pastate'), sent: 'Everybody to $15.50, from January 1' },
            { id: 'list', label: 'Give Lorna the list: Bram, Lupe and Ozan to $15.00, and Nia to $12.75, from January 1', min: 1, if: (c) => c.knows('pastate'), sent: 'Three to $15.00 and Nia to $12.75, from January 1' },
            { id: 'four', label: 'Give Lorna the list: Bram, Lupe, Nia and Ozan to $15.00, from January 1', min: 2, if: (c) => c.knows('pastate'), sent: 'Four people to $15.00, from January 1' },
            { id: 'fourth', label: 'Give Lorna the list, with January 4 for everybody, when the next pay period begins', min: 2, sent: 'All of them from January 4 on' },
            { id: 'dec', label: 'Give Lorna the list: four people to $15.00, but from December 21 on, when the pay period begins', min: 4, if: (c) => c.knows('pastate'), sent: 'Four people to $15.00, from December 21' },
          ],
          comes: {
            four: { day: 'Later', title: 'Nia works on January 2, and gets $15.00', why: 'Wages go by the day of the work, and Nia turned 18 on the first of them.', text: 'The pay of January 8 has two rates in it, and both are right. Nia has hung the payslip on the fridge, next to a birthday picture.' },
            title: { day: 'Later', title: 'Lorna asks where the $15.50 comes from', why: 'It was only the title of her list, and not the new lowest pay.', text: '"I only wanted to see who is close to the new one." The state says $15.00. Lorna had already told two of the stores, and now she has to phone them again.', clue: 'The notice from the state was on the shelf: $15.00 an hour from January 1.' },
            list: { day: 'Later', title: 'Nia has read the notice on the wall', why: 'On January 1, two things changed: the lowest pay, and how old Nia is.', text: '"It says $12.75 for 16 and 17. I\'m 18." Nia has been 18 since the first hour of the year. Lorna adds $2.25 for every hour, and asks you who made the list.', clue: 'The list said it: born January 1, 2009. So Nia is 18 from the first day of the new rate.' },
            fourth: { day: 'Later', title: 'Three days are missing', why: 'The law counts from January 1, and not from a day that is easier for you.', text: 'The stores were open on January 2 and 3, and for four people the old rate was too low. It is only a few dollars. Lorna has to pay them in a payment of their own, and to write to all four.', clue: 'The notice was on the shelf: "It counts for every hour that is worked from that day on."' },
            dec: { day: 'Later', title: 'Mr. Fenwick asks about December', why: 'You paid more than you had to, and nobody had decided that.', text: 'Four people got the new rate 11 days early. They were happy. Mr. Fenwick would have liked to give it to them himself, or at least to know about it.', mixed: true },
            none: { day: 'Later', title: 'Lorna makes the list herself', why: 'She had asked for it, and it never came.', text: 'She did it on a Sunday in January, in a hurry. Nia got $12.75, and had to ask for the rest.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['paunder', 'pastate'], ask: 'palow.when', out: 'four' },
        },
        paall: {
          title: 'Curtis wants to see what everybody earns',
          brief: 'He means well, and would like to have it before he talks with Owen tomorrow.',
          byHand: 14, main: 'pacurt', plus: ['paown'], needs: ['pacurt', 'paown'],
          asks: [{ id: 'paall.jobs', text: 'Make a short table by job, without the names.' }, { id: 'paall.reply', text: 'Write Curtis a short answer, with what he may see.' }],
          choices: [
            { id: 'jobs', label: 'Add the jobs that are missing, without any names, and send it', labelByHand: 'Send him a table of all the jobs, without any names, as he asked', min: 4, sent: 'Sent a table of all the jobs, without names' },
            { id: 'no', label: 'Write back that pay is private, and that you can\'t send him anything', min: 1, hand: -9, sent: 'Told Curtis that pay is private' },
            { id: 'own', label: 'Send him his four drivers and the average of the warehouse, and tell Lorna about Owen', min: 2, if: orPolly('paown'), sent: 'Sent Curtis what he may see, and told Lorna' },
            { id: 'show', label: 'Let him look at the list on your screen for a minute, and send nothing', min: 4, hand: -8, sent: 'Let Curtis look at the list' },
          ],
          comes: {
            own: { day: 'Later', title: 'Owen gets a raise', why: 'Curtis got what he needed, and nobody else\'s pay.', text: 'His drivers are at $21.81, and the warehouse is at $20.15. "So they aren\'t behind. But Owen is the second lowest of the four." Lorna talked with both of them, and Owen has 75 cents more.' },
            jobs: { day: 'Later', title: 'Agnes asks who has talked', why: 'A table without names still names somebody, if there is only one.', text: '"Curtis says that the mechanic gets $31.00. I am the mechanic." You had taken out the name, and left in the person.', clue: (c) => `There is only one mechanic, and only one buyer. ${c.hand ? 'The rule on the shelf said, at least five people.' : 'Polly had left them out for that reason.'}` },
            no: { day: 'Later', title: 'Curtis asks Lorna instead', why: 'You protected too much. Part of it was his to see.', text: 'A manager may see the pay of his own team. She sends him the four lines, and asks why he had to come to her for that. Owen has waited a week longer.', mixed: true },
            show: { day: 'Later', title: 'Curtis knows eleven numbers by heart', why: 'He saw it all, and it doesn\'t matter on which screen.', text: 'He didn\'t want to tell anybody. Then Felix complained about money at lunch, and Curtis said, "With $29.50?" Now it is very quiet at that table.', clue: 'The rule on the shelf said that a manager may see their own team, and nobody else\'s.' },
            none: { day: 'Later', title: 'Curtis has asked everybody himself', why: 'He never got an answer from you.', text: 'People may talk about their own pay, and they did. Some of the numbers he heard were even true. Owen is still waiting.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['pacurt', 'paown'], ask: 'paall.reply', out: 'own' },
        },
        paback: {
          title: 'Dolores was paid too much',
          brief: 'It was a typing mistake in September, and it was yours. The system has the right rate now. Dolores doesn\'t know anything yet.',
          byHand: 22, main: 'padol', plus: ['pataken'], needs: ['padol', 'pataken'],
          asks: [{ id: 'paback.letter', text: 'Write Dolores a letter about this.' }, { id: 'paback.plan', text: 'Write Dolores a short, kind letter: what happened, and when we take back how much.' }],
          choices: [
            { id: 'once', label: 'Send a kind letter, and take all $300.00 on November 27', min: 2, sent: 'Took all $300.00 on November 27' },
            { id: 'talk', label: 'Phone Dolores first, then send the letter: $150.00 on December 11, and $150.00 on December 24', min: 12, if: (c) => c.knows('pataken'), sent: 'Phoned Dolores, then sent the letter' },
            { id: 'mail', label: 'Send the letter today, by mail: $150.00 on December 11, and $150.00 on December 24', min: 2, if: (c) => c.knows('pataken'), sent: 'Sent the letter by mail' },
            { id: 'plan', label: "Send Polly's letter as it is, with the small steps in it", min: 1, hand: false, if: (c) => !c.has('pataken'), sent: "Sent the letter with Polly's plan" },
            { id: 'gift', label: "Let Dolores keep it, since the mistake was yours", min: 1, hand: -19, sent: 'Let Dolores keep it, and told nobody' },
          ],
          comes: {
            talk: { day: 'Later', title: 'Dolores had wondered about it', why: 'You said it yourself, and then you put the dates in writing.', text: '"I thought it was a raise." There was a pause, and then a laugh. By Christmas Eve it is all done. Dolores sends a card, and there is a dollar in it. "From September."' },
            mail: { day: 'Later', title: 'Dolores has read the letter at the mailbox', why: 'The letter was right, and it came without a warning.', text: 'Dolores had read up to "$300.00," and then had called a sister. "I need that for Christmas!" You explain on the phone that it comes in two parts. It would have been easier to phone first.', mixed: true },
            plan: (c) => ({
              day: 'Later', title: 'Dolores gets a second letter', why: 'The plan was an idea of Polly\'s, and nobody had compared it with the rule.',
              text: c.key.startsWith('paback.letter') ? 'Five steps of $60.00 would have gone on into January. "After New Year, this becomes complicated," Lorna says. She writes a new plan, and Dolores has to read all of it again.' : 'The first $100.00 would have come out on November 27. "That is too early. They need a full pay period first," Lorna says. She writes a new plan, and Dolores has to read all of it again.',
              clue: `The rule was on the shelf. And Polly had said it: "${c.key.startsWith('paback.letter') ? 'The repayment plan is my suggestion.' : 'the plan in this letter is my suggestion'}"`,
            }),
            once: { day: 'Later', title: "Dolores can't pay for the shopping", why: 'You took too much at once, and too early.', text: '$300.00 is a quarter of that pay, and 15% is the limit. Lorna puts it back the same day. "And the letter has to come a full pay period before."', clue: 'The limits were on the shelf: 15% of a payday, which is $183.60. And a full pay period after the letter.' },
            gift: { day: 'Later', title: 'Lorna finds $300.00 in December', why: 'It wasn\'t your money to give away.', text: '"Why didn\'t you tell me?" She may decide to let it go, and she might have. Now there are two weeks left in the year, and a letter that should have gone out in November.', clue: 'The rule was on the shelf: "Only Lorna can decide that somebody may keep it."' },
            none: { day: 'Later', title: 'Dolores asks about it herself', why: 'You had found the mistake, and you said nothing.', text: '"My pay is smaller since November. Did I do something wrong?" Now you have to explain two things, and it is almost Christmas.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['padol', 'pataken'], ask: 'paback.plan', out: 'talk' },
        },
        payear: {
          title: 'The page for the end of the year',
          brief: 'All five stores hang it on the wall, and 160 people go by it until January.',
          byHand: 20, main: 'palast', plus: ['padates'], needs: ['palast', 'padates'],
          asks: [{ id: 'payear.new', text: "Make this year's page from this, for 2026." }, { id: 'payear.check', text: "Make this year's page from this, for 2026. Then tell me which dates I should check." }],
          choices: [
            { id: 'ask', label: 'Ask Lorna one question, put her answer on the page, and send it to all five stores', min: 6, if: (c) => c.knows('padates'), sent: 'Asked Lorna, and sent the page with her answer' },
            { id: 'send', label: 'Send the page to all five stores today, while there is still room on the walls', min: 1, sent: 'Sent the page as it was' },
            { id: 'old', label: "Change only the year on last year's five copies, by hand. They know it, and the days are nearly the same", min: 8, hand: -12, sent: "Sent last year's page with a new year" },
            { id: 'lorna', label: "Put it on Lorna's desk. She can change what she likes, and send it out herself", min: 2, sent: 'Left the page for Lorna' },
          ],
          comes: {
            ask: { day: 'Later', title: 'At Christmas, nobody phones', why: 'The day for the timesheets was missing, and you asked the only person who knew it.', text: '"Sunday, December 20, when the stores close," Lorna had said. "Then nobody has to guess their hours for the weekend." All five were on time, and the money came on the 24th. She puts the page into a folder. "For next year."' },
            send: (c) => ({ day: 'Later', title: 'Three stores are late for Christmas', why: `Lorna needed the timesheets earlier, and the page ${c.hand ? 'didn\'t say when' : c.has('padates') ? 'had a gap where the day belongs' : 'still said Monday'}.`, text: 'She had meant Sunday evening, December 20. On Monday morning, two stores have sent theirs. You drive to the other three in the snow. The money is there on the 24th, and you are very tired.', clue: 'On the sheet with our paydays, Lorna had written that she needs them earlier. She hadn\'t written which day.' }),
            old: { day: 'Later', title: 'Somebody waits for money on December 26', why: 'Every date on a calendar moves, and the paydays move in their own way.', text: 'December 26 is a Saturday this year, and the payday was on the 24th. "But it is on the wall!" It is, in all five stores.', clue: "The dates on last year's page were for last year. The sheet with our paydays was on the shelf." },
            lorna: { day: 'Later', title: 'The page came on December 16', why: 'The paydays were right, and the page had been on a full desk for a month.', text: 'Lorna had put in the day for the timesheets herself: Sunday, December 20. That left four days. Two stores had planned it another way, and you do their timesheets with them on the phone.', mixed: true },
            none: { day: 'Later', title: "Last year's page is still on the wall", why: 'The new one was never made.', text: 'Somebody has changed 2025 to 2026 with a pen. For five weeks, 160 people read it every day.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['palast', 'padates'], ask: 'payear.check', out: 'ask' },
        },
      },
    },
  ],
};
