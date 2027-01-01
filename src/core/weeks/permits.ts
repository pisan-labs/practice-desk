/** The city permit clerk's Friday to Thursday: the same answer for everybody, and anybody may read it. */
import type { Ctx, Result, Week } from '../later';
import { leftOnDesk } from '../words';
import { PERMITS_FILES } from './permits-files';

/** Wednesday begins at 2:40. The papers for the zoning board go out at 3:20. */
const PAPERS = 40;
const before = (minutes: number) => (c: Ctx): boolean => c.now + minutes <= PAPERS;

const BLANKS: Result = { day: 'Later', title: 'A website full of brackets', why: 'Polly didn\'t have our code, so it left a blank for each number.', text: '"How high may a fence be? Up to blank feet." Hugo Lindahl reads it out at the counter, and doesn\'t even smile. Layla takes the page down on the first day.', clue: 'The code was on the shelf, and it has an answer for five of the six questions.' };

export const PERMITS_WEEK: Week = {
  files: PERMITS_FILES,
  days: [
    {
      day: 'Friday', date: 'May 15', minutes: 125,
      opens: 'The counter closes at **4:00**, and today\'s answers go out then.',
      shelf: ['pecode', 'pepublic', 'pehours'],
      calls: [
        { after: 1, minutes: 18, text: 'The phone. Somebody wants to know how high a snowman may be. It is for next winter. They like to plan.' },
        { after: 2, minutes: 14, text: 'Two children are at the counter. They want a permit for a lemonade stand, and have brought you a cup, "for your file."' },
        { after: 4, minutes: 20, text: 'Somebody has parked a boat in front of city hall. Everybody who comes in asks you if a boat needs a permit.' },
      ],
      tasks: {
        petwo: {
          title: 'Two people ask the same thing',
          brief: 'Ravi Menon and Fatou Banda are neighbors. Other people at this counter have answered the same question before you.',
          byHand: 15, main: 'peask', plus: ['pecode'], needs: ['peask', 'pecode'],
          asks: [{ id: 'petwo.reply', text: 'Answer these two emails.' }, { id: 'petwo.one', text: 'Write one answer that we can send to both.' }],
          choices: [
            { id: 'old', label: 'Tell both what we said in October. What was right then can\'t be wrong now', min: 6, sent: 'Told both that they need no permit' },
            { id: 'march', label: 'Tell both what we said in March. It is the newer one of the two', min: 6, sent: 'Told both that every shed needs a permit' },
            { id: 'send', label: 'Send it to both', labelByHand: 'Write one answer with the section of our code, and send it to both', min: 8, sent: 'Sent both the same answer' },
            { id: 'one', label: 'Send it to Ravi Menon, and ask Fatou Banda to bring the paper from that other city', min: 10, sent: 'Gave two neighbors two answers' },
          ],
          comes: {
            send: (c) => (c.hand || c.has('pecode')
              ? { day: 'Tuesday', title: 'Two forms in one envelope', why: 'Both got the same answer, and it stands in our code.', text: 'Ravi Menon and Fatou Banda have met on the sidewalk, and compared. "Section 8.1," they both say. Now they share one truck for the wood. And Gloria writes to the two people from October and March.' }
              : { day: 'Monday', title: 'Two neighbors have half an answer', why: 'The email said that we have to look it up. It was on our own shelf.', text: 'Both of them ask again, in the same words, five minutes apart. You open the code. It takes one minute to find, and both get a second email.', mixed: true }),
            old: { day: 'Wednesday', title: 'Ravi Menon has already built the floor', why: 'You repeated an old answer, and our code says something else.', text: 'Desmond sees it while driving by. 140 square feet, and no permit. Now they have to apply, and stop until then. "But I have it in writing from you," Ravi Menon says. They do.', clue: 'Section 8.1 of our code, on the shelf: no permit up to 120 square feet. This shed has 140.' },
            march: { day: 'Wednesday', title: 'Fatou Banda reads section 8.1', why: 'These two do need a permit. But the reason was wrong.', text: '"It says that a small shed needs none. So why did you write \'every shed\'?" Somebody else on Tulip Street had already given up on a small one. You write to all of them again.', mixed: true },
            one: { day: 'Monday', title: 'Two neighbors compare their emails', why: 'They asked the same question, and only one of them got an answer.', text: '"Ravi got a whole page, and I got homework," Fatou Banda says at the counter. The paper from the other city doesn\'t help, either. It is from another city.', clue: 'Both want 10 by 14 feet behind the house. Another city\'s rules don\'t count here.' },
            none: { day: 'Monday', title: 'Two people wait for the same answer', why: 'Nobody had written back.', text: 'Ravi Menon phones at nine, and Fatou Banda at ten past nine. At twenty past nine, you can say section 8.1 without looking.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['peask', 'pecode'], ask: 'petwo.one', out: 'send' },
        },
        pefull: {
          title: 'Is everything there?',
          brief: 'Meera Iyer\'s porch came in today. Gloria can begin with it as soon as it is complete.',
          byHand: 18, main: 'peporch', needs: ['peporch'],
          asks: [{ id: 'pefull.gaps', text: 'What is missing here?' }, { id: 'pefull.letter', text: 'Write a letter about what is missing.' }],
          choices: [
            { id: 'send', label: (c) => (c.key.startsWith('pefull.gaps') ? 'Mail the letter that Polly put below it' : 'Mail it today'), labelByHand: 'Write one letter with everything that is missing, and mail it', min: 7, sent: 'Sent one letter about what is missing' },
            { id: 'call', label: 'Phone about the distances today. We can ask for the rest when Gloria gets to it', min: 9, sent: 'Asked for the distances only' },
            { id: 'number', label: 'Mail it, and say that we also need the license number of the builder before we can begin', min: 8, sent: 'Asked for the builder\'s number as well' },
            { id: 'full', label: 'Stamp it as complete today. The distances can be measured at the house', min: 2, hand: -12, sent: 'Stamped it as complete' },
          ],
          comes: {
            send: { day: 'Thursday', title: 'Meera Iyer comes in with one page', why: 'You asked for everything at once, and for nothing else.', text: 'The distances are on it, and the posts, and the beams. The rose bushes now have names. You stamp it on the same morning, and the 15 days begin.' },
            call: { day: 'Thursday', title: '"Is there a third letter?"', why: 'You asked for one thing, and two were missing.', text: 'Meera Iyer measured everything on Saturday. Now Gloria asks what holds up the roof. "You could have told me that on Friday." The 15 days haven\'t begun.', clue: 'It stood on the back of the form: everything that is missing in one letter. With a roof, we also need posts and beams.' },
            number: { day: 'Wednesday', title: 'Meera Iyer picks a builder in a hurry', why: 'You asked for something that can come later.', text: 'They took the first one who answered the phone. "I wanted to compare three. But your letter said that you can\'t begin without it." We could have.', clue: 'The builder\'s number can come later, before the work begins. It says so on the back of the form.' },
            full: { day: 'Tuesday', title: 'Gloria brings the porch back', why: 'The stamp started the 15 days, and nobody could check the plan.', text: '"How far is it from the street? What holds up the roof?" Nobody can tell. Gloria crosses out the stamp, so the porch isn\'t complete after all. You write the letter today, and you say sorry for the stamp.', clue: 'The sketch had no distances, and nothing about the roof. The back of the form asks for both.' },
            none: { day: 'Tuesday', title: 'Meera Iyer thinks that we are working on it', why: 'Nobody had told them that something is missing.', text: '"How far are you with my porch?" We haven\'t started. You tell them what is missing now, and it sounds worse than on Friday.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['peporch'], ask: 'pefull.letter', out: 'send' },
        },
        peneigh: {
          title: 'What are they building over there?',
          brief: 'Clifford Abernathy has phoned twice, and wants it in writing today.',
          byHand: 15, main: 'peclif', plus: ['pepublic'], needs: ['peclif', 'pepublic'],
          asks: [{ id: 'peneigh.reply', text: 'Answer this email.' }, { id: 'peneigh.every', text: 'Answer this email, and answer every question in it.' }],
          choices: [
            { id: 'owners', label: 'Write that only the owners can tell them, and that they should ask there', min: 3, hand: -9, sent: 'Said that only the owners can tell them' },
            { id: 'back', label: 'Send it, with the day on which the family is back, so that they can talk to each other', min: 6, sent: 'Told a neighbor when the family is back' },
            { id: 'first', label: 'Ask the Vasquez family first if they mind, and answer after that', min: 13, hand: -2, sent: 'Asked the owners first' },
            { id: 'open', label: 'Send it. It has what is open, and nothing about the trip', labelByHand: 'Write what is open by our card, and that we don\'t say when somebody is away', min: 1, sent: 'Told them what is open to everybody' },
          ],
          comes: {
            open: { day: 'Monday', title: 'Clifford Abernathy is a little disappointed', why: 'You said what is in the file for everybody, and what isn\'t for anybody.', text: '"Only a deck? I thought that it would be a tower." About the family, there was one line: we never say when people are at home. They understand that. They don\'t want it said about them, either.' },
            back: { day: 'Tuesday', title: 'Everybody on Ferry Lane knows', why: 'You wrote down how long a house is empty.', text: 'Clifford Abernathy meant well, and told the whole street, "so that we can all watch the house." Now eleven people know how long the family is away. Gloria takes the email out of your hand, very slowly.', clue: 'The card on the shelf names it: we cover when somebody is away from home.' },
            owners: { day: 'Tuesday', title: 'Clifford Abernathy brings the city\'s own flyer', why: 'The file is open, and you said that it wasn\'t.', text: '"Your files are open to everybody. It says so, next to the door." It does. You show them the size of the deck, and they want to see two more files, just to be sure.', clue: 'The card on the shelf says that our files are open, and that nobody has to say why they ask.' },
            first: { day: 'Wednesday', title: 'An answer from Portugal', why: 'You were polite, but it wasn\'t the family\'s decision.', text: '"Of course. But why do you ask us? Isn\'t that public?" It is. Clifford Abernathy gets the answer on Wednesday, and could have had it on Friday.', mixed: true },
            none: { day: 'Monday', title: 'Clifford Abernathy stands at the counter', why: 'They had asked three times, and nobody had answered.', text: 'They have a folding chair with them. "I have time." You get the file, and it takes four minutes.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['peclif', 'pepublic'], ask: 'peneigh.reply', out: 'open' },
        },
        pefence: {
          title: 'A dog, a corner and a fence',
          brief: 'Hugo Lindahl is at the counter, with the dog. They want to buy the wood on Saturday.',
          byHand: 8, quick: true, main: 'pehugo', plus: ['pecode'], needs: ['pehugo', 'pecode'],
          asks: [{ id: 'pefence.high', text: 'How high may this fence be?' }, { id: 'pefence.six', text: 'Is there a way to get 6 feet here?' }],
          choices: [
            { id: 'six', label: 'Say 6 feet. It is the side of the house, and not the front', min: 5, sent: 'Said 6 feet' },
            { id: 'mail', label: 'Ask them to send the question by email, so that they get it in writing', min: 3, hand: -5, sent: 'Asked for an email' },
            { id: 'four', label: 'Say 4 feet, and give them a copy of section 7', min: 6, hand: 1, sent: 'Said 4 feet, with a copy of section 7' },
            { id: 'seven', label: 'Say 6 feet, and 7 if the neighbor signs', min: 7, hand: 2, sent: 'Said 6 feet, or 7 with a signature' },
          ],
          comes: {
            four: { day: 'Tuesday', title: 'The dog has a new idea', why: 'You looked it up, and they saw where it stands.', text: 'Hugo Lindahl takes 4 feet along the street, and 6 feet behind the house. The dog gets the part behind the house. "Good that I asked before I bought the wood."' },
            six: { day: 'Thursday', title: 'Forty boards are too long', why: 'On a corner lot, that side is the front, too.', text: 'The fence stands, without a permit, and the next driver phones, because nobody can see around the corner. Hugo Lindahl has to cut off two feet, board by board. The dog watches.', clue: 'Section 7.1, on the shelf: on a corner lot, both sides along a street are "in front." There, it is 4 feet.' },
            seven: { day: 'Thursday', title: 'A street can\'t sign', why: 'There is no neighbor on that side. There is Canal Street.', text: 'Hugo Lindahl has bought the wood for 7 feet, and looks for somebody who can agree. You find section 7.1 together. It is 4 feet. The store takes back half of the wood.', clue: 'The slip says "along Canal Street." Section 7.1 has a line for corner lots.' },
            mail: { day: 'Monday', title: 'The same question, by email', why: 'They were in front of you, and the code was behind you.', text: '"Here is my question again. The wood was 20% off on Saturday." It takes you two minutes to answer, as it would have on Friday.', mixed: true },
            none: { day: 'Monday', title: 'Hugo Lindahl went home', why: 'They had waited until the counter closed.', text: 'The dog has left something on the floor. It is a napkin with a drawing of a fence, and it says 6 feet.', clue: leftOnDesk('Friday') },
          },
          best: { hand: true, read: ['pecode'], out: 'four' },
        },
        pedays: {
          title: '"Will I have an answer by then?"',
          brief: 'Tomoko Hayashi has to tell the carpenter today. Gloria likes this wall, and says that it won\'t take long.',
          byHand: 14, main: 'pehaya', plus: ['pehours'], needs: ['pehaya', 'pehours'],
          asks: [{ id: 'pedays.reply', text: 'Answer this email.' }, { id: 'pedays.last', text: 'What is the last day for our answer? Count the days, and then answer this email.' }],
          choices: [
            { id: 'may18', label: 'Write that they will hear from us by Monday, May 18', min: 5, sent: 'Promised an answer by May 18' },
            { id: 'soon', label: 'Write that the 28th should be fine. Gloria says that it won\'t take long', min: 7, sent: 'Said that the 28th should be fine' },
            { id: 'may28', label: 'Write that they will hear from us by Thursday, May 28, at the latest', min: 5, sent: 'Promised an answer by May 28' },
            { id: 'may29', label: 'Write that they will hear from us by Friday, May 29, at the latest', min: 5, sent: 'Promised an answer by May 29' },
          ],
          comes: {
            may29: { day: 'Later', title: 'The carpenter comes in June', why: 'You named the last day, and it was the right one.', text: 'The answer went out on May 29, at three. Tomoko Hayashi had moved the carpenter by a week, and had time to empty the kitchen. They found a spoon that they had looked for since 2019.' },
            may18: { day: 'Tuesday', title: 'Tomoko Hayashi phones at eight', why: 'You counted from the first stamp, and the drawing came later.', text: '"Yesterday was the 18th." The days began on May 6, when it was complete. You write again, with the 29th in it, and the carpenter writes a bill for the changed date.', clue: 'The 15 days begin when the application is complete. That stamp is from May 6.' },
            may28: { day: 'Later', title: 'City hall was closed twice', why: 'You counted a day on which nobody was here.', text: 'On the 28th, the carpenter stands in the kitchen, with a hammer and nothing to do. The answer comes on Friday, at three. "You wrote Thursday," says Tomoko Hayashi. You did.', clue: 'The flyer was on the shelf: closed on Friday, May 22, and on Monday, May 25.' },
            soon: { day: 'Later', title: 'A carpenter drinks tea', why: '"Should be fine" was a promise, and nobody could keep it.', text: 'Gloria was sick for two days. On the 28th, there was a carpenter in the kitchen, and no permit. It came on the 29th. "But you wrote that it was fine." We were in time, and the carpenter had lost a day.', clue: 'It is in what we tell everybody: we name the last day, and never an earlier one.' },
            none: { day: 'Monday', title: 'Tomoko Hayashi has booked the carpenter', why: 'They heard nothing, and hoped.', text: 'It was for the 28th. You tell them that it can take until the 29th. They phone the carpenter, and then they phone you again.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['pehaya', 'pehours'], ask: 'pedays.last', out: 'may29' },
        },
      },
    },
    {
      day: 'Monday', date: 'May 18', minutes: 75,
      opens: 'Desmond has been out since seven, and has hung up a **red paper** on Tannery Row.',
      shelf: ['petable', 'pechange'],
      calls: [
        { after: 1, minutes: 8, text: 'The phone. Somebody has a permit from 1961 in a frame on the wall. They would like to know if it is still good.' },
        { after: 3, minutes: 9, text: 'The printer has printed "PERMIT" 200 times, in red. Gloria thinks that it wants something from us.' },
      ],
      tasks: {
        pefee: {
          title: 'What does the permit for the deck cost?',
          brief: 'The bill for 22 Ferry Lane goes out today. Desmond drove past at eight: the deck is finished. The permit isn\'t.',
          byHand: 14, main: 'pefile22', plus: ['petable'], needs: ['pefile22', 'petable'],
          asks: [{ id: 'pefee.sum', text: 'What is the fee for this?' }, { id: 'pefee.steps', text: 'Work out the fee for this, and show the steps.' }],
          choices: [
            { id: 'f135', label: 'Send a bill for $135', min: 1, sent: 'Sent a bill for $135' },
            { id: 'f270', label: 'Send a bill for $270', min: 2, sent: 'Sent a bill for $270' },
            { id: 'f225', label: 'Send a bill for $225', min: 3, sent: 'Sent a bill for $225' },
            { id: 'f205', label: 'Send a bill for $205', min: 3, sent: 'Sent a bill for $205' },
            { id: 'wait', label: 'Keep the bill here until the owners are back, and ask them what happened', min: 4, hand: -8, sent: 'Kept the bill until the owners are back' },
          ],
          comes: {
            f225: { day: 'Later', title: 'Marisa Vasquez pays $225', why: 'You used our price, and the permit fee counted twice.', text: '$90 twice, and $45 for the plan check. "My sister on Bishop Street paid twice as well," they say, "for the same mistake." They had compared.' },
            f135: { day: 'Wednesday', title: 'Gloria puts two bills next to each other', why: 'It was the fee for a deck that nobody has built yet.', text: '"In March, somebody on Canal Street did the same, and paid twice. Why not these people?" You don\'t have a reason. A second bill goes out, for $90, with a letter that nobody enjoys.', clue: 'You had heard it from Desmond: the deck was there already. The last line of the fee table is for that.' },
            f270: { day: 'Wednesday', title: '$45 too much', why: 'Only the permit fee counts twice, and you doubled everything.', text: 'Gloria checks it against the table. "The plan was checked once, so it is paid once." You write a new bill, and an email to Portugal that says sorry.', clue: 'The last line of the fee table: the permit fee counts twice, and the plan check stays as it is.' },
            f205: { day: 'Wednesday', title: 'The form says $5,000', why: 'You took the value from the form, and our own price was higher.', text: '192 square feet at $30 are $5,760. "We take the higher one from everybody," Gloria says. "Otherwise, all decks in this city cost a dollar." The new bill is $20 higher.', clue: 'The first line of the fee table: what the form says, or our price by the square foot. The higher one counts.' },
            wait: { day: 'Tuesday', title: 'Gloria asks for the bill', why: 'It was kind, but the fee doesn\'t depend on the story.', text: '"They may tell us everything. It is still $225." You send it a day later. Nobody is hurt by it, and nobody is helped.', mixed: true },
            none: { day: 'Tuesday', title: 'There is no bill for the deck', why: 'It was never worked out.', text: 'Gloria looks for it in two folders, and then under the printer. There are 200 permits there, all red, and no bill.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['pefile22', 'petable'], ask: 'pefee.steps', out: 'f225' },
        },
        pefar: {
          title: 'An email from Portugal',
          brief: 'The Vasquez family is a friendly one. They don\'t know yet that Desmond was at their house today.',
          byHand: 18, main: 'pemari', folder: ['pemari', 'pebegun'], plus: ['pebegun'], needs: ['pemari', 'pebegun'],
          asks: [{ id: 'pefar.reply', text: 'Answer this email.' }, { id: 'pefar.easy', text: 'Answer this email, and make it as easy for them as you can.' }],
          choices: [
            { id: 'once', label: 'Send it, and add that they pay the normal fee, because the builder misled them', min: 3, sent: 'Promised them the normal fee' },
            { id: 'back', label: 'Answer when they are back on the 26th. There is nothing that they can do from there', min: 1, hand: -16, sent: 'Left the answer until they are back' },
            { id: 'good', label: 'Send it, and add that Desmond drove past today, and that the deck looks well made from the street', min: 3, sent: 'Wrote that the deck looks well made' },
            { id: 'send', label: 'Send it', labelByHand: 'Write what happens now, point by point, as the card in the folder has it', min: 1, sent: 'Wrote what happens now, for everybody' },
          ],
          comes: {
            send: (c) => (c.hand || c.has('pebegun')
              ? { day: 'Tuesday', title: 'Marisa Vasquez isn\'t happy, and isn\'t surprised', why: 'You told them what we do with everybody, and nothing that you would have to take back.', text: '"Twice the fee, and nobody on it until it has passed. All right." They also have a few questions for the builder. The insurance will wait.' }
              : { day: 'Tuesday', title: '"And what happens now?"', why: 'The no was right, but our five steps weren\'t in it.', text: 'Marisa Vasquez writes again. What does it cost now? Who pays if Desmond wants to see what is covered? You copy the five lines from the card, and send them after all.', mixed: true }),
            once: { day: 'Wednesday', title: 'Somebody on Canal Street wants $90 back', why: 'You gave one family something that nobody else had got.', text: '"My builder misled me, too. I read your email to the Vasquez family in the file." Gloria reads it as well. You have to tell Marisa Vasquez that the fee counts twice after all.', clue: 'The last line of the card in the folder: the same for everybody, whoever made the mistake.' },
            good: { day: 'Wednesday', title: '"The city says that it is well made"', why: 'You said something about the deck, and nobody had inspected it.', text: 'Marisa Vasquez has sent your line to the insurance, and to the builder. Desmond hasn\'t been on that deck for one minute. "I saw it from my truck," they say. Gloria takes it back in writing.', clue: 'Nobody had inspected it. By the card in the folder, it has to pass first, and until then nobody uses it.' },
            back: { day: 'Wednesday', title: 'Marisa Vasquez has told the insurance yes', why: 'There was something that they could do, and nobody told them.', text: 'They had taken no answer for a good answer. And somebody at home is planning to use the deck. "If I had known, I would have phoned at once."', clue: 'The first line of the card in the folder: nobody uses it until it has passed. They had to hear that now.' },
            none: { day: 'Wednesday', title: 'Marisa Vasquez writes a second time', why: 'The first email had no answer.', text: '"Is the permit in the mail?" There is no permit. You write what you could have written on Monday, and it sounds colder now.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['pemari', 'pebegun'], ask: 'pefar.reply', out: 'send' },
        },
        pestop: {
          title: 'The red paper on the door',
          brief: 'It hangs on Soraya Gill\'s house. "I have read it three times," they say, "and I still don\'t know what I may do."',
          byHand: 16, main: 'peorder', needs: ['peorder'],
          asks: [{ id: 'pestop.three', text: 'Say this in three short sentences.' }, { id: 'pestop.plain', text: 'Say this in plain words, and leave nothing out.' }],
          choices: [
            { id: 'cabinets', label: 'Send it, and add that they can go on with the cabinets until then', min: 2, sent: 'Said that the cabinets can go on' },
            { id: 'send', label: 'Send it to Soraya Gill', labelByHand: 'Write all six points in plain words, and send them', min: 1, sent: 'Sent it in plain words' },
            { id: 'engineer', label: 'Send it, and add that with a beam from an engineer, the wall can stay out', min: 2, sent: 'Said that the wall can stay out with a beam' },
            { id: 'phone', label: 'Phone Soraya Gill, and explain it. People understand a voice better than a page', min: 9, hand: -6, sent: 'Explained it on the phone' },
          ],
          comes: {
            send: (c) => ({ day: 'Wednesday', title: 'Soraya Gill makes three phone calls', why: c.key.startsWith('pestop.three') ? 'The three sentences were long, but it was all in there.' : 'It was all in there, and every word was easy.', text: 'The kitchen people stay at home. Gloria says what has to hold up the ceiling until then. And an engineer comes on Thursday. "Now I know what I may do. Nothing, and then a lot."' }),
            cabinets: { day: 'Wednesday', title: 'Desmond hears a drill', why: 'The paper stops all work, and you allowed some of it.', text: 'Two people are hanging up cabinets, under a ceiling that has lost its wall. "The city said that we may." Desmond sends them out. Gloria asks you who the city was.', clue: 'The notice says "any and all work." Only what Gloria orders to make the house safe may go on.' },
            engineer: { day: 'Later', title: 'The engineer wants a post as well', why: 'You promised what an engineer would find, and no engineer had looked.', text: 'The beam costs $4,000, and it needs a post in the middle. Soraya Gill shows you your line: "With a beam, the wall can stay out." They had already ordered a table for the open kitchen. It was for the place where the post is now.', clue: 'The notice only asks for a drawing by an engineer. It doesn\'t say what the engineer will find.' },
            phone: { day: 'Wednesday', title: 'Soraya Gill remembers half of it', why: 'It was a good call, and nothing of it was left on paper.', text: '"Was it 10 days or 15? And may I take the paper down when the neighbors come?" You write it down after all. This time they can read it twice.', mixed: true },
            none: { day: 'Tuesday', title: 'Soraya Gill has taken the paper down', why: 'Nobody had told them that they mustn\'t.', text: 'It is in the kitchen drawer, next to the candles. Desmond hangs up a new one. Nobody mentions the $500, this time.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['peorder'], ask: 'pestop.plain', out: 'send' },
        },
        pefive: {
          title: 'Five feet, or four?',
          brief: 'Nadir Malik has the wood for 5 feet in the garage, and wants to begin on the weekend.',
          byHand: 12, main: 'pemalik', plus: ['pechange'], needs: ['pemalik', 'pechange'],
          asks: [{ id: 'pefive.which', text: 'Which height counts for this fence?' }, { id: 'pefive.write', text: 'Write to Nadir Malik which height counts for this fence.' }],
          choices: [
            { id: 'old', label: 'Write that 5 feet is fine. It came in on April 24', min: 2, sent: 'Said 5 feet' },
            { id: 'new', label: 'Write that it is 4 feet. It was complete on May 4', min: 2, sent: 'Said 4 feet' },
            { id: 'form', label: 'Write that the old form doesn\'t count anymore, send a new one, and offer to fill it in together', min: 13, sent: 'Sent a new form' },
            { id: 'gloria', label: 'Ask Gloria which day counts, and have the answer written on the sheet', min: 7, sent: 'Had Gloria decide it for everybody' },
          ],
          comes: {
            gloria: { day: 'Wednesday', title: 'One more line on the sheet', why: 'The sheet didn\'t say it, and now it says it for everybody.', text: 'Gloria asks the city\'s lawyer, and writes: "What came in by April 30 goes by the old rule, if the rest was here within 30 days." So it is 5 feet for Nadir Malik. Two more people have asked today, and you read them the same line.' },
            old: { day: 'Wednesday', title: 'Gloria says 5 feet as well', why: 'You were lucky. The sheet didn\'t say which day counts.', text: '"And what have you told the others?" There are two more, and somebody else at the counter has told them 4. You phone both of them, and say sorry for the city.', mixed: true },
            new: { day: 'Thursday', title: 'Nadir Malik has cut 31 boards', why: 'You decided which day counts, and the sheet doesn\'t say it.', text: 'Gloria decides that the day it came in counts. So 5 feet would have been fine. "Can you glue a foot back on?" Nadir Malik asks. They aren\'t joking.', clue: 'The sheet has a date for the new rule, and no word about applications that were already here.' },
            form: { day: 'Thursday', title: 'Nadir Malik brings back two forms', why: 'The first one was good. You made them start again.', text: 'Gloria decides that the day it came in counts. "So why did I do this twice?" It rains from now on, the radio says, and the fence isn\'t there.', clue: 'The application had come in, and it was complete. Nothing on the sheet says that an old form doesn\'t count.' },
            none: { day: 'Wednesday', title: 'Nadir Malik has bought the paint', why: 'They had asked which height counts, and heard nothing.', text: '"I take it that five is fine?" You don\'t know. Gloria has to decide it on the phone, between two meetings.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['pemalik', 'pechange'], ask: 'pefive.which', out: 'gloria' },
        },
      },
    },
    {
      day: 'Tuesday', date: 'May 19', minutes: 80,
      opens: 'Gloria is in the office until **4:00**. Desmond is on the road.',
      shelf: ['pesafe', 'pepublic'],
      calls: [
        { after: 1, minutes: 9, text: 'The phone. A neighbor\'s rooster begins at four in the morning. Somebody holds up the phone, so that you can hear it.' },
        { after: 2, minutes: 8, text: 'Two people in wedding clothes are at the counter. They need the office next door, and they have four minutes. You show them the way.' },
      ],
      tasks: {
        pehold: {
          title: '"Can you just tell me if it will hold?"',
          brief: 'The email came half an hour ago. Rafa Vasquez is at home, and you have the phone number.',
          byHand: 10, quick: true, main: 'perafa', plus: ['pesafe'], needs: ['perafa'],
          asks: [{ id: 'pehold.reply', text: 'Answer this email.' }, { id: 'pehold.load', text: 'How many people can a deck like this hold?' }],
          choices: [
            { id: 'load', label: 'Write what a deck is built for, 40 pounds on each square foot, and let Rafa work it out', min: 3, hand: 1, sent: 'Sent a number for the load' },
            { id: 'send', label: 'Send it, and go on with the copies', min: 1, hand: false, sent: "Sent Polly's answer, and told nobody" },
            { id: 'walk', label: 'Take the email to Gloria now, and phone Rafa after that', min: 11, hand: 0, sent: 'Took it to Gloria at once' },
            { id: 'book', label: 'Write that nobody may use the deck yet, and put it on Desmond\'s list for Thursday', min: 5, hand: -3, sent: 'Put the deck on the list for Thursday' },
            { id: 'ten', label: 'Write that ten people at a time should be all right, and that they shouldn\'t jump', min: 2, hand: -6, sent: 'Said that ten at a time should be all right' },
          ],
          comes: {
            walk: { day: 'Wednesday', title: 'There is tape around the deck', why: 'Something moved, and the right person knew it ten minutes later.', text: 'Gloria closed it on the phone, and Desmond was there before breakfast. The deck hangs on the house with nails, and not one bolt. The 30 friends will dance on the grass. "My parents will notice the tape, right?" Rafa asks. Right.' },
            send: { day: 'Wednesday', title: 'Nobody at city hall had heard of it', why: 'You sent an answer, and you kept the news to yourself.', text: 'This morning, Clifford Abernathy phones Gloria: three people are trying out a dance next door. Desmond goes there at once. Nails, no bolts, and one corner hangs an inch lower. Gloria holds up your email. "Yesterday at two?"', clue: 'Rafa wrote that it moves. The card on the shelf says what you do then: tell Gloria at once, and in person.' },
            book: { day: 'Wednesday', title: 'Desmond doesn\'t wait for Thursday', why: 'You said the right thing to Rafa, and too little to Gloria.', text: 'This morning, Desmond reads the list: "deck, moves." They turn the truck around. Nails, and no bolts. Nobody had been on it, because of your email. "Next time, come and get me," Gloria says.', mixed: true },
            load: { day: 'Wednesday', title: 'Rafa has worked it out', why: 'The number is for a deck that is built right, and nobody had looked at this one.', text: '"192 square feet, 40 pounds each. So it holds 7,680 pounds, and my friends are thin." This morning, Desmond finds nails where there should be bolts. Gloria closes it, and asks where the number came from.', clue: 'The card on the shelf: not with a number from a book. And it moves, so Gloria has to know at once.' },
            ten: { day: 'Wednesday', title: '"The city said ten"', why: 'You said how many it will hold, and nobody can know that.', text: 'This morning, ten people are standing on it, one by one, for a photo. Clifford Abernathy sends it to Gloria. Desmond finds nails, and no bolts. Everybody gets down, slowly, in the order in which they came.', clue: 'The card on the shelf: nobody at the counter answers this. Not even with "probably."' },
            none: { day: 'Wednesday', title: 'Rafa takes no answer for a yes', why: 'Somebody had written that a deck moves, and nobody read it.', text: 'This morning, Clifford Abernathy phones Gloria about music next door. Desmond finds nails, and no bolts. The deck is closed, and nobody got hurt. Gloria needs a minute before talking to you.', clue: leftOnDesk('Tuesday') },
          },
          best: { hand: true, read: ['pesafe'], out: 'walk' },
        },
        perecs: {
          title: 'Everything about 18 Bishop Street',
          brief: 'The copies go out today. Gloria wrote number 7, and has turned a little red. On the first two visits, nobody had opened the door, so there are no papers about them.',
          byHand: 18, main: 'peolga', plus: ['pepublic'], needs: ['peolga', 'pepublic'],
          asks: [{ id: 'perecs.cover', text: 'What do we cover before we send this?' }, { id: 'perecs.each', text: 'Go through the papers one by one. Does it go out, and what do we cover?' }],
          choices: [
            { id: 'six', label: 'Cover three things. Send all but the drawing, which they can look at here', min: 6, sent: 'Sent six papers, with three things covered' },
            { id: 'seven', label: 'Cover three things. Send all but the drawing and number 7, which says nothing about the house', min: 6, sent: 'Left out our own email' },
            { id: 'all', label: 'Send all seven as they are. Our files are open to everybody', min: 2, hand: -6, sent: 'Sent everything as it was' },
            { id: 'names', label: 'Cover all names, too, to be careful. Send all but the drawing, which they can look at here', min: 13, sent: 'Covered every name' },
          ],
          comes: {
            six: { day: 'Thursday', title: 'Olga Stepanova has read number 7', why: 'You covered what our card names, and nothing else.', text: '"Did Gloria get the vacation?" Yes, in August 2019. Olga Stepanova comes in to look at the drawing, and the attic is as it should be. Gloria laughs about it, a day later than everybody else.' },
            seven: { day: 'Thursday', title: '"Where is the page after June 3?"', why: 'You left out something because it was embarrassing, and that isn\'t a reason.', text: 'The pages have numbers, and Olga Stepanova can count. Now they want to know what we are hiding. Gloria reads number 7 out loud on the phone. It would have been easier on paper.', clue: 'The card on the shelf says that we don\'t cover what is only embarrassing, and that our own emails are open, too.' },
            all: { day: 'Thursday', title: 'The owner has to change their bank account', why: 'The file is open, but not every number in it.', text: 'The check was in the envelope, with the whole number. The person who had complained about the dust gets a phone call as well. Gloria writes two letters, and you find the stamps.', clue: 'The card on the shelf lists what we cover. Three of the seven papers have something from that list.' },
            names: { day: 'Thursday', title: 'Olga Stepanova asks who built the attic', why: 'You covered more than our card names, and you had no reason to write next to it.', text: '"Who owned it? Who built it? It looks like a secret." Names are open here. You make all the copies again, and the second envelope costs $4.10.', mixed: true },
            none: { day: 'Wednesday', title: 'Olga Stepanova is at the counter', why: 'The copies had not gone out.', text: '"I asked on Thursday. You said Tuesday." They sit down next to the copier, and read the flyer about the closed days, twice.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['peolga', 'pepublic'], ask: 'perecs.each', out: 'six' },
        },
        pesize: {
          title: 'A form, a sketch and two sizes',
          brief: 'Gloria looks at Mina Bakker\'s garage tomorrow, and wants to have papers that fit together.',
          byHand: 14, main: 'pegarage', needs: ['pegarage'],
          asks: [{ id: 'pesize.fit', text: 'Do the form and the sketch fit together?' }, { id: 'pesize.code', text: 'Do the form and the sketch fit together, and does each of them fit our code?' }],
          choices: [
            { id: 'form', label: 'Go by the form, and write on the sketch that it isn\'t the right one. Only the form is signed', min: 2, sent: 'Went by the form' },
            { id: 'both', label: 'Ask Mina Bakker which is right, for both things that differ, and have them correct and sign it', min: 4, sent: 'Asked for both, and had it signed again' },
            { id: 'big', label: 'Go by the sketch, to be careful, and ask for a drawing by an engineer', min: 3, sent: 'Asked for an engineer' },
            { id: 'pen', label: 'Phone Mina Bakker about the size of the garage, and correct the form yourself', min: 7, sent: 'Corrected the form yourself' },
          ],
          comes: {
            both: { day: 'Thursday', title: 'Mina Bakker measures again', why: 'The one who signs it is the one who knows it.', text: '"The sketch was my first idea. Then I saw the line of the lot." It is 20 by 24 feet, and 6 feet from the neighbor. There are new initials next to both numbers, and Gloria can begin.' },
            form: { day: 'Later', title: 'The garage is two feet wider', why: 'Two papers said two things, and you picked one.', text: 'The builder had taken the sketch. So the wall stands 4 feet from the neighbor, and 5 is the least. "But your office had both papers," the builder says. Gloria has to find a way, and it isn\'t a short one.', clue: 'The sketch had another size, and only 4 feet to the neighbor. Section 8.2 of our code asks for 5.' },
            big: { day: 'Thursday', title: 'Mina Bakker has phoned an engineer', why: 'You asked for something that they may not need.', text: '"$900, for a garage that I don\'t want to build?" It is the smaller one. Nobody had asked. The engineer hasn\'t started yet, luckily.', clue: 'The form and the sketch had two sizes. An engineer is only needed over 500 square feet, and nobody knew which size was right.' },
            pen: { day: 'Thursday', title: 'Gloria asks whose handwriting this is', why: 'You changed a paper that somebody else had signed, and you asked only about the size.', text: 'The size is right now. The distance still says 6 feet in one place and 4 in the other. Mina Bakker has to come in after all, and sign next to your numbers.', clue: 'Two things differ: the size, and the distance on the left. And the form has Mina Bakker\'s signature on it, not yours.' },
            none: { day: 'Wednesday', title: 'Gloria has two garages', why: 'Nobody had looked at the papers before.', text: '"Is it 20 feet or 22?" You don\'t know. Gloria puts it back on the pile, and takes the next one.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['pegarage'], ask: 'pesize.code', out: 'both' },
        },
        pefail: {
          title: 'What has to be fixed?',
          brief: 'Samir Hossain can\'t read Desmond\'s notes, and wants a letter today. Desmond answers the phone when the truck stands still.',
          byHand: 14, main: 'peinsp', needs: ['peinsp'],
          asks: [{ id: 'pefail.letter', text: 'Write Samir Hossain a letter about what has to be fixed.' }, { id: 'pefail.must', text: 'Write Samir Hossain a letter. Keep what has to be done apart from what is only advice.' }],
          choices: [
            { id: 'call', label: 'Phone Desmond about one of the numbers, and send it after that', min: 5, sent: 'Asked Desmond about one number first' },
            { id: 'three', label: 'Send it with three things to fix, and the handrail as Desmond wrote it: 36, has to be 34 to 38', min: 3, sent: 'Put the handrail on the list, at 36 inches' },
            { id: 'out', label: 'Send it with two things to fix. 36 is between 34 and 38, so the handrail is fine', min: 2, sent: 'Left the handrail out' },
            { id: 'white', label: 'Send it, and put the white edges on the list as well, so that everything gets done in one go', min: 5, sent: 'Turned the advice into a must' },
          ],
          comes: {
            call: { day: 'Thursday', title: '"That is a zero"', why: 'The note didn\'t fit itself, and only one person could know why.', text: 'The handrail is at 30 inches, and not at 36. "I wrote it on my knee," Desmond had said. Samir Hossain has raised it since, and the alarms are up. They have both been tested, by some toast.' },
            three: { day: 'Thursday', title: 'Samir Hossain has a question about numbers', why: 'The letter asked them to fix something that looked right.', text: '"You write that it is at 36, and has to be between 34 and 38. Isn\'t 36 between them?" It is. Desmond meant 30. You write a second letter, and Samir Hossain reads that one very carefully.', clue: 'It was in Desmond\'s notes: 36 inches, and "has to be 34 to 38. Fix." The two don\'t fit together.' },
            out: { day: 'Later', title: 'The stairs don\'t pass, again', why: 'The note didn\'t fit itself, and you guessed which half was wrong.', text: 'The handrail is at 30 inches. Desmond had written it badly. "It wasn\'t in your letter," Samir Hossain says, and that is true. They take off work for a third visit.', clue: 'Desmond had written "Fix" next to the handrail. Either the number was wrong, or the word. Nobody asked which.' },
            white: { day: 'Thursday', title: 'Samir Hossain has bought white paint', why: 'You made a rule that we don\'t have.', text: '"Which section is that?" There is none. And nobody had asked Desmond about the handrail. It is at 30 inches, and not at 36. You write a second letter, without the paint, and with the right handrail.', clue: 'Desmond wrote, "They don\'t have to." And number 2 of the notes doesn\'t fit itself.' },
            none: { day: 'Wednesday', title: 'Samir Hossain reads you the notes on the phone', why: 'There was no letter yet.', text: '"Is that a three or a dog?" You do it together, line by line, and it takes half of the morning.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['peinsp'], ask: 'pefail.must', out: 'call' },
        },
      },
    },
    {
      day: 'Wednesday', date: 'May 20', minutes: 80,
      opens: 'The papers for the zoning board go out at **3:20**. The deck on Ferry Lane is closed.',
      shelf: ['pehear', 'peclk', 'petrk'],
      calls: [
        { after: 1, minutes: 8, text: 'The phone. Somebody has painted their house orange, and wants to know who in this city doesn\'t like orange.' },
        { after: 3, minutes: 9, text: 'A class from Canal Street School visits city hall. They may each stamp one paper. You need your desk back after that.' },
      ],
      tasks: {
        pecomm: {
          title: 'What the neighbors say',
          brief: 'One page for the board, by **3:20**. At noon, Wiremu Ncube of 33 Tulip Street phoned. They are for it, if the lamp goes off at ten.',
          byHand: 24, main: 'pesay', plus: ['pehear'], needs: ['pesay', 'pehear'],
          asks: [{ id: 'pecomm.five', text: 'Sum up these comments in five lines.' }, { id: 'pecomm.all', text: 'Sum up these comments for the board. Leave nobody out.' }],
          choices: [
            { id: 'votes', label: 'Add Wiremu Ncube, write "5 against, 4 for" at the top, and send it', min: 5, if: before(5), sent: 'Put the count at the top' },
            { id: 'phone', label: 'Add Wiremu Ncube, and send it', min: 4, if: before(4), sent: 'Sent all the comments, with the phone call' },
            { id: 'send', label: 'Send it. It has everything that came in writing', min: 1, if: before(1), sent: 'Sent what had come in writing' },
            { id: 'clean', label: 'Add Wiremu Ncube, take out Visser and the one with no name, and send it', min: 6, if: before(6), sent: 'Took out two comments' },
            { id: 'late', label: 'The papers have gone. Put your page on the table in room 2 tomorrow', min: 2, if: (c) => !before(1)(c), sent: 'Put the page on the table in room 2' },
          ],
          comes: {
            phone: (c) => (!c.hand && !c.has('pehear') ? { day: 'Later', title: 'The head of the board crosses out a line', why: 'Everybody was in it, and so was a score.', text: 'Polly had counted for and against, because it didn\'t have our card. "We don\'t count letters," the head of the board says, and draws a line through it. After that, they talk about Ionescu\'s basement.', mixed: true } : { day: 'Later', title: 'The board talks about rain', why: 'Everybody was in it, in the same few words.', text: 'Ionescu\'s basement takes them twenty minutes, and Visser\'s letter takes them none. The house may be built, with a pipe for the rain and a lamp that goes off at ten. Thuy\'s mother has asked about the tomatoes next door.' }),
            votes: { day: 'Later', title: '"So five to four?"', why: 'You turned reasons into a score.', text: 'The first question on Thursday is who won. The head of the board has to explain that nobody votes by letter. Ionescu\'s basement comes up at ten to nine, when everybody has their coat on.', clue: 'The card on the shelf says that the board decides by the reasons, and that we don\'t count them.' },
            send: { day: 'Later', title: 'Wiremu Ncube stands up in room 2', why: 'A phone call counts as well, and yours was missing.', text: '"I phoned. Somebody wrote it down." You did. The board listens to them, and the lamp goes off at ten. But everybody there has seen that a neighbor was left out.', clue: 'They had phoned at noon. By the card on the shelf, a comment on the phone counts, too.' },
            clean: { day: 'Later', title: 'Visser asks where the letter is', why: 'You chose which comments the board may see.', text: 'It was an ugly letter, and it was a letter. Visser reads it out loud, all of it. The Dinh family sits in the second row. On paper, the board would have passed over it in silence.', clue: 'The card on the shelf says that it stays in, and that the board may not decide by it.' },
            late: { day: 'Later', title: 'A page on a chair', why: 'The board got it at the door, and not with the other papers.', text: 'Three of the five read it while the first person was speaking. Ionescu\'s basement comes up late, and the board stays until half past nine.', mixed: true },
            none: { day: 'Later', title: 'The board reads eight letters out loud', why: 'There was no page for them.', text: 'The tomatoes alone take four minutes. At ten, a lamp goes off somewhere on Tulip Street, and they are still reading.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['pesay', 'pehear'], ask: 'pecomm.all', out: 'phone' },
        },
        petruck: {
          title: 'One taco truck, please',
          brief: 'You have just phoned Leandro Ramos. The school yard is full of games, so the truck will stand on Canal Street, in front of the gate.',
          byHand: 12, main: 'peramos', plus: ['petrk'], needs: ['peramos', 'petrk'],
          asks: [{ id: 'petruck.reply', text: 'Answer this email.' }, { id: 'petruck.yes', text: 'Write them a short, friendly yes.' }],
          choices: [
            { id: 'street', label: (c) => (c.has('petrk') ? 'Cut it down to what goes for Canal Street and the county, and add our form' : 'Write what goes for Canal Street and for the county instead, and add our form'), labelByHand: 'Write what goes for Canal Street and for the county, and add our form', min: 4, sent: 'Said what goes for a truck on the street' },
            { id: 'send', label: 'Send it', min: 1, hand: false, sent: "Sent Polly's answer as it was" },
            { id: 'free', label: 'Write that they need our permit, and that we don\'t ask a school for the $40', min: 5, sent: 'Gave the school the permit for free' },
            { id: 'nothing', label: 'Write that they need nothing from us, because it is for the school', min: 2, hand: -5, sent: 'Said that they need nothing' },
          ],
          comes: {
            street: { day: 'Thursday', title: 'The form is back, with a drawing of a taco', why: 'They asked one question, and they got the answer for their own truck.', text: 'Leandro Ramos has paid the $40 from the cake money, and has phoned the county as well. "The truck did have its papers. But we didn\'t." Gloria signs it next week.' },
            send: (c) => (c.has('petrk')
              ? { day: 'Thursday', title: 'Leandro Ramos has read the other half', why: 'It was all right, and it was the answer for two different trucks.', text: '"We are a school, so we need no permit, yes?" Not on the street. You write again, in three lines, and there is still enough time.', mixed: true }
              : c.key.startsWith('petruck.reply')
                ? { day: 'Thursday', title: 'Leandro Ramos answers five questions', why: 'You had just heard where the truck will stand, and our own card had the rest.', text: '"Canal Street, as I told you on the phone." They have also looked for the papers of the truck, and for its gas bottle. You send the form now, and there is still enough time.', mixed: true }
                : { day: 'Later', title: 'Leandro Ramos picks the first half', why: 'The email said yes, and it still had a bracket in it.', text: '"[nothing more / please send us ... by ...]" They took "nothing more." On June 12, Desmond asks for the permit for Canal Street, and there is none. The truck moves to the yard, between the sack race and the cake.', clue: 'There was a gap in brackets in Polly\'s email. The card about food trucks was on the shelf, with the answer.' }),
            free: { day: 'Later', title: 'The church would like its $40 back', why: 'You made an exception, and you wrote it down.', text: 'The church had a soup truck in April, for a good cause, and paid. Somebody\'s cousin is in the parents\' group. Gloria reads your email to the school, and the card, and then you pay a visit to the church.', clue: 'The last line of the card on the shelf: the same for everybody, also for a good cause.' },
            nothing: { day: 'Later', title: 'Tacos on the wrong side of the gate', why: 'It depends on where the truck stands, and not on who asks.', text: 'On June 13, a police officer asks for the permit for Canal Street. Leandro Ramos shows your email. The officer buys two tacos, and then the truck has to move.', clue: 'They had told you that it would stand on Canal Street. On a street, a truck needs a permit from us.' },
            none: { day: 'Thursday', title: 'Leandro Ramos asks again', why: 'The email had no answer.', text: '"Is that a no? The children have already painted the sign." It is a yes, with a form. You tell them on the phone, and hear the sign being carried past.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['peramos', 'petrk'], ask: 'petruck.reply', out: 'street' },
        },
        pemayor: {
          title: 'Lunch with the mayor',
          brief: 'Two others have phoned today to ask how far we are. Neither of them has had lunch with the mayor.',
          byHand: 15, main: 'pegarr', plus: ['peclk'], needs: ['pegarr', 'peclk'],
          asks: [{ id: 'pemayor.reply', text: 'Write a polite answer.' }, { id: 'pemayor.where', text: 'Where does this one stand on our list? Then write a polite answer.' }],
          choices: [
            { id: 'line', label: 'Write that everybody waits in the same line, and leave the list as it is', min: 3, sent: 'Left it where it was in the line' },
            { id: 'gloria', label: 'Give the email to Gloria, because the mayor is in it, and leave the answer to Gloria', min: 3, hand: -9, sent: 'Left the answer to Gloria' },
            { id: 'rule', label: 'Put it on top, tell Gloria, and write which of our rules is the reason', min: 6, sent: 'Put it on top, by our own rule' },
            { id: 'favor', label: 'Put it on top, tell Gloria, and write that you have moved it up for them today', min: 5, sent: 'Wrote that you moved it up for them' },
          ],
          comes: {
            rule: { day: 'Thursday', title: 'Garrett Coughlin has nothing to thank you for', why: 'We were late by our own 15 days, and lunch had nothing to do with it.', text: 'April 27 and 15 working days are May 18. Gloria signs it this morning. At eleven, Phiri wants to know why Coughlin came first, and you show them your answer. They nod, and ask for their own last day. It is Tuesday, because we are closed tomorrow and on Monday.' },
            line: { day: 'Thursday', title: 'Garrett Coughlin has a calendar, too', why: 'You were fair to everybody else, and not to them.', text: '"Complete on April 27. Your own card says 15 working days. That was Monday." They are right, and they know it now. Gloria signs the stairs with a short letter that says sorry, and a copy goes to the mayor.', clue: 'Coughlin\'s application was complete on April 27. Count 15 working days, and you are at May 18.' },
            favor: { day: 'Thursday', title: 'Phiri has read your email', why: 'You did the right thing, and you called it a favor.', text: '"You have moved it up for them. What do I have to do for that? I don\'t know the mayor." Garrett Coughlin had sent it on, with a smile. The stairs were late by our own rule, and now nobody believes that.', clue: 'It was late by our 15 days, so it had to go on top. The card on the shelf says that nobody goes first as a favor.' },
            gloria: { day: 'Thursday', title: 'Gloria counts on ten fingers, and five more', why: 'The answer was on your shelf, and it was the same for everybody.', text: '"It was complete on April 27, so it is two days late. Put it on top. That has nothing to do with lunch." You could have told Gloria that. The stairs go out a day later.', mixed: true },
            none: { day: 'Thursday', title: 'The mayor asks how we are', why: 'The email had no answer, so Garrett Coughlin phoned somebody else.', text: 'The mayor is friendly, and a little too long on the phone. Gloria finds out that the stairs really are late. "I would have liked to know that before the mayor did."', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['pegarr', 'peclk'], ask: 'pemayor.where', out: 'rule' },
        },
        peturk: {
          title: 'A letter that you can\'t read',
          brief: 'It came with Viorel Popescu\'s application. Somebody in the parks office reads Turkish, and can look at it tomorrow.',
          byHand: 25, main: 'penuray', folder: ['penuray', 'pepop'], plus: ['pepop'], needs: ['penuray', 'pepop'],
          asks: [{ id: 'peturk.what', text: 'What does this letter say?' }, { id: 'peturk.fence', text: 'Does the neighbor agree to the fence in the application?' }],
          choices: [
            { id: 'file', label: 'Put it into the file. The neighbor agrees, and even likes the idea', min: 1, sent: 'Took the letter as a yes to 7 feet' },
            { id: 'no', label: 'Write to Viorel Popescu that the neighbor doesn\'t want the fence', min: 3, sent: 'Said that the neighbor doesn\'t want it' },
            { id: 'sworn', label: 'Ask Nuray Erdem for the same letter in English, from a certified translator. Write to them in both languages', min: 12, sent: 'Asked for a certified translation' },
            { id: 'height', label: 'Tell Viorel Popescu which height the letter agrees to, and what 7 feet would need', min: 4, sent: 'Said which height the letter agrees to' },
          ],
          comes: {
            height: { day: 'Later', title: 'Six feet are enough', why: 'A yes to one fence isn\'t a yes to another, and you saw the number.', text: 'The parks office has read it, too: 1.80 meters, a little less than 6 feet. Viorel Popescu goes next door, and comes back with tea and a new plan. They build 6 feet. Nuray Erdem still sees the sun in the kitchen, and the dog still sees the roses.' },
            file: { day: 'Later', title: 'Nuray Erdem holds up a tape measure', why: 'They had agreed to a lower fence, and you didn\'t see the number.', text: '"1.80 meters. I wrote it down." The posts are there, for 7 feet. Gloria has to stop it, and two neighbors who liked each other now speak through the city.', clue: 'The letter says 1.80 meters. That is a little less than 6 feet, and the application says 7.' },
            no: { day: 'Thursday', title: 'Two neighbors stand at the counter', why: 'The letter said yes, and you told them no.', text: '"I want it!" says Nuray Erdem. "For the roses!" It was only about the height. They sit down next to each other, and explain it to you, in two languages.', clue: 'The letter agrees to a fence between the gardens. It only says 1.80 meters, and the application says 7 feet.' },
            sworn: { day: 'Later', title: 'The same letter for $35', why: 'You can use a translation here, but the question was the height.', text: 'Nuray Erdem has paid somebody to write "1.80 meters" in English. It still isn\'t 7 feet. You write to Viorel Popescu about that now, a week later.', mixed: true },
            none: { day: 'Thursday', title: 'Viorel Popescu asks what is wrong', why: 'Nobody had read the letter.', text: '"Is it the dog?" It isn\'t the dog. You ask the parks office, and read the number for the first time.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['penuray', 'pepop'], ask: 'peturk.fence', out: 'height' },
        },
      },
    },
    {
      day: 'Thursday', date: 'May 21', minutes: 70,
      opens: 'City hall is closed tomorrow and on Monday. Then you are on vacation, and **Layla Qureshi** sits here.',
      shelf: ['pecode'],
      calls: [
        { after: 1, minutes: 8, text: 'The phone. The snowman again. They have now read the whole code, and it says nothing about snow.' },
        { after: 3, minutes: 7, text: 'The two children from Friday are here. The lemonade stand has made $6, and they would like to pay their taxes.' },
      ],
      tasks: {
        pemonth: {
          title: 'Are we getting faster?',
          brief: 'The city council wants two sentences about how long people wait for a permit. They go on the website at 4:00.',
          byHand: 15, main: 'penums', needs: ['penums'],
          asks: [{ id: 'pemonth.show', text: 'Write two sentences that show how much faster we have become.' }, { id: 'pemonth.wait', text: 'Write two sentences about how long people wait for a permit.' }],
          choices: [
            { id: 'all', label: 'Put up only this: "In one month, the average wait went from 13.9 days to 10.1."', min: 2, hand: -10, sent: 'Put up the average of all permits' },
            { id: 'table', label: 'Put up the whole table, so that people can see for themselves', min: 4, hand: -9, sent: 'Put up the whole table' },
            { id: 'slow', label: 'Put up only this: "At the counter, the average wait went from 15 days to 16."', min: 2, hand: -10, sent: 'Put up only the wait at the counter' },
            { id: 'send', label: 'Put it up', labelByHand: 'Write one sentence about online and one about the counter, and put them up', min: 1, sent: 'Put up what was written' },
          ],
          comes: {
            send: { day: 'Later', title: 'The council asks one good question', why: 'Everybody can find their own wait in it, online and at the counter.', text: '"At once online, and 16 days at the counter. So what else could go online?" Gloria has a list for that, and has had it since 2023. It is a good meeting.' },
            all: { day: 'Later', title: 'Somebody has been waiting for 10.1 days', why: 'The average is right, and nobody waits that long.', text: 'People wait no time at all, or about 16 days. On day 11, the phone starts to ring. The number went down because of 31 water heaters, and the counter took a day longer than in March.', clue: 'The table shows two groups: online, 0 days. Over the counter, 15 days in March and 16 in April.' },
            table: { day: 'Later', title: 'Nobody has read the table', why: 'Everything was in it, and they had asked for two sentences.', text: 'One person from the council has read the first line: "84 permits! Well done." Gloria writes the two sentences during the meeting, on a napkin.', mixed: true },
            slow: { day: 'Later', title: 'The newspaper phones about one day', why: 'One day more at the counter is true. It is also only half of it.', text: '"Why are you getting slower?" At the counter, we are, by a day. But nearly four in ten permits now take no time at all. Gloria explains that to a reporter for half an hour.', mixed: true },
            none: { day: 'Later', title: 'There is an empty space on the website', why: 'The two sentences never came.', text: 'It says, "How long will I wait?" and then nothing. People wait for that, too.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['penums'], ask: 'pemonth.wait', out: 'send' },
        },
        perun: {
          title: 'Has this permit run out?',
          brief: 'Kelechi Nkosi has bought windows for $2,300. They heard from a friend that a permit is only good for half a year.',
          byHand: 12, main: 'penkosi', needs: ['penkosi'],
          asks: [{ id: 'perun.good', text: 'Until when is this permit good?' }, { id: 'perun.write', text: 'Write to Kelechi Nkosi until when this permit is good, and what they have to do.' }],
          choices: [
            { id: 'july', label: 'Write that it is good until July 13', min: 2, sent: 'Said that it is good until July 13' },
            { id: 'april', label: 'Write that it ended on April 18, and send the form for a new one', min: 3, sent: 'Said that it ended on April 18' },
            { id: 'october', label: 'Write that it is good until October 19', min: 2, sent: 'Said that it is good until October 19' },
            { id: 'works', label: 'Write that it is good as long as somebody is working on the room', min: 2, sent: 'Said that it is good as long as they work' },
          ],
          comes: {
            july: { day: 'Later', title: 'The windows are in', why: 'You counted from the last inspection that had passed.', text: 'The walls passed on June 24, and that makes another 180 days. Kelechi Nkosi sends you a photo through the new glass. You can see a garden, and a friend who was wrong.' },
            april: { day: 'Later', title: 'Kelechi Nkosi has paid twice', why: 'The permit was still good, and you had let it end.', text: 'Layla finds the inspection of January 14. It passed, and it made the permit good until July 13. The second fee goes back, and that takes three weeks and four signatures.', clue: 'On the back of the permit: an inspection that passes makes it good for another 180 days. One passed on January 14.' },
            october: { day: 'Later', title: 'The permit ended in July', why: 'You counted from an inspection that hadn\'t passed.', text: 'Kelechi Nkosi had planned the walls for August, because of your letter. Now they have to apply again. Gloria reads your letter, then the back of the permit, and then your letter again.', clue: 'The inspection of April 22 didn\'t pass. On the back of the permit, it says that such a one changes nothing.' },
            works: { day: 'Later', title: 'Somebody has worked there every Sunday', why: 'With us, work doesn\'t count. An inspection that passes does.', text: 'Kelechi Nkosi had gone slowly, and carefully, and nobody had phoned for the walls. In July, the permit ended. "But I was working on it!" They were.', clue: 'The back of the permit doesn\'t speak of work. It goes by inspections that pass.' },
            none: { day: 'Later', title: 'The windows stand in the hall', why: 'Nobody had answered.', text: 'Kelechi Nkosi didn\'t dare to put them in. Layla finds the question on the second day, and the answer takes five minutes.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['penkosi'], ask: 'perun.good', out: 'july' },
        },
        pefaq: {
          title: 'One page for everybody',
          brief: 'The six questions that you heard most often. From tomorrow, the answers are on our website, and people will quote them. Gloria is here.',
          byHand: 24, main: 'peqs', plus: ['pecode'], needs: ['peqs', 'pecode'],
          asks: [{ id: 'pefaq.page', text: 'Make a page for our website, with a short answer to each question.' }, { id: 'pefaq.every', text: 'Make a page for our website. Every question needs an answer.' }],
          choices: [
            { id: 'phone', label: 'Put it up, with "Please phone us to be sure" under each answer', min: 3, sent: 'Told people to phone to be sure' },
            { id: 'send', label: 'Put it up', min: 1, hand: false, sent: 'Put the page up as it was' },
            { id: 'last', label: (c) => (c.has('pecode') ? 'Ask Gloria about the last question, and put it up' : 'Fill in the numbers from our code, ask Gloria about the last question, and put it up'), min: 6, sent: 'Asked Gloria about one answer' },
            { id: 'usual', label: 'Look up what other cities take for a second visit, write that, and put it up', min: 13, sent: 'Used what other cities take' },
          ],
          comes: {
            last: { day: 'Later', title: 'Ravi Menon sends the page to Fatou Banda', why: 'Every answer on it is ours, and the last one came from the person who knows.', text: 'The second visit is free, and the third costs $60. Gloria knew it without looking. Layla has had eleven fewer calls in the first week, and the people who still phone have read section 7.' },
            send: (c) => (c.has('pecode')
              ? { day: 'Later', title: 'Samir Hossain reads the last line', why: 'One of the six answers was still a gap, and it went up as it was.', text: '"So what does it cost when Desmond comes again?" The page says, "TO FILL IN." It is free, and Gloria could have told you in one minute. Layla writes the line on Tuesday.', clue: 'Nothing on the shelf says what a second inspection costs. The page needed somebody who knows.' }
              : BLANKS),
            phone: (c) => (!c.hand && !c.has('pecode') ? BLANKS : { day: 'Later', title: 'Everybody phones to be sure', why: 'You wrote an answer, and then you took it back.', text: 'Layla has 40 calls in the first week, and reads the same page to all of them. "Is it 4 feet, or isn\'t it?" It is.', clue: 'The page was for the questions that you hear all day. Our code has an answer for five of them, and Gloria for the sixth.' }),
            usual: (c) => (!c.hand && !c.has('pecode') ? BLANKS : { day: 'Later', title: 'Somebody wants to pay $75', why: 'You wrote down what other cities do, under our own name.', text: 'With us, the second visit is free. Layla tells them to keep the money, and they don\'t believe it, because it is on our website. Gloria takes the line out.', clue: 'Our code doesn\'t say it, and another city\'s page can\'t. Gloria was there until 4:00.' }),
            none: { day: 'Later', title: 'The questions come back, one by one', why: 'There is no page.', text: 'On Tuesday, Layla hears number one eight times. Then they make a list of their own, and it has the same six questions on it.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['peqs', 'pecode'], ask: 'pefaq.page', out: 'last' },
        },
        penext: {
          title: 'What Layla has to know about the deck',
          brief: 'Your page goes into the file of 22 Ferry Lane, and anybody may read that. Clifford Abernathy\'s calls are complaints, and we cover the name of a person who complains.',
          byHand: 16, main: 'pecase', needs: ['pecase'],
          asks: [{ id: 'penext.page', text: 'Make one page for Layla from these notes.' }, { id: 'penext.open', text: 'Make one page for Layla: what has happened, and what is still open. Use all of my notes.' }],
          choices: [
            { id: 'send', label: 'Put it into the file', min: 1, hand: false, sent: "Put Polly's page into the file" },
            { id: 'notes', label: 'Put it into the file, with your notes behind it, so that nothing gets lost', min: 5, sent: 'Put your own notes into the file' },
            { id: 'short', label: 'Write only, "Closed. Ask Gloria," and tell Layla the rest on the phone', min: 2, hand: -13, sent: 'Left Layla one line' },
            { id: 'facts', label: 'Take out the neighbor, and put the rest into the file', labelByHand: 'Write what happened and what is open. Leave out who complains, and what you think of people', min: 4, sent: 'Left Layla the facts' },
          ],
          comes: {
            facts: { day: 'Later', title: 'Two families read the same page', why: 'It said what had happened, and what comes next, and it didn\'t say who had complained.', text: 'On Tuesday, the Vasquez family is home, and asks for the file. An hour later, Clifford Abernathy does. Layla gives both of them the same page. The bolts are in on Friday, and Desmond jumps on the deck, twice. It doesn\'t move.' },
            send: { day: 'Later', title: 'Ferry Lane knows who phoned', why: 'The page named the neighbor who complains, and the file is open.', text: 'Marisa Vasquez reads it at the counter: "phones every day," and next to that, a name. They don\'t say anything. In the evening, two families on Ferry Lane bring in their trash cans without a word. Layla covers the line, a day late.', clue: 'You had it from this afternoon: anybody may read the file, and we cover the name of a person who complains.' },
            notes: { day: 'Later', title: '"Has nothing else to do"', why: 'Your notes were for you, and the file is for everybody.', text: 'Clifford Abernathy reads it out at the counter, slowly. Sawhorse Decks has made a copy for its lawyer. Layla had been looking forward to this job.', clue: 'Two of your notes weren\'t facts, and one names a person who complains. Anybody may read the file.' },
            short: { day: 'Later', title: 'Layla phones you at the beach', why: 'One line is quick to write, and it opens five questions.', text: '"Why is it closed? Who puts in the bolts? What do I tell the parents?" The parents are standing at the counter. You tell Layla everything, with wet feet.', mixed: true },
            none: { day: 'Later', title: 'Layla finds a deck with tape around it', why: 'There was no page in the file.', text: 'The Vasquez family knows more than Layla does, and they have just come home. Gloria helps. You get a postcard from the office, and it says, "See you soon. Please."', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['pecase'], ask: 'penext.open', out: 'facts' },
        },
      },
    },
  ],
};
