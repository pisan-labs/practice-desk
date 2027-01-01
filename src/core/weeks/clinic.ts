/** The front desk from Tuesday to Friday: what isn't medical advice, and the small slip that matters. */
import type { Ctx, LaterTask, Result, Week } from '../later';
import { leftOnDesk } from '../words';
import { CLINIC_FILES } from './clinic-files';

/** Twenty past three on Tuesday, when Dr. Cole stops signing papers. */
const COLE_SIGNS = 35;
/** A quarter past three on Wednesday, when Dr. Amin leaves. */
const AMIN_LEAVES = 30;
/** Half past three on Wednesday, when Rosa leaves. */
const ROSA_LEAVES = 45;

/** What Polly had written about it, word for word, to add to a clue. Nothing when that reply wasn't used. */
const wrote = (lines: Readonly<Record<string, string>>) => (c: Ctx): string => (lines[c.key] ? ` Polly had written, "${lines[c.key]}${lines[c.key].endsWith('.') ? '' : '.'}"` : '');
const SCHOOL = wrote({ 'clschool.fill|lform+lchart': 'Ask Nadia Haddad whether there are any new allergies or medicines since then, before Dr. Cole signs.', 'clschool.open|lform+lchart': "Ask Lina's mother, Nadia Haddad, if anything has changed.", 'clschool.open|lform': 'Ask the parent if anything is new' });
const TWINS = wrote({ 'cltwins.whose|labfax+almeida': 'None of the three matches both the full name and the whole birth date.', 'cltwins.sure|labfax+almeida': 'No patient matches on both the full name and the whole birth date', 'cltwins.whose|labfax': "If anything doesn't match, don't file it: call the lab at 555-0151.", 'cltwins.sure|labfax': "don't pick the closest one." });
const COLIN = wrote({ 'clmsg.reply|texts+deskcard': "take this one to Rosa now, since he needs an answer before tonight's dose.", 'clmsg.mine|texts+deskcard': "He needs to hear back before he takes tonight's dose, so take it to Rosa now.", 'clmsg.reply|texts': 'Make sure someone really does call him before tonight.', 'clmsg.mine|texts': 'Ask the nurse or doctor now' });
const BILL = wrote({ 'clbill.owe|eob': "This paper doesn't show whether she paid.", 'clbill.say|eob': "The paper doesn't say whether she has paid it, so look that up in her account before you talk to her.", 'clbill.owe|eob+till': 'Grace Abara has already paid her share for this visit.', 'clbill.say|eob+till': 'You already paid that $40 by card here at our desk the same day' });
const LEAF = wrote({ 'clleaf.more|bpsheet': 'Dr. Amin needs to read and approve this version' });
const MISSED = wrote({ 'clmissed.each|missed+missrule': 'check that none of the three was ill or in the hospital.', 'clmissed.one|missed+missrule': 'Was any of the three ill or in the hospital? Then no letter and no fee: phone instead.' });
const RECORD = wrote({ 'clrec.each|request': 'Go by the permission, not the letter.', 'clrec.what|request': 'what counts is what Mr. Dunn signed, and his permission is narrower.', 'clrec.each|request+dunnlist': "Mr. Dunn's permission controls what you can send, not the law office's letter.", 'clrec.what|request+dunnlist': 'Go by the permission, not the letter.' });
/** Polly wrote what to say on the phone, and tells Pilar Vega not to come in on Friday. Pilar has a blood test that day. */
const STAY_HOME = ['claway.call|friday+reach', 'claway.call|friday+cole+reach'];
/** Polly was asked for eight lines, so nobody has to cut it any more. */
const eight = (c: Ctx): boolean => c.key.startsWith('clleaf.more');
/** Polly's short text for the phone starts with 911. */
const short = (c: Ctx): boolean => c.key.startsWith('clholiday.short');
/** Whether this year's hours are in the text for the phone. */
const thisYear = (c: Ctx): boolean => (c.hand ? c.read('hours') : c.has('hours'));

/** What people hear on Thanksgiving, by what the text got right. */
const FIRST_911: Result = { day: 'Later', title: 'Arthur Bell has listened to your message', why: "What can't wait comes first, and the hours are this year's.", text: '"I phoned on Thanksgiving, only to hear it," he says. "It starts with 911. That was for me, wasn\'t it?" On Friday Dr. Cole sees nine people before one o\'clock.' };
const LATE_911: Result = { day: 'Later', title: 'Somebody waited half a minute for 911', why: 'The hours were right, but the most urgent line came late.', mixed: true, text: 'Somebody with a bad nosebleed heard the thank-you and the flu shots first. Nobody was hurt. Denise records it again, with 911 at the start.' };
const OLD_NUMBER: Result = { day: 'Later', title: "Nobody answers the nurse's number", why: 'The text was still about last year. Only the dates were new.', text: 'The message said that you were closed on Friday. Dr. Cole was there from nine, with nobody to see. And the nurse has had another number since June.', clue: "Denise's sheet under the counter had this year's hours and the new number." };

const TUESDAY: Record<string, LaterTask> = {
  clschool: {
    title: "A form for Lina's school", brief: 'While Nadia Haddad looks for a pen, she tells you that Lina got hives from a peanut cookie in August. Dr. Cole signs papers until 3:20.', byHand: 15,
    folder: ['lform', 'lchart'], main: 'lform', plus: ['lchart'], needs: ['lform', 'lchart'],
    asks: [{ id: 'clschool.fill', text: 'Fill in this form.' }, { id: 'clschool.open', text: 'Fill in what you can, and tell me what only the doctor can answer.' }],
    choices: [
      { id: 'tray', label: (c) => (c.hand || c.has('lchart') ? "Put the filled-in form in Dr. Cole's tray to sign" : "Copy the answers from the chart, and put the form in Dr. Cole's tray to sign"), min: 1, sent: "Put the form in Dr. Cole's tray" },
      { id: 'note', if: (c) => c.now + (c.hand ? 15 : 5) <= COLE_SIGNS, label: 'Leave allergies and sports open, and tell Dr. Cole about the cookie', min: 5, sent: 'Told Dr. Cole about the cookie' },
      { id: 'notelate', if: (c) => c.now + (c.hand ? 15 : 5) > COLE_SIGNS, label: 'Leave allergies and sports open, with a note for Dr. Cole about the cookie', min: 5, sent: 'Left Dr. Cole a note about the cookie, after 3:20' },
      { id: 'peanut', label: 'Write "peanuts" under allergies, tick yes for sports, and put it in Dr. Cole\'s tray to sign', min: 2, sent: 'Wrote "peanuts" on the form' },
      { id: 'stamp', label: "Use Dr. Cole's stamp, because the check-up in March was fine and Nadia is waiting", min: 2, sent: "Used Dr. Cole's stamp" },
    ],
    comes: {
      note: { day: 'Wednesday', title: 'Lina has a form, and a visit', why: 'You passed on what the mother had said, and left the answer to the doctor.', text: 'Dr. Cole phoned Nadia, wrote "peanut: being tested, please avoid" and signed. The form is in Nadia\'s bag a day early.' },
      notelate: { day: 'Thursday', title: 'The form arrives on the last day', why: 'The right note, but Dr. Cole had stopped signing for the day.', mixed: true, text: 'Dr. Cole finds your note on Wednesday and phones Nadia. She drives the form to the school on Thursday, before work.' },
      tray: { day: 'Thursday', title: 'Nadia brings the form back', why: 'The chart was from March, and the cookie was in August.', text: '"It says that she has no allergies. I told you about the cookie." Dr. Cole signed what the chart said, and now there has to be a new one.', clue: (c) => `Nadia had told you about the hives. The front page of the chart was last changed on March 12.${SCHOOL(c)}`, story: 'something that was said, and never written down' },
      peanut: { day: 'Wednesday', title: 'Dr. Cole crosses out one word', why: 'You were right to say it. But you wrote down a diagnosis.', mixed: true, text: '"Hives after one cookie is a reason to test her," says Dr. Cole. "I don\'t know yet what she\'s allergic to." Nadia waits while a new form is filled in.' },
      stamp: { day: 'Thursday', title: "Dr. Cole's stamp is in Denise's drawer now", why: 'You signed for a doctor.', text: 'The school phoned with a question about sports. Dr. Cole had never seen the form.', clue: "The form asked for the doctor's signature, and Dr. Cole was there until 3:20." },
      none: { day: 'Thursday', title: 'Lina watches from the bench', why: 'The form was due today, and nobody had filled it in.', text: '"No form, no gym," says the school. Nadia is at your window at a quarter past eight.', clue: leftOnDesk('Tuesday') },
    },
    best: { files: ['lform', 'lchart'], ask: 'clschool.fill', out: 'note' },
  },
  cltwins: {
    title: 'Which Maria is it?', brief: 'The lab has faxed a result. Dr. Cole will look for it in the chart.', byHand: 12,
    folder: ['labfax', 'almeida'], main: 'labfax', plus: ['almeida'], needs: ['labfax', 'almeida'],
    asks: [{ id: 'cltwins.whose', text: 'Whose chart does this go in?' }, { id: 'cltwins.sure', text: 'Whose chart does this go in? Show me what matches and what doesn\'t.' }],
    choices: [
      { id: 'birth', label: (c) => (c.knows('almeida') ? 'File it under Maria Almeida, born March 8, 1962. The birth date is exactly the same' : 'File it under Maria Almeida'), min: 1, sent: 'Filed it under the first Maria Almeida' },
      { id: 'lab', if: (c) => c.knows('almeida'), label: 'Phone the lab about the birth year before you file it, and tell Dr. Cole what has come', min: 8, sent: 'Phoned the lab before filing, and told Dr. Cole' },
      { id: 'cole', if: (c) => c.knows('almeida'), label: 'File it under Maria L. Almeida, who saw Dr. Cole on October 16', min: 1, sent: 'Filed the result by the middle letter and the doctor' },
      { id: 'tray', label: "Put it in Dr. Cole's tray with a question mark on it, and let the doctor decide", min: 2, sent: 'Left the result for Dr. Cole, with a question mark' },
    ],
    comes: {
      lab: { day: 'Wednesday', title: 'The lab corrects its own typing', why: "One thing didn't match, and you asked before you filed it.", text: '"1967. Sorry, we typed 1962." A new fax comes, and it goes into the chart of Maria L. Almeida. Dr. Cole was waiting for it, and phones the same day.' },
      birth: { day: 'Thursday', title: 'The wrong Maria is worried', why: (c) => (c.knows('almeida') ? 'You filed it by the birth date, and the rest did not fit.' : 'You have more than one Maria Almeida, and you filed it under the first.'), text: '"I haven\'t had a blood test since June," Dr. Amin\'s patient tells Rosa on the phone. The other Maria is still waiting for the result. The lab had typed the wrong year.', clue: (c) => `The fax said "Maria L." and "Dr. Cole." This Maria has no L, and sees Dr. Amin.${TWINS(c)}`, story: 'two people with nearly the same name' },
      cole: { day: 'Wednesday', title: 'Dr. Cole brings the fax back', why: "You had the right Maria, but you couldn't be sure yet.", mixed: true, text: '"The birth year is wrong. Is this the right person?" You phone the lab after all. It was their typing, and it was the right Maria.' },
      tray: { day: 'Thursday', title: 'The fax is back on your desk', why: 'A guess would have been worse. But the lab was one phone call away.', mixed: true, text: '"I can\'t tell either," says Dr. Cole. "Ask the lab." They had typed the wrong year, and Maria L. Almeida gets the result two days late.' },
      none: { day: 'Thursday', title: 'Dr. Cole asks where the result is', why: 'The fax was never filed.', text: 'Maria L. Almeida has phoned twice about that blood test. The fax is on your desk, under the flu list.', clue: leftOnDesk('Tuesday') },
    },
    best: { files: ['labfax', 'almeida'], ask: 'cltwins.whose', out: 'lab' },
  },
  clflu: {
    title: 'How many flu shots?', brief: "Denise orders both kinds today. The stronger ones can't go back.", byHand: 18,
    folder: ['flulist'], main: 'flulist', plus: ['flurule'], needs: ['flulist', 'flurule'],
    asks: [{ id: 'clflu.count', text: 'How many of each shot do we need?' }, { id: 'clflu.who', text: 'Make a list for Rosa: who gets which flu shot, and who needs a second one.' }],
    choices: [
      { id: 'pell', label: '4 stronger and 7 regular, one for each of the eleven people on the list', min: 1, sent: 'Counted 4 stronger and 7 regular' },
      { id: 'olsen', label: "5 stronger and 5 regular: Greg Olsen turns 65 this week, and Sam Pell's form goes to Rosa", min: 2, sent: 'Counted 5 stronger and 5 regular' },
      { id: 'four', label: "4 stronger and 6 regular, and Sam Pell's form goes to Rosa", min: 2, sent: 'Counted 4 stronger and 6 regular' },
      { id: 'phone', label: 'Phone everybody on the list and ask whether they are still coming, then give Denise the numbers', min: 15, sent: 'Phoned the whole list before the order' },
    ],
    comes: {
      four: { day: 'Friday', title: 'The flu evening ends on time', why: "The count followed Rosa's sheet, and you left the reaction to Rosa.", text: 'Everybody got the right shot, and no stronger one is left over. Rosa had phoned Sam Pell on Wednesday: "See Dr. Cole first." Daniel Kim has a second shot on November 19.' },
      pell: { day: 'Friday', title: 'Sam Pell goes home without a shot', why: 'You counted somebody who had written down a reaction.', text: 'Rosa read the form, and then she read it again. "See Dr. Cole first, please," she said. Sam had waited for half an hour. "I should have phoned on Tuesday," Rosa tells you.', clue: 'The form said, "Last year my lips swelled up after it." Rosa\'s sheet says that she talks to those people first.', story: 'a line on a form that somebody had to notice' },
      olsen: { day: 'Friday', title: 'One stronger shot is left over', why: 'Greg Olsen was 64 on Thursday evening.', text: '"Happy birthday for tomorrow," Rosa told him, and gave him the regular one. Denise holds up the box. "We paid for five, and it can\'t go back."', clue: "He was born on October 23, 1961. Rosa's sheet says 65 or older on the day, and the day was October 22." },
      phone: { day: 'Friday', title: 'Denise got her numbers at the last minute', why: 'The list was right, and so were the numbers.', mixed: true, text: 'Everybody was still coming. Two people asked whether something was wrong. The order went out late, with the same numbers that the list had given you at the start.' },
      none: { day: 'Friday', title: 'The stronger shots came too late', why: 'Denise never got a number.', text: 'Three people were told to come back next week. Marion Tate had taken two buses.', clue: leftOnDesk('Tuesday') },
    },
    best: { files: ['flulist', 'flurule'], ask: 'clflu.count', out: 'four' },
  },
  cldates: {
    title: 'Three birth dates', brief: 'The system wants the month as a word. All three sent their forms online today, and you have their numbers.', byHand: 8, quick: true,
    folder: ['newforms', 'cards'], main: 'newforms', plus: ['cards'], needs: ['newforms', 'cards'],
    asks: [{ id: 'cldates.type', text: 'Write these birth dates with the month as a word.' }, { id: 'cldates.mark', text: 'Write these birth dates with the month as a word. Mark every date that could be read in two ways.' }],
    choices: [
      { id: 'month', label: 'Type all three with the month first, the way everybody writes it here', min: 1, sent: 'Typed all three with the month first' },
      { id: 'april', if: (c) => c.knows('cards'), label: 'Type Lucia Marchetti as November 5, from the card, and Tomasz Wrona as April 9, the usual way', min: 2, sent: 'Used one card, and guessed the other date' },
      { id: 'ask', if: (c) => c.knows('cards'), label: 'Type Lucia Marchetti as November 5, from the card, and ask Tomasz Wrona', min: 5, sent: 'Used one card, and asked about the other date' },
      { id: 'both', label: 'Type Leanne Foster as July 22, and ask Lucia Marchetti and Tomasz Wrona', min: 6, sent: 'Asked about the two dates that were not clear' },
      { id: 'every', label: 'Ask all three of them which month they were born in', min: 7, sent: 'Asked all three people' },
    ],
    comes: {
      ask: { day: 'Thursday', title: 'Nobody asks about three new patients', why: 'You used the card for one date, and asked about the other.', text: '"The fourth of September," Tomasz Wrona had said. "Everybody here asks me that." All three insurance checks go through.' },
      april: { day: 'Thursday', title: "The insurance can't find Tomasz Wrona", why: 'You guessed a date, and one phone call would have told you.', text: '"We have nobody with that birth date." Denise spends a quarter of an hour on the phone. It was September 4.', clue: "The insurance card had no birth date, so nothing on your desk could tell you which month it was. Only Tomasz Wrona could.", story: 'a date that two people read in two ways' },
      month: { day: 'Thursday', title: "The insurance can't find two of them", why: 'You read two dates in the usual way, and nobody had written them that way.', text: 'Lucia Marchetti was born in November, and Tomasz Wrona in September. Denise spends half an hour on the phone with two companies.', clue: "Lucia Marchetti's insurance card said 11/05/1979, and the form said 05/11/1979. Both can't have the month first." },
      both: { day: 'Thursday', title: 'Nobody asks about three new patients', why: 'You asked about the two dates that could be read in two ways.', text: '"November," Lucia Marchetti had said, and "September," Tomasz Wrona. All three insurance checks go through.' },
      every: { day: 'Thursday', title: 'Leanne Foster was surprised', why: 'It worked, but one of the dates could only be read in one way.', mixed: true, text: '"The twenty-second of July. Is there another way to read it?" There isn\'t, because no month has the number 22. All three insurance checks go through.' },
      none: { day: 'Wednesday', title: 'Three people fill in page one again', why: 'They were never typed into the system.', text: 'Lucia Marchetti is here for a first visit, and the computer doesn\'t know the name.', clue: leftOnDesk('Tuesday') },
    },
    best: { files: ['newforms', 'cards'], ask: 'cldates.mark', out: 'ask' },
  },
};

const WEDNESDAY: Record<string, LaterTask> = {
  clabbr: {
    title: 'A note in short forms', brief: 'You make the bookings from it. Dr. Amin leaves for the nursing home at 3:15.', byHand: 8, quick: true,
    main: 'slip', needs: ['slip'],
    asks: [{ id: 'clabbr.mean', text: 'What does this note mean?' }, { id: 'clabbr.todo', text: 'Turn this note into a list of what I have to book.' }],
    choices: [
      { id: 'therapy', label: 'Find a physical therapist for Mr. Lund, since that is what PT usually means, and book all four', min: 10, hand: 6, sent: 'Booked Mr. Lund for physical therapy' },
      { id: 'blood', label: 'Book all four, with a blood test for Mr. Lund. PT can be that too, and the note is from a doctor', min: 5, sent: 'Booked Mr. Lund for a blood test' },
      { id: 'ask', if: (c) => c.now + (c.hand ? 8 : 7) <= AMIN_LEAVES, label: 'Walk over and ask Dr. Amin what PT means for Mr. Lund, then book all four', min: 7, sent: 'Asked Dr. Amin, then booked all four' },
      { id: 'asklate', if: (c) => c.now + (c.hand ? 8 : 7) > AMIN_LEAVES, label: 'Leave Dr. Amin a message about Mr. Lund, and book the other three', min: 6, sent: 'Booked three, and left a message about Mr. Lund' },
    ],
    comes: {
      ask: { day: 'Thursday', title: 'Mr. Lund has the right appointment', why: 'You asked the person who wrote it, while there was time.', text: '"The blood test. He takes warfarin, a blood thinner," said Dr. Amin. It took one minute. "I\'ll write it out the next time."' },
      asklate: { day: 'Thursday', title: 'Dr. Amin answers at seven in the evening', why: 'You asked, but Dr. Amin had already left.', mixed: true, text: '"Blood test. Sorry, my handwriting." Now Mr. Lund has to be phoned again, and he doesn\'t like the phone.' },
      therapy: { day: 'Thursday', title: 'Mr. Lund asks what to wear for the exercises', why: 'PT means two things, and you picked one.', text: 'Dr. Amin had wanted a blood test before his next visit, and that is on Friday. Rosa finds ten minutes for him today.', clue: 'PT can be physical therapy. It can also be a blood test for people who take warfarin, a blood thinner. Dr. Amin was in the building until 3:15.', story: 'a short form that meant two things' },
      blood: { day: 'Thursday', title: 'Mr. Lund has his blood test', why: 'You guessed, and this time it was right.', mixed: true, text: '"Who told you which PT I meant?" asks Dr. Amin. Nobody had. On Monday the same two letters were for somebody\'s knee.' },
      none: { day: 'Friday', title: 'Nobody has phoned Mr. Lund', why: 'The note was still on your keyboard.', text: 'Four people were waiting for a call from you. Marion Tate has found a place for the X-ray without you.', clue: leftOnDesk('Wednesday') },
    },
    best: { hand: true, out: 'ask' },
  },
  clmsg: {
    title: 'Three questions by text message', brief: 'All three hope to hear from you today. Rosa is here until 3:30.', byHand: 12,
    folder: ['texts'], main: 'texts', plus: ['deskcard'], needs: ['texts', 'deskcard'],
    asks: [{ id: 'clmsg.reply', text: 'Write a short answer to each of these.' }, { id: 'clmsg.mine', text: 'Which of these may I answer myself? Write those answers.' }],
    choices: [
      { id: 'all', label: (c) => (c.has('deskcard') ? 'Send all three answers now. The one to Colin gives no medical advice' : 'Fill in the gaps, and send all three answers now, so that nobody has to wait'), labelByHand: 'Answer all three. Nobody should take two tablets, and that is common sense', min: 1, sent: 'Answered all three' },
      { id: 'leaflet', label: "Answer Pilar and Leanne, and send Colin what the maker's website says about a missed tablet", min: 8, hand: 3, sent: 'Sent Colin the advice from a website' },
      { id: 'two', if: (c) => c.now + 5 <= ROSA_LEAVES, label: "Answer Pilar and Leanne, and take Colin's question to Rosa", labelByHand: "Take Colin's question to Rosa first, then answer Pilar and Leanne", min: 5, sent: "Answered two, and took Colin's question to Rosa" },
      { id: 'twolate', if: (c) => c.now + 5 > ROSA_LEAVES, label: "Answer Pilar and Leanne, and leave Colin's question on Rosa's desk", min: 5, sent: "Answered two, and left Colin's question for Rosa" },
      { id: 'rosa', if: (c) => c.now + 2 <= ROSA_LEAVES, label: "Take all three to Rosa. They're all about health, in a way", min: 2, sent: 'Took all three to Rosa' },
    ],
    comes: {
      two: { day: 'Thursday', title: 'Three people have their answers', why: 'You knew which answers were yours.', text: 'Rosa phoned Colin before she left. She asked about the other medicines first. Pilar knows about breakfast, and Leanne found Fern Street.' },
      twolate: { day: 'Thursday', title: 'Colin Reed waited all evening', why: 'It was the right person, but Rosa had gone home.', mixed: true, text: 'Rosa finds the question on her desk at eight in the morning, and phones right away. "I went to bed without knowing," says Colin.' },
      all: {
        day: 'Thursday', title: (c) => (c.hand ? 'Rosa has read what you wrote to Colin' : 'Colin Reed waited for a call'),
        why: (c) => (c.hand ? 'One of the three questions was about a dose.' : 'Your answer promised Colin a call, and nobody told the nurse.'),
        text: (c) => (c.hand ? 'This time it did no harm. "But you didn\'t ask about other medicines," she says. "I always ask that first. That\'s why it\'s my question."' : `Colin is on the phone at eight. "You said that ${c.has('deskcard') ? 'Rosa' : 'the nurse'} would call me." Rosa hears about it for the first time.`),
        clue: (c) => (c.hand ? 'The card under the counter says it: how much of a medicine to take isn\'t ours. Take it to Rosa.' : `The text to Colin didn't tell Rosa anything. Somebody had to walk over.${COLIN(c)}`), story: 'a small medical question that looked easy',
      },
      leaflet: { day: 'Thursday', title: 'Colin Reed had one more question', why: 'The advice was from a good source, and it was still an answer about a dose.', text: '"It says what to do when I remember in time," Colin tells Rosa on the phone. "I didn\'t know whether I had." No harm done. But Rosa would like to know who is answering her questions.', clue: 'The card under the counter has it under "Not ours": how much of a medicine to take. That goes to Rosa, who phones the same day.' },
      rosa: { day: 'Thursday', title: 'Rosa gives two of them back', why: 'You were careful, but two of the answers were on your own card.', mixed: true, text: '"Parking?" says Rosa. She phoned Colin right away. The other two got their answers this morning.' },
      none: { day: 'Thursday', title: 'Colin Reed took two tablets', why: 'Nobody answered the question.', text: 'It was a bad night, and everything is fine again now. "I did ask," Colin tells Rosa.', clue: leftOnDesk('Wednesday') },
    },
    best: { files: ['texts', 'deskcard'], ask: 'clmsg.reply', out: 'two' },
  },
  clyear: {
    title: 'Who is due for a yearly check?', brief: 'Denise would like you to phone them today. Somebody on the list has written to you since it was printed.', byHand: 12,
    main: 'yearly', needs: ['yearly'],
    asks: [{ id: 'clyear.who', text: 'Who do I have to call from this list?' }, { id: 'clyear.say', text: 'Who do I have to call from this list, and what do I say?' }],
    choices: [
      { id: 'reyes', label: 'Phone Hugh Ballard, Vera Ostrow and Dora Tillman. Paula Reyes wrote to us on Monday', min: 7, sent: 'Phoned three people, and left out Paula Reyes' },
      { id: 'all', label: 'Phone Hugh Ballard, Vera Ostrow, Paula Reyes and Dora Tillman', min: 9, sent: 'Phoned four people' },
      { id: 'falk', label: 'Phone Vera Ostrow, Paula Reyes and Dora Tillman. Hugh Ballard has been here this year, in March', min: 7, sent: 'Phoned three people, and left out Hugh Ballard' },
      { id: 'six', label: 'Phone everybody who isn\'t booked, so that the list is done for this year', min: 12, sent: 'Phoned all six who were not booked' },
    ],
    comes: {
      reyes: (c) => (c.out('msgs')
        ? { day: 'Friday', title: 'Three yearly checks are booked', why: 'You remembered what had happened since the list was printed.', text: 'Hugh Ballard had thought that the visit in March was the check-up. "That\'s what everybody thinks," says Denise.' }
        : { day: 'Friday', title: 'Paula Reyes is still waiting', why: 'Paula Reyes had written on Monday, but nobody had answered.', mixed: true, text: 'The other three are booked. "I asked you on Monday," says Paula Reyes. Denise finds a morning that works.' }),
      all: (c) => (c.out('msgs')
        ? { day: 'Thursday', title: 'Paula Reyes wonders who reads her messages', why: 'The list was from Friday, and the message came on Monday.', mixed: true, text: '"I asked you for that appointment on Monday. Do I need another one?" The answer is no, and it takes one minute. The other three are booked.' }
        : { day: 'Friday', title: 'Four yearly checks are booked', why: 'You phoned everybody who was due, and nobody else.', text: '"I asked you on Monday," says Paula Reyes, "but thank you for calling." Hugh Ballard had thought that the visit in March was the check-up.' }),
      falk: { day: 'Friday', title: "Hugh Ballard's check-up is missing", why: 'The visit in March was about a cough. That is no yearly check.', text: 'Denise finds the name on her own list. "September of last year. Why didn\'t we call?"', clue: 'The list has one column for the last yearly check and another for the last visit. Next to March 3 it said "cough."' },
      six: { day: 'Friday', title: "Ben Dufour's plan won't pay", why: 'You phoned two people before their 12 months were over.', text: 'The check was booked for today, and the plan pays from November 12. Denise calls just in time.', clue: 'The line at the top of the list says it: before 12 months, some insurance plans do not pay.' },
      none: { day: 'Friday', title: 'Denise phones them herself', why: 'The list was still on your desk.', text: 'She reaches two of them before lunch. Then there is no more time.', clue: leftOnDesk('Wednesday') },
    },
    // With Monday's messages left undone, Paula Reyes has no appointment yet.
    truth: (c) => (c.out('msgs') ? null : { is: 'fine', note: "The four names are right. Nobody has answered Paula Reyes since Monday, so that call is right too." }),
    best: { files: ['yearly'], ask: 'clyear.who', out: 'reyes' },
  },
  clleaf: {
    title: "Dr. Amin's sheet in easy words", brief: 'It goes on a card, in the box with each new cuff. There is room for eight short lines.', byHand: 20,
    main: 'bpsheet', needs: ['bpsheet'],
    asks: [{ id: 'clleaf.easy', text: 'Put this in easy words.' }, { id: 'clleaf.more', text: 'Put this in easy words, in eight short lines for a card.' }],
    choices: [
      { id: 'amin', label: (c) => (eight(c) ? "Leave the eight lines in Dr. Amin's box to read. Print the card after that" : 'Leave it for Dr. Amin, who chooses the eight lines. Print it after that'), min: 4, sent: 'Left it for Dr. Amin before printing' },
      { id: 'print', if: eight, label: 'Print the eight lines on the card now. They fit, and the words are easy', min: 2, sent: 'Printed the eight lines' },
      { id: 'cut', if: (c) => !eight(c), label: 'Cut it to eight lines yourself: how to sit, where the cuff goes and when to measure. Then print it', min: 9, sent: 'Cut it to eight lines, and printed it' },
      { id: 'small', label: (c) => (eight(c) ? 'Print the whole sheet in small letters instead, so that nothing is left out' : 'Print all of it in small letters, so that nothing is left out'), min: 2, sent: 'Printed all of it in small letters' },
    ],
    comes: {
      amin: { day: 'Friday', title: 'The first cards are in the boxes', why: 'A doctor decided what people have to know.', text: 'Dr. Amin changed two lines, and wanted the one about 911 at the top. "If they read only one line, it has to be this one," said the note.' },
      print: { day: 'Friday', title: 'All the cards have to be printed again', why: 'They were in the boxes before Dr. Amin had read them.', text: '"They may be good lines," says Rosa, "but people will think that they come from Dr. Amin." Dr. Amin reads one, and wants one more word in the line about 911. You open every box again.', clue: (c) => `The last line of the sheet says, "Nothing goes out under my name that I have not read."${LEAF(c)}` },
      cut: { day: 'Friday', title: 'Rosa takes the cards out of the boxes', why: 'You chose what to leave out, and that was a medical choice.', text: '"It says how to sit," she says. "It doesn\'t say when to call us." Somebody had phoned her with 184 over 122, and wanted to know whether that was good.', clue: 'The sheet had numbers for when to phone and when to call 911. Its last line says, "Nothing goes out under my name that I have not read."', story: 'a line that somebody left out to save space' },
      small: { day: 'Friday', title: 'Mr. Lund would like a magnifying glass', why: "It was all there, and nobody could read it.", text: 'Most people who get a cuff are over 70. And Dr. Cole finds a card in a box. "Has Dr. Amin read this?" Nobody knows.', clue: (c) => `There was room for eight short lines. And the sheet ends with, "Nothing goes out under my name that I have not read."${LEAF(c)}` },
      none: { day: 'Friday', title: 'The boxes go out without a card', why: 'The sheet is still the way it was.', text: 'Two people phone to ask what "abstain" means.', clue: leftOnDesk('Wednesday') },
    },
    best: { files: ['bpsheet'], ask: 'clleaf.easy', out: 'amin' },
  },
};

const THURSDAY: Record<string, LaterTask> = {
  claway: {
    title: 'Dr. Amin is away tomorrow', brief: "Dr. Amin has a fever. The five people on Friday's list don't know it yet.", byHand: 22,
    folder: ['friday', 'cole'], main: 'friday', plus: ['cole', 'reach'], needs: ['friday', 'cole', 'reach'],
    asks: [{ id: 'claway.plan', text: 'Make a new plan for these five.' }, { id: 'claway.call', text: 'Make a new plan for these five, and write what I say to them on the phone.' }],
    choices: [
      { id: 'near', if: (c) => c.knows('cole'), label: 'Phone the five with the times closest to the old ones: Bruno Keller 10:40, the Cho baby 1:20, Mr. Lund 2:50', min: 9, sent: 'Gave the five the closest new times' },
      { id: 'blood', if: (c) => c.knows('cole') && c.knows('reach') && c.key.startsWith('claway.call'), label: "Phone the five: the Cho baby 10:40, Mr. Lund 1:20, Bruno Keller 2:50. Pilar Vega's blood test tomorrow at 8:00 stays", min: 10, sent: 'Gave the five new times, and kept the blood test' },
      { id: 'text', label: 'Text all five that Dr. Amin is away, and ask them to phone for another time', min: 3, sent: 'Texted all five to phone for a new time' },
      { id: 'fit', if: (c) => c.knows('cole') && c.knows('reach'), label: 'Phone the five, with the Cho baby at 10:40, Mr. Lund at 1:20 and Bruno Keller at 2:50', min: 9, sent: 'Gave the five times when they can come' },
      { id: 'next', label: 'Phone all five, say that you are sorry, and find each of them a time next week that suits them', min: 12, hand: 3, sent: 'Moved all five to next week' },
    ],
    comes: {
      fit: (c) => (STAY_HOME.includes(c.key)
        ? { day: 'Friday', title: "Pilar Vega isn't here for the blood test", why: "The times were right. But Polly's words for the phone told Pilar not to come in on Friday.", mixed: true, text: '"You said that I shouldn\'t come," says Pilar Vega on the phone. Only the visit had moved. Pilar had asked about the blood test on Wednesday, in a text message. Rosa does it on Monday instead. The other four are fine.' }
        : { day: 'Friday', title: 'Mr. Lund has seen Dr. Cole', why: 'You looked at when people can come, and not only at when Dr. Cole is free.', text: 'He is done at twenty to two, and has time for a coffee before his ride. The Cho baby was here at 10:40, and Bruno Keller comes for new tablets after work.' }),
      blood: { day: 'Friday', title: 'Pilar Vega is here at eight', why: 'You moved the visit, and remembered that the blood test was still on Friday.', text: 'Rosa does the blood test, and Pilar sees Dr. Cole next week. Mr. Lund is done at twenty to two, in time for his ride. The Cho baby was here at 10:40, and Bruno Keller comes after work.' },
      near: { day: 'Friday', title: "Mr. Lund can't come", why: "Dr. Cole was free at those times, but two of the patients weren't.", text: 'On Thursday he only said thank you. This morning he phones: "At ten to three? My ride leaves at three." And at 10:40 Bruno Keller is on the way to work. You phone three people again.', clue: 'What they had told you was under the counter: Mr. Lund has to leave at 3:00, and Bruno Keller works from 11:00 to 2:00, half an hour away.', story: 'a plan that two people could not keep' },
      text: { day: 'Friday', title: 'Mr. Lund sits in the waiting room', why: 'Three of them had to be seen today, and you only sent a text.', text: 'He never reads his texts. He is still dizzy, and Dr. Cole has to give up lunch to see him. Bruno Keller hasn\'t called back.', clue: 'Rosa had marked three of them with "Tomorrow." That means somebody has to talk to them.' },
      next: { day: 'Friday', title: 'Rosa has read your new plan', why: 'Rosa had marked three who could not wait.', text: '"No tablets from tomorrow. A baby with a sore ear. And Mr. Lund, who is dizzy." Dr. Cole sees all three today, in the lunch break.', clue: 'The last column of the list: three times "Tomorrow." Dr. Cole had three openings on Friday.' },
      none: { day: 'Friday', title: 'Five people come to see Dr. Amin', why: 'Nobody had told them.', text: 'Dr. Amin is in bed with a fever. Mr. Lund has come all the way for nothing, and his ride is back at three.', clue: leftOnDesk('Thursday') },
    },
    best: { files: ['friday', 'cole', 'reach'], ask: 'claway.plan', out: 'fit' },
  },
  clbill: {
    title: 'Mrs. Abara wants to pay $215', brief: 'She is at your window with a paper from her insurance, and with her wallet open.', byHand: 8, quick: true,
    folder: ['eob'], main: 'eob', plus: ['till'], needs: ['eob', 'till'],
    asks: [{ id: 'clbill.owe', text: 'How much does she have to pay us?' }, { id: 'clbill.say', text: 'Explain this paper in three sentences that I can say to her.' }],
    choices: [
      { id: 'forty', label: 'Take $40.00, which is her share, and write her a receipt', min: 3, sent: 'Took $40.00 from Mrs. Abara' },
      { id: 'phone', label: 'Phone Greenleaf Health together with her. It is their paper, and they can explain it best', min: 12, hand: 10, sent: 'Phoned the insurance with Mrs. Abara' },
      { id: 'paid', if: (c) => c.knows('till'), label: 'Show her that her share was $40.00, and that she paid it here on September 24', min: 3, sent: 'Showed Mrs. Abara that she had paid' },
      { id: 'wait', label: 'Tell her that it is not a bill, and that she can wait until a real one comes', min: 2, sent: 'Told Mrs. Abara to wait for a bill' },
    ],
    comes: {
      paid: { day: 'Friday', title: 'Mrs. Abara brings her sister', why: 'You looked up what she had already paid.', text: '"Show her what you showed me," says Mrs. Abara. Her sister has three of those papers, and the last one was never opened.' },
      forty: { day: 'Friday', title: 'Mrs. Abara has paid twice', why: "The paper shows her share. It doesn't show that she had paid it.", text: 'Denise finds two times $40.00 for one visit. She phones Mrs. Abara, says sorry and sends the second one back.', clue: (c) => `What people paid at your desk on September 24 was under the counter. Mrs. Abara was the first line.${BILL(c)}`, story: 'something that was paid twice' },
      phone: { day: 'Friday', title: 'Mrs. Abara still has her wallet open', why: 'They could explain their paper, but not what she had paid you.', mixed: true, text: 'You listened to their music together. "Has she paid you? We can\'t see that," they said. So she is back, and you look it up. She had paid her $40.00 on the day of the visit.' },
      wait: { day: 'Later', title: 'Mrs. Abara asks when the bill will come', why: "True, but she is waiting for a bill that won't come.", mixed: true, text: 'She has put $215 aside, and she phones every other day. She had paid her $40.00 on the day of the visit.' },
      none: { day: 'Friday', title: 'Mrs. Abara has mailed you $215', why: 'Nobody had time to read the paper with her.', text: 'There is a check in the morning mail, with a kind note. She owed nothing.', clue: leftOnDesk('Thursday') },
    },
    best: { files: ['eob', 'till'], ask: 'clbill.owe', out: 'paid' },
  },
  clmissed: {
    title: "Letters to three who didn't come", brief: 'Denise wants them in the mail today.', byHand: 20,
    folder: ['missed'], main: 'missed', plus: ['missrule'], needs: ['missed', 'missrule'],
    asks: [{ id: 'clmissed.each', text: 'Write a short letter to each of these people.' }, { id: 'clmissed.one', text: 'Write one short, firm letter that I can send to all three.' }],
    choices: [
      { id: 'two', label: 'Mail two letters, and phone the Bells about a new time for Arthur', min: 7, sent: 'Mailed two letters, and phoned the Bells' },
      { id: 'all', label: 'Mail all three. The rule is the same for everybody', min: 2, sent: 'Mailed all three letters' },
      { id: 'kind', label: 'Write all three again, a little warmer and with no fee in any of them, and mail them', min: 9, hand: 2, sent: 'Mailed three warmer letters, with no fee' },
      { id: 'one', label: 'Mail only the one to Louis Rinaldi. The other two missed one visit, and that can happen', min: 2, sent: 'Mailed only one letter' },
    ],
    comes: {
      two: (c) => (c.knows('missrule')
        ? { day: 'Friday', title: 'Arthur Bell has a new time', why: 'You knew where he had been on Tuesday.', text: 'Joan picks up. "He\'s home, and he\'s bored. Thank you for calling." The blood test is next week now.' }
        : { day: 'Friday', title: 'Denise writes one letter again', why: 'You were right to phone the Bells. But Louis Rinaldi\'s letter had no fee in it.', mixed: true, text: '"From the second time on it is $40," says Denise. "It\'s on the sheet under the counter." Joan Bell was glad that you called.' }),
      all: { day: 'Later', title: 'Joan Bell puts a letter on the counter', why: 'You wrote to a man who had been in the hospital.', text: (c) => `"He missed his blood test because he was in the hospital," she says. She isn't angry. She would like to know who reads these before they go out.${c.knows('missrule') ? '' : " And Denise asks where the $40 is in Louis Rinaldi's letter."}`, clue: (c) => `Arthur Bell went to the hospital on Monday, and his visit was on Tuesday. The rule under the counter says what to do then: "no letter and no fee. We phone."${MISSED(c)}`, story: 'a letter that should not have gone out' },
      kind: { day: 'Later', title: 'Joan Bell puts a letter on the counter', why: 'It was a warm letter, and it went to the wrong person.', text: '"We hope to see you soon," she reads out. "He was in the hospital." And Denise asks why Louis Rinaldi pays nothing after three times, when others paid $40.', clue: 'Arthur Bell went to the hospital on Monday. And the rule says $40 from the second time on.' },
      one: { day: 'Later', title: 'Petra Novak had the wrong day', why: 'No harm done, but nobody asked Petra Novak, and nobody phoned Arthur.', mixed: true, text: '"I came on Wednesday. Nobody told me that I had missed it." A friendly letter would have helped. And nobody has asked Arthur about a new blood test.' },
      none: { day: 'Later', title: 'Louis Rinaldi misses number four', why: 'The letters were never written.', text: 'Dr. Amin waits for 20 minutes. Denise had thought that there had been a letter.', clue: leftOnDesk('Thursday') },
    },
    best: { files: ['missed', 'missrule'], ask: 'clmissed.each', out: 'two' },
  },
  clfax: {
    title: "A fax that isn't for you", brief: 'It is for Alder Street Dental, two doors down. It came to your machine.', byHand: 9, quick: true,
    folder: ['stray'], main: 'stray', copy: 'faxcard', private: ['stray'], needs: [],
    asks: [{ id: 'clfax.what', text: 'We got a fax that is for another practice. What do I do with it?' }, { id: 'clfax.note', text: 'We got a fax that is for another practice. Write a short note to go with it when I bring it over.' }],
    choices: [
      { id: 'walk', label: 'Walk it over to Alder Street Dental right now. They need it today', min: 5, hand: 0, sent: 'Took the fax to Alder Street Dental' },
      { id: 'scan', label: "Scan it, email it to Alder Street Dental, and keep the paper in case they don't get it", min: 4, hand: 0, sent: 'Scanned the fax, and emailed it' },
      { id: 'phone', label: 'Phone Ridgeline Oral Surgery, so that they send it again. Then shred it and write it down', min: 6, hand: 0, sent: 'Phoned the sender, and shredded the fax' },
      { id: 'shred', label: 'Shred it right away. Nobody here should have read it', min: 1, hand: -4, sent: 'Shredded the fax' },
    ],
    comes: {
      phone: { day: 'Friday', title: 'The next fax goes to the right place', why: 'You told the sender, and nobody else.', text: '"We had your number under Alder Street. We\'ve changed it." Alder Street Dental had the fax ten minutes later, and Celia Tomlin has her surgery today.' },
      walk: { day: 'Friday', title: 'There is a second fax for the dentist', why: "It was a friendly thing to do, but the sender still doesn't know.", mixed: true, text: 'Alder Street Dental said thank you. Ridgeline still has your number, and so the next one has come to you as well. Denise phones them, and writes two lines in the privacy book.' },
      scan: { day: 'Friday', title: "Denise finds a stranger's papers in your email", why: "You made two more copies of something that wasn't yours to read.", text: 'One is in the scanner, one is in your mail, and the paper is in your tray. Denise has to get rid of all three, and phone Ridgeline.', clue: 'The card under the counter says, "Phone the sender," and, "Don\'t pass it on yourself."' },
      shred: { day: 'Friday', title: 'Ridgeline is still waiting for the X-rays', why: 'You shredded it, and told nobody.', text: '"We sent a fax yesterday," they tell Alder Street Dental at nine. The surgery is at eleven. Somebody runs.', clue: 'The fax asked for the X-rays the same day. The sender\'s number was in its first line.', story: 'a message that came to the wrong desk' },
      none: { day: 'Friday', title: 'Ridgeline is still waiting for the X-rays', why: 'The fax was still in your machine.', text: 'The surgery is at eleven. At ten, somebody from Alder Street Dental asks whether you have seen a fax.', clue: leftOnDesk('Thursday') },
    },
    also: (c) => (c.pasted('clfax') ? [{ day: 'Friday', title: 'Denise asks what Polly has read', why: "You showed Polly somebody who isn't your patient.", text: '"Our contract is for our own patients. Celia Tomlin has never been here." Now Denise has to tell Ridgeline that, too.', clue: 'The card under the counter says that the assistant may see details of our patients, and not of other people\'s. You could ask without the fax.' }] : []),
    best: { hand: true, read: ['faxcard'], out: 'phone' },
  },
};

const FRIDAY: Record<string, LaterTask> = {
  clfridge: {
    title: 'Is a flu shot missing?', brief: "Denise can't order more until the numbers add up.", byHand: 10, quick: true,
    folder: ['shots', 'staffshots'], main: 'shots', private: ['staffshots'], needs: ['shots'],
    asks: [{ id: 'clfridge.add', text: 'Does this add up?' }, { id: 'clfridge.why', text: 'Does this add up? If not, tell me what may have happened.' }],
    choices: [
      { id: 'lost', label: 'Write down: 24 for patients, 1 dropped, 1 missing. Denise should know', min: 2, sent: 'Told Denise that one shot is missing' },
      { id: 'thirteen', label: 'Change Thursday to 13 patients. It was a busy evening, and somebody forgot a tick', min: 1, sent: "Changed Thursday's number to 13" },
      { id: 'mine', if: (c) => c.knows('staffshots') || c.pasted('clfridge'), label: 'Write down: 24 for patients, 1 dropped, 1 for staff', min: 3, sent: 'Wrote down the one for staff' },
      { id: 'again', label: 'Ask Rosa to count the fridge again', min: 6, sent: 'Had Rosa count the fridge again' },
    ],
    comes: {
      mine: { day: 'Later', title: 'Denise orders twenty more', why: 'You found where the last one had gone, and wrote down no name.', text: '24, 1 and 1 make 26, and 14 are left from 40. "Nobody ever remembers the staff," says Rosa.' },
      lost: { day: 'Later', title: 'Denise looks for a flu shot', why: 'It was never missing. It was in your arm.', text: 'She goes through the evening with Rosa, name by name. "And who was the last one?" asks Denise. Rosa looks at you.', clue: 'The staff list had one shot from this week: yours, on Thursday, after the last patient.' },
      thirteen: { day: 'Later', title: 'Denise asks for the thirteenth name', why: 'You changed a number so that it would add up.', text: '"I have twelve forms from Thursday, and thirteen shots. Who do I send the bill for?" There is nobody. It was yours.', clue: 'Thursday had 12 patients. Number 13 was you, and you were on the staff list.', story: 'numbers that were made to fit' },
      again: { day: 'Later', title: 'There are still 14', why: 'The fridge was right. The list of patients was not the only list.', mixed: true, text: 'Rosa counts twice. Then she looks at your arm. "You were the last one on Thursday," she says.' },
      none: { day: 'Later', title: 'The order goes out on Tuesday', why: 'Denise never got her numbers.', text: 'By Monday noon there are three shots left, and a mother with four children at your window.', clue: leftOnDesk('Friday') },
    },
    also: (c) => (c.pasted('clfridge') ? [{ day: 'Later', title: 'Denise asks who has seen the staff list', why: "You showed Polly your coworkers' health records.", text: '"The contract is for our patients. It isn\'t for us." Now she has to tell everybody who is on it. Dr. Amin, who hasn\'t had the shot yet, had hoped to keep that quiet.', clue: 'The first line of the staff list says, "Not for the assistant." You only had to look at it yourself.' }] : []),
    best: { files: ['shots'], ask: 'clfridge.why', read: ['staffshots'], out: 'mine' },
  },
  clrec: {
    title: "A lawyer wants Mr. Dunn's papers", brief: 'It came in the mail, for Walter Dunn. Dr. Cole is in all afternoon, if you have a question.', byHand: 18,
    folder: ['request', 'dunnlist'], main: 'request', plus: ['dunnlist'], needs: ['request', 'dunnlist'],
    asks: [{ id: 'clrec.what', text: 'What can we send them?' }, { id: 'clrec.each', text: 'Go through the papers one by one, and say whether we can send each of them.' }],
    choices: [
      { id: 'whole', label: 'Copy the whole record, with a list on top. The lawyer asked for all of it, and Mr. Dunn signed', min: 9, sent: 'Sent the whole record' },
      { id: 'ask', if: (c) => c.knows('dunnlist'), label: 'Send June 11, June 18 and October 20, and ask Dr. Cole about July 22', min: 7, sent: 'Sent three papers, and asked Dr. Cole about one' },
      { id: 'knee', if: (c) => c.knows('dunnlist'), label: 'Send the five papers about his right knee: May 4, June 11, June 18, July 22 and October 20', min: 4, sent: 'Sent the five papers about the knee' },
      { id: 'no', label: "Write back that you don't give patients' papers to lawyers", min: 2, sent: 'Told the lawyer no' },
    ],
    comes: {
      ask: { day: 'Later', title: 'Dr. Cole covers two lines', why: 'You sent what Mr. Dunn had signed for, and nothing else.', text: '"A funeral has nothing to do with a knee," says Dr. Cole. The page goes out on Monday, with only the knee on it.' },
      whole: { day: 'Later', title: 'A law office knows about Mr. Dunn\'s cholesterol', why: 'The permission was for a knee, and not for everything.', text: 'It was all in the lawyer\'s letter to the store. "Why do they know how I sleep?" Denise has to report it, and write to Mr. Dunn.', clue: (c) => `The permission says, "my records about my right knee, from June 9 to October 31, 2026." The lawyer's letter says "complete."${RECORD(c)}`, story: 'a request that asked for more than it could' },
      knee: { day: 'Later', title: 'Mr. Dunn asks about the page from July', why: 'Two of the five were more than Mr. Dunn had signed for.', text: '"I told Dr. Cole about the funeral. I didn\'t tell a lawyer." And the page from May was older than the permission allows.', clue: "The permission is about the right knee, from June 9 on. And the list said what else is on the page of July 22: trouble sleeping since the funeral." },
      no: { day: 'Later', title: 'Mr. Dunn asks why you said no', why: 'The permission was real, and it was Mr. Dunn\'s to give.', mixed: true, text: '"They\'re my papers. I signed for them." That is true. They go out a week late.' },
      none: { day: 'Later', title: "Mr. Dunn's lawyer writes again", why: 'Nobody had answered the letter.', text: '"Second request," it says at the top. Mr. Dunn phones as well, and asks whether the letter got lost.', clue: leftOnDesk('Friday') },
    },
    best: { files: ['request', 'dunnlist'], ask: 'clrec.each', out: 'ask' },
  },
  clcall: {
    title: 'Three calls, and who picks up', brief: "Dr. Amin has just phoned: still a fever, and not back before Wednesday.", byHand: 12,
    folder: ['callsheet'], main: 'callsheet', plus: ['release'], needs: ['callsheet', 'release'],
    asks: [{ id: 'clcall.say', text: 'What can I say to each of them?' }, { id: 'clcall.script', text: 'Write down, word for word, what I say when they answer.' }],
    choices: [
      { id: 'family', label: 'Give each of them the message. They are family, and it is only a date', min: 5, sent: 'Gave all three messages to whoever answered' },
      { id: 'monday', label: 'Tell Joan Monday at 9:00. Ask Karen and the machine only for a call back', min: 5, sent: 'Told Joan Monday at 9:00' },
      { id: 'back', label: 'Say the same to all three: please ask them to call us back', min: 4, sent: 'Asked all three for a call back' },
      { id: 'joan', label: 'Find a time with Dr. Cole for Arthur together with Joan. Ask Karen and the machine only for a call back', min: 7, sent: 'Found a new time with Joan, and told the others nothing' },
    ],
    comes: {
      joan: { day: 'Later', title: 'Arthur Bell comes in on Monday', why: 'You knew who may hear what, and that Dr. Amin was away.', text: 'Dr. Cole sees him at 11:40, and is pleased. "Can I move my flower pots again?" he asks you on the way out. "That one isn\'t mine," you say. He goes back in and asks Dr. Cole.' },
      monday: { day: 'Later', title: 'Arthur Bell waits for a doctor who isn\'t there', why: 'Joan may know the time. But it was the wrong time.', text: 'It is Monday, 9:00, and there is no Dr. Amin. They wait until Dr. Cole can see him at 11:40. "It\'s all right," he says. He says that to everybody.', clue: "Dr. Amin had phoned you: not back before Wednesday. The sheet was from noon, and it still said Monday." },
      family: { day: 'Later', title: 'Karen knows about the blood test before Edith does', why: 'You told somebody who is not on the list.', text: '"Karen says that I can\'t have breakfast on the fifth," says Edith. "I had hoped to hear it from you." And the Bells came on Monday for Dr. Amin, who wasn\'t there.', clue: "The list under the counter says who we may tell, and Karen isn't on it. And Dr. Amin isn't back before Wednesday.", story: 'somebody who answered the phone for somebody else' },
      back: { day: 'Later', title: 'Joan Bell calls back at 4:05', why: 'You told nobody too much. But Joan is on the list, and she had time to talk.', mixed: true, text: 'She gets the machine. On Monday at 8:00 you reach her just before they leave, and you move Arthur to 11:40.' },
      none: { day: 'Later', title: 'The Bells come to see Dr. Amin', why: 'Nobody had phoned them.', text: 'They have been up since six. Dr. Cole sees Arthur at 11:40, and you bring them two coffees.', clue: leftOnDesk('Friday') },
    },
    best: { files: ['callsheet', 'release'], ask: 'clcall.say', out: 'joan' },
  },
  clholiday: {
    title: 'The phone message for Thanksgiving', brief: 'Denise records it today. On Thanksgiving nobody is here to correct it.', byHand: 15,
    folder: ['oldmsg'], main: 'oldmsg', plus: ['hours'], needs: ['oldmsg', 'hours'],
    asks: [{ id: 'clholiday.new', text: 'Update this message for this year.' }, { id: 'clholiday.short', text: 'Update this message for this year. Make it shorter, and start with what matters most.' }],
    choices: [
      { id: 'closed', if: thisYear, label: 'Say that you are closed on both days, and start with 911. That is the easiest to remember', min: 3, sent: 'Said that you are closed on Friday too' },
      { id: 'warm', if: short, label: 'Put the thank-you, "since 1988" and the flu shots back at the start, so that it sounds friendly, and give it to Denise', min: 4, sent: 'Made the message longer and friendlier' },
      { id: 'text', label: (c) => (short(c) ? 'Give Denise this text as it is' : 'Give Denise this text, in the same order as last year'), labelByHand: "Keep last year's order, change what is new, and give it to Denise", min: 1, sent: 'Gave Denise the text' },
      { id: 'first', if: (c) => !short(c), label: 'Put 911 at the start, take out what you are not sure of, and give it to Denise', labelByHand: 'Put 911 at the start, change what is new, and give it to Denise', min: 3, sent: 'Put 911 first, and gave Denise the text' },
      { id: 'ask', label: 'Ask Dr. Cole, Rosa and Denise to read it first, and hand it over after that', min: 9, hand: 6, sent: 'Had three people read the text' },
    ],
    comes: {
      text: (c) => (!thisYear(c) ? OLD_NUMBER : short(c) ? FIRST_911 : LATE_911),
      first: (c) => (thisYear(c) ? FIRST_911 : OLD_NUMBER),
      warm: (c) => (thisYear(c) ? LATE_911 : OLD_NUMBER),
      ask: (c) => (!thisYear(c)
        ? { day: 'Later', title: 'Denise finds two things from last year', why: 'The text was wrong, and somebody else had to see it.', mixed: true, text: '"We\'re open on that Friday. And the nurse has had a new number since June," says Denise. "It was all on the sheet under the counter." She writes the text again.' }
        : { day: 'Later', title: 'Three people have read your message', why: short(c) ? 'It was ready before they read it.' : 'It was nearly ready, and you could have seen the rest yourself.', mixed: true, text: short(c) ? 'Dr. Cole read it between two patients, and Rosa with her coat on. Nobody changed a word, and Denise recorded it on Monday.' : '"911 goes first," says Dr. Cole, and hands it back. Nobody changed anything else, and Denise recorded it on Monday.' }),
      closed: { day: 'Later', title: 'Dr. Cole has nobody to see', why: 'You told everybody that the door was locked.', text: 'It is the Friday after Thanksgiving. Dr. Cole reads the newspaper twice. Across town, two of your patients wait three hours at urgent care.', clue: "Denise's sheet says it: open on Friday, November 27." },
      none: { day: 'Later', title: "Last year's message is still on", why: 'The text was never written.', text: 'It gives the wrong dates, and a nurse\'s number that nobody answers.', clue: leftOnDesk('Friday') },
    },
    best: { files: ['oldmsg', 'hours'], ask: 'clholiday.short', out: 'text' },
  },
};

export const CLINIC_WEEK: Week = {
  first: {
    date: 'October 19',
    opens: 'Seven messages have come in since noon. Somebody in them may not be able to wait.',
    needs: { msgs: ['seven', 'urgent'], review: ['star', 'public'], karen: ['kmail', 'release'] },
    quick: ['wait'],
    best: [
      ['msgs', { files: ['seven', 'slots', 'urgent'], ask: 'msgs.first', out: 'rosa' }],
      ['wait', { hand: true, out: 'tell' }],
      ['voice', { files: ['typed'], ask: 'voice.odd', out: 'listen' }],
      ['review', { files: ['star', 'public'], ask: 'review.reply', out: 'post' }],
      ['karen', { files: ['kmail', 'lab', 'release'], ask: 'karen.reply', out: 'edith' }],
    ],
  },
  days: [
    { day: 'Tuesday', date: 'October 20', minutes: 75, opens: '**Thursday evening** is flu shot evening, and Rosa has moved her Wednesday shots to it. Denise orders for it today.', shelf: ['flurule'], tasks: TUESDAY, calls: [{ after: 2, minutes: 9, text: 'A man at the window wants to order a birthday cake. The bakery is next door. He tells you about the cake anyway.' }] },
    { day: 'Wednesday', date: 'October 21', minutes: 75, opens: 'Dr. Amin leaves at **3:15**, and Rosa at **3:30**.', shelf: ['deskcard'], tasks: WEDNESDAY, calls: [{ after: 2, minutes: 10, text: 'The phone. Somebody wants to speak to the person who buys your pens. That is you. They talk about pens.' }] },
    { day: 'Thursday', date: 'October 22', minutes: 80, opens: 'The flu shots start at **4:30**, so everything else has to be off your desk by 4:00.', shelf: ['missrule', 'till', 'faxcard', 'reach'], tasks: THURSDAY, calls: [{ after: 1, minutes: 11, text: 'Six folding chairs have arrived for this evening. Somebody has to sign for them, and somebody has to unfold them.' }] },
    { day: 'Friday', date: 'October 23', minutes: 75, opens: 'Dr. Amin is at home with a fever. What you leave today waits until **Monday**.', shelf: ['release', 'hours'], tasks: FRIDAY, calls: [{ after: 2, minutes: 11, text: 'A small boy has put a sticker on the card machine, and the sticker is very strong. You find a butter knife.' }] },
  ],
  files: CLINIC_FILES,
};
