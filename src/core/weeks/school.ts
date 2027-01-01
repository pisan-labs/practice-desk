/** The school secretary's Thursday to Wednesday: who is asking, and what may they have? */
import type { Ctx, Week } from '../later';
import { leftOnDesk } from '../words';
import { SCHOOL_FILES } from './school-files';

/** Thursday begins at 1:50, and school ends at 3:00. */
const ENDS = 70;
/** Friday begins at 2:25. At 3:05, room 6 walks from the garden to the buses. */
const BUSES = 40;
const WALK = 10;
/** Monday begins at 2:45. The interpreters answer until 3:30. */
const LINE = 45;
const CALL = 11;
const school = (c: Ctx): boolean => c.now + 8 <= ENDS;
const garden = (c: Ctx): boolean => c.now + WALK <= BUSES;
const line = (c: Ctx): boolean => c.now + CALL <= LINE;

export const SCHOOL_WEEK: Week = {
  files: SCHOOL_FILES,
  days: [
    {
      day: 'Thursday', date: 'September 10', minutes: 130,
      opens: 'School ends at **3:00**. The messages to the families go out at **4:00**.',
      shelf: ['sccal', 'scboth'],
      calls: [
        { after: 1, minutes: 16, text: 'Somebody from grade 1 has lost a tooth, and then lost it again. You look under two chairs. It is in the other hand.' },
        { after: 2, minutes: 17, text: 'The phone. Somebody would like to order forty pizzas. This is an elementary school, and you say so twice.' },
        { after: 4, minutes: 18, text: 'A box arrives for the science room. It has holes in the lid, and it moves. You sign for it, and you put it down very slowly.' },
      ],
      tasks: {
        scride: {
          title: 'The uncle comes at 3:00',
          brief: 'The teacher in room 1 found this note and sent it to you. Leif thinks that the uncle will bring ice cream. School ends at 3:00.',
          byHand: 9, main: 'scnote', folder: ['scnote', 'sccard'], plus: ['sccard'], needs: ['scnote', 'sccard'],
          asks: [{ id: 'scride.may', text: 'May Leif go with the uncle today?' }, { id: 'scride.first', text: 'What do I have to do before Leif may go with the uncle?' }],
          choices: [
            { id: 'note', label: 'Phone 555-0143, and ask if the note is right', min: 8, hand: 0, if: school, sent: 'Phoned the number on the note' },
            { id: 'uncle', label: 'Let Leif go when the uncle shows an ID. Soren Vestby is on our card', min: 2, hand: -5, sent: 'Let Leif go with the uncle' },
            { id: 'bus', label: 'Put Leif on bus 5 as on every day. A note without a name doesn\'t count', min: 1, hand: -6, if: school, sent: 'Put Leif on the bus' },
            { id: 'card', label: 'Phone 555-0117, and ask Maren Nyberg', min: 8, hand: 0, if: school, sent: 'Phoned Maren Nyberg' },
            { id: 'late', label: 'It is past 3:00. Keep both of them in the office, and phone Maren Nyberg now', min: 10, if: (c) => !school(c), sent: 'Phoned Maren Nyberg after 3:00' },
          ],
          comes: {
            card: { day: 'Friday', title: 'Leif has drawn an ice cream', why: 'You asked a parent, on a number that you knew.', text: 'Maren Nyberg had written the note in the car. "My phone was empty, so I gave you a colleague\'s number." The uncle showed an ID, and the ice cream was green. In the drawing, it is taller than the uncle.' },
            note: { day: 'Friday', title: '"I only work with Maren"', why: 'You phoned a number that nobody here knew.', text: 'A colleague had answered: "The uncle? I think so, yes." So Leif went. It was all right this time. Maren Nyberg wonders why we took a colleague\'s word for it. "You have my number, don\'t you?"', clue: 'The card says to phone the number on the card. The one in the note was a different one.' },
            uncle: { day: 'Friday', title: 'Bernadette asks who wrote the note', why: 'The uncle was the right person. Nobody had asked if today was the right day.', text: 'You don\'t know who wrote it. It was Maren Nyberg, in a hurry, and all went well. "And if Leif had written it?" asks Bernadette. Leif is six, and would do a lot for ice cream.', clue: 'By the back of the card, a change for today is signed by a parent, or we have heard it on the phone. The note had no name.' },
            bus: { day: 'Friday', title: 'Bus 5 comes back with Leif', why: 'You had a doubt, and you didn\'t ask anybody.', text: 'Nobody was at the bus stop, so the driver brought Leif back to school at 3:50. The uncle had waited at the front door since 3:00. The ice cream was soup by then.', clue: 'The card had a phone number for Maren Nyberg. One call would have settled it.' },
            late: { day: 'Friday', title: 'Two people on a small bench', why: 'You asked the right person, and you asked late.', text: 'Leif and the uncle sat in your office until Maren Nyberg picked up the phone. "Yes, of course." They had eaten the ice cream already, and there is a green spot on the bench.', mixed: true },
            none: { day: 'Friday', title: 'Room 1 asked three times', why: 'Nobody had decided if Leif could go.', text: 'At ten past three, the teacher phoned Maren Nyberg from the hallway. Leif was the last child in the building, with the uncle on the other side of the glass.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['scnote', 'sccard'], ask: 'scride.may', out: 'card' },
        },
        scaway: {
          title: 'Seven empty chairs',
          brief: 'The teachers have counted again after lunch, and have sent you this list.',
          byHand: 15, main: 'scafter', folder: ['scafter', 'scbook'], plus: ['scbook'], needs: ['scafter', 'scbook'],
          asks: [{ id: 'scaway.call', text: 'Which families do I have to call now?' }, { id: 'scaway.first', text: 'Who is missing here, and what do I do first?' }],
          choices: [
            { id: 'two', label: 'Phone the families of Dilan and Silvan again. They still haven\'t answered', min: 6, sent: 'Phoned Dilan\'s and Silvan\'s families' },
            { id: 'look', label: 'Ask in room 11, and then look for Zuri in the building', min: 11, sent: 'Looked for Zuri in the building' },
            { id: 'home', label: 'Phone Zuri\'s family, and ask if somebody has picked Zuri up', min: 4, sent: 'Phoned Zuri\'s family' },
            { id: 'all', label: 'Phone all the families that haven\'t sent word, one after the other', min: 18, sent: 'Phoned all the families without word' },
          ],
          comes: {
            look: { day: 'Friday', title: 'Zuri was reading about whales', why: 'You saw which empty chair was different from the others.', text: 'Zuri sat behind the last shelf in the library. Winnie, who works there, had asked Zuri to help with the returns, and had told nobody. Winnie writes a note now. After that, you reached Dilan\'s and Silvan\'s families. Both children have a cough.' },
            home: { day: 'Friday', title: 'Two parents in the parking lot', why: 'You asked the family before you had asked the school.', text: 'Both had left work at once, and both were very pale. Zuri came out of the library with a book about whales, and got four hugs. The parents would like to know how this could happen.', clue: 'Zuri had been here in the morning, and wasn\'t in the sign-out book. The first page of the book says to look in the building first.' },
            two: { day: 'Friday', title: 'Room 11 found Zuri without you', why: 'Two children had been away all day. One had been here, and that was the one to look for.', text: 'At 2:15, the teacher walked through the building alone, and found Zuri in the library. "Did nobody in the office see this?" Dilan and Silvan both have a cough.', clue: 'Zuri was here in the morning, wasn\'t in class after lunch, and wasn\'t in the sign-out book.' },
            all: { day: 'Friday', title: 'Bastien is at the eye doctor', why: 'Bastien and Liv were in the sign-out book, and Zuri was in the library.', text: 'Bastien\'s family knew where Bastien was. Zuri\'s family didn\'t, and drove here. You got to the library a quarter of an hour late. Zuri was there, and wanted to finish the chapter.', clue: 'The sign-out book has two of them. And its first page says to look in the building first.' },
            none: { day: 'Friday', title: 'The teacher in room 11 looked alone', why: 'The list lay on your desk, and nobody had read it.', text: 'Zuri was in the library. The teacher found that out at 2:40, after the gym, the garden and both restrooms.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['scafter', 'scbook'], ask: 'scaway.first', out: 'look' },
        },
        scweb: {
          title: 'A letter that nobody will finish',
          brief: 'It goes out at 4:00 as a text message. Most families read it at night, on a phone, with one thumb.',
          byHand: 14, main: 'scletter', plus: ['sccal'], needs: ['scletter', 'sccal'],
          asks: [{ id: 'scweb.short', text: 'Make this shorter.' }, { id: 'scweb.text', text: 'Make this a short text message. What do families have to do?' }],
          choices: [
            { id: 'wed', label: 'Send the short message, for Wednesday, and leave out the date', min: 2, sent: 'Sent it for "Wednesday," with no date' },
            { id: 'letter', label: 'Correct the day, and send Bernadette\'s whole letter. It is warmer', min: 3, hand: -11, sent: 'Sent the whole letter' },
            { id: 'six', label: 'Send the short message: Wednesday, September 16, and word by Monday, September 14', min: 1, sent: 'Sent the short message for the 16th' },
            { id: 'seven', label: 'Send the short message, for Wednesday, September 17, as Bernadette has it', min: 1, sent: 'Sent the short message for the 17th' },
          ],
          comes: {
            six: { day: 'Monday', title: '34 children for the library', why: 'It was short, and the day was right.', text: '34 families have written back by now. Winnie has put out all the beanbags. One family writes, "First school message that I have read to the end." They had read it in an elevator.' },
            seven: { day: 'Friday', title: 'Which day is it?', why: 'September 17 is a Thursday. The letter and the calendar didn\'t agree.', text: 'The phone rings from 7:30 on. Some families have taken Wednesday off, and some have taken Thursday. You send a second message, and after that you send a third one.', clue: 'The letter said, "Wednesday, September 17." On the calendar on the shelf, it is Wednesday, September 16.' },
            letter: { day: 'Monday', title: 'Many families like the pumpkins', why: 'The one thing that they had to do was in the fourth part.', text: 'Nine families write back about the picnic. Five tell us who can\'t be at home on Wednesday. You phone the others, one by one. "Oh, was that in there?" they say.', clue: 'They read it at night, with one thumb. What they have to do comes after the pumpkins, the salads and the gate.' },
            wed: { day: 'Monday', title: '"Is that next Wednesday?"', why: 'The day was right. But people read a message again days later.', text: 'Most families understood it. Twelve phoned to ask which Wednesday. Two families still aren\'t sure.', mixed: true },
            none: { day: 'Friday', title: 'No message went out', why: 'The families still know nothing about the short day.', text: 'Bernadette sends the letter from the kitchen table, as it is. Now everybody knows about the pumpkins.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['scletter', 'sccal'], ask: 'scweb.text', out: 'six' },
        },
        scfood: {
          title: 'What goes in the muffins?',
          brief: 'The kitchen bakes for everybody tomorrow morning, with eggs and milk. They want this year\'s list on their wall today.',
          byHand: 16, main: 'scfall', folder: ['scfall', 'scold'], plus: ['scold'], needs: ['scfall', 'scold'],
          asks: [{ id: 'scfood.list', text: 'Make a list for the kitchen.' }, { id: 'scfood.miss', text: 'Make a list for the kitchen. Who could be missing on it?' }],
          choices: [
            { id: 'new', label: 'Put up a list with this fall\'s five children. It is the newest that we have', min: 1, sent: 'Put up the new list' },
            { id: 'both', label: 'Put both lists together, with everybody and everything that is on either of them', min: 3, sent: 'Put both lists together' },
            { id: 'wait', label: 'Phone the three families now, and put up the list on Monday, when it is complete', min: 12, sent: 'Left the list for Monday' },
            { id: 'phone', label: 'Put up the new list with Nell Quigley on it, and phone the families with an open question', min: 14, if: (c) => c.knows('scold'), sent: 'Added Nell Quigley, and phoned the families' },
          ],
          comes: {
            phone: { day: 'Friday', title: 'Nell gets the muffin with the flag', why: 'You had seen whose card was missing, and what last year\'s list said about them.', text: '"Yes, still eggs. The card is under a magnet on our fridge," says Nell\'s family. Yael and Jasper can eat everything, and soy is fine for Remy now. The kitchen had put a small paper flag on the muffins without eggs, and now everybody wants one.' },
            new: { day: 'Friday', title: 'Nell gives the muffin back', why: 'The list had five names. Three cards hadn\'t come back, and one of them was Nell\'s.', text: 'Nell asked, "Are there eggs in this?" There were. Nothing happened, because a child of ten was more careful than our list. The kitchen would like a better one.', clue: 'Nell\'s card hasn\'t come back yet, and last year\'s list says "eggs."' },
            both: { day: 'Friday', title: 'The kitchen looks for Ilya', why: 'Nobody was missing. But half of it was from last year.', text: 'Ilya moved away in June. Dario was in room 6, and also in room 10. The kitchen has made a muffin without wheat, for nobody. Your colleague in the kitchen ate it, and says that it was fine.', mixed: true },
            wait: { day: 'Friday', title: 'The kitchen used the old list', why: 'You wanted it complete, and they needed it today.', text: 'On the old list, Kavya was still in room 3. So the muffin without eggs went there. In room 5, Kavya had an apple, and looked at twenty-four muffins.', clue: 'The brief had said that they bake tomorrow morning, and want the list today.' },
            none: { day: 'Friday', title: 'No muffins today', why: 'The kitchen had no list, so they didn\'t bake.', text: 'There were apples. 290 children have asked about the muffins, and most of them have asked you.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['scfall', 'scold'], ask: 'scfood.miss', out: 'phone' },
        },
        scdad: {
          title: 'A father asks for the report',
          brief: 'In August, Nika Zeller said on the phone, "Please don\'t send Anton anything." You wrote it on a yellow note. Our reports have the home address at the top.',
          byHand: 12, main: 'scfather', plus: ['scboth'], needs: ['scfather'],
          asks: [{ id: 'scdad.may', text: 'May Anton Belov have the report?' }, { id: 'scdad.write', text: 'Write a short answer to Anton Belov.' }],
          choices: [
            { id: 'send', label: 'Cover the home address on the June report, and send it to his email address in our folder', min: 3, sent: 'Sent Anton Belov the report, without the address' },
            { id: 'ask', label: 'Ask Nika Zeller first if it is all right', min: 4, sent: 'Asked Nika Zeller first' },
            { id: 'no', label: 'Write that there is a court paper, and that we can\'t send him anything', min: 2, sent: 'Said no, because of the court paper' },
            { id: 'quick', label: 'Send the June report right away, as it is, to his email address in our folder', min: 1, sent: 'Sent Anton Belov the report as it was' },
            { id: 'boss', label: 'Write that Bernadette decides this, and that it takes about two weeks', min: 1, sent: 'Left it for Bernadette' },
          ],
          comes: {
            send: { day: 'Later', title: 'Two questions about math', why: 'You had read what the court paper says. And you sent the report without the address.', text: 'Anton Belov writes to the teacher about fractions. Nika Zeller phones, and Bernadette explains that both parents may have a report. "And our address?" It was covered. Bernadette asks if there is a newer court paper. There isn\'t, and it is a calm talk.' },
            quick: { day: 'Monday', title: 'The address was at the top', why: 'He may have the report. But nobody had looked at what else was on it.', text: '"We had never told Anton where we live now," says Nika Zeller on the phone. Anton Belov writes that he won\'t use it, and nothing bad has happened. But it can\'t be taken back. Bernadette says sorry to Nika Zeller, twice.', clue: (c) => `Our reports have the home address at the top. It is Nika Zeller's, and he hadn't asked for it.${c.hand ? '' : ' Polly had said to look for it first, too.'}` },
            ask: { day: 'Monday', title: 'Nika Zeller says no', why: 'You asked for a yes that we didn\'t need.', text: 'And now you have a no in your hand, and a father who may have the report all the same. The report goes out without the address, after two long phone calls. "We have put Nika in the middle," says Bernadette.', clue: 'The rule on the shelf says, "One parent can\'t decide this for the other one."' },
            no: { day: 'Monday', title: 'Anton Belov has read the paper, too', why: 'The court paper is about weekends and about picking up. It isn\'t about reports.', text: 'He sends us a copy, with one friendly line: "Where does it say that?" It doesn\'t. Bernadette says sorry, and sends the report, without the address.', clue: 'The paper says nothing else about school. By the rule on the shelf, it would have to say so.' },
            boss: { day: 'Later', title: 'The report arrives in two weeks', why: 'It was the right answer, and it was on your shelf already.', text: 'Bernadette needs half a minute. "Yes, of course, and cover the address." By then, Sasha\'s class has finished with fractions.', mixed: true },
            none: { day: 'Monday', title: 'A second email from Anton Belov', why: 'The first one had got no answer.', text: '"Did my email arrive?" It is as polite as the first one, and a little shorter.', clue: leftOnDesk('Thursday') },
          },
          best: { files: ['scfather'], ask: 'scdad.may', out: 'send' },
        },
      },
    },
    {
      day: 'Friday', date: 'September 11', minutes: 95,
      opens: 'School ends at **3:00**, and the buses leave at **3:10**.',
      shelf: ['scsigns', 'scenroll'],
      calls: [
        { after: 1, minutes: 12, text: 'The box from yesterday was for room 10. There were eleven snails in it. There are ten now.' },
        { after: 3, minutes: 13, text: 'The phone. A grandparent would like to know what the children had for lunch. Then they tell you what they had.' },
      ],
      tasks: {
        scbus: {
          title: 'Bus 2, and not bus 7',
          brief: 'Cleo is seven years old, and doesn\'t know about it yet. Viktor has to hear it before room 6 goes to the buses at 3:05.',
          byHand: WALK, quick: true, main: 'scslip', needs: ['scslip'],
          asks: [{ id: 'scbus.msg', text: 'Write Viktor a short message about Cleo.' }, { id: 'scbus.who', text: 'Who has to know this now, and how do I reach them?' }],
          choices: [
            { id: 'send', label: 'Send Viktor the message on the computer', min: 1, hand: -7, sent: 'Sent Viktor a message' },
            { id: 'speaker', label: 'Say it over the loudspeaker in all rooms: "Cleo Jaramillo, bus 2 today, to the grandparents"', min: 2, hand: -8, sent: 'Said it over the loudspeaker' },
            { id: 'walk', label: 'Walk over to the garden, and tell both of them', min: WALK, if: garden, sent: 'Walked to the garden' },
            { id: 'driver', label: 'Phone the drivers of bus 2 and bus 7, and ask them to look out for Cleo', min: 6, hand: -3, sent: 'Phoned the two drivers' },
            { id: 'run', label: 'Room 6 has left the garden already. Run to the buses', min: 8, hand: -1, if: (c) => !garden(c), sent: 'Ran to the buses' },
          ],
          comes: {
            walk: { day: 'Monday', title: 'Cleo brings you a carrot', why: 'You told it to the two people who had to know, where they were.', text: 'Cleo said it back to you three times: "Bus 2. Not 7. Bus 2." The grandparents were at the bus stop. The carrot is from the garden, and it has two legs.' },
            send: { day: 'Monday', title: 'Viktor read it at 3:25', why: 'The message was clear. It was on a screen in an empty room.', text: 'Cleo was on bus 7 by then. The driver brought Cleo back to school, and the grandparents came by car. Cleo thought that it was a tour. Nobody else did.', clue: 'Your own note said it: room 6 was in the garden until 3:05. Viktor reads messages in room 6.' },
            speaker: { day: 'Monday', title: 'The garden has no loudspeaker', why: 'Everybody heard it, apart from Viktor and Cleo.', text: 'A friend told Cleo at the last minute, so it went well. The father isn\'t happy. "Now the whole school knows that nobody is at our house."', clue: 'Room 6 was in the garden. And where a child goes after school isn\'t for everybody\'s ears.' },
            driver: { day: 'Monday', title: 'Two drivers look for Cleo', why: 'It worked. But the drivers don\'t know what Cleo looks like.', text: 'The driver of bus 2 asked every child with a blue jacket. Cleo\'s was red. They left four minutes late, with Cleo on it, and with a very surprised Viktor behind them.', mixed: true },
            run: { day: 'Monday', title: 'You were faster than bus 7', why: 'You told them in person, and it was nearly too late.', text: 'Cleo had one foot on the step. You had no breath left to explain it, so you pointed. Cleo thinks that you are very good at this game.', mixed: true },
            none: { day: 'Monday', title: 'Cleo rode home to nobody', why: 'The note stayed on your desk.', text: 'The driver of bus 7 doesn\'t let a child get out when nobody is there. So Cleo came back, and sat next to you until four.', clue: leftOnDesk('Friday') },
          },
          best: { hand: true, out: 'walk' },
        },
        scnew: {
          title: 'Delmi has a backpack on already',
          brief: 'Floridalma Calmo and Delmi are at your window, with the aunt, who helps them with the English.',
          byHand: 16, main: 'scstart', plus: ['scenroll'], needs: ['scstart', 'scenroll'],
          asks: [{ id: 'scnew.miss', text: 'Which papers do I still need from this family?' }, { id: 'scnew.start', text: 'When can Delmi start, and what happens with the papers?' }],
          choices: [
            { id: 'yes', label: 'Say that Delmi starts on Monday, and ask the last school and Callum for the rest yourself', min: 14, sent: 'Said yes, and asked for the papers yourself' },
            { id: 'list', label: 'Give them a list of the five papers, and say that Delmi starts as soon as they are here', min: 2, sent: 'Sent the family home with a list' },
            { id: 'shots', label: 'Phone the old clinic for the list of shots. Delmi can start when Callum has seen it, and the rest can wait', min: 12, sent: 'Said that Delmi has to wait for the shots' },
            { id: 'number', label: 'Say that Delmi starts on Monday, and ask for the Social Security number by then', min: 3, sent: 'Said yes, and asked for the number' },
          ],
          comes: {
            yes: { day: 'Monday', title: 'Delmi is in room 9', why: 'You went by this year\'s rule, and not by the form of 2018.', text: 'The last school sent its papers on the same evening, with the shots and a class photo. The district helps with lunch and the way to school. Orla says that Delmi does sums faster than anybody can write them on the board. The backpack has a hook now.' },
            list: { day: 'Monday', title: 'Bernadette drove to the aunt', why: 'The old form said no, and the rule of this year says yes.', text: 'On Friday evening, Bernadette had seen your list. "Who has sent them home?" The family thought that they weren\'t allowed to come back. Delmi is here today, after a very long weekend.', clue: 'The rule on the shelf is from 2026: a family that has lost its home starts on the next school day. Papers can come later.' },
            shots: { day: 'Monday', title: 'Callum phones on a Sunday', why: 'The shots were one of the things that could have waited.', text: '"Not for a family without a home. I look after those myself," says Callum, who phoned the aunt at once. The old clinic still hasn\'t called back. Delmi came this morning after all, and nobody had a hook ready.', clue: 'The rule on the shelf says it: shots can come later, and Callum helps with them.' },
            number: { day: 'Monday', title: 'The aunt is at your window at 7:50', why: 'You asked for something that we don\'t need, and they were afraid that it was a test.', text: '"They don\'t have that number. Does Delmi have to go home now?" No, nobody has to go anywhere. None of them had slept much. Bernadette takes that line off the old form.', clue: 'The rule on the shelf says, "We don\'t need a Social Security number."' },
            none: { day: 'Monday', title: 'They waited until four', why: 'Nobody had told them yes or no.', text: 'The cleaner gave Delmi a chair, and then a tour. Bernadette met them at the door, and said yes at once. Delmi is here today.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['scstart', 'scenroll'], ask: 'scnew.start', out: 'yes' },
        },
        scmoney: {
          title: 'Money for the farm',
          brief: 'Gideon needs an answer before the weekend. You have counted the envelope twice.',
          byHand: 15, main: 'scfarm', plus: ['scsigns'], needs: ['scfarm', 'scsigns'],
          asks: [{ id: 'scmoney.who', text: 'Who still has to pay?' }, { id: 'scmoney.fits', text: 'Does the money fit the list? And who still has to pay?' }],
          choices: [
            { id: 'board', label: 'Give Gideon the names for the board at the door', min: 1, sent: 'Gave Gideon the names for the board' },
            { id: 'three', label: 'Put a note in a closed envelope for Uma, Idan and Nico: $8, please, by this Monday', min: 8, sent: 'Wrote to three families' },
            { id: 'six', label: 'Put a note in a closed envelope for everybody without a check mark', min: 10, sent: 'Wrote to all six without a check mark' },
            { id: 'room', label: 'Write one note to all of room 14: "Some of you still owe us $8"', min: 3, sent: 'Wrote one note to all of room 14' },
          ],
          comes: {
            three: { day: 'Tuesday', title: '21 children are at the farm', why: 'You wrote to those who had to pay, and nobody else heard about it.', text: 'All three envelopes came back on Monday, and so did Rowan\'s $8. Gideon had asked about the others, and you had said, "It is settled." A photo has arrived. Somebody is holding a very angry chicken.' },
            board: { day: 'Monday', title: 'Names at the door of room 14', why: 'The whole school walks past that door.', text: 'By nine, everybody had read them. Uma asked Gideon why it was anybody\'s business. Gideon took the paper down, and hasn\'t talked much today.', clue: 'The rule about money on the shelf: a note in a closed envelope, and no names that others can see.' },
            six: { day: 'Monday', title: 'Jalen\'s parent is at your window', why: 'Three of the six had talked with us already. That is what the N is for.', text: '"You had told us that it was settled." It was. They had even brought $8, in coins, and you gave it back. Two more families got the same letter.', clue: 'The card on the shelf explains the N: this family pays nothing, and it has been settled.' },
            room: { day: 'Monday', title: 'Five families have paid twice', why: 'Nobody was named, so everybody felt that it was about them.', text: 'Nobody wanted to be the one who owes something. You write five receipts, and give back $40. Nico\'s family had thought that it was about the others.', mixed: true },
            none: { day: 'Monday', title: 'Gideon has made a list, too', why: 'There was no answer from you before the weekend.', text: 'It hung at the door of room 14 for an hour, until Bernadette walked past.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['scfarm', 'scsigns'], ask: 'scmoney.who', out: 'three' },
        },
        scmark: {
          title: '"Who is this child?"',
          brief: 'It came a minute ago. Ngaio Tanabe is upset, and has a good reason.',
          byHand: 14, main: 'scbite', folder: ['scbite', 'scsand'], plus: ['scsand'], needs: ['scbite', 'scsand'],
          asks: [{ id: 'scmark.calm', text: 'Write a short, calm answer.' }, { id: 'scmark.all', text: 'Write a short, calm answer that I can send to everybody.' }],
          choices: [
            { id: 'all', label: 'Send everybody who got the email the same answer, so that the talk stops', min: 1, sent: 'Answered all 22 families' },
            { id: 'help', label: 'Send it to Ngaio Tanabe, and add that the other child talks with our counselor now', min: 2, sent: 'Told Ngaio Tanabe about the counselor' },
            { id: 'forward', label: 'Send Ngaio Tanabe Callum\'s note, so that they can see it all for themselves', min: 1, hand: -11, sent: 'Sent Callum\'s note' },
            { id: 'one', label: 'Send it to Ngaio Tanabe, and to nobody else', min: 1, sent: 'Answered only Ngaio Tanabe' },
          ],
          comes: {
            one: (c) => (c.hand || c.has('scsand')
              ? { day: 'Monday', title: 'Kiri wears the sticker to school', why: 'A parent heard all about their own child, and nothing about another one.', text: '"Thank you for telling me about the ice. I only wanted to know that somebody had been there." Callum has phoned as well, and said sorry for Thursday. The whale is on Kiri\'s forehead.' }
              : { day: 'Monday', title: '"But what happened?"', why: 'It was kind, and it went to the right person. But Callum\'s note wasn\'t in it.', text: 'Ngaio Tanabe phones in the morning, and you read them what is written about Kiri: the ice, the time and the sticker. "That was all I wanted to know."', mixed: true }),
            all: (c) => (c.key.startsWith('scmark.all')
              ? { day: 'Monday', title: '"I got the same lines as everybody"', why: 'You gave nothing away. But the one parent who had asked still knew nothing.', text: 'Ngaio Tanabe is on the phone before eight. They had read it three times, and looked for Kiri in it. You tell them about the ice and the sticker, and it gets quieter.', mixed: true }
              : { day: 'Monday', title: '22 families know about Kiri\'s arm', why: 'One parent had asked. The answer went to all of them.', text: 'Three of them ask if their child was bitten, too. Kiri has long sleeves today, because everybody wants to see it. Ngaio Tanabe hadn\'t wanted that.', clue: 'The email had a copy to 21 families. What happened to Kiri is for Kiri\'s parents.' }),
            help: { day: 'Monday', title: 'Room 3 watches who leaves on Fridays', why: 'You gave no name. But a whole class can work it out.', text: 'One child leaves room 3 every Friday, and now everybody knows why. Emmett doesn\'t want to go there anymore. The counselor comes into your office, and closes the door.', clue: 'It was printed on Callum\'s note: "Parents hear about their own child, and not about another one."' },
            forward: { day: 'Monday', title: 'Emmett\'s name is in all the phones', why: 'The note was about two children.', text: 'By Friday evening, all of room 3 had it. Emmett is six, and had a stomachache on Monday morning. Bernadette phones both families, and it takes until lunch.', clue: 'Callum\'s note has the name of the other child in it, and the rule is printed below it.' },
            none: { day: 'Monday', title: 'Ngaio Tanabe has come in person', why: 'They had got no answer, for the second time.', text: 'First nobody was on the phone, and then nobody wrote back. They sit in the small chair, with their coat on. Bernadette takes an hour for it.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['scbite', 'scsand'], ask: 'scmark.calm', out: 'one' },
        },
      },
    },
    {
      day: 'Monday', date: 'September 14', minutes: 75,
      opens: 'The interpreters answer until **3:30**. On Wednesday, school ends at 1:00.',
      shelf: ['scyes', 'scline'],
      calls: [
        { after: 1, minutes: 8, text: 'The eleventh snail is back. It was in the mailbox of the principal. Nobody will say how.' },
        { after: 2, minutes: 8, text: 'Somebody from grade 2 would like to phone home and say that they can whistle now. You hear the whole thing.' },
      ],
      tasks: {
        sctell: {
          title: 'One family hasn\'t heard about Wednesday',
          brief: 'The text went out before they came to us. Delmi\'s first day was a short one, so they are both at home already. The interpreters stop at 3:30.',
          byHand: 12, main: 'scdelmi', plus: ['scline'], needs: ['scdelmi', 'scline'],
          asks: [{ id: 'sctell.es', text: 'Translate the message into Spanish for this family.' }, { id: 'sctell.how', text: 'How do I tell this family about Wednesday?' }],
          choices: [
            { id: 'es', label: 'Text them in Spanish. They know some Spanish', min: 1, hand: -7, sent: 'Texted the message in Spanish' },
            { id: 'call', label: 'Phone the interpreters, and then the family together with them', min: CALL, if: line, sent: 'Phoned the family with an interpreter' },
            { id: 'cousin', label: 'Ask the cousin in room 12 to tell them at home', min: 3, hand: -9, sent: 'Asked the cousin to tell them' },
            { id: 'later', label: (c) => `${line(c) ? '' : 'The interpreters are closed by now. '}Leave yourself a note to phone with an interpreter tomorrow`, min: 1, hand: -11, sent: 'Left the call for Tuesday' },
          ],
          comes: {
            call: { day: 'Wednesday', title: 'Floridalma Calmo had four questions', why: 'They heard it in their own language, and they could ask something.', text: 'What time, which door, if there is lunch, and if Delmi has done something wrong. No! Nobody had ever phoned them about something good. The interpreter laughed, and then you all did.' },
            es: { day: 'Later', title: 'Delmi helps you sort pencils', why: 'The message was right, and they couldn\'t read it.', text: 'On Wednesday at one, everybody was picked up, apart from Delmi. You showed each other the words for the colors. Floridalma Calmo came at three, as always. Then they saw the empty hallway, and were very sorry.', clue: 'The card said that they speak Mam, and that they don\'t read much.' },
            cousin: { day: 'Later', title: 'The cousin forgot', why: 'You gave a job to somebody who is ten.', text: 'It came back to them on Wednesday at ten past one, on the bus home. Delmi had waited with you. The cousin has said sorry to everybody, and also to you. You say that it wasn\'t their fault.', clue: 'The card about languages says, "Children don\'t interpret for the school. Not for their own family, either."' },
            later: { day: 'Wednesday', title: 'You reached them on Tuesday', why: 'They heard it in time, and with one day less to plan.', text: 'Floridalma Calmo has asked for an hour off at work. With two days, it would have been easy. With one, somebody had to trade with them.', mixed: true },
            none: { day: 'Later', title: 'One child at the door', why: 'Nobody had told the Calmo family.', text: 'On Wednesday at one, Delmi stood there with the backpack on, and watched the others go. You found two cookies. It was three before somebody came.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['scdelmi', 'scline'], ask: 'sctell.how', out: 'call' },
        },
        sclate: {
          title: 'Late for the ninth time',
          brief: 'Today was number nine. Abe feeds your fish on Mondays, and is standing next to you.',
          byHand: 8, quick: true, main: 'sclist9', needs: ['sclist9'],
          asks: [{ id: 'sclate.letter', text: 'Write the letter to Abe\'s family.' }, { id: 'sclate.see', text: 'What do you see in this list?' }],
          choices: [
            { id: 'ask', label: 'Ask Abe what the mornings are like, and then ask the family how we can help', min: 8, sent: 'Asked Abe, and then the family' },
            { id: 'letter', label: 'Send the family a letter. Everybody gets one after nine times', min: 2, hand: 3, sent: 'Sent the letter about being late' },
            { id: 'phone', label: 'Phone the family at work, and ask them to come in for a meeting', min: 5, hand: -2, sent: 'Phoned the family at work' },
            { id: 'eight', label: 'Take today off the list, so that it is only eight', min: 1, hand: -7, sent: 'Took one day off the list' },
          ],
          comes: {
            ask: { day: 'Wednesday', title: 'The small pink backpack is Pia\'s', why: 'You asked the one person who knew, and then the family.', text: 'Three mornings a week, Abe takes Pia to the preschool. Its door opens at 8:10, as ours does. The family was glad that you phoned. They asked the preschool, and Pia may come in at 7:55. Abe was the first one in room 8 today, and Bernadette has put the letter away.' },
            letter: (c) => (c.key.startsWith('sclate.letter')
              ? { day: 'Wednesday', title: 'The letter was in the lunch box', why: 'It was a kind letter. But Abe was standing next to you, and could have told you.', text: 'Abe had been afraid of it for a day. Then the family phones, and is glad that somebody asks. Abe takes Pia to preschool, three mornings a week. The family talks with the preschool, and Pia may come in earlier from now on.', mixed: true }
              : { day: 'Wednesday', title: 'Abe has hidden the letter', why: 'It was the right letter for somebody who sleeps too long. Abe doesn\'t.', text: 'Orson from room 8 told the teacher. Abe takes little Pia to preschool, three mornings a week, and was afraid that the family would get in trouble. Now Abe won\'t look at you.', clue: 'It was every Monday, Wednesday and Friday, and never another day. Today there was a very small pink backpack.' }),
            phone: { day: 'Tuesday', title: 'Somebody has to leave work early', why: 'You had called about the clock, and not about the reason.', text: 'The parent works from six in the morning. "Abe takes Pia to preschool. I have nobody else." They had asked their boss for an afternoon off before you had said a word about help.', clue: 'The list had a pattern: every Monday, Wednesday and Friday. And Abe was standing right in front of you.' },
            eight: { day: 'Wednesday', title: 'And this morning it is nine again', why: 'You were kind for one day, and nothing had changed.', text: 'Abe came in at 8:16, with the same small backpack. This time you asked. It belongs to Pia, and the preschool opens at 8:10. You phoned the family, they asked the preschool, and it is settled.', mixed: true },
            none: { day: 'Wednesday', title: 'Number ten', why: 'Nobody has talked to Abe.', text: 'It was 8:16 again. Now the computer has sent a letter by itself, and it isn\'t a friendly one.', clue: leftOnDesk('Monday') },
          },
          best: { hand: true, out: 'ask' },
        },
        scphoto: {
          title: 'A pumpkin for the newsletter',
          brief: 'The newsletter goes onto the web page at 4:00. Bernadette has a favorite.',
          byHand: 9, main: 'scpics', plus: ['scyes'], needs: ['scpics', 'scyes'],
          asks: [{ id: 'scphoto.which', text: 'Which of these photos can we use?' }, { id: 'scphoto.two', text: 'Bernadette wants number 2. Can we use it?' }],
          choices: [
            { id: 'two', label: 'Use number 2, and leave out the names', min: 1, sent: 'Used number 2 without names' },
            { id: 'one', label: 'Use number 1. All three of them have answered', min: 1, sent: 'Used number 1' },
            { id: 'ask', label: 'Phone the Calmo family for a yes, and use number 2 if they agree', min: 10, hand: 8, sent: 'Asked for a yes, for number 2' },
            { id: 'three', label: 'Use number 3', min: 1, sent: 'Used number 3' },
          ],
          comes: {
            three: { day: 'Tuesday', title: 'Everybody asks whose boots these are', why: 'Both families had said yes to the web.', text: 'Bastien and Zuri tell it to everybody. Bernadette had wanted faces. Now the boots hang on the wall of the principal\'s office.' },
            two: { day: 'Tuesday', title: 'We take the newsletter down', why: 'A face is a photo, also without a name under it.', text: 'The aunt had seen it, and phoned. "Nobody has asked us." Delmi\'s family has had a hard summer, and likes to be asked. You put the boots in, and you write to everybody that there is a new version.', clue: 'The form says, "No answer yet? Then no photo." Delmi came after August, and isn\'t on the list.' },
            one: { day: 'Tuesday', title: 'Liv\'s family had said "paper"', why: 'They had all answered, and one of the answers was half a no.', text: '"Yes on paper, no on the web." It is in their form, in capital letters. The photo is down again at nine. It was a good pumpkin.', clue: 'Liv\'s answer was "yes on paper, no on the web," and the newsletter is on our web page.' },
            ask: { day: 'Tuesday', title: 'A yes that nobody is sure about', why: 'You asked, and that was right. But it was too much for a phone call with few words.', text: 'The aunt thinks that they said yes to a photo for Delmi. Floridalma Calmo thinks that it was about the picture day. You use number 3 in the end, and you will ask again with an interpreter.', mixed: true },
            none: { day: 'Tuesday', title: 'A newsletter with an empty frame', why: 'Nobody had chosen a photo.', text: 'Below the frame it says, "Our first pumpkin!" Somebody from grade 4 has drawn one in.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['scpics', 'scyes'], ask: 'scphoto.which', out: 'three' },
        },
        scsub: {
          title: 'Somebody new in room 9 tomorrow',
          brief: 'Orla is away on Tuesday. The substitute has never been here, and gets one page from you at 7:45.',
          byHand: 15, main: 'scroom9', needs: ['scroom9'],
          asks: [{ id: 'scsub.page', text: 'Make one clear page for the substitute from this.' }, { id: 'scsub.child', text: 'Make one clear page for the substitute, with what to know about each child.' }],
          choices: [
            { id: 'print', label: 'Print it as it is', labelByHand: 'Write out all of Orla\'s notes neatly, and print them', min: 1, sent: 'Printed the page as it was' },
            { id: 'names', label: 'Take out all the names, so that it is about nobody, and print it', min: 3, sent: 'Took out all the names' },
            { id: 'add', label: 'Have Callum read the line about the sting, add where to find Callum, and print it', labelByHand: 'Write out what they need for the day, have Callum read it, and print it', min: 6, sent: 'Had Callum read it, and printed it' },
            { id: 'why', label: 'Put back why Lumi cries, and that Boaz gets lunch for free, so that they understand, and print it', min: 2, hand: false, sent: 'Put the reasons back in' },
            { id: 'orla', label: 'Ask Orla to phone the substitute tonight instead', min: 2, hand: -12, sent: 'Left it to Orla' },
          ],
          comes: {
            add: { day: 'Wednesday', title: 'The red bag went to the garden', why: 'They knew what to do, and whom to ask. And nothing on the page was anybody\'s secret.', text: 'They had carried the bag themselves, all day. Callum had changed two words in the line about the sting. Lumi sat next to Runa, and it was fine. On your desk, there is a note: "Best page I have ever got. And who taught Delmi to do sums like that?"' },
            print: (c) => (c.hand
              ? { day: 'Wednesday', title: 'Lumi has read the page', why: 'It had more on it than the substitute needed for one day.', text: 'It lay on Orla\'s desk, and eight-year-olds can read. "Why does it say that about my parents?" The substitute didn\'t know what to answer. Orla phones Lumi\'s family tonight.', clue: 'For the day, it was enough that Lumi cries when it gets loud, and sits best next to Runa. Nobody needed to know why.' }
              : { day: 'Wednesday', title: '"Who is Callum?"', why: 'Nothing private was on it. But Polly had left two things for you to do.', text: 'At five to ten, the substitute asked for Callum in the hallway. Yuval knew the way, and showed them. Later, Callum read the page. "Who wrote what to do after a sting? I would have liked to see that first."', clue: 'Below the page, Polly had asked you to check the line about the sting, and to add where Callum is.' }),
            why: { day: 'Wednesday', title: 'Lumi reads better than you thought', why: 'It explained everything, also what wasn\'t the substitute\'s to know.', text: 'The page lay on Orla\'s desk, and eight-year-olds can read. "Why does it say that about my parents?" The substitute didn\'t know what to answer. Orla phones two families tonight.', clue: 'To help Lumi, they only need to know about the noise and the seat. And who gets lunch for free stays in the office.' },
            names: { day: 'Wednesday', title: 'Who gets the red bag?', why: 'You protected everybody, and the page was no help anymore.', text: 'The substitute had read, "A child must always have the red bag." They asked 23 children, and 9 of them said, "Me." Callum came running, and carried it to Mika.', clue: 'Some of it was about safety, and there the name is the point: Mika\'s red bag, and Yuval\'s inhaler.' },
            orla: { day: 'Wednesday', title: 'Orla talked for forty minutes', why: 'The substitute heard everything, and had nothing in their hand.', text: 'They remembered the red bag, and forgot the inhaler. Yuval knew, and went to get it alone. "One page would have been nice," the substitute says.', mixed: true },
            none: { day: 'Wednesday', title: 'Room 9 explained itself', why: 'There was no page at 7:45.', text: 'Twenty-three children told the substitute what to do, all at once. Mika pointed to the red bag. It was the loudest day of the year so far.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['scroom9'], ask: 'scsub.page', out: 'add' },
        },
      },
    },
    {
      day: 'Tuesday', date: 'September 15', minutes: 70,
      opens: 'Room 14 is at the farm. At 1:40, there was a **fire drill**. Tomorrow, school ends at 1:00.',
      shelf: ['scphone', 'sclicer', 'scbell'],
      calls: [
        { after: 1, minutes: 10, text: 'Gideon phones from the farm. They have 21 children, and also a goat that won\'t leave the bus.' },
        { after: 3, minutes: 9, text: 'Somebody has rung the school bell with a tennis ball. They come to tell you, because it was such a good throw.' },
      ],
      tasks: {
        sccoast: {
          title: 'A friendly voice on the phone',
          brief: 'They are on the line, and they are waiting. You do remember that day on the climbing wall.',
          byHand: 4, quick: true, main: 'sccaller', plus: ['scphone'], needs: ['sccaller', 'scphone'],
          asks: [{ id: 'sccoast.say', text: 'What do I say to this person?' }, { id: 'sccoast.help', text: 'How can I help them quickly?' }],
          choices: [
            { id: 'paper', label: 'Say what paper we need from a parent, and nothing about Bo', min: 2, sent: 'Said what paper we need' },
            { id: 'day', label: 'Say only that the day is right. They know that already', min: 1, hand: -2, sent: 'Said that the day is right' },
            { id: 'back', label: 'Look up Coastline\'s number, phone back, and answer them if it is really Coastline', min: 9, hand: 7, sent: 'Phoned Coastline back, and answered' },
            { id: 'hang', label: 'Say that we don\'t give out anything, and hang up', min: 1, hand: -3, sent: 'Said no, and hung up' },
          ],
          comes: {
            paper: { day: 'Later', title: 'A paper with two signatures', why: 'You were friendly, and you gave away nothing.', text: '"That is the usual way. I had hoped to save a day," said Hobbs, and it really was Hobbs. Bo\'s parents signed on Thursday. The bill is paid, and Bo climbs again. Not so high.' },
            day: { day: 'Wednesday', title: '"Your school has told us"', why: 'With that one yes, you had said that Bo goes here, and that Bo fell.', text: 'Bo\'s parents hear it from Coastline, and phone you. It was the right day, and they are not angry. They had only thought that they would be asked. Bernadette thinks so, too.', clue: 'The card about the phone says, "We don\'t even say if a child goes to this school."' },
            back: { day: 'Wednesday', title: 'It was really Coastline', why: 'You made sure who they were. That didn\'t make it theirs to know.', text: 'You told them the day, the wall and the address. Bo\'s family moved in August, and hadn\'t given Coastline the new one yet. "We wanted to do that ourselves," they say.', clue: 'The card about the phone asks for a paper from a parent first, whoever it is that phones.' },
            hang: { day: 'Later', title: 'Bo\'s family waits for the money', why: 'You gave away nothing, and you didn\'t say what was missing.', text: 'Coastline wrote to the family, and the family wrote to you. "What do you need from us?" One paper, signed. They could have known that two weeks ago.', mixed: true },
            none: { day: 'Wednesday', title: 'They waited for 22 minutes', why: 'Nobody had picked up again.', text: 'Hobbs knows all of the music now. They phone again today, a little less friendly.', clue: leftOnDesk('Tuesday') },
          },
          best: { hand: true, out: 'paper' },
        },
        scdrill: {
          title: 'Was everybody outside?',
          brief: 'Bernadette signs it at 4:00. They are all back in class. Fintan from room 11 had stood next to you, with an ice pack.',
          byHand: 14, main: 'sccount', needs: ['sccount'],
          asks: [{ id: 'scdrill.add', text: 'Does this add up?' }, { id: 'scdrill.rooms', text: 'Does this add up, room by room? What could be the reason if not?' }],
          choices: [
            { id: 'all', label: 'Write: "257 should be outside, and 257 were. Everybody was there"', min: 1, sent: 'Wrote that the numbers fit' },
            { id: 'two', label: 'Write down who it was in room 9 and in room 11, and print a new list', min: 8, sent: 'Wrote down both, and printed a new list' },
            { id: 'fix', label: 'Write 22 for room 9, and 24 for room 11, so that each line fits', min: 1, sent: 'Changed two numbers' },
            { id: 'rooms', label: 'Phone all the rooms, and have them count again', min: 18, hand: 12, sent: 'Had all the rooms count again' },
          ],
          comes: {
            two: { day: 'Wednesday', title: 'Delmi is on the list now', why: 'The total was right, and two rooms were not.', text: 'Delmi had stood outside with room 9, on a list that was older than Delmi\'s first day. Fintan was with you. Bernadette reads it twice, and says, "From now on, we print it every morning."' },
            all: { day: 'Wednesday', title: 'The fire chief reads line by line', why: 'One too many and one too few look like nobody at all.', text: '"Who is the child in room 9 that isn\'t on your list? And who was missing in room 11?" You know both answers. They just aren\'t on the paper. Bernadette would like them on the paper.', clue: 'Room 9 had one more than it should, and room 11 had one less. Together, that makes zero.' },
            fix: { day: 'Wednesday', title: 'Orla\'s substitute had written 23', why: 'You made the numbers fit, and it is the children who have to fit.', text: 'They still have the slip. "I counted them twice. It is 23, with the new one." Now there are two papers, and Bernadette asks you which of them is true.', clue: 'The 23 in room 9 was right. Delmi started on Monday, and the list is from Friday.' },
            rooms: { day: 'Wednesday', title: 'All the rooms count again', why: 'Nothing was wrong with ten of them, and you knew about the other two.', text: 'Room 10 counted the snails as well. At the end, it was Delmi and Fintan, as you had thought. It is on the paper now, and everybody is a little tired of numbers.', mixed: true },
            none: { day: 'Wednesday', title: 'Bernadette couldn\'t sign', why: 'Nobody had looked at the numbers.', text: 'In the evening, Bernadette found room 9 and room 11 without you. "Do we know who that was?" You do. It takes you ten seconds to say it.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['sccount'], ask: 'scdrill.rooms', out: 'two' },
        },
        sclice: {
          title: 'A letter with a capital LICE',
          brief: 'It goes into the backpacks of room 6 tomorrow at noon. Callum has spoken with the one family already.',
          byHand: 14, main: 'scviktor', plus: ['sclicer'], needs: ['scviktor', 'sclicer'],
          asks: [{ id: 'sclice.kind', text: 'Make this letter friendlier.' }, { id: 'sclice.right', text: 'Make this letter friendlier, and check if it is right.' }],
          choices: [
            { id: 'one', label: 'Add that it is only one child, and that the family knows, so that nobody worries', min: 2, sent: 'Added that it is only one child' },
            { id: 'egg', label: 'Put back what Viktor wrote about the last egg. Viktor knows the class', labelByHand: 'Write it again, and keep what Viktor wrote about the last egg', min: 2, sent: 'Kept the line about the last egg' },
            { id: 'send', label: 'Put the new letter in the backpacks', labelByHand: 'Write it again with the card from the shelf, and put it in the backpacks', min: 1, sent: 'Sent the new letter' },
            { id: 'skip', label: 'Send no letter. The family knows, and that is enough', min: 1, hand: -12, sent: 'Sent no letter' },
          ],
          comes: {
            send: (c) => (c.hand || c.has('sclicer')
              ? { day: 'Later', title: 'Nobody asks who it was', why: 'The letter was calm, and it was right.', text: 'All of room 6 had their heads looked at. Two more families found something, and both phoned Callum. Nobody missed a day of school. Viktor has had short hair since the weekend.' }
              : c.key.startsWith('sclice.kind')
                ? { day: 'Later', title: 'A letter with a hole in it', why: 'Polly had left a gap for our rule, and it went out like that.', text: '"Your school\'s rule on when a child can come back," it says there, in brackets. Four families keep their children at home, to be safe. Callum phones them all: "Once it is treated, please come back."', clue: 'Polly had told you about the gap. The card on the shelf fills it: back after the first treatment.' }
                : { day: 'Later', title: 'Everybody asks Viktor', why: 'The letter was right. But questions should go to Callum, and Polly hadn\'t seen that.', text: 'Eleven families write to room 6, in the middle of reading. Viktor sends them all on to Callum, one by one, and now knows a lot about combs.', mixed: true }),
            one: { day: 'Later', title: 'Room 6 has counted', why: 'You wanted to make it smaller, and you gave them a riddle.', text: 'Only one child, and somebody had seen who was with Callum on Tuesday. On Thursday, nobody wanted to sit there. Viktor sits at that table now.', clue: 'The card on the shelf: other families don\'t hear anything that lets them guess.' },
            egg: { day: 'Later', title: 'Three empty chairs in room 6', why: 'The line sounded careful, and it isn\'t our rule.', text: 'The parents look for eggs with a flashlight, and somebody has to stay at home from work. Callum sends a second letter. It says that they can all come back, and that they could have come on Thursday.', clue: 'The card on the shelf says that a child comes back after the first treatment.' },
            skip: { day: 'Later', title: 'Two more in room 6', why: 'The one family knew. The others had no reason to look.', text: 'Callum finds it a week later. "A letter would have helped, a calm one." You write it together then, and it is a good letter.', mixed: true },
            none: { day: 'Later', title: 'The first letter has gone out', why: 'There was nothing from you, so Viktor sent the old one.', text: 'It had LICE in capital letters, and now there are three exclamation marks. The phone rings on Thursday from half past seven on.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['scviktor', 'sclicer'], ask: 'sclice.right', out: 'send' },
        },
        scdose: {
          title: 'One tablet, with food',
          brief: 'Callum gives the medicine, and you type the plan. Callum has asked for the rest of this week, on one line for each day.',
          byHand: 9, main: 'scdoc', plus: ['scbell'], needs: ['scdoc', 'scbell'],
          asks: [{ id: 'scdose.plan', text: 'Write the plan for Wednesday to Friday.' }, { id: 'scdose.lunch', text: 'Write the plan for Wednesday to Friday, so that the tablet always goes with lunch.' }],
          choices: [
            { id: 'move', label: 'Write 11:10 for Wednesday, when room 5 has lunch', min: 1, sent: 'Moved the tablet to 11:10' },
            { id: 'same', label: 'Give Callum only the three lines: 12:30, one tablet, with food', min: 1, sent: 'Wrote 12:30 for all three days' },
            { id: 'home', label: 'Leave out Wednesday, and write the family that they can give it at home after 1:00', min: 4, sent: 'Left Wednesday to the family' },
            { id: 'ask', label: 'Give Callum 12:30 for all three days, and point out the early lunch on Wednesday', min: 3, sent: 'Told Callum about the early lunch' },
          ],
          comes: {
            ask: { day: 'Wednesday', title: '"Half a banana is food"', why: 'You said what didn\'t fit, and you left it to those who decide it.', text: 'That is what the doctor said when Callum phoned last night. So it stays at 12:30. There is a banana on Callum\'s desk now, with Sunil\'s name on it. Kavya, Sunil\'s twin, would like one, too.' },
            move: { day: 'Wednesday', title: 'Callum has crossed out 11:10', why: 'It made sense, and it wasn\'t yours to change.', text: '"Who has decided this?" Callum phoned the doctor this morning, between two scraped knees. It stays at 12:30, with half a banana. Callum isn\'t angry, and looks at every line of the plan now.', clue: 'It was printed on the doctor\'s paper: "Only the doctor can change how much, or when."' },
            same: { day: 'Later', title: 'Sunil, a tablet, and no lunch', why: 'The time was right, and the food was long gone.', text: 'On Wednesday at 12:30, Callum looked for something to eat in an empty kitchen. There was half a banana in the bottom of a bag. "It would have been nice to know that yesterday."', mixed: true },
            home: { day: 'Wednesday', title: 'Nobody was at home at 1:00', why: 'You changed the plan for a whole family.', text: 'They work until five, and Sunil goes to the library. They phoned Callum this morning, and Callum phoned the doctor. It stays at 12:30, at school, and with half a banana.', clue: 'The paper says 12:30, on every school day. Wednesday is a school day, and only the doctor can change the time.' },
            none: { day: 'Wednesday', title: 'Callum has written it on one hand', why: 'There was no plan.', text: '"12:30, Sunil," it says, next to somebody\'s shoe size. Callum would like some paper next time.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['scdoc', 'scbell'], ask: 'scdose.plan', out: 'ask' },
        },
      },
    },
    {
      day: 'Wednesday', date: 'September 16', minutes: 70,
      opens: 'The children went home at 1:00. **Tomorrow you are away**, and somebody new sits at your desk.',
      shelf: ['scleave'],
      calls: [
        { after: 1, minutes: 9, text: 'Winnie from the library still has three children on beanbags, and no more snacks. You find a box of crackers from June.' },
        { after: 2, minutes: 9, text: 'The phone. Somebody would like to order forty pizzas. You know the voice by now.' },
      ],
      tasks: {
        scmove: {
          title: 'Anouk, and a book about owls',
          brief: 'The folder is ready. Winnie would really like to have the owls back.',
          byHand: 10, main: 'scmoved', plus: ['scleave'], needs: ['scmoved', 'scleave'],
          asks: [{ id: 'scmove.can', text: 'Can we send the folder now?' }, { id: 'scmove.wait', text: 'How long can we wait for the book before we send the folder?' }],
          choices: [
            { id: 'go', label: 'Send the folder today, and write to the family about the book', min: 5, sent: 'Sent the folder, and wrote to the family' },
            { id: 'sign', label: 'Send the parents a form to sign, and send the folder when it is back', min: 6, sent: 'Asked the parents to sign first' },
            { id: 'friday', label: 'Write to the family about the book, and give them until Friday before you send the folder', min: 3, sent: 'Kept the folder until Friday' },
            { id: 'school', label: 'Send the folder today, and ask Millpond to remind Anouk\'s family of the $23', min: 3, sent: 'Told the new school about the $23' },
          ],
          comes: {
            go: { day: 'Later', title: 'The owls are back', why: 'The folder went out on the last day that it could, and the book was another matter.', text: 'It came in a thick envelope, with a drawing for Winnie. Anouk is in the right math group at Millpond, and has a friend with a dog. "It was under the seat of the moving truck," the family writes.' },
            sign: { day: 'Later', title: 'The form lies in a box', why: 'You waited for a signature that nobody needs.', text: 'The family has moved, and so has their mail. Millpond phones on Monday. Until then, Anouk sat in a reading group for beginners, and read the others the whole book.', clue: 'The rule on the shelf says, "The parents don\'t have to sign for this." And today was the fifth school day.' },
            friday: { day: 'Later', title: 'Millpond asks a second time', why: 'The folder was due today, and it never waits for a book.', text: 'It goes out on Monday, a few days late. Anouk had to do two reading tests again. The owls come back a week later, from under the seat of a truck.', clue: 'They had asked on September 9. Five school days later is September 16, and by the rule, a folder never waits for money.' },
            school: { day: 'Later', title: 'Millpond knows about the $23', why: 'The folder was on time. But what a family owes isn\'t part of it.', text: 'It was the first thing that the new school heard about them. Anouk\'s family is very polite about it on the phone, and that is worse. The book comes by mail, with no letter.', clue: 'The rule on the shelf has two lists. What a family has paid, or owes, isn\'t for the new school.' },
            none: { day: 'Later', title: 'The folder is still here', why: 'Today was the last of the five days.', text: 'Your substitute finds it under the owl note. It goes out on Thursday, and nobody is happy about it, least of all Winnie.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['scmoved', 'scleave'], ask: 'scmove.can', out: 'go' },
        },
        scparty: {
          title: 'An invitation for the garden club',
          brief: 'The party is a week from Saturday. Kenna isn\'t in the club, but has lunch with all of them.',
          byHand: 12, main: 'scgarden', needs: ['scgarden'],
          asks: [{ id: 'scparty.list', text: 'Write a friendly answer, with the phone numbers.' }, { id: 'scparty.may', text: 'Which numbers may Renzo have? Write a friendly answer.' }],
          choices: [
            { id: 'six', label: 'Send the six, and offer to pass on invitations to the other four', min: 4, sent: 'Sent six numbers' },
            { id: 'pass', label: 'Send no numbers, and offer to put an invitation in all ten backpacks', min: 3, hand: -2, sent: 'Offered to pass on the invitations' },
            { id: 'ten', label: 'Send all ten. It is only for a birthday', min: 1, hand: -7, sent: 'Sent all ten numbers' },
            { id: 'nobody', label: 'Write that we don\'t give out phone numbers', min: 1, hand: -9, sent: 'Said that we give out no numbers' },
          ],
          comes: {
            pass: { day: 'Later', title: 'Ten children, and a cake with a snail', why: 'You kept to what the families had been asked, and nobody was left out.', text: 'Renzo Fuentes brought ten paper invitations to your desk, and they went into ten backpacks. All ten came. Suri\'s parent stayed for the cake, and gave Renzo the number in person.' },
            six: { day: 'Later', title: '"How did Renzo get our number?"', why: 'Six families had said yes to parents in the club. Kenna isn\'t in the club.', text: 'It is a friendly question from Runa\'s family. Two others ask the same. Renzo Fuentes hadn\'t known that there was a list like that, and is sorry. All ten came to the party.', clue: 'Above the list, it says what the families were asked: may other parents in the club have your number?' },
            ten: { day: 'Later', title: 'Suri\'s family has a new number', why: 'Two families had said no, and two hadn\'t answered.', text: '"We had asked you not to give it to anybody." They have changed it now, and told only Bernadette. Bernadette talks to you about it with the door closed. It was a nice party, but Suri wasn\'t there.', clue: 'The list said it: only a yes is a yes. Suri\'s family had written, "please not to anybody."' },
            nobody: { day: 'Later', title: 'Kenna asks them one by one', why: 'It was the right answer. But it didn\'t say what else Renzo could do.', text: 'Kenna went from table to table at lunch, and forgot Orson. Orson came anyway.', mixed: true },
            none: { day: 'Later', title: 'Renzo Fuentes has asked again', why: 'There was no answer from the office.', text: 'Your substitute sends Renzo the whole list, because nobody had told the substitute about the answers.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['scgarden'], ask: 'scparty.list', out: 'pass' },
        },
        scdays: {
          title: 'How many children were here?',
          brief: 'One number for the district, by 4:00. The teachers have typed in the days themselves.',
          byHand: 15, main: 'scdays', needs: ['scdays'],
          asks: [{ id: 'scdays.pct', text: 'What is our attendance for these five days?' }, { id: 'scdays.odd', text: 'What is our attendance for these five days? Does anything look odd?' }],
          choices: [
            { id: 'raw', label: 'Send 94.6%. It is what the teachers have typed in', min: 1, sent: 'Sent 94.6%' },
            { id: 'four', label: 'Leave out Tuesday, and send the number for the other four days', min: 6, sent: 'Left out Tuesday' },
            { id: 'round', label: 'Send 95%. It is nearly that, and nobody has to phone', min: 1, sent: 'Sent 95%' },
            { id: 'farm', label: 'Have Gideon correct Tuesday to 12 in writing, and send 96.1%', min: 5, sent: 'Corrected Tuesday, and sent 96.1%' },
          ],
          comes: {
            farm: { day: 'Later', title: 'Nobody from the district phones', why: 'You remembered where 21 of the 33 had been.', text: 'They were at the farm, with a goat. By the district\'s own rule, that is a school day like every other. Gideon has hung up the photo of the chicken. All 21 are in it, if you count the one under the table.' },
            raw: { day: 'Later', title: 'The district has a question', why: 'The sum was right, and Tuesday wasn\'t.', text: '"33 children on one day? Is somebody ill over there?" No, 21 of them were at the farm. Bernadette explains it, and then fills in a form about why it had to be explained.', clue: 'Room 14 was at the farm on Tuesday, all 21 of them. By the rule on the same page, a school trip counts as present.' },
            four: { day: 'Later', title: '"Where is your Tuesday?"', why: 'You saw that it was odd, and you hid it instead of asking why.', text: 'The district wants five days. You look at it again, and there they are: 21 children at the farm. The number goes in on Thursday afternoon, a day late.', mixed: true },
            round: { day: 'Later', title: 'The district has counted, too', why: 'You sent a number that nobody can work out again.', text: '"We get 94.6." They would like to see how you did it. In the end, it would have been 96.1, with the farm. So 95 was too low, and nobody could say where it came from.', clue: 'Tuesday had 33, and every other day had 9 to 13. Room 14 was at the farm.' },
            none: { day: 'Later', title: 'An empty line for Thistle Hill', why: 'No number had gone out at 4:00.', text: 'The district phones in the morning, and your substitute doesn\'t know which number they mean. So they talk about the weather for a while.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['scdays'], ask: 'scdays.odd', out: 'farm' },
        },
        sclast: {
          title: 'A page for tomorrow',
          brief: 'It hangs next to your phone. Everybody who stands at the window can read it there.',
          byHand: 14, main: 'scmine', needs: ['scmine'],
          asks: [{ id: 'sclast.page', text: 'Make one clear page from my notes, for somebody new.' }, { id: 'sclast.all', text: 'Make one clear page from my notes, for somebody new. Keep everything.' }],
          choices: [
            { id: 'hang', label: 'Hang it up, all of it', labelByHand: 'Write it out neatly, and hang it up', min: 1, sent: 'Hung up the whole page' },
            { id: 'first', label: 'Write only the first letters of the children, and hang it up', min: 5, sent: 'Hung it up with first letters' },
            { id: 'two', label: 'Hang up the rules, with "Ask Bernadette" on top, and put the four names in the red folder in the drawer', min: 4, sent: 'Hung up the rules, and put the names in the drawer' },
            { id: 'drawer', label: 'Lock all of it in the drawer, and hang up nothing', min: 1, hand: 0, sent: 'Locked the whole page in the drawer' },
          ],
          comes: {
            two: { day: 'Later', title: 'The new one has it under control', why: 'You had thought of who stands at the window, and not only of who sits behind it.', text: 'They had the rules next to the phone, and the red folder on their lap. They knew what to tell Anton Belov, and they phoned the Calmo family with an interpreter. When you come back, the eleventh snail is on your chair. It has a name now.' },
            hang: { day: 'Later', title: 'Nika Zeller has read the wall', why: 'It was a good page, and it hung in the wrong place.', text: 'They were waiting for a form, and read twice what it said about Sasha and the court paper. So had the parent behind them. Your substitute took it down, and had nothing to look at for the rest of the day.', clue: 'Everybody at the window can read what hangs there. Four lines of it were about one child each.' },
            first: { day: 'Later', title: 'Everybody knows who S. B. is', why: 'First letters are no secret in a school with 290 children.', text: '"S. B., the father doesn\'t pick up." Two parents worked it out while they were waiting. Your substitute didn\'t, and had to ask Bernadette who D. C. was.', clue: 'The people at the window know the children. And what stood behind the letters was still there.' },
            drawer: { day: 'Later', title: 'The substitute looks for a key', why: 'Nobody could read it. That was true for the substitute as well.', text: 'Bernadette found the spare key at ten. Until then, eight children were away, and nobody had phoned home. After ten, it was a very good day.', mixed: true },
            none: { day: 'Later', title: 'The copy machine has won', why: 'There was no page.', text: 'Nobody had told the substitute to hit it on the left side. They asked Bernadette 31 questions, and Bernadette counted them.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['scmine'], ask: 'sclast.page', out: 'two' },
        },
      },
    },
  ],
};
