/** The instructor's Friday to Wednesday, up to the evening before the midterm: what Polly can write for you, and what only you can know or judge. */
import type { Ctx, Result, Week } from '../later';
import { leftOnDesk } from '../words';
import { INSTRUCTOR_FILES } from './instructor-files';

/** Tuesday begins at 2:50, and the copy shop closes at 3:30. */
const COPY_SHOP = 40;
/** Every one of Polly's four answers says that last year's was wrong. */
const TEA = (c: Ctx): string => `The card on the shelf says that a p-value is not the chance that something is a coincidence.${c.hand ? '' : ' And Polly had told you that the old answer was wrong.'}`;
/** Something that takes this long still gets to the copy shop in time. */
const open = (min: number) => (c: Ctx): boolean => c.now + min <= COPY_SHOP;
const shut = (min: number) => (c: Ctx): boolean => !open(min)(c);
/** The letter was written by Polly, who never saw the college rule, so the grade is in it. */
const GRADE = (c: Ctx): string => (c.key && !c.has('inrec') ? ' And the A minus was in it, although nobody had signed for that.' : '');
/** Question 6 has firefighters in it, and so does a review sheet by Polly that never saw the midterm. */
const FIRE = (c: Ctx): boolean => ['use', 'clock'].includes(c.out('inproof') ?? '') && ['inproof.good|inold+inplan', 'inproof.new|inold'].includes(c.s.jobs.inproof.mode === 'hand' ? '' : c.s.jobs.inproof.reply ?? '');
/** Somebody who was told to leave the course isn't studying for its midterm. */
const WHO = (c: Ctx): string => (c.out('intalk') === 'leave' ? 'Tariq' : 'Jonas');

const TWO: Result = { day: 'Later', title: 'Question 3 has two right answers', why: 'You knew what you meant, and the students had to guess.', text: 'Half of them wrote b) and half wrote c). The median is 1, and so is the most common number. You mark 64 papers a second time.', clue: (c) => (c.hand ? 'Look at the ten numbers in question 3: the median and the most common number are both 1.' : 'It was at the top of what Polly wrote: question 3 has two right answers, b) and c).') };

export const INSTRUCTOR_WEEK: Week = {
  first: {
    date: 'October 22',
    opens: 'Class starts at **4:00**.',
    needs: { marks: ['six', 'rubric'], detect: ['essay', 'early'] },
    best: [
      ['marks', { files: ['six', 'rubric'], ask: 'marks.why', out: 'read' }],
      ['detect', { files: ['essay', 'early', 'policy'], ask: 'detect.next', out: 'talk' }],
      ['hw', { files: ['hwk'], ask: 'hw.do', out: 'class' }],
      ['read', { files: ['topic'], ask: 'read.sure', out: 'look' }],
      ['quiz', { files: ['q1'], ask: 'quiz.v2', out: 'work' }],
    ],
  },
  files: INSTRUCTOR_FILES,
  days: [
    {
      day: 'Friday', date: 'October 23', minutes: 75,
      opens: 'No class today. The midterm is next **Thursday**.',
      shelf: ['insyll', 'inrec', 'inasa'],
      calls: [
        { after: 1, minutes: 10, text: 'Somebody has booked your room for the chess club. You find out from the chess club.' },
        { after: 3, minutes: 7, text: 'The phone. The bookstore wants to know how many books you need in January.' },
      ],
      tasks: {
        intime: {
          title: 'Three students want more time',
          brief: 'Homework 5 was due yesterday at 4:00. Whatever you tell one of them, all 64 will know by Monday.',
          byHand: 15, main: 'inmails', plus: ['insyll'], needs: ['inmails', 'insyll'],
          asks: [{ id: 'intime.who', text: 'Who should get more time?' }, { id: 'intime.reply', text: 'Write a short reply to each of the three.' }],
          choices: [
            { id: 'heart', label: 'Three more days for Kwame and Soledad. Jonas had no reason, and loses 10 points a day', min: 3, sent: 'Gave Kwame and Soledad more time' },
            { id: 'rule', label: 'Three more days for Jonas and Soledad. Kwame loses 10 points a day', min: 3, if: (c) => c.knows('insyll'), sent: 'Gave Jonas and Soledad more time' },
            { id: 'all', label: 'Three more days for all of them, and no discussion', min: 2, sent: 'Gave all three more time' },
            { id: 'proof', label: 'Ask each of them for something in writing, and decide on Monday', min: 5, sent: 'Asked all three for proof' },
          ],
          comes: {
            rule: { day: 'Monday', title: 'Two homeworks are in, and nobody argues', why: 'You went by your own syllabus, and not by the saddest email.', text: 'Jonas wrote before 4:00, and your rule asks for no reason. Kwame isn\'t happy, but now saves everything in two places. "At least it\'s the same for everybody."' },
            heart: { day: 'Monday', title: 'Jonas sends you your own syllabus', why: 'You went by the reasons. Your rule asks when they wrote to you.', text: '"It says before it is due, and no reason needed. I wrote at 3:41." Jonas is right. And Kwame got days that your rule doesn\'t give.', clue: 'The rules were on the shelf: no reason needed before 4:00, and a broken computer isn\'t one.' },
            all: { day: 'Monday', title: 'Nine more emails', why: 'You made an exception, and everybody heard about it.', text: 'Nine students lost points in September because of a computer. They have heard about Kwame, and they would like their points back.', clue: 'Your syllabus said, "A computer that breaks isn\'t a reason."' },
            proof: { day: 'Monday', title: 'Soledad sends a photo of a hospital bed', why: 'You asked for proof, and your syllabus says that nobody needs any.', text: '"I didn\'t know what else to send." You close the photo right away. Then you write a long apology.', clue: 'The rule was on the shelf: "You don\'t have to prove it."' },
            none: { day: 'Monday', title: 'Three students are still waiting', why: 'The three emails were never answered.', text: "Jonas and Soledad didn't work on it over the weekend, because they didn't know if it would still count. Kwame has written twice more.", clue: leftOnDesk('Friday') },
          },
          best: { files: ['inmails', 'insyll'], ask: 'intime.reply', out: 'rule' },
        },
        indraft: {
          title: 'Comments on five drafts',
          brief: 'They rewrite them over the weekend. On Tuesday, the writer of D told you that they might leave the course.',
          byHand: 30, main: 'infive', folder: ['infive', 'inasked'], plus: ['inasked'], needs: ['infive', 'inasked'],
          asks: [{ id: 'indraft.kind', text: 'Write a short, kind comment on each draft.' }, { id: 'indraft.first', text: 'Write two sentences on each draft: what to fix first, and how.' }],
          choices: [
            { id: 'send', label: 'Send all five as they are. Each one says clearly what to do next', labelByHand: 'Write down what to fix in each one, and send all five', min: 1, sent: 'Sent all five comments' },
            { id: 'great', label: 'Put "Great start!" above each of the five, and send them', min: 2, sent: 'Put "Great start!" on all five' },
            { id: 'long', label: 'Add everything else that you noticed, so that they can fix it all at once', min: 9, sent: 'Sent five long lists' },
            { id: 'dee', label: 'Start D\'s with what D got right about friends, then send all five', min: 4, sent: 'Told D what was right, then sent all five' },
          ],
          comes: {
            dee: { day: 'Monday', title: 'D has asked forty strangers', why: 'You told somebody who might leave what they had understood.', text: 'The new draft has 40 people, the right percentage, and one proud sentence about friends. Nobody talks about leaving. The other four fixed the one thing that mattered most.' },
            send: (c) => (c.key.startsWith('indraft.kind')
              ? { day: 'Monday', title: 'D has asked forty strangers', why: 'You had asked for something kind, so D heard first what was right.', text: 'The new draft has 40 people, the right percentage, and one proud sentence about friends. Nobody talks about leaving. The other four know what to do, too.' }
              : { day: 'Monday', title: 'Four new drafts are in', why: 'The comments were right, but D heard first what was wrong.', text: 'The writer of D didn\'t change anything. "I thought that I had at least understood the thing with my friends." They had. It was the best sentence in all five drafts.', clue: "You knew that this writer might leave. Their comment began with the mistake." }),
            great: (c) => ({ day: 'Monday', title: 'Five students had a great start', why: 'They all got the same praise, so nobody believed it.', text: `Two of them compared. "You too?" ${c.key.startsWith('indraft.kind') ? 'The writer of D read on, and found the praise that was really for them.' : 'The writer of D didn\'t send a new draft.'}`, ...(c.key.startsWith('indraft.kind') ? { mixed: true } : { clue: 'D had one really good sentence, about asking friends. The praise could have been about that.' }) }),
            long: { day: 'Monday', title: 'All the small things are fixed', why: 'They got nine things to fix, and they began with the easy ones.', text: 'Four drafts have new commas and new titles. C still has no number, and D still says 80%.', mixed: true },
            none: { day: 'Monday', title: 'Five old drafts', why: 'Nobody got a comment before the weekend.', text: '"We didn\'t know what to change, so we didn\'t." The writer of D isn\'t there today.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['infive', 'inasked'], ask: 'indraft.first', out: 'dee' },
        },
        inletter: {
          title: 'A letter for Beatriz',
          brief: 'It has to go today. When the projector died last spring, Beatriz taught the median to the whole back row, with seven shoes.',
          byHand: 30, main: 'inbea', plus: ['inrec'], needs: ['inbea', 'inrec'],
          asks: [{ id: 'inletter.write', text: 'Write this letter of recommendation.' }, { id: 'inletter.gaps', text: 'Write this letter of recommendation. Use only my notes, and leave a gap where I have to add something.' }],
          choices: [
            { id: 'asks', label: 'Ask Beatriz for a time when they led a group, put in "Beatriz told me" and the story, and send it', min: 6, hand: 3, sent: "Sent it with Beatriz's own example" },
            { id: 'clean', label: 'Put in the seven shoes, leave the grade out, and send it', min: 5, if: (c) => !c.hand || c.read('inrec'), sent: 'Sent it with the shoes, and without the grade' },
            { id: 'shoes', label: 'Put in the seven shoes and the A minus, as the form asks, and send it', min: 5, sent: 'Sent it with the shoes and the grade' },
            { id: 'send', label: 'Take out the gaps, and send it. It sounds warm, and it has everything from your notes', labelByHand: 'Write it from your notes, and send it', min: 1, sent: 'Sent the letter without an example' },
          ],
          comes: {
            clean: { day: 'Wednesday', title: 'Beatriz is on the short list', why: 'You wrote what you had seen, and nothing that needed permission.', text: '"They asked me about the shoes." Everybody else had written that their student was a natural leader.' },
            shoes: { day: 'Monday', title: 'Beatriz asks about the A minus', why: 'You gave away a grade, and nobody had signed for it.', text: '"I had wanted to explain the grade myself." The records office writes to you, too. The shoes were perfect.', clue: 'The college rule was on the shelf: a grade goes in only if the student has signed for it. The folder was empty.' },
            asks: (c) => ({ day: 'Monday', title: 'The scholarship people phone you', why: "You were honest, but you wrote about something that you hadn't seen.", text: `"What did you see yourself?" You think of the shoes, a little late, and you tell them on the phone. They write it down by hand.${GRADE(c)}`, mixed: true }),
            send: (c) => ({ day: 'Monday', title: 'The scholarship people write back', why: 'They had asked for an example, and your letter had none that you had seen.', text: `"Could you tell us about one time when Beatriz helped somebody?" You could have, on Friday. Two other students are already on the short list.${GRADE(c)}`, clue: `${c.hand ? 'Your notes had no example of helping others.' : 'Polly had left a gap for an example of helping others.'} Only you knew about the seven shoes.` }),
            none: { day: 'Monday', title: 'Beatriz asks if you sent it', why: 'The letter was never written.', text: 'The website closed on Friday night. Beatriz says that it is all right, and it isn\'t.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['inbea', 'inrec'], ask: 'inletter.gaps', out: 'clean' },
        },
        inpval: {
          title: 'What does "p = 0.03" mean?',
          brief: 'A student saw it in the news. The class reads your answer, and will remember it in November.',
          byHand: 15, main: 'intea', plus: ['inasa'], needs: ['intea'],
          asks: [{ id: 'inpval.easy', text: "Make last year's answer easier to read." }, { id: 'inpval.two', text: 'Explain what p = 0.03 means here, in two sentences without mathematics.' }],
          choices: [
            { id: 'last', label: "Leave last year's answer. It's short, and nobody has ever complained", min: 1, hand: -12, sent: "Left last year's answer" },
            { id: 'post', label: "Post Polly's answer, and take last year's down", labelByHand: "Write two new sentences, and take last year's down", min: 1, sent: "Posted a new answer, and took last year's down" },
            { id: 'both', label: "Post Polly's answer, with last year's under it as the short version", labelByHand: "Write two new sentences, with last year's under them as the short version", min: 3, sent: "Posted a new answer above last year's" },
            { id: 'wait', label: 'Tell them that this comes in November', min: 1, hand: -12, sent: 'Told them to wait until November' },
          ],
          comes: {
            post: { day: 'Monday', title: 'Somebody asks a better question', why: 'The answer was right, so they could think further.', text: '"And how many people drank the tea?" Four others want to know, too. In November, this will be an easy lesson.' },
            last: { day: 'Tuesday', title: 'The tea works, with 97%', why: "Last year's answer had the famous mistake in it.", text: '"Only a 3% chance that it is a coincidence, so it works with 97%." Eleven students have liked that. A p-value says neither of the two, and now you have to take it back.', clue: TEA },
            both: { day: 'Tuesday', title: 'The class has learned the short version', why: 'The short version was wrong, and people remember what is short.', text: '"3% chance of a coincidence" is on the board in the study room now. Your new answer says the opposite, but only a few had read that far.', clue: TEA },
            wait: { day: 'Tuesday', title: 'Somebody else has answered', why: 'They asked now, and they wanted to know now.', text: 'Another student has posted something from a video. It is half right. You will clear it up in November.', mixed: true },
            none: { day: 'Tuesday', title: 'The tea works, with 97%', why: "Last year's answer was still on the page, and it was wrong.", text: '"Only a 3% chance that it is a coincidence, so it works with 97%." Eleven students have liked that.', clue: leftOnDesk('Friday') },
          },
          best: { files: ['intea'], ask: 'inpval.two', out: 'post' },
        },
      },
    },
    {
      day: 'Monday', date: 'October 26', minutes: 75,
      opens: 'The midterm is on **Thursday**.',
      shelf: ['insyll', 'inplan'],
      calls: [
        { after: 1, minutes: 9, text: 'A colleague can\'t open a file. It is the picture of a file.' },
        { after: 3, minutes: 6, text: 'A student asks if they may bring their dog to the midterm. The dog is very quiet.' },
      ],
      tasks: {
        inweigh: {
          title: 'Is 68.5 the right grade?',
          brief: "Amara Diallo doesn't think so. Amara had the flu on the day of quiz 2, and told you that same morning.",
          byHand: 15, main: 'inamara', plus: ['insyll'], needs: ['inamara', 'insyll'],
          asks: [{ id: 'inweigh.now', text: "What is Amara's grade so far?" }, { id: 'inweigh.steps', text: "What is Amara's grade so far? Show the steps." }],
          choices: [
            { id: 'page', label: 'Tell Amara that 68.5 is right. The course page does the math', min: 2, hand: -5, sent: 'Told Amara: 68.5' },
            { id: 'seven', label: 'Tell Amara that the email is right. It is 78, without the 0', min: 2, sent: 'Told Amara: 78' },
            { id: 'flu', label: "Tell Amara that it is 82. Quiz 2 doesn't count, and the 60 is dropped", min: 3, if: (c) => c.knows('insyll'), sent: 'Told Amara: 82' },
            { id: 'later', label: 'Tell Amara that everything is counted again at the end of the term', min: 1, hand: -12, sent: 'Told Amara to wait for the end of the term' },
          ],
          comes: {
            flu: { day: 'Tuesday', title: 'Amara reads your email twice', why: 'You knew about the flu, and you used your own rule.', text: '"I asked for 78, and you found 82?" You also see why the page was wrong. It doesn\'t drop the lowest quiz, for anybody.' },
            seven: { day: 'Tuesday', title: 'Amara has found four more points', why: "You dropped the day with the flu, and that day didn't count anyway.", text: '"Your syllabus says that a quiz doesn\'t count if I was sick. Then isn\'t the lowest one the 60?" It is. Amara has 82.', clue: (c) => `You knew about the flu. Your syllabus says that such a quiz "doesn't count at all," and the lowest of the others is dropped.${c.has('insyll') ? ' Polly had given you the 82 for that case.' : ''}` },
            page: { day: 'Tuesday', title: 'Amara shows you your syllabus', why: "You trusted the course page, and it doesn't know your rules.", text: 'The page counts the day with the flu as a 0, and it drops nothing. The right number is 82.', clue: 'Your syllabus was on the shelf: the lowest quiz is dropped, and a quiz on a sick day doesn\'t count.' },
            later: { day: 'Tuesday', title: 'Amara still doesn\'t know', why: 'It would have been right in December, but the question was about now.', text: 'Amara needs the number this week, for the plan for the spring. So you work it out together in the hallway. It is 82.', mixed: true },
            none: { day: 'Tuesday', title: 'Amara asks again', why: 'The email was never answered.', text: '"Did I do something wrong?" No. The page did. The right number is 82.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['inamara', 'insyll'], ask: 'inweigh.steps', out: 'flu' },
        },
        inchart: {
          title: 'A chart in words, for Yuki',
          brief: 'Yuki Endo can\'t see, and hears the midterm read aloud. The question under the chart is, "What is wrong with this chart?"',
          byHand: 15, main: 'inbars', needs: ['inbars'],
          asks: [{ id: 'inchart.say', text: "Describe this chart for somebody who can't see it." }, { id: 'inchart.all', text: "Describe this chart for somebody who can't see it. Give every number, and say what stands out." }],
          choices: [
            { id: 'short', label: 'Cut it down to one line: four bars, from 62 to 68 percent', min: 2, sent: 'Cut it down to one line' },
            { id: 'facts', label: 'Keep the title, the scale and the bars. Take out what is odd about them', min: 4, sent: 'Kept the facts, and took out the answer' },
            { id: 'use', label: 'Put it into the exam for Yuki. Everything in it is right', labelByHand: 'Write down everything that you see, and put it into the exam', min: 1, sent: 'Used the full description' },
            { id: 'other', label: 'Give Yuki a question without a chart. That is easier for everybody', min: 5, sent: 'Gave Yuki another question' },
          ],
          comes: {
            facts: { day: 'Tuesday', title: 'The Access Office has no questions', why: 'Yuki gets what the others can see, and has to find the mistake alone.', text: 'The reader has tried it out loud. "So Yuki hears the title, the scale and the bars, and then it gets interesting." That is the idea.' },
            use: { day: 'Tuesday', title: 'The Access Office phones', why: 'The description gave away the answer.', text: '"We read the midterm out loud before we use it. The chart comes with the solution. Is that on purpose?" It isn\'t. You write it again.', clue: 'The question was, "What is wrong with this chart?" The description may not say that.' },
            short: { day: 'Tuesday', title: 'The Access Office phones', why: 'Nobody could find the mistake in that one line.', text: '"What is wrong with this chart? We don\'t know either." The title and the scale are missing, and the mistake is in those two.', clue: 'The mistake is in the title and in the scale, which starts at 60. Yuki has to hear both.' },
            other: { day: 'Tuesday', title: 'Yuki would like the chart', why: 'Yuki wanted the same exam as the others, and you gave an easier one.', text: '"Weeks 3 and 4 were my favorites." You write the description after all.', mixed: true },
            none: { day: 'Tuesday', title: 'The Access Office phones', why: "There is no description of the chart.", text: '"There is a picture on page 2. What do we read to Yuki?" You do it on the phone, and you hear yourself give away the answer.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['inbars'], ask: 'inchart.say', out: 'facts' },
        },
        ingroup: {
          title: 'Four names, one project',
          brief: 'The project is worth an 88. Until now, all four always got the same grade. They are in the building until 4:00.',
          byHand: 14, quick: true, main: 'ingrp', plus: ['insyll'], needs: ['ingrp', 'insyll'],
          asks: [{ id: 'ingroup.who', text: 'Who did the work here?' }, { id: 'ingroup.grade', text: 'What grade should each of the four get, and why?' }],
          choices: [
            { id: 'one', label: 'Give all four the 88. A group is a group', min: 1, hand: -12, sent: 'Gave all four an 88' },
            { id: 'typed', label: 'Go by the history of the file: 95 for Bronwyn, 85 for Tariq and Soledad, 60 for Jonas', min: 3, hand: -6, sent: 'Graded by the history of the file' },
            { id: 'meet', label: 'Have all four come by now, and let each of them explain one page', min: 14, sent: 'Let each of the four explain a page' },
            { id: 'write', label: 'Ask each of them to write down who did how much, and decide next week', min: 3, hand: -9, sent: 'Asked all four to write down who did what' },
          ],
          comes: {
            meet: { day: 'Tuesday', title: 'Jonas can explain sixty answers', why: 'You listened to them. No file could tell you that.', text: 'Jonas had stood at the bus stop on two cold mornings, and had asked all sixty people. Bronwyn hadn\'t known. Each of them could explain a page, so all four get the 88, and Bronwyn thinks that\'s fair.' },
            typed: { day: 'Tuesday', title: 'Jonas brings you a shoebox', why: 'You graded the typing, and not the work.', text: 'In the box are sixty sheets of paper, filled in by hand at the bus stop, on two cold mornings. "I did say that I was there." You give all four the 88, and you apologize.', clue: 'Sixty people were asked on paper, and Jonas said, "I was at the bus stop." The history counts only what was typed.' },
            one: { day: 'Tuesday', title: 'Bronwyn asks what the work was for', why: "You didn't find out who can explain the project.", text: 'You don\'t know what the others did, so you have no good answer. "Next time I\'ll do my part, and nothing else."', clue: 'Your syllabus says that everybody can explain every page. You could have asked them.' },
            write: { day: 'Tuesday', title: 'Four pages, four stories', why: 'You asked the right people, but on paper.', text: 'Together they did 190% of the work. You ask them to come by after all, and after ten minutes it is clear. Everybody did something, and all four get the 88.', mixed: true },
            none: { day: 'Tuesday', title: 'Bronwyn writes to you again', why: 'The project has no grade.', text: '"Is there a problem with our work?" There isn\'t one with the work. All four get the 88, and you never found out who did what.', clue: leftOnDesk('Monday') },
          },
          best: { hand: true, out: 'meet' },
        },
        inproof: {
          title: 'A question that everybody gets right',
          brief: 'It is the last one on your midterm. Last year, two students who had never come to class got full points for it.',
          byHand: 25, main: 'inold', plus: ['inplan'], needs: ['inold', 'inplan'],
          asks: [{ id: 'inproof.good', text: 'Is this a good exam question?' }, { id: 'inproof.new', text: 'Write a better question, one that you can only answer if you were in class.' }],
          choices: [
            { id: 'use', label: "Put Polly's question on the midterm", labelByHand: 'Write one about something from class, and put it on the midterm', min: 1, sent: 'Put a new question on the midterm' },
            { id: 'long', label: 'Keep the old one, and ask for at least 300 words. Then they have to show what they know', min: 1, hand: -20, sent: 'Kept the old question, with 300 words' },
            { id: 'keep', label: 'Keep the old one. It is clear, and a few free points keep them calm', min: 1, hand: -22, sent: 'Kept the old question' },
            { id: 'clock', label: 'Answer the new one yourself with a clock next to you, then put it on the midterm', min: 11, hand: 6, sent: 'Tried the new question, then used it' },
          ],
          comes: {
            use: (c) => (c.hand || c.has('inplan')
              ? { day: 'Later', title: 'Question 6 is the one they talk about', why: 'It gave them something new, so they had to think.', text: 'On Thursday evening, nobody has exactly the same answer, and most of them are good. Somebody who never came to class can still get points for it, but not with a sentence from a video.' }
              : c.key.startsWith('inproof.new')
                ? { day: 'Later', title: 'Nobody remembers who said what', why: "Polly didn't know what you had done in class, so it guessed.", text: 'You had filled the gap with ice cream. But part a) also asks for something that somebody said in class, and hardly anybody knows. The other two parts work well.', mixed: true }
                : { day: 'Later', title: 'Question 6 is about ice cream again', why: "Polly didn't know what you had done in class.", text: 'It is a better question than the old one. But the class had a question about ice cream only last week, and many of them remember the best answer.', mixed: true }),
            clock: (c) => (c.hand || c.has('inplan')
              ? { day: 'Later', title: 'Question 6 is the one they talk about', why: 'You had tried it, and it fits.', text: 'You needed four minutes, so they need ten. On Thursday evening, nobody has exactly the same answer, and most of them are good.' }
              : { day: 'Later', title: 'Question 6 is the one they talk about', why: "You tried it yourself, and saw what Polly couldn't know.", text: `You wrote "hot weather" without thinking, and so would they: ice cream was last week.${c.key.startsWith('inproof.new') ? " And you couldn't say who in class had said what." : ''} So you changed it to umbrellas and rain before it went on the midterm. On Thursday evening, most of the answers are good.` }),
            long: { day: 'Later', title: 'You read 19,000 words', why: 'It got longer, and not better.', text: '64 students wrote 300 words each about the difference. It is the same difference every time. Nobody needed your class for it.', clue: 'Students who had never come to class could answer it. More words don\'t change that.' },
            keep: { day: 'Later', title: 'Everybody gets ten points', why: "The question can't tell you who understood something.", text: 'Two students wrote the same sentence from the same video. It is a good sentence, and you still don\'t know what they can do.', clue: 'You knew it from last year: full points for two students who had never come to class.' },
            none: { day: 'Tuesday', title: 'The midterm ends with question 5', why: 'The last question was never decided.', text: 'Page 2 has a chart and an empty half. You write something new at midnight, and it isn\'t your best.', clue: leftOnDesk('Monday') },
          },
          best: { files: ['inold', 'inplan'], ask: 'inproof.new', out: 'use' },
        },
      },
    },
    {
      day: 'Tuesday', date: 'October 27', minutes: 70,
      opens: 'The copy shop closes at **3:30**, and class starts at **4:00**.',
      shelf: ['inplan', 'incal'],
      calls: [
        { after: 2, minutes: 10, text: 'The heating in your classroom is either off or much too hot. Facilities wants to know which one you prefer.' },
        { after: 3, minutes: 6, text: 'Two students come by to ask if you have any questions for them.' },
      ],
      tasks: {
        incomm: {
          title: 'Thirty comments on your course',
          brief: 'They wrote these last week, without names, because you had promised that. At 4:00 you want to tell them what you have read.',
          byHand: 25, main: 'inthirty', needs: ['inthirty'],
          asks: [{ id: 'incomm.four', text: 'Sum these up in four lines.' }, { id: 'incomm.groups', text: 'Put these into groups, with how many said each thing. Then list any that I should deal with today.' }],
          choices: [
            { id: 'top', label: 'Tell the class the three things that came up most, and what you will change', min: 4, sent: 'Answered the three biggest wishes' },
            { id: 'film', label: 'Start with a rule: nobody films another student in this room. Then the three biggest wishes', min: 3, sent: 'Started with a rule about filming' },
            { id: 'who', label: 'Ask whoever wrote number 22 to come and see you alone, so that you can help', min: 1, sent: 'Asked who wrote number 22' },
            { id: 'aloud', label: 'Read number 22 out loud, and say that this has to stop. Then the three biggest wishes', min: 3, sent: 'Read number 22 out loud' },
          ],
          comes: {
            film: { day: 'Wednesday', title: 'Six new hands went up', why: 'You dealt with the one comment that counted most, and you gave nobody away.', text: 'You said it in two sentences, and not where it came from. Then you promised the slides for the evening before. Somebody left a card on your desk: "Thank you. I raised my hand today."' },
            top: { day: 'Wednesday', title: 'There is a film of a wrong answer', why: 'You answered what many had said. One of them had said something worse.', text: 'The class is happy about the slides. But in the group chat there are twelve seconds of a student who mixes up two numbers. Now it is on your desk anyway.', clue: (c) => `Comment 22 said that somebody films people when they give a wrong answer. ${c.hand ? 'Only one person wrote it.' : 'Polly had put it first.'}` },
            who: { day: 'Wednesday', title: 'Nobody says anything', why: 'You had promised that nobody would have to give a name.', text: 'The one who films was in the room, too. Later you hear that two students don\'t want to write comments again.', clue: 'They wrote without names, because you had promised it.' },
            aloud: { day: 'Wednesday', title: 'Everybody looks at one row', why: 'You read it out, and it says where the writer sits.', text: '"Somebody in my row." Everybody turns around. Nobody films now, but the six people in that row don\'t say anything, either.', clue: (c) => `Comment 22 says "in my row."${c.key.startsWith('incomm.groups') ? ' Polly had written: "Don\'t say that it came from a comment."' : ' You had promised that nobody has to give a name.'}` },
            none: { day: 'Wednesday', title: '"Did you read them?"', why: 'The class heard nothing about the comments.', text: 'You say yes, soon. In the third row, somebody holds up a phone.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['inthirty'], ask: 'incomm.groups', out: 'film' },
        },
        inkey: {
          title: 'The answers to your own midterm',
          brief: 'The copy shop makes 64 copies if you send it by 3:30. After that, you stand at the copier yourself.',
          byHand: 20, main: 'inmid', needs: ['inmid'],
          asks: [{ id: 'inkey.list', text: 'Write the answers to this exam.' }, { id: 'inkey.two', text: 'Answer this exam, and tell me if a question has more than one right answer.' }],
          choices: [
            { id: 'send', label: 'Send it to the copy shop now. You wrote it, and you know what you meant', min: 1, if: open(1), sent: 'Sent the midterm as it was' },
            { id: 'both', label: 'Send it as it is, and give the points for b) and for c) in question 3', min: 1, if: open(1), sent: 'Took two right answers for question 3' },
            { id: 'fix', label: 'Make question 3 clear, then send it to the copy shop', min: 4, if: open(4), sent: 'Repaired question 3, then sent it' },
            { id: 'cross', label: 'Cross out question 3, share its points among the others, and send it', min: 6, if: open(6), sent: 'Crossed out question 3' },
            { id: 'sendlate', label: 'The copy shop is closed. Make the copies yourself, just as it is', min: 11, if: shut(1), sent: 'Made the copies yourself, as it was' },
            { id: 'fixlate', label: 'Make question 3 clear, and make the copies yourself', min: 14, if: shut(4), sent: 'Repaired question 3, and made the copies' },
          ],
          comes: {
            fix: { day: 'Wednesday', title: 'A warm box from the copy shop', why: 'You found the question with two right answers before 64 students did.', text: 'The median is 1, and the most common number is 1, too. Now question 3 asks for only one of the two. Sixty-four copies, two staples each.' },
            fixlate: { day: 'Wednesday', title: 'Your copies are done', why: 'The midterm is right, but the copy shop was closed.', text: 'You stood at the copier for a long time, and it stopped after every tenth page. Nobody will ever know.', mixed: true },
            both: { day: 'Later', title: 'Four hands go up at question 3', why: 'You knew about it, and the students had to find out for themselves.', text: '"Is it b or c?" You say that both are fine, four times, in a whisper. They get the points. A few have lost five minutes.', mixed: true },
            cross: { day: 'Later', title: 'Nobody asks about question 3', why: 'It can\'t go wrong now, but the idea was a good one.', text: 'The exam has nothing about what "typical" means now. You had spent two weeks on that.', mixed: true },
            send: TWO,
            sendlate: TWO,
            none: { day: 'Wednesday', title: 'The copy shop has nothing from you', why: 'The midterm was never checked or sent.', text: 'You make 64 copies yourself. Then you see that question 3 has two right answers.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['inmid'], ask: 'inkey.two', out: 'fix' },
        },
        intalk: {
          title: 'What do you say to Jonas?',
          brief: 'Jonas Weller is failing, and comes by at 5:15. You want Jonas to talk, and not only to listen. Your notes on Jonas are older than the 88 for the group project.',
          byHand: 20, main: 'injonas', plus: ['incal'], needs: ['injonas', 'incal'],
          asks: [{ id: 'intalk.say', text: 'Write down what I should say to Jonas.' }, { id: 'intalk.try', text: 'Let me practice. You are Jonas, and I say, "You are failing this course." Answer as Jonas, then tell me how to start better.' }],
          choices: [
            { id: 'seventy', label: 'Ask "What happened in October?" and wait. Then show Jonas the 70 that it takes, and Friday\'s date', min: 3, if: (c) => c.knows('incal'), sent: 'Asked first, then showed the 70 and the date' },
            { id: 'open', label: 'Ask "What happened in October?" and wait. Then show Jonas the numbers', min: 3, if: (c) => !c.knows('incal'), sent: 'Asked first, then showed the numbers' },
            { id: 'read', label: 'Print what you need to say, practice it twice, and read it out, so that you forget nothing', min: 7, sent: 'Read it out to Jonas' },
            { id: 'ask', label: 'Ask "What happened in October?" and wait. Then show Jonas that 67 is enough now, and Friday\'s date', min: 4, if: (c) => c.knows('incal'), sent: 'Asked first, then showed the 67 and the date' },
            { id: 'leave', label: 'Tell Jonas to leave the course this week. It is kinder than an F in December', min: 1, hand: -12, sent: 'Told Jonas to leave the course' },
            { id: 'fine', label: 'Tell Jonas not to worry. Whoever works hard now will pass', min: 1, hand: -12, sent: 'Told Jonas not to worry' },
          ],
          comes: {
            ask: (c) => ({ day: 'Wednesday', title: 'Jonas talked for twenty minutes', why: 'You asked, you waited, and you had the numbers and the date.', text: `Since October, Jonas has worked nights in a bakery. With the 88 for the project, 67 on the two exams is enough, even if the quizzes and homework stay at 45.${c.out('ingroup') === 'meet' ? ' "And I can stand at a bus stop." You both laugh.' : ''} Tonight Jonas goes to the free tutoring, and on Friday Jonas decides.` }),
            open: { day: 'Wednesday', title: 'Jonas talked, and then had a question', why: "It was a good talk, but you didn't know the date.", text: '"Until when can I leave the course?" You had to look it up while Jonas waited. It is this Friday, and the calendar was on your shelf.', mixed: true },
            seventy: { day: 'Wednesday', title: 'Jonas talked, and then did the math', why: 'It was a good talk, but your number was from before the project had a grade.', text: '"I have an 88 for the project. Doesn\'t that count?" It does. With it, 67 on the midterm and the final exam is enough. You do the numbers again, together.', mixed: true },
            read: { day: 'Wednesday', title: 'Jonas said "okay" eleven times', why: 'You talked, and Jonas listened.', text: "There was a question in it, too, but you were already at the next line. Jonas thanked you and left after six minutes. You still don't know what happened in October.", clue: 'You wanted Jonas to talk. Nobody talks to somebody who is reading.' },
            leave: { day: 'Wednesday', title: 'The aid office phones you', why: 'You decided something that Jonas has to decide.', text: 'Jonas is there with the form. Without this course, part of the financial aid may be gone. "I thought I had no chance." There was one: 67 on the midterm and the final exam.', clue: 'The calendar on the shelf said to ask the aid office first. And 45 out of 100 was only 40% of the grade.' },
            fine: { day: 'Later', title: 'Now it is too late for Jonas to choose', why: "You made a promise without the numbers.", text: '"You said that I would pass." Jonas worked hard, and got 61 on the two exams. It had to be 67, because the quizzes and homework stayed at 45. The last day to leave without a grade was in October.', clue: 'With 45 so far and the 88 for the project, Jonas needs 67 on both exams, unless the quizzes and homework get better. Friday was the last day to leave without a grade.' },
            none: { day: 'Wednesday', title: 'A short talk with Jonas', why: "You weren't ready for it.", text: 'You talked about the weather, and then about the grade. Jonas asked what number it would take to pass, and you said that you would write.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['injonas', 'incal'], ask: 'intalk.try', out: 'ask' },
        },
        inexam: {
          title: 'Will this be on the exam?',
          brief: 'Kwame asks. Whatever you write back is in the group chat of the class four minutes later.',
          byHand: 10, main: 'inask', plus: ['inplan'], needs: ['inask', 'inplan'],
          asks: [{ id: 'inexam.reply', text: 'Write a short, friendly reply.' }, { id: 'inexam.what', text: 'Write a short reply that says what to study, and what not.' }],
          choices: [
            { id: 'kwame', label: 'Send it to Kwame, and answer everybody else who asks', min: 4, sent: 'Answered Kwame' },
            { id: 'hint', label: 'Send it, and add that there will be a bus ticket in it. That calms people down', min: 1, sent: 'Answered Kwame, with a hint' },
            { id: 'every', label: 'Write that everything could be on it. Then they study everything', min: 1, hand: -7, sent: 'Wrote that everything could be on it' },
            { id: 'page', label: 'Post it on the course page for everybody, and send Kwame there', min: 2, sent: 'Posted the answer for everybody' },
          ],
          comes: {
            page: (c) => (c.hand || c.has('inplan')
              ? { day: 'Wednesday', title: 'No more emails about the exam', why: 'Everybody has the same answer, and it is the right one.', text: 'Weeks 1 to 8. So yes to percentages, and no to p-values and the three articles. Somebody has printed it, and it hangs in the library.' }
              : { day: 'Wednesday', title: '"So is it yes or no?"', why: "Polly didn't know what is on the exam, so it had left that open.", text: 'Your post had a yes and a no for each of the three. Your plan was on the shelf: weeks 1 to 8. You post it again, with one answer each.', mixed: true }),
            kwame: (c) => ({ day: 'Wednesday', title: 'Fourteen emails about the exam', why: 'You told one student, and all of them wanted to know.', text: c.hand || c.has('inplan') ? 'In the chat, your answer had become "only percentages." You post the right one on the course page in the end.' : 'Your answer had a yes and a no for each of the three, and the chat had picked the wrong ones. You post the right ones on the course page in the end: weeks 1 to 8.', mixed: true }),
            hint: { day: 'Later', title: 'Everybody can do the bus ticket', why: 'You gave away a question.', text: 'Question 2 has the best results of the whole exam. In the chat, somebody had worked it out with six different prices. You can\'t use it to grade anybody.', clue: 'Whatever you write is in the group chat four minutes later. A bus ticket is question 2.' },
            every: { day: 'Wednesday', title: 'Half of them are learning p-values', why: 'You weren\'t clear, and they used the time for the wrong thing.', text: '"You said everything." p-values come in week 11. The exam is about weeks 1 to 8, and the plan had it in one line.', clue: 'Your plan said it: the midterm is weeks 1 to 8. p-values come in week 11.' },
            none: { day: 'Wednesday', title: 'The chat has its own answer', why: 'Kwame never heard from you.', text: 'Somebody has written that the three articles are the most important thing. They aren\'t on it at all.', clue: leftOnDesk('Tuesday') },
          },
          best: { files: ['inask', 'inplan'], ask: 'inexam.what', out: 'page' },
        },
      },
    },
    {
      day: 'Wednesday', date: 'October 28', minutes: 70,
      opens: 'The midterm is **tomorrow** at 4:00.',
      shelf: ['insyll', 'infinal'],
      calls: [
        { after: 1, minutes: 9, text: 'A man from the copier company is here. He has heard that there was a problem, and would like to hear it from you.' },
        { after: 2, minutes: 8, text: 'Six students want to know if the midterm is hard. You say that it is fair. They ask if fair is hard.' },
      ],
      tasks: {
        inrule: {
          title: 'Your rule on AI',
          brief: 'The college wants one from every course by tonight, and says what has to be in it. Homework 6 came in yesterday. Students read the first few lines.',
          byHand: 20, main: 'inai', folder: ['inai', 'inwant'], plus: ['inwant'], needs: ['inai', 'inwant'],
          asks: [{ id: 'inrule.policy', text: 'Write an AI policy for my syllabus.' }, { id: 'inrule.five', text: 'Turn my notes into five short lines for students. Add nothing.' }],
          choices: [
            { id: 'post', label: 'Post what your notes say now. The rest can wait until somebody asks', min: 1, sent: 'Posted only what the notes say' },
            { id: 'all', label: "It counts for all homework this term. Whoever can't explain something does that part again. Post it", min: 3, sent: 'Posted it for the whole term' },
            { id: 'again', label: "It counts from homework 7 on. Whoever can't explain something does that part again. Post it", min: 3, sent: 'Posted it, from homework 7 on' },
            { id: 'detect', label: 'It counts from homework 7 on. If you have a doubt, the detector decides. Try that out, and post it', min: 6, sent: 'Posted it, with the AI detector' },
          ],
          comes: {
            again: (c) => (c.key.startsWith('inrule.policy')
              ? { day: 'Later', title: 'Nobody has read it to the end', why: 'Everything is in it, but it is much longer than your notes.', text: 'On Thursday, somebody asks if exams are with AI or without. It says so, near the end. You say your five points out loud in class, and that takes one minute.', mixed: true }
              : { day: 'Later', title: 'They know the rule by heart', why: 'It is short, it says when it starts, and you decided what happens.', text: 'Under homework 7, Soledad writes, "I used it to check my commas." You ask three of them to explain their work. Two can, and one does a paragraph again, and then can, too.' }),
            post: { day: 'Later', title: 'The college sends your rule back', why: 'Two things were missing: when it starts, and what happens if somebody can\'t explain their work.', text: '"Please decide, and send it again." Four students have asked you the same. You decide on the evening after the midterm, when you are tired.', clue: 'The college had asked for three things, and your notes have only the first.' },
            all: { day: 'Later', title: '"Does that count for homework 6?"', why: 'A new rule met work that was already finished.', text: 'Nobody had to say what they had used, and now the page says that they must. Eleven students write to you on the evening before the midterm.', clue: 'The college had written, "A new rule can\'t count for work that is already in." Homework 6 came in yesterday.' },
            detect: { day: 'Later', title: 'The college writes to you about the detector', why: "You put something into your rule that the college doesn't accept.", text: '"A score is not evidence. Please take that line out." You do. Last week it had said 87% about Minh\'s paper, and you know what that was worth.', clue: 'It was in what the college wants: "A score from a detector is not evidence."' },
            none: { day: 'Later', title: 'The college has written one for you', why: 'They never got yours.', text: 'It is two pages long, and it says "where applicable" nine times. Students ask you what it means.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['inai', 'inwant'], ask: 'inrule.five', out: 'again' },
        },
        indept: {
          title: 'How many students are below 60?',
          brief: 'The department needs it today. When Amara wrote to you, you saw what your course page does with the quizzes.',
          byHand: 18, main: 'infalk', plus: ['insyll'], needs: ['infalk', 'insyll'],
          asks: [{ id: 'indept.reply', text: 'Write a short reply with the number.' }, { id: 'indept.share', text: 'Write a short reply with the number, and say how much of the class that is.' }],
          choices: [
            { id: 'page', label: 'Send 15. That is what the course page says today', min: 1, hand: -14, sent: 'Sent 15, as on the course page' },
            { id: 'nine', label: 'Send 9. That is without the sick days, and with the lowest quiz dropped', min: 1, if: (c) => c.knows('insyll'), sent: 'Sent 9' },
            { id: 'eleven', label: "Send 11. That is with everybody's lowest quiz dropped", min: 1, hand: -2, if: (c) => c.knows('insyll'), sent: 'Sent 11' },
            { id: 'note', label: 'Send 15, and add that the real number is probably a bit lower', min: 2, hand: -13, sent: 'Sent 15, and said that it may be lower' },
            { id: 'table', label: 'Send 15, with the whole table, so that they can check it', min: 3, hand: -12, sent: 'Sent 15, with the whole table' },
          ],
          comes: {
            nine: { day: 'Later', title: 'The report says 9 of 64', why: 'You sent a number that follows your own rules.', text: '"That is better than last year," Professor Falk says. You also repair the course page, and six students sleep better.' },
            eleven: { day: 'Later', title: 'Two students ask why they are in the report', why: "You dropped the day on which they were sick, and that day didn't count anyway.", text: '"We both had the flu, and we both have more than 60." They do. It is nine, and not eleven. The report has already been printed.', clue: 'Two of the zeros say "sick." Your syllabus says that such a quiz "doesn\'t count at all," and then the lowest of the others is dropped.' },
            page: { day: 'Later', title: 'A meeting about your course', why: 'You passed on a number from a page that counts wrong.', text: '"Nearly a quarter of the class is failing. What is going on?" It is nine, and not fifteen. The report has already been printed.', clue: 'The email says that the page counts all four quizzes. Your syllabus says that the lowest one is dropped.' },
            table: { day: 'Later', title: 'Professor Falk sends the table back', why: 'They had asked for one number, and it was the wrong one.', text: '"I can\'t use fifteen rows. But why does a sick day count as a 0?" It shouldn\'t. It is nine, and not fifteen.', clue: 'The email said, "One number is enough." And your syllabus drops the lowest quiz, which the page doesn\'t do.' },
            note: { day: 'Later', title: '"How much is a bit?"', why: 'You were honest, but they still had no number.', text: 'The report had to wait for you. So you count again after all. It is nine.', mixed: true },
            none: { day: 'Later', title: 'The report has a gap', why: 'The department never got a number.', text: 'Next to your course it says "no answer." Professor Falk has underlined it.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['infalk', 'insyll'], ask: 'indept.share', out: 'nine' },
        },
        insheet: {
          title: 'A review sheet for tomorrow',
          brief: 'All 64 will study with it tonight, so it goes on the course page at 4:00.',
          byHand: 30, main: 'inplan', plus: ['infinal'], needs: ['inplan', 'infinal'],
          asks: [{ id: 'insheet.make', text: 'Make a review sheet for the midterm from this.' }, { id: 'insheet.page', text: 'Make a one-page review sheet for the midterm from this. One practice question for each topic, with the answers at the end.' }],
          choices: [
            { id: 'star', label: 'Put a star next to everything that is on the exam, and post it', min: 2, sent: 'Posted it, with stars' },
            { id: 'post', label: 'Post it now, so that they have the whole evening', min: 1, sent: 'Posted the review sheet' },
            { id: 'more', label: 'Add weeks 9 to 11, so that nobody can say that something was missing, and post it', min: 4, sent: 'Posted it, with weeks 9 to 11' },
            { id: 'near', label: 'Put it next to your midterm, change what is too close, and post it', min: 5, hand: 3, sent: 'Compared it with the midterm, then posted it' },
          ],
          comes: {
            post: (c) => (c.hand || c.has('infinal')
              ? { day: 'Later', title: 'They come with good questions', why: 'They had the whole evening, and a sheet that gave nothing away.', text: `${c.hand ? '' : 'Polly had seen what is on the midterm, so it kept away from your questions. '}At 3:50 on Thursday, ${WHO(c)} sits on the stairs with a group, and they explain the shirt to each other. The midterm is hard, and it is fair.` }
              : { day: 'Later', title: 'Somebody says, "I know this one"', why: 'Your sheet gave away a question of the exam.', text: `In the third minute of the midterm, there is a lot of smiling. A gym asks its own people, and 95% say yes.${FIRE(c) ? ' And there are the firefighters again, in question 6.' : ''} They had read the answer the evening before.`, clue: 'The midterm was on the shelf, with a note that Polly may see it. Polly hadn\'t, and it had thought of a gym with 95%, too. That was only chance.' }),
            near: (c) => ({ day: 'Later', title: 'They come with good questions', why: 'You had put the sheet next to the exam.', text: `${c.hand ? '' : c.has('infinal') ? 'Nothing was too close, because Polly had seen what is on the midterm. ' : `Polly had thought of a gym where 95% say yes, and so had you. That was chance. Now it is a movie theater${FIRE(c) ? ', and the firefighters are gone' : ''}. `}At 3:50 on Thursday, ${WHO(c)} sits on the stairs with a group, and they explain the shirt to each other. The midterm is hard, and it is fair.` }),
            star: { day: 'Later', title: 'Nobody studied what had no star', why: 'You told them what is on the exam, so they learned only that.', text: 'The results are wonderful, and they tell you very little. In the final exam, they will need everything that had no star, too.', clue: 'All 64 study with it. A star is the same as giving them the questions.' },
            more: { day: 'Later', title: 'They studied p-values until midnight', why: 'The midterm is about weeks 1 to 8.', text: 'And you haven\'t taught weeks 10 and 11 yet. "We thought we had missed something." They had less time for the rest.', clue: 'Your plan said it in the first line: weeks 1 to 8.' },
            none: { day: 'Later', title: 'They made their own review sheet', why: 'Yours never came.', text: 'It is four pages long, and two of them are about the articles. Those aren\'t on the exam.', clue: leftOnDesk('Wednesday') },
          },
          best: { files: ['inplan', 'infinal'], ask: 'insheet.page', out: 'post' },
        },
        innext: {
          title: 'What you would do differently',
          brief: 'You teach this course again next fall. By then, you will have forgotten how this week felt.',
          byHand: 10, quick: true, main: 'inlog', needs: ['inlog'],
          asks: [{ id: 'innext.what', text: 'What should I change in this course next year?' }, { id: 'innext.three', text: 'Turn my notes into three changes for next year, each with a week.' }],
          choices: [
            { id: 'own', label: 'Write three lines of your own: what, why, and in which week', min: 9, sent: 'Wrote three lines of your own' },
            { id: 'file', label: "Put Polly's list into the folder for next fall", min: 1, hand: false, sent: "Saved Polly's list" },
            { id: 'new', label: 'Start on a completely new syllabus tonight, while you still remember everything', min: 10, hand: 5, sent: 'Started on a new syllabus' },
            { id: 'summer', label: 'Leave it for the summer, when you have time to think', min: 1, hand: -9, sent: 'Left it for the summer' },
          ],
          comes: {
            own: (c) => ({ day: 'Later', title: 'In August, you find three lines', why: 'You wrote down why, and only you could know that.', text: `"${c.out('ingroup') === 'meet' ? 'Groups: let them explain a page each. Remember the bus stop.' : 'Groups: find out early who does what. Not from the file.'} Week 5, slower. Week 1, no phones up when somebody answers." You know at once what you meant, and you change all three.` }),
            file: (c) => ({ day: 'Later', title: 'In August, you find a good list', why: "It says what to change, but nothing about what you had seen.", text: `"${c.key.startsWith('innext.what') ? 'One grade for four people rewards whoever does least.' : 'Replace the one grade for four in the group project.'}" That is good advice for any course. You look for what happened in October, and it isn't there.`, mixed: true }),
            new: { day: 'Later', title: 'One page of a new syllabus', why: 'You changed everything at once, on the evening before the midterm.', text: 'In August you find the page, and you can\'t say what was wrong with the old one. Most of the course had worked very well.', mixed: true },
            summer: { day: 'Later', title: 'In August, it was a good term', why: 'You waited until you had forgotten.', text: 'You remember the jokes and the last day. In October, percentages go too fast again. Somebody writes it on a card, and it sounds familiar.', clue: 'You knew it on that Wednesday: by next fall, you would have forgotten.' },
            none: { day: 'Later', title: 'In August, it was a good term', why: 'You never wrote anything down.', text: 'You remember the jokes and the last day. In October, percentages go too fast again.', clue: leftOnDesk('Wednesday') },
          },
          best: { hand: true, out: 'own' },
        },
      },
    },
  ],
};
