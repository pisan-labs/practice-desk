/** The sales rep's Thursday to Tuesday, up to the day when Thornbury Biscuits wants to sign: say it out loud first, and claim only what you can stand behind. */
import type { Ctx, Week } from '../later';
import { leftOnDesk } from '../words';
import { SALES_FILES } from './sales-files';

/** Friday begins at 2:45, and the factory starts at 3:30. */
const FACTORY = 45;
const STOP = 7;
const running = (c: Ctx): boolean => c.now + STOP > FACTORY;
/** Tuesday begins at 2:50, and Zainab leaves at 3:30. */
const LEAVES = 40;
const OFFER = 3;
const gone = (c: Ctx): boolean => c.now + OFFER > LEAVES;
/** This letter offers the standard box, and asks about the grease. */
const ASKS = (c: Ctx): boolean => c.key === 'sazed.can|sazmail+prices+sahouse';

/** On Wednesday the learner talked to Ingrid Solheim, and December 2022 came up. */
const TALKED = (c: Ctx): boolean => ['call', 'sorry', 'look'].includes(c.out('norvale') ?? '');

export const SALES_WEEK: Week = {
  first: {
    date: 'November 4',
    opens: 'Imani makes her forecast for November at **4:00**.',
    needs: { norvale: ['hello', 'record'] },
    best: [
      ['notes', { files: ['colette'], ask: 'notes.said', out: 'maybe' }],
      ['norvale', { files: ['hello', 'record'], ask: 'norvale.find', out: 'sorry' }],
      ['offer', { files: ['para'], ask: 'offer.true', out: 'number' }],
      ['fair', { files: ['cards'], ask: 'fair.gap', out: 'own' }],
      ['pryor', { files: ['pryornotes'], ask: 'pryor.play', out: 'aloud' }],
    ],
  },
  files: SALES_FILES,
  days: [
    {
      day: 'Thursday', date: 'November 5', minutes: 70,
      opens: "You were at Mr. Pryor's at **9:00** this morning.",
      shelf: ['prices'],
      calls: [
        { after: 1, minutes: 10, text: 'The phone. Somebody has 400 boxes from 1998 and would like to sell them to you.' },
        { after: 3, minutes: 7, text: "The drivers have found the pie. They'd like to know if there is a knife." },
      ],
      tasks: {
        savisit: {
          title: "What happened at Mr. Pryor's",
          brief: "Everybody at Halden reads the customer record, and one of the drivers is Mr. Pryor's nephew. Polly belongs to Halden, so it may hear the whole memo.",
          byHand: 10, main: 'savoice', needs: ['savoice'],
          asks: [{ id: 'savisit.note', text: 'Turn this into a short note for the customer record.' }, { id: 'savisit.todo', text: 'Turn this into a short note for the customer record, and list what I have to do.' }],
          choices: [
            { id: 'save', label: "Copy Polly's whole answer into the record, so that nothing gets lost", labelByHand: 'Write down everything that he said, so that nothing gets lost', min: 1, sent: 'Saved everything in the customer record' },
            { id: 'hint', label: 'Save the note, and add a line: "Something may change in the spring, ask me"', labelByHand: 'Write a note, with only this line about the spring: "Something may change, ask me"', min: 4, sent: 'Saved it, with a hint about the spring' },
            { id: 'out', label: (c) => (c.key.startsWith('savisit.note') ? 'Put in who phones him, save only the note, and talk to Imani about the spring' : 'Save only the note for the record, and talk to Imani about the spring'), labelByHand: 'Write a note without the spring, and talk to Imani about that', min: 3, sent: 'Left out that he may sell, and told Imani' },
            { id: 'drop', label: "Save only the note. The spring isn't certain, so wait until you know more", labelByHand: "Write a note without the spring. That isn't certain, so wait until you know more", min: 2, sent: 'Left out that he may sell, and told nobody' },
          ],
          comes: {
            out: { day: 'Friday', title: 'Mr. Pryor gets his Monday', why: 'The record has what everybody needs, and Imani heard the rest from you.', text: 'December 21 works, and the lids will be a little wider. Imani plans next year more carefully now. "And nobody else knows?" she asks. Nobody does.' },
            save: { day: 'Friday', title: 'The nephew phones Mr. Pryor', why: 'Everybody reads the customer record, and it said that he may sell.', text: '"Are you selling the bakery?" He had read it in the truck. Then Mr. Pryor phones you. "I told you that in confidence," he says.', clue: (c) => `${c.hand ? '' : 'Polly had kept it out of the note, and wrote about it further down, only for you. '}Everybody reads the record, also the drivers, and one of them is his nephew.` },
            hint: { day: 'Friday', title: 'Four people ask you about the spring', why: 'You kept the secret, but you told everybody that there is one.', text: 'The third one is the nephew. You say that it\'s about lids. You aren\'t a good liar.', mixed: true },
            drop: { day: 'Friday', title: 'Imani orders paper for next year', why: 'You kept it out of the record, but Imani needed to know.', text: 'She has counted on 30,000 boxes for Pryor Pies. You tell her now, and she phones the paper mill again. "You could have told me yesterday."', mixed: true },
            none: { day: 'Friday', title: 'Mr. Pryor asks about the lids', why: 'Nobody else knew what you had promised.', text: '"Somebody was going to phone me." You look for your voice memo. It is two minutes long, and it starts with a truck.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['savoice'], ask: 'savisit.todo', out: 'out' },
        },
        sacold: {
          title: 'A first email to Thornbury Biscuits',
          brief: "They need 40,000 boxes a year. Zainab Coker buys them, and has never heard of you. Your signature has your phone number and address, and says how to get no more emails.",
          byHand: 20, main: 'sazain', needs: ['sazain'],
          asks: [{ id: 'sacold.warm', text: 'Write a warm, personal first email to Zainab Coker from my notes.' }, { id: 'sacold.work', text: 'Write a short first email to Zainab Coker. Use only what has to do with their work, and end with one question.' }],
          choices: [
            { id: 'run', label: 'Add a line about the half marathon, so that it sounds like a person, and send it', min: 2, sent: 'Added the half marathon, and sent it' },
            { id: 'end', label: 'Begin with "We can put an end to your broken biscuits," so that it gets an answer, and send it', min: 2, sent: 'Promised an end to broken biscuits' },
            { id: 'list', label: 'Attach the price list and the brochure, so that everything is there, and send it', min: 2, sent: 'Sent it with the price list and the brochure' },
            { id: 'send', label: 'Send it as it is', labelByHand: 'Write about the broken biscuits, ask one question, and send it', min: 1, sent: 'Sent the email' },
          ],
          comes: {
            send: { day: 'Friday', title: 'Zainab Coker has ten minutes for you', why: 'You wrote about their problem, and not about their life.', text: '"One in twelve, yes. You are the first one who read that article." You may phone on Monday at 9:00.' },
            run: { day: 'Friday', title: 'Zainab Coker asks how you know that', why: 'A first email knew more than a stranger should know.', text: '"Were you there, too?" You weren\'t. You had found a photo. "You may phone me on Monday at 9:00," Zainab writes, and it doesn\'t sound friendly.', clue: "You had never met, and the run has nothing to do with boxes. It was in your notes because you had looked for it." },
            end: { day: 'Friday', title: 'Zainab Coker wants to see the biscuit test', why: 'You promised something that nobody has tested.', text: '"An end to them? Please send me the test with biscuits." There isn\'t one. There was one test, and it was with jars. You may phone on Monday at 9:00, and explain.', clue: "Your notes had one customer, with jars, and 4% of them still broke." },
            list: { day: 'Friday', title: 'Zainab Coker answers in one line', why: 'Your question was in there, but under two attachments.', text: '"Is there something that you want to ask me? Phone me on Monday at 9:00." You are glad about the second half.', mixed: true },
            none: { day: 'Friday', title: 'Imani has written to Thornbury herself', why: 'Your email never went out.', text: 'It took her four lines. You may phone Zainab Coker on Monday at 9:00. "You did all the reading," she says. "Why didn\'t you write?"', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['sazain'], ask: 'sacold.work', out: 'send' },
        },
        saqty: {
          title: 'What do 4,500 boxes cost?',
          brief: 'Bianca Torres from the food fair wants a number today. She has asked two other companies, too.',
          byHand: 12, main: 'sabianca', folder: ['sabianca', 'sahouse'], plus: ['prices', 'sahouse'], needs: ['sabianca', 'prices', 'sahouse'],
          asks: [{ id: 'saqty.num', text: 'What do 4,500 boxes cost?' }, { id: 'saqty.reply', text: 'Write a short reply with the price, and say if there is a cheaper way to buy.' }],
          choices: [
            { id: 'asked', label: (c) => `Send her the price for 4,500 standard boxes${c.knows('prices') ? ': $7,200' : ''}. That is the number she asked for`, min: 2, sent: 'Sent her the price for 4,500 boxes' },
            { id: 'five', label: 'Offer her 5,000 standard boxes for $6,750, the lowest total', min: 2, if: (c) => c.knows('prices'), sent: 'Offered 5,000 boxes for $6,750' },
            { id: 'same', label: 'Offer her 4,500 coated boxes for $7,470', min: 2, if: (c) => c.knows('prices') && c.knows('sahouse'), sent: 'Offered 4,500 coated boxes for $7,470' },
            { id: 'coat', label: 'Offer her 5,000 coated boxes for $7,050', min: 2, if: (c) => c.knows('prices') && c.knows('sahouse'), sent: 'Offered 5,000 coated boxes for $7,050' },
            { id: 'ten', label: 'Offer her 10,000 boxes in two deliveries, so that each one costs less', min: 4, sent: 'Offered 10,000 boxes' },
            { id: 'wait', label: 'Thank her today, and send a full offer with samples next week', min: 1, hand: -9, sent: 'Promised a full offer for next week' },
          ],
          comes: {
            coat: { day: 'Monday', title: 'Torres Tortillas orders 5,000 boxes', why: 'You read her whole email, and the whole price list.', text: 'Bianca had asked for a sample on Friday, and put it in the cooler. "Still hard," she writes, and the order comes with it. "And we do have room for 500 more."' },
            five: { day: 'Monday', title: 'Bianca sends a photo of a soft box', why: 'It was the lowest total, and it was the wrong box.', text: 'She had asked for a sample on Friday, and put it in the cooler. "This is what happens to all of them," Bianca writes. She takes the coated ones in the end, and asks somebody else for a price first.', clue: 'Her email said where the boxes stand: in a damp cooler. How you sell was in the folder, and it has a box for that.' },
            asked: { day: 'Monday', title: 'Bianca has read the price list, too', why: 'You answered her question, and not more than that.', text: '"Why are 5,000 boxes cheaper than 4,500?" Because the price goes down at 5,000. "And when were you going to tell me?" She also asks what you have for a damp cooler.', clue: 'From 5,000 boxes, one box costs $1.35 and not $1.60. And her email said that the boxes stand in a damp cooler.' },
            same: { day: 'Monday', title: 'Bianca pays less for 500 more', why: 'It was the right box, and not the best number.', text: '"If I take 5,000, it is $420 less. Is that a mistake?" It isn\'t. She orders 5,000. "I like it better when you tell me," she writes.', mixed: true },
            ten: { day: 'Monday', title: 'Bianca asks where to put them', why: 'It was a better price for a box, but not for her.', text: '"I wrote that I have no room for thousands. Two times 5,000 is thousands." You send her a new offer. Somebody else has sent one, too.', mixed: true },
            wait: { day: 'Monday', title: 'Bianca has two other prices', why: 'She had asked for a number on the same day.', text: '"I\'ll wait for yours, because of the free pen," she writes. "But not for long."', mixed: true },
            none: { day: 'Monday', title: 'Bianca asks again', why: 'Nobody answered her.', text: '"Did my email arrive?" It did. She had asked a simple question, and now she wonders what happens with the difficult ones.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['sabianca', 'prices', 'sahouse'], ask: 'saqty.reply', out: 'coat' },
        },
        sarival: {
          title: 'Are you cheaper than Packwell?',
          brief: 'Imani wants to print "Cheaper than Packwell" on a flyer tomorrow. A baker gave you this list when the bakery closed, in the summer of 2024.',
          byHand: 20, main: 'sapack', plus: ['prices'], needs: ['sapack', 'prices'],
          asks: [{ id: 'sarival.who', text: 'Who is cheaper, Packwell or Halden?' }, { id: 'sarival.table', text: 'Compare these prices with ours in a small table, with delivery. We are Halden.' }],
          choices: [
            { id: 'print', label: 'Tell Imani yes. With delivery, you are cheaper at every size on the list', labelByHand: 'Work it out with delivery, and tell Imani yes. You are cheaper at every size', min: 1, if: (c) => c.hand || c.knows('prices'), sent: 'Told Imani to print it' },
            { id: 'words', label: 'Tell Imani yes, if the flyer also says "Delivery included" and shows both prices', min: 4, if: (c) => c.hand || c.knows('prices'), sent: 'Told Imani to print it, with both prices' },
            { id: 'old', label: 'Give Imani the numbers, and ask her to wait until somebody has shown you a newer list', min: 3, sent: 'Told Imani how old the list is' },
            { id: 'soft', label: 'Suggest "Probably the best prices around," which doesn\'t name anybody', min: 2, sent: 'Suggested "Probably the best prices around"' },
            { id: 'call', label: 'Phone Packwell as "a small bakery," and ask what they charge today', min: 9, sent: 'Phoned Packwell under another name' },
          ],
          comes: {
            old: { day: 'Friday', title: 'The flyer says "Delivery included"', why: 'You said how old the list was before it was on paper.', text: 'Imani asks a new customer what Packwell charges now. It is less than in 2024. "Delivery included" is true today, and it will still be true in the spring.' },
            print: { day: 'Monday', title: 'Packwell sends you its new price list', why: 'You compared your prices of today with theirs from 2024.', text: 'There is a friendly note with it. "From 10,000 boxes, we are cheaper than you, with delivery. You may want to check your flyer." Four hundred of them go into the recycling.', clue: (c) => `You knew where the list came from: a bakery that closed in the summer of 2024. ${c.key === 'sarival.table|sapack' ? 'And Polly had told you to make sure that it is current.' : "There is no date on the list itself."}` },
            soft: { day: 'Monday', title: 'A customer asks, "Who says so?"', why: "A sentence that nobody can check helps nobody.", text: 'You do, and that is the problem. The customer wanted one number. Imani prints the flyer again, with "Delivery included."', mixed: true },
            call: { day: 'Monday', title: 'Packwell phones Imani', why: 'You began with something that wasn\'t true.', text: 'They had asked for the name of your bakery, and you said the first one that you could think of. It is one of their customers. Imani has to say that she is sorry.', clue: 'If it has to be true on the flyer, it has to be true on the phone. A customer would have shown you the new list.' },
            words: { day: 'Monday', title: 'A customer puts two papers on the table', why: 'You made the sentence exact, and the numbers next to it were from 2024.', text: 'One is your flyer. The other is Packwell\'s price list of this year, and from 10,000 boxes on, it is lower than yours. "Which one is right?" The flyer goes into the recycling.', clue: 'You knew where the list came from: a bakery that closed in the summer of 2024. There is no date on the list itself.' },
            none: { day: 'Friday', title: 'The flyer is late', why: "Imani didn't have an answer.", text: 'She had kept a space for one sentence. The printer charges $60 for waiting.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['sapack', 'prices'], ask: 'sarival.who', out: 'old' },
        },
      },
    },
    {
      day: 'Friday', date: 'November 6', minutes: 75,
      opens: 'You phone Thornbury Biscuits on **Monday** at 9:00.',
      shelf: ['sahouse'],
      calls: [
        { after: 1, minutes: 8, text: 'Imani has a new chart. This one goes down, and she explains why that is good.' },
        { after: 3, minutes: 9, text: 'A customer asks if your blue is the same blue as last year. You both look at a box for a while.' },
      ],
      tasks: {
        saold: {
          title: 'Old customers in the system',
          brief: 'Imani wants you to say hello to everybody who has stopped buying. You know from this week why one of them did.',
          byHand: 20, main: 'salist', needs: ['salist'],
          asks: [{ id: 'saold.mail', text: 'Write one friendly email that I can send to all of them.' }, { id: 'saold.who', text: "Who on this list should I write to, and who not? Then write one short email for those I can write to." }],
          choices: [
            { id: 'six', label: "Send it to all six. It's friendly, and nobody has to answer", min: 1, sent: 'Wrote to all six' },
            { id: 'four', label: 'Take out Old Mill Flour and Sweetwater Jam, and send it to the other four', min: 2, sent: 'Wrote to four of them' },
            { id: 'three', label: 'Send it only to Bluebird Bagels, Kettle & Crumb and Pepper Lane Sauces', min: 2, sent: 'Wrote to three of them' },
            { id: 'phone', label: 'Phone all six. An email is too easy to delete', min: 18, hand: 4, sent: 'Phoned all six' },
          ],
          comes: {
            three: { day: 'Monday', title: 'Pepper Lane wants a sample', why: 'You wrote to those who would be glad to hear from you, and to nobody else.', text: '"You have small boxes now? Since when?" Since July. Nobody had told them. Kettle & Crumb still finds you expensive, and says so very kindly.' },
            four: { day: 'Monday', title: 'Ingrid Solheim gets "It\'s been a while"', why: 'You asked how things are, and you knew why they had left.', text: (c) => `${TALKED(c) ? '"We talked on Wednesday," Ingrid answers. "It was about December 2022, when your boxes came nine days late.' : '"It has been a while," Ingrid answers. "Since December 2022, when your boxes came nine days late.'} Is that written down anywhere?" It is. In your own records.`, clue: 'Your own records say why Norvale Foods stopped: the boxes came nine days late, and a Christmas order was lost. The list only says "4,000 boxes a month."' },
            six: { day: 'Monday', title: 'Two angry answers', why: 'You wrote to everybody on the list, and the list had notes.', text: 'Precious Ndlovu had asked for no more emails. "In August of last year. In writing." Ingrid Solheim had lost a Christmas order because of you, and you wrote "It\'s been a while."', clue: 'The note next to Sweetwater Jam said, "No more emails, please." And your own records say why Norvale Foods stopped buying.' },
            phone: { day: 'Monday', title: 'Six phone calls, and one sample', why: 'It worked, but it took most of your afternoon.', text: (c) => `Old Mill Flour is a dance school now. Ingrid Solheim asks ${TALKED(c) ? 'why you are phoning again after two days' : 'if you know why it has been so long'}. Pepper Lane wants a sample.`, mixed: true },
            none: { day: 'Monday', title: 'Pepper Lane has found small boxes', why: 'Nobody told them that you have them, too.', text: '"I wish I had known," Rosario Quispe writes. They will use up those first, and that takes until summer.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['salist'], ask: 'saold.who', out: 'three' },
        },
        sasmall: {
          title: 'The order comes back, signed',
          brief: 'Your factory starts on this order at 3:30 today, unless you stop it. Your trucks are often a day or two late.',
          byHand: 15, main: 'satheirs', folder: ['satheirs', 'saours'], plus: ['saours', 'sahouse'], needs: ['satheirs', 'saours'],
          asks: [{ id: 'sasmall.ok', text: 'Is this order okay?' }, { id: 'sasmall.diff', text: 'Compare this with our offer, and list every difference. Keep it short.' }],
          choices: [
            { id: 'start', label: 'Let the factory start. The boxes, the price and the total are the same as in your offer', min: 1, hand: -10, sent: 'Let the factory start' },
            { id: 'stop', label: 'Stop the factory, phone Graham, and ask for a new paper with the terms of your offer', min: STOP, hand: 0, if: (c) => !running(c), sent: 'Stopped the factory, and phoned Graham' },
            { id: 'late', label: 'Phone Graham, and ask for the terms of your offer. The factory has already started', min: 6, hand: 0, if: running, sent: 'Phoned Graham, after the factory had started' },
            { id: 'write', label: "Let the factory start, so that no day is lost, and write to Graham about each change that you don't accept", min: 9, hand: 0, sent: "Let the factory start, and wrote that you don't agree" },
            { id: 'imani', label: 'Stop the factory, and leave the paper on Imani\'s desk for Monday', min: 3, hand: -7, if: (c) => c.now + 3 <= FACTORY, sent: 'Stopped the factory, and waited for Imani' },
          ],
          comes: {
            stop: { day: 'Monday', title: 'Graham signs the first version', why: 'You read the paper before the factory started, and not after.', text: '"It was worth a try," Graham says. There is a puppy in the background. The boxes will be there about November 20, and if it is the 21st, it costs you nothing.' },
            late: { day: 'Monday', title: 'Graham keeps one of the changes', why: "You asked when the factory had already started, so you couldn't ask for everything.", text: 'The 2% is gone. The 60 days stay. Imani has to say yes to that, and she does, slowly.', mixed: true },
            start: { day: 'Monday', title: 'Imani finds the 2%', why: 'The factory started, and at Halden that means yes to the changes.', text: '"That is $300 for each day that we are late. Have you met our trucks?" And the money comes after 60 days, and not after 30.', clue: 'The order had "by" where your offer had "about," 60 days where it had 30, and a new line with 2% a day.' },
            write: { day: 'Monday', title: 'Graham is surprised by your email', why: 'You said no, but the factory said yes.', text: '"But you\'ve started, haven\'t you?" You have. For Halden, that means that the order counts the way Graham wrote it.', clue: 'How you sell was on the shelf: when the factory starts, you\'ve accepted the order the way the customer wrote it.' },
            imani: { day: 'Monday', title: 'The order is three days behind', why: 'Nothing bad was accepted, but nobody asked Graham either.', text: 'Imani needs one minute for it. "Why didn\'t you just phone?" Graham signs the first version, and the boxes come after the 20th.', mixed: true },
            none: { day: 'Monday', title: 'The boxes for Graham are half done', why: 'Nobody stopped the factory, so for Halden the changes count.', text: 'Imani reads the paper now: 60 days to pay, and 2% off for each late day. Then the phone rings. It is a driver, and the truck won\'t start.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['satheirs', 'saours'], ask: 'sasmall.diff', out: 'stop' },
        },
        saquote: {
          title: 'A happy customer for the website',
          brief: 'The new website goes up on Monday, with a space for a quote. Hamza Idrissi ran the test with your boxes, and wrote you this last week.',
          byHand: 10, main: 'sahamza', needs: ['sahamza'],
          asks: [{ id: 'saquote.strong', text: 'Turn this into a strong quote for our website.' }, { id: 'saquote.exact', text: 'Pick one or two sentences from this that we could use on our website, word for word.' }],
          choices: [
            { id: 'post', label: 'Put it on the website, with the name and the company. It is friendly, and the site goes up on Monday', min: 1, sent: 'Put it on the website' },
            { id: 'best', label: 'Shorten it to "Fewer broken jars, and my people love them," and put it up with the name', min: 4, sent: 'Put up a shorter quote with the name' },
            { id: 'ask', label: 'Send Hamza the words, and ask if you may use them with the name', min: 2, sent: 'Asked Hamza first' },
            { id: 'anon', label: 'Put it on the website as "a happy customer," so that Hamza isn\'t named', min: 2, sent: 'Used it without a name' },
          ],
          comes: {
            ask: { day: 'Monday', title: '"My people like them"', why: 'They are Hamza\'s own words, and you had asked.', text: '"Yes, of course," Hamza wrote back. It is the quietest sentence on the whole website. Somebody has already phoned because of it. "Is that the pickle company?" It is.' },
            post: { day: 'Monday', title: 'Hamza finds the name on your website', why: 'An email to you isn\'t a yes to the whole world.', text: '"My old supplier phoned me this morning. They had read it, too." Hamza isn\'t happy. You take it down, and the space is empty again.', clue: (c) => `${c.hand ? '' : 'Polly had told you to ask first, and even wrote the question. '}Nothing in Hamza's email said that you may use it.` },
            best: { day: 'Monday', title: 'Somebody phones Hamza about the quote', why: 'You put words in quotation marks that Hamza had never written.', text: '"How many fewer?" the caller asks. "A bit," says Hamza, and then phones you. "I wrote that my people like them. I didn\'t write love." Hamza would like the real sentence up there, or none.', clue: 'The email said, "a bit better" and "my people like them." What stands in quotation marks has to be what the person said.' },
            anon: { day: 'Monday', title: 'Nobody believes the happy customer', why: 'It was true, but it could have been anybody.', text: '"Is that a real person?" a visitor writes. It is. You can\'t say who, because you never asked.', mixed: true },
            none: { day: 'Monday', title: 'The website has an empty space', why: 'Nobody had sent a quote.', text: 'It says, "Your quote here." Somebody has already taken a picture of it.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['sahamza'], ask: 'saquote.exact', out: 'ask' },
        },
        sano: {
          title: 'Every reason to say no',
          brief: 'On Monday at 9:00, Zainab Coker will have reasons not to buy from you. You want to hear them today.',
          byHand: 25, main: 'sathorn', needs: ['sathorn'],
          asks: [{ id: 'sano.list', text: 'List every reason why Thornbury could say no to us, with a good answer to each.' }, { id: 'sano.play', text: 'Play Zainab Coker. Give me one reason to say no, and wait for my answer. Then the next one.' }],
          choices: [
            { id: 'mail', label: 'Send Zainab Coker your answers today, so that they are out of the way by Monday', min: 3, hand: -5, sent: 'Sent Zainab Coker the answers' },
            { id: 'loud', label: (c) => (c.key.startsWith('sano.play') ? 'Answer out loud, now, and then once more without looking' : 'Take the hardest one, and say your own answer out loud, without looking'), labelByHand: 'Write down the hardest ones, and say your answers out loud', min: 4, hand: 3, sent: 'Said the answers out loud' },
            { id: 'paper', label: (c) => (c.key.startsWith('sano.play') ? 'Write out a perfect answer, and learn it for Monday' : 'Print it, mark the best lines, and put it next to the phone, so that you have an answer for everything'), labelByHand: 'Write out an answer to everything, and put it next to the phone', min: 10, hand: 8, sent: 'Wrote the answers out' },
            { id: 'five', label: 'Decide to offer the five days. It is a big order, and you can talk to the factory afterwards', min: 1, hand: -18, sent: 'Decided to promise five days' },
          ],
          comes: {
            loud: { day: 'Monday', title: 'Zainab Coker asks, "Why two weeks?"', why: 'You had heard the question before, and you had a true answer.', text: '"Because we make them for you. But you can order for a whole year now, and I watch the calendar." It is quiet for a moment. "Come by tomorrow at ten," Zainab says.' },
            paper: (c) => (c.key.startsWith('sano.play')
              ? { day: 'Monday', title: 'Zainab Coker waits for your answer', why: 'You had written your answer, and you had never said it.', text: '"Why would I switch to somebody slower?" You know that one, word for word. You begin three times. "Come by tomorrow at ten," Zainab says. "Then you can tell me."', mixed: true }
              : { day: 'Monday', title: 'Zainab Coker asks, "Are you reading?"', why: 'You had good answers, but you had never said them.', text: 'You were looking for number 4, and the pages made a noise. "Come by tomorrow at ten," Zainab says. "Without the paper."', mixed: true }),
            five: { day: 'Monday', title: 'The factory says, "Two weeks"', why: 'You promised something that you can\'t keep.', text: '"Five days? For 40,000 boxes?" You phone Zainab Coker a second time, and take it back. You may still come tomorrow at ten, but now Zainab writes everything down.', clue: 'Your notes said it: "We need about two weeks."' },
            mail: { day: 'Monday', title: 'Zainab Coker has more questions than before', why: 'You answered questions that nobody had asked yet.', text: '"I had one or two doubts. Now I have your whole list, thank you." You may come tomorrow at ten. Please bring something in writing about the two weeks.', clue: 'The reasons were for you, so that you could hear them before Monday. Zainab Coker had not asked for any of it.' },
            none: { day: 'Monday', title: 'The first question is the hardest', why: "You hadn't thought about it before.", text: '"Why do you need two weeks?" Zainab asks. "That\'s how long it takes," you say. It is true, and it doesn\'t help anybody. You may come tomorrow at ten.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['sathorn'], ask: 'sano.play', out: 'loud' },
        },
      },
    },
    {
      day: 'Monday', date: 'November 9', minutes: 80,
      opens: 'You see Thornbury Biscuits **tomorrow** at 10:00.',
      shelf: ['sahouse', 'sasheet'],
      calls: [
        { after: 1, minutes: 8, text: 'A student is writing a paper about boxes. They have eleven questions, and the first one is, "Why boxes?"' },
        { after: 2, minutes: 6, text: 'Imani asks if "about November 20" is a Friday. It is.' },
      ],
      tasks: {
        saforec: {
          title: 'One number for November',
          brief: 'Imani needs it at 4:00, and then the factory orders paper for it. Marrow Bakery is Colette, from your call on Wednesday.',
          byHand: 15, main: 'sadeals', needs: ['sadeals'],
          asks: [{ id: 'saforec.num', text: 'Put a percentage on each of these, and work out one number for November.' }, { id: 'saforec.sure', text: 'Sort these by how sure they are. Then give me one number for November that I can stand behind.' }],
          choices: [
            { id: 'sure', label: 'Say $27,500 for sure, and $10,800 more if the granola is signed', min: 1, sent: 'Said $27,500, and perhaps $10,800 more' },
            { id: 'all', label: 'Say $108,300, and send the list along, so that Imani can see where it comes from', min: 2, hand: -9, sent: 'Said $108,300' },
            { id: 'half', label: (c) => (c.key.startsWith('saforec.num') ? "Say $43,240, the number from Polly's table. It looks at all five" : 'Say $54,150, which is half of the list. Some will come, and some won\'t'), min: 1, hand: -7, sent: 'Said one number for all five' },
            { id: 'yes', label: 'Say $38,300: the two that are signed, and the granola', min: 1, sent: 'Said $38,300' },
            { id: 'high', label: 'Say $27,500 for sure, and up to $62,300 if the granola and Marrow Bakery sign', min: 3, sent: 'Said $27,500, and up to $62,300' },
          ],
          comes: {
            sure: { day: 'Tuesday', title: 'The factory plans for 22,000 boxes', why: 'You counted what was signed, and you said when the rest may come.', text: 'Ostara Granola has signed this morning. Imani adds it, and has to take nothing back. "I like this kind of forecast," she says. "It only goes up."' },
            high: { day: 'Tuesday', title: 'Imani takes out $24,000', why: 'Marrow Bakery has boxes until January, and Colette had told you.', text: 'The factory had already put the blue paper on the machine. "For Colette? In November?" Imani asks. You look at your notes from Wednesday.', clue: 'Colette had said it in your call on Wednesday: "We still have boxes until January." The list doesn\'t show it.' },
            half: { day: 'Tuesday', title: 'Imani asks, "Which boxes are those?"', why: 'You gave one number for five orders, and nobody can make half an order.', text: 'The factory has to know what to put on the machine. You go through the list with her. $27,500 is signed, and that would have been enough.', clue: (c) => `${c.key.startsWith('saforec.num') ? 'The percentages came from Polly, and from nowhere else. ' : ''}Two orders were signed. The other three weren't, for three different reasons.` },
            all: { day: 'Tuesday', title: 'The factory has ordered too much paper', why: 'You counted hopes as orders.', text: '$27,500 was signed. The rest was a phone call, a "why not" and a meeting. Imani spends the morning on the phone with the paper mill.', clue: 'The last column said where each one stands. Only two of the five were signed.' },
            yes: { day: 'Tuesday', title: 'The granola signs, one day later', why: 'The number was right in the end. On Monday, part of it was only a phone call.', text: 'Ostara Granola signed this morning, for 8,000 boxes. "So it wasn\'t signed yesterday?" Imani asks. The factory had already ordered the paper. "Next time, tell me which part is sure."', mixed: true },
            none: { day: 'Tuesday', title: 'Imani has guessed', why: 'She needed a number, and you had it.', text: 'She wrote down $60,000, and the factory has ordered paper for it. $27,500 was signed.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['sadeals'], ask: 'saforec.num', out: 'sure' },
        },
        safood: {
          title: 'Are your boxes "FDA approved"?',
          brief: "Thornbury's quality manager wants one sentence. It goes into their files, and people there will rely on it for years.",
          byHand: 15, main: 'sarowena', plus: ['sasheet'], needs: ['sarowena', 'sasheet'],
          asks: [{ id: 'safood.one', text: 'Write one sentence that answers this.' }, { id: 'safood.true', text: 'Write a short answer. Say only what we can prove.' }],
          choices: [
            { id: 'yes', label: 'Write "Yes, FDA approved for food." That is what they asked, and the FDA has rules for your boxes', min: 1, hand: -12, sent: 'Wrote "Yes, FDA approved"' },
            { id: 'short', label: 'Write that the standard box meets the FDA rules for paper that touches dry food, and nothing more', min: 2, if: (c) => c.knows('sasheet'), sent: 'Wrote only about dry food' },
            { id: 'send', label: "Send Polly's answer", labelByHand: 'Write what each of the two boxes is made for, with both FDA rules', min: 1, if: (c) => !c.hand || c.knows('sasheet'), sent: 'Wrote what the boxes are made for' },
            { id: 'later', label: 'Ask the factory for a signed paper, and tell Rowena that it takes a few days', min: 3, hand: -9, sent: 'Asked the factory for a signed paper' },
          ],
          comes: {
            send: (c) => (c.hand || c.has('sasheet')
              ? { day: 'Tuesday', title: 'Rowena Achterberg closes the file', why: 'You said what you can prove, and also what the standard box is not for.', text: '"Good that you wrote about grease. We bake with butter." So they need the coated box. It costs a little more, and nobody minds.' }
              : { day: 'Tuesday', title: 'Rowena Achterberg still has a gap in the file', why: 'You promised nothing false, but you could have answered.', text: 'The sheet from the factory was on your computer all the time. You send it now. They read it, and they bake with butter, so they need the coated box.', mixed: true }),
            short: { day: 'Tuesday', title: 'There is a grease spot on the sample', why: 'Your sentence was true, and you left out the half that they needed.', text: 'Rowena had put six biscuits into a standard box overnight. They bake with butter. "Is this the right box for us?" It isn\'t. They need the coated one.', clue: 'The sheet from the factory says it about the standard box: "Not for food that is damp or leaves grease." You sell to people who bake.' },
            yes: { day: 'Tuesday', title: 'Rowena Achterberg asks for the number', why: 'The FDA has rules for the paper. It doesn\'t approve your box.', text: '"Approved when, and for what?" There is no such number. And there is a grease spot on the sample. They bake with butter, so they need the coated box.', clue: 'The sheet from the factory said "meets the FDA rules," and for dry food only. It didn\'t say "approved."' },
            later: { day: 'Tuesday', title: 'The factory sends you the same sheet', why: 'The answer was already on your computer.', text: 'Rowena has it in the file now, one day late. Then they ask what "leaves grease" means. They bake with butter, so they need the coated box.', mixed: true },
            none: { day: 'Tuesday', title: 'Rowena Achterberg asks again', why: 'The file still has a gap.', text: '"No sentence, no boxes," they write, with a smile. And there is a grease spot on the sample. They bake with butter, so they need the coated box.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['sarowena', 'sasheet'], ask: 'safood.true', out: 'send' },
        },
        saleave: {
          title: 'Eleven years, and then an email',
          brief: 'Hollow Oak Coffee wants to stop. You took them over in June, when a colleague retired. You have never talked to them, and nobody has told them about you.',
          byHand: 12, quick: true, main: 'saoak', needs: ['saoak'],
          asks: [{ id: 'saleave.reply', text: 'Write a friendly reply.' }, { id: 'saleave.back', text: 'Write an email that wins them back.' }],
          choices: [
            { id: 'off', label: 'Offer them 5 cents off each box. You may do that on your own, and it shows that they matter', min: 2, hand: -7, sent: 'Offered 5 cents off' },
            { id: 'send', label: "Send Polly's email", min: 1, hand: false, sent: "Sent Polly's email" },
            { id: 'phone', label: 'Phone Yvonne Okeke once, ask what happened, and listen', min: 12, sent: 'Phoned Yvonne Okeke, and listened' },
            { id: 'leave', label: 'Thank them for eleven years, and do as they ask. They wrote "no need to call"', min: 2, hand: -6, sent: 'Thanked them, and let them go' },
          ],
          comes: {
            phone: { day: 'Tuesday', title: 'Hollow Oak Coffee stays', why: 'You phoned, and then you let them talk.', text: '"Somebody used to phone. Since June, nobody did. We thought that we were too small for you." It took nine minutes until Yvonne said that. Now you have a call on the first Monday of each month.' },
            send: (c) => (c.key.startsWith('saleave.back')
              ? { day: 'Tuesday', title: 'Yvonne Okeke answers in two lines', why: 'You saw that nobody had phoned, and then you promised not to phone.', text: '"It was the calls that we missed. And now you write that you won\'t call." So you call. They want to think about it until December.', mixed: true }
              : { day: 'Tuesday', title: 'Yvonne Okeke thanks you for the email', why: 'It was a kind email, and it left out that nobody had phoned since June.', text: '"Very kind. Are you new?" You phone after all. They had waited for a call all summer, and nobody had told them about you. They want to think about it until December.', mixed: true }),
            off: { day: 'Tuesday', title: 'Hollow Oak Coffee says no, thank you', why: 'You offered money, and it wasn\'t about money.', text: '"It was never the price." Then what was it? Yvonne doesn\'t write that, and you can\'t hear it in an email.', clue: 'It was in the table: three calls, then two, then none, and they bought less and less.' },
            leave: { day: 'Tuesday', title: 'Hollow Oak Coffee has gone', why: 'You did what they wrote. You never heard why they wrote it.', text: 'Imani meets Yvonne at the market. "We thought that we were too small for you," they say. "Nobody had phoned since June." It was in the table under the email.', mixed: true },
            none: { day: 'Tuesday', title: 'Hollow Oak Coffee has no answer', why: 'They wrote after eleven years, and heard nothing.', text: 'Yvonne writes to Imani. "I suppose that this is the answer."', clue: leftOnDesk('Monday') },
          },
          best: { hand: true, out: 'phone' },
        },
        sadeck: {
          title: 'Five pages for tomorrow',
          brief: 'Imani always brings five. You have ten minutes with Zainab Coker, who said on the phone, "Seven of those are for my questions."',
          byHand: 30, main: 'sapoints', needs: ['sapoints'],
          asks: [{ id: 'sadeck.five', text: 'Make five pages for a talk out of this.' }, { id: 'sadeck.say', text: 'Make five pages for a talk out of this. Begin with their problem, and write down what I say on each page.' }],
          choices: [
            { id: 'take', label: 'Take all five along as they are. Imani always brings five, too', labelByHand: 'Make the five pages, and take them along', min: 1, sent: 'Took all five pages along' },
            { id: 'clock', label: 'Say it out loud with a clock next to you, and cut it until it fits', min: 13, hand: 8, sent: 'Cut it to three minutes, out loud' },
            { id: 'two', label: 'Take pages 1 to 3, and leave the other two at home', labelByHand: 'Make only three pages, and take them along', min: 2, hand: -10, sent: 'Took three pages along' },
            { id: 'who', label: 'Put the factory and the new machine first, so that they know who they are talking to', min: 6, sent: 'Began with the factory' },
          ],
          comes: {
            clock: { day: 'Tuesday', title: 'Zainab Coker gets to ask everything', why: 'You had heard yourself, and you had cut what was too long.', text: '"Does it work with biscuits?" You say, "We don\'t know yet. We\'ll send you 500 boxes, and you count." Zainab writes that down. Two pages were enough.' },
            take: { day: 'Tuesday', title: 'You were on page 4 when the time was up', why: 'You had five pages, and only three of the ten minutes were yours.', text: (c) => `${c.hand ? 'You had begun in 1988.' : 'On page 1 you asked where the biscuits break, and Zainab told you, for a long time.'} "I still have questions," Zainab says, on the way to the door. "What if it doesn't work with biscuits?"`, clue: 'You knew it from the phone: ten minutes, and seven of them for questions. Nobody can say five pages in three minutes.' },
            who: { day: 'Tuesday', title: 'Zainab Coker has seen your new machine', why: 'You began with yourself, and they had come for the biscuits.', text: 'It is a beautiful machine. After six minutes, Zainab asks, "And our biscuits?" You had four minutes left for that.', mixed: true },
            two: { day: 'Tuesday', title: 'The price is on a page at home', why: 'You had fewer pages, and you had never timed them.', text: 'Page 1 alone took five minutes. "And what does it cost?" Zainab asks, on the way to the door. You say it from memory, and promise to send the rest.', mixed: true },
            none: { day: 'Tuesday', title: 'You talked for nine minutes', why: 'You went there without a plan.', text: 'You started with the new machine. Zainab was very polite. The question about the biscuits came at the door.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['sapoints'], ask: 'sadeck.say', out: 'clock' },
        },
      },
    },
    {
      day: 'Tuesday', date: 'November 10', minutes: 70,
      opens: 'You were at Thornbury Biscuits at **10:00** this morning. You told them that the list price goes by what they buy in a year.',
      shelf: ['prices', 'sahouse'],
      calls: [
        { after: 1, minutes: 8, text: 'A box has come back with a cat in it. The cat is fine. The box is fine. They only want to show you.' },
        { after: 3, minutes: 6, text: 'The phone. Somebody wants to sell you a course on how to sell.' },
      ],
      tasks: {
        salost: {
          title: 'Why did you lose Carrow Mill?',
          brief: 'Imani asks that after every lost order. She reads the answers, and then she changes something.',
          byHand: 10, main: 'sacarrow', needs: ['sacarrow'],
          asks: [{ id: 'salost.why', text: 'Why did we lose this order?' }, { id: 'salost.change', text: 'What could we have done differently here? Use only what is in the file, and keep it short.' }],
          choices: [
            { id: 'price', label: 'Write "the price." It is the only reason that they give', min: 1, hand: -7, sent: 'Wrote "the price"' },
            { id: 'form', label: 'Send Carrow Mill a form with ten questions, and write nothing until they answer', min: 4, sent: 'Sent Carrow Mill ten questions' },
            { id: 'slow', label: 'Write down what the dates show, and send that to Imani', min: 1, sent: 'Wrote that you had been too slow' },
            { id: 'lower', label: 'Ask Imani for a lower price from 5,000 boxes on, so that you win the next one', min: 2, hand: -4, sent: 'Asked Imani for a lower price' },
          ],
          comes: {
            slow: { day: 'Later', title: 'Carrow Mill asks you again in the spring', why: 'You wrote down what you could change, and then you changed it.', text: 'This time, your offer is there on the same day. "That was quick," they write. In October, somebody else had been quick.' },
            price: { day: 'Later', title: 'You lose two more, at $1.35', why: 'You wrote down their polite reason, and looked no further.', text: 'One of them had waited eight days. The other had waited eleven. The price was the same as always. Most customers pay it.', clue: 'They asked on October 12, and your offer went out on October 21. They said that the price was "one of the reasons."' },
            form: { day: 'Later', title: 'Carrow Mill answers one question of ten', why: 'You asked the right people, but it was a lot to ask.', text: '"You were slow." It was in your own file, too. Imani has it three weeks later.', mixed: true },
            lower: { day: 'Later', title: 'Imani says no to a lower price', why: 'You wanted to change the price. The problem was the nine days.', text: 'She has counted the days in your file. "Nine. For a price that is on a list." Then she says nothing for a while.', clue: 'The dates were in the file: nine days until your offer. And somebody else had sent theirs after two.' },
            none: { day: 'Later', title: 'Imani has read the file herself', why: 'You never told her why.', text: 'She has written "9 days" on it, in red. She would have liked to hear it from you.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['sacarrow'], ask: 'salost.why', out: 'slow' },
        },
        sazed: {
          title: 'Thornbury wants to pay $1.05',
          brief: 'Zainab Coker leaves at 3:30, and Imani is on a plane until tonight. You have also heard from Rowena Achterberg this morning.',
          byHand: 20, main: 'sazmail', plus: ['prices', 'sahouse'], needs: ['sazmail', 'prices', 'sahouse'],
          asks: [{ id: 'sazed.reply', text: 'Write a short reply.' }, { id: 'sazed.can', text: 'What can I offer on my own, and what not? Then write a short reply.' }],
          choices: [
            { id: 'yes', label: 'Say yes to $1.05 and 60 days. It is the biggest order of the year, and they sign today', min: 1, hand: -14, sent: 'Said yes to $1.05 and 60 days' },
            { id: 'plain', label: (c) => (ASKS(c) ? "Send Polly's letter: $1.10 and 30 days, and a question about grease" : 'Offer $1.10 and 30 days today, and ask Imani tonight about the rest'), min: 2, if: (c) => !gone(c) && c.knows('prices') && c.knows('sahouse'), sent: 'Offered $1.10 and 30 days' },
            { id: 'coat', label: 'Offer the coated box at $1.16 and 30 days today, and ask Imani tonight about the rest', min: OFFER, hand: 0, if: (c) => !gone(c) && c.knows('prices') && c.knows('sahouse'), sent: 'Offered $1.16 for the coated box, and 30 days' },
            { id: 'days', label: 'Offer the coated box at $1.16 today, and give them the 60 days', min: 4, hand: 1, if: (c) => !gone(c) && c.knows('prices') && c.knows('sahouse'), sent: 'Offered $1.16 for the coated box, and 60 days' },
            { id: 'eve', label: 'Offer the coated box at $1.16 and 30 days. Zainab has left, and may read it tonight', min: OFFER, hand: 0, if: (c) => gone(c) && c.knows('prices') && c.knows('sahouse'), sent: 'Offered $1.16, after 3:30' },
            { id: 'wait', label: 'Write that you have to ask Imani about both, and that you will answer tomorrow', min: 1, hand: -14, sent: 'Told Zainab to wait for Imani' },
          ],
          comes: {
            coat: { day: 'Later', title: 'Thornbury Biscuits signs the same day', why: 'It was the right box, and you promised only what you may promise.', text: '"I like a no with a number in it," Zainab writes, and signs. Imani says no to the 60 days, and yes to you. In January, you phone and ask how many broke. Now you have a number for biscuits, too.' },
            plain: (c) => (ASKS(c)
              ? { day: 'Later', title: 'Thornbury Biscuits signs a week later', why: 'You asked about the grease, and they had told you that morning.', text: '"Didn\'t Rowena tell you?" You write again, with $1.16 for the coated box. By then, Zainab has left. They sign it a week later.', mixed: true }
              : { day: 'Later', title: 'Thornbury Biscuits signs for the wrong box', why: 'You gave them the price of the standard box, and they need the coated one.', text: 'You have to tell them that it is 6 cents more. For 40,000 boxes, that is $2,400. Zainab pays half of it, and Imani says yes to the other half. She says it very slowly.', clue: 'Coated boxes cost 6 cents more: $1.21 on the list, and $1.16 with your 5 cents off. And you knew about the butter.' }),
            days: { day: 'Later', title: 'Imani lands, and reads "60 days"', why: 'The price was yours to give. The 60 days were not.', text: 'Zainab signed at once. "We pay for the paper in December, and they pay us in February," Imani says. She keeps your word, and asks you to read one page again.', clue: 'How you sell was on the shelf: customers pay within 30 days. For anything longer, you ask Imani.' },
            yes: { day: 'Later', title: 'Imani lands, and reads your email', why: 'You said yes to something that wasn\'t yours to give.', text: 'They need the coated box, which is $1.21 on the list. You may take off 5 cents, and $1.05 is 16 cents less. That is $6,400 a year, and the money comes after 60 days. "We will keep your word," Imani says. "This time."', clue: 'How you sell was on the shelf: up to 5 cents on your own, 30 days to pay, and 6 cents more for coated boxes.' },
            wait: { day: 'Later', title: 'Thornbury Biscuits signs in January', why: 'You gave nothing away, but you could have offered something.', text: 'Zainab had wanted to sign on that day. "Five cents and 30 days would have been enough," they say later. Nobody had told them that you could do that.', mixed: true },
            eve: { day: 'Later', title: 'Zainab Coker reads your offer too late', why: 'The offer was right, and it came after 3:30.', text: 'It is the next morning, and the day for signing is over. They sign in January, for the same price. Until then, the biscuits go out in the old boxes.', mixed: true },
            none: { day: 'Later', title: 'Zainab Coker left at 3:30', why: 'You never answered.', text: 'The next day, they order from Packwell again. You may ask once more in January.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['sazmail', 'prices', 'sahouse'], ask: 'sazed.can', out: 'coat' },
        },
        sathanks: {
          title: 'A thank-you for Stan Kubiak',
          brief: 'At the fair, Stan sent Vandermeer Nuts to your table. He is happy with his own supplier, and he liked your pens.',
          byHand: 8, quick: true, main: 'sastan', needs: ['sastan'],
          asks: [{ id: 'sathanks.mail', text: 'Write a short thank-you email to Stan.' }, { id: 'sathanks.warm', text: 'Write a warm thank-you to Stan, and tell him what it meant to us.' }],
          choices: [
            { id: 'offer', label: 'Thank him, and add that he can always ask you for a price, if he ever needs one', min: 2, hand: -3, sent: 'Thanked Stan, and offered him a price' },
            { id: 'send', label: "Send him Polly's email", min: 1, hand: false, sent: "Sent Stan Polly's email" },
            { id: 'hand', label: 'Write him three lines by hand, and put a few pens in', min: 8, sent: 'Wrote to Stan by hand, with pens' },
            { id: 'visit', label: 'Drive over to his kitchen this afternoon, with a box of samples', min: 15, hand: 10, sent: 'Visited Stan, with samples' },
            { id: 'money', label: 'Offer him 2% of the order. He brought you $12,500, and that deserves more than words', min: 2, hand: -3, sent: 'Offered Stan 2% of the order' },
          ],
          comes: {
            hand: { day: 'Later', title: 'Your card hangs in a pierogi kitchen', why: 'It was short, it was from you, and it wanted nothing.', text: 'In February, somebody phones. "Stan says that I should talk to you." Stan still has his supplier of 20 years. You still like that.' },
            send: (c) => (c.key.startsWith('sathanks.mail')
              ? { day: 'Later', title: 'Stan asks when you are coming', why: 'It was a nice email, and it promised a visit that you had never planned.', text: '"You wrote that you would come by for pierogi," Stan says on the phone in February. You had forgotten that. He hadn\'t.', mixed: true }
              : { day: 'Later', title: 'Stan writes back, "No problem"', why: 'It was a nice email, and he gets forty of them a day.', text: 'He read it between two others. By February, both of you have forgotten it.', mixed: true }),
            visit: { day: 'Later', title: 'Stan has flour on his hands', why: 'You came yourself, and you brought something to sell.', text: 'He is glad to see you, and he is in the middle of 600 pierogi. "Thank you," he says, and looks at the samples. "But I told you that I\'m happy."', mixed: true },
            offer: { day: 'Later', title: 'Stan heard a sales pitch', why: 'You thanked him, and at the same time you wanted something.', text: '"My supplier is fine, thank you." At the next fair, he walks past your table, and looks at the pens.', clue: 'It was on his card, in your own writing: "Happy with his supplier of 20 years."' },
            money: { day: 'Later', title: 'Stan says no to the $250', why: 'He did you a favor, and you made a business out of it.', text: '"I told them because it was true," he writes. Imani would like to know who said that you may give 2% of an order to anybody.', clue: 'The card said, "Just being nice." And 2% of an order isn\'t yours to give away.' },
            none: { day: 'Later', title: 'Stan asks Vandermeer if it worked out', why: 'He never heard from you.', text: 'It did. "They could have told me," he says. He isn\'t angry. He just tells the next one about somebody else.', clue: leftOnDesk('Tuesday') },
          },
          best: { hand: true, out: 'hand' },
        },
        sanext: {
          title: 'One thing to do differently',
          brief: 'Your week ends here. You know yourself: you can keep one new habit, and not seven.',
          byHand: 10, main: 'sadiary', needs: ['sadiary'],
          asks: [{ id: 'sanext.list', text: 'What should I do differently from now on?' }, { id: 'sanext.one', text: 'What do most of these have in common? Give me one thing to change, and say when in the day I do it.' }],
          choices: [
            { id: 'all', label: 'Put everything from this week on one page, and hang it next to your screen', min: 3, sent: 'Hung up a list' },
            { id: 'daily', label: 'Put 20 minutes in your calendar, every day at the same time, for whoever has waited longest', min: 2, sent: 'Put 20 minutes a day in the calendar' },
            { id: 'polly', label: 'Let Polly answer every new email by itself from now on, so that nobody ever waits', min: 4, sent: 'Let Polly answer by itself' },
            { id: 'faster', label: 'Decide to answer everybody within the hour from now on', min: 1, hand: -8, sent: 'Decided to answer within the hour' },
          ],
          comes: {
            daily: { day: 'Later', title: 'In December, nobody waits longer than a day', why: 'You chose one thing, and you gave it a time.', text: 'Every day, you begin with the oldest question. Most answers are short. "You always write back," a new customer says, as if it were something special.' },
            all: { day: 'Later', title: 'The list is still hanging there', why: 'It was all true, and it was too much to do.', text: 'In December, somebody writes a phone number on it. You have cleaned the car. Two customers have waited a week.', mixed: true },
            faster: { day: 'Later', title: 'You were faster until Thursday', why: 'You wanted it, but it had no time and no place.', text: 'On Friday the phone rang a lot. In December, somebody waits nine days for a price again.', mixed: true },
            polly: { day: 'Later', title: 'Polly has promised somebody five days', why: 'Nobody waited, and nobody read what went out in your name.', text: 'It was a friendly answer, and it came after one minute. The factory needs two weeks, and Polly had never heard of that. You phone to take it back.', clue: 'The old price list, the late boxes for Norvale Foods, the butter: only you knew about those this week. Nobody would have looked for them.' },
            none: { day: 'Later', title: 'In December, it is the same week again', why: 'You never wrote down what you would change.', text: 'There are four cards in your coat, and somebody has waited eight days. You remember that there was something.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['sadiary'], ask: 'sanext.list', out: 'daily' },
        },
      },
    },
  ],
};
