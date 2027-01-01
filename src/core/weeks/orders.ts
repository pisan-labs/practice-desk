/** The order clerk's Friday to Wednesday, until somebody else sits at the desk: how many is it, of what, and since when? */
import type { Ctx, Week } from '../later';
import { leftOnDesk } from '../words';
import { ORDERS_FILES } from './orders-files';

/** Friday and Wednesday begin at 2:50. At 3:30 the trash is collected, or the pallet is wrapped. */
const HALF_PAST_THREE = 40;
const PHOTOS = 6;
const EIGHT = 7;
const LOOK = 8;
/** The reply that lets the holders arrive at the customer on the day when they only reach the warehouse. */
const ARRIVE = 'orwhere.reply|orfenn+orirl';
const inTime = (c: Ctx, minutes: number): boolean => c.now + minutes <= HALF_PAST_THREE;

export const ORDERS_WEEK: Week = {
  first: {
    date: 'November 5',
    opens: 'The truck is loaded at **4:00**.',
    needs: { orders: ['mails', 'packs', 'past'] },
    best: [
      ['orders', { files: ['mails', 'packs', 'past'], ask: 'orders.ask', out: 'enter' }],
      ['count', { files: ['sanitizer'], ask: 'count.list', out: 'slip' }],
      ['low', { files: ['stock'], ask: 'low.wrong', out: 'check' }],
      ['swap', { files: ['gloves', 'customers'], ask: 'swap.before', out: 'call' }],
      ['web', { files: ['ten'], ask: 'web.keep', out: 'text' }],
    ],
  },
  files: ORDERS_FILES,
  days: [
    {
      day: 'Friday', date: 'November 6', minutes: 70,
      opens: 'Emre has found broken bottles. The trash is collected at **3:30**.',
      shelf: ['orterms', 'orold'],
      calls: [
        { after: 1, minutes: 9, text: 'The phone. The school with the 40 mops asks which end is the front.' },
        { after: 3, minutes: 7, text: 'Somebody at the door wants to buy one glove. Only the left one.' },
      ],
      tasks: {
        orbroke: {
          title: 'Broken bottles in a box that looked fine',
          brief: 'Emre has just carried the two wet boxes out to the trash. It is collected at 3:30.',
          byHand: 15, main: 'ordam', plus: ['orterms'], needs: ['ordam', 'orterms'],
          asks: [{ id: 'orbroke.claim', text: 'Write to Aldous Cleaners about this.' }, { id: 'orbroke.todo', text: 'Write a short claim to Aldous Cleaners, and list what I still have to do.' }],
          choices: [
            { id: 'now', label: (c) => (c.has('orterms') ? 'Take out the line about the photos, and send it now. They can ask for them' : 'Fill in the date, and send it now. They can ask if they need photos'), labelByHand: 'Write it from the note, and send it now. They can ask if they need photos', min: 2, sent: 'Claimed five bottles, without photos' },
            { id: 'photos', label: 'Get the boxes back, take the photos, and send it with them', min: PHOTOS, hand: PHOTOS, if: (c) => inTime(c, c.hand ? 15 + PHOTOS : PHOTOS), sent: 'Claimed five bottles, with photos' },
            { id: 'late', label: 'Send it with photos of the bottles, and say that the boxes are gone', min: 5, hand: 5, if: (c) => !inTime(c, c.hand ? 15 + PHOTOS : PHOTOS), sent: 'Claimed five bottles, without the boxes' },
            { id: 'eight', label: 'Get the boxes back, take the photos, and claim all eight bottles that were in them', min: EIGHT, hand: EIGHT, if: (c) => inTime(c, c.hand ? 15 + EIGHT : EIGHT), sent: 'Claimed eight bottles' },
            { id: 'send', label: 'Fill in the date, and send it. It has the item, the number and the price', min: 1, hand: false, if: (c) => c.has('orterms'), sent: 'Sent the claim as Polly wrote it' },
          ],
          comes: {
            photos: { day: 'Tuesday', title: 'Aldous pays for all five bottles', why: 'You made the claim true before you sent it.', text: '$57.50, and a polite letter. "Most people only remember the photos after the trash is gone." Emre has drawn a camera on the wall next to the door.' },
            now: { day: 'Tuesday', title: 'Aldous asks for the photos', why: 'The claim was right, but the boxes went out with the trash.', text: '"Please send the photos of the boxes and the label." There are five cracked bottles, and nothing else. Aldous pays nothing.', clue: 'The terms on the shelf asked for photos of the bottles, the boxes and the label, and said to keep everything.' },
            late: { day: 'Tuesday', title: 'Aldous pays half', why: 'The bottles were there, but the boxes were gone.', text: '"Without the boxes, we can\'t see what happened." They pay $28.75, because you have always been a good customer.', mixed: true },
            eight: { day: 'Tuesday', title: 'Aldous counts five', why: 'You asked for three bottles that weren\'t broken.', text: '"You want money for eight, and your photos show five." Now somebody from Aldous wants to see everything first. The $57.50 has to wait, too.', clue: 'Emre had counted five, and the terms say, "We pay for what is broken."' },
            send: { day: 'Tuesday', title: "Aldous can't find the photos", why: 'The claim said that photos were attached, and there were none.', text: '"You also write that you are keeping everything. Can we come and see the boxes?" They went out with the trash on Friday. Aldous pays nothing.', clue: "The letter said that photos were attached. Under it, Polly had said that Emre's note doesn't mention any." },
            none: { day: 'Tuesday', title: 'Five bottles that nobody pays for', why: 'Nobody wrote to Aldous, and the boxes went out with the trash.', text: 'The delivery was on November 2, and the five working days ended on Monday. Dominic puts $57.50 under "other."', clue: leftOnDesk('Friday') },
          },
          best: { files: ['ordam', 'orterms'], ask: 'orbroke.todo', out: 'photos' },
        },
        orbuy: {
          title: 'How much to order for the winter',
          brief: "\"On hand\" is what will still be there on December 1. Dominic has already taken off what you'll sell until then. Brandvold wants the order today.",
          byHand: 15, main: 'orwant', needs: ['orwant'],
          asks: [{ id: 'orbuy.much', text: 'How much do I have to order of each?' }, { id: 'orbuy.cases', text: 'How many cases do I have to order of each? Show the sums.' }],
          choices: [
            { id: 'extra', label: 'Add one more case of each for what you sell until December, and send it', min: 4, sent: 'Ordered one more case of each' },
            { id: 'down', label: 'Order 8 cases of ice melt, so that nothing is left over, and send it', min: 2, sent: 'Ordered 8 cases of ice melt' },
            { id: 'send', label: 'Put the number of cases for each on the order form, and send it', min: 1, sent: 'Ordered for the winter, by the list' },
            { id: 'half', label: 'Order half of it now, and the other half in two weeks, when you know how November went', min: 4, sent: 'Ordered half of it' },
          ],
          comes: {
            send: { day: 'Wednesday', title: 'The winter order is confirmed', why: 'The list had everything in it, and you knew that November was already counted.', text: '14 cases of tissues, 5 of lotion, 9 of ice melt and 1 of signs. Dominic walks along the shelf and measures it with his arms. "That fits. Do it like that every year."' },
            extra: { day: 'Wednesday', title: 'Four more cases, and no more shelf', why: 'You counted November twice.', text: 'The tissues are in the hallway, and the ice melt is in front of the soap. Brandvold takes nothing back. "I had taken November off already," Dominic says.', clue: "The task had said it: Dominic has already taken off what you'll sell until December 1." },
            down: { day: 'Later', title: 'The ice melt is gone before the ice', why: 'Dominic had asked for at least 100 bags, and 8 cases leave you with 95.', text: 'A school wants the last ten bags, and there are five. Dominic looks at his own list. "At least, it says."', clue: 'The list said "at least this many." And 15 bags and 8 cases of 10 make 95.' },
            half: { day: 'Later', title: 'Everybody wants ice melt now', why: 'Your sums were right, and then you only used half of them.', text: 'It snows in the middle of November, and Brandvold has no ice melt until January. Tissues, lotion and signs come in time. Dominic shares out what there is.', mixed: true },
            none: { day: 'Later', title: 'December 1, and four empty places', why: 'The winter list was never ordered.', text: 'Dominic drives to a store and buys ice melt like everybody else, for twice the price.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['orwant'], ask: 'orbuy.cases', out: 'send' },
        },
        orprice: {
          title: '"Good news: two of our prices go down!"',
          brief: 'Tolman Paper has sent a new price list. On Monday, Dominic tells your customers what has changed.',
          byHand: 20, main: 'ornew', plus: ['orold'], needs: ['ornew', 'orold'],
          asks: [{ id: 'orprice.up', text: 'Which prices went up?' }, { id: 'orprice.each', text: 'Compare the old and the new list by the price per piece. What went up, and by how much?' }],
          choices: [
            { id: 'enter', label: "Enter Tolman's new prices, and tell Dominic which two are lower now", min: 3, sent: 'Told Dominic that two prices are lower' },
            { id: 'stock', label: 'Order enough paper towels for three months today, at the old price', min: 4, hand: -6, if: (c) => c.knows('orold'), sent: 'Ordered three months of paper towels' },
            { id: 'tell', label: 'Give Dominic the old and the new price per piece, and what is in a case now', min: 2, if: (c) => c.knows('orold'), sent: 'Told Dominic about the smaller packs' },
            { id: 'both', label: 'Put both lists on his desk, with a note that there are new prices', min: 1, hand: -18, sent: 'Put both lists on his desk' },
            { id: 'ask', label: 'Write to Tolman, and ask which two prices go down', min: 2, hand: -16, if: (c) => !c.knows('orold'), sent: 'Asked Tolman which prices go down' },
          ],
          comes: {
            tell: { day: 'Monday', title: 'Dominic does the math with you', why: 'You compared what is in the case, and not only the case.', text: '$1.50 a roll was the old price, and $1.75 is the new one. The folded towels are 15% up. Dominic writes to the customers: "New: 8 rolls in a case."' },
            enter: { day: 'Tuesday', title: 'Dominic has written to 30 customers', why: 'The case got cheaper, because there is less in it.', text: '"Good news: paper towels cost less now!" Then somebody opens a new case and counts to eight. A roll costs 17% more than before. Now he has to write to all 30 again.', clue: 'The new list said it in the middle column: 8 rolls in a case. The old one, on the shelf, said 12.' },
            both: { day: 'Monday', title: 'Dominic has read one of the two lists', why: 'You gave him paper, and not what you had seen.', text: '"Good news, it says." You show him the column in the middle: 8 rolls, and not 12. He stops smiling, and then he writes to the customers.', mixed: true },
            stock: { day: 'Monday', title: 'Tolman confirms sixty cases', why: "It was a good price, but it wasn't yours to decide.", text: '"Sixty? Where do I put them? And why not the folded towels, too?" Then you show Dominic the list: 8 rolls in the new case, and not 12. He would have liked to see that first.', mixed: true },
            ask: { day: 'Monday', title: 'Tolman answers with two names', why: 'You asked about the price of a case, and not about what is in it.', text: '"Paper towels and folded hand towels!" Dominic is glad. Then you find the old list: 12 rolls in a case, and now there are 8. He takes the good news back.', mixed: true },
            none: { day: 'Tuesday', title: 'Dominic only read "good news"', why: 'Nobody had looked at the list.', text: 'He has told the customers that paper towels cost less now. But a case has only 8 rolls, and a roll costs 17% more.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['ornew', 'orold'], ask: 'orprice.each', out: 'tell' },
        },
        orerr: {
          title: 'The website says BX, the system says no',
          brief: 'Four orders came in through the website. One of them has stopped.',
          byHand: 10, main: 'orimp', needs: ['orimp'],
          asks: [{ id: 'orerr.mean', text: 'What does this message mean?' }, { id: 'orerr.fix', text: 'What do I have to change in line 4, so that it loads and is right?' }],
          choices: [
            { id: 'cs', label: 'Change BX to CS, as the message says, and load line 4 again', min: 1, hand: -7, sent: 'Changed BX to CS' },
            { id: 'three', label: 'Change the unit and the number, and load line 4 again', min: 2, sent: 'Changed it to 3 CS' },
            { id: 'allow', label: 'Ask the web team to allow BX for gloves, and load line 4 when they have', min: 3, sent: 'Asked the web team to allow BX' },
            { id: 'phone', label: 'Phone the school before you change anything, and ask if 30 boxes is right', min: 5, hand: 4, sent: 'Phoned the school about the 30 boxes' },
          ],
          comes: {
            three: { day: 'Monday', title: 'Bayview School has 30 boxes of gloves', why: 'You changed the unit and the number together.', text: 'Ten boxes make a case, so 30 boxes are 3 cases. The system is happy, and so is the school.' },
            cs: { day: 'Monday', title: 'Bayview School has 300 boxes of gloves', why: 'You changed the unit, and not the number.', text: 'The message was gone, and the order was ten times too big. The janitor has built a wall with them. The driver brings 27 cases back.', clue: (c) => `It was on the sheet, in line 4: a case of 10 boxes. ${c.hand ? 'The message only looked at the unit, and never at the number.' : 'And Polly had told you not to change only the unit.'}` },
            allow: { day: 'Tuesday', title: 'The web team has a question', why: 'It was a good idea for next month, and the school needed gloves now.', text: '"We can do it in December. What should BX mean?" You enter 3 cases by hand, and the gloves come two days late.', mixed: true },
            phone: { day: 'Monday', title: '"Yes, 30 boxes, as we wrote"', why: 'The order was clear, and only our system had a question.', text: 'The school office had closed at three, so they call back this morning. You enter 3 cases, and the gloves come a truck later.', mixed: true },
            none: { day: 'Monday', title: 'Bayview School has no gloves', why: 'The order was still there, with its message.', text: '"The website thanked us for our order. Where is it?"', clue: leftOnDesk('Friday') },
          },
          best: { files: ['orimp'], ask: 'orerr.fix', out: 'three' },
        },
      },
    },
    {
      day: 'Monday', date: 'November 9', minutes: 70,
      opens: 'Wexcombe Soap has recalled a hand soap. Your customers must hear it **today**.',
      shelf: ['orship'],
      calls: [
        { after: 2, minutes: 9, text: 'The phone. A customer wants to know if the paper towels are strong. You ask for what. It is a long story.' },
        { after: 3, minutes: 7, text: 'Somebody has put the forklift where the forklift can\'t get out.' },
      ],
      tasks: {
        orlot: {
          title: 'Which soap has to come back?',
          brief: 'Your list begins with the very first bottle, and it was printed a week ago. Since then, more have gone out, from the open box on the shelf. It says 26244.',
          byHand: 20, main: 'orrec', plus: ['orship'], needs: ['orrec', 'orship'],
          asks: [{ id: 'orlot.who', text: 'Which customers do I have to call?' }, { id: 'orlot.numbers', text: 'Which lot numbers are meant, and which customers got them?' }],
          choices: [
            { id: 'list', label: 'Phone the three customers on the list who got it, and print a new list tomorrow', min: 4, if: (c) => c.knows('orship'), sent: 'Phoned three customers about the soap' },
            { id: 'mail', label: 'Email the recall to every customer today, with the lot numbers in it', min: 2, hand: -13, sent: 'Emailed the recall to everybody' },
            { id: 'all', label: 'Phone everybody who ever bought hand soap, and lock up the box', min: 16, sent: 'Phoned everybody who ever bought soap' },
            { id: 'five', label: 'Phone those three and whoever got soap last week, and lock up the box', min: 7, if: (c) => c.knows('orship'), sent: 'Phoned five customers about the soap' },
          ],
          comes: {
            five: { day: 'Tuesday', title: 'Five customers, and no more soap', why: 'You saw that the open box belongs to the recall, too.', text: 'Larch Hill Clinic, Corner Gym, St. Anne\'s Church, Hillside Home and Dr. Fenn\'s office. You phoned them all, and then sent each of them the lot numbers in writing. At Dr. Fenn\'s, the new bottle was already next to the sink. "You called just in time."' },
            list: { day: 'Tuesday', title: "Dr. Fenn's office reads the news", why: 'Your list ended on November 2, and the soap didn\'t.', text: '"Our bottle says 26244. Is that one of them?" It is, and it was already next to the sink. Nobody is sick. Hillside Home had it, too.', clue: 'You knew that more had gone out from a box with 26244. That is September 1, and the recall goes from August 31 to September 4.' },
            mail: { day: 'Tuesday', title: 'Forty answers, and not the right ones', why: 'You sent it to everybody, and everybody had to work it out alone.', text: '"We buy only trash bags from you. Is that soap, too?" Larch Hill Clinic hasn\'t opened the email at all. You phone five customers after all, a day late.', clue: 'The list on the shelf said who got which lot. You could have phoned the few who had this soap.' },
            all: { day: 'Tuesday', title: 'Everybody knows, and some are worried', why: 'Nobody was forgotten, but it took most of the afternoon.', text: 'Maple Street School had thrown out 20 good bottles before you got to the lot number. The five who really had it are fine.', mixed: true },
            none: { day: 'Tuesday', title: 'Wexcombe phones Dominic', why: 'Nobody had told the customers.', text: '"Have you reached everybody?" Now Dominic has to phone five customers himself, a day late.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['orrec', 'orship'], ask: 'orlot.numbers', out: 'five' },
        },
        orsame: {
          title: 'The same customer, three times',
          brief: "Dominic wants to know which of these you can merge today. A merge can't be undone.",
          byHand: 12, main: 'orcust', needs: ['orcust'],
          asks: [{ id: 'orsame.which', text: 'Which of these are the same customer?' }, { id: 'orsame.sure', text: 'Which of these should I merge? Say how sure you are of each.' }],
          choices: [
            { id: 'maple', label: 'Merge the three for Maple Street School, and phone Hillside Home before you touch theirs', min: 5, sent: 'Merged Maple Street, and asked Hillside Home' },
            { id: 'five', label: 'Merge the three for Maple Street School and the two for Hillside Home, and keep the address of the last order', min: 6, sent: 'Merged Maple Street and Hillside' },
            { id: 'del', label: 'Delete the two misspelled entries of Maple Street School, and keep number 1041', min: 2, hand: -4, sent: 'Deleted two entries' },
            { id: 'leave', label: 'Tell him that none of them is safe to merge until somebody has phoned them all', min: 1, hand: -9, sent: 'Left the list alone' },
          ],
          comes: {
            maple: { day: 'Wednesday', title: 'Maple Street School gets one bill', why: 'You merged what was sure, and asked about the rest.', text: '"Only one! We always got two." And Hillside Home had laughed on the phone: "Number 4 and number 14 are two houses. Please leave them alone."' },
            five: { day: 'Wednesday', title: 'One house gets everything', why: 'They had the same name, the same phone and the same road, and they were two houses.', text: 'The soap for number 14 is in front of number 4. Number 14 is washing its hands with dish soap. You enter the second house again, and all of its old orders stay with number 4.', clue: (c) => `One was at 4 Birch Road, and the other at 14. Both had ordered in the last two weeks.${c.hand ? '' : " Polly wasn't sure either, and said to call."}` },
            del: { day: 'Wednesday', title: "Monday's order is gone", why: 'When you delete a name, its orders go, too. A merge keeps them.', text: 'Maple Street School had ordered under the second name. "Maple St. School? We don\'t know a Maple St. School," says the system.', clue: 'The last column said that the second entry had an order from that same day, November 9.' },
            leave: { day: 'Wednesday', title: 'Maple Street School gets two bills', why: 'You were careful with all of them, also with the easy one.', text: '"Which one do we pay?" Both. You merge the names now, and it takes two minutes.', mixed: true },
            none: { day: 'Wednesday', title: 'Two bills for one school', why: 'Nobody had looked at the list.', text: '"Which one do we pay?" Maple Street School has to pay both, and would have liked one.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['orcust'], ask: 'orsame.sure', out: 'maple' },
        },
        orback: {
          title: 'Why do things come back?',
          brief: 'Twelve times in October. Dominic has time for one sentence on his phone, and wants to change one thing.',
          byHand: 15, main: 'orret', needs: ['orret'],
          asks: [{ id: 'orback.why', text: 'Why do things come back?' }, { id: 'orback.one', text: 'Count the reasons. What one thing should we change first?' }],
          choices: [
            { id: 'emre', label: 'Tell him who picked what came back: Emre 8 times, and Wendell 4 times', min: 1, hand: -2, sent: 'Told Dominic that it was Emre' },
            { id: 'sign', label: 'Ask him for a big sign at shelf 9, with both sizes on it', min: 3, sent: 'Asked for a sign' },
            { id: 'full', label: "Forward Polly's whole answer, with the reasons, the numbers and the steps", labelByHand: 'Send him the whole table, with every reason and an idea for each', min: 1, sent: 'Sent Dominic the whole page' },
            { id: 'move', label: 'Write him one sentence: the reason behind most of it, and one thing to change', min: 2, sent: 'Asked for two shelves for the trash bags' },
          ],
          comes: {
            move: { day: 'Wednesday', title: 'The small bags have moved', why: 'You looked for what the returns had in common, and not for who had made them.', text: '"7 of the 12 are mixed-up trash bags," you had written. The 13 gallon bags are on shelf 2 now, and the big ones are still on shelf 9. "I have been mixing those up for a year," Wendell says. "Me too," says Emre.' },
            emre: { day: 'Tuesday', title: 'Emre asks to see the numbers', why: 'Whoever picks the most orders has the most that come back.', text: 'Dominic had asked Emre to slow down. But it is 8 out of 410 for Emre, and 4 out of 130 for Wendell. You apologize, and the trash bags are still next to each other.', clue: 'It was in the first line of the sheet: 410 orders and 130 orders.' },
            sign: { day: 'Later', title: 'There is a sign now', why: 'A sign asks people to be careful, and the two kinds are still side by side.', text: 'It helps for a week. Then nobody sees it anymore, and two boxes of trash bags come back in November.', mixed: true },
            full: { day: 'Later', title: 'Dominic reads it in December', why: 'He had time for one sentence, and you sent a page.', text: 'He had kept it for a quiet hour, and November didn\'t have one. "Trash bags on two shelves? Why didn\'t you say so?"', mixed: true },
            none: { day: 'Later', title: 'Seven more bags', why: 'Nobody had looked at the list.', text: 'Seven times in November, somebody gets the wrong trash bags. Dominic buys a bigger cart for the returns.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['orret'], ask: 'orback.one', out: 'move' },
        },
        orstops: {
          title: 'Six stops, and one truck',
          brief: 'Tunde has driven this route for six years, with the big truck. Right now, Tunde is having coffee in the next room.',
          byHand: 10, quick: true, main: 'orstop', needs: ['orstop'],
          asks: [{ id: 'orstops.order', text: 'Put these stops in the best order.' }, { id: 'orstops.why', text: 'Put these stops in the best order, and tell me what you would ask the driver.' }],
          choices: [
            { id: 'first', label: 'Print the order, and have it loaded that way: the first stop goes in first', min: 2, hand: -2, sent: 'Loaded the first stop first' },
            { id: 'last', label: 'Print the order, and have it loaded the other way around: the last stop goes in first', min: 2, hand: -2, sent: 'Loaded the last stop first' },
            { id: 'tunde', label: 'Go over the list with Tunde, and load what comes off last first', min: 9, sent: 'Went over it with Tunde' },
            { id: 'near', label: 'Start with what is near, and end with what is far away. Load it any way it fits', min: 2, hand: -4, sent: 'Went from near to far' },
          ],
          comes: {
            tunde: { day: 'Wednesday', title: 'Six stops, and back before lunch', why: 'You asked the one person who knows the road.', text: '"The bridge before the gym is too low for the truck," Tunde had said. So the gym came later yesterday, from the other side. And every box was where Tunde needed it.' },
            last: { day: 'Wednesday', title: 'Tunde had to turn the list around', why: 'It was loaded well, but the map was for cars.', text: 'There is a low bridge before the gym, and the truck can\'t go under it. Tunde drove around it, and two stops had to wait for an hour.', mixed: true },
            first: { day: 'Wednesday', title: 'The first stop was behind all the others', why: 'What goes in first comes out last.', text: 'At 7:10 yesterday, Tunde unloaded half of the truck in front of Riverside Day Care. Six children helped by watching. Then there was a bridge, and it was too low.', clue: 'The sheet said that it is loaded from the back door. And Tunde was in the next room.' },
            near: { day: 'Wednesday', title: 'Maple Street School was still closed', why: 'Near isn\'t the same as open.', text: 'The truck was there at 7:25, and somebody came at 8:30. Then there was a bridge, and it was too low for the truck. Hillside Home got its boxes at four.', clue: 'The sheet said when somebody is there. And Tunde, who knows the road, was in the next room.' },
            none: { day: 'Wednesday', title: 'Tunde made a list in the truck', why: 'There was no list.', text: 'It was a good one. But nothing was where Tunde needed it, and the six stops took until four.', clue: leftOnDesk('Monday') },
          },
          best: { hand: true, out: 'tunde' },
        },
      },
    },
    {
      day: 'Tuesday', date: 'November 10', minutes: 72,
      opens: "Tolman's first small cases came this morning. Tomorrow, Salma comes for a first look at your desk.",
      shelf: ['orsys', 'orsheet'],
      calls: [
        { after: 1, minutes: 8, text: 'The scale says that an empty box weighs 400 pounds. Somebody is sitting on the other end.' },
        { after: 3, minutes: 6, text: 'A driver has eleven packages for "Kepler Supply." You send them on to Kepler Supply.' },
      ],
      tasks: {
        orcount: {
          title: 'A count that a scanner has read',
          brief: 'Whatever you enter now is what the system says from now on. The shelves are just behind your desk.',
          byHand: 15, main: 'orray', plus: ['orsys'], needs: ['orray'],
          asks: [{ id: 'orcount.type', text: 'Turn this into a table with only numbers.' }, { id: 'orcount.mark', text: 'Turn this into a table with only numbers. Mark everything that you are not sure of.' }],
          choices: [
            { id: 'sys', label: "Enter it. Where the scanner couldn't read it, keep the number from the system", min: 3, if: (c) => c.knows('orsys'), sent: "Filled the gaps with the system's numbers" },
            { id: 'enter', label: "Enter Polly's table, and leave the empty lines empty", labelByHand: 'Enter what it most likely says', min: 2, hand: -5, sent: 'Entered the count as it was read' },
            { id: 'walk', label: 'Look at the gloves, the brooms and a case of lotion yourself, then enter it', min: 7, hand: 2, sent: 'Looked at three shelves, then entered the count' },
            { id: 'again', label: 'Have Emre count all seven again tonight, and enter nothing today', min: 1, hand: -14, sent: 'Had it all counted again' },
          ],
          comes: {
            walk: { day: 'Wednesday', title: 'The shelf and the system agree', why: 'You looked where nobody could read it, and only there.', text: '22 boxes of vinyl gloves, 25 brooms, and 24 bottles in a case of lotion, so 30. Dominic counts one shelf himself, because he can\'t believe it. It is right.' },
            sys: { day: 'Wednesday', title: 'Ten brooms that nobody knows about', why: 'You counted to find out where the system is wrong. Then you asked the system.', text: 'The system had said 15 brooms, and now it says 15 again. There are 25. The gloves and the lotion were right, and that was luck.', clue: 'The scanner had read "?5." That can be 15, and it can be 25. Only the shelf knows.' },
            enter: (c) => (c.hand
              ? { day: 'Wednesday', title: 'The most likely number was wrong', why: 'You guessed what the scanner couldn\'t read.', text: 'You had made 15 brooms out of "?5," and there are 25. A guess looks just like a number, once it is in the system.', clue: 'The sheet said it: "?" is where the scanner couldn\'t read something.' }
              : { day: 'Wednesday', title: 'The system knows nothing about brooms', why: 'The empty lines went in empty.', text: 'No brooms and no small vinyl gloves, says the system. A school wanted 20 brooms this morning, and somebody told them no. There are 25.', clue: 'Polly had left those lines open, and said what to look at first.' }),
            again: { day: 'Wednesday', title: 'Emre has counted everything twice', why: 'It is right now, but four of the seven lines had been clear.', text: 'Those four are the same as on Monday. "Which ones couldn\'t you read?" Emre asks. "I would have told you."', mixed: true },
            none: { day: 'Wednesday', title: 'The system still says 15 brooms', why: 'The count was never entered.', text: 'There are 25. A school wanted 20, and somebody told them no.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['orray', 'orsys'], ask: 'orcount.mark', out: 'walk' },
        },
        orsum: {
          title: 'Is the total right?',
          brief: 'Dominic gives this number to the owner every month. He says how much more or less it is than the month before.',
          byHand: 12, main: 'ornov', needs: ['ornov'],
          asks: [{ id: 'orsum.right', text: "Is November's total right?" }, { id: 'orsum.why', text: "Is November's total right? If it isn't, show me why, and what else may be wrong because of it." }],
          choices: [
            { id: 'over', label: 'Type the right total over the formula in D10, and send it', min: 1, sent: 'Typed the total over the formula' },
            { id: 'fix', label: 'Repair the formula in D10, and send the sheet with the right total for November', min: 2, sent: 'Repaired the formula' },
            { id: 'both', label: 'Repair both formulas, and tell Dominic that the number he gave for October was too low', min: 3, sent: 'Repaired both, and told Dominic about October' },
            { id: 'year', label: 'Look at every sheet since January first, and send November when you have seen them all', min: 14, hand: 6, sent: 'Looked at every sheet since January' },
            { id: 'send', label: "Send it as it is. It is the same formula as in October, and nobody has said anything", min: 1, hand: -10, sent: 'Sent the sheet as it was' },
          ],
          comes: {
            both: { day: 'Wednesday', title: 'The owner hears about $900', why: 'You repaired the formula, and then you looked at where else it had been.', text: '$54,100 in October, and $55,000 in November. "Nice and quiet," the owner says. From now on, the formula ends below the masks.' },
            fix: { day: 'Wednesday', title: 'The owner asks about $3,900', why: 'November was right, and October still wasn\'t.', text: '"So much more in one month?" It is $900. October\'s formula had left out the masks, too. Dominic explains it, and it takes two phone calls.', mixed: true },
            year: { day: 'Wednesday', title: 'Ten sheets, and Dominic had to wait', why: 'You did more than he needed today.', text: 'The masks have been missing since August, when somebody added them. That is good to know. But the owner had phoned twice, and only wanted to hear about two months.', mixed: true },
            over: { day: 'Later', title: 'December is $55,000, too', why: 'You repaired the number, and not the formula.', text: 'Somebody copies the column and types in new numbers. The total doesn\'t move. The owner is surprised how quiet December was.', clue: 'The sheet is used again every month. A number that you type in never changes.' },
            send: { day: 'Wednesday', title: 'The masks are missing', why: 'The formula stopped one row too early, in both months.', text: '"Don\'t we sell masks anymore?" the owner asks. =SUM(D2:D8) ends at the cups. The masks are in row 9, and they are worth $3,400.', clue: 'The formula was on the sheet: it ends with row 8, and the masks are in row 9.' },
            none: { day: 'Wednesday', title: 'The owner finds the mistake', why: 'Dominic used the sheet, and nobody had looked at it.', text: 'The formula ends one row too early, and $3,400 for masks are missing. Dominic says that it won\'t happen again.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['ornov'], ask: 'orsum.why', out: 'both' },
        },
        orwhere: {
          title: 'Where is my order?',
          brief: "Dr. Fenn's office wants a date. The holders come to you first, and go out with the next truck.",
          byHand: 10, main: 'orfenn', folder: ['orfenn', 'orirl'], plus: ['orirl'], needs: ['orfenn', 'orirl'],
          asks: [{ id: 'orwhere.reply', text: 'Write a short reply.' }, { id: 'orwhere.date', text: 'Write a short reply that says when they will come.' }],
          choices: [
            { id: 'send', label: (c) => (c.has('orirl') ? "Send Polly's reply, with December 11" : 'Fill in "in a few weeks," and send it'), labelByHand: 'Write that they reach you on December 11, and go out with the next truck', min: 1, sent: 'Sent the reply' },
            { id: 'add', label: 'Add that December 11 is when they reach you, and that the next truck brings them', min: 2, hand: false, if: (c) => c.key === ARRIVE, sent: 'Told them December 11, and then the next truck' },
            { id: 'soon', label: 'Write that they are on their way, and that you will write again when they reach you', min: 2, sent: 'Told them that it is on its way' },
            { id: 'maker', label: 'Ask the maker first if they have really left the factory, and answer when you know', min: 4, hand: -4, sent: 'Asked the maker first' },
          ],
          comes: {
            send: (c) => (c.hand || c.has('orirl')
              ? c.key === ARRIVE
                ? { day: 'Later', title: 'Somebody waits for a truck on a Friday', why: 'December 11 is when they reach you, and not when they reach Dr. Fenn\'s office.', text: 'The holders came on Friday, December 11, and went out on Monday. "You wrote that they arrive on the 11th." It was only a weekend.', mixed: true }
                : { day: 'Later', title: 'Two holders, when you said', why: 'You gave them a real date, and said that you send the holders on.', text: 'They reached you on Friday, December 11, and the truck took them along on Monday. "You are the only ones who ever give us a date," they write.' }
              : { day: 'Wednesday', title: '"How many is a few?"', why: "Polly didn't have the date, so your reply had none.", text: "Dr. Fenn's office has written back at once. Now you read the card from Ireland, and you tell them December 11.", clue: 'The card from Ireland was in the folder, next to the email.' }),
            add: { day: 'Later', title: 'Two holders, when you said', why: 'You told them what the date meant.', text: 'They reached you on Friday, December 11, and the truck took them along on Monday. "You are the only ones who ever give us a date," they write.' },
            soon: { day: 'Later', title: "Dr. Fenn's office writes again. And again", why: 'They asked when, and your answer had no date.', text: '"Are they there yet?" They ask once a week, until the holders come in December.', clue: 'The card from Ireland had the date: 11/12/2026, and that is December 11.' },
            maker: { day: 'Later', title: 'An answer after a week', why: 'It was a good question. But the date could have gone out today, and the question, too.', text: '"Yes, they left on November 9." So it is still December 11, as the card had said. Dr. Fenn\'s office had already written a second time.', mixed: true },
            none: { day: 'Later', title: "Dr. Fenn's office phones Dominic", why: 'Nobody had answered.', text: '"Has our order disappeared?" Dominic finds the card from Ireland on your desk. It says December 11.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['orfenn', 'orirl'], ask: 'orwhere.date', out: 'send' },
        },
        orunits: {
          title: 'Rolls, pairs and cases',
          brief: "The system wants cases. Tolman's old paper towels are sold out, so this order is packed from this morning's delivery.",
          byHand: 12, main: 'orlarch', plus: ['orsheet'], needs: ['orlarch', 'orsheet'],
          asks: [{ id: 'orunits.many', text: 'How many cases is this?' }, { id: 'orunits.sums', text: 'How many cases is this? Show the sums.' }],
          choices: [
            { id: 'wrote', label: 'Enter 96, 1,500 and 48, just as the clinic wrote it', min: 1, hand: -10, sent: 'Entered 96, 1,500 and 48' },
            { id: 'enter', label: 'Enter 8 cases of paper towels, 3 of gloves and 4 of table paper', min: 2, if: (c) => c.hand || c.knows('orsheet'), sent: 'Entered 8 cases of paper towels' },
            { id: 'twelve', label: 'Enter 12 cases of paper towels, 3 of gloves and 4 of table paper', min: 2, if: (c) => c.hand || c.knows('orsheet'), sent: 'Entered 12 cases of paper towels' },
            { id: 'pairs', label: 'Enter 12 cases of paper towels, 2 of gloves and 4 of table paper', min: 2, if: (c) => c.hand || c.knows('orsheet'), sent: 'Entered 2 cases of gloves' },
            { id: 'look', label: 'Go to the shelves, read what is in each case, and then enter the order', min: 9, hand: 5, sent: 'Read the cases, then entered the order' },
            { id: 'ask', label: 'Ask the clinic to send the order again, in cases', min: 1, hand: -9, if: (c) => !c.hand && !c.knows('orsheet'), sent: 'Asked the clinic to write it again' },
          ],
          comes: {
            twelve: { day: 'Later', title: 'Larch Hill Clinic has 96 rolls', why: "You remembered that a case isn't what it was in October.", text: '12 cases of paper towels, 3 of gloves, 4 of table paper. 1,500 pairs are 3,000 gloves, and that came out right, too.' },
            look: { day: 'Later', title: 'Larch Hill Clinic has what it ordered', why: 'You read the new cases, and not the sheet from October.', text: '"8 rolls," it says on the paper towels, so 96 rolls were 12 cases. The gloves were 3 cases, and the table paper 4. The walk took a while, and it was worth it.' },
            enter: { day: 'Later', title: 'Larch Hill Clinic is 32 rolls short', why: 'The product sheet was from October, and the new case is smaller.', text: 'They wanted 96 rolls, and got 8 cases of 8. That is 64. "Weren\'t there 12 in a case?" There were, until this week.', clue: "Tolman's new price list said it on Friday: 8 rolls in a case. This morning, those cases came. The product sheet was still from October." },
            pairs: { day: 'Later', title: 'Larch Hill Clinic has run out of gloves', why: 'They had written pairs, and a box counts single gloves.', text: '1,500 pairs are 3,000 gloves, and that is 3 cases. They got 2. The paper towels were right.', clue: 'The product sheet said 100 gloves in a box, and 10 boxes in a case. So a case has 500 pairs.' },
            wrote: { day: 'Wednesday', title: 'Emre asks for a second truck', why: 'They wrote rolls and pairs, and the system counts in cases.', text: '"1,500 cases of gloves? That\'s a million and a half." Emre stops it at the door. You type it in again, and this time it is right.', clue: 'You knew that the system wants cases. The clinic had written rolls and pairs.' },
            ask: { day: 'Wednesday', title: 'The clinic asks what a case is', why: 'You gave your work to the customer.', text: '"We need 96 rolls. Is that a problem?" It isn\'t. It is 12 cases. You enter it now, a day late.', mixed: true },
            none: { day: 'Later', title: 'Larch Hill Clinic has one roll left', why: 'The order was never entered.', text: 'They had written "for Thursday." On Friday, the receptionist comes by in person.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['orlarch', 'orsheet'], ask: 'orunits.sums', out: 'twelve' },
        },
      },
    },
    {
      day: 'Wednesday', date: 'November 11', minutes: 70,
      opens: 'Veterans Day. You are open, and Emre wraps a pallet at **3:30**. For Thanksgiving, you will be closed on November 26 and 27.',
      shelf: ['orword'],
      calls: [
        { after: 1, minutes: 10, text: 'The phone. Somebody wants to know if you are open today. You are. And on November 26 and 27? You are not. They are glad that they asked.' },
        { after: 3, minutes: 8, text: 'Salma is here to look at the desk. Salma asks where the pens are. You would like to know that, too.' },
      ],
      tasks: {
        orweb: {
          title: 'A text for the website',
          brief: 'The web team puts it online tonight. Sunrise Dental, where somebody is allergic to latex, will read it, too.',
          byHand: 12, main: 'orglove', plus: ['orword'], needs: ['orglove', 'orword'],
          asks: [{ id: 'orweb.text', text: 'Write a short text about these gloves for our website.' }, { id: 'orweb.only', text: 'Write a short text about these gloves for our website. Say only what is on the sheet.' }],
          choices: [
            { id: 'pairs', label: 'Say "100 pairs in a box," so that nobody has to ask, and post it', labelByHand: 'Write it in the maker\'s words, with "100 pairs in a box," and post it', min: 2, sent: 'Posted it, with "100 pairs"' },
            { id: 'post', label: 'Post it as it is', labelByHand: "Write it in the maker's words, and post it", min: 1, sent: 'Posted the text' },
            { id: 'short', label: 'Take out the part about surgery, so that it is shorter, and post it', labelByHand: "Write it in the maker's words, without the part about surgery, and post it", min: 2, sent: 'Posted it without the part about surgery' },
            { id: 'maker', label: "Post the maker's sheet as it is, and no text of your own", min: 1, hand: -11, sent: "Posted the maker's sheet" },
          ],
          comes: {
            post: (c) => (!c.hand && !c.has('orword')
              ? { day: 'Later', title: 'The web team cuts it in half', why: 'It was true, and it was longer than your own rule allows.', text: '"Two or three sentences, please. You have a list under it, too." Sunrise Dental had read it anyway, and it was clear enough.', mixed: true }
              : { day: 'Later', title: 'Sunrise Dental orders ten cases', why: 'It says what the maker says, and nothing more.', text: '"We liked that you didn\'t promise anything." They asked Merriden about the allergy themselves, and got a clear answer.' }),
            pairs: { day: 'Later', title: 'Everybody has half as many gloves', why: 'The sheet says 100 in a box, and a box counts single gloves.', text: 'Three customers counted. "It says pairs." Dominic sends each of them a second box, and pays for it.', clue: 'The product sheet says 100 gloves in a box. On Tuesday, Larch Hill Clinic ordered 1,500 pairs, and that was 3,000 gloves.' },
            maker: { day: 'Later', title: 'It is all true, and nobody reads it', why: 'It was written for somebody else.', text: 'Two customers ask what "rough fingertips" are for. The web team asks for two sentences next time.', mixed: true },
            short: { day: 'Later', title: 'Four cases come back', why: 'You took out the one line that says who should not buy them.', text: 'A surgery center had ordered them. "It didn\'t say anything about surgery." The maker\'s sheet did, and so did the box.', clue: 'The sheet said, "For exams. Not for surgery." That is for the customer, and not only for you.' },
            none: { day: 'Later', title: 'The website says "Text comes here"', why: 'There was no text.', text: 'Four people have bought it anyway. One of them thought that it was the name.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['orglove', 'orword'], ask: 'orweb.only', out: 'post' },
        },
        orlabel: {
          title: 'The label for a pallet',
          brief: 'The pallet is ten steps from your desk. Emre wraps it at 3:30. After that, nobody can see what is in it.',
          byHand: LOOK, quick: true, main: 'orpal', needs: ['orpal'],
          asks: [{ id: 'orlabel.write', text: 'Write the label for this pallet.' }, { id: 'orlabel.check', text: 'Write the label for this pallet. Is there anything on this sheet that I should look at first?' }],
          choices: [
            { id: 'print', label: 'Print it with 38 cases, as it is on the order', min: 1, hand: -5, sent: 'Printed a label with 38 cases' },
            { id: 'ask', label: 'Ask Emre if everything is on it, then print it with 38 cases', min: 2, hand: -3, sent: 'Asked Emre, then printed 38' },
            { id: 'look', label: 'Go over there with the order, count the cases, and then write the label', min: LOOK, if: (c) => inTime(c, LOOK), sent: 'Counted the cases, then wrote the label' },
            { id: 'open', label: 'Have Emre take the wrap off again, count the cases, and then write the label', min: 15, hand: 8, if: (c) => !inTime(c, LOOK), sent: 'Had the pallet opened again' },
            { id: 'less', label: 'Print it with 4 layers of 9 cases, as Emre has packed it', min: 1, hand: -5, sent: 'Printed a label with 36 cases' },
          ],
          comes: {
            look: { day: 'Later', title: 'Bayview School counts to 38', why: 'You went and looked, while it was still possible.', text: 'Two cases of paper cups were still behind the pallet, because the fourth layer was full. Emre put them on top. Nobody at the school will ever know.' },
            open: { day: 'Later', title: 'Bayview School counts to 38', why: 'It was right in the end, but it was already wrapped.', text: 'Emre cut it open without a word. Two cases of paper cups were missing. The truck waited for ten minutes, and Tunde had another coffee.', mixed: true },
            print: { day: 'Later', title: 'Bayview School counts to 36', why: 'The label said what was on the order, and not what was on the pallet.', text: 'Two cases of paper cups are missing. The label says 38, so they ask the driver first. Tunde doesn\'t like that.', clue: "It was on the sheet: 4 layers with 9 cases are 36, and the order has 38." },
            ask: { day: 'Later', title: 'Bayview School counts to 36', why: 'Emre was sure, and Emre hadn\'t counted again.', text: '"All packed," Emre had said. Two cases of paper cups were still behind the pallet. They go out on the next truck.', clue: 'It was on the sheet: 4 layers with 9 cases are 36, and the order has 38. Emre had said "packed" there, too.' },
            less: { day: 'Later', title: 'Bayview School pays for 38', why: 'The label was right now, and the pallet still wasn\'t.', text: 'The label says 36, the bill says 38, and two cases of paper cups are behind a door in your warehouse. Three people look for them.', clue: 'The order has 38. If there are 36 on the pallet, two are missing.' },
            none: { day: 'Later', title: 'A pallet without a name', why: 'There was no label.', text: 'It was in the truck, and nobody knew where it should get off. It has seen the whole town, and now it is back.', clue: leftOnDesk('Wednesday') },
          },
          best: { hand: true, out: 'look' },
        },
        orclosed: {
          title: 'The last day to order',
          brief: 'Dominic copies your three dates into his calendar. He orders on those days himself, from his desk.',
          byHand: 15, main: 'orshut', needs: ['orshut'],
          asks: [{ id: 'orclosed.last', text: 'What is the last day to order from each of them?' }, { id: 'orclosed.count', text: 'What is the last day to order from each of them? Show how you counted.' }],
          choices: [
            { id: 'cal', label: 'Give him the three dates from the table, just as Polly counted them', labelByHand: 'Count back from December 1 for each supplier, and give him the three dates', min: 1, sent: 'Gave him the three dates from the table' },
            { id: 'one', label: 'Give him one date for all three: Friday, November 20, in the middle', min: 1, hand: -8, sent: 'Gave him one date for all three' },
            { id: 'wed', label: 'Put the gloves one day earlier than in the table, and give him the three dates', labelByHand: 'Count back from December 1, and then look if somebody is at his desk on each of the three days', min: 2, hand: 1, sent: 'Moved one date, then gave him all three' },
            { id: 'now', label: 'Order from all three today, so that no date can be missed', min: 4, hand: -6, sent: 'Ordered everything today' },
          ],
          comes: {
            wed: { day: 'Later', title: 'December 1, and everything is there', why: 'You knew when your own company is closed.', text: 'Soap by November 16, paper by the 20th, gloves on the 25th. On Thanksgiving, Dominic doesn\'t think of gloves once.' },
            cal: { day: 'Later', title: "Dominic's phone rings on Thanksgiving", why: 'For the supplier it was a normal Thursday, and for you it wasn\'t.', text: '"Order gloves today," says the calendar. Dominic is at the table with nine people. He orders on Monday, and the gloves come on Thursday, December 3.', clue: (c) => (c.hand ? 'You had heard it that morning: for Thanksgiving, your company is closed on November 26 and 27.' : 'Polly had written that you have to order a day earlier if you are closed on Thanksgiving. You had heard that morning that you are.') },
            one: { day: 'Later', title: 'No soap on December 1', why: 'One date is easy to remember, and it was wrong for the slowest one.', text: 'Wexcombe needs ten working days. The soap comes on Monday, December 7. The schools write, and they write with dirty hands.', clue: 'Wexcombe needs 10 working days. Counted back from December 1, that is November 16.' },
            now: { day: 'Later', title: 'Everything is there, and far too early', why: 'Two of the three are closed today, and the shelves were still full.', text: 'The orders go through on Thursday. By the end of next week, there are gloves on the stairs. Nothing is missing, and nobody can get past.', mixed: true },
            none: { day: 'Later', title: 'Dominic has guessed the dates', why: 'He never got them from you.', text: 'Gloves and paper are there on December 1. The soap isn\'t.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['orshut'], ask: 'orclosed.count', out: 'wed' },
        },
        ortemp: {
          title: 'One page for Salma',
          brief: 'Salma does your job on Thursday and Friday, while you count the back room. The page will hang next to the screen. Salma also has the product sheet from October.',
          byHand: 20, main: 'ornotes', needs: ['ornotes'],
          asks: [{ id: 'ortemp.page', text: 'Turn my notes into one page for the person who does my job tomorrow.' }, { id: 'ortemp.steps', text: 'Turn my notes into short steps for somebody who has never done this job. Add nothing.' }],
          choices: [
            { id: 'emre', label: 'Let Emre try it with one order, change what is unclear, and hang it up', min: 9, sent: 'Let Emre try the page' },
            { id: 'print', label: 'Print it, and hang it up next to the screen', min: 1, sent: 'Hung the page up' },
            { id: 'packs', label: 'Add one line, "Paper towels: 8 rolls in a case since Tuesday," and hang it up', min: 3, sent: 'Added one line, then hung the page up' },
            { id: 'more', label: 'Add the product sheet, the customer cards and the price lists, and hang it all up', min: 5, sent: 'Hung up eleven pages' },
          ],
          comes: {
            packs: (c) => ({ day: 'Later', title: 'Salma types 24 rolls, and it is 3 cases', why: 'The page had your notes, and the one thing that has changed since August.', text: `On Thursday, the last order is in at 3:25, and the truck leaves full.${c.out('orback') === 'move' ? ' Nobody mixes up the trash bags.' : ''} Under your page, there is a new line in Salma's handwriting: "Always ask: five of what?" You leave it there.` }),
            print: { day: 'Later', title: 'Salma types 24 rolls, and it is 2 cases', why: 'Your notes were from August, and the cases have changed since then.', text: '"24 rolls, 12 in a case," says Salma, and the sheet from October says so, too. Pine Street Library gets 16 rolls, and writes to you.', clue: 'The new cases hold 8 rolls, and they came on Tuesday. Your notes didn\'t say so, and Polly couldn\'t know it.' },
            emre: { day: 'Later', title: 'Emre understood every word', why: 'The steps were tested with one order, and there were no paper towels in it.', text: 'Salma has no questions until Friday. Then somebody orders 24 rolls, and Emre stops at the shelf. "That\'s 3 cases now, not 2." The truck leaves ten minutes late.', mixed: true },
            more: { day: 'Later', title: 'Salma reads until ten', why: 'You added everything you had, and two of the pages don\'t agree.', text: 'There are eleven pages on the wall. Page four says 12 rolls in a case, and page nine says 8. Salma finds page four first.', clue: 'The sheet from October says 12 rolls, and the new price list says 8. Salma couldn\'t know which one counts.' },
            none: { day: 'Later', title: 'Salma asks Dominic. 31 times', why: 'There was no page.', text: 'Dominic answers all of them. On Friday, he asks you to write something down, please, for anybody who ever sits there.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['ornotes'], ask: 'ortemp.steps', out: 'packs' },
        },
      },
    },
  ],
};
