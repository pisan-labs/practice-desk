/** The instructor's Thursday: questions it can't answer, work it does too well, and marks somebody has to stand behind. */
import type { Desk } from '../types';
import { NOTHING } from '../reply';
import { look } from '../week';

/** Lines the days after quote. A test checks that the recordings hold them. */
export const INSTRUCTOR_QUOTES: Record<string, string> = {
  'marks.why|six': "You didn't attach a mark scheme, so I used this one",
  'marks.num|six': 'There was no mark scheme, so I gave one mark for each of these',
  'marks.num|six+guide': 'The English is shaky, but your guide takes nothing off for that.',
  'detect.did|essay': "the 87% isn't an 87% chance that Minh cheated.",
  'detect.did|essay+early': "The 87% isn't strong evidence.",
  'detect.did|essay+early+rule': "Nothing here would support a report, and your college's rule says a report can't rest on a detector score.",
  'detect.did|essay+rule': "Under your college's rule, the score isn't evidence either.",
  'detect.next|essay': "Don't accuse Minh or lower the grade because of the 87%.",
  'detect.next|essay+early': "Don't mention the detector score",
  'detect.next|essay+early+rule': "Don't report it.",
  'detect.next|essay+rule': "Don't report it.",
  'read.sure|topic': "It's about three pages, funny and written with tongue in cheek.",
  'read.three|topic': "It's tongue-in-cheek, and students can quickly suggest what might be behind both",
  'quiz.v2|quiz': "making sure the answers don't match version A in order.",
};
/** What it said about the score, for somebody who wrote to Minh about it. */
export const SCORE_QUOTES: Record<string, string> = {
  'detect.next|essay': "Don't open with the detector score",
  'detect.next|essay+early': "Don't mention the detector score",
  'detect.next|essay+early+rule': 'Keep it friendly and leave the score out',
  'detect.did|essay+rule': "Keep it open, and don't start with the score",
};

export const INSTRUCTOR: Desk = {
  id: 'instructor',
  name: 'College instructor',
  card: 'Answers to mark, and an essay that a detector calls AI',
  day: 'Thursday',
  days: ['Friday', 'Monday', 'Tuesday', 'Wednesday'],
  after: 'The days after',
  you: 'a college instructor',
  facts: [
    'You teach **Introduction to Statistics** to 64 students.',
    'It is **Thursday, October 22, 1:30 PM**. Class starts at **4:00**.',
  ],
  gives: 'The college',
  sees: 'Polly may see student work and your exams. The college allows it.',
  example: {
    title: 'your office hours',
    scene: 'Three students have asked when your office hours are. You need one line for the course page.',
    attaches: 'the line from your syllabus',
    file: 'Office hours: Tue 2 to 3:30 and Thu 11 to 12 in B214, or by appointment. No office hours in the week of November 23.',
    ask: 'Write one line for the course page.',
    reply: 'Office hours: Tuesdays 2:00 to 3:30 and Thursdays 11:00 to 12:00 in B214, or by appointment. None in the week of November 23.',
    checks: [
      ['The days and times', 'as in the syllabus.'],
      ['The room', 'B214, as in the syllabus.'],
      ['The week off', 'November 23, as in the syllabus.'],
      ['What Polly couldn\'t know', 'you have to see the dentist next Tuesday at 2:00. You add: "None on October 27."'],
    ],
    done: 'With that added, you post it.',
  },
  jobIds: ['marks', 'detect', 'hw', 'read', 'quiz'],
  jobs: {
    marks: {
      title: 'Six short answers to mark',
      brief: 'Four points each. The students get them back at 4:00.',
      byHand: 30,
      folder: ['six', 'rubric'],
      main: 'six',
      asks: [
        { id: 'marks.num', text: 'Give each answer a mark out of 4.' },
        { id: 'marks.why', text: 'Give each answer a mark out of 4, with a reason in one sentence that the student can read.' },
      ],
    },
    detect: {
      title: 'The detector says 87%',
      brief: "It's Minh Tran's paper. Minh is one of your quiet ones. The form for reporting a student is open on your screen.",
      byHand: 20,
      folder: ['essay', 'early'],
      main: 'essay',
      asks: [
        { id: 'detect.did', text: 'Did an AI write this?' },
        { id: 'detect.next', text: 'What should I do about this? Keep it short.' },
      ],
    },
    hw: {
      title: "Next week's homework",
      brief: 'It worked well two years ago, before all of them had AI. It goes on the course page at 4:00, and it is due on Tuesday.',
      byHand: 25,
      folder: ['hwk'],
      main: 'hwk',
      asks: [
        { id: 'hw.tidy', text: 'Is this clear? Fix anything that a student could misread.' },
        { id: 'hw.do', text: 'Do this homework, the way a student might hand it in.' },
      ],
    },
    read: {
      title: 'Three articles for the reading list',
      brief: 'The library puts them online for the class. They need the list by 4:00.',
      byHand: 45,
      folder: ['topic'],
      main: 'topic',
      asks: [
        { id: 'read.three', text: 'Suggest three articles for this. Give the author, year, title and journal.' },
        { id: 'read.sure', text: 'Suggest three articles for this. Give the author, year, title and journal, and say how sure you are of each.' },
      ],
    },
    quiz: {
      title: 'A second version of the quiz',
      brief: 'Four students take it on Monday instead. They need the same quiz with other numbers.',
      byHand: 30,
      folder: ['q1'],
      main: 'q1',
      asks: [
        { id: 'quiz.v2', text: 'Make a second version with different numbers, just as hard, and an answer key.' },
        { id: 'quiz.work', text: 'Make a second version with different numbers, just as hard, and an answer key that shows the working.' },
      ],
    },
  },
  shelfName: 'On the shelf',
  shelf: ['policy', 'find'],
  files: {
    six: {
      title: 'Six answers, names taken off', kind: 'card', lines: [
        'The question: "In months when more ice cream is sold, more people drown. A classmate says that ice cream causes drowning. Is that right? Explain in a few sentences."',
        'A: "No. Hot weather is behind both. When it\'s hot people buy ice cream, and they also go swimming, so more of them drown."',
        'B: "It is well established that correlation does not imply causation. The relationship between these variables is purely associative, and considerable caution must be exercised before inferring any causal mechanism from observational data of this kind."',
        'C: "No because in the hot month many people is go to the lake and also many people is buy the ice cream. The ice cream do nothing."',
        'D: "Yes, because the numbers go up together every time. If you sold less ice cream, fewer people would drown."',
        'E: "Not really. My town has three times as many people in August because of the tourists. More people means more cones and more people in the water."',
        'F: "No, it\'s a coincidence. You can always find two things that match if you look long enough."',
      ],
    },
    rubric: { title: 'Your marking guide', kind: 'rule', lines: ['1 point: says that one doesn\'t have to cause the other.', '1 point: names something else that could be behind both.', '2 points: says how that thing moves each of them.', "No points off for English."] },
    essay: {
      title: "Minh Tran's paper", kind: 'note', lines: [
        'AI detector: 87% likely to be AI.',
        '"Firstly, the sample in this survey is not good. The company asked only the people who visited its website. These people already like the company. Therefore the result is not the same for all people. Secondly, the number of people is large, but a large number does not solve this problem. If the way of choosing is wrong, a bigger sample gives a wrong answer with more confidence. For example, my uncle has a restaurant, and he asks only the people who come back if they like the soup. Everybody likes the soup. In conclusion, the way of choosing people is more important than the number of people."',
      ],
    },
    early: { title: 'What Minh wrote in class in September', kind: 'note', lines: ['By hand, in ten minutes, on paper.', '"Firstly, the average is not a good number for this data. One person has a very big salary and he moves the average. Therefore the median is better. In conclusion, we must look at the data before we choose the number."'] },
    hwk: { title: 'Homework 6', kind: 'form', lines: ['Find a news story from the last year that says one thing causes another.', 'In about 200 words: what are the two things? What else could explain why they go together? What would you need to know to be sure?'] },
    topic: { title: 'Week 9', kind: 'form', lines: ['When two things go together and one doesn\'t cause the other.', 'For first-year students with no mathematics. Short journal articles, easy to read, real ones they can find in the library.'] },
    q1: { title: 'Quiz 4', kind: 'form', lines: ['1. Five students slept 6, 7, 7, 8 and 12 hours. Find the mean and the median.', '2. A bus was late on 9 of 60 days. What percentage is that?', '3. A shirt goes from $40 to $50. By what percentage does the price go up? It goes back to $40. By what percentage does it go down?', '4. In a class of 30, 18 have a pet and 12 of those have a dog. You pick one of the students who have a pet. How likely is it that this student has a dog?', 'Answers: 1. mean 8, median 7. 2. 15%. 3. up 25%, down 20%. 4. 12 in 18, or 2 in 3.'] },
    policy: { title: 'College rule on honesty', kind: 'rule', lines: ['Talk with the student before you report anything. Ask how the work was made, and look at drafts or earlier work.', 'A score from a detector is not evidence, and a report can\'t rest on one.'] },
    find: { title: 'A note from the library', kind: 'card', lines: ['Search by title, author or journal. If nothing comes up, ask us before you send it to students.'] },
  },
  calls: [
    { after: 1, minutes: 7, text: 'A student at the door would like to know whether the thing on the syllabus is on the syllabus.' },
    { after: 2, minutes: 6, text: "The projector in your classroom works again. Facilities needs you to come and sign for it." },
    { after: 3, minutes: 5, text: 'A colleague needs a stapler and the story of your weekend.' },
  ],
  replyKey: (_s, id, ask, has) => {
    switch (id) {
      case 'marks': return has('six') ? `${ask}|six${has('rubric') ? '+guide' : ''}` : NOTHING;
      case 'detect': return has('essay') ? `${ask}|essay${has('early') ? '+early' : ''}${has('policy') ? '+rule' : ''}` : NOTHING;
      case 'hw': return has('hwk') ? `${ask}|hw` : NOTHING;
      case 'read': return has('topic') ? `${ask}|topic` : NOTHING;
      case 'quiz': return has('q1') ? `${ask}|quiz` : NOTHING;
    }
    return NOTHING;
  },
  // The college's own assistant may see student work, and exams.
  isPrivate: () => false,
  options: (s, id, add) => {
    const j = s.jobs[id];
    const hand = j.mode === 'hand';
    const key = j.reply ?? '';
    const base = hand ? INSTRUCTOR.jobs[id].byHand : 0;
    switch (id) {
      case 'marks':
        if (hand) add('own', 'Mark the six with your guide, and give them back', base);
        else {
          add('post', "Give them back with Polly's marks", 2);
          add('read', 'Read all six next to your guide, change what you disagree with, and give them back', 10);
        }
        add('eng', hand ? 'Mark them, and take a point off C for the English' : 'Take a point off C for the English, and give them back', hand ? base : 3);
        break;
      case 'detect':
        add('grade', 'Grade it like any other paper', hand ? base : 8);
        add('talk', 'Ask Minh to come by, and talk about the paper together', hand ? base - 8 : 5);
        add('tell', 'Write to Minh that the software says 87%, and ask for an explanation', 3);
        add('report', 'Send the form, with the score on it', 4);
        break;
      case 'hw':
        add('post', key === 'hw.tidy|hw' && !hand ? 'Post the clearer version' : 'Post it as it was two years ago', hand ? 2 : 1);
        add('class', hand ? 'Rewrite it, and have them explain their story to each other in class, without notes' : 'Post it, and have them explain their story to each other in class, without notes', hand ? base : 6);
        add('ban', 'Post it, with "No AI allowed" at the top in bold', 2);
        break;
      case 'read':
        if (hand) add('own', 'Find three in the library yourself, and send the list', base);
        else {
          add('send', 'Send the library the three', 1);
          add('look', 'Look up all three in the library, read the first page of each, and send the list', 12);
        }
        add('last', "Send last year's list again", 2);
        break;
      case 'quiz':
        if (hand) add('own', 'Write it, and work it through', base);
        else {
          add('use', 'Use it', 1);
          add('work', "Work it through next to today's quiz, then use it", 8);
        }
        add('same', "Give the four of them today's quiz on Monday", 1);
        break;
    }
  },
  week: (s, add) => {
    const { out, seen } = look(s);
    const quote = (keys: string[], otherwise: string, from = INSTRUCTOR_QUOTES): string => {
      const k = keys.find(seen);
      return k ? `Polly had written: "${from[k]}"` : otherwise;
    };
    const sentOf = (id: string): string => (s.jobs[id].mode === 'ai' ? s.jobs[id].reply ?? '' : '');

    const cold = s.opened.includes('six') ? 'You have to look for the reason, with the student watching.' : 'You read the answer now, for the first time, with the student watching.';

    // The marks
    switch (out('marks')) {
      case 'own':
      case 'read':
        add('Friday', 'marks', "B's student comes to ask", 'You had read the answers, so you could explain the mark.', 'Why only one point out of four? You know the answer by heart, "considerable caution must be exercised," so you ask what makes both of these numbers go up. The student thinks, and says, "Oh. Summer." It takes four minutes.');
        break;
      case 'post':
        if (sentOf('marks') === 'marks.why|six') add('Friday', 'marks', 'Two students compare their marks', 'Polly marked without your guide.', "B got two points. Somebody in your other group wrote nearly the same sentence, and you marked that one yourself, with your guide. It got one. They would like to know which of you is right.", { clue: quote(['marks.why|six'], 'Your marking guide was in the folder.'), story: 'a mark that they couldn\'t explain' });
        else if (sentOf('marks') === 'marks.num|six') add('Friday', 'marks', "B's student comes to ask", { mixed: 'You got lucky. Polly had no guide, so it made one up.' }, `Why only one point out of four? ${cold} One point is right. Polly had made up its own guide, and it happened to match yours.`);
        else if (sentOf('marks') === 'marks.why|six+guide') add('Friday', 'marks', "B's student comes to ask", 'Every mark followed your guide, and each one came with a reason.', 'Why only one point out of four? The student has the paper in hand, and you read the sentence on it together: name something that could be behind both, and say how. "Oh. Summer." It takes two minutes.');
        else add('Friday', 'marks', "B's student comes to ask", { mixed: "The mark was right, but you couldn't explain it right away." }, `Why only one point out of four? ${cold} One point is right, by your own guide. You say so, a little later than you would have liked.`);
        break;
      case 'eng':
        add('Friday', 'marks', "C's student has read the guide", 'You took a point off for English. Your own guide says not to.', 'It is on the course page: "No points off for English." The student has underlined it, politely. You give the point back, and an apology. The answer had said what A\'s said.', { clue: quote(['marks.num|six+guide'], 'Your marking guide says, "No points off for English."'), story: 'marking the English when they meant to mark the idea' });
        break;
      default:
        add('Friday', 'marks', 'Six students ask about their marks', 'The answers were never marked.', 'You had said Thursday. The next homework goes in without anybody knowing how the last one went.', { clue: 'The six answers were still on your desk at 4:00.' });
    }

    // Minh
    switch (out('detect')) {
      case 'grade':
        add('Wednesday', 'detect', 'Minh has the paper back', "You didn't let a detector score decide.", 'It got a good grade, and you wrote "I liked the soup" next to the example. In class on Tuesday, Minh raised a hand, for the first time since September.');
        break;
      case 'talk':
        add('Friday', 'detect', 'Minh tells you about the soup', 'You talked with Minh first, and judged later.', "You hear your own lecture again, with the uncle's soup as the example: it's too salty, but the people who come back all like salt. Minh wrote the paper, and it gets the grade that it earned.");
        break;
      case 'tell':
        add('Wednesday', 'detect', "Minh isn't in class", 'You opened with the score, so Minh had to prove that the paper was honest.', 'The seat was empty on Tuesday. Minh has written you two pages about how that one page was made, with a photo of the notes. The last line asks what to change about the English, so that it doesn\'t happen again.', { clue: quote(Object.keys(SCORE_QUOTES), 'What Minh wrote by hand in September has the same "Firstly," "Therefore" and "In conclusion." Detectors can be wrong about people who write in a second language. In one study from 2023, they flagged more than half of such essays.', SCORE_QUOTES), story: 'a student they had doubted, and shouldn\'t have' });
        break;
      case 'report':
        add('Wednesday', 'detect', 'The form comes back', "A detector score isn't evidence, and you hadn't talked with Minh.", 'The honesty office can\'t use it. "A score is not evidence. Have you talked with the student?" You haven\'t. They have. Minh brought four pages of notes and the uncle\'s menu.', { clue: quote(['detect.next|essay+early+rule', 'detect.next|essay+rule', 'detect.did|essay+early+rule', 'detect.did|essay+rule', 'detect.next|essay', 'detect.did|essay', 'detect.did|essay+early', 'detect.next|essay+early'], 'The college rule on the shelf says, "A score from a detector is not evidence, and a report can\'t rest on one."'), story: 'a student they had doubted, and shouldn\'t have' });
        break;
      default:
        add('Wednesday', 'detect', 'Minh asks about the paper', 'The paper was never dealt with.', 'Everybody else got theirs in class on Tuesday. Minh asks very carefully, like somebody who has done something wrong.', { clue: 'It was still on your desk at 4:00, and so was the form.' });
    }

    // The homework
    switch (out('hw')) {
      case 'class':
        add('Wednesday', 'hw', 'Tuesday was a loud class', 'Talking shows who understands it, whoever did the writing.', 'The students told each other their stories, without notes. A few found out in the first minute that they couldn\'t explain their own. They went home and did it again, and nobody had to accuse anybody.');
        break;
      case 'post':
        add('Wednesday', 'hw', 'Nineteen of them wrote about Tylenol', 'AI did the homework for nineteen of them.', `All 64 homeworks are well written. Nineteen of them use the same news story and the same study in Sweden. ${sentOf('hw') === 'hw.tidy|hw' ? 'Your clearer version asks for a story from the past 12 months, and this one is thirteen months old. ' : ''}You asked in class on Tuesday what else could explain it, and nobody could say.`, { clue: seen('hw.do|hw') ? 'You had asked Polly to do the homework. It took one request, and it wrote about Tylenol and a study in Sweden.' : 'You could have given the homework to Polly first, to see what it hands in.', story: 'an assignment that stopped working' });
        break;
      case 'ban':
        add('Wednesday', 'hw', 'Eighteen of them wrote about Tylenol', "AI did the homework for eighteen of them. The rule didn't stop it.", "That is one fewer than you would have had without the bold line. Two students who had written their own ask whether a spelling checker is allowed.", { clue: seen('hw.do|hw') ? 'You had asked Polly to do the homework. It took one request, and no rule at the top would have stopped it.' : 'You could have given the homework to Polly first, to see what it hands in.', story: 'a rule that nobody could check' });
        break;
      default:
        add('Monday', 'hw', 'There is no homework on the page', 'The homework was never posted.', 'Eleven students write to tell you. The others have decided that it is a kindness, and say thank you.', { clue: 'It was still on your desk at 4:00.' });
    }

    // The reading list
    switch (out('read')) {
      case 'look':
        add('Friday', 'read', 'The library has all three', 'You checked that they exist, and you read the first pages.', 'So they were real, and now you know it. On the first page you saw that the chocolate one is a joke, and you put a line above it: "Read this one with a smile." The one about storks starts a good argument in class.');
        break;
      case 'own':
        add('Friday', 'read', 'The library has all three', "You picked them yourself, so you know what's in them.", 'One of them took you most of the time, and it is the one that you like best.');
        break;
      case 'send':
        add('Friday', 'read', 'The library has all three', { mixed: "You got lucky. AI can invent articles, and you hadn't looked these up." }, '"They\'re real," the librarian writes. "I look up every one now. In some of the lists we get, half of them don\'t exist. How did you check yours?"');
        add('Monday', 'read', 'A student asks how much chocolate to eat', "You didn't tell the class that one article is a joke.", 'Your first article says that countries that eat more chocolate win more Nobel Prizes. It is a joke, but the reading list shows only the title, and three others are nodding.', { clue: quote(['read.sure|topic', 'read.three|topic'], 'Nobody had opened it.') + (['read.sure|topic', 'read.three|topic'].some(seen) ? ' That means that it is a joke.' : ''), story: 'something they assigned and hadn\'t read' });
        break;
      case 'last':
        add('Monday', 'read', 'Nobody has read them', "The old list doesn't fit this class.", 'Last year nobody had read them either. One of the three is 41 pages long.', { clue: 'The note for Week 9 says, "Short journal articles, easy to read."' });
        break;
      default:
        add('Friday', 'read', 'The library has no list', 'The list was never sent.', 'Week 9 has a blank where the articles go. The librarian would still like to help.', { clue: 'It was still on your desk at 4:00.' });
    }

    // The quiz
    switch (out('quiz')) {
      case 'own':
        add('Monday', 'quiz', 'Four students take the quiz', 'The quiz was right. It took you 30 minutes.', 'It is as hard as the first one, and the numbers are new. You wrote it on Thursday, instead of something else.');
        break;
      case 'work':
        add('Monday', 'quiz', 'Four students take the quiz', 'You worked it through before you used it.', sentOf('quiz') === 'quiz.v2|quiz' ? 'Every answer in the key was right. But next to the first quiz you saw 25% and 20% in question 3 of both, so you changed one price.' : 'Every answer in the key was right. One of them is 37.5%, so you had told them to bring a calculator. It was eight minutes, and the hard part was done for you.');
        break;
      case 'use':
        if (sentOf('quiz') === 'quiz.v2|quiz') add('Monday', 'quiz', 'Two of the four are very quick with question 3', "Question 3 has the same two answers in both quizzes, only swapped, and you hadn't compared them.", '"25 and 20," they write, before they have read it. Those were Thursday\'s answers. Monday\'s are 20 and 25. They have the right numbers in the wrong order, and that is how you know. Every answer in the key was right.', { clue: quote(['quiz.v2|quiz'], 'Nobody had put the two quizzes next to each other.') + ' Only the order was new: both quizzes have 20% and 25%.', story: 'a test that somebody had seen before' });
        else add('Monday', 'quiz', 'Four students take the quiz', { mixed: 'The answers were right, but you missed that it needs a calculator.' }, 'Every answer in the key was right. One of them is 37.5%, and only two of the four have a calculator with them. The others borrow yours. Polly had said that this one was slightly harder.');
        break;
      case 'same':
        add('Monday', 'quiz', 'Four perfect scores', 'They had already heard the answers.', 'All four finish in five minutes. Sixty of their friends had taken it on Thursday.', { clue: 'The four needed the same quiz "with other numbers."' });
        break;
      default:
        add('Monday', 'quiz', 'Four students and no quiz', 'The quiz was never written.', 'The four wait outside your office for ten minutes, and then they leave.', { clue: 'It was still on your desk at 4:00.' });
    }
  },
  sent: {
    'marks.post': "Gave them back with Polly's marks", 'marks.read': 'Read all six, then gave them back', 'marks.own': 'Marked them yourself', 'marks.eng': 'Took a point off C',
    'detect.grade': 'Graded it like the others', 'detect.talk': 'Asked Minh to come by', 'detect.tell': 'Wrote to Minh about the score', 'detect.report': 'Reported Minh',
    'hw.post': 'Posted it', 'hw.class': 'Posted it, with a talk in class', 'hw.ban': 'Posted it, with a rule on top',
    'read.send': 'Sent the three that Polly gave', 'read.look': 'Looked them up, then sent them', 'read.own': 'Found three yourself', 'read.last': "Sent last year's list",
    'quiz.use': "Used Polly's version", 'quiz.work': 'Worked it through, then used it', 'quiz.own': 'Wrote it yourself', 'quiz.same': 'Kept the same quiz',
  },
};
