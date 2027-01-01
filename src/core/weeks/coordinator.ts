/** The coordinator's Monday to Thursday while Dana is away: what you may decide, what somebody else has to, and what only you know. */
import type { Ctx, Week } from '../later';
import { leftOnDesk } from '../words';
import { COORDINATOR_FILES } from './coordinator-files';

/** Monday begins at 2:50, and the city takes calls until 3:30. */
const CITY = 40;
/** Thursday begins at 2:50, and Dana's plane leaves at 3:25. */
const PLANE = 35;
const CALL = 5;
const cityOpen = (c: Ctx): boolean => c.now + (c.hand ? 15 : CALL) <= CITY;
const danaThere = (c: Ctx): boolean => c.now + CALL <= PLANE;

/** What Polly had written about it, word for word, to add to a clue. Nothing when that reply wasn't used. */
const wrote = (lines: Readonly<Record<string, string>>) => (c: Ctx): string => (lines[c.key] ? ` Polly had written, "${lines[c.key]}${/[.?]$/.test(lines[c.key]) ? '' : '.'}"` : '');
const VOL = wrote({ 'covol.each|covol': 'this is a thank-you, not a ranking.', 'covol.write|covol': "I left out each person's hours, so that it doesn't look like a ranking." });
const WATER = wrote({ 'cowater.sign|cowater': "Check what's on that day between 9 and 3.", 'cowater.who|cowater': 'Pick the day with less going on.', 'cowater.sign|cowater+coweek': 'On Monday the 27th, nothing is planned until chess and tai chi at 6:00 PM', 'cowater.who|cowater+coweek': 'Monday, April 27, is much better' });
const JULY = wrote({ 'cohand.make|cohand': 'in 2026 it falls on a Saturday.', 'cohand.odd|cohand': 'Are you open on July 4?', 'cohand.make|cohand+coclosed': "the fourth Saturday would be July 4, when you're closed.", 'cohand.odd|cohand+coclosed': "Six Saturdays in a row from June 13 would include July 4, when you're closed." });
const RING = wrote({ 'coring.notice|coring': "That's how you'll know the real owner.", 'coring.when|coring': "Only the real owner is likely to know those, so they're your way to check." });
const UP = wrote({ 'coup.post|coup': 'March 2025 was unusually low', 'coup.true|coup': 'was March 2025 unusually low?', 'coup.post|coup+colast': 'it compares a full month with 21 days.', 'coup.true|coup+colast': 'Last March simply had fewer days.' });

export const COORDINATOR_WEEK: Week = {
  first: {
    date: 'April 17',
    opens: 'The center closes at **4:00**, and Dana gets on a plane.',
    needs: { jo: [], sam: ['sam', 'refund'], cards: ['cards', 'envelope'], ruth: ['dana', 'requests', 'map'] },
    quick: ['jo'],
    best: [
      ['ruth', { files: ['dana', 'requests', 'map'], ask: 'ruth.warm', out: 'hall' }],
      ['schedule', { files: ['requests'], ask: 'sched.ask', out: 'fix' }],
      ['sam', { files: ['sam', 'refund'], ask: 'sam.kind', out: 'credit' }],
      ['jo', { ask: 'jo.typed', out: 'clean' }],
      ['cards', { files: ['cards', 'envelope'], ask: 'cards.sum', out: 'evening' }],
      ['news', { files: ['flyer'], ask: 'news.two', out: 'news' }],
    ],
  },
  files: COORDINATOR_FILES,
  days: [
    {
      day: 'Monday', date: 'April 20', minutes: 70,
      opens: 'Dana is away until Friday, and has left you a note about what **you** may decide.',
      shelf: ['cofire', 'cocount'],
      calls: [
        { after: 1, minutes: 8, text: 'The phone. Somebody wants to know if the chess club is hard to get into. It has nine members and sixteen boards.' },
        { after: 3, minutes: 6, text: 'A delivery: forty rolls of paper towels. You had ordered four.' },
      ],
      tasks: {
        covol: {
          title: 'A thank-you for the volunteers',
          brief: 'It is Volunteer Week, and this goes on the front door. Mr. Kaya is in the Hall again. He is tuning the old piano, as he has done for two winters.',
          byHand: 20, main: 'covol', needs: ['covol'],
          asks: [{ id: 'covol.write', text: 'Write a thank-you to our volunteers for the front door.' }, { id: 'covol.each', text: 'Write a short thank-you to our volunteers for the front door, with one line for each person.' }],
          choices: [
            { id: 'kaya', label: 'Put in one more line, for the work on the piano, and hang it up', min: 3, hand: 0, sent: 'Hung it up, with Mr. Kaya' },
            { id: 'hours', label: 'Put the hours behind each name, most hours first. Numbers show how much they gave', min: 4, hand: 1, sent: 'Hung it up, with the hours' },
            { id: 'hang', label: 'Hang it up, with everybody from the sign-in book', min: 1, hand: 0, sent: 'Hung it up, with the names from the book' },
            { id: 'board', label: 'Write "From Dana and the board" under it, and hang it up. It means more when it comes from them', min: 2, hand: 1, sent: 'Hung it up, in the name of Dana and the board' },
          ],
          comes: {
            kaya: { day: 'Tuesday', title: 'Mr. Kaya reads the door twice', why: 'You thanked somebody who was in no list.', text: 'He takes his glasses off, and puts them on again. Then he goes back to the Hall, and plays something for the people who are giving blood.' },
            hang: { day: 'Tuesday', title: 'One name is missing on the door', why: 'The sign-in book knows who signs in. You know who is there.', text: '"Very nice," says Mr. Kaya, and goes to look after the piano. Danuta looks at the door, and then at you. "Where is he?"', clue: 'You had seen him at the piano on Monday, and his name isn\'t in the sign-in book.' },
            hours: { day: 'Tuesday', title: 'Yolanda is last, with 4 hours', why: 'A thank-you became a ranking.', text: '"My mother was sick until March," Yolanda says. "I know it isn\'t much." And Mr. Kaya isn\'t on the door at all.', clue: (c) => `A thank-you needs no numbers. And Mr. Kaya, who tunes the piano, isn't in the sign-in book.${VOL(c)}` },
            board: { day: 'Tuesday', title: 'Ms. Nwosu reads her own thank-you', why: 'Somebody was thanked by people who knew nothing about it, and one name was missing.', text: '"It is very nice. When did I write it?" she asks. Then she looks at the names. "And Mr. Kaya, with the piano?"', clue: 'Nobody had asked Dana or the board. And Mr. Kaya, who tunes the piano, isn\'t in the sign-in book.' },
            none: { day: 'Tuesday', title: 'The library has one', why: 'The thank-you was never written.', text: '"The library gave their volunteers a cake," says Otto, and goes out to the flower beds.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['covol'], ask: 'covol.each', out: 'kaya' },
        },
        cowater: {
          title: 'No water on Wednesday',
          brief: 'This letter was under a pile. The city answers the phone until 3:30 today.',
          byHand: 15, main: 'cowater', folder: ['cowater', 'coweek', 'cowhile'], plus: ['coweek'], needs: ['cowater', 'coweek'],
          asks: [{ id: 'cowater.sign', text: 'Write a short notice about this for our front door.' }, { id: 'cowater.who', text: 'What does this mean for us, and what should I do today? Keep it short.' }],
          choices: [
            { id: 'sign', label: 'Keep Wednesday, and put up a notice now, so that everybody has two days to plan', min: 2, sent: 'Put up a notice for Wednesday' },
            { id: 'ask', label: 'Write to Dana first, and phone the city as soon as Dana agrees', min: 2, hand: -3, sent: 'Asked Dana if you may move it' },
            { id: 'jugs', label: 'Keep the day, buy ten big bottles of water, and ask the library if people can use their toilets', min: 7, hand: 2, sent: 'Bought water, and kept the day' },
            { id: 'move', label: 'Phone the city now, and take Monday, April 27', min: CALL, hand: 0, if: cityOpen, sent: 'Moved it to Monday, April 27' },
            { id: 'late', label: 'Leave a message for the city: you would like Monday, April 27', min: 3, hand: 0, if: (c) => !cityOpen(c), sent: 'Left a message for the city' },
          ],
          comes: {
            move: { day: 'Wednesday', title: 'The water is running', why: 'You could decide it, and you did it before 3:30.', text: '9:00 came and went, and there was water in every tap. At 1:00 there was hot coffee for Ruth\'s guests. The pipe has to wait until Monday, and so does your notice for the door.' },
            sign: { day: 'Wednesday', title: 'No water, and no toilets', why: 'You told people about the problem, and it could have gone away.', text: 'The water stopped at 9:00. At 1:00, thirty people came to a memorial. Danuta had carried water over from the bakery, for the coffee.', clue: (c) => `The letter offered Monday, April 27, to anybody who phoned by 3:30. On that Monday nothing is on until the evening.${WATER(c)}` },
            ask: { day: 'Tuesday', title: '"Of course! Why do you ask?"', why: 'You asked for something that you could decide, and then it was too late.', text: 'Dana answered at 9:40 in the evening. The city had closed its list at 3:30. You spent the morning looking for somebody who rents out toilets.', clue: 'Dana\'s note in the folder said that you decide on rooms and dates. And Dana reads messages in the evening.' },
            late: { day: 'Wednesday', title: 'The city has heard your message', why: 'You phoned after 3:30, and the plan was final.', text: 'They heard it on Tuesday, and they are sorry. The water went off at 9:00. Ruth\'s guests had coffee from the bakery, in paper cups.', clue: 'The letter said, "by 3:30 PM on Monday, April 20."' },
            jugs: { day: 'Wednesday', title: 'It works, more or less', why: 'You solved a problem that one phone call could have moved.', text: 'The water went off at 9:00, and your bottles stood in the kitchen. The library was kind about the toilets. But it was a long way for people who had come by van from a care home.', mixed: true },
            none: { day: 'Wednesday', title: 'At 9:00 the water stopped', why: 'Nobody in the building knew about the letter.', text: 'The seniors came for their swim, and the showers were dry. At 1:00, thirty people came to a memorial, and you couldn\'t make coffee.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['cowater', 'coweek'], ask: 'cowater.who', out: 'move' },
        },
        coclub: {
          title: 'How many people fit in the Hall?',
          brief: 'Their poster is up at the bakery already: fish soup, and live music by the same five people as last year. The tickets go to the printer tomorrow.',
          byHand: 15, main: 'coclub', plus: ['cofire'], needs: ['coclub', 'cofire'],
          asks: [{ id: 'coclub.yes', text: 'Write a friendly reply. Can they have the Hall?' }, { id: 'coclub.fit', text: 'Do they fit? Write a short reply that says how many people they can be.' }],
          choices: [
            { id: 'yes', label: (c) => (c.knows('cofire') ? 'Say yes to the 45 in the email. The card allows 46, so they can print the 42 tickets' : 'Say yes. They are 45, and the website says 100'), min: 1, sent: 'Said yes to the 45 in the email' },
            { id: 'band', label: 'Count again with everybody from the poster, and write how many tickets they can sell', min: 3, if: (c) => c.knows('cofire'), sent: 'Said 46 in all, with the band' },
            { id: 'hold', label: 'Ask them to wait with the tickets, until you know how many fit at tables', min: 2, if: (c) => !c.knows('cofire'), sent: 'Asked them to wait with the tickets' },
            { id: 'rows', label: 'Offer chairs in rows and a buffet. Then 100 people can come', min: 4, if: (c) => c.knows('cofire'), sent: 'Offered chairs in rows' },
            { id: 'hall', label: 'Say yes to the 42 tickets, if the music plays out in the hallway, with the doors open', min: 3, if: (c) => c.knows('cofire'), sent: 'Said yes, with the band in the hallway' },
          ],
          comes: {
            band: { day: 'Tuesday', title: 'Inês had forgotten the band', why: 'You counted everybody, also the five who weren\'t in the email.', text: '"Five musicians! I had only counted the people who eat." Now it is 38 guests, three cooks and five musicians. That makes 46. The tickets go to the printer today.' },
            yes: { day: 'Wednesday', title: 'Forty-two tickets, and a band', why: 'You counted the people in the email. The band wasn\'t in it.', text: 'The tickets are printed, and many of them are sold. "And the band?" Inês asks on the phone. With them it is 50, and 46 are allowed. Now four guests have to give their tickets back.', clue: 'The poster at the bakery promised live music, by five people. At tables, the fire card allows 46, and everybody counts.' },
            hold: { day: 'Tuesday', title: 'Inês is still waiting', why: 'It was right to ask them to wait. The number was on your shelf.', text: 'You find the fire card this morning: 46 at tables. With the cooks and the band they are 50. "So 38 guests," says Inês. The printer has to wait a day.', mixed: true },
            rows: { day: 'Tuesday', title: 'Dinner on their laps', why: 'It is allowed, but it isn\'t the evening that they wanted.', text: '"Fish soup, without a table?" They laugh about it, and ask again. In the end you agree on tables, and on 46 with the band.', mixed: true },
            hall: { day: 'Tuesday', title: 'Five musicians between the coats', why: 'The number fits, but the hallway is the way out, and it has to stay free.', text: '"And if there is a fire, we climb over the drums?" Inês asks. You count again together: 38 guests, three cooks and five musicians, all in the Hall.', mixed: true },
            none: { day: 'Wednesday', title: 'The tickets are printed', why: 'Nobody answered, so they took it as a yes.', text: 'Forty-two tickets, three cooks and five musicians. That makes 50, and 46 are allowed. You phone Inês, and it is a long talk.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['coclub', 'cofire'], ask: 'coclub.fit', out: 'band' },
        },
        cogrant: {
          title: 'How many people used the center?',
          brief: 'The city needs it by tonight. It gives the center $12,000 a year, and somebody there really reads these forms.',
          byHand: 15, main: 'cogrant', plus: ['cocount'], needs: ['cogrant', 'cocount'],
          asks: [{ id: 'cogrant.num', text: 'What do I write for question 4?' }, { id: 'cogrant.how', text: 'What do I write for question 4? Show me how you got there, and say what it is not.' }],
          choices: [
            { id: 'all', label: 'Write 32,320. That is what the counter says, and the city can see it on the paper', min: 1, hand: -12, sent: 'Wrote 32,320 people' },
            { id: 'half', label: (c) => (c.has('cocount') ? 'Change "visits" to "people", because that is the word in question 4' : 'Write 16,160 people, and nothing else, so that it fits into the box'), min: 2, hand: -5, sent: 'Wrote 16,160 people' },
            { id: 'visits', label: (c) => (c.has('cocount') ? "Copy Polly's line into the box" : 'Write about 16,160 visits into the box, and call them visits'), min: 1, hand: -5, if: (c) => c.knows('cocount'), sent: 'Wrote 16,160 visits, not people' },
            { id: 'counter', label: "Write that you don't count people, and that the door counter says 32,320", min: 1, hand: -5, if: (c) => !c.knows('cocount'), sent: "Wrote 32,320 from the counter, and that it isn't people" },
            { id: 'guess', label: 'Write 1,250 people. Most of them come about once a week, and that is 13 weeks', min: 3, hand: 0, sent: 'Wrote 1,250 people' },
          ],
          comes: {
            visits: { day: 'Tuesday', title: '"Thank you. That is a number I can use"', why: 'You said what the number is, and what it isn\'t.', text: 'Ms. Delgado reads these forms for the city. "Most centers send me people that nobody has counted." She\'ll come by on Friday at 8:15, to talk about next year.' },
            all: { day: 'Tuesday', title: 'Ms. Delgado counts the town', why: 'You wrote down the counter, and the counter counts doors.', text: '"32,320 different people? We have 21,000 in the whole town." She reads these forms for the city. She\'ll come by on Friday at 8:15, to talk about it.', clue: 'The card about the counter was on the shelf. It counts in and out, and it can\'t tell who it is.' },
            half: { day: 'Tuesday', title: 'Ms. Delgado has a question', why: 'The number is right, and the word is wrong. Those are visits.', text: '"Is that 16,160 people, or 180 people who came every day?" She reads these forms for the city. She\'ll come by on Friday at 8:15, to talk about it.', clue: 'The question said, "Count each person once." Your counter can\'t tell who it is.' },
            guess: { day: 'Tuesday', title: 'Ms. Delgado asks for the list', why: 'You made a number out of a feeling.', text: '"1,250 people, how nice. How did you count them?" You didn\'t. She reads these forms for the city. She\'ll come by on Friday at 8:15, to talk about it.', clue: 'The form said, "If you don\'t count people, tell us what you do count."' },
            counter: { day: 'Tuesday', title: 'Ms. Delgado asks about the counter', why: 'It was honest, and one thing was still open.', text: '"Does it count people twice, in and out?" You find the card on the shelf. It does, so it is 16,160 visits. She reads these forms for the city. She\'ll come by on Friday at 8:15, to talk about next year.', mixed: true },
            none: { day: 'Tuesday', title: 'Ms. Delgado writes to you', why: 'The form never went out.', text: 'She reads these forms for the city, and yours isn\'t there. You sent it this morning, a day late. She\'ll come by on Friday at 8:15, to talk about it.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['cogrant', 'cocount'], ask: 'cogrant.num', out: 'visits' },
        },
      },
    },
    {
      day: 'Tuesday', date: 'April 21', minutes: 70,
      opens: 'The memorial for Erik Lindqvist is **tomorrow** at 1:00.',
      shelf: ['cowhile', 'coclosed', 'corepair', 'airule'],
      calls: [
        { after: 1, minutes: 7, text: 'A man has given blood, and would like a second cookie. You find the cookies.' },
        { after: 2, minutes: 8, text: 'The phone. Somebody wants to bring a parrot to the pottery sale. You ask how big it is.' },
      ],
      tasks: {
        coorder: {
          title: "The program for Erik's memorial",
          brief: "You print 40 today. Ruth phoned at noon: Axel's flight was canceled, and his daughter Signe will read a letter from him.",
          byHand: 20, main: 'coorder', needs: ['coorder'],
          asks: [{ id: 'coorder.make', text: 'Make a program for the memorial from this.' }, { id: 'coorder.plain', text: 'Make a one-page program for the memorial from this. Use only what is here, and keep it plain.' }],
          choices: [
            { id: 'poem', label: 'Change the line for Axel, add a short poem so that the page looks less empty, and print it', min: 5, hand: 3, sent: 'Printed it, with a poem' },
            { id: 'signe', label: 'Change the line for Axel, leave all the rest alone, and print it', min: 3, hand: 0, sent: "Printed it, with Signe's name" },
            { id: 'print', label: "Print it. It's all there, in the order that Ruth wrote down", min: 1, hand: 0, sent: 'Printed it as it was' },
            { id: 'family', label: 'Write "a word from the family" for that part. Then it is right, whoever speaks', min: 2, hand: 0, sent: 'Printed it, with "a word from the family"' },
          ],
          comes: {
            signe: { day: 'Wednesday', title: 'Ruth read the page twice', why: 'You put in what Ruth had told you, and nothing more.', text: 'She came for the forty pages at 9:30. "Signe, with a letter from Axel. You remembered." Then she put one into her bag, for home. "It looks like him," she said.' },
            print: { day: 'Wednesday', title: 'Ruth crossed out a name, forty times', why: 'The page on your desk was older than the phone call.', text: 'She came for the pages at 9:30. Axel was on them, and Signe wasn\'t. "I phoned you about that," said Ruth. She sat down at the front desk, and began.', clue: 'Ruth had phoned at noon on Tuesday, and only you had heard it.' },
            poem: { day: 'Wednesday', title: '"Who chose the poem?"', why: "You added something to somebody else's goodbye.", text: 'It is a nice poem about the sea. "Erik was seasick all his life," Ruth said at 9:30. She smiled about it, a little. You printed forty new pages.', clue: 'Ruth had written, "Nothing more, please. Erik didn\'t like a fuss."' },
            family: { day: 'Wednesday', title: 'Ruth added a name by hand', why: 'Nothing was wrong, but a name was missing.', text: '"A word from the family. That is Signe," said Ruth, when she came for the pages. She wrote it on her own page, and on the one for Signe.', mixed: true },
            none: { day: 'Wednesday', title: 'There was no program', why: 'Nobody printed one.', text: 'Ruth came for the pages at 9:30. "Then I\'ll stand up and say what comes next," she said. She had wanted to sit down today.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['coorder'], ask: 'coorder.plain', out: 'signe' },
        },
        coparent: {
          title: 'Who else is in the swim class?',
          brief: 'A new family would like to know the others. The teacher has given you the list for Saturday.',
          byHand: 10, main: 'coparent', folder: ['coparent', 'coswim'], plus: ['coswim'], private: ['coswim'], needs: ['coparent'],
          asks: [{ id: 'coparent.reply', text: 'Write a short, friendly reply.' }, { id: 'coparent.how', text: 'How can I help without giving out phone numbers? Write a short reply.' }],
          choices: [
            { id: 'list', label: 'Send the list. They are all parents, and it saves everybody a week of messages', min: 2, hand: -6, sent: 'Sent the list of the class' },
            { id: 'names', label: "Send only the children's first names, without any numbers. Then Lian knows who to look for", min: 3, hand: -4, sent: "Sent the children's first names" },
            { id: 'no', label: "Say that you can't tell who is in the class, and leave it at that", min: 2, hand: -5, sent: 'Said that it is private' },
            { id: 'pass', label: "Send it, and offer to pass Xin's number on", labelByHand: "Give no names, and offer to pass Xin's number on to the other parents", min: 1, hand: 0, sent: "Offered to pass Xin's number on" },
          ],
          comes: {
            pass: { day: 'Wednesday', title: 'Two parents have phoned Xin', why: 'You let each family decide for itself.', text: 'Xin wrote back in five minutes: "Yes, please!" On Saturday three families will share a green van. One of the others didn\'t answer, and nobody has asked why.' },
            names: { day: 'Wednesday', title: "Milo's mother is at the desk", why: 'For one family, a first name was already too much.', text: '"Somebody said hello to him by name at the store. Who told them that he swims here?" She is calm, and very pale. Ms. Nwosu phones you an hour later.', clue: 'In the list, next to Milo: "Please don\'t tell anybody that he swims here."' },
            list: { day: 'Wednesday', title: 'Xin has phoned everybody on the list', why: 'You gave away what wasn\'t yours to give.', text: '"How does a stranger know about the ear tubes?" Hamid\'s father asks you. And Milo\'s mother is at the desk. She had asked you not to tell anybody that he swims here.', clue: 'The list was for the teacher. It had health notes in it, and next to Milo, "Please don\'t tell anybody that he swims here."' },
            no: { day: 'Wednesday', title: 'Xin thanks you, and drives alone', why: 'It was right, and it didn\'t help.', text: 'On Saturday three cars from the same street will park next to each other. You could have asked the other parents if they wanted a call.', mixed: true },
            none: { day: 'Wednesday', title: 'Xin comes by', why: 'The email was never answered.', text: 'Lian stands next to Xin, and looks at the floor. "We only wondered if there is anybody." You take the number, and pass it on.', clue: leftOnDesk('Tuesday') },
          },
          also: (c) => (c.pasted('coparent') ? [{ day: 'Wednesday', title: 'Dana asks what Polly has seen', why: 'You showed Polly a list with health notes about children.', text: '"Asthma, ear tubes, and Milo. Does that really have to be in there?" It doesn\'t. Polly needed only the email.', clue: 'The AI rule on the shelf says, "No health, personnel or bank card details in the assistant."' }] : []),
          best: { files: ['coparent'], ask: 'coparent.reply', out: 'pass' },
        },
        cohand: {
          title: 'The summer flyer',
          brief: 'The printer takes it today, and 800 of them go out. Dana wrote this on the way to the airport. The prices and how to sign up are on the back already.',
          byHand: 25, main: 'cohand', plus: ['coclosed'], needs: ['cohand', 'coclosed'],
          asks: [{ id: 'cohand.make', text: 'Turn this into a summer timetable for our flyer.' }, { id: 'cohand.odd', text: "Turn this into a summer timetable for our flyer. Then tell me what is unclear or can't be right." }],
          choices: [
            { id: 'print', label: "Print only what is on Dana's page: six Saturdays from June 13", min: 2, hand: 0, sent: "Sent Dana's words to the printer" },
            { id: 'six', label: "Send it to the printer with Polly's six dates", labelByHand: 'Write the six dates, June 13 to July 25, and send it to the printer', min: 1, hand: 0, if: (c) => c.knows('coclosed'), sent: 'Printed July 25, and asked nobody' },
            { id: 'teacher', label: 'Phone the swim teacher about the last Saturday, then send it to the printer', min: 5, hand: 3, if: (c) => c.knows('coclosed'), sent: 'Asked the swim teacher, then printed the six dates' },
            { id: 'five', label: 'Take July 4 out, let the class end on July 18 as planned, and send it to the printer', min: 3, hand: 0, if: (c) => c.knows('coclosed'), sent: 'Five Saturdays, without July 4' },
            { id: 'line', label: 'Send it to the printer with a line under the dates: "Dates may still change"', min: 2, hand: 0, sent: 'Printed it with "Dates may still change"' },
          ],
          comes: {
            teacher: { day: 'Later', title: 'Six Saturdays, and somebody in the water', why: 'You asked the one person that the new date depends on.', text: '"The 25th? I\'m at a wedding," said the swim teacher. "But I can trade with the teacher of the seniors." The flyer says "no class on July 4," and nobody has to phone about it. Dana looks at it for a while. "I had forgotten the Fourth of July."' },
            six: { day: 'Later', title: 'The swim teacher reads the flyer', why: 'The date was open, and you printed it before you had asked.', text: '"July 25? I\'m at a wedding." The teacher finds somebody for that morning, after eleven phone calls. "One call before you print, please."', mixed: true },
            five: { day: 'Later', title: '"I paid for six"', why: 'You took out the holiday, and the price still said $135.', text: 'A father counts the Saturdays at the desk, with his fingers. Five. You find a sixth one in the end. You write to 22 families.', clue: "Dana's page promised six Saturdays for $135. July 25 was still inside the summer." },
            print: { day: 'Later', title: 'A locked door on July 4', why: 'The fourth of the six Saturdays is a holiday, and the flyer didn\'t say so.', text: 'Eleven children stand in front of it with their towels. Somebody reads the flyer out loud. It says, "six Saturdays from June 13."', clue: (c) => `The list on the shelf said it: closed on Saturday, July 4.${JULY(c)}` },
            line: { day: 'Later', title: '"Which dates may change?"', why: 'You saw that something was open, and left it open for 800 readers.', text: 'Nineteen parents phone to ask. After the third one, you ask the swim teacher, and then you write the real dates on a sign at the desk.', mixed: true },
            none: { day: 'Later', title: 'The summer starts without a flyer', why: 'The printer never got it.', text: 'People ask at the desk what there is this summer. You tell them, about forty times.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['cohand', 'coclosed'], ask: 'cohand.odd', out: 'teacher' },
        },
        cocaps: {
          title: 'AN EMAIL ABOUT THE SHOWERS',
          brief: "Mr. Bianchi writes everything like that, birthday cards too. He can't read small print. When a letter comes, he brings it to the desk and asks you to read it to him.",
          byHand: 12, main: 'cocaps', plus: ['corepair'], needs: ['cocaps', 'corepair'],
          asks: [{ id: 'cocaps.reply', text: 'Write a short reply.' }, { id: 'cocaps.calm', text: 'Write a short reply that takes him seriously and says what happens next.' }],
          choices: [
            { id: 'large', label: 'Make it two short lines, in letters as big as his, and send it', min: 3, hand: 0, if: (c) => c.knows('corepair'), sent: 'Wrote two lines, in large letters' },
            { id: 'phone', label: 'Phone him now, and say that you are sorry. When somebody is this upset, a voice is better than an email', min: 15, hand: 4, sent: 'Phoned Mr. Bianchi' },
            { id: 'send', label: 'Send it. It is polite, and it takes him seriously', labelByHand: 'Write that you are sorry, and that somebody is working on it', min: 1, hand: 0, sent: 'Sent a polite email' },
            { id: 'free', label: 'Send it, and add that April is free for him. He has told you three times', min: 2, hand: 0, sent: 'Gave Mr. Bianchi a free month' },
          ],
          comes: {
            large: { day: 'Wednesday', title: 'THANK YOU. I CAN READ THIS', why: 'You knew who was writing, and what he can read.', text: 'It said that a plumber comes on Thursday at 8:00, and that you will tell him more then. He comes by with a bag of lemons from his own tree. "Until Thursday I\'ll swim at seven. Then the water is warm."' },
            send: { day: 'Wednesday', title: 'WHAT DOES IT SAY?', why: 'It was a good email, and he couldn\'t read it.', text: 'Mr. Bianchi comes to the desk with his phone and asks you to read it to him. He listens. "Sorry for what? I only wanted to know if somebody is coming."', clue: 'You knew that he can\'t read small print, and that he writes in very large letters.' },
            phone: { day: 'Wednesday', title: 'Mr. Bianchi likes to talk', why: 'He wasn\'t upset, and two lines would have been enough.', text: 'You talked about lemons for a quarter of an hour, and about the showers for one minute. It was very nice. It also took the time that you needed for something else.', mixed: true },
            free: { day: 'Wednesday', title: 'Ms. Nwosu asks about the free month', why: 'You gave away something that you may not give away.', text: '"Nine people have told us about the showers. Do they all get April?" Mr. Bianchi doesn\'t want it anyway. He wants to know when somebody is coming.', clue: 'Dana\'s note on the shelf said that Ms. Nwosu decides on free memberships.' },
            none: { day: 'Wednesday', title: 'THIS IS THE FOURTH TIME', why: 'Nobody answered him.', text: 'He has printed it and brought it to the desk. He isn\'t angry. But he would like to know if anybody reads his emails.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['cocaps', 'corepair'], ask: 'cocaps.calm', out: 'large' },
        },
      },
    },
    {
      day: 'Wednesday', date: 'April 22', minutes: 70,
      opens: 'The potters set up **later today**. The sale and the board meeting are **tomorrow**.',
      shelf: ['cowhile', 'airule'],
      calls: [
        { after: 1, minutes: 9, text: 'One of the potters phones. They have 140 mugs, and no idea how many tables there are. You count the tables.' },
        { after: 3, minutes: 6, text: 'A woman wants to rent the Hall for her cat\'s birthday. She asks if that is a strange question.' },
      ],
      tasks: {
        corecipe: {
          title: "A sign for Danuta's bread",
          brief: 'It is for sale tomorrow. Danuta baked it this morning, with what the store had, and has left you the recipe and the receipt.',
          byHand: 12, main: 'corecipe', folder: ['corecipe', 'coreceipt'], plus: ['coreceipt'], needs: ['corecipe', 'coreceipt'],
          asks: [{ id: 'corecipe.sign', text: 'Write the food sign for this bread.' }, { id: 'corecipe.check', text: 'Write the food sign for this bread, and check the last line against the list of nine.' }],
          choices: [
            { id: 'ask', label: 'Phone Danuta first, and go through the bread with her once more', min: 6, hand: 4, sent: 'Went through it with Danuta on the phone' },
            { id: 'print', label: 'Print it, and put it next to the bread', labelByHand: 'Write it from the recipe, word for word', min: 1, hand: 0, sent: 'Printed it as it was' },
            { id: 'both', label: 'Change the seeds, in the list and in the last line, and print it', labelByHand: 'Write it with the seeds from the receipt, also in the last line', min: 2, hand: 0, if: (c) => c.knows('coreceipt') && !c.has('coreceipt'), sent: 'Put in sesame, also in the last line' },
            { id: 'top', label: 'Change the seeds in the list of what is in it, and print it', labelByHand: 'Write it with the seeds from the receipt in the list. The last line is for milk, eggs and flour', min: 2, hand: 0, if: (c) => c.knows('coreceipt') && !c.has('coreceipt'), sent: 'Changed the seeds, and not the last line' },
            { id: 'any', label: 'Write "May contain all nine" in the last line. Then nobody can say that you forgot one', min: 2, hand: 0, sent: 'Wrote "May contain all nine"' },
          ],
          comes: {
            print: (c) => (c.has('coreceipt')
              ? { day: 'Thursday', title: 'A girl read the sign first', why: 'You gave Polly the receipt, too, and the sign said what was on the bread.', text: '"Sesame," she told her father, and took the lemon cake. They do this every time, and today it took five seconds. By 10:30 the bread was gone.' }
              : { day: 'Thursday', title: '"Is that sesame?"', why: 'The sign was right for the recipe, and wrong for the bread.', text: 'A father asked before his daughter took a bite. "It isn\'t on your sign." Nothing happened. Danuta took the bread off the table, and went home.', clue: 'The receipt in the folder said it: no sunflower seeds, and sesame instead.' }),
            both: { day: 'Thursday', title: 'The sign says what is on the bread', why: 'You found the sesame on the receipt, and put it where people look for it.', text: '"Sesame," a girl told her father, and took the lemon cake. They always read the last line first. By 10:30 the bread was gone.' },
            top: { day: 'Thursday', title: 'A girl read only the last line', why: 'You changed the list, and people with an allergy look at the last line.', text: 'She had the bread in her hand when her father read the rest. "It says sesame up here." Nothing happened. But Danuta had to sit down for a minute.', clue: 'The recipe says it: the last line names which of the nine are in it, and sesame is the ninth.' },
            ask: (c) => ({ day: 'Thursday', title: 'Danuta tells you about the store', why: c.knows('coreceipt') ? 'It was right, and it was all on the receipt.' : 'It was right to ask, and the answer was lying in the folder.', text: `The store had no sunflower seeds, so there is sesame on the bread. ${c.has('coreceipt') ? 'The sign said so already.' : 'You put it on the sign, in the list and in the last line.'} "I had written it down for you," Danuta says.`, mixed: true }),
            any: { day: 'Thursday', title: 'Nobody can use the sign', why: 'A warning about everything says nothing.', text: '"Fish? In the bread?" a man asked. People with an allergy asked Danuta anyway, and Danuta told them. After half an hour you wrote a new sign.', mixed: true },
            none: { day: 'Thursday', title: 'Bread without a sign', why: 'Nobody wrote one.', text: '"What is in it?" Danuta heard that question thirty times in the first hour, and then wrote a sign, on a paper plate.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['corecipe', 'coreceipt'], ask: 'corecipe.sign', out: 'print' },
        },
        copress: {
          title: 'A reporter wants to know',
          brief: 'The board votes on the price tomorrow at noon. You have seen the plan, and the reporter will phone again any minute.',
          byHand: 6, quick: true, main: 'copress', plus: ['cowhile'], needs: ['copress', 'cowhile'],
          asks: [{ id: 'copress.say', text: 'Write a short answer for the newspaper.' }, { id: 'copress.what', text: 'What should I tell this reporter? Keep it short.' }],
          choices: [
            { id: 'open', label: "Tell them that the board votes tomorrow, and that nothing is decided. That's true, and it helps them", min: 2, hand: 0, sent: 'Said that the board votes tomorrow' },
            { id: 'quiet', label: 'Say "No comment." Then nobody can print anything wrong', min: 1, hand: -4, sent: 'Said "No comment"' },
            { id: 'chair', label: 'Tell them that Ms. Nwosu answers for the center, and phone Ms. Nwosu right away', min: 5, hand: 0, if: (c) => c.knows('cowhile'), sent: 'Passed it on to Ms. Nwosu' },
            { id: 'early', label: 'Explain the plan, so that they get it right, and ask them to keep the price out of the paper', min: 6, hand: 1, sent: 'Explained the plan, and asked them to keep it quiet' },
          ],
          comes: {
            chair: { day: 'Thursday', title: 'Ms. Nwosu is in the paper', why: 'You passed it on to the person who speaks for the center, in time.', text: '"We vote today at noon, and anybody can come and listen," she says on page 3. Two families phoned this morning to ask which room.' },
            open: { day: 'Thursday', title: '"Pool to cost more? Center says vote is today"', why: 'It was true, but you spoke for the center, and Ms. Nwosu does that.', text: 'Your name is under it. "I had nine calls before breakfast," says Ms. Nwosu. "I would have liked to explain why, before we voted."', clue: 'Dana\'s note on the shelf said that Ms. Nwosu decides everything for the newspaper.' },
            quiet: { day: 'Thursday', title: '"The center had no comment"', why: 'You said nothing wrong, and it sounds as if you had something to hide.', text: 'It is the last sentence on page 3. Ms. Nwosu would have been happy to explain it. Her number was in Dana\'s note.', mixed: true },
            early: { day: 'Thursday', title: '"Swimming will cost $6, says the center"', why: 'You told a newspaper something that it was not supposed to print.', text: '"I never said that I would keep it out," says Noa Rosen. The board read it in the paper before it had voted. Ms. Nwosu began the meeting with that.', clue: 'The vote was still to come. And Dana\'s note on the shelf said that Ms. Nwosu decides everything for the newspaper.' },
            none: { day: 'Thursday', title: '"Nobody called us back"', why: 'The reporter never got an answer.', text: 'It is the last sentence on page 3. "You have a phone, and I have a phone," says Ms. Nwosu. "What happened?"', clue: leftOnDesk('Wednesday') },
          },
          best: { hand: true, read: ['copress', 'cowhile'], out: 'chair' },
        },
        coring: {
          title: 'Somebody has lost a ring',
          brief: 'It was on your desk this morning, in an envelope from Mr. Kaya. The notice goes on the door and on the web page.',
          byHand: 10, main: 'coring', needs: ['coring'],
          asks: [{ id: 'coring.notice', text: 'Write a notice about this for our front door and our web page.' }, { id: 'coring.when', text: 'Write a friendly notice about this. Say what it is, where we found it, and who to ask.' }],
          choices: [
            { id: 'full', label: 'Add that it is gold and narrow, and what it says inside. Then the right person knows at once', labelByHand: 'Write down everything that is on the slip. Then the right person knows at once', min: 2, hand: 0, sent: 'Posted what it says inside the ring' },
            { id: 'arturo', label: 'Look for an Arturo in the list of members, and phone him before you post anything', min: 9, hand: 2, sent: 'Looked for an Arturo' },
            { id: 'wait', label: 'Post nothing yet. Somebody who misses a ring comes and asks', min: 1, hand: -9, sent: 'Posted nothing' },
            { id: 'less', label: 'Post it as it is', labelByHand: 'Write where and when you found a ring, and ask people to tell you about it', min: 1, hand: -4, sent: 'Posted only that there is a ring' },
          ],
          comes: {
            less: { day: 'Thursday', title: '"Inside, it says Arturo"', why: 'You kept back what only the owner can know.', text: 'Two people had asked already. One said silver, and one said a red stone. Then a woman says, "June 14, 1987," and nothing more for a while. You open the safe.' },
            full: { day: 'Thursday', title: 'Three people know what it says inside', why: 'You told everybody what only the owner could have told you.', text: 'All three say "Arturo, June 14, 1987." One of them is in a hurry. Now you have to ask each of them for a photo of the wedding.', clue: (c) => `The words inside were the only way to find out whose ring it is.${RING(c)}` },
            arturo: { day: 'Thursday', title: 'Arturo has never had a ring', why: 'It was a good idea. But the name inside a ring is often the other person\'s.', text: 'There is one Arturo in the list, 19 years old, and very polite. An hour later a woman asks at the desk, and she knows what it says inside.', mixed: true },
            wait: { day: 'Thursday', title: 'She has looked everywhere else', why: 'You had the ring, and nobody knew it.', text: 'She had asked at the bus company, at the bakery and at the hospital. "I didn\'t think of you. I was here for only ten minutes."', mixed: true },
            none: { day: 'Thursday', title: 'She asks at the bakery first', why: 'The notice was never written.', text: 'The bakery sends her to you. "You have had it since Tuesday?" She isn\'t angry. She is too happy for that.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['coring'], ask: 'coring.notice', out: 'less' },
        },
        cokeys: {
          title: 'The back door stood open',
          brief: 'You found it like that this morning, and nobody had broken it. A new lock costs $190, and the locksmith still has time today.',
          byHand: 15, main: 'cokeys', plus: ['cowhile'], needs: ['cokeys', 'cowhile'],
          asks: [{ id: 'cokeys.who', text: 'Who should have given a key back, and has not?' }, { id: 'cokeys.do', text: 'Who should have given a key back, and has not? A new lock costs $190. What should I do today?' }],
          choices: [
            { id: 'lock', label: 'Have the locksmith come now. The building has to be safe tonight', min: 3, hand: -4, sent: 'Ordered the new lock' },
            { id: 'nwosu', label: 'Phone Ms. Nwosu with the three keys and the $190, then have the locksmith come today', min: 5, hand: -2, if: (c) => c.knows('cowhile'), sent: 'Got a yes from Ms. Nwosu, then the lock' },
            { id: 'back', label: 'Write to the painter, the pottery teacher and the photo club, and ask for the keys by next week', min: 6, hand: 0, sent: 'Asked for the three keys' },
            { id: 'dana', label: 'Tell Dana tonight, and push a table against the door until you have an answer', min: 2, hand: -5, sent: 'Waited for Dana, with a table' },
          ],
          comes: {
            nwosu: { day: 'Thursday', title: 'A new lock, and a new list', why: 'You knew who can say yes, and she was one phone call away.', text: '"Three keys? Yes, please, today," Ms. Nwosu said. This morning the photo club stood at the back door with key 16. They had fetched a lamp on Tuesday night. They are very sorry.' },
            lock: { day: 'Thursday', title: 'Ms. Nwosu has the bill', why: 'You spent $190, and you may decide on up to $150.', text: '"I would have said yes in a minute. Why did nobody phone me?" So at noon the board talked about that, and not about the door.', clue: 'Dana\'s note on the shelf said that Ms. Nwosu decides on anything over $150. Her number was there, too.' },
            back: { day: 'Thursday', title: 'One key is in Ohio', why: 'You asked for keys that two people can\'t give you.', text: 'The photo club brought theirs. The pottery teacher has 31 boxes. The painter doesn\'t answer. So two keys are still out there, and the lock is the old one.', clue: 'The list said it already: one is "in one of my boxes," and the painter doesn\'t answer.' },
            dana: { day: 'Thursday', title: 'Somebody has bought the table', why: 'You waited a night for a yes that you could have had by phone.', text: '"Ask Ms. Nwosu, she is there all day," Dana wrote at 10:00 in the evening. This morning the potters needed the back door, so they moved the table into the Hall. It sold for $12.', mixed: true },
            none: { day: 'Thursday', title: 'The back door stands open again', why: 'Nobody did anything about the keys.', text: 'There were leaves in the hallway this morning, and a cat on the front desk. Nothing was missing.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['cokeys', 'cowhile'], ask: 'cokeys.do', out: 'nwosu' },
        },
      },
    },
    {
      day: 'Thursday', date: 'April 23', minutes: 70,
      opens: 'The board met at noon. Dana lands tonight, and is back **tomorrow**.',
      shelf: ['cowhile', 'cominrule', 'colast', 'airule'],
      calls: [
        { after: 1, minutes: 8, text: 'The pottery sale is over, and somebody has bought your pen holder. It wasn\'t for sale.' },
        { after: 3, minutes: 7, text: 'The phone. The man with the parrot wants to say thank you. So does the parrot.' },
      ],
      tasks: {
        coblue: {
          title: 'Ten more of the blue ones',
          brief: 'Dana sent this two minutes ago, from the airport. The plane leaves at 3:25, and the shop takes orders until 4:00.',
          byHand: 5, quick: true, main: 'coblue', needs: ['coblue'],
          asks: [{ id: 'coblue.what', text: 'What does Dana want me to order?' }, { id: 'coblue.order', text: 'Write the order for what Dana wants.' }],
          choices: [
            { id: 'kick', label: 'Order ten kickboards. The summer classes start in June', min: 2, hand: -1, sent: 'Ordered ten kickboards' },
            { id: 'apron', label: 'Order ten aprons. They were the last order, so Dana has just seen them', min: 2, hand: -1, sent: 'Ordered ten aprons' },
            { id: 'one', label: 'Text Dana one short question before you order anything', min: CALL, hand: 0, if: danaThere, sent: 'Asked Dana which ones' },
            { id: 'gone', label: 'Text Dana one short question, and wait for the answer', min: 4, hand: 0, if: (c) => !danaThere(c), sent: 'Asked Dana after the plane had left' },
            { id: 'all', label: 'Order ten of every blue thing, and send back what is too much', min: 7, hand: 2, sent: 'Ordered ten of each' },
          ],
          comes: {
            one: { day: 'Later', title: '"Aprons! For the potters!"', why: 'You asked one short question while Dana could still answer.', text: 'You had asked, "Kickboards, chairs or aprons?" The answer came after forty seconds. On Monday ten more blue aprons hang in the pottery room.' },
            kick: { day: 'Later', title: 'Twenty kickboards, and no aprons', why: 'You picked one of three, and there was still time to ask.', text: '"They\'re very blue," says Dana, and looks at them for a long time. It was the aprons. Half of the potters go on using old shirts.', clue: 'Three different things in the list were blue, and there were ten of each. Dana was still at the airport.' },
            apron: { day: 'Later', title: 'Aprons! You were lucky', why: 'It was the right thing, and it was only a guess.', text: '"How did you know?" asks Dana. You didn\'t. Kickboards and chairs were blue, too, and the wrong chairs would have cost $395.', mixed: true },
            all: { day: 'Later', title: 'Thirty blue things', why: 'You ordered for $594 to save one question.', text: 'The boxes stand in the hallway, next to the front desk. It was the aprons. Sending back the rest costs $48, and an afternoon.', clue: 'Dana could still answer until 3:25. And Ms. Nwosu decides on anything over $150.' },
            gone: { day: 'Later', title: 'Dana answers at 11:00 in the evening', why: 'The question was right, and the plane had left.', text: '"Aprons!" But the shop had closed at 4:00. The potters get them a week later, and that isn\'t so bad.', mixed: true },
            none: { day: 'Later', title: '"Did you get the blue ones?"', why: 'Nothing was ordered, and nobody had asked.', text: 'It is the first thing that Dana says on Friday. You ask which ones. "The aprons!"', clue: leftOnDesk('Thursday') },
          },
          best: { hand: true, read: ['coblue'], out: 'one' },
        },
        comeet: {
          title: 'The minutes of the board meeting',
          brief: 'Points 1 and 2 are written already. Ms. Nwosu signs tonight, and then anybody can read the minutes on the web page. Mr. Callaghan always does.',
          byHand: 20, main: 'comeet', plus: ['cominrule'], needs: ['comeet', 'cominrule'],
          asks: [{ id: 'comeet.write', text: 'Turn these into minutes.' }, { id: 'comeet.short', text: 'Turn these into short minutes. What was decided, and by how many votes?' }],
          choices: [
            { id: 'send', label: 'Send them to Ms. Nwosu', labelByHand: 'Write them by the rule, and send them to Ms. Nwosu', min: 1, hand: 0, sent: 'Sent the minutes to Ms. Nwosu' },
            { id: 'soft', label: 'Write "The board agreed after a good discussion," and leave out who voted no. Then send them', min: 2, hand: 0, sent: 'Left out the no' },
            { id: 'pat', label: 'Send them to Mr. Callaghan first, so that he can change what he doesn\'t like', min: 3, hand: 1, sent: 'Sent the minutes to Mr. Callaghan first' },
            { id: 'whole', label: 'Add what Ms. Lantos said, and that people laughed. Minutes have to be complete', min: 2, hand: 0, sent: 'Put in the joke, too' },
          ],
          comes: {
            send: { day: 'Later', title: 'Mr. Callaghan has nothing to add', why: 'It says what was decided, and that somebody saw it differently.', text: 'He reads them twice, with a pencil. Then he puts the pencil away. In August, everybody will know what he was afraid of, and if it came true.' },
            soft: { day: 'Later', title: '"I did not agree"', why: 'You made it friendlier, and it wasn\'t true anymore.', text: 'Mr. Callaghan had asked for one sentence in the minutes. Now he wants the whole point read out loud again, at the next meeting. Ms. Nwosu agrees with him.', clue: 'The rule was on the shelf: how many said yes and no, and the reason of somebody who wants it in.' },
            pat: { day: 'Later', title: 'The minutes are three pages long', why: 'The one who lost the vote wrote the minutes.', text: 'Two of them are about the families, by Mr. Callaghan. Ms. Nwosu takes them out again, and that isn\'t a nice phone call.', clue: 'Ms. Nwosu signs the minutes. The rule said, "in one sentence."' },
            whole: { day: 'Later', title: 'The whole town reads the joke', why: 'You wrote down what was said. Minutes are about what was decided.', text: 'Ms. Lantos asks you to take it out. Mr. Callaghan asks you to leave it in. "That\'s how they talk to me." Both have a point.', clue: 'The rule was on the shelf: no jokes, and nothing about who argued with whom.' },
            none: { day: 'Later', title: 'Two people remember it differently', why: 'There are no minutes.', text: '"From June or from July?" Ms. Nwosu has to phone all five of them.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['comeet', 'cominrule'], ask: 'comeet.write', out: 'send' },
        },
        coup: {
          title: '"Attendance is up 40%!"',
          brief: 'Dana would like to see it on the web page today. The newspaper reads that page, too.',
          byHand: 20, main: 'coup', plus: ['colast'], needs: ['coup', 'colast'],
          asks: [{ id: 'coup.post', text: 'Write the post.' }, { id: 'coup.true', text: 'Write the post. Is 40% right?' }],
          choices: [
            { id: 'quarter', label: 'Post all three months together: up 14%. Three months are fairer than one', min: 4, hand: 0, sent: 'Posted 14%, for three months' },
            { id: 'forty', label: 'Post "Up 40% in March." From 4,000 to 5,600 is exactly that, and Dana has asked for it', min: 2, hand: -8, sent: 'Posted 40%' },
            { id: 'wait', label: 'Post nothing today, and talk to Dana about it tomorrow', min: 1, hand: -14, sent: 'Posted nothing' },
            { id: 'plain', label: 'Post it as it is', min: 1, hand: false, if: (c) => c.key === 'coup.post|coup' && !c.knows('colast'), sent: "Left out the 40%, and couldn't say why" },
            { id: 'fair', label: (c) => (c.has('colast') ? 'Post it as it is, and send Dana the message, too' : c.key === 'coup.post|coup' ? 'Post it as it is, and write to Dana about last March' : 'Post January and February: up 3.5%. Write to Dana about last March'), min: 1, hand: 0, if: (c) => c.knows('colast'), sent: 'Left out the 40%, and told Dana why' },
          ],
          comes: {
            fair: (c) => ({ day: 'Later', title: 'Dana reads it in the taxi', why: 'You looked at what was different last year.', text: `"The new floor! I had forgotten that we were closed." ${c.key.startsWith('coup.post') ? 'The page says 5,600 visits in March' : 'January and February were a little better than last year'}, and nobody can say that it isn't true.` }),
            plain: { day: 'Later', title: '"Where is my 40%?"', why: 'Nothing on the page is wrong, but you couldn\'t say why you had left it out.', text: 'Dana asks on Friday. You look for the log of last spring together. "The new floor! We were closed for ten days."', mixed: true },
            forty: { day: 'Later', title: '"Weren\'t you closed last March?"', why: 'You compared 31 days with 21.', text: 'Mr. Kaya writes that under the post. He had carried out the old floor. The Harbor Weekly has read it, too, and Noa Rosen phones Dana.', clue: (c) => `The log on the shelf said it: closed from March 10 to 19 last year, for the new floor.${UP(c)}` },
            quarter: { day: 'Later', title: 'Mr. Kaya counts the days', why: 'You took more months, and the ten closed days were still in them.', text: '"Last year you were closed for ten of those days," he writes under the post. He had carried out the old floor. January and February alone are up 3.5%. That is still a good number.', clue: (c) => `The log on the shelf said it: closed from March 10 to 19, 2025.${c.key.endsWith('|coup') ? ' Polly had called 14% "safer," but it hadn\'t seen the log.' : ''}` },
            wait: { day: 'Later', title: 'The page still says "Happy New Year"', why: 'Nothing wrong is on it, and nothing new.', text: '"You could have just told me about the floor," says Dana, "and posted the rest." The web page was yours to decide.', mixed: true },
            none: { day: 'Later', title: 'Dana posts it from the taxi', why: 'You never got to it, so nobody had looked at last year.', text: '"Up 40%!" Under it, Mr. Kaya asks if you weren\'t closed last March.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['coup', 'colast'], ask: 'coup.true', out: 'fair' },
        },
        colog: {
          title: 'What Dana needs to know',
          brief: 'Dana reads it at 8:00 tomorrow. At 8:15 the first visitor comes. You heard on Tuesday who that is.',
          byHand: 20, main: 'colog', copy: 'cologsafe', private: ['colog'], needs: ['cologsafe'],
          asks: [{ id: 'colog.sum', text: 'Write a short summary of my week for Dana.' }, { id: 'colog.sort', text: 'Sort my notes for Dana: what Dana has to do, and what Dana only needs to know. Keep it short.' }],
          choices: [
            { id: 'top', label: "Put the visitor and what she wants on top, and take out the jobs that are done", min: 3, hand: 0, sent: 'Put Ms. Delgado on top' },
            { id: 'leave', label: "Put it on Dana's desk. The whole week is on one page", min: 1, hand: 0, sent: "Put it on Dana's desk as it was" },
            { id: 'jo', label: 'Add why Jo is away, and mark it private. Dana has to plan for six weeks', min: 4, hand: 0, sent: 'Told Dana why Jo is away' },
            { id: 'talk', label: "Write nothing. You'll be here at 8:00, and it is quicker to tell it", min: 1, hand: -18, sent: 'Wanted to tell Dana in the morning' },
          ],
          comes: {
            top: (c) => ({ day: 'Later', title: 'Dana is ready at 8:15', why: 'You knew what comes first, and no notes could tell that.', text: `${c.out('cogrant') === 'visits' ? '"16,160 visits, and not people," Dana says to Ms. Delgado, before she can ask.' : 'Dana knows which number went out, and puts the right one next to it: 16,160 visits, and not people.'} Ms. Delgado stays for a coffee. At the back door, Mr. Kaya is putting up the new light.` }),
            leave: (c) => ({ day: 'Later', title: '"Who is Ms. Delgado?"', why: 'It was all about the days that were over, and the new day began with a visitor.', text: `${c.key === 'colog.sort|cologsafe' && c.out('cogrant') ? '"It says that I have to do question 4 of the grant form," says Dana. You had sent it on Monday.' : 'Dana was just reading about the ring.'} You explain the grant on the way down the hall. "Next time, put that first."`, clue: 'You had known since Tuesday that Ms. Delgado would come at 8:15. It wasn\'t in your notes.' }),
            jo: (c) => ({ day: 'Later', title: 'Dana sends Jo flowers', why: 'You told something that Jo had told only you.', text: `"How did Dana know?" Jo asks you on the phone.${c.out('jo') === 'leak' ? ' "Again?"' : ''} It was kindly meant, by both of you. Dana would only have needed the dates.`, clue: 'Jo\'s note on Friday said, "Please keep this between us." The dates were enough to plan with.' }),
            talk: { day: 'Later', title: 'Fifteen minutes are short', why: 'You had a whole week to tell, and Ms. Delgado was on time.', text: 'You had got as far as the ring. Dana goes into the meeting without the number. In the afternoon you tell the rest, and you forget the keys.', clue: 'Dana comes at 8:00, and Ms. Delgado at 8:15.' },
            none: { day: 'Later', title: 'Dana asks you forty questions', why: 'There was nothing on the desk.', text: 'The first one is who Ms. Delgado is. She is standing behind Dana.', clue: leftOnDesk('Thursday') },
          },
          also: (c) => (c.pasted('colog') ? [{ day: 'Later', title: 'Jo asks who has read your notes', why: 'You showed Polly why Jo is away.', text: '"You wrote it down, and then it went into the computer?" You take the line out of your notes, a little late.', clue: 'The AI rule on the shelf says, "No health, personnel or bank card details in the assistant." A copy without that line was in the folder.' }] : []),
          best: { files: ['cologsafe'], ask: 'colog.sort', out: 'top' },
        },
      },
    },
  ],
};
