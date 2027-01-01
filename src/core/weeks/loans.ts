/** The loan processor's week, from a deposit of $6,000 to the page that Oskar takes over: every number needs a page behind it, and a gap is a question, never an assumption. */
import type { Ctx, Week } from '../later';
import { leftOnDesk } from '../words';
import { LOANS_FILES } from './loans-files';

/** Tuesday begins at 1:30. Farah Siddiqui turns the phone off at 3:00. */
const PHONE_OFF = 90;
const TOGETHER = 15;
const reachable = (c: Ctx): boolean => c.now + TOGETHER <= PHONE_OFF;
/** Friday begins at 2:44. The mail is picked up at 3:30. */
const PICKUP = 46;
const inTheMail = (min: number) => (c: Ctx): boolean => c.now + min <= PICKUP;

export const LOANS_WEEK: Week = {
  files: LOANS_FILES,
  days: [
    {
      day: 'Tuesday', date: 'September 22', minutes: 150,
      opens: 'There are three days left before **Farah Siddiqui\'s closing** on Friday, and a new file on your desk: **Desta Bekele**.',
      shelf: ['loage', 'lodays', 'loonce'],
      calls: [
        { after: 1, minutes: 15, text: 'The machine that counts coins downstairs has stopped. Somebody has put in a bag of buttons. You are asked what a button is worth.' },
        { after: 2, minutes: 12, text: 'A customer wants to know if the house next door is for sale. We don\'t know. They would like us to ask.' },
        { after: 4, minutes: 16, text: 'Somebody on the phone wants the number of Redrock. Which one? The car lender, the tile company and the bakery are all named after the same hill. You look up all three, and hear a story about the hill.' },
      ],
      tasks: {
        lofile: {
          title: 'What is missing in the Bekele file?',
          brief: 'Desta is a cook, and buys a first home. They would like to be asked for papers once, and not every day.',
          byHand: 25, main: 'lolist', plus: ['loage'], needs: ['lolist', 'loage'],
          asks: [{ id: 'lofile.miss', text: 'What is missing or too old?' }, { id: 'lofile.each', text: 'What is missing or too old? Go through the list one by one, and say why.' }],
          choices: [
            { id: 'two', label: 'Ask for two things: the W-2 for 2024, and page 4 of the August statement', min: 8, sent: 'Asked for two things' },
            { id: 'three', label: "Ask for three things: the W-2 for 2024, a new license, and a new letter from the employer", min: 11, sent: 'Asked for three things' },
            { id: 'all', label: 'Ask for a whole new set of papers, so that nothing can be too old', min: 15, hand: -10, sent: 'Asked for a whole new set' },
            { id: 'four', label: "Ask for four things: the W-2 for 2024, page 4 of the August statement, a new license, and a new letter from the employer", min: 13, sent: 'Asked for four things' },
          ],
          comes: {
            four: { day: 'Thursday', title: 'Four papers in one email', why: 'You held each paper against the rule and against the day of the closing.', text: '"Page 4 is empty," Desta writes. "Do you really want it? And is my passport good, too? For a license, I have to stand in a line." Yes, and yes. Now Xiomara has seen an empty page.' },
            three: { day: 'Thursday', title: 'Xiomara wants to see an empty page', why: 'The August statement has four pages, and the file has three.', text: '"What is on page 4?" Probably nothing. "Probably isn\'t a page," says Xiomara. You have to ask Desta a second time.', clue: 'The list says "pages 1 to 3 of 4." The rule on the shelf wants every page, also the empty ones.' },
            two: { day: 'Friday', title: 'Two dates that are too early', why: 'You looked for what was missing, and not for what will be too old on October 14.', text: 'The license ends eight days before the closing. The letter from the employer is from May, when Desta tried to buy another house. Now Desta has to spend a morning in a line for a new license, and then phone the hospital.', clue: 'The license is good until October 6. From May 12 to October 14 is more than 120 days. Both dates were on the list.' },
            all: { day: 'Thursday', title: 'Desta has copied everything again', why: 'Nothing is missing now, but most of it was fine before.', text: 'They did it at night, after work, on the machine at the library: 31 pages. "Was something wrong with the first ones?" Only with four of them.', mixed: true },
            none: { day: 'Wednesday', title: 'Desta asks if we have begun', why: 'Nobody has looked at the file.', text: '"I thought that you would ask me for something." You will, and you say so.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['lolist', 'loage'], ask: 'lofile.miss', out: 'four' },
        },
        lopay: {
          title: 'What does Desta earn in a month?',
          brief: 'Xiomara needs one number: the regular pay in a month, before taxes. The overtime is a question for tomorrow.',
          byHand: 10, main: 'lostub', needs: ['lostub'],
          asks: [{ id: 'lopay.month', text: 'What is the regular pay in a month?' }, { id: 'lopay.check', text: 'What is the regular pay in a month? Check it against the total for this year.' }],
          choices: [
            { id: 'two', label: 'Enter $3,680.00', min: 6, sent: 'Entered $3,680.00' },
            { id: 'right', label: 'Enter $3,986.67', min: 6, sent: 'Entered $3,986.67' },
            { id: 'gross', label: 'Enter $4,584.67', min: 6, sent: 'Entered $4,584.67' },
            { id: 'ask', label: 'Phone the hospital first, and ask if Desta really works 80 hours every two weeks', min: 16, hand: 10, sent: 'Phoned the hospital about the hours' },
          ],
          comes: {
            right: { day: 'Wednesday', title: 'Xiomara gets the same number', why: 'You counted 26 paychecks in a year, and only the regular pay.', text: 'Xiomara does every sum again with a pencil. "Three thousand nine hundred eighty-six, sixty-seven. Good." From Xiomara, that is a long compliment.' },
            two: { day: 'Wednesday', title: 'Two paychecks are gone', why: 'Every two weeks isn\'t the same as twice a month.', text: '"How many Fridays does a hospital have?" asks Xiomara. A year has 26 of these paychecks, and you counted 24. It comes back with $3,986.67 on it, in pencil.', clue: 'The pay stub says, "Paid every two weeks." $3,680 is two paychecks, and a year has 26.' },
            gross: { day: 'Wednesday', title: 'The overtime is in there already', why: 'You were asked for the regular pay, and you took the whole paycheck.', text: '"Then I can\'t decide about the overtime today," says Xiomara. "You already did." The file comes back to you.', clue: 'Xiomara wanted the regular pay. The $2,116 on the stub has $276 of overtime in it.' },
            ask: { day: 'Wednesday', title: 'The hospital reads you your own paper', why: 'You had the right question. The answer was on the stub.', text: '"Eighty, every time," says the kitchen office. "Doesn\'t it say so on the stub?" It does. With 14 paychecks at the old rate and 5 at the new one, the total for this year fits to the cent. So you enter $3,986.67.', mixed: true },
            none: { day: 'Wednesday', title: 'Xiomara has an empty box', why: 'The file had no income in it.', text: '"What does this person live on?" That is the whole note. You do the sum at Xiomara\'s desk, standing.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['lostub'], ask: 'lopay.month', out: 'right' },
        },
        locd: {
          title: 'Can Farah still close on Friday?',
          brief: 'Farah Siddiqui drives the night bus. They turn their phone off at **3:00** to sleep before work.',
          byHand: TOGETHER, quick: true, main: 'lofarah', plus: ['lodays'], needs: ['lofarah'],
          asks: [{ id: 'locd.when', text: 'By when does Farah need the Closing Disclosure?' }, { id: 'locd.plan', text: 'By when does Farah need the Closing Disclosure, and how do we get it there in time?' }],
          choices: [
            { id: 'mail', label: 'Send it by overnight mail, so that Farah has to sign for it tomorrow morning', min: 8, hand: -5, sent: 'Sent it by overnight mail' },
            { id: 'call', label: 'Email it now, phone Farah, and wait on the phone until it has been opened', min: TOGETHER, if: reachable, sent: 'Emailed it, and had Farah open it' },
            { id: 'email', label: 'Email it now, and go on with your next task', min: 4, hand: -10, sent: 'Emailed it, and went on' },
            { id: 'move', label: 'Email it now, and ask Oskar to move the closing to Tuesday, September 29', min: 17, hand: 3, sent: 'Moved the closing to Tuesday' },
          ],
          comes: {
            call: { day: 'Friday', title: 'Farah has the keys', why: 'Farah had the pages on Tuesday, and our system can show it.', text: '"You could have told me that it is only five pages." They came from the night bus, and signed at ten. Oskar made the coffee very strong.' },
            email: { day: 'Thursday', title: 'No closing on Friday', why: 'You sent it on Tuesday, and nobody can show that Farah had it on Tuesday.', text: 'Farah opened it on Wednesday at noon, after work. That is one day too late for Friday. The truck for the furniture was booked, and so was a cousin with a strong back.', clue: 'An email counts as there three business days later, unless we can show that it was opened sooner. For Friday, it had to be Tuesday.' },
            mail: { day: 'Thursday', title: 'The mail came on Wednesday', why: 'Overnight was one night too long.', text: 'Farah signed for it on Wednesday at eight. From then on, it needs three business days, and Friday is only the second. Oskar finds a place on Monday, and Farah phones the cousin with the truck.', clue: 'The day of the closing doesn\'t count. Three business days before Friday is Tuesday.' },
            move: { day: 'Thursday', title: 'Farah sleeps next to the boxes', why: 'It follows the rule, but Friday would have worked with one phone call.', text: 'The seller isn\'t happy, and the cousin with the truck has no time on Tuesday. Farah finds another cousin.', mixed: true },
            none: { day: 'Wednesday', title: 'Farah asks what time on Friday', why: 'The five pages never went out.', text: 'There is no Friday anymore. Oskar phones the seller, and then Farah, and then goes for a walk.', clue: leftOnDesk('Tuesday') },
          },
          best: { hand: true, out: 'call' },
        },
        loask: {
          title: 'A letter that asks for papers',
          brief: "Joaquim Pires came by at noon, and left two months of statements from the bank. They are on your desk, and Xiomara hasn't seen them.",
          byHand: 25, main: 'lopires', plus: ['loonce'], needs: ['lopires', 'loonce'],
          asks: [{ id: 'loask.write', text: 'Write the letter to the customer.' }, { id: 'loask.plain', text: 'Write the letter to the customer, in plain words. Say what each paper is for.' }],
          choices: [
            { id: 'soft', label: 'Take out the bank statements, and the line that we can\'t go on without the papers. Then send it', labelByHand: 'Ask in a friendly way for the three papers that aren\'t here yet, and don\'t say what happens without them', min: 13, sent: 'Sent a softer letter, without the statements' },
            { id: 'send', label: 'Send it', labelByHand: "Ask for everything in Xiomara's note, with a date, and send it", min: 6, sent: "Asked for everything in Xiomara's note" },
            { id: 'less', label: 'Take out the bank statements, fill in the gaps, and send it', labelByHand: 'Ask for the three papers that aren\'t here yet, as our rule says, and send it', min: 12, sent: 'Sent the letter, without the statements' },
            { id: 'phone', label: 'Phone Joaquim, and go through what is still missing. No letter', min: 18, hand: -10, sent: 'Phoned, and sent no letter' },
          ],
          comes: {
            less: { day: 'Friday', title: 'Three papers in one envelope', why: 'You asked for what was missing, and for nothing else.', text: 'Joaquim signed the tax form, and added the letter from the condo. About the three inquiries in August there are two lines, in pencil. "I was looking for a sofa. Three shops asked about my credit."' },
            send: { day: 'Wednesday', title: '"I gave them to you myself"', why: 'The letter asked for two papers that were on your desk.', text: 'Joaquim is at the counter again. "Two statements. At noon. You said thank you. What else have you lost?"', clue: 'The brief said it: the statements came at noon. Our rule is to never ask for something that is already here.' },
            soft: { day: 'Later', title: 'Joaquim thought that it could wait', why: 'The letter was friendly, and it didn\'t say what happens without the papers.', text: 'October 6 comes, and there is no envelope. "It sounded as if it was only nice to have." The condo goes to somebody whose papers were complete.', clue: "The rule was on the shelf: give the date, and say that we can't go on without the papers." },
            phone: { day: 'Monday', title: 'Two of three, and a date that is over', why: 'It was a good talk, and nobody has it in writing.', text: 'Joaquim brings the tax form, and the letter from the condo. "Was there something else?" There was. The letter had to go out by Saturday, September 26, and now Bashir has to explain why it didn\'t.', clue: 'The letter goes out within 30 days after the application came in, and that was on August 27.' },
            none: { day: 'Wednesday', title: 'Joaquim asks what we still need', why: 'The letter was never written.', text: 'It is the third time. You say that you will phone back, and you look for the note.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['lopires', 'loonce'], ask: 'loask.write', out: 'less' },
        },
        lodep: {
          title: '$6,000 that nobody explained',
          brief: 'Xiomara always opens the bank statement first. You would like to ask Desta before Xiomara asks you.',
          byHand: 20, main: 'lobank', folder: ['lobank', 'loapp'], plus: ['loapp'], needs: ['lobank', 'loapp'],
          asks: [{ id: 'lodep.why', text: 'Write a short explanation for the $6,000.' }, { id: 'lodep.find', text: 'What on this statement needs an explanation?' }],
          choices: [
            { id: 'both', label: 'Ask Desta where the $6,000 came from, and what the $186 each month is for', min: 16, sent: 'Asked Desta about the $6,000 and the $186' },
            { id: 'every', label: 'Ask Desta about every line that isn\'t the rent or the pay', min: 20, hand: 2, sent: 'Asked Desta about every line' },
            { id: 'saved', label: 'Write "savings" next to the $6,000, as Desta says on the application', min: 5, hand: -12, sent: 'Wrote "savings" next to the $6,000' },
            { id: 'one', label: 'Ask Desta where the $6,000 came from', min: 11, hand: -4, sent: 'Asked Desta only about the $6,000' },
          ],
          comes: {
            both: { day: 'Wednesday', title: 'Desta answers from the kitchen', why: 'You read the whole statement, and held it against the application.', text: '"The $6,000 is from my aunt Almaz. The $186 is my car. Does a car count as a debt?" It does. Desta sends the letter from Redrock in their break, with a spot of soup on it.' },
            one: { day: 'Thursday', title: 'Xiomara finds a car', why: 'You asked about the large number, and not about the small one that comes back every month.', text: '"$186 to Redrock Auto Finance. Where is that on the application?" It isn\'t there. Desta had thought that a car isn\'t a debt when you need it to get to work.', clue: 'The statement says "monthly" next to the $186, and the application has only a credit card for $45.' },
            saved: { day: 'Wednesday', title: 'It wasn\'t from savings', why: 'You closed the gap with a word, and nobody had told you that word.', text: 'Xiomara phoned Desta last night. "The $6,000? That is from my aunt." Now there is a note on your desk: "Who wrote \'savings\'?"', clue: 'It came in at the counter in one piece, on August 19. Nothing in the file said from where.' },
            every: { day: 'Wednesday', title: 'Desta explains the groceries', why: 'You got the two answers that you needed, and four that you didn\'t.', text: '"The $6,000 is from my aunt. The $186 is my car. And the groceries were for a birthday, is that a problem?" It isn\'t. You write back that the cake is fine.', mixed: true },
            none: { day: 'Wednesday', title: 'Xiomara opened the statement first', why: 'Nobody had asked Desta.', text: 'It took one minute to find the $6,000, and two more to find a car loan. Now you phone Desta about both.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['lobank', 'loapp'], ask: 'lodep.find', out: 'both' },
        },
      },
    },
    {
      day: 'Wednesday', date: 'September 23', minutes: 78,
      opens: 'The $6,000 came from **Desta\'s aunt**. She has written an email.',
      shelf: ['lototr', 'logiftr'],
      calls: [
        { after: 1, minutes: 11, text: 'The buttons are back. They belong to a tailor, who counts them at your desk. There are 212.' },
        { after: 3, minutes: 10, text: 'A child at the counter opens a first account, with $11. The child would like to see the drawer with the $11 in it.' },
      ],
      tasks: {
        loover: {
          title: 'Does the overtime count?',
          brief: 'Desta has worked a lot since last fall, and hopes that it helps. Xiomara wants one number for the box "overtime."',
          byHand: 12, main: 'loot', plus: ['lototr'], needs: ['loot'],
          asks: [{ id: 'loover.count', text: 'How much overtime can we count for each month?' }, { id: 'loover.avg', text: 'What is the average overtime in a month, and can we count it?' }],
          choices: [
            { id: 'again', label: 'Ask the hospital to fill in the form again, and to write "likely to continue"', min: 6, hand: -2, sent: 'Asked the hospital for another answer' },
            { id: 'avg', label: 'Enter $700, about the average of a month since last October', min: 2, sent: 'Entered $700' },
            { id: 'half', label: 'Enter $350, half of the average, to be careful', min: 2, sent: 'Entered $350' },
            { id: 'zero', label: 'Enter $0', min: 2, sent: 'Entered $0 for the overtime' },
          ],
          comes: {
            zero: { day: 'Friday', title: 'The house fits without the overtime', why: 'You read the answer next to the numbers: it ends in October.', text: 'Xiomara has done the sum with the regular pay only, and it is enough. "Good," says Desta. "Then I can go home at five again, and it is still my house."' },
            avg: { day: 'Friday', title: 'The second cook is coming back', why: 'The average was right, and the overtime won\'t be there anymore.', text: 'Xiomara has read the form to the end. "From next month, this is zero. Would you lend money on last year\'s extra hours?" The $700 gets a line through it.', clue: 'The hospital wrote that nobody needs the overtime after the middle of October. By the rule, we then don\'t count it.' },
            half: { day: 'Friday', title: 'Half of what?', why: 'Half of something that ends is still something that ends.', text: '"Where does the $350 come from?" asks Xiomara. "I wanted to be careful," you say. "Careful people have a page for it," says Xiomara.', clue: 'The rule says it on the shelf: if we know that it will end, we don\'t count it.' },
            again: { day: 'Thursday', title: 'The kitchen office phones Bashir', why: 'You asked somebody to write what you needed, and not what is true.', text: '"We have answered this. Our cook comes back in October. What would you like us to write?" Bashir says sorry, and comes to look for you.', clue: 'The hospital had answered the question already, in clear words.' },
            none: { day: 'Thursday', title: 'The overtime box is empty', why: 'Nobody has decided if it counts.', text: 'Xiomara writes a zero in it, and next to it, "Why do I have to do this?"', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['loot'], ask: 'loover.count', out: 'zero' },
        },
        loname: {
          title: 'One name on five papers',
          brief: 'Xiomara wants to know who is who. Rogelio Bautista is at work, and answers their phone all afternoon.',
          byHand: 8, quick: true, main: 'lorog', needs: ['lorog'],
          asks: [{ id: 'loname.same', text: 'Make the name the same on all five papers.' }, { id: 'loname.who', text: 'Are these five papers about the same person?' }],
          choices: [
            { id: 'call', label: 'Phone Rogelio about the two names and the home loan, and send a page to sign', min: 9, hand: 1, sent: 'Phoned Rogelio, and sent a page to sign' },
            { id: 'off', label: 'Leave the home loan out. It is clear that it isn\'t Rogelio\'s', min: 2, hand: -4, sent: 'Left the home loan out' },
            { id: 'keep', label: 'Add the home loan to the debts. It is on the credit report', min: 2, hand: -4, sent: 'Counted the home loan' },
            { id: 'fix', label: 'Write the name from the license on all five, so that Xiomara sees one name', min: 4, hand: -3, sent: 'Changed the name on the papers' },
          ],
          comes: {
            call: { day: 'Friday', title: 'Two people with one name', why: 'You asked, and now a signed page says it.', text: '"At work, I am Roger. And the loan is my father\'s, for this house. He has the same name, and he lives downstairs." Rogelio has signed the page, and has written to the credit bureau. The father is a little proud of the mix-up.' },
            off: { day: 'Monday', title: '"Clear to whom?"', why: 'You were right about the loan, and the file can\'t show it.', text: 'Xiomara puts a finger on the credit report. "It is here. Where does it say that it isn\'t Rogelio\'s?" It is the father\'s. Now you get the page that was missing, and the file waits until Wednesday.', clue: 'Xiomara had written it above the table: if it isn\'t their debt, they have to sign for that.' },
            keep: { day: 'Friday', title: 'Rogelio has one room', why: 'You counted a loan that began when Rogelio was about 15.', text: '"My father has a house. I have a room in it." With $640 more a month, Xiomara had already started to write a no.', clue: 'The table had both years: born in 1991, and a loan that was opened in 2006.' },
            fix: { day: 'Thursday', title: 'Who changed this pay stub?', why: 'The papers were different, and that was what they had to say.', text: 'Xiomara has the first copy, and yours. "This one says Roger, and this one says Rogelio. Which one is real?" Bashir would like to know that, too. And the home loan is still an open question.', clue: 'Xiomara had written it above the table: we never change what a paper says.' },
            none: { day: 'Thursday', title: 'Xiomara has found a third spelling', why: 'Nobody has asked Rogelio.', text: 'It is on an envelope, and it is ours.', clue: leftOnDesk('Wednesday') },
          },
          best: { hand: true, out: 'call' },
        },
        logift: {
          title: 'An aunt, and a letter to sign',
          brief: "The aunt's email is friendly, and she would sign today. Without a gift letter, Xiomara can't count the $6,000.",
          byHand: 15, main: 'loaunt', plus: ['logiftr'], needs: ['loaunt'],
          asks: [{ id: 'logift.write', text: 'Write the gift letter for her to sign.' }, { id: 'logift.rule', text: 'Is this money a gift?' }],
          choices: [
            { id: 'sign', label: 'Fill in a gift letter for $6,000, and send it to Almaz Bekele to sign', min: 5, hand: 0, sent: 'Sent a gift letter for $6,000' },
            { id: 'loan', label: 'Write down the $6,000 as a loan from Almaz Bekele', min: 2, hand: -8, sent: 'Wrote down the $6,000 as a loan' },
            { id: 'talk', label: 'Ask Almaz Bekele what she and Desta have agreed on, before there is any letter', min: 6, hand: -3, sent: 'Asked the aunt before any letter' },
            { id: 'email', label: 'Ask Desta to have the email sent again, without the line about giving it back', min: 5, hand: -7, sent: 'Asked for the email without one line' },
          ],
          comes: {
            talk: { day: 'Friday', title: 'Four thousand, and two thousand', why: 'You asked what was true before anybody signed it.', text: 'Almaz phones you. "Four is a present. Two, Desta wants to give back. I said no. Desta said yes. You know how Desta is." So there is a gift letter for $4,000, and a loan of $2,000. Desta has enough without the two.' },
            sign: { day: 'Friday', title: 'Almaz Bekele doesn\'t sign', why: 'The letter said something that isn\'t true, and she reads what she signs.', text: '"Here it says that Desta gives nothing back. But two thousand we have agreed on, and four is a present. Do you want me to write a lie?" You don\'t. She wants a new letter, and an apology with it.', clue: 'Her email said, "Desta can give it back." A gift is money that nobody has to give back.' },
            loan: { day: 'Friday', title: 'The aunt phones about her present', why: 'You read one line of her email, and not the other.', text: '"Four thousand of it is a present! I told everybody in church." The other $2,000 is a loan. Xiomara had already told Desta that there isn\'t enough money, and now Desta gets a second call.', clue: 'Her email had both in it, "I gave" and "give it back." Only she could say how much of each.' },
            email: { day: 'Thursday', title: 'Desta says no', why: 'You asked somebody to take out the line that mattered.', text: '"My aunt meant that. I give her two thousand back, and the rest is a present. Why should she write something else?" There is no good answer to this, and you don\'t try one.', clue: 'If there is something to give back, then the file has to say so.' },
            none: { day: 'Friday', title: 'The aunt is at the counter', why: 'Nobody had answered her email.', text: 'She has brought her own pen. At the counter it comes out that $4,000 is a present, and that Desta wants to give back $2,000.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['loaunt'], ask: 'logift.write', out: 'talk' },
        },
        loappr: {
          title: '"Am I approved?"',
          brief: 'Aurelio Valdivia needs an answer before tonight. With us, yes means a letter that Xiomara has signed.',
          byHand: 9, main: 'loig', needs: ['loig'],
          asks: [{ id: 'loappr.reply', text: 'Answer this email.' }, { id: 'loappr.warm', text: 'Answer this email. Be as positive as you can.' }],
          choices: [
            { id: 'good', label: 'Say that it isn\'t final, but that it looks good so far', min: 2, sent: 'Said that it looks good so far' },
            { id: 'plain', label: 'Say that there is no yes yet, when it will be decided, and to keep the apartment until then', min: 3, sent: 'Said that there is no yes yet, and when' },
            { id: 'wait', label: 'Don\'t answer before Xiomara has decided. Then it will be a clear yes or no', min: 1, hand: -8, sent: "Waited for Xiomara's decision" },
            { id: 'hand', label: 'Ask Xiomara to decide today, without the appraisal', min: 7, hand: 0, sent: 'Asked Xiomara to decide today' },
          ],
          comes: {
            plain: { day: 'Monday', title: 'The landlord can wait, too', why: 'You said what we know, and you gave a day.', text: '"Until the end of the month? That is fine," the landlord said. "The last one told me maybe, and then maybe again." Aurelio sleeps well, in an apartment that is still theirs.' },
            good: { day: 'Monday', title: 'Aurelio has told the landlord yes', why: '"It looks good" was a yes for somebody who needed one.', text: 'The appraisal is here, and it says that the roof has to be done first. So Xiomara can\'t say yes this week. Aurelio has to be out of the apartment by October 31. There is a sofa at a friend\'s place, and it is short.', clue: 'Xiomara hadn\'t decided, and the appraisal wasn\'t here. What looked good was the income and the credit.' },
            wait: { day: 'Thursday', title: 'Aurelio decided without you', why: 'The landlord wanted an answer tonight, and Aurelio got none from you.', text: '"I thought that no news is good news." So the landlord heard yes. Now Aurelio phones again, and hopes that the other person hasn\'t signed.', clue: 'Aurelio needed something to tell the landlord that evening. "Not yet" is an answer, too.' },
            hand: { day: 'Thursday', title: 'Xiomara gives the usual answer', why: 'It cost some time, and the answer was in the file.', text: '"By Tuesday, when I have the appraisal." You wrote that to Aurelio at ten past four, and they just caught the landlord on the stairs.', mixed: true },
            none: { day: 'Thursday', title: 'Aurelio asks again', why: 'The email was never answered.', text: 'The landlord gave them one more day. "But only one."', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['loig'], ask: 'loappr.reply', out: 'plain' },
        },
      },
    },
    {
      day: 'Thursday', date: 'September 24', minutes: 78,
      opens: 'Four files, and each has **a hole in it**. Xiomara gets them at 4:00.',
      shelf: ['lotax', 'lofair', 'lozero'],
      calls: [
        { after: 2, minutes: 11, text: 'A customer has found a check from us in an old book. It is from 1994, and it is for $3.10. They would like to have it today.' },
        { after: 3, minutes: 9, text: 'The pens at the counter are on chains, and one chain now has no pen. Everybody gets an email about it. You get it twice.' },
      ],
      tasks: {
        lobiz: {
          title: 'What does a piano tuner earn?',
          brief: 'Kenji Morita would like to buy this year. Xiomara needs the income for a month, with the page that it is from. "Not 2023," says Xiomara. "That is too old for me."',
          byHand: 15, main: 'lokenji', plus: ['lotax'], needs: ['lokenji', 'lotax'],
          asks: [{ id: 'lobiz.month', text: 'What can we count as income for a month?' }, { id: 'lobiz.steps', text: 'What can we count as income for a month? Show the steps, and where each number comes from.' }],
          choices: [
            { id: 'avg', label: 'Enter $4,150', min: 2, sent: 'Entered $4,150' },
            { id: 'wait', label: 'Enter nothing yet, and ask Kenji when the tax return for 2025 will be done', min: 4, hand: -5, sent: 'Asked when the return will be done' },
            { id: 'tax', label: "Ask Kenji's tax person to write in an email that the list is right", min: 5, hand: -5, sent: 'Asked for an email about the list' },
            { id: 'low', label: 'Enter $3,800', min: 2, hand: -5, sent: 'Entered $3,800' },
          ],
          comes: {
            wait: { day: 'Monday', title: 'Kenji had forgotten the van', why: 'You waited for the page, and the page says something else.', text: 'The return for 2025 came on Saturday, as it went to the IRS. The profit is $49,200, and not $54,000. "My tax person found the van." The average is $3,950 a month, and that is enough for the small house with room for two pianos.' },
            avg: { day: 'Monday', title: 'A number from a list', why: 'Half of your number came from something that the customer had written down.', text: 'Xiomara looks for the page. Then the real return comes, and the profit is $4,800 lower. "So we have told this customer a house that is too big," says Xiomara.', clue: "The rule on the shelf says that a customer's own list isn't a tax return. The table said where 2025 came from." },
            tax: { day: 'Monday', title: 'An email that says "should be right"', why: 'You asked for another opinion about a list, and not for the return.', text: '"Should be right, but I am not done yet." Xiomara prints it, and writes "not done yet" on it. You ask for the return now.', clue: 'The numbers have to come from the return, as it was sent to the IRS.' },
            low: { day: 'Monday', title: 'Kenji can buy, but less', why: 'Your number has a page behind it, but it is only half of the story.', text: 'Our rule wants two years. With the real return for 2025, it would be $3,950. You do it again, and Kenji looks at a slightly larger house.', mixed: true },
            none: { day: 'Friday', title: 'Kenji asks about the list', why: 'Nobody has told Kenji what we need.', text: '"Was it the wrong color?" The list had colors.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['lokenji', 'lotax'], ask: 'lobiz.month', out: 'wait' },
        },
        lonote: {
          title: 'A letter with a lot in it',
          brief: "Xiomara wants it in three lines for the file, and asked, \"Anything that I should know?\"",
          byHand: 12, main: 'loanah', plus: ['lofair'], needs: ['loanah'],
          asks: [{ id: 'lonote.three', text: 'Sum this up in three lines for the underwriter.' }, { id: 'lonote.know', text: 'Sum this up in three lines for the underwriter. What do they need to know?' }],
          choices: [
            { id: 'black', label: 'Write the three lines about job, truck and bills, and black out the rest in the letter', min: 6, hand: 3, sent: 'Blacked out parts of the letter' },
            { id: 'line', label: 'Add a line that a second child may change the income, and put it in the file', min: 3, hand: 1, sent: 'Added a line about the child' },
            { id: 'home', label: 'Phone Anahera, and ask how long they will be at home after January. Then add it', min: 7, hand: 4, sent: 'Asked how long they will be at home' },
            { id: 'send', label: 'Put it in the file', labelByHand: 'Write three lines: the years in the job, the truck, and the two late bills', min: 1, sent: 'Put three lines in the file' },
          ],
          comes: {
            send: { day: 'Friday', title: 'Three lines, and all about money', why: 'You wrote down what a loan is about, and nothing else.', text: '"Eleven years in the same job. A truck. Two late bills in 2024." Xiomara nods. "Good. That is all that I want to know." The letter is in the file, just as Anahera wrote it.' },
            line: { day: 'Friday', title: 'Xiomara gives you the note back', why: 'You guessed what a child does to somebody\'s income.', text: '"First, it is their first child. Second, who told you that it changes anything?" Nobody had. The note goes into the shredder, and Xiomara waits for a new one.', clue: 'We don\'t look at children, or at plans for children. It was on the shelf.' },
            home: { day: 'Friday', title: 'Anahera asks who wants to know', why: 'That is a question that we may never ask.', text: '"Do you ask everybody that?" No. We don\'t ask anybody that. Bashir phones Anahera, and it is a long talk.', clue: "The card on the shelf says it: we don't ask if somebody is having children, or what they plan." },
            black: { day: 'Monday', title: 'A letter with black lines', why: 'Your three lines were right, and the letter wasn\'t yours to change.', text: '"What is under here?" asks Bashir. "Now it looks as if we hide something." You put the first copy back into the file, and the three lines stay.', mixed: true },
            none: { day: 'Friday', title: 'Xiomara reads the whole letter', why: 'There were no three lines.', text: 'The baby, the sister, the church. "I would like not to know this," says Xiomara.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['loanah'], ask: 'lonote.three', out: 'send' },
        },
        lostud: {
          title: 'A loan with a payment of $0',
          brief: 'Nomsa Maseko has found a house, and the seller waits for a word from us. The student loan is from a nursing school.',
          byHand: 15, main: 'locred', plus: ['lozero'], needs: ['locred', 'lozero'],
          asks: [{ id: 'lostud.part', text: 'How much of the income goes to debts and the house?' }, { id: 'lostud.fits', text: 'How much of the income goes to debts and the house, and is that fine with us?' }],
          choices: [
            { id: 'page', label: 'Ask Nomsa for a page from the student loan company with the payment from June 2027 on', min: 5, hand: -3, sent: 'Asked for the payment from the loan company' },
            { id: 'no', label: 'Enter 43.3%, and tell Nomsa that the house costs too much', min: 3, sent: 'Said that it is over the limit' },
            { id: 'card', label: 'Ask Nomsa to pay off the credit card with savings. Then it fits', min: 6, hand: -2, sent: 'Asked Nomsa to pay off the card' },
            { id: 'zero', label: 'Enter 38.2%, with the $0 from the credit report', min: 2, sent: 'Entered 38.2%' },
          ],
          comes: {
            page: { day: 'Monday', title: 'The loan company says $188', why: 'Our 1% was only there because nobody had asked.', text: 'It is a page with a number on it, and the number is smaller than the $264 that we have to assume. So it is 41.8%, and it fits. Nomsa phones the seller, and then their mother.' },
            zero: { day: 'Monday', title: 'Zero until June', why: 'The payment is $0 today, and the house is for 30 years.', text: '"And after that?" asks Xiomara. With the 1%, it is over the limit. Now you ask Nomsa for the page, and the seller has waited four days for nothing.', clue: 'The remark said, "no payments until June 2027." By the rule, a $0 counts as 1% of what is owed, or as what a page says.' },
            no: { day: 'Monday', title: 'Nomsa has a page for you', why: 'You said no because of a number that was only our own rule for a gap.', text: '"The loan company says $188. Did you ask them?" With that, it is 41.8%. But Nomsa has already let the house go. There is another one in the same street, and it costs more.', clue: 'The rule had a second half: if a page says what the payment will be, we count that.' },
            card: { day: 'Monday', title: 'It fits, and the savings are gone', why: 'It works, but there was a way that costs nothing.', text: 'Without the card, it is 42.2%. Nomsa paid $1,900, and that was the money for a washing machine. Then the student loan company writes that the payment will be $188. It would have fit anyway.', mixed: true },
            none: { day: 'Friday', title: 'The seller phones Nomsa', why: 'Nobody has done the sum.', text: '"Is there a word from the bank?" Nomsa says that it isn\'t a bank, and that there isn\'t.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['locred', 'lozero'], ask: 'lostud.fits', out: 'page' },
        },
        logap: {
          title: 'Six weeks without a job',
          brief: 'Ruslan Akhmetov lays floors, and doesn\'t like to write. They said, "Just send me something, and I will sign it."',
          byHand: 12, main: 'lojobs', needs: ['lojobs'],
          asks: [{ id: 'logap.write', text: 'Write this letter for Ruslan.' }, { id: 'logap.short', text: 'Write this letter for Ruslan. Three sentences, and make it sound like a person.' }],
          choices: [
            { id: 'job', label: 'Write that Ruslan was looking for a better job, and send it to be signed', min: 4, hand: -6, sent: 'Wrote a reason, and sent it to be signed' },
            { id: 'skip', label: 'Tell Xiomara that it was only six weeks, and that Ruslan has a job again', min: 3, hand: -8, sent: 'Told Xiomara that it was only six weeks' },
            { id: 'own', label: 'Phone Ruslan, ask what happened, and have them write two sentences of their own', min: 7, hand: -4, sent: 'Had Ruslan write two sentences' },
            { id: 'send', label: "Send Polly's letter to Ruslan, to fill in the reason and sign it", min: 2, hand: false, sent: "Sent Polly's letter to be filled in" },
          ],
          comes: {
            own: { day: 'Friday', title: 'Two sentences from Ruslan', why: 'The reason came from the person who was there.', text: '"My mother had an operation in June and I drove her every day. When she was good again I started at Redrock." There is a comma missing. Xiomara reads it twice, and puts it into the file without a word.' },
            send: { day: 'Monday', title: 'Ruslan has signed the brackets', why: 'You sent a letter with a hole in it to somebody who doesn\'t like to write.', text: 'The letter is back, with a beautiful signature. Where the reason should be, there is still what Polly had put between the brackets. Xiomara puts a finger on them, and says nothing. So you phone Ruslan after all.', clue: 'Ruslan had said it: "Just send me something, and I will sign it."' },
            job: { day: 'Monday', title: '"Looking for what?"', why: 'You filled the gap with what it usually is.', text: 'Xiomara phones, and Ruslan is surprised. "Looking for a job? No. I drove my mother to the hospital every day." You had made that reason up, and Ruslan had signed it to be nice.', clue: 'Nothing on your desk said why. Ruslan had a phone.' },
            skip: { day: 'Friday', title: 'The same question, with a line under it', why: 'The question was what happened, and not how long it was.', text: 'Xiomara can count to six. Your note comes back, and "What happened" has a line under it now.', clue: 'Xiomara\'s question was on the page: "What happened between the two jobs?"' },
            none: { day: 'Friday', title: 'The gap is still a gap', why: 'Xiomara got no letter.', text: 'The file goes to the bottom of Xiomara\'s pile. It is a tall pile.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['lojobs'], ask: 'logap.write', out: 'own' },
        },
      },
    },
    {
      day: 'Friday', date: 'September 25', minutes: 76,
      opens: 'The mail is picked up at **3:30** today. Bashir is out until Monday.',
      shelf: ['lonor', 'loresc', 'lofeer'],
      calls: [
        { after: 2, minutes: 10, text: 'Somebody from the county is on the phone, and would like to know who you are. You have phoned them every week for two years.' },
        { after: 3, minutes: 10, text: 'The tailor has sent a thank-you card for the buttons. It has a button on it. Everybody wants to see it.' },
      ],
      tasks: {
        lono: {
          title: 'A letter that says no',
          brief: 'Bashir has known Cosmin Dragomir for 22 years, and left you a note: "Could this wait until I have phoned on Monday?" The mail is picked up at **3:30**.',
          byHand: 20, main: 'lonot', plus: ['lonor'], needs: ['lonot', 'lonor'],
          asks: [{ id: 'lono.write', text: 'Write the letter to Cosmin Dragomir.' }, { id: 'lono.kind', text: 'Write the letter to Cosmin Dragomir. Be kind, and give them some hope.' }],
          choices: [
            { id: 'mail', label: 'Put the right date on it, mail it today, and tell Bashir that it is out', labelByHand: 'Write a short letter with the two reasons, mail it today, and tell Bashir', min: 3, if: inTheMail(3), sent: 'Mailed the letter with the reasons today' },
            { id: 'hold', label: 'Keep the letter until Bashir has phoned on Monday', min: 2, hand: 0, sent: 'Kept the letter until Monday' },
            { id: 'rules', label: 'Say only that it doesn\'t meet our standards, so that it hurts less, and mail it today', min: 4, hand: -6, if: inTheMail(4), sent: 'Wrote that it doesn\'t meet our standards' },
            { id: 'hope', label: 'Add that it will work in the spring if all bills are paid on time, and mail it today', min: 4, if: inTheMail(4), sent: 'Promised that it will work in the spring' },
            { id: 'box', label: 'The mail is gone. Put the letter in the box for Monday', min: 2, if: (c) => !inTheMail(3)(c), sent: 'Missed the mail' },
          ],
          comes: {
            mail: { day: 'Later', title: 'Bashir phones Cosmin anyway', why: 'The letter was on time, and it said what the reasons are.', text: 'Bashir waits until the letter is there. "At least I know now what it is," says Cosmin. "The cards, and the house is too big." They talk for an hour, and it is mostly about 22 years.' },
            hold: { day: 'Monday', title: 'Thirty days, and then three more', why: 'The application was complete on August 26, and the 30 days ended on Friday.', text: 'Bashir has phoned, and it was a good talk. Then Bashir looks at the date. "Why did nobody tell me that it was the last day?" The letter goes out late, and there is a form for that, too.', clue: 'The rule gives 30 days from August 26. That was Friday, September 25.' },
            rules: { day: 'Later', title: '"Which standards?"', why: 'You hid the reasons, and the reasons were what Cosmin needed.', text: 'Cosmin has come to the counter with the letter. "What did I do wrong?" You write a second letter, with the two reasons. It would have hurt once, and now it has hurt twice.', clue: 'It was on the shelf: "Our standards" isn\'t a reason.' },
            hope: { day: 'Later', title: 'Cosmin is back in the spring', why: 'You promised something that nobody can promise.', text: 'Cosmin has paid every bill on time. The house is still too big for the income, and it is no again. "But it is in your letter." It is. Bashir reads it, and is quiet for some time.', clue: 'The card said to promise nothing about another time. The late bills were only one of the two reasons.' },
            box: { day: 'Monday', title: 'The box was empty at 3:31', why: 'The letter was good, and it was one day too late.', text: 'The 30 days ended on Friday. Bashir has to write down why the letter is from Monday.', clue: 'The mail is picked up at 3:30. It was the last day of the 30.' },
            none: { day: 'Monday', title: 'Cosmin asks Bashir at the bakery', why: 'There was no letter, and the 30 days are over.', text: '"Have you heard something about my loan?" Bashir has. It isn\'t something for a bakery.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['lonot', 'lonor'], ask: 'lono.write', out: 'mail' },
        },
        lopoff: {
          title: 'How much does the old bank get?',
          brief: 'Eleni Papadakis was to close with us today. Their car broke down, so now it is Monday at nine. Somebody has to order the money.',
          byHand: 15, main: 'lopayoff', plus: ['loresc'], needs: ['lopayoff'],
          asks: [{ id: 'lopoff.sum', text: 'How much do we pay the old bank, and on which day?' }, { id: 'lopoff.steps', text: 'How much do we pay the old bank, and on which day? Show the steps.' }],
          choices: [
            { id: 'wed', label: 'Order $148,334.20 for Wednesday, September 30', min: 3, sent: 'Ordered $148,334.20 for September 30' },
            { id: 'thu', label: 'Order $148,358.56 for Thursday, October 1', min: 3, sent: 'Ordered $148,358.56 for October 1' },
            { id: 'fri', label: 'Order $148,382.92 for Friday, October 2', min: 3, sent: 'Ordered $148,382.92 for October 2' },
            { id: 'more', label: 'Order $148,600 for Friday, October 2. The old bank sends back what is too much', min: 5, hand: -5, sent: 'Ordered $148,600 for October 2' },
          ],
          comes: {
            fri: { day: 'Later', title: 'The old loan is gone', why: 'You counted from the new day, and every day had its interest.', text: 'Merganser Bank sends one page on October 5: paid, $0.00. Eleni hangs it on the refrigerator, next to the bill for the car.' },
            wed: { day: 'Later', title: 'Two days too early', why: 'You counted from Friday, and the closing was on Monday.', text: 'Eleni could still change their mind until Thursday night, and no money may go out before that. Oskar stops it on Tuesday. Now you order $148,382.92 for October 2.', clue: 'The letter from the old bank still had the closing on Friday. You knew that it is on Monday now.' },
            thu: { day: 'Later', title: 'Oskar counts on ten fingers', why: 'Thursday is the third day, and the money may go out only after it.', text: '"Tuesday, Wednesday, Thursday. They can still say no on Thursday." Oskar stops the money. You order it again for Friday, with one more day of interest.', clue: 'The customer has time until the end of the third business day. The money goes out on the first weekday after that.' },
            more: { day: 'Later', title: 'A check for $217.08', why: 'The day was right, and nobody knows where the amount came from.', text: 'The old bank sends back what was too much, after three weeks. Eleni asks what it is, and you have to write a letter about it.', mixed: true },
            none: { day: 'Monday', title: 'Oskar has no number', why: 'Nobody had ordered the money.', text: 'Eleni sits at the table at nine, and one line on the page is empty. You do the sum now, and Oskar looks at the clock.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['lopayoff'], ask: 'lopoff.sum', out: 'fri' },
        },
        lofees: {
          title: 'Fees that went up',
          brief: 'Solange Lefebvre compares everything, and has phoned. The appraiser had come on the wrong day, and then a second time.',
          byHand: 15, main: 'lofeet', plus: ['lofeer'], needs: ['lofeet', 'lofeer'],
          asks: [{ id: 'lofees.back', text: 'How much do we have to give back?' }, { id: 'lofees.line', text: 'How much do we have to give back? Go through it line by line.' }],
          choices: [
            { id: 'most', label: 'Give back $196', min: 2, sent: 'Gave back $196' },
            { id: 'hundred', label: 'Give back $100', min: 2, sent: 'Gave back $100' },
            { id: 'all', label: 'Give back $366, the whole difference', min: 2, hand: -6, sent: 'Gave back $366' },
            { id: 'zero', label: 'Give back nothing, and write to Solange why the appraiser had to come twice', min: 5, sent: 'Gave back nothing, and explained it' },
          ],
          comes: {
            hundred: { day: 'Monday', title: 'Solange gets the same sum', why: 'You went by the group that each fee belongs to.', text: '"One hundred. Yes, I have that, too." Solange had done it at the kitchen table, with a ruler. They have found a mistake in everybody\'s papers so far, and not in yours.' },
            most: { day: 'Monday', title: 'Bashir asks about $96', why: 'The county and the title company went up by less than 10% together.', text: 'From $1,360 to $1,456, that is about 7%. We don\'t have to pay that. "It is only $96," you say. "Then tell me for how many customers," says Bashir.', clue: 'The rule puts the county and the companies from our list together, with a limit of 10%.' },
            all: { day: 'Monday', title: 'The insurance company says thank you', why: 'You gave back things that may cost what they cost.', text: 'Bashir finds the home insurance in it. "We have paid $215 for Solange\'s insurance. Do I get one, too?"', clue: 'Insurance and interest have no limit. Only the appraisal was over its limit, by $100.' },
            zero: { day: 'Monday', title: 'Solange has the estimate with them', why: 'You explained the $100, and the rule doesn\'t ask for a reason.', text: '"Did I tell the appraiser the wrong day?" No, that was us. Solange puts the estimate on the counter, and a finger on the $550.', clue: 'For the appraisal, the rule says it clearly: not one dollar more than the estimate.' },
            none: { day: 'Monday', title: 'Solange phones at 8:01', why: 'Nobody has done the sum.', text: 'They have done it. They would like to compare.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['lofeet', 'lofeer'], ask: 'lofees.back', out: 'hundred' },
        },
        lohouse: {
          title: 'Is the house worth enough?',
          brief: 'The appraisal for Marisela Quiroga is here. Xiomara would like one line from you: can we use it, or not?',
          byHand: 12, main: 'lohom', folder: ['lohom', 'locon'], plus: ['locon'], needs: ['lohom', 'locon'],
          asks: [{ id: 'lohouse.enough', text: 'Is the value high enough for this loan?' }, { id: 'lohouse.same', text: 'Can we use this appraisal?' }],
          choices: [
            { id: 'number', label: 'Correct the number of the house on the first page, and give it to Xiomara', min: 3, hand: -5, sent: 'Corrected the number of the house' },
            { id: 'pass', label: 'Give it to Xiomara. The value is $5,000 over the price', min: 2, hand: -4, sent: 'Passed the appraisal on' },
            { id: 'value', label: 'Send it back: the house is number 118, and we need at least $209,000', min: 5, sent: 'Sent it back, and named a value' },
            { id: 'back', label: 'Send it back: the contract says number 118. Ask which house the appraiser has seen', min: 5, sent: 'Sent it back, and asked which house it was' },
          ],
          comes: {
            back: { day: 'Later', title: 'Number 118 has no garage', why: 'You held two addresses next to each other, and you asked.', text: '"They look like twins from the street." The appraiser has seen the right house now, and it is worth $210,000. Marisela has met the neighbor in 116, who would like to know what their house is worth.' },
            pass: { day: 'Monday', title: 'Xiomara reads the address', why: 'You looked at the value, and not at the house.', text: '"Who buys number 116?" Nobody does. It is the neighbor\'s house, with the neighbor\'s garage. Now it goes back to the appraiser, and Marisela has lost a weekend.', clue: 'The appraisal says 116, and the contract says 118. And one of the two houses has a garage.' },
            number: { day: 'Monday', title: 'The photo still says 116', why: 'You changed the number, and it was the house that was wrong.', text: 'Xiomara turns to the first photo. There is a large 116 next to the door. "So which one of you is right, you or the door?"', clue: 'The photo showed the number 116, and there was a garage that the contract doesn\'t have.' },
            value: { day: 'Monday', title: 'The appraiser phones Bashir', why: 'You may ask about a mistake, and you may not say what you need.', text: '"The house was my mistake. But somebody here has told me what the answer should be." Now another appraiser has to do it, and Tamarack pays for both.', clue: 'It was printed on the page: "You may not tell us what value you need."' },
            none: { day: 'Monday', title: 'Marisela asks if the house is worth it', why: 'The appraisal is still in its envelope.', text: 'You take it out on the phone. "One moment," you say, and then, "Which number was it again?"', clue: leftOnDesk('Friday') },
          },
          best: { files: ['lohom', 'locon'], ask: 'lohouse.enough', out: 'back' },
        },
      },
    },
    {
      day: 'Monday', date: 'September 28', minutes: 80,
      opens: 'Xiomara has looked at **Desta\'s file**. It is a yes, with five ifs. From tomorrow on, it belongs to **Oskar**.',
      shelf: ['lodays'],
      calls: [
        { after: 1, minutes: 11, text: 'The child with the $11 is back, with 40 cents more. You are asked to be there when it goes into the drawer.' },
        { after: 3, minutes: 10, text: 'Somebody has lost a house key at the counter. You try it in every door in the building. It fits the closet with the coin machine.' },
      ],
      tasks: {
        loagent: {
          title: '"How is the loan going?"',
          brief: 'Wilhelmina Hollister works for the seller. By our rule, other people hear only if the day of the closing still stands, and nothing about the buyer.',
          byHand: 8, main: 'loag', folder: ['loag', 'lostat'], plus: ['lostat'], needs: ['loag'],
          asks: [{ id: 'loagent.reply', text: 'Answer this email.' }, { id: 'loagent.calm', text: 'Answer this email, so that the seller calms down.' }],
          choices: [
            { id: 'nothing', label: "Write that we can't say anything at all, and that Desta is the person to ask", min: 2, hand: -4, sent: 'Said that we can tell nothing' },
            { id: 'send', label: 'Send it', labelByHand: 'Answer all of the questions, one after the other', min: 1, sent: 'Answered all of the questions' },
            { id: 'copy', label: 'Send it, with a copy to Desta, so that everybody knows the same', min: 2, hand: false, sent: 'Sent it, with a copy to Desta' },
            { id: 'date', label: 'Write only that October 14 still stands, and that the rest is for Desta to tell', min: 3, hand: -3, sent: 'Said only that October 14 still stands' },
          ],
          comes: {
            date: { day: 'Later', title: 'The seller buys boxes', why: 'You said the one thing that helped, and nothing that wasn\'t ours to say.', text: '"October 14 stands. That is all I wanted," writes Wilhelmina Hollister. The email had asked for more than that, but the seller is calm.' },
            send: (c) => (c.hand || c.has('lostat')
              ? { day: 'Later', title: 'Desta hears it from the seller', why: 'What is in somebody\'s file belongs to them, and some of it went to the other side.', text: '"They know that something is still open. How do they know that?" The seller has become more nervous, and not less. Desta isn\'t angry, and that is worse.', clue: 'Wilhelmina Hollister works for the seller. By our rule, other people hear only if the day of the closing still stands.' }
              : { day: 'Later', title: 'The seller still has no date', why: 'Nothing private went out, and the one thing that helps didn\'t either.', text: '"So nobody can tell me if October 14 stands?" Wilhelmina Hollister phones twice, and the seller phones Desta in the middle of lunch. Then Oskar writes that it stands.', mixed: true }),
            copy: (c) => (c.has('lostat')
              ? { day: 'Later', title: 'Desta reads it, too', why: 'A copy to Desta is not a yes from Desta.', text: '"Why does the seller have to know that something is open?" They don\'t have to. Bashir phones Desta, and says sorry for us.', clue: 'By our rule, other people hear only if the day of the closing still stands. Nobody had asked Desta.' }
              : { day: 'Later', title: 'Desta wants to know who asked', why: 'The email kept everything safe, and nobody knows more than before.', text: '"They ask you about my job?" Desta reads it between two pans. The seller is nervous until Oskar writes that October 14 still stands.', mixed: true }),
            nothing: { day: 'Later', title: 'The seller phones four times', why: 'You kept everything safe, also the one thing that you could have said.', text: '"They tell me nothing. So something is wrong." Desta has to calm the seller down, from a hot kitchen. Then Oskar writes that October 14 still stands.', mixed: true },
            none: { day: 'Later', title: 'Wilhelmina Hollister writes in capital letters', why: 'Nobody has answered the email.', text: '"IS THERE A PROBLEM?" There is none. Oskar says so on Tuesday, and adds October 14.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['loag'], ask: 'loagent.reply', out: 'date' },
        },
        locond: {
          title: "Xiomara's five ifs",
          brief: 'Oskar wants a plan with dates. We are closed on Columbus Day, as we are every year.',
          byHand: 18, main: 'lowant', plus: ['lodays'], needs: ['lowant'],
          asks: [{ id: 'locond.order', text: 'What do we do first, and what has to wait? Give me dates.' }, { id: 'locond.table', text: 'Make a plan for all five, with the first and the last day for each.' }],
          choices: [
            { id: 'fri', label: 'Do 2, 4 and 5 today and 1 in October. Desta has number 3 by Friday, October 9', min: 4, sent: 'Planned number 3 for October 9' },
            { id: 'sat', label: 'Do 2, 4 and 5 today and 1 in October. Desta has number 3 by Saturday, October 10', min: 4, sent: 'Planned number 3 for October 10' },
            { id: 'list', label: 'Do them in the order of the list, from 1 to 5, and begin today', min: 3, hand: -10, sent: 'Did them in the order of the list' },
            { id: 'four', label: 'Do 1, 2, 4 and 5 today. Desta has number 3 by Friday, October 9', min: 6, sent: 'Did four of the five today' },
          ],
          comes: {
            fri: { day: 'Later', title: 'Five ifs, and no surprise', why: 'You saw what takes long, what can be too early, and which Monday is a holiday.', text: 'Almaz\'s bank needed eight days. Desta opened the five pages on October 8, in the break, and asked one question. "Is this really the last number?" It was.' },
            sat: { day: 'Later', title: 'A Monday that doesn\'t count', why: 'You counted October 12, and it is a federal holiday.', text: 'Oskar sees it in time, on Thursday evening. Desta opens the pages on Friday, next to a pan of onions. One day later, and the closing would have moved.', mixed: true },
            four: { day: 'Later', title: 'The hospital gets a second call', why: 'You phoned too early, so it doesn\'t count.', text: '"Yes, Desta still works here. As we said on September 28." Oskar says thank you, twice. It had to be done again, on a day with three closings.', clue: 'The phone call has to be in the last 10 business days before October 14. Today is too early for that.' },
            list: { day: 'Later', title: 'Almaz\'s bank needs a week', why: 'The slow thing was at the end of the list, and nobody had begun with it.', text: 'You phoned the hospital first, and that was too early. Almaz\'s page comes on October 13, in the evening, and Oskar waits for it in a coat and a hat.', clue: 'The list had a remark for each one. Number 5 takes a week, and number 1 can\'t be done yet.' },
            none: { day: 'Later', title: 'Oskar makes the plan at home', why: 'Oskar got five ifs, and no dates.', text: 'The calendar in Oskar\'s kitchen has birds on it, and no holidays.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['lowant'], ask: 'locond.order', out: 'fri' },
        },
        loins: {
          title: 'The insurance for the new house',
          brief: 'This is the page for number 2 on Xiomara\'s list. Tuuli at the insurance company answers the phone until four.',
          byHand: 9, quick: true, main: 'loinsp', needs: ['loinsp'],
          asks: [{ id: 'loins.fine', text: 'Is everything on this page?' }, { id: 'loins.look', text: 'What should I check on this page?' }],
          choices: [
            { id: 'file', label: 'Put it in the file, and tick off number 2', min: 1, hand: -6, sent: 'Put the page in the file' },
            { id: 'sign', label: 'Have Desta sign that they know about the first day of the insurance', min: 5, hand: -2, sent: 'Had Desta sign for the first day' },
            { id: 'call', label: 'Phone Tuuli, have the first day changed, and ask for a new page', min: 8, hand: 0, sent: 'Had the first day changed' },
            { id: 'move', label: 'Ask Oskar to move the closing by one day', min: 4, hand: -3, sent: 'Asked to move the closing' },
          ],
          comes: {
            call: { day: 'Later', title: 'Insured from the first hour', why: 'You put two dates next to each other, and one phone call was enough.', text: '"October 14? Of course. Somebody types the 15th every time." The new page is there before you have put the phone down. It costs nothing.' },
            file: { day: 'Later', title: 'One night without insurance', why: 'The page was complete, and its first day was one day too late.', text: 'Oskar finds it on October 13. "From the 15th? And who pays if it burns on the 14th?" Tuuli has gone home, so they start the closing two hours late.', clue: 'Number 2 on the list says, "from the day of the closing." That is October 14, and the page begins on October 15.' },
            sign: { day: 'Later', title: 'Xiomara doesn\'t want a signature', why: 'You made a paper about the gap, and the gap is still there.', text: '"I said insurance from the day of the closing. I didn\'t say a letter about it." So Oskar phones Tuuli, and it takes five minutes.', clue: 'Xiomara\'s yes was for insurance from the day of the closing, and Tuuli was on the phone until four.' },
            move: { day: 'Later', title: 'Three people asked for another day', why: 'You found the gap, and then you moved the larger thing.', text: 'The seller, the agent and Desta\'s cousin all say that the 15th is bad. Then Oskar phones Tuuli, and the insurance moves. That was easier.', mixed: true },
            none: { day: 'Later', title: 'Number 2 is still open', why: 'Nobody has looked at the page.', text: 'Oskar reads it on October 7. The insurance begins on the wrong day, and the closing pages have to wait until there is a new one.', clue: leftOnDesk('Monday') },
          },
          best: { hand: true, out: 'call' },
        },
        lolast: {
          title: 'What you hand over to Oskar',
          brief: "Oskar doesn't know Desta's file, and you have had it for a week. They believe what is on a page, and these numbers go into the final papers.",
          byHand: 20, main: 'lonums', needs: ['lonums'],
          asks: [{ id: 'lolast.sum', text: 'Write half a page for Oskar from this.' }, { id: 'lolast.open', text: 'Write half a page for Oskar from this, and say what is still open.' }],
          choices: [
            { id: 'send', label: 'Send it', labelByHand: 'Write half a page with all eight numbers, and send it', min: 2, sent: 'Sent half a page with all the numbers' },
            { id: 'top', label: 'Answer what you know about the money from Almaz, leave the two numbers without a page as questions, and send it', labelByHand: 'Write half a page, with the two numbers that have no page at the top, as questions', min: 5, sent: 'Put two questions at the top' },
            { id: 'six', label: 'Take out the two numbers that have no page, and send the rest', min: 4, sent: 'Left out the two numbers without a page' },
            { id: 'search', label: 'Don\'t send it before you have a page for all eight', min: 12, hand: -10, sent: 'Kept it until every number has a page' },
          ],
          comes: {
            top: { day: 'Later', title: 'Almaz has a chair', why: 'You gave Oskar two questions, and there was time to ask them.', text: '"Two thousand, and $50 a month," says Almaz, and signs it. On October 14, at twenty past eleven, Desta has the key. There is one chair in the new kitchen, and she is sitting on it. Every month, Desta gives her $50. She writes down each one, on a page.' },
            send: (c) => (c.hand
              ? { day: 'Later', title: 'One question too late', why: 'Two of the eight numbers had no page, and your half page didn\'t ask for one.', text: 'Oskar finds out on October 13. "$50 a month. Who says so?" You had thought so. Almaz signs for it in the evening, in her coat, and it is right. Desta gets the key an hour late.', clue: 'In the last column, one number was from the phone, and next to the other it said, "I think."' }
              : c.key.startsWith('lolast.open')
                ? { day: 'Later', title: 'Oskar looks for $6,000', why: 'The page asked Oskar something that you could have answered.', text: 'Is the money from Almaz already in the savings? Oskar reads for half a morning, and finds August 19 on the bank statement. "You knew that," says Oskar. You did. Almaz signs for the loan, and on October 14, Desta has the key.', mixed: true }
                : { day: 'Later', title: 'Almaz is asked about her present', why: 'The page had a doubt in it that you could have cleared up.', text: 'Oskar phones her about the gift letter. "Four is a present, and two is a loan. Did I sign the wrong thing?" She didn\'t. Then she signs for the loan, too, and on October 14, Desta has the key.', mixed: true }),
            six: { day: 'Later', title: 'Oskar doesn\'t know about a loan', why: 'You left out the numbers, and the question went with them.', text: 'Desta talks about it at the closing. "And $50 a month for my aunt." Oskar puts down the pen. They wait for an hour until Almaz has signed a page about it. Then Desta gets the key.', clue: 'A number with no page is a question. Nobody can ask it if nobody knows about it.' },
            search: { day: 'Later', title: 'Oskar starts two days late', why: 'In the end, every number had a page, but Oskar had nothing to begin with.', text: 'Almaz signed on Wednesday. Oskar would have asked her anyway. On October 14, Desta has the key, and Almaz has brought a chair.', mixed: true },
            none: { day: 'Later', title: 'Oskar reads all 31 pages', why: 'Nobody had said which ones matter.', text: 'The aunt is on page 24. "I like her," says Oskar. "I would have liked to know about her on Monday."', clue: leftOnDesk('Monday') },
          },
          best: { files: ['lonums'], ask: 'lolast.sum', out: 'top' },
        },
      },
    },
  ],
};
