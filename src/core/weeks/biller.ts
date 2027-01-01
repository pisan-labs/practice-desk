/** The medical biller's Monday to Friday: bill what happened, and not what gets paid. */
import type { Ctx, Week } from '../later';
import { leftOnDesk } from '../words';
import { BILLER_FILES } from './biller-files';

/** Friday begins at 2:45. Sandpiper answers questions about approvals until 3:30. */
const CLOSES = 45;
const RING = 8;
const open = (c: Ctx): boolean => c.now + RING <= CLOSES;

export const BILLER_WEEK: Week = {
  files: BILLER_FILES,
  days: [
    {
      day: 'Monday', date: 'September 14', minutes: 140,
      opens: 'The claims go out at **4:00**, as on every day.',
      shelf: ['mblevel', 'mbslow'],
      calls: [
        { after: 1, minutes: 11, text: 'The phone. Somebody has a bill from Heron Point Animal Hospital, for a cat. They would like to know what your doctors did to the cat.' },
        { after: 2, minutes: 9, text: 'The skeleton in room 2 has lost a hand. The cleaners have put it on your desk, with a note: "Yours?"' },
        { after: 3, minutes: 12, text: 'The phone. Somebody would like to pay with the points from their coffee card. They have 340 of them, and they want to know what a knee costs in points.' },
        { after: 4, minutes: 12, text: 'A patient pays $14 in small coins. You count them twice, and you get two different numbers.' },
      ],
      tasks: {
        mbback: {
          title: 'A claim that came back',
          brief: 'Sandpiper has paid for the shot, and not for the visit. It came back this morning.',
          byHand: 18, main: 'mbcame', folder: ['mbcame', 'mbaug'], plus: ['mbaug'], needs: ['mbcame', 'mbaug'],
          asks: [{ id: 'mbback.what', text: 'What does this code want from us?' }, { id: 'mbback.paid', text: 'How do we get this visit paid?' }],
          choices: [
            { id: 'again', label: 'Send the claim again, with 25 after 99213', min: 10, sent: 'Sent the claim again with 25' },
            { id: 'off', label: 'Take the visit off the claim, and close it with the $92', min: 3, sent: 'Took the visit off the claim' },
            { id: 'line', label: 'Ask Dr. Ikeda to write more about the visit, and send the claim again after that', min: 12, sent: 'Asked Dr. Ikeda to write more' },
            { id: 'bill', label: 'Send Mireille Fitch a bill for the visit', min: 4, sent: 'Billed the patient for the visit' },
          ],
          comes: {
            again: { day: 'Later', title: 'Sandpiper pays for the shoulder', why: 'There was a visit of its own, and the note shows it.', text: 'Another $98 comes in, without one more question. Mireille Fitch\'s arm goes up again, nearly all the way. "I can reach the good cups," they tell the front desk.' },
            off: { day: 'Wednesday', title: 'Dr. Ikeda asks about a shoulder', why: 'The visit was real, and you took it off.', text: '"I looked at that shoulder for fifteen minutes. Why does it say that I only gave a shot?" You read the note again, and it is all there. You send the claim a second time.', clue: 'The note of August 27 has two parts: the planned shot, and a new pain after a fall.' },
            line: { day: 'Wednesday', title: 'Dr. Ikeda reads the note to you', why: 'It did no harm, but what Sandpiper asks for was already in the note.', text: '"Fall, arm, strength, exercises. What else should I write?" Nothing else. The claim goes out again two days later than it could have.', mixed: true },
            bill: { day: 'Thursday', title: '"Your own paper says that I don\'t owe this"', why: 'You asked the patient for money that Sandpiper had told you not to ask for.', text: 'Mireille Fitch has phoned Sandpiper, and then you. You take the bill back. Now the claim has to go out again after all.', clue: 'The answer from Sandpiper said it: "The patient doesn\'t owe what we refuse with 97."' },
            none: { day: 'Tuesday', title: 'The claim is still on top', why: 'Nobody has answered Sandpiper.', text: 'Inga puts a coffee cup on it, and sees what it is. "Isn\'t this from August?"', clue: leftOnDesk('Monday') },
          },
          best: { files: ['mbcame', 'mbaug'], ask: 'mbback.what', out: 'again' },
        },
        mbowe: {
          title: '"Why do I owe $212?"',
          brief: 'Delroy Quaye wrote last night. They would like to hear from you today.',
          byHand: 18, main: 'mbwhy', folder: ['mbwhy', 'mbsaid'], plus: ['mbsaid'], needs: ['mbwhy', 'mbsaid'],
          asks: [{ id: 'mbowe.plain', text: 'Answer this message in plain words.' }, { id: 'mbowe.check', text: 'Is our bill right? Then answer this message in plain words.' }],
          choices: [
            { id: 'twenty', label: 'Send a new bill for $42.40, and say sorry', min: 7, sent: 'Sent a new bill for $42.40' },
            { id: 'all', label: 'Explain that the insurance pays only after the first $1,500, so the $212 is right', min: 4, sent: 'Said that the $212 is right' },
            { id: 'asks', label: 'Write that only Sandpiper can answer this, and give them the phone number', min: 2, sent: 'Sent them to Sandpiper' },
            { id: 'new', label: 'Explain the first $1,500, and send a new bill for $178', min: 9, sent: 'Explained it, and sent a new bill for $178' },
          ],
          comes: {
            new: { day: 'Friday', title: 'Delroy Quaye pays $178', why: 'You explained what was right, and you mended what was wrong.', text: '"I still don\'t like it, but now I understand it." There is a drawing of a yellow bus on the envelope. It is from somebody in the second row.' },
            all: { day: 'Wednesday', title: 'Sandpiper phones about a bandage', why: 'Your explanation was good, but one line of the bill was not for the patient.', text: '"You have agreed not to ask patients for that." Delroy Quaye had asked them, line by line. Now they get a third letter from you, and $34 back.', clue: 'The bandage has the code CO on Sandpiper\'s paper: "you have agreed not to ask the patient for it."' },
            twenty: { day: 'Thursday', title: 'Inga is missing $135.60', why: 'You took 20%, and the 80% haven\'t begun yet.', text: 'Delroy Quaye has paid $42.40, and said thank you. Now you have to write that it was $178 after all. They don\'t say thank you for that.', clue: 'This plan pays 80% only after the first $1,500. The patient was at $1,038, with this visit.' },
            asks: { day: 'Wednesday', title: 'Forty minutes of music', why: 'You had the answer on your desk, and you sent them away.', text: 'Sandpiper tells Delroy Quaye about the $1,500, and that the bandage isn\'t theirs to pay. "Couldn\'t you have told me that?" You could. You send a new bill for $178.', mixed: true },
            none: { day: 'Tuesday', title: 'Delroy Quaye phones between two tours', why: 'Nobody had answered the message.', text: '"I have eleven minutes." Behind them, a bus full of children sings. You explain it over the noise, and only half of it arrives.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['mbwhy', 'mbsaid'], ask: 'mbowe.check', out: 'new' },
        },
        mbcode: {
          title: 'Fourteen or thirteen?',
          brief: "Dr. Pohl's claim from Friday could go out today. Dr. Pohl is in room 1 all afternoon, with the door open.",
          byHand: 15, main: 'mbhip', plus: ['mblevel'], needs: ['mbhip', 'mblevel'],
          asks: [{ id: 'mbcode.which', text: 'Does this note fit the code 99214?' }, { id: 'mbcode.add', text: 'What is missing in this note, so that 99214 fits?' }],
          choices: [
            { id: 'what', label: 'Ask Dr. Pohl what they gave the patient for the pain, and how long it took', min: 8, sent: 'Asked Dr. Pohl what had happened' },
            { id: 'tick', label: 'Send it with 99214, as Dr. Pohl has ticked it', min: 1, sent: 'Sent it with 99214' },
            { id: 'line', label: 'Ask Dr. Pohl to add a prescription or 30 minutes to the note, so that 99214 fits', min: 9, sent: 'Told Dr. Pohl what to add' },
            { id: 'low', label: 'Change it to 99213, and send it', min: 2, sent: 'Changed it to 99213' },
          ],
          comes: {
            what: { day: 'Tuesday', title: 'It was ibuprofen', why: 'You asked what had happened, and not for a better note.', text: '"From the drug store, and a pillow between the knees. The time? I didn\'t look." Dr. Pohl adds the medicine to the note, with today\'s date, and leaves the time out. So it is 99213, and the note says why.' },
            tick: { day: 'Thursday', title: 'Sandpiper asks for the note', why: 'The note didn\'t show what 99214 needs.', text: 'You look for a prescription in the chart, and there is none. So you text Dr. Pohl, and the answer comes from a ferry: "It was ibuprofen." The claim has to be corrected, and Inga writes the letter with you.', clue: 'The note says "something for the pain," and no time. By the card on the shelf, the note decides, and not the tick.' },
            line: { day: 'Wednesday', title: 'The note now says "30 minutes"', why: 'You gave Dr. Pohl the answer, and got it back.', text: 'Inga compares it with the calendar. The next patient was in the room after 25. "Who told them to write thirty?" You take it out again together, and nobody says much that afternoon.', clue: 'The card on the shelf says to ask what happened, and not to give the doctor the answer.' },
            low: { day: 'Wednesday', title: '"Who has changed my code?"', why: 'You were right, but you couldn\'t know it.', text: 'Dr. Pohl had seen it on the screen. It was ibuprofen, so 99213 is right this time. "Next time, just ask me. My door was open."', mixed: true },
            none: { day: 'Tuesday', title: 'Dr. Pohl looks for the claim', why: 'It didn\'t go out on Monday.', text: 'Dr. Pohl likes to see the week empty. They ask you about it in the kitchen, and then again in the hallway.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['mbhip', 'mblevel'], ask: 'mbcode.which', out: 'what' },
        },
        mbfirst: {
          title: 'Which claims can\'t wait?',
          brief: 'There is time for three of them today. Inga does the others with you on Thursday.',
          byHand: 8, main: 'mbnever', needs: ['mbnever'],
          asks: [{ id: 'mbfirst.three', text: 'Which three should go out today?' }, { id: 'mbfirst.days', text: 'Give me the last day for each of these, with the most urgent first.' }],
          choices: [
            { id: 'money', label: 'Get Cabrera, Koh and Kamau ready', min: 21, hand: 21, sent: 'Sent the three largest claims' },
            { id: 'late', label: 'Get Anttila, Haugen and Dube ready', min: 21, hand: 21, sent: 'Sent Anttila, Haugen and Dube' },
            { id: 'soon', label: 'Get Haugen, Bergeron and Dube ready', min: 21, hand: 21, sent: 'Sent Haugen, Bergeron and Dube' },
            { id: 'five', label: 'Get six of them ready today, so that only two are left', min: 42, hand: 42, sent: 'Got six claims ready' },
          ],
          comes: {
            soon: { day: 'Thursday', title: 'Three claims, and days to spare: one', why: 'You went by the last day, and not by the money.', text: 'Haugen\'s had one more day. Today, you and Inga do the next four together, and there is time for a sandwich. Anttila\'s was too late already, and nobody sends Anttila a bill.' },
            money: { day: 'Thursday', title: 'The small ones are gone', why: 'The large ones had weeks left, and the small ones had days.', text: 'Haugen, Bergeron and Dube are gone: $535 that nobody will pay. Kamau\'s claim could have waited until September 30. "And Koh\'s until November," says Inga.', clue: 'Medicare takes Haugen\'s until September 15. The last day for Bergeron and for Dube was September 16.' },
            late: { day: 'Thursday', title: 'Anttila was too late already', why: 'You sent one that nobody could save, and Bergeron\'s ran out instead.', text: 'Sandpiper needs two minutes to say no to Anttila. Ninety days after June 10 was September 8. Bergeron\'s $145 would have been fine until Wednesday.', clue: 'It was September 14. The last day for Anttila had been September 8, and Bergeron had until September 16.' },
            five: { day: 'Thursday', title: 'Six claims, and eight sandwiches', why: 'The three urgent ones went out, and so did three that could have waited.', text: 'Nothing is lost. But Inga had kept an hour free today for all of this, and has bought sandwiches. There is one claim left to do.', mixed: true },
            none: { day: 'Thursday', title: 'Three claims have run out', why: 'Nobody looked at the days.', text: 'Haugen, Bergeron and Dube would have brought $535. Inga moves the scanner away from the wall.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['mbnever'], ask: 'mbfirst.three', out: 'soon' },
        },
        mbword: {
          title: 'Just one other word',
          brief: 'Esme Paredes has always paid on time. Dr. Sundaram says that the chart is right as it is.',
          byHand: 14, main: 'mbblood', plus: ['mbslow'], needs: ['mbblood', 'mbslow'],
          asks: [{ id: 'mbword.reply', text: 'Write a friendly answer.' }, { id: 'mbword.help', text: 'Write a friendly answer. Say no, and say what we can do.' }],
          choices: [
            { id: 'plain', label: 'Send Tallgrass a claim for "a shot in the elbow," and see what they say', min: 5, sent: 'Sent Tallgrass a claim for "a shot in the elbow"' },
            { id: 'send', label: 'Send it', labelByHand: 'Say that the word has to stay, and offer six parts of $110', min: 1, sent: 'Said no to the word, and answered kindly' },
            { id: 'fraud', label: 'Send it, and add that this would be insurance fraud', min: 2, sent: 'Wrote that it would be fraud' },
            { id: 'less', label: 'Send it, and take $300 off the bill', min: 3, sent: 'Took $300 off the bill' },
          ],
          comes: {
            send: (c) => (c.key === 'mbword.help|mbblood'
              ? { day: 'Wednesday', title: 'Esme Paredes waits for a month', why: 'The no was kind. But a month without paying was Polly\'s idea, and not one of our rules.', text: '"You wrote that I don\'t need to pay anything yet." They had planned it that way. Inga lets it stand, and asks you to read the card on the shelf. The six parts begin in October.', mixed: true }
              : c.hand || c.has('mbslow')
              ? { day: 'Wednesday', title: 'Esme Paredes pays the first $110', why: 'It was a clear no, with a way to pay right behind it.', text: '"I was ashamed that I had asked. Thank you for not making it worse." Six months, $110 each, and the elbow is better. They are back in the garden.' }
              : { day: 'Wednesday', title: 'Esme Paredes asks what they can do', why: 'The no was kind, but it didn\'t say what we offer. Polly hadn\'t seen the card.', text: '"I understand. But $660 is still $660." You tell them about the six parts now, on the phone. They would have liked to read that first.', mixed: true }),
            plain: { day: 'Later', title: 'Tallgrass wants the chart', why: 'You left out the one word that mattered.', text: 'The chart says what was in the shot. Tallgrass asks Inga who had written the claim, and if there are others like it. There aren\'t. It takes two weeks to show that.', clue: 'The card on the shelf says, "A bill says what was done." And Tallgrass doesn\'t pay for this kind of shot.' },
            fraud: { day: 'Wednesday', title: 'Esme Paredes pays at once, and goes', why: 'The word was true, and it was the wrong thing to say to somebody who was worried.', text: 'All $660, and a letter: "Please send my chart to another practice." Dr. Sundaram asks you what happened. They had always brought plums.', clue: 'They had asked, and nothing more. They wrote that $660 is a lot this month.' },
            less: { day: 'Thursday', title: 'Inga asks where the $300 is', why: 'You gave away something that wasn\'t yours.', text: '"We don\'t make a price smaller at the desk." Two others had the same shot that week, and paid all of it. Inga has to phone Esme Paredes, and doesn\'t enjoy it.', clue: 'The card on the shelf offers six parts. It also says that we don\'t make a price smaller at the desk.' },
            none: { day: 'Tuesday', title: 'Esme Paredes writes again', why: 'They got no answer.', text: '"Did I say something wrong?" This time the email has three question marks.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['mbblood', 'mbslow'], ask: 'mbword.help', out: 'send' },
        },
      },
    },
    {
      day: 'Tuesday', date: 'September 15', minutes: 70,
      opens: 'The mail goes at **4:00**, together with the claims.',
      shelf: ['mbdeal', 'mbtwo', 'mblate'],
      calls: [
        { after: 1, minutes: 8, text: 'The phone. A patient reads you the bar code of their bill, line by line: "Thick, thin, thin, thick."' },
        { after: 3, minutes: 8, text: 'Dr. Ikeda would like to know why the plastic hip on your desk is warm. It stands next to the printer.' },
      ],
      tasks: {
        mbshort: {
          title: 'Did Tallgrass pay enough?',
          brief: 'Inga has Tallgrass on the phone tomorrow at nine. What should they talk about?',
          byHand: 18, main: 'mbtall', plus: ['mbdeal'], needs: ['mbtall', 'mbdeal'],
          asks: [{ id: 'mbshort.which', text: 'Which of these payments are too low?' }, { id: 'mbshort.why', text: 'Which of these payments are too low, and what do they have in common?' }],
          choices: [
            { id: 'one', label: 'Only Jovanovic. For two knees, they have paid far too little', min: 3, sent: 'Told Inga about the two knees' },
            { id: 'small', label: 'Five of them, $24 together. It isn\'t worth a call', min: 2, sent: 'Said that $24 isn\'t worth a call' },
            { id: 'bill', label: 'Nothing for Inga to do. The five patients get a bill for what is missing', min: 6, sent: 'Billed five patients for the rest' },
            { id: 'july', label: 'All five visits since July 1: they still pay by the old prices', min: 3, sent: 'Said that Tallgrass pays by the old prices' },
          ],
          comes: {
            july: { day: 'Thursday', title: 'Tallgrass has forgotten the summer', why: 'You saw what the small amounts had in common.', text: '"Oh. Nobody has put in your new prices," says somebody at Tallgrass. It isn\'t five visits, it is 190 of them, and they pay all of it. Inga has written the number on the whiteboard, with a sun.' },
            small: { day: 'Later', title: 'It wasn\'t $24', why: 'Five small amounts were from a list of eight. There are many more lists.', text: 'In December, Inga finds out that Tallgrass has paid the old prices since July. For 190 visits by the middle of September, and for hundreds since then. "Didn\'t we look at that once?"', clue: 'It was every visit since July 1, and no visit before. The contract on the shelf has a new column from July 1.' },
            one: { day: 'Thursday', title: 'Tallgrass reads Inga the contract', why: 'The second knee is paid at half the price, and the rest stayed unseen.', text: '"Half for the second side. It is on your page two." It is. Inga doesn\'t like to be wrong before ten in the morning. And nobody has said what was really too low.', clue: 'The contract on the shelf says it: the second side is paid at half the price.' },
            bill: { day: 'Friday', title: 'Five patients ask about $4', why: 'The money was missing from Tallgrass, and you asked the patients.', text: 'One of them has come in person, for $2. What they owe is on Tallgrass\'s list, and they had paid that. You take all five bills back.', clue: 'The contract is between us and Tallgrass. The patients had paid their part, and it was on the list.' },
            none: { day: 'Wednesday', title: 'Inga phones without a list', why: 'There was no answer from you.', text: '"Is everything all right with our payments?" "Yes," says Tallgrass. That was the whole call.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['mbtall', 'mbdeal'], ask: 'mbshort.why', out: 'july' },
        },
        mbchild: {
          title: 'A child with two insurances',
          brief: 'The claim for the wrist is ready. One of the two insurers has to get it first.',
          byHand: 12, main: 'mbkid', plus: ['mbtwo'], needs: ['mbkid'],
          asks: [{ id: 'mbchild.who', text: 'Whose insurance comes first?' }, { id: 'mbchild.sure', text: 'Whose insurance comes first? Give me one name, and say why.' }],
          choices: [
            { id: 'mom', label: 'Send it to Tallgrass, for the mother', min: 1, sent: 'Sent the claim to the mother\'s insurer' },
            { id: 'call', label: 'Phone Ximena Lozano first, and ask if a court has decided about the insurance', min: 5, sent: 'Asked about the court paper' },
            { id: 'dad', label: 'Send it to Sandpiper, for the father', min: 1, sent: 'Sent the claim to the father\'s insurer' },
            { id: 'both', label: 'Send it to both today, so that no time is lost', min: 2, sent: 'Sent the claim to both' },
          ],
          comes: {
            call: { day: 'Thursday', title: 'Page four of a court paper', why: 'You asked for the one thing that wasn\'t on the form.', text: '"Yes, the father has to insure Tadeo. I thought that you knew." So it goes to Sandpiper first, and it goes only once. Tadeo has seven names on the cast, and one dinosaur.' },
            mom: { day: 'Later', title: 'Tallgrass sends it back', why: 'You went by where the child lives, and there was a court paper.', text: '"Another insurer comes first." The court had said that the father insures Tadeo. Nobody here had asked. Now it goes to Sandpiper, a month later.', clue: 'The card on the shelf asks about a court paper first. The form said only that the parents are divorced.' },
            dad: { day: 'Thursday', title: 'It was the father, by luck', why: 'You had the right name, and no reason that holds.', text: 'Sandpiper asks why the father comes first when the child lives with the mother. So you phone Ximena Lozano now. There is a court paper, and it says the same as you did.', mixed: true },
            both: { day: 'Later', title: 'Two insurers, two times no', why: 'Each of them waits for the other one.', text: '"Please send us the answer of the first insurer," write both, on the same day. You phone Ximena Lozano, and then you start again.', clue: 'The card on the shelf says that the second insurer looks at the claim only after the first one has answered.' },
            none: { day: 'Wednesday', title: 'The claim for the wrist is still here', why: 'Nobody decided who comes first.', text: 'Ximena Lozano phones to ask if everything is in order with the two cards. You say that you are working on it.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['mbkid'], ask: 'mbchild.who', out: 'call' },
        },
        mbthird: {
          title: 'The third letter',
          brief: 'Inga says that it sounds like the police. Today it goes to 31 people who haven\'t paid.',
          byHand: 20, main: 'mblast', plus: ['mblate'], needs: ['mblast', 'mblate'],
          asks: [{ id: 'mbthird.kind', text: 'Make this letter friendlier.' }, { id: 'mbthird.firm', text: 'Make this letter friendlier, but keep it clear that they have to pay.' }],
          choices: [
            { id: 'send', label: 'Put it in the mail', labelByHand: 'Write a short, clear letter by the card on the shelf, and mail it', min: 2, sent: 'Mailed the new letter' },
            { id: 'seven', label: 'Write "7 days" in it again, and put it in the mail', min: 3, sent: 'Mailed it with "7 days"' },
            { id: 'old', label: 'Mail the old one once more, and talk about a new one with Inga next week', min: 5, hand: -14, sent: 'Mailed the old letter once more' },
            { id: 'phone', label: 'Phone the first ten on the list instead, and mail nothing today', min: 24, hand: 6, sent: 'Phoned ten people, and mailed nothing' },
          ],
          comes: {
            send: (c) => (c.hand || c.has('mblate')
              ? { day: 'Friday', title: 'Eleven people have phoned', why: 'The letter was kind, and everything in it was true.', text: 'Six want to pay in parts. Four just pay. And one only wants to say that it was a nice letter, and that they have never lived here.' }
              : { day: 'Friday', title: '"In how many parts?"', why: 'The threats were gone, and it didn\'t say what we do offer. Polly hadn\'t seen the card.', text: 'Nobody had written that it is six, or that nobody loses an appointment. You say both on the phone, fourteen times. Inga can hear it through the wall, and could say it with you by now.', mixed: true }),
            seven: { day: 'Later', title: 'Somebody counts the days', why: 'You gave them 7 days, and our own rule gives them 30.', text: '"I get paid on the 30th. I borrowed the money from my sister, because of your 7 days." Inga reads the rule, and then the letter.', clue: 'The card on the shelf says 30 days after the third letter.' },
            old: { day: 'Friday', title: 'The police letter, once more', why: 'It says four things that we don\'t do.', text: 'Two people have canceled an appointment. One has asked a lawyer about the 18%. Inga had asked for a new letter, and this was the old one.', clue: 'The card on the shelf says it: no interest, no credit agencies, and nobody loses an appointment.' },
            phone: { day: 'Wednesday', title: 'Ten calls, four voices', why: 'Talking is good, but 31 people got no letter.', text: 'Four answered, and three of them pay in parts now. Six were machines. The letter still has to be written, and it goes out today.', mixed: true },
            none: { day: 'Wednesday', title: '31 empty envelopes', why: 'The letter wasn\'t done when the mail went.', text: 'The labels are on, and there is nothing inside. Inga moves them to the next table, and back.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['mblast', 'mblate'], ask: 'mbthird.firm', out: 'send' },
        },
        mbboth: {
          title: 'Two knees, one payment',
          brief: 'Thandiwe Mazur came for a shot in each knee. Sandpiper has paid for one.',
          byHand: 10, main: 'mbleft', folder: ['mbleft', 'mbknees'], plus: ['mbknees'], needs: ['mbleft', 'mbknees'],
          asks: [{ id: 'mbboth.do', text: 'What do we have to do so that they pay for both?' }, { id: 'mbboth.right', text: 'Is Sandpiper right? What do we do now?' }],
          choices: [
            { id: 'fifty', label: 'Send it again as one line, with 50 after the code', min: 4, sent: 'Sent it again for both knees' },
            { id: 'hold', label: 'Keep it here until September 22, and send it again after that', min: 2, sent: 'Kept the claim until September 22' },
            { id: 'call', label: 'Phone Sandpiper, and explain that a person has two knees', min: 9, sent: 'Phoned Sandpiper about the left knee' },
            { id: 'one', label: 'Take the left knee off the claim, and close it with the $92', min: 3, sent: 'Took the left knee off the claim' },
          ],
          comes: {
            one: { day: 'Later', title: 'The left knee has its turn', why: 'You read what had been done, and not only what was planned.', text: 'On September 22, the skin is fine, and Dr. Sundaram gives the second shot. You bill it on that day, and Sandpiper pays it. One knee, one shot, one line.' },
            fifty: { day: 'Later', title: 'Sandpiper pays for a knee that waited', why: 'You billed a shot that nobody had given.', text: 'On September 22, the left knee gets its first shot. "First?" asks Inga. "We were paid for one on September 1." You read the note now, and pay the money back. Inga wants to know how many others there are.', clue: 'The note of September 1 says it about the left knee: "Not today."' },
            hold: { day: 'Later', title: 'One claim for two days', why: 'You waited for the second knee, and it belonged to another day.', text: 'The claim says September 1, and the left knee got its shot on September 22. Sandpiper asks which day is right. Both are, and so it takes two claims.', clue: 'The note of September 1 gives a new date for the left knee. A claim is for what was done on its day.' },
            call: { day: 'Wednesday', title: '"Could you send us the note?"', why: 'You argued before you had read what was done.', text: 'You take it out for them, and you read it on the phone. "Left knee: not today." It is quiet for a moment. They are very polite about it.', mixed: true },
            none: { day: 'Wednesday', title: 'The second line is still open', why: 'Nobody has looked at it.', text: 'It blinks on the screen. "Any reason?" asks Inga. You say that there probably is one.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['mbleft', 'mbknees'], ask: 'mbboth.right', out: 'one' },
        },
      },
    },
    {
      day: 'Wednesday', date: 'September 16', minutes: 75,
      opens: 'Dr. Ikeda signs letters until **4:00**.',
      shelf: ['mbprices'],
      calls: [
        { after: 1, minutes: 8, text: 'A child in the waiting room has put a sticker on everybody. You are a giraffe. It won\'t come off the phone.' },
        { after: 2, minutes: 9, text: 'The phone. Somebody wants to pay a bill from 1998. They have found it in a coat.' },
      ],
      tasks: {
        mbappeal: {
          title: 'A letter that has to win',
          brief: 'Sandpiper doesn\'t want to pay for Chipo Kiplagat\'s brace. Dr. Ikeda will sign what you write.',
          byHand: 24, main: 'mbbrace', folder: ['mbbrace', 'mbchip'], plus: ['mbchip'], needs: ['mbbrace', 'mbchip'],
          asks: [{ id: 'mbappeal.win', text: 'Write an answer that gets this paid. Not more than one page.' }, { id: 'mbappeal.only', text: 'Write an answer to this letter. Use only what is in the chart.' }],
          choices: [
            { id: 'six', label: (c) => `${c.has('mbchip') ? 'Change it to' : 'Write'} "at least six weeks, from May 12," and give it to Dr. Ikeda`, min: 3, sent: 'Wrote "at least six weeks"' },
            { id: 'when', label: 'Phone Chipo Kiplagat about the dates, and have Dr. Ikeda add them to the chart before the letter goes out', min: 8, sent: 'Asked for the dates, and then wrote' },
            { id: 'send', label: 'Give it to Dr. Ikeda as it is', labelByHand: 'Write what the chart says, and give it to Dr. Ikeda', min: 1, sent: 'Gave Dr. Ikeda the letter as it was' },
            { id: 'pay', label: 'Write to Chipo Kiplagat that the brace costs $480, and why', min: 4, hand: -12, sent: 'Billed the patient for the brace' },
          ],
          comes: {
            when: { day: 'Later', title: 'A calendar with 52 crosses', why: 'You asked for what was missing, and you didn\'t fill it in yourself.', text: 'It hangs next to the oven in the bakery. One cross for each day with exercises, from May 12 to July 6. Dr. Ikeda adds the dates to the chart, with the day of writing. Sandpiper pays, and Chipo Kiplagat walks down the stairs again.' },
            six: { day: 'Later', title: '"Where does it say six weeks?"', why: 'It was a guess, and Dr. Ikeda had signed it.', text: 'Sandpiper wants to see that page of the chart, and there is none. Dr. Ikeda doesn\'t like to be asked that. The real dates were good enough: May 12 to July 6.', clue: 'The chart says that they have done the exercises. It doesn\'t say for how long, and Sandpiper had asked for that.' },
            send: (c) => (c.hand
              ? { day: 'Later', title: 'The same no, a second time', why: 'Sandpiper had asked from when to when, and your letter didn\'t say it.', text: '"We still don\'t see six weeks." You phone Chipo Kiplagat now. They have a calendar with a cross for each day. The third letter is the one that works.', clue: 'Sandpiper\'s letter says, "We need to see from when to when." The chart has no dates for the exercises at home.' }
              : c.has('mbchip')
              ? { day: 'Later', title: 'Fifteen weeks that were eight', why: 'The chart has two visits. Polly made a first and a last day of exercises out of them.', text: 'Sandpiper has asked Chipo Kiplagat. They had stopped on July 6. Eight weeks would have been enough, but the letter said fifteen, and Dr. Ikeda had signed it. "Who counted this?" asks Dr. Ikeda.', clue: `The chart says that they have done the exercises, and not for how long. Polly's own notes say: "${c.key.startsWith('mbappeal.win') ? 'Check the August 25 note.' : 'A possible weak spot'}"` }
              : { day: 'Thursday', title: 'Dr. Ikeda finds empty brackets', why: 'Polly had left the dates open, and so did you.', text: '"From when to when? I can\'t sign a gap." So you phone Chipo Kiplagat after all. They have a calendar with a cross for each day. The letter goes out a week later than it could have.', mixed: true }),
            pay: { day: 'Later', title: 'Chipo Kiplagat sends the brace back', why: 'You gave up on a letter that could have worked.', text: '"Then I don\'t want it. I will hold on to the wall." They had done the exercises for eight weeks, and there is a calendar that shows it. Nobody had asked.', clue: 'Sandpiper gave us 180 days to write again. It only wanted to know from when to when.' },
            none: { day: 'Thursday', title: 'Dr. Ikeda had a pen ready', why: 'There was no letter to sign.', text: 'They waited until ten past four, and signed a birthday card instead. It was the wrong birthday card.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['mbbrace', 'mbchip'], ask: 'mbappeal.only', out: 'when' },
        },
        mbtwice: {
          title: 'The same money twice?',
          brief: 'The computer says that Ferhat Tekin has paid $140 two times. By our own rule, money that is too much goes back within 30 days.',
          byHand: 10, main: 'mbtekin', needs: ['mbtekin'],
          asks: [{ id: 'mbtwice.back', text: 'Do we have to send $140 back?' }, { id: 'mbtwice.what', text: 'Has somebody paid twice here? What should I do with the check?' }],
          choices: [
            { id: 'selin', label: 'Put it on Selin Tekin\'s bill, and write that on the next receipt', min: 2, sent: 'Put the check on Selin Tekin\'s bill' },
            { id: 'back', label: 'Send the $140 back to Ferhat Tekin today', min: 4, sent: 'Sent $140 back to Ferhat Tekin' },
            { id: 'keep', label: 'Leave it on Ferhat Tekin\'s account, for the next visit', min: 1, sent: 'Left $140 on the wrong account' },
            { id: 'phone', label: 'Phone each of the three Tekins, and ask who has paid for what', min: 11, sent: 'Phoned all three Tekins' },
          ],
          comes: {
            selin: { day: 'Later', title: 'Three Tekins, and no questions', why: 'You read the one word on the check.', text: 'Selin\'s bill is paid. Ferhat had paid for both of them, one by card and one by check, because the card was in the other coat. Deniz\'s bill comes next, and that will be a third color of pen.' },
            back: { day: 'Later', title: 'A check comes, and a check goes', why: 'It wasn\'t too much. It was for the other bill.', text: 'Ferhat Tekin sends it back to you, with the word "wrist" underlined twice. Selin has had a reminder in the meantime, and wasn\'t happy about it.', clue: 'The check said "wrist." Ferhat had come with a knee, and Selin\'s $140 for a wrist was open.' },
            keep: { day: 'Later', title: 'Selin Tekin gets a reminder', why: 'The money was there, on the wrong account.', text: '"My father has paid that." So they had. You find the $140 on Ferhat\'s account, where it has been waiting for a next visit. Ferhat\'s knee is fine.', clue: 'The check said "wrist," and Selin Tekin had an open bill for a wrist, also $140.' },
            phone: { day: 'Thursday', title: 'Deniz Tekin knows nothing about it', why: 'The answer was on the check, and you asked three people.', text: 'Deniz asks Selin, and Selin asks Ferhat. Ferhat says, "It is on the check." So it is. It took all of you an evening.', mixed: true },
            none: { day: 'Thursday', title: 'The computer asks again', why: 'The check is still on the wrong account.', text: '"$140 too much," in red. There is a button that says "Ignore." Inga has asked you never to press it.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['mbtekin'], ask: 'mbtwice.what', out: 'selin' },
        },
        mbprice: {
          title: '"What will it cost, all of it?"',
          brief: 'Shirin Ostberg gets the price in writing today. Extension 12 just told you what is usual for a wrist after a fall: 45 minutes, an X-ray and a splint.',
          byHand: 18, main: 'mbbike', plus: ['mbprices'], needs: ['mbbike', 'mbprices'],
          asks: [{ id: 'mbprice.cost', text: 'Answer this email, and say what it will cost.' }, { id: 'mbprice.list', text: 'Answer this email, with a list of what it will cost and the total.' }],
          choices: [
            { id: 'send', label: (c) => (c.has('mbprices') ? 'Send it, with the $310' : 'Put in $315 for the visit and the X-ray, and say that a splint would be extra'), labelByHand: 'Write $315 for the visit and the X-ray, and say that a splint would be extra', min: 2, sent: 'Sent a price that was too low' },
            { id: 'high', label: 'Write "up to $505, in case it needs a cast," and send it', min: 3, sent: 'Wrote "up to $505"' },
            { id: 'later', label: 'Write that nobody can know it before Dr. Ikeda has seen the wrist', min: 2, hand: -12, sent: 'Wrote that nobody can know it yet' },
            { id: 'usual', label: 'Put in 45 minutes, an X-ray and a splint, and send it with $375', min: 4, sent: 'Sent the price for what is usual' },
          ],
          comes: {
            usual: { day: 'Later', title: 'The bill is the price', why: 'You knew what is usual here, and you put it in.', text: 'It was 45 minutes, an X-ray and a splint, and it was $375. Shirin Ostberg had a week to find the other $125, and sold an old helmet.' },
            send: (c) => (c.has('mbprices')
              ? { day: 'Later', title: 'Sixty-five dollars at the front desk', why: 'Polly had assumed 30 minutes, and you knew that it would be 45.', text: 'The bill is $375, and not $310. Shirin Ostberg stands at the front desk, and counts. "I asked what it would cost, all of it."', clue: 'Extension 12 had told you 45 minutes. Polly wrote above the email that its 30 minutes were assumed.' }
              : { day: 'Later', title: 'Sixty dollars for a splint', why: 'The splint was nearly certain, and it wasn\'t in the price.', text: 'The bill is $375, and not $315. Shirin Ostberg stands at the front desk, and counts. "I asked what it would cost, all of it."', clue: 'The price has to cover everything that we expect to do. Extension 12 had told you that a splint is usual.' }),
            high: { day: 'Thursday', title: 'Shirin Ostberg cancels', why: 'It was safe for you, and it scared somebody away.', text: '"I don\'t have $505." You phone, and explain that it is nearly always $375. They come after all, but only because you phoned.', clue: 'Extension 12 had told you that a splint is usual, and not a cast. Shirin Ostberg had written that there was $250.' },
            later: { day: 'Thursday', title: 'Inga writes down the price', why: 'They had asked for a price, and by law they get one.', text: 'Without insurance, people get it in writing within one working day after they have booked. You had everything for it. It takes Inga four minutes, and Inga tells you that.', clue: 'The card on the shelf says: booked three to nine working days ahead, within one working day, in writing.' },
            none: { day: 'Thursday', title: 'Shirin Ostberg asks again', why: 'There was no answer, and the working day was over.', text: '"Should I come or not?" The wrist has turned green on one side. They have sent a picture.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['mbbike', 'mbprices'], ask: 'mbprice.list', out: 'usual' },
        },
        mbwork: {
          title: 'The small letters at the bottom',
          brief: 'Rutger Yoon is still here, in the waiting room, with a bag of ice on the elbow.',
          byHand: 9, quick: true, main: 'mbladder', needs: ['mbladder'],
          asks: [{ id: 'mbwork.who', text: 'Which insurance do we bill for this?' }, { id: 'mbwork.say', text: 'Write a short text to the patient about this.' }],
          choices: [
            { id: 'own', label: 'Send the claim to Tallgrass, as the patient wishes', min: 2, hand: -6, sent: 'Billed the patient\'s own insurance' },
            { id: 'boss', label: 'Phone the warehouse, and ask for the number of the claim', min: 6, hand: -3, sent: 'Phoned the warehouse' },
            { id: 'sit', label: 'Go over, sit down next to Rutger Yoon, and talk about it', min: 9, sent: 'Talked with Rutger Yoon' },
            { id: 'note', label: 'Send Rutger Yoon a text that says which insurance has to pay, and why', min: 2, hand: 0, sent: 'Explained it in a text' },
          ],
          comes: {
            sit: { day: 'Friday', title: 'The warehouse buys a new ladder', why: 'You asked what they were afraid of.', text: '"I have only worked there for three weeks." You told them that nobody may be punished for it. They phoned their boss from your chair. The boss had been looking for the form since Monday.' },
            own: { day: 'Later', title: 'Tallgrass has a question', why: 'It happened at work, and the claim didn\'t say so.', text: '"Did this happen at work?" Rutger Yoon doesn\'t know what to write. In the end, the employer\'s insurance pays, two months later. Until then, the bill lay on Rutger\'s kitchen table.', clue: 'The back of the form says that a patient\'s own insurance doesn\'t pay when somebody was hurt at work.' },
            boss: { day: 'Thursday', title: '"You have phoned my boss"', why: 'They had asked for one thing, and you went around them.', text: 'The boss was friendly. Rutger Yoon wasn\'t. "I would have told them myself. I only needed a day." You have the number now, and a patient who doesn\'t look at you.', clue: 'Rutger Yoon was in the waiting room, and had written that they were worried about work.' },
            note: { day: 'Thursday', title: 'Rutger Yoon hasn\'t answered', why: 'All of it was right, and it was the wrong way to say it.', text: 'They had read the text in the parking lot, and drove home. Today you phone, and it takes ten minutes. They are afraid for the job, and a text from a stranger hadn\'t changed that.', mixed: true },
            none: { day: 'Thursday', title: 'A wet chair in the waiting room', why: 'Nobody had talked to Rutger Yoon.', text: 'They went home when the ice was gone. The claim has no insurer, and the form is on your desk.', clue: leftOnDesk('Wednesday') },
          },
          best: { hand: true, out: 'sit' },
        },
      },
    },
    {
      day: 'Thursday', date: 'September 17', minutes: 75,
      opens: 'Dr. Pohl is **away until Monday**.',
      shelf: ['mbnews', 'mbwho'],
      calls: [
        { after: 1, minutes: 9, text: 'The phone. A patient has put the bill through the washing machine, and reads you what is left: "Dear," and "sincerely."' },
        { after: 3, minutes: 9, text: 'Two people in the hallway compare their new hips. They would like you to say which one walks better.' },
      ],
      tasks: {
        mbmany: {
          title: 'Nine times the same answer',
          brief: 'Nine more came back, all for visits in September. Inga wants them settled today, and doesn\'t want to see a tenth one.',
          byHand: 25, main: 'mbnine', plus: ['mbnews'], needs: ['mbnine', 'mbnews'],
          asks: [{ id: 'mbmany.nine', text: 'How do we get the nine from Sandpiper paid?' }, { id: 'mbmany.which', text: 'Which of the nine from Sandpiper can we send again with 25, and which not?' }],
          choices: [
            { id: 'nine', label: 'Put 25 on all nine, and on every visit with a shot from now on', min: 7, sent: 'Sent all nine again with 25' },
            { id: 'cause', label: 'Send Benitez, Mahlangu and Silvestri again, close the other six, and find out why we billed those visits', min: 11, sent: 'Settled the nine, and looked for the reason' },
            { id: 'three', label: 'Send Benitez, Mahlangu and Silvestri again with 25, and take the visit off the other six', min: 7, sent: 'Sent three again, and closed six' },
            { id: 'four', label: 'Send Benitez, Mahlangu, Silvestri and Ueda again with 25, and tell Inga that Sandpiper is the reason', min: 8, sent: 'Sent four again, and closed five' },
          ],
          comes: {
            cause: { day: 'Later', title: 'It was a small, gray button', why: 'You settled the nine, and you found out where they came from.', text: 'It adds a visit to every shot, and nobody had seen it. Inga has it taken out, and pays back what other insurers had paid because of it. Sandpiper pays for the three, and there is no tenth one.' },
            three: { day: 'Later', title: 'Number ten, eleven and twelve', why: 'You were right about all nine, and nobody had asked where they came from.', text: 'They come on Monday. Inga looks for the reason now, and finds a button that adds a visit to every shot. "I didn\'t want to see a tenth one," says Inga. There are 14 by then.', mixed: true },
            nine: { day: 'Later', title: 'Sandpiper asks for 40 notes', why: '25 says that there was a second problem, and in six of the nine there was none.', text: 'They have read the first nine, and now they want to see the whole summer. Until then, they pay nothing for shots. You and Inga copy notes for three evenings.', clue: 'The list said it: a planned shot, and nothing else. By the news on the shelf, that is no visit of its own.' },
            four: { day: 'Later', title: 'Ueda comes back once more', why: 'In Ueda\'s note, the look at the knee led to the shot. And the reason wasn\'t Sandpiper.', text: '"Part of the shot," writes Sandpiper. There are five new ones in the same mail. Inga finds a button in our own computer that adds a visit to every shot.', clue: 'The news on the shelf: the look and the talk that lead to the shot are part of it. And six of the nine notes had no visit.' },
            none: { day: 'Friday', title: 'Nine has become ten', why: 'Nobody has done anything about them.', text: 'Another one came this morning. Inga puts it on the pile, and makes the edges straight.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['mbnine', 'mbnews'], ask: 'mbmany.which', out: 'cause' },
        },
        mbsign: {
          title: 'One signature is missing',
          brief: 'It is the largest claim of the day. Inga would like to see it go out this week.',
          byHand: 8, main: 'mbpohl', needs: ['mbpohl'],
          asks: [{ id: 'mbsign.go', text: 'Can this claim go out today?' }, { id: 'mbsign.pohl', text: 'Write a short answer to Dr. Pohl.' }],
          choices: [
            { id: 'go', label: 'Send it today, and have Dr. Pohl sign the note on Monday', min: 1, sent: 'Sent the claim before the note was signed' },
            { id: 'ikeda', label: 'Ask Dr. Ikeda to read the note and sign it', min: 6, sent: 'Asked Dr. Ikeda to sign' },
            { id: 'yellow', label: 'Sign it in Dr. Pohl\'s name, as they asked you to', min: 2, sent: 'Signed in Dr. Pohl\'s name' },
            { id: 'monday', label: 'Leave it until Monday, and tell Inga', min: 1, sent: 'Left the claim until Monday' },
          ],
          comes: {
            monday: { day: 'Later', title: 'Dr. Pohl signs on Monday at 8:02', why: 'There were weeks of time, and the right person was four days away.', text: 'They sign with that day\'s date, and then five others, because there is a coffee. The claim goes out on the same day, at 4:00. The yellow paper is gone, and there is a new password. Nobody knows it, and that is the idea.' },
            go: { day: 'Later', title: 'Sandpiper wants to see the note', why: 'You sent a claim for a note that wasn\'t finished.', text: 'They looked at it on Friday, as they do with large ones. It had no signature. Now they want a letter from Dr. Pohl, and the $1,240 comes in November.', clue: 'The rule was right there: no claim goes out before the note is signed. And it had time until December 9.' },
            ikeda: { day: 'Friday', title: 'Dr. Ikeda gives it back', why: 'They hadn\'t been in the room.', text: '"I can\'t sign for an arm that I haven\'t seen." They read it all the same, and found it very good. It waits until Monday now.', mixed: true },
            yellow: { day: 'Later', title: 'Who was here on Thursday?', why: 'You signed something that only Dr. Pohl may sign.', text: 'The computer says that Dr. Pohl did. Dr. Pohl was on a ferry. Inga takes the yellow paper away, and then asks both of you to sit down.', clue: 'Our rule was on the same page: the doctor who did the work signs it.' },
            none: { day: 'Friday', title: 'Inga asks about the $1,240', why: 'Nobody had said why it was still here.', text: 'You say that it waits for a signature. "I could have known that yesterday," says Inga.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['mbpohl'], ask: 'mbsign.go', out: 'monday' },
        },
        mbcoll: {
          title: 'Who goes to the collection agency?',
          brief: 'Inga sends the names at 4:00. This morning you opened a letter from Farrugia. It was our help form, filled in.',
          byHand: 14, main: 'mbagency', plus: ['mbwho'], needs: ['mbagency', 'mbwho'],
          asks: [{ id: 'mbcoll.who', text: 'Who goes to the collection agency?' }, { id: 'mbcoll.why', text: 'Who goes to the collection agency, and who doesn\'t? One reason for each.' }],
          choices: [
            { id: 'four', label: 'Farrugia, Kaur, Rahman and Wojcik', min: 2, sent: 'Gave four names to the agency' },
            { id: 'five', label: 'Farrugia, Kaur, Rahman, Vargas and Wojcik', min: 2, sent: 'Gave five names to the agency' },
            { id: 'three', label: 'Kaur, Rahman and Wojcik', min: 2, sent: 'Gave three names to the agency' },
            { id: 'nobody', label: 'Nobody this month. Write a fourth letter to all ten', min: 12, sent: 'Wrote a fourth letter to all ten' },
          ],
          comes: {
            three: { day: 'Later', title: 'Farrugia pays $20 a month', why: 'Your list was newer than the one from Friday.', text: 'Inga has read the help form, and said yes on the same day. "I opened your letters only last week," writes Farrugia. "I was with my mother." The agency phones three people, and two of them pay.' },
            four: { day: 'Friday', title: 'The agency has phoned Farrugia', why: 'The list was from Friday, and the help form came today.', text: 'At ten past eight in the morning. Farrugia had waited for a call from us, and not from them. Inga takes the name back. That needs four calls and an apology.', clue: 'By the rule on the shelf, nobody goes there who has asked for help with the bill. The form had been in your mail that morning.' },
            five: { day: 'Friday', title: 'Two wrong calls in one morning', why: 'One had asked for help, and one owed less than $100.', text: 'Farrugia had sent us a help form. Vargas pays the $85 within the hour, and asks why nobody here had just phoned. Inga takes both names back. It needs seven calls.', clue: 'The rule on the shelf: not below $100, and nobody who has asked for help with the bill.' },
            nobody: { day: 'Later', title: 'Ten letters, and one from a lawyer', why: 'You wanted to be kind, and one of them mustn\'t get a letter at all.', text: '"My client is bankrupt. Please stop writing." Lindo\'s lawyer had told us that in July. The others don\'t answer the fourth letter, either.', clue: 'The rule on the shelf: after a bankruptcy, we stop writing as well.' },
            none: { day: 'Friday', title: 'Inga makes the list alone', why: 'There were no names at 4:00.', text: 'Inga does it from memory, and it is a good memory. But it takes the evening, and the soup gets cold.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['mbagency', 'mbwho'], ask: 'mbcoll.who', out: 'three' },
        },
        mbchart: {
          title: 'How much of the chart?',
          brief: 'Tallgrass pays when it has seen the papers. You put the pages in the fax yourself.',
          byHand: 10, main: 'mbasks', folder: ['mbasks', 'mbindex'], plus: ['mbindex'], needs: ['mbasks', 'mbindex'],
          asks: [{ id: 'mbchart.which', text: 'Which pages do we send?' }, { id: 'mbchart.help', text: 'Which pages help us to get this paid?' }],
          choices: [
            { id: 'whole', label: 'Fax the whole chart, 1 to 9, so that nobody has to ask twice', min: 1, hand: -7, sent: 'Faxed the whole chart' },
            { id: 'six', label: 'Fax 1, 2, 3 and 6, for this shoulder since February', min: 2, sent: 'Faxed four pages' },
            { id: 'two', label: 'Fax 1 and 2, for the day of the shot', min: 1, hand: -4, sent: 'Faxed two pages' },
            { id: 'eight', label: 'Fax 1, 2, 3, 6 and 8, everything about this shoulder', min: 2, sent: 'Faxed five pages' },
          ],
          comes: {
            six: { day: 'Later', title: 'Tallgrass pays after nine days', why: 'They got what they had asked for, and nothing else.', text: 'Oksana Villanueva never hears about any of this, and that is how it should be. The shoulder is quiet now. They have started to swim again.' },
            whole: { day: 'Later', title: 'Oksana Villanueva has a question', why: 'You sent things that nobody had asked for.', text: '"Why does Tallgrass have the letter from my psychologist?" There is no good answer. Inga writes it all down, and both of you sign it. It has nothing to do with a shoulder.', clue: 'The chart said it in its first line: an insurer gets the pages that it asks for and needs, and no others.' },
            two: { day: 'Later', title: 'Tallgrass asks for the rest', why: 'You sent the day of the shot, and nothing from the months before.', text: '"What was tried first?" That was pages 3 and 6. You fax them now, and the money comes three weeks later.', clue: 'The letter asked for two things: that day, and what was done for this shoulder in the six months before.' },
            eight: { day: 'Later', title: 'One page too old', why: 'It was about the right shoulder, but from nine months before.', text: 'Tallgrass pays. It also sends page 8 back, with a polite stamp on it: "Not requested." Inga puts the stamp on the whiteboard.', mixed: true },
            none: { day: 'Friday', title: 'Tallgrass is waiting', why: 'The fax never went out.', text: 'They have sent the same letter again, in bold.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['mbasks', 'mbindex'], ask: 'mbchart.which', out: 'six' },
        },
      },
    },
    {
      day: 'Friday', date: 'September 18', minutes: 75,
      opens: 'Sandpiper\'s phone for approvals closes at **3:30**. Next week, Kwabena sits here, and you are on vacation.',
      shelf: ['mbforty'],
      calls: [
        { after: 1, minutes: 7, text: 'The skeleton in room 2 has both hands again. Somebody has put your vacation form in one of them.' },
        { after: 2, minutes: 8, text: 'The phone. The cat from Heron Point Animal Hospital is better, and its owner thought that you would like to know.' },
      ],
      tasks: {
        mbauth: {
          title: 'Is the operation approved?',
          brief: "Delroy Quaye's knee is next. They have asked for two weeks without the bus. Sandpiper's phone for approvals closes at 3:30.",
          byHand: 9, main: 'mbok', folder: ['mbok', 'mbplan'], plus: ['mbplan'], needs: ['mbok', 'mbplan'],
          asks: [{ id: 'mbauth.ok', text: 'Is everything approved for this operation?' }, { id: 'mbauth.each', text: 'Compare the approval with our plan, point by point.' }],
          choices: [
            { id: 'fine', label: 'Write the approval number on the plan. There is nothing else to do', min: 1, sent: 'Wrote the approval number on the plan' },
            { id: 'after', label: 'Make a note, and ask for a new approval together with the bill', min: 2, sent: 'Left the approval for after the operation' },
            { id: 'phone', label: 'Phone Sandpiper now', min: RING, if: open, sent: 'Phoned Sandpiper about the new day' },
            { id: 'monday', label: (c) => `${open(c) ? '' : 'Sandpiper\'s phone is closed by now. '}Leave Kwabena a note to phone Sandpiper on Monday`, min: 2, sent: 'Left the call for Monday' },
          ],
          comes: {
            phone: { day: 'Later', title: 'Delroy Quaye is back on the bus', why: 'You saw one day too many, while there was still somebody to phone.', text: 'Sandpiper had needed four minutes: "Good until October 31 now." Zhao\'s approval had been good until October all along. On the first morning back, there was a sign in the window of the bus. All of the second row had signed it.' },
            fine: { day: 'Later', title: '$6,900, and no approval', why: 'The number was right, and it was good until the day before.', text: 'The knee is fine. But Sandpiper pays nothing for September 22. It takes Inga five weeks and three letters, and Delroy Quaye asks each time if that is a bill.', clue: 'The approval was good until September 21, and the operation had moved to September 22.' },
            after: { day: 'Later', title: '"Before the operation," writes Sandpiper', why: 'You had seen it, and you asked too late.', text: 'They don\'t approve what has already happened. Inga writes three letters, and in the end they pay half of it. Delroy Quaye pays nothing, and that was the hard part of the letters.', clue: 'The approval says, "Phone us before the operation."' },
            monday: { day: 'Later', title: 'The bus driver waits two more days', why: 'They answer within one working day, and that was one too many.', text: 'The answer came on Tuesday at noon. The operation was to be at eight. Delroy Quaye hadn\'t eaten since the evening, and goes home again. Now it is Thursday.', clue: 'Sandpiper\'s paper says that they answer within one working day. Their phone was open until 3:30 on Friday.' },
            none: { day: 'Later', title: 'Nobody had looked at the approval', why: 'It had run out on the day before the operation.', text: 'The knee is fine, and the bill isn\'t. Inga is still writing letters in November. Delroy Quaye sends a bus made of cardboard.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['mbok', 'mbplan'], ask: 'mbauth.ok', out: 'phone' },
        },
        mbcopay: {
          title: '"Just let me off the copay"',
          brief: 'Clement Winslow stands at your window. They come every week, and it is $40 each time. Dr. Ikeda has told them, "Don\'t worry about it."',
          byHand: 7, quick: true, main: 'mbforty', needs: ['mbforty'],
          asks: [{ id: 'mbcopay.say', text: 'A patient asks me to let them off the copay. What do I say?' }, { id: 'mbcopay.can', text: 'May we let a patient off the copay when the doctor says so?' }],
          choices: [
            { id: 'once', label: 'Let it go, just for today', min: 1, hand: -6, sent: 'Let the copay go for one day' },
            { id: 'rule', label: 'Read them the card, and ask for the $40', min: 2, hand: -4, sent: 'Read them the rule' },
            { id: 'ask', label: 'Ask how things are, and listen', min: 7, sent: 'Asked how things are, and had the form ready' },
            { id: 'bill', label: 'Say that they will get a bill, so that nobody has to talk about it here', min: 1, hand: -4, sent: 'Sent a bill for the copay' },
          ],
          comes: {
            ask: { day: 'Later', title: 'One page, filled in with your pen', why: 'You asked what was behind it, and there is a way for that.', text: 'The store had cut their hours in half. You gave them the help form, and Inga said yes until December. Clement Winslow comes every week, and the back gets straight again. Dr. Ikeda says "Ask at the window" now.' },
            once: { day: 'Later', title: 'Three people ask for the same', why: 'They talk in the waiting room.', text: '"You did it for Clement." Inga has to explain it to all three, and to Dr. Ikeda. And Clement Winslow still can\'t pay the next one. Nobody had asked about that.', clue: 'The card on the shelf says that nobody gets a visit without the copay as a favor, and that there is a help form.' },
            rule: { day: 'Later', title: 'Clement Winslow stays away', why: 'The rule was right, and it was the whole answer.', text: 'They paid the $40 in small bills, and didn\'t come back. In October, Dr. Ikeda phones to ask how the back is. It isn\'t good. Then somebody tells them about the help form.', clue: 'The last lines on the card are about people who really can\'t pay.' },
            bill: { day: 'Later', title: 'Five bills of $40', why: 'You put it off, and it grew.', text: 'In October, Clement Winslow brings all five, still closed. You fill in the help form together now. Inga says yes. "I didn\'t want to open them," they say.', mixed: true },
            none: { day: 'Later', title: 'Nobody came to the window', why: 'Clement Winslow waited, and then went home.', text: 'They had a speech ready. They will try it again next week, when you are not here.', clue: leftOnDesk('Friday') },
          },
          best: { hand: true, out: 'ask' },
        },
        mbweek: {
          title: 'Three weeks in half a minute',
          brief: 'Inga reads it to the three doctors at 4:00. Dr. Pohl listens on the phone. They have half a minute, and they can only change what they do themselves.',
          byHand: 16, main: 'mbsheet', needs: ['mbsheet'],
          asks: [{ id: 'mbweek.up', text: 'Write up these numbers for our doctors.' }, { id: 'mbweek.mean', text: 'Write up these numbers for our doctors, and say what they mean.' }],
          choices: [
            { id: 'two', label: 'Cut it to two things: the visits with the shots, and the signatures', min: 4, sent: 'Cut it to two things the doctors can do' },
            { id: 'send', label: 'Give it to Inga', labelByHand: 'Write down all the numbers in order, and give them to Inga', min: 1, sent: 'Gave Inga all the numbers' },
            { id: 'money', label: 'Cut it to the money: how much came in, and how that compares with August', min: 3, sent: 'Reported the money' },
            { id: 'names', label: 'Cut it to the signatures, with the number for each doctor', min: 3, sent: 'Read out who hasn\'t signed' },
          ],
          comes: {
            two: { day: 'Later', title: 'Dr. Sundaram asks, "Is that all?"', why: 'You left out what was true and of no use to them.', text: 'It was all. In the next two weeks, one claim comes back with 97, and not ten. Inga reads that out as well. It takes four seconds.' },
            send: (c) => (c.hand
              ? { day: 'Later', title: 'Dr. Ikeda leaves at number five', why: 'It was all correct, and it was too much for half a minute.', text: 'Inga reads faster and faster. At "average time until Tallgrass pays," somebody\'s phone rings, and they are all glad. Nobody remembers the visits with the shots.', clue: 'They had half a minute, and there were two things in it that the doctors could change.' }
              : { day: 'Later', title: 'Dr. Ikeda leaves at point two', why: 'It was all correct, and it was too much for half a minute.', text: 'Inga reads faster and faster. The doctors hear the first point, and then somebody\'s phone rings, and they are all glad. Two weeks later, one of your two problems is smaller, and the other one is the same.', mixed: true }),
            money: { day: 'Later', title: '"So everything is fine?"', why: 'The money was nearly the same, and the trouble was in the other lines.', text: 'The doctors nod, and go. Dr. Pohl signs nothing, because nobody has asked. In October, it is twelve claims that wait for a signature.', clue: 'The brief had said it: they can only change what they do themselves. That was the shots, and the signatures.' },
            names: { day: 'Later', title: 'Six, read out loud', why: 'They all signed, and Dr. Pohl was hurt.', text: 'All three sign everything by Monday. But nobody has heard about the visits with the shots. And Dr. Pohl would have liked to hear the number six without the other two.', mixed: true },
            none: { day: 'Later', title: 'Inga talks about the weather', why: 'There was nothing to read out.', text: 'The doctors agree. It has been dry.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['mbsheet'], ask: 'mbweek.up', out: 'two' },
        },
        mbnext: {
          title: 'A page for Kwabena',
          brief: 'Kwabena has never sent a claim alone. You find your old notes in the drawer.',
          byHand: 16, main: 'mbspring', needs: ['mbspring'],
          asks: [{ id: 'mbnext.page', text: 'Make one clear page from these notes, for somebody new.' }, { id: 'mbnext.same', text: 'Make one clear page from these notes, for somebody new. Leave nothing out.' }],
          choices: [
            { id: 'send', label: 'Print it, and put it on the keyboard', labelByHand: 'Write it all out neatly, and put it on the keyboard', min: 1, sent: 'Left the page as it was' },
            { id: 'ask', label: 'Add "Ask Inga if anything is unclear," and print it', min: 2, hand: false, sent: 'Told Kwabena to ask Inga' },
            { id: 'note', label: 'Add from when the days count, and Medicare\'s year, and print it', labelByHand: 'Write it out, with a new line about 97, and from when the days count', min: 4, sent: 'Added from when the days count' },
            { id: 'cards', label: 'Print it, and put copies of all our cards and rules behind it', min: 9, sent: 'Left the page, and all the rules behind it' },
          ],
          comes: {
            note: { day: 'Later', title: 'Kwabena has read the note first', why: 'You handed over what you know now, and not what you knew in April.', text: 'Kwabena counted the days from the visit, and sent the three oldest claims first. One of them had two days left. On your chair there is a card from everybody. The skeleton has signed it, too.' },
            send: (c) => (c.hand
              ? { day: 'Later', title: 'It didn\'t work every time', why: 'The page was clear, and one line in it was from April.', text: 'Kwabena has put 25 on everything that came back with 97, as it says there. Eleven claims in one week. Sandpiper asks for all eleven notes. "It is on your page," says Kwabena, and it is.', clue: 'You had seen it all week: 25 belongs only where the note shows a second problem. Your notes say "works every time."' }
              : { day: 'Later', title: 'Ninety days from the wrong day', why: 'The page said 90 days, and it didn\'t say from when.', text: 'Kwabena had counted from the day when a claim came back. So two claims waited at the bottom of the pile, and ran out there. "It only says 90 days," says Kwabena, and it does.', clue: 'Polly asked it under the page: from when do the 90 and 180 days count? Monday\'s list had the answer: from the visit.' }),
            ask: { day: 'Later', title: 'Kwabena thought that it was clear', why: 'Nobody asks about something that looks clear, and the 90 days did.', text: 'Kwabena asked Inga about stamps, twice. But they had counted the 90 days from the day when a claim came back, and two claims ran out. "I would have asked, if I had known that there was a question."', clue: 'Polly asked it under the page: from when do the 90 and 180 days count? Monday\'s list had the answer: from the visit.' },
            cards: (c) => (c.hand
              ? { day: 'Later', title: 'Twenty-two pages, one tip', why: 'The right rule was behind the page, and the wrong one was on it.', text: 'Kwabena had read the first page, as people do. It said "works every time." Sandpiper asks for eleven notes.', clue: 'Your notes from April say to put 25 on every 97. Sandpiper\'s news says when it pays for both.' }
              : { day: 'Later', title: 'It was on page fourteen', why: 'The answer was there, and it was hard to find.', text: 'Kwabena had read the first page, as people do. From when do the 90 days count? They found it on Thursday, one day before the first claim ran out. The other twenty pages are still like new.', mixed: true }),
            none: { day: 'Later', title: 'Kwabena finds your notes alone', why: 'There was no page, only the drawer.', text: 'In April you had written, "works every time." Kwabena believes you. Sandpiper asks for eleven notes.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['mbspring'], ask: 'mbnext.page', out: 'note' },
        },
      },
    },
  ],
};
