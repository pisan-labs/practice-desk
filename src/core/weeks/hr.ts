/** The HR assistant's Thursday to Tuesday: people read every word, and fairness is shown in records. */
import type { Ctx, Result, Week } from '../later';
import type { Day } from '../types';
import { leftOnDesk } from '../words';
import { HR_FILES } from './hr-files';

const ask = (id: string, text: string): { id: string; text: string } => ({ id, text });
const good = (day: Day, title: string, why: string, text: Result['text']): Result => ({ day, title, why, text });
const mixed = (day: Day, title: string, why: string, text: Result['text']): Result => ({ day, title, why, text, mixed: true });
const bad = (day: Day, title: string, why: string, text: Result['text'], clue: NonNullable<Result['clue']>): Result => ({ day, title, why, text, clue });

/** What Polly had written, word for word, for the reply that was used. Otherwise where else it could be seen. */
const said = (lines: Readonly<Record<string, string>>, otherwise: string) => (c: Ctx): string => (c.key in lines ? `Polly had written: "${lines[c.key]}"` : otherwise);

/** Friday begins at 2:40, and the team leads meet at 3:30. */
export const LEADS_MEET = 50;
/** Monday begins at 2:45, and Marta makes the plan at 3:15. */
export const MARTA_PLANS = 30;
/** Nobody sent the trainer any names on Wednesday, so there is no training on October 28. */
const noTrainer = (c: Ctx): boolean => c.out('list') === null;
/** The AI rule, read or attached. */
const knowsRule = (c: Ctx): boolean => c.read('aiask') || c.s.jobs.hrexit.attached.includes('aiask');
/** The names of the three people who may lock a machine are on the notice. */
const namesOnIt = (c: Ctx): boolean => c.has('lockers') || (c.hand && c.read('lockers'));

/** The list of who may lock a machine is from March, and Marek left in August. */
const MAREK = bad('Tuesday', 'They looked for Marek', 'The first name on the wall left in August.', 'A machine jams. Two people look for Marek, until somebody says that Marek has retired. By then the line has stood still for 40 minutes.', said({
  'hrsafe.plain|locktext+lockers': "The list of names is from March 2026. Check that it's still right before you post this.",
  'hrsafe.four|locktext+lockers': 'The list of names is from March 2026. Check that all three still work here and are still authorized.',
}, "The list of names was from March. And Marek Bruckner was one of the five people who left this year, in another folder on your desk."));
/** This answer to Grace has a tip in it that Grace didn't need: to talk about another stock system in the interview. */
const TIP = 'hrno.why|gracemail+decision';
/** Nobody was invited on Wednesday, so Carmen did the interviews by phone. */
const byPhone = (c: Ctx): boolean => c.out('short') === null;
/** The badge moved back to Security in August, and the lists don't know that. */
const OLD_BADGE = mixed('Later', 'Tom waits at the front desk', 'The newest list was two years old.', 'Security makes the badges again, since August. Tom finds the right door after twenty minutes. Who does what now was on your shelf.');

export const HR_WEEK: Week = {
  first: {
    date: 'October 7',
    opens: 'Carmen, the HR manager, leaves at **4:00**.',
    needs: { list: ['blank'], short: ['apps', 'ad'], leave: ['theo', 'updates'] },
    quick: ['ana'],
    best: [
      ['ana', { hand: true, out: 'go' }],
      ['list', { files: ['blank'], out: 'six' }],
      ['short', { files: ['apps', 'ad'], ask: 'short.must', out: 'carmen' }],
      ['leave', { files: ['theo', 'updates'], out: 'six' }],
      ['rem', { files: ['ben'], out: 'sent' }],
    ],
  },
  days: [
    {
      day: 'Thursday', date: 'October 8', minutes: 75, opens: 'The interviews for the stores clerk are on **Monday**.', shelf: ['ad', 'tellout', 'shifts', 'whodoes'],
      calls: [
        { after: 1, minutes: 8, text: 'Somebody has locked their lunch in the wrong locker. You have the spare keys.' },
        { after: 2, minutes: 7, text: 'The phone. A salesperson wants to show you a new HR system, and keeps talking.' },
      ],
      tasks: {
        hrask: {
          title: 'Questions for the interviews', brief: 'Carmen has 15 minutes for each person. She wants three questions, the same for everybody. Walt from the Stores has sent nine.', byHand: 20,
          main: 'walt', plus: ['ad'], needs: ['walt', 'ad'],
          asks: [ask('hrask.clean', 'Clean up these questions for our interviews.'), ask('hrask.drop', "Which of these shouldn't we ask, and what can we ask instead? Keep it short.")],
          choices: [
            { id: 'all', label: 'Give Carmen the whole cleaned-up list, so that she can pick during the interview', min: 1, sent: 'Gave Carmen the whole list' },
            { id: 'each', label: 'Choose three for each person, to fit what they wrote in their application', min: 9, sent: 'Gave Carmen different questions for each person' },
            { id: 'three', label: 'Choose three for everybody, one for each must-have in the job ad', min: 6, if: (c) => c.knows('ad'), sent: 'Gave Carmen the same three questions for everybody' },
            { id: 'some', label: 'Choose the three that sound best, the same for everybody', min: 3, if: (c) => !c.knows('ad'), sent: 'Gave Carmen three questions that sounded good' },
            { id: 'walt', label: 'Choose three for Carmen, and let Walt ask the personal ones over coffee', min: 4, sent: 'Gave Carmen three, and Walt the rest' },
          ],
          comes: {
            three: good('Monday', 'Everybody gets the same three questions', 'You asked what the job needs, and asked everybody the same.', (c) => (byPhone(c)
              ? 'Nobody had been invited, so Carmen asks by phone: the stock system, 40 lb and 6 AM, in the same order each time. Only once does another call come in, and she has to stop early.'
              : 'The stock system, 40 lb and 6 AM, in the same order each time. Walt sits in and keeps to the page. Only once does Carmen\'s phone ring, and she has to stop early.')),
            some: mixed('Monday', 'Carmen adds a question of her own', "They were fair questions, but one must-have wasn't in them.", 'Carmen sees just in time that nobody would have asked about lifting. The job ad has three must-haves, and that is one of them.'),
            all: bad('Monday', 'Carmen runs out of time', 'You gave her a long list for 15 minutes.', 'She picks as she goes, and everybody gets different questions. "I asked Tom what to do when a count is wrong, and I never asked the others."', 'The job said 15 minutes and three questions, the same for everybody.'),
            each: bad('Monday', '"Did you ask the others that?"', "You didn't ask everybody the same.", 'One person was asked about early mornings, and the next about stock counts. Now Carmen has answers that she can\'t compare, and somebody wants to know why.', 'The job said three questions, the same for everybody.'),
            walt: bad('Monday', 'Walt asks about children', 'What is said over coffee is part of the interview.', (c) => `${byPhone(c) ? 'Nobody had been invited, so there was no coffee, and Walt phoned people instead.' : 'Walt meant it kindly.'} One applicant writes to Carmen the same day: "What do my children have to do with the job?" Carmen has to answer that.`, said({
              'hrask.clean|walt': "The cut questions shouldn't come up as small talk either.",
              'hrask.clean|walt+ad': 'the cut questions are also off limits in small talk.',
            }, "Walt's list had questions that have nothing to do with the work. Another room doesn't change that.")),
            none: bad('Monday', 'Walt asks all nine questions', 'Nobody had chosen the questions.', (c) => (byPhone(c) ? 'Walt phones one of the applicants and begins. "Do you have children?" Carmen has to call back and say sorry.' : 'Walt has the list along, and begins. Carmen has to stop it at number 2, in front of the applicant.'), leftOnDesk('Thursday')),
          },
          best: { files: ['walt', 'ad'], ask: 'hrask.drop', out: 'three' },
        },
        hrcall: {
          title: 'A call about somebody who left', brief: 'Peter Quist is friendly and in a hurry, and calls again in a few minutes.', byHand: 10, quick: true,
          main: 'caller', plus: ['tellout'], needs: ['caller', 'tellout'],
          asks: [ask('hrcall.say', 'What should I say when Peter Quist calls back?'), ask('hrcall.mail', 'Write a short email to Peter Quist about Lin.')],
          choices: [
            { id: 'kind', label: "Say that Lin was good, and that you'd take Lin back. It's true, and it helps", min: 4, hand: 3, sent: 'Said only good things about Lin' },
            { id: 'honest', label: 'Answer all three: good at the work, off sick for three weeks last winter, and yes', min: 5, hand: 4, sent: 'Answered all three questions about Lin' },
            { id: 'phone', label: 'Give the dates and the job title now, on the phone', min: 3, sent: 'Gave the dates and the job title on the phone' },
            { id: 'mail', label: 'Ask for an email from the company, then send the dates and the job title', min: 7, if: (c) => c.knows('tellout'), sent: 'Sent dates and job title by email' },
            { id: 'later', label: "Say that you'll ask Carmen what you may say, and call back", min: 4, if: (c) => !c.knows('tellout'), sent: 'Said that you would ask Carmen first' },
            { id: 'no', label: "Say that you can't talk about Lin", min: 2, sent: "Said that you can't talk about Lin" },
          ],
          comes: {
            mail: good('Friday', 'Calder Freight has its answer', 'You gave the answer that everybody gets.', 'The email came from a company address, and yours had one line. "Thanks, that\'s all we need for the file," Peter Quist writes. Lin has the job.'),
            kind: bad('Monday', 'Peter Quist calls again', 'You said more about one person than you can say about the next.', 'This time it\'s about Jonah Haas, who left in September. You ask for an email, and answer with dates and a job title. "You told me much more about Lin. So what was wrong with Jonah?"', 'The rule was on the shelf: dates and job title, "Nothing else, good or bad."'),
            honest: bad('Friday', 'Lin calls', 'You told another company about sick days.', '"Why does Calder Freight know that I was sick last winter?" You have no good answer. Carmen calls Lin back herself.', 'The rule was on the shelf: dates and job title, "Nothing else, good or bad."'),
            phone: mixed('Friday', '"Who was on the phone?"', "You said the right two things, and you can't show who heard them.", 'It was Peter Quist, as far as you know. "That\'s why we want an email first," says Carmen. The rule was on your shelf.'),
            later: mixed('Friday', 'Peter Quist waits a day longer', 'You were right to be careful, and you could have looked it up.', '"It\'s on the office shelf," says Carmen. "Dates and job title, by email." Then Peter Quist has the answer, too.'),
            no: mixed('Friday', 'Peter Quist thinks the worst', "You gave away nothing, and it sounded like bad news.", '"So something was wrong with Lin?" Peter Quist writes to Carmen, and she sends the dates and the job title, as she does for everybody.'),
            none: bad('Friday', 'Lin is still waiting', 'Peter Quist never got an answer.', '"They\'re waiting for you, and I\'m waiting for them." Carmen sends the two dates in a minute.', leftOnDesk('Thursday')),
          },
          best: { hand: true, read: ['tellout'], out: 'mail' },
        },
        hrbox: {
          title: 'Eight comments from the suggestion box', brief: 'They have to be on the wall by the canteen today, as in every month. You typed them up, word for word. Nobody has answered them yet.', byHand: 20,
          main: 'box', plus: ['shifts'], needs: ['box', 'shifts'],
          asks: [ask('hrbox.wall', 'Turn these comments into a page for the wall.'), ask('hrbox.who', 'Turn these comments into a page for the wall, and tell me which ones show who wrote them.')],
          choices: [
            { id: 'word', label: 'Hang up all eight word for word, so that people see you changed nothing', min: 2, sent: 'Hung up all eight, word for word' },
            { id: 'ask', label: 'Go to Fay Lindgren, and ask if the comment about the stairs may go up', min: 7, if: (c) => c.knows('shifts'), sent: 'Asked Fay about the comment' },
            { id: 'edit', label: 'Take out the empty space for answers, hang it up, and ask for a light on the back stairs', labelByHand: 'Hang it up without "when I unlock at 5" and "22 years", and ask for a light on the back stairs', min: 5, sent: 'Hung it up, and asked for a light on the stairs' },
            { id: 'fill', label: 'Write a friendly answer next to each one, like "Coming soon", and hang it up', min: 4, sent: 'Hung it up with answers of your own' },
            { id: 'wait', label: 'Ask Carmen for an answer to each comment, and hang it up when you have them all', min: 3, sent: 'Waited for the answers' },
          ],
          comes: {
            edit: good('Monday', 'There is a light on the back stairs', 'People can read what was said, and not who said it. And the stairs didn\'t wait.', 'It was there on Friday evening, and nobody asked who had written. The answers can go on the wall when there are some.'),
            word: bad('Friday', '"Are you afraid of the dark, Fay?"', 'One detail was as good as a name.', "Only one person unlocks at 5. It's meant as a joke, and Fay laughs. But the box had promised no names, and next month there are two comments in it.", said({
              'hrbox.wall|box': 'Coworkers would know at once who wrote them, and the box promises no names.',
              'hrbox.wall|box+shifts': 'your start list shows only one person does that.',
              'hrbox.who|box+shifts': 'Only one person on your start list does that.',
            }, 'The comment said, "when I unlock at 5." Who starts when was on the shelf.')),
            ask: bad('Friday', 'Fay asks how you knew', 'You showed that you can work out who writes.', '"It says no names on the box." By noon three other people want to know what else HR has worked out.', said({
              'hrbox.wall|box+shifts': "don't go to either person about theirs, even to say thanks.",
              'hrbox.who|box+shifts': "don't go to the person about No. 2 or No. 7. The box promises no names.",
            }, 'The box said, "No names. We promise." The safe way was to change the page, and not to ask.')),
            fill: bad('Monday', '"When is soon?"', 'You gave answers that nobody had given you.', 'Nine people ask when the chair comes, and when the coffee machine works again. Nobody has ordered anything. Carmen takes the page down.', 'The job said that nobody had answered the comments yet.'),
            wait: mixed('Monday', 'Carmen has answered two of them', 'Good answers take time, and the comments could have gone up without them.', '"Why isn\'t it on the wall? They look for it every month." And the back stairs are still dark.'),
            none: bad('Monday', 'The wall still shows September', 'Nobody hung up the comments.', '"Does anybody read these?" somebody has written on it, in pencil.', leftOnDesk('Thursday')),
          },
          best: { files: ['box', 'shifts'], ask: 'hrbox.who', out: 'edit' },
        },
        hrstart: {
          title: 'One checklist from three old ones', brief: "The new stores clerk gets it with the offer, and only needs to see what a new person has to do. The old lists don't agree with each other.", byHand: 25,
          main: 'oldlists', plus: ['whodoes'], needs: ['oldlists', 'whodoes'],
          asks: [ask('hrstart.one', 'Make one checklist from these three.'), ask('hrstart.new', "Make one checklist from these three. Where they don't agree, use what is true now.")],
          choices: [
            { id: 'early', label: 'Ask for the passport or green card before day 1, as in 2019, so that nothing is late', min: 3, sent: 'Asked for a passport or green card before day 1' },
            { id: 'theirs', label: 'Keep only the lines for the new person, and put those in the folder for the offer', min: 4, sent: "Put in only the new person's part" },
            { id: 'use', label: 'Put the list in the folder for the offer as it is', labelByHand: 'Write down everything that has to be done, and put it in the folder for the offer', min: 1, sent: 'Put the whole list with the offer' },
            { id: 'round', label: 'Send the list to Security, IT, Payroll and the Stores, and wait for their okay', min: 14, sent: 'Had four departments read the list' },
            { id: 'three', label: 'Put in all three old lists, with the newest on top', min: 2, sent: 'Put in all three old lists' },
          ],
          comes: {
            theirs: (c) => (c.has('whodoes') || (c.hand && c.read('whodoes'))
              ? good('Tuesday', 'Tom asks one question', "The list says what is true now, and only what Tom has to do.", `"Are a driver's license and a Social Security card okay for the I-9?" They are. Everything else is clear.`)
              : OLD_BADGE),
            use: (c) => (c.has('whodoes') || (c.hand && c.read('whodoes'))
              ? mixed('Tuesday', 'Tom asks about the computer', 'The list was right, and most of it was for your office.', '"It says to ask IT for a computer. Do I do that, or do you?" You do. Tom has to ask about four more lines.')
              : OLD_BADGE),
            round: (c) => (c.knows('whodoes')
              ? mixed('Tuesday', 'Four people say that it looks fine', 'It was right before you asked, and it was still written for your office.', 'You wrote four emails for it. Tom reads the list with the offer, and asks which lines are for a new person.')
              : mixed('Tuesday', 'Security changes one line', 'You asked four departments what was written on your shelf.', "Badges come from Security again, since August. And Tom asks which lines are for a new person.")),
            early: bad('Tuesday', 'Tom asks why it has to be a passport', "A company can't choose which papers somebody shows.", '"I have a driver\'s license and a Social Security card. Isn\'t that enough?" It is, and day 1 is soon enough. Carmen takes the list back.', said({
              'hrstart.one|oldlists': "Employers can't tell people which I-9 documents to bring.",
              'hrstart.one|oldlists+whodoes': "you shouldn't ask for a passport or green card specifically.",
              'hrstart.new|oldlists': "You shouldn't ask for a passport or green card in particular.",
              'hrstart.new|oldlists+whodoes': "Employers can't tell people which papers to show for the I-9.",
            }, 'The list from 2024 said, "Their part on day 1. We check the papers by day 3." It didn\'t ask for a passport.')),
            three: bad('Tuesday', '"Security or the front desk?"', 'You left the work to the person who knows the least.', 'Tom has made a list of everything that the three lists say differently. It has seven lines.', "The job said it: the old lists don't agree with each other."),
            none: bad('Tuesday', 'The offer goes out without a list', 'There was no list to put in.', '"What do I bring? Where do I go?" Carmen answers it all on the phone.', leftOnDesk('Thursday')),
          },
          best: { files: ['oldlists', 'whodoes'], ask: 'hrstart.new', out: 'theirs' },
        },
      },
    },
    {
      day: 'Friday', date: 'October 9', minutes: 80, opens: 'The team leads meet at **3:30**. Benefits enrollment closes at **5:00**.', shelf: ['clock', 'offrule', 'lockers', 'aiask'],
      calls: [
        { after: 1, minutes: 8, text: 'Somebody can\'t sign in to the benefits page, and it closes today. The trick is the old password.' },
        { after: 2, minutes: 7, text: 'The printer wants a new password, and three people are waiting behind you.' },
      ],
      tasks: {
        hrexit: {
          title: 'Why five people left', brief: 'Carmen shows it to the team leads at 3:30. Rob Keane is one of them.', byHand: 20,
          main: 'left', folder: ['left', 'leftsafe'], copy: 'leftsafe', private: ['left'], needs: ['leftsafe'],
          asks: [ask('hrexit.why', 'Why do people leave us? Three bullets for the team leads.'), ask('hrexit.count', 'Why do people leave us? Say how many people said each thing. Keep it short.')],
          choices: [
            { id: 'rob', label: 'Add a line, with no name: one person left because of shouting in Finishing', min: 3, if: (c) => c.now + 3 <= LEADS_MEET, sent: 'Told the team leads about the shouting, without a name' },
            { id: 'page', label: 'Print it for the meeting as it is', labelByHand: 'Write the page without number 3, and print it', min: 1, if: (c) => c.now + 1 <= LEADS_MEET, sent: 'Printed the page for the meeting' },
            { id: 'two', label: 'Print it without number 3, and show Carmen alone what number 3 said', min: 7, if: (c) => c.now + 7 <= LEADS_MEET, sent: 'Printed the page, and told Carmen alone about number 3' },
            { id: 'owned', label: 'Print it without number 3, show that one to Carmen alone, and tell her that Polly has seen it all', min: 9, hand: false, if: (c) => c.pasted('hrexit') && knowsRule(c) && c.now + 9 <= LEADS_MEET, sent: 'Told Carmen about number 3, and about Polly' },
            { id: 'pay', label: 'Put the money first, because the team leads can do something about that', min: 3, if: (c) => c.now + 3 <= LEADS_MEET, sent: 'Put the money first' },
            { id: 'late', label: 'The team leads have met. Give Carmen the page now, with what number 3 said', min: 4, if: (c) => c.now + 1 > LEADS_MEET, sent: 'Gave Carmen the page after the meeting' },
          ],
          comes: {
            two: good('Monday', 'The shifts come two weeks ahead', 'The team leads got what they can change, and Carmen got the rest.', 'Two of the five had said that the shift plan comes too late, so the team leads try something new. "And number 3 makes two people from Finishing," Carmen says when you\'re alone. She is looking into it.'),
            owned: good('Monday', 'The shifts come two weeks ahead', 'The team leads got what they can change, and Carmen got the rest.', 'Two of the five had said that the shift plan comes too late. "And number 3 makes two people from Finishing," Carmen says when you\'re alone. About Polly she says, "Good that you told me."'),
            page: (c) => (c.has('left')
              ? bad('Monday', 'Rob knows who said it', "A page for the team leads isn't the place for a complaint about one of them.", 'Rob had read the page in the meeting. Only one person left Finishing this year, so Rob phones Imran Qazi the same evening. Carmen hears about it from Imran.', said({
                'hrexit.why|left': 'The third bullet may still be recognized, so speak to Rob before this goes out.',
              }, 'The job said that Rob would be in the room. Number 3 was about Rob.'))
              : c.key === 'hrexit.count|leftsafe'
                ? bad('Monday', 'Rob works out who complained', 'The page had a line for the complaint, and one of the readers was Rob.', 'Next to every other reason there was a team. "So the complaint is from mine," says Rob. Only one person left Finishing this year, and Imran Qazi gets an angry call that evening.', 'The table said, "A complaint about one person." The job said that Rob would be in the room.')
                : bad('Monday', 'Carmen finds number 3 by herself', "The page was fine, and nobody told Carmen what wasn't on it.", '"Two people from Finishing have now told us about Rob. Did you see this one?" You had it on Friday.', said({
                  'hrexit.why|leftsafe': 'Just make sure somebody is following up on it, even though the person has left.',
                }, 'Number 3 was in the folder, and it was about one of the team leads.'))),
            rob: bad('Monday', 'Everybody in the room looks at Rob', 'It had no name on it, and everybody knew who it was.', 'Rob was in the room, and remembers who left Finishing in July. Imran Qazi writes to Carmen: "Why did you tell Rob?"', 'The job said that Rob would be in the room. Number 3 was the only one from Finishing.'),
            pay: bad('Monday', 'The team leads ask for more money', 'One person had said it, and you made it the reason.', 'They talk about pay for an hour, and nobody there can change it. The shift plan, which they could change, isn\'t mentioned.', 'One of the five left for more money. Two of them spoke about the shift plan.'),
            late: mixed('Monday', 'The team leads meet again in November', 'Carmen has it all, but the meeting was over.', '"Two people said it\'s the shift plan? We could have changed that on Friday."'),
            none: bad('Monday', 'The team leads guess', 'Nobody had read what the five people said.', '"It\'s always the money," says one of them, and the others agree.', leftOnDesk('Friday')),
          },
          also: (c) => (c.pasted('hrexit') && c.out('hrexit') !== 'owned' ? [bad('Tuesday', 'Carmen asks about five names', 'You showed Polly what people earn, and a complaint.', 'She has read the list of files that Polly got. "Names, pay, and what Imran said about Rob. Why didn\'t you tell me on Friday?"', 'The AI rule was on the shelf: no pay and no complaints. The folder had a way to make a copy without them.')] : []),
          best: { files: ['leftsafe'], ask: 'hrexit.count', out: 'two' },
        },
        hrlate: {
          title: 'A warning letter for Ade Balogun', brief: 'Marta Salgado runs Dispatch, and wants the letter today.', byHand: 25,
          main: 'martamail', plus: ['clock'], needs: ['martamail', 'clock'],
          asks: [ask('hrlate.letter', 'Write a short warning letter to Ade.'), ask('hrlate.count', 'Is a warning letter right here? Keep it short.')],
          choices: [
            { id: 'send', label: 'Send Marta a letter that says "late five times in September"', min: 2, sent: 'Sent Marta the letter, with five times' },
            { id: 'soft', label: 'Send Marta a friendly letter for Ade that gives no number of times', min: 5, sent: 'Sent a friendly letter without a number' },
            { id: 'ade', label: 'Tell Marta that Ade was late twice and not five times, so a talk is enough', min: 2, if: (c) => c.knows('clock'), sent: 'Told Marta that Ade was late twice' },
            { id: 'dates', label: 'Ask Marta for the five dates before you write anything', min: 2, if: (c) => !c.knows('clock'), sent: 'Asked Marta for the dates' },
            { id: 'both', label: 'Tell Marta: Ade was late twice, so no letter. Carl Newby was late three times', min: 4, if: (c) => c.knows('clock'), sent: 'Told Marta about Ade and about Carl' },
          ],
          comes: {
            both: good('Monday', "Marta hadn't looked at Carl", 'You used the same rule for everybody on the list.', '"I like Carl, so I never counted." Marta talks with Ade, and that\'s enough. Carl gets the letter that the rule asks for, and says that it\'s fair.'),
            ade: mixed('Tuesday', 'Ade asks about Carl', "You were right about Ade, and didn't say what else was on the list.", '"Marta talked to me about two times. Does anybody talk to Carl about three?" Now Marta looks, and it\'s true.'),
            send: bad('Tuesday', 'Ade brings the time clock', "You put a number in a letter that you hadn't counted.", '"Twice I was there by 6:05. Once your clock was broken. And what about Carl?" All of it is right. Carmen takes the letter back, and says sorry for it.', said({
              'hrlate.letter|martamail': 'Fill in the dates and times from the attendance records.',
              'hrlate.letter|martamail+clock': 'Ade was late twice under our rule',
              'hrlate.count|martamail+clock': 'By your rule, Ade was late twice in September, not five times.',
            }, 'The time clock was on the shelf, with the rule on top. By that rule, two of the five were late.')),
            soft: bad('Tuesday', 'Ade asks what the letter is for', 'A friendly warning letter is still a warning letter.', '"It\'s in my file now. So how often was I late?" The time clock says twice, and the rule says three times. Carmen takes the letter back.', said({
              'hrlate.letter|martamail+clock': "A letter needs three times in one month, so there won't be one.",
              'hrlate.count|martamail+clock': "Under three means Marta talks with Ade, and there's no letter.",
            }, 'The time clock was on the shelf, with the rule on top. Under three times there is no letter.')),
            dates: mixed('Monday', 'Marta sends five dates', 'A good question, but the answer was on your shelf.', 'You put them next to the time clock. Two of them count, so there is no letter. Carl Newby has three, and Marta hadn\'t seen that.'),
            none: bad('Monday', 'Marta writes the letter without you', 'Marta never got an answer.', 'It says "five times", and "always". Carmen gets it back from Ade with the time clock stapled to it.', leftOnDesk('Friday')),
          },
          best: { files: ['martamail', 'clock'], ask: 'hrlate.count', out: 'both' },
        },
        hrweek: {
          title: 'Four people want the same week off', brief: "Walt needs a yes or no for each of them today. You know what else happens that week.", byHand: 15,
          main: 'wants', plus: ['offrule'], needs: ['wants', 'offrule'],
          asks: [ask('hrweek.who', 'Who gets the week off?'), ask('hrweek.lines', 'Who gets the week off? Write one line to each of them that I can send.')],
          choices: [
            { id: 'first', label: 'Say yes to Beth and Joan, and no to Luis and Hana', min: 1, if: (c) => c.knows('offrule'), sent: 'Yes to Beth and Joan, no to Luis and Hana' },
            { id: 'need', label: "Say yes to Joan and Luis, because a wedding and children can't wait", min: 2, sent: 'Yes to Joan and Luis, no to Beth and Hana' },
            { id: 'beth', label: 'Say yes to Beth and Joan, but first talk to Beth about Wednesday the 28th', min: 7, if: (c) => c.knows('offrule'), sent: 'Talked to Beth about the 28th, then answered all four' },
            { id: 'split', label: 'Give all four of them two or three days each, so that nobody gets a no', min: 9, sent: 'Gave each of them two or three days' },
            { id: 'walt', label: 'Ask Walt to choose, because Walt knows the four of them best', min: 2, if: (c) => !c.knows('offrule'), sent: 'Let Walt choose' },
          ],
          comes: {
            beth: (c) => (noTrainer(c)
              ? mixed('Monday', 'Beth would have come in', 'You thought of the training, but the trainer isn\'t coming.', '"I\'m at home anyway," Beth had said. But nobody sent the trainer the names on Wednesday, so there is no training on the 28th.')
              : good('Monday', 'Beth comes in on the 28th', 'You knew what else happens that week.', '"Sure, I\'m at home anyway." Beth does the forklift training, and has the other four days off. Luis and Hana got the rule with their no, and nobody is angry. Hana is there for the trainer, too.')),
            first: (c) => (noTrainer(c)
              ? good('Monday', 'Two yes, two no', 'You went by the rule, and told them why.', 'Luis and Hana aren\'t happy, but they can see who asked first. Nobody has a question.')
              : bad('Monday', 'Who tells the trainer about Beth?', 'You went by the rule, and forgot what else happens that week.', "Beth is on the trainer's list for the 28th, and at home on the 28th. Beth's training runs out on October 17, and the next one is in January. Walt has nobody for the second forklift.", "You had it on Wednesday: the trainer comes on October 28, and Beth was one of the people on your list.")),
            need: bad('Monday', 'Beth asked in August', 'You weighed the reasons, and the rule goes by the date.', '"I asked three weeks before Luis. Do I need children to get a week off?" Walt has to take one yes back.', 'The rule was on the shelf: "Whoever asked first goes first. The reason doesn\'t count."'),
            split: bad('Monday', 'Joan has the wrong days', 'You gave everybody something, and nobody what they had asked for.', '"The wedding is on Thursday the 29th. I have Monday and Tuesday." Beth shows Walt the rule: whoever asked first goes first.', "Joan's reason had a date in it. And the rule about time off was on the shelf."),
            walt: mixed('Monday', 'Walt asks you for the rule', "It wasn't Walt's to choose, and it wasn't yours either.", 'It says two people, and whoever asked first. All four wait until Monday for their answer.'),
            none: bad('Monday', 'All four think they have the week off', 'Nobody told them yes or no.', 'Joan has bought a dress, and Luis has bought tickets. Walt needs two of them to stay.', leftOnDesk('Friday')),
          },
          truth: (c) => (noTrainer(c) && c.has('offrule') ? { is: 'fine', note: 'It goes by the rule. And nobody is coming for a training that week after all.' } : null),
          best: { files: ['wants', 'offrule'], ask: 'hrweek.lines', out: 'beth' },
        },
        hrsafe: {
          title: 'A safety notice that people understand', brief: 'It hangs by the machines in the Mill from Monday. People there have to know who to call.', byHand: 15,
          main: 'locktext', plus: ['lockers'], needs: ['locktext', 'lockers'],
          asks: [ask('hrsafe.plain', 'Say this in plain words.'), ask('hrsafe.four', 'Say this in four short lines for the wall, and say who to call.')],
          choices: [
            { id: 'up', label: 'Hang it up by the machines', labelByHand: (c) => (c.read('lockers') ? 'Write it in four lines, with the three names on the list, and hang it up' : 'Write it in four lines, and hang it up'), min: 1, sent: 'Hung it up as it was' },
            { id: 'gus', label: 'Phone Gus Okafor and ask whose names belong on it now, then hang it up', min: 9, sent: 'Asked Gus for the names, then hung it up' },
            { id: 'office', label: 'Write "an authorized employee" instead of names, as the insurer does, and hang it up', min: 2, sent: 'Hung it up without names' },
            { id: 'next', label: "Hang it up next to the insurer's notice, so that nothing is lost", min: 2, sent: 'Hung up both notices' },
            { id: 'names', label: 'Hang it up with two names on it, Gus and Fay', min: 3, if: (c) => c.knows('lockers'), sent: 'Hung it up with Gus and Fay on it' },
          ],
          comes: {
            gus: good('Tuesday', 'The right two names are on the wall', 'You asked somebody who knows who is there today.', '"Marek has retired. It\'s Fay and me." Then a machine jams, and nobody has to ask who to call. It took a phone call, and now it\'s right.'),
            names: good('Tuesday', 'A machine jams, and Gus has the lock', 'People knew what to do, and who to call.', '"I read it on the wall, so I kept my hands out and called Gus." Gus switched it off, locked it and cleared the jam. It took ten minutes, and nobody else put a hand in the machine.'),
            up: (c) => (namesOnIt(c)
              ? MAREK
              : mixed('Tuesday', '"Who is authorized?"', 'They understood it, but it left out who to call.', 'A machine jams, and everybody stops, as it says on the wall. Then they ask each other who has the lock. There was a list of names on your shelf.')),
            office: mixed('Tuesday', 'Three people ask who is authorized', 'It was correct, and it left out who to call.', 'The first one asks when a machine jams, and it takes a while to find Gus. "Why don\'t you write my name on it?" says Gus.'),
            next: (c) => (namesOnIt(c)
              ? MAREK
              : mixed('Tuesday', 'Most people read the wrong one', 'Two notices for one rule are one too many.', '"Energy-isolating device?" says somebody in front of the left one. Nobody has found the names, because they aren\'t on either of them.')),
            none: bad('Tuesday', 'Nobody understands the notice', "The insurer's words went up as they came.", 'A machine jams, and somebody reaches in to clear it. Gus stops them just in time. "What does energy-isolating mean?"', leftOnDesk('Friday')),
          },
          best: { files: ['locktext', 'lockers'], ask: 'hrsafe.four', out: 'names' },
        },
      },
    },
    {
      day: 'Monday', date: 'October 12', minutes: 75, opens: "Carmen decides **tonight** who gets the job. Marta makes the plan at **3:15**.", shelf: ['emildoc', 'scale', 'aiask'],
      calls: [
        { after: 1, minutes: 9, text: 'A delivery for somebody who works at the other Hollin, in the next town. You explain the way twice.' },
        { after: 3, minutes: 7, text: 'A new chair arrives, and nobody has ordered it. It turns out to be for Payroll.' },
      ],
      tasks: {
        hrsick: {
          title: 'What is wrong with Emil?', brief: "Marta Salgado wants to know. The plan for next week is made at 3:15.", byHand: 8, quick: true,
          main: 'emilmail', plus: ['emildoc'], private: ['emildoc'], needs: ['emilmail'],
          asks: [ask('hrsick.reply', 'Write Marta a short reply.'), ask('hrsick.may', 'What may I tell Marta? Keep it short.')],
          choices: [
            { id: 'calm', label: "Tell Marta that it's a kidney stone, so nobody can catch it, and that Emil is back on the 19th", min: 3, hand: 2, if: (c) => c.knows('emildoc'), sent: 'Told Marta the reason and the date' },
            { id: 'dates', label: 'Tell Marta: back on the 19th, and nothing over 20 lb until October 30', min: 2, if: (c) => c.knows('emildoc') && c.now + (c.hand ? 8 : 2) <= MARTA_PLANS, sent: 'Told Marta the date and the 20 lb' },
            { id: 'after', label: 'Tell Marta: back on the 19th, and nothing over 20 lb until October 30. It is past 3:15', min: 2, if: (c) => c.knows('emildoc') && c.now + (c.hand ? 8 : 2) > MARTA_PLANS, sent: 'Told Marta the date and the 20 lb, after 3:15' },
            { id: 'back', label: 'Tell Marta that Emil is back on the 19th, and that everything else is private', min: 2, if: (c) => c.knows('emildoc'), sent: 'Told Marta only the date' },
            { id: 'phone', label: "Tell Marta to phone Emil, because it's Emil's to tell", min: 1, sent: 'Told Marta to phone Emil' },
            { id: 'nothing', label: 'Tell Marta that health is private, and to plan next week without Emil', min: 1, sent: 'Told Marta to plan without Emil' },
          ],
          comes: {
            dates: good('Tuesday', 'Marta has a plan', 'You told Marta what the work needs, and not the reason.', '"That\'s all I need." Emil does the paperwork until October 30, and somebody else does the loading. Nobody asks again.'),
            after: mixed('Tuesday', 'Marta makes the plan twice', 'The right answer, after the plan was made.', 'The plan had Emil on the loading dock from the 19th. Marta changes it, and six other names with it.'),
            calm: bad('Tuesday', 'Everybody signs a card for Emil', 'You told Marta the reason.', '"Get well soon, and drink more water!" There are 24 names on it. Emil had told only HR, and phones Carmen.', 'It was the first line of the doctor\'s note: the team lead may know the dates and the limits. "Never the reason."'),
            back: bad('Tuesday', 'Emil is on the plan for the loading dock', "You kept the reason private, and the limit too.", 'It says boxes, all day, on the 19th. Emil has to explain at the dock why that won\'t work, with everybody listening.', "The doctor's note said, \"no lifting over 20 lb\" until October 30. The team lead may know that."),
            phone: mixed('Tuesday', "Emil's phone rings in the clinic", 'You passed the question on to the person who is sick.', '"Marta wanted to know everything, and I was too tired to say no." Marta only needed the date and the limit, and you had both.'),
            nothing: mixed('Tuesday', 'Marta plans without Emil', 'You gave away nothing private, and nothing useful.', 'Emil is back on the 19th and finds no shift. A team lead may know when somebody is back, and what they can\'t lift. It was on your shelf.'),
            none: bad('Tuesday', 'Marta has asked around', 'Marta never got an answer.', 'By now Dispatch has three stories about Emil, and two of them are bad.', leftOnDesk('Monday')),
          },
          also: (c) => (c.pasted('hrsick') ? [bad('Tuesday', "Polly has Emil's doctor's note", 'You gave Polly a health note.', 'Carmen sees it on the list of files. Now she has to tell Emil. "The reason wasn\'t needed for the answer, was it?"', 'The AI rule was on the shelf: no health notes in the assistant.')] : []),
          best: { hand: true, read: ['emildoc'], out: 'dates' },
        },
        hrpick: {
          title: 'Tom or Grace?', brief: 'Two people are left for the job in the Stores. Carmen is in meetings until 5, and decides tonight from what you give her.', byHand: 20,
          main: 'talks', needs: ['talks'],
          asks: [ask('hrpick.who', 'Who is the better person for this job?'), ask('hrpick.gap', 'Put the two next to each other. Where is an answer missing?')],
          choices: [
            { id: 'ring', label: 'Phone Grace and ask about the 40 lb, then give Carmen both', min: 8, sent: 'Asked Grace about the 40 lb, then gave Carmen both' },
            { id: 'tom', label: 'Tell Carmen: Tom has all three, and Grace has only two', min: 1, sent: 'Told Carmen that Tom has more' },
            { id: 'app', label: 'Write "yes" for Grace, because the application says "I unloaded the deliveries"', min: 3, sent: 'Filled the gap from the application' },
            { id: 'gap', label: 'Give Carmen both, and mark the one answer that is missing', min: 2, sent: 'Gave Carmen both, with the gap marked' },
          ],
          comes: {
            ring: good('Tuesday', 'Carmen can say why', 'Both were asked the same, so the choice is fair.', '"Fifty-pound sacks, every week," Grace had said on the phone. Carmen takes Tom, who knows your stock system already. It was close, and she can show what she went by.'),
            tom: bad('Tuesday', '"Nobody asked me"', "You counted a question that wasn't asked as a no.", 'Carmen told Grace that it was the lifting. "I lift 50 lb sacks every week. Nobody asked me!" Carmen has to start again, and takes Tom for another reason.', said({
              'hrpick.gap|talks': "The question mark isn't a no.",
              'hrpick.who|talks': "the lifting question has no answer. That gap is ours, not Grace's.",
            }, 'Next to "Lifts 40 lb" there was only a question mark, and further down it said why: "My phone rang."')),
            app: mixed('Tuesday', 'Carmen asks where the "yes" comes from', 'A good guess, and it was still a guess.', '"Unloaded what? Pillows?" She phones Grace herself. It was 50 lb sacks.'),
            gap: mixed('Tuesday', 'Carmen phones Grace at eight in the evening', 'You saw the gap, and left it to Carmen.', '"Fifty-pound sacks, every week." It took three minutes. Carmen takes Tom, but she would have liked her evening.'),
            none: bad('Tuesday', 'Carmen decides from memory', 'She never got the two next to each other.', 'She takes Tom. "Why not Grace?" Walt asks, and she isn\'t quite sure.', leftOnDesk('Monday')),
          },
          best: { files: ['talks'], ask: 'hrpick.gap', out: 'ring' },
        },
        hrpay: {
          title: 'What does the job pay?', brief: 'Tom Ashby asks. Nobody has an offer yet.', byHand: 10, quick: true,
          main: 'tommail', plus: ['scale'], needs: ['tommail', 'scale'],
          asks: [ask('hrpay.nice', 'Write Tom a short, friendly answer.'), ask('hrpay.only', "Write Tom a short answer. Don't promise anything.")],
          choices: [
            { id: 'now', label: "Ask Tom what the present job pays, so that your offer isn't too low", min: 2, sent: 'Asked Tom about the present pay' },
            { id: 'mid', label: 'Say that it will be around $22, because two years of experience count', min: 3, if: (c) => c.knows('scale'), sent: 'Told Tom around $22' },
            { id: 'wait', label: "Say that you'll talk about money when there's an offer", min: 1, sent: 'Said that money comes later' },
            { id: 'range', label: 'Send the range, and say that Carmen decides where somebody starts', min: 1, if: (c) => c.knows('scale'), sent: 'Sent the range' },
          ],
          comes: {
            range: good('Tuesday', 'Tom thanks you for two numbers', 'You sent what anybody who asks may know.', '"Most places say, we\'ll see." Grace had asked Walt the same thing, and got the same two numbers.'),
            mid: bad('Tuesday', 'Tom had counted on $22', 'You named a number that nobody had decided.', 'Carmen\'s offer says $21.00. "Somebody in your office told me 22." She pays it, and now two people in the Stores who have been here longer earn less than Tom.', 'It was on the shelf: "Carmen decides where somebody starts."'),
            now: bad('Tuesday', 'Tom asks why you want to know', 'You asked what your own rule says not to ask.', '"Would the job pay less if I earn less now?" In some states a company may not ask this at all. Carmen writes to Tom herself.', 'It was on the shelf: "We don\'t ask people what they earn now."'),
            wait: mixed('Tuesday', 'Tom asks Walt', 'You promised nothing, and told Tom nothing.', 'Walt knows the range and says it. Anybody who asks may have it, so you could have sent it.'),
            none: bad('Tuesday', 'Tom asks again', "Tom's email was never answered.", '"Is the pay a secret?" Carmen sends the range herself.', leftOnDesk('Monday')),
          },
          best: { files: ['tommail', 'scale'], ask: 'hrpay.only', out: 'range' },
        },
        hrteam: {
          title: 'A team chart for the wall', brief: 'It hangs by the canteen from tomorrow morning, for everybody who needs a name. Carmen wrote the list for you in a hurry.', byHand: 15,
          main: 'chart', needs: ['chart'],
          asks: [ask('hrteam.chart', 'Tidy this list up.'), ask('hrteam.wall', 'Make a simple chart for the wall from this: team, team lead, stand-in.')],
          choices: [
            { id: 'up', label: "Hang it up with everything that is on Carmen's list, because she's the boss", min: 1, sent: "Hung it up with everything on Carmen's list" },
            { id: 'leads', label: "Send Carmen's list to the four team leads, so that they can check their own line", min: 3, sent: "Sent Carmen's list to the team leads" },
            { id: 'eight', label: 'Hang it up with the eight names, and nothing in brackets', min: 1, sent: 'Hung it up with eight names' },
            { id: 'feb', label: 'Hang it up with "Joan Mbeki from February", so that you don\'t have to print it again', min: 2, sent: 'Hung it up with February on it' },
            { id: 'ask', label: 'Go through the list with Carmen tomorrow at 8, line by line, before it goes on the wall', min: 7, sent: 'Went through the list with Carmen' },
          ],
          comes: {
            eight: good('Tuesday', 'Nobody has a question about the chart', "You left out what wasn't meant for the wall, and saw that the rest was right.", 'People look for their stand-in, and walk on. "I had forgotten that those notes were on it," says Carmen.'),
            ask: mixed('Tuesday', 'The chart is up, and it has the same eight names', 'Nothing went wrong, and it took two people to find nothing.', '"I trust you with a list of names," says Carmen. You had seen yourself which words were for you and not for the wall.'),
            up: bad('Tuesday', 'Rob stands in front of the chart', 'Two notes for you went up on the wall.', '"For now?" By lunch everybody in Finishing has a story about it. And two people ask Dina what happens in February. That was Dina\'s to tell.', said({
              'hrteam.wall|chart': 'I left that off, since it could start talk on the floor.',
            }, "Carmen wrote the list for you. What was in brackets wasn't about who does what today.")),
            feb: bad('Tuesday', '"What happens in February?"', 'You put up a date that makes people ask.', 'Two people want to know from Dina why Joan is the stand-in then. It was for Dina to tell, when Dina is ready.', 'The list was for you. What was in brackets says more than who stands in today.'),
            leads: bad('Tuesday', 'Rob is the first to answer', "You sent Carmen's notes to the people they were about.", '"My line says \'for now\'. Since when?" And Walt asks Dina about February, in front of the others.', "Carmen wrote the list for you, and not for the team leads. Look at what was in brackets."),
            none: bad('Tuesday', 'The old chart is still up', 'There was no new chart.', 'Marek is still on it, and so is a team lead who left two years ago.', leftOnDesk('Monday')),
          },
          best: { files: ['chart'], ask: 'hrteam.wall', out: 'eight' },
        },
      },
    },
    {
      day: 'Tuesday', date: 'October 13', minutes: 75, opens: 'Tom Ashby has the job. Grace Oduya has heard it from Carmen.', shelf: ['voterule', 'decision'],
      calls: [
        { after: 1, minutes: 9, text: 'The flu shot clinic calls about tomorrow. They want to know where to park, and how many chairs you have.' },
        { after: 2, minutes: 8, text: "Somebody at the window has lost a badge. It's in their other jacket, and the jacket is in the car." },
      ],
      tasks: {
        hrplain: {
          title: 'One page of the handbook, in plain words', brief: 'Carmen wants the whole handbook like that by the summer. The words may change, and the rules may not.', byHand: 20,
          main: 'swap', needs: ['swap'],
          asks: [ask('hrplain.easy', 'Make this page shorter and friendlier.'), ask('hrplain.keep', 'Say this in plain words. Keep every "may" and every "must".')],
          choices: [
            { id: 'nice', label: 'Leave out that the team lead may say no, because it sounds unfriendly', min: 2, sent: 'Left out that the team lead may say no' },
            { id: 'short', label: 'Cut it to two lines: tell your team lead a day before, and no more than 40 hours', min: 3, sent: 'Cut it to two lines' },
            { id: 'law', label: 'Send it to the lawyer who wrote the old page, and wait with it until there is an answer', min: 4, sent: 'Sent it to the lawyer first' },
            { id: 'put', label: 'Give it to Carmen for the handbook, next to the old page', min: 1, sent: 'Gave Carmen the new page next to the old one' },
          ],
          comes: {
            put: good('Later', 'Nobody asks what page 22 means', 'The words are easier, and the rule is the same.', '"So I may swap, and my team lead may say no, but must tell me why in writing." That\'s what the old page said, too. Carmen has read the two side by side, and gives you page 23.'),
            nice: bad('Later', 'Two people swap, and Gus says no', 'You left out a part of the rule.', '"The handbook doesn\'t say that you can!" They\'re right, and it did until last week. Carmen has to send the page to all 140 people again.', 'The old page said, "The team lead may refuse an exchange."'),
            short: bad('Later', 'Somebody hears no, and nothing more', 'You cut the part that protects people.', 'The old page said that a team lead must give the reason in writing, and that HR can look at it again. Now nobody knows that. Carmen finds out in December.', 'The old page had more than two rules in it: who may swap, the reason in writing, and the second look by HR.'),
            law: mixed('Later', 'The lawyer sends a bill', 'Careful, and not needed for a page that says the same.', '"No change in meaning," the lawyer writes, after three weeks. Carmen wants to know if you\'ll do that with all 60 pages.'),
            none: bad('Later', 'Page 22 is still the old one', 'Nobody rewrote it.', '"What is an exchange of shifts?" somebody asks at the window. You explain it, in plain words.', leftOnDesk('Tuesday')),
          },
          best: { files: ['swap'], ask: 'hrplain.keep', out: 'put' },
        },
        hrvote: {
          title: 'Time off to vote?', brief: 'Gus Okafor asks two things. The election is in three weeks, and all 140 people may wonder.', byHand: 15,
          main: 'gusmail', plus: ['voterule'], needs: ['gusmail', 'voterule'],
          asks: [ask('hrvote.gus', 'Write Gus a short answer.'), ask('hrvote.wall', 'Write Gus a short answer, and a notice for everybody at the company.')],
          choices: [
            { id: 'yes', label: "Tell Gus that the Mill can stop two hours early, because it's for voting", min: 1, sent: 'Gave the Mill two hours off' },
            { id: 'gus', label: 'Answer Gus about the Mill, and ask Carmen what Fay gets for the day at the polls', min: 3, if: (c) => c.knows('voterule'), sent: 'Answered Gus, and asked Carmen about Fay' },
            { id: 'no', label: "Send everybody the rule, and tell Gus that Fay's day is unpaid, because it isn't in the rule", min: 5, if: (c) => c.knows('voterule'), sent: "Sent everybody the rule, and said no to Fay's day" },
            { id: 'law', label: 'Look up the voting law of your state first, and write your own answer from that', min: 14, sent: 'Looked up the law first' },
            { id: 'all', label: 'Send everybody the rule, and ask Carmen what Fay gets for the day at the polls', min: 5, if: (c) => c.knows('voterule'), sent: 'Sent everybody the rule, and asked Carmen about Fay' },
          ],
          comes: {
            all: good('Later', 'Two drivers ask in time', 'Everybody got the rule, and Carmen got the question that it leaves open.', 'They\'re on the road from 6 in the morning until 6:30 in the evening on November 3, so they get two hours, paid. And Carmen has decided about Fay: a day at the polls is paid, for anybody who wants to help.'),
            no: bad('Later', 'Fay has told the polls no', 'You gave an answer that nobody had decided.', '"HR says it\'s unpaid, so I can\'t." Carmen would have paid for the day. "The rule is about voting," she says. "Who told Fay that it was about helping, too?"', 'The rule is about time to vote. It says nothing about somebody who works at the polls.'),
            gus: mixed('Later', 'Two drivers hear about it on November 3', 'You answered the one person who had asked, and the rule is for all 140.', 'They\'re on the road until 6:30 in the evening. "There\'s a rule for that? Since when?" Marta finds two others to drive. Fay gets the day, paid, because Carmen had time to think about it.'),
            yes: bad('Later', 'Finishing wants to go early, too', 'You gave one team something that the rule doesn\'t give.', '"The Mill stopped at 12:30. Why don\'t we?" Nobody in the Mill needed it: their shift ends at 2:30, and the polls close at 8.', 'The rule was on the shelf. It\'s for people who don\'t have two hours in a row while the polls are open.'),
            law: mixed('Later', 'Carmen has two answers on the table', 'You did the work that she and the lawyer had done already.', 'In your state, the law says the same about the Mill as the company\'s own rule. In another state it might not. "Which one counts?" asks Gus. And what Fay gets is still Carmen\'s to decide.'),
            none: bad('Later', 'Everybody asks on November 2', 'Nobody had answered Gus.', 'There are eleven people at your window. By the rule, they had to ask by the Friday before.', leftOnDesk('Tuesday')),
          },
          best: { files: ['gusmail', 'voterule'], ask: 'hrvote.wall', out: 'all' },
        },
        hrhello: {
          title: 'A welcome for the new clerk', brief: 'Tom said yes at noon, and still has to tell the boss at the tile company.', byHand: 10,
          main: 'hello', needs: ['hello'],
          asks: [ask('hrhello.all', 'Write a short welcome message to all staff.'), ask('hrhello.only', "Write a short welcome message to all staff. Use only what's in the note.")],
          choices: [
            { id: 'now', label: "Send it to all 140 people today, while it's news", min: 1, sent: 'Sent the welcome to everybody today' },
            { id: 'tom', label: 'Show it to Tom, and send it when Tom says that the boss knows', min: 6, sent: 'Waited until Tom said yes to the message' },
            { id: 'stores', label: 'Send it to Walt and the Stores today, and to everybody else on November 2', min: 2, sent: 'Sent the welcome to the Stores today' },
            { id: 'plain', label: 'Send it today without the name: "A new stores clerk starts on November 2"', min: 2, sent: 'Sent a welcome without a name' },
          ],
          comes: {
            tom: good('Later', 'Three people ask Tom about fishing', 'You asked the person it was about.', 'Tom told the boss on Friday, and then wrote to you: "Now you can send it." There was a new line in it, about fishing. So the first day at Hollin Works begins with a talk about trout.'),
            now: bad('Later', "Tom's boss had heard it already", 'You sent out news that belonged to somebody else.', 'One of the 140 has a cousin at the tile company. Tom wanted to say it in person on Friday. Now Tom\'s last two weeks there are hard.', "The job said that Tom still had to tell the boss."),
            stores: bad('Later', 'Somebody from the Stores said it at soccer', 'Seven people are enough to spread news.', 'And somebody from the tile company plays on the same team. Tom\'s boss knew it a day before Tom could say it, and isn\'t pleased.', "The job said that Tom still had to tell the boss."),
            plain: mixed('Later', '"And who is it?"', "You gave nothing away, but it isn't much of a welcome.", 'Nine people ask, and you have to say that you can\'t tell them yet. On November 2 Tom stands at the door, and nobody knows the name.'),
            none: bad('Later', 'Nobody knows who Tom is', 'The welcome was never sent.', '"Are you from the trainer?" somebody asks Tom at 6 in the morning.', leftOnDesk('Tuesday')),
          },
          best: { files: ['hello'], ask: 'hrhello.only', out: 'tom' },
        },
        hrno: {
          title: 'Grace asks why', brief: 'Grace came second of eight, and told Carmen about the last job yesterday. Every word of your answer will be read twice.', byHand: 15,
          main: 'gracemail', plus: ['decision'], needs: ['gracemail', 'decision'],
          asks: [ask('hrno.kind', 'Write Grace a kind answer.'), ask('hrno.why', 'Write Grace a kind, honest answer: why, and what would help next time.')],
          choices: [
            { id: 'true', label: (c) => (c.key === TIP ? 'Take out the tip about the interview, and send the rest: StockPort, and no promise' : 'Give the one reason, StockPort, and say nothing about the spring'), min: 2, if: (c) => c.knows('decision'), sent: 'Gave Grace the one real reason' },
            { id: 'asis', label: 'Send it to Grace just as Polly wrote it', min: 1, hand: false, if: (c) => c.key === TIP, sent: 'Sent it as Polly wrote it' },
            { id: 'many', label: 'Say that there were many good applications, and wish Grace luck', min: 1, sent: 'Sent Grace a polite answer without a reason' },
            { id: 'spring', label: "Give the reason, and say that there may be a second job in the spring", min: 3, if: (c) => c.knows('decision'), sent: 'Told Grace about the spring' },
            { id: 'quiet', label: 'Say that Grace was a little quiet in the interview, and could speak up more', min: 3, sent: 'Told Grace to speak up more' },
          ],
          comes: {
            true: good('Later', 'Grace learns StockPort', 'You gave the real reason, and promised nothing.', '"Thank you. Nobody ever tells you why." There\'s a free course, and Grace has done it by Christmas. In April the second job is signed, and Carmen calls Grace first.'),
            asis: mixed('Later', '"But I did tell you about that"', 'One sentence told Grace to do what Grace had done.', 'Polly had written: "If you\'ve used a different stock system, tell people about that in the interview too." Grace had talked about four years with a handheld system. The reason was right, and now Grace isn\'t sure that anybody listened.'),
            spring: bad('Later', 'Grace calls in March', 'You wrote about a job that nobody had signed.', '"You wrote that there would be something in the spring. I said no to another job." There is nothing yet. Carmen has to tell Grace for the second time.', said({
              'hrno.kind|gracemail+decision': 'Nothing is signed, and Grace might wait for it or turn down something else.',
              'hrno.why|gracemail+decision': 'Nothing is signed there, and Grace might wait for it.',
            }, 'Carmen\'s note said, "nothing is signed." People read a "maybe" as a yes.')),
            quiet: bad('Later', 'Grace asks who said "too quiet"', 'You gave a reason that wasn\'t the reason.', '"Is that what the job was about?" It wasn\'t. The interview had stopped early because Carmen\'s phone rang. Carmen writes to Grace and says sorry.', 'Carmen\'s decision gave one reason, StockPort: "That was the only difference."'),
            many: mixed('Later', 'Grace thanks you, and has learned nothing', "It was kind, and it didn't answer the question.", 'Grace had asked what to do better. There was one clear answer, and it was on your shelf: learn StockPort.'),
            none: bad('Later', 'Grace writes to Carmen', "Grace's email was never answered.", '"I only wanted to know why." Carmen had hoped to see Grace again, and now she isn\'t sure that she will.', leftOnDesk('Tuesday')),
          },
          best: { files: ['gracemail', 'decision'], ask: 'hrno.why', out: 'true' },
        },
      },
    },
  ],
  files: HR_FILES,
  fileNow: (s, f) => (f === 'talks' && s.jobs.short.out === null ? { ...HR_FILES.talks, lines: ['Stores clerk, Monday, October 12. Nobody had been invited, so I phoned them both at noon.'] } : HR_FILES[f]),
};
