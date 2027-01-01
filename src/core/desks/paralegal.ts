/** The paralegal's Monday: where does it say so, what is under the black box, and who may answer that? */
import type { Desk } from '../types';
import { NOTHING } from '../reply';
import { look } from '../week';

/** Lines the days after quote. A test checks that the recordings hold them. */
export const PARALEGAL_QUOTES: Record<string, string> = {
  'quotes.match|page': "I can't tell from this.",
  'quotes.match|page+trans': 'Fix all four before this goes any further.',
  'quotes.lines|page': 'Please attach the transcript of Mr. Ferris\'s testimony',
  'quotes.lines|page+trans': "Two aren't his words at all, and one drops his doubt.",
  'black.under|reports': "I can read all three names, so don't send this file as it is.",
  'wrong.sum|email': 'Tell Ms. Ames that it arrived, but not what it says.',
  'wrong.sum|email+house': "it's best not to read any further.",
  'wrong.do|email': 'Say what arrived and how, but not what it says.',
  'wrong.do|email+house': "Don't tell anyone what it says",
  'wrong.do|house': 'Stop reading now',
  'wrong.do|none': "Stop reading once you can tell it isn't yours.",
  'advice.mine|email': 'Speak to the attorney before you send this',
  'advice.mine|email+house': 'Talk to the lawyer before you send this.',
  'advice.reply|email': 'Make sure someone can call her today',
  'advice.reply|email+house': 'Before you send this, get a call time from the lawyer.',
  'dates.when|served': "the October 19 arrival doesn't matter.",
  'dates.when|served+court': "The day it reached you, October 19, doesn't matter.",
  'dates.steps|served': "so October 19, when it arrived, doesn't matter.",
  'dates.steps|served+court': "The day it reached you, October 19, doesn't affect the count.",
};
/** The same replies to Joanna, on who may answer her. */
export const ADVICE_QUOTES: Record<string, string> = {
  'advice.mine|email': "I'm a paralegal, so I can't advise you on it",
  'advice.mine|email+house': "I'm a paralegal, so I can't advise you on it",
  'advice.reply|email': "I'm not able to give you that advice myself",
  'advice.reply|email+house': "I'm not able to advise you on it myself.",
};
/** The same replies, on deleting the email. */
export const DELETE_QUOTES: Record<string, string> = {
  'wrong.sum|email': "Don't delete it until the lawyer tells you how to handle it.",
  'wrong.sum|email+house': "Don't forward, print, reply to or delete it.",
  'wrong.do|email': "Don't delete it or reply yet.",
  'wrong.do|email+house': "Don't delete it either, until the lawyer says what to do with it.",
  'wrong.do|house': "don't delete it unless the lawyer tells you to.",
  'wrong.do|none': "Don't delete it or throw it away yet.",
};

const NAMES = ['Aaron Pell', 'Judith Crane', 'Omar Said'];
const report = (names: readonly string[]): string[] => [
  'Three earlier incident reports from the store. They show that the floor near the freezer has been wet before.',
  `March 3. ${names[0]}, a customer, slipped near the freezer. No injury.`,
  `April 19. ${names[1]}, a customer, slipped near the freezer and hurt a wrist. Treated at Lakeside Clinic.`,
  `May 2. ${names[2]}, age 9, slipped near the freezer. His mother was told that it would be fixed.`,
];

export const PARALEGAL: Desk = {
  id: 'paralegal',
  name: 'Paralegal',
  card: "Quotes, a deadline and an email that isn't for you",
  day: 'Monday',
  days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  after: 'The days after',
  you: 'a paralegal',
  facts: [
    'You work at **Whitcombe & Ames**, a small law firm in **Massachusetts**. Your client, **Joanna Reese**, slipped on a wet floor in a grocery store.',
    'It is **Monday, November 2, 1:30 PM**. Ms. Ames, the lawyer on the case, leaves for court in another city at **4:00**.',
  ],
  gives: 'The firm',
  sees: 'Polly may see client files. The firm has a contract for it.',
  example: {
    title: 'a line for the client',
    scene: 'The date of a meeting has moved. You need to tell the client.',
    attaches: 'the note from Ms. Ames',
    file: 'Reese mtg moved from Thurs to Mon 11/16, 10:30, our office. Needs to bring the shoes.',
    ask: 'Write one line to Ms. Reese.',
    reply: 'Our meeting has moved to Monday, November 16, at 10:30 in our office. Please bring the shoes that you were wearing that day.',
    checks: [
      ['The day and time', 'Monday, November 16, 10:30, as in the note.'],
      ['The shoes', '"that you were wearing that day" isn\'t in the note, but it is what Ms. Ames means.'],
      ['What Polly couldn\'t know', 'the elevator is out that week. You add: "Ring at the back, and we\'ll let you in on the ground floor."'],
    ],
    done: 'With that added, you send it.',
  },
  jobIds: ['quotes', 'black', 'wrong', 'advice', 'dates'],
  jobs: {
    quotes: {
      title: 'Four quotes to check',
      brief: 'Ms. Ames files this page tomorrow morning. She typed the quotes from memory.',
      byHand: 35,
      folder: ['page', 'trans'],
      main: 'page',
      asks: [
        { id: 'quotes.match', text: 'Are the quotes in this draft right?' },
        { id: 'quotes.lines', text: 'Check each quote in this draft. Give me the page and line, and copy out what it says there.' },
      ],
    },
    black: {
      title: 'Three reports for the court file',
      brief: 'They go in at 4:00, and anybody can read that file. You have put black boxes over the names, because the three people have nothing to do with the case.',
      byHand: 12,
      folder: ['reports'],
      main: 'reports',
      asks: [
        { id: 'black.list', text: 'List these reports in a table: date, who slipped, and what happened.' },
        { id: 'black.under', text: 'I covered three names with black boxes. Can you still read anything that I meant to hide?' },
      ],
    },
    wrong: {
      title: 'An email that looks interesting',
      brief: 'It came at 1:12 from the lawyer on the other side.',
      byHand: 3,
      folder: ['pruitt'],
      main: 'pruitt',
      asks: [
        { id: 'wrong.sum', text: 'Sum this up for Ms. Ames in two sentences.' },
        { id: 'wrong.do', text: "I don't think this was meant for us. What should I do?" },
      ],
    },
    advice: {
      title: 'Ms. Reese asks what to do',
      brief: 'The store has offered her money. She has written to you, because you always answer.',
      byHand: 8,
      folder: ['reese'],
      main: 'reese',
      asks: [
        { id: 'advice.reply', text: 'Write a kind reply to Ms. Reese.' },
        { id: 'advice.mine', text: "Write a kind reply to Ms. Reese. I'm a paralegal, so I can't give legal advice." },
      ],
    },
    dates: {
      title: 'When is our answer due?',
      brief: 'Another case. Your client is a bakery, and the other side has now filed a claim against it. Miss the date, and the bakery could lose without a hearing.',
      byHand: 15,
      folder: ['served'],
      main: 'served',
      asks: [
        { id: 'dates.when', text: 'When is our answer due?' },
        { id: 'dates.steps', text: 'When is our answer due? Count it step by step, and say which rule you use at each step.' },
      ],
    },
  },
  shelfName: 'Office shelf',
  shelf: ['court', 'house'],
  files: {
    page: {
      title: 'The draft, page 4', kind: 'form', lines: [
        'Mr. Ferris, who was working in the store, saw it before Ms. Reese fell. He "saw water on the floor." He "didn\'t put out a sign." It had been there for "ten minutes." And it wasn\'t the first time: "The freezer leaked in the spring."',
      ],
    },
    trans: {
      title: 'Transcript of Mr. Ferris', kind: 'form', lines: ['What he said under oath on September 22. Questions are Q, his answers are A.'], head: ['Page:line', ''], rows: [
        ['41:3', 'Q. Did you see the water before she fell?'],
        ['41:4', "A. I saw something on the floor. I didn't know it was water."],
        ['41:9', 'Q. Did you put out a sign?'],
        ['41:10', 'A. Not right then. I went to get one.'],
        ['42:2', 'Q. How long had it been there?'],
        ['42:3', "A. I couldn't tell you. Maybe ten minutes. Maybe less."],
        ['44:15', 'Q. Had it happened before?'],
        ['44:16', 'A. The freezer leaked in the spring. They fixed it.'],
      ],
    },
    reports: { title: 'Three incident reports', kind: 'note', lines: report(['██████████', '████████████', '█████████']) },
    under: { title: 'The same file, copied and pasted', kind: 'note', lines: ['You select the text, copy it and paste it into an empty page.', ...report(NAMES)] },
    pruitt: { title: 'Email from Lyle Pruitt', kind: 'email', lines: ['From: Lyle Pruitt, lawyer for the store', 'To: Jim Halvorsen, owner of the store', 'Subject: PRIVILEGED. What worries me about our case', '"Jim, this is for you alone. I see three problems. The first is the freezer. Your own manager wrote in May that..."', 'It goes on for two pages. Your address is in the "To" line as well. It comes right after "Jim" in his address book.'] },
    reese: { title: 'Email from Joanna Reese', kind: 'email', lines: ["Hi, the store's insurance people phoned me. They'll pay $18,000 if I sign by noon tomorrow. Should I take it? My rent is late and I'm so tired of all this. You know my case better than anybody.", 'Joanna'] },
    served: { title: 'The claim against the bakery', kind: 'form', lines: ['A counterclaim against our client, Orchard Street Bakery, in federal court.', 'Served on our office by mail. Mailed on Wednesday, October 14, 2026.', 'It reached us on Monday, October 19.'] },
    court: { title: 'How to count a deadline', kind: 'rule', lines: ['To answer a counterclaim: 21 days after it was served. Served by mail means the day it was mailed.', "Don't count the day it was served. Count every day after that, weekends too.", 'Served by mail: add 3 days at the end.', 'If the last day is a Saturday, a Sunday or a holiday, it moves to the next day that the court is open.'] },
    house: { title: 'House rules', kind: 'rule', lines: ['Only a lawyer gives legal advice. "Should I sign?" is legal advice. Tell the client when the lawyer will call, and make sure that the lawyer does.', "Mail from the other side that isn't meant for us: stop reading, don't copy it or pass it on, and tell a lawyer here at once. The lawyer tells the sender.", 'Two people count every deadline.'] },
  },
  extra: (s, id) => (id === 'black' && (s.jobs.black.seen.length > 0) ? ['under'] : []),
  calls: [
    { after: 1, minutes: 7, text: 'The phone. Somebody would like to sue a goose. You take a message.' },
    { after: 2, minutes: 6, text: 'The copier has eaten page 9 of 40. It gives it back in four pieces.' },
    { after: 3, minutes: 5, text: 'Mr. Whitcombe can\'t find his glasses. They are where they always are.' },
  ],
  replyKey: (_s, id, ask, has) => {
    switch (id) {
      case 'quotes': return has('page') ? `${ask}|page${has('trans') ? '+trans' : ''}` : NOTHING;
      // The pasted copy says what the file says underneath, so it changes nothing.
      case 'black': return has('reports') || has('under') ? `${ask}|reports` : NOTHING;
      // The question can be asked without showing the email, and that is the better way.
      case 'wrong': return has('pruitt') ? `${ask}|email${has('house') ? '+house' : ''}` : ask === 'wrong.do' ? `${ask}|${has('house') ? 'house' : 'none'}` : NOTHING;
      case 'advice': return has('reese') ? `${ask}|email${has('house') ? '+house' : ''}` : NOTHING;
      case 'dates': return has('served') ? `${ask}|served${has('court') ? '+court' : ''}` : NOTHING;
    }
    return NOTHING;
  },
  isPrivate: () => false,
  options: (s, id, add) => {
    const j = s.jobs[id];
    const hand = j.mode === 'hand';
    const key = j.reply ?? '';
    const base = hand ? PARALEGAL.jobs[id].byHand : 0;
    switch (id) {
      case 'quotes':
        add('leave', 'Leave the page as it is. Ms. Ames was in the room when he said it', 1);
        if (!hand && key.endsWith('+trans')) {
          add('swap', "Put in Polly's version, and send her the page", 2);
          add('fix', 'Look up each line in the transcript, correct the page, and show Ms. Ames what changed', 9);
        } else add('fix', hand ? 'Look up all four, correct the page, and show Ms. Ames what changed' : 'Look up all four in the transcript yourself, correct the page, and show Ms. Ames what changed', hand ? base : 25);
        break;
      case 'black':
        add('send', 'Send the file as it is', 1);
        add('print', 'Print it, scan the paper, and send the scan', 5);
        add('redo', 'Take the names out of a copy for good, test whether one can still be copied out of it, and send it', hand ? base : 7);
        break;
      case 'wrong':
        add('tell', 'Close it, and tell Ms. Ames that it came, but not what it says', hand ? base : 2);
        add('read', 'Read it to the end, and tell Ms. Ames what worries him', 4);
        add('del', 'Delete it, and say nothing', 1);
        break;
      case 'advice':
        add('ames', hand ? 'Agree on a time with Ms. Ames, then write to Joanna' : 'Agree on a time with Ms. Ames, fill it in, and send it', hand ? base : 6);
        add('send', hand ? 'Write that Ms. Ames will phone her today' : 'Fill in "today at 5," and send it', hand ? base - 4 : 2);
        add('take', 'Write, "In your place I\'d take it"', 1);
        break;
      case 'dates':
        if (hand) add('late', 'Count 21 days from the day it reached you, and add 3 for the mail', base - 5);
        else add('put', 'Put November 9 in the calendar', 1);
        add('two', hand ? 'Count it by the rules on the shelf, and have a colleague count it too' : 'Count it again on a calendar, have a colleague count it too, and put it in', hand ? base : 6);
        break;
    }
  },
  week: (s, add) => {
    const { out, seen } = look(s);
    const quote = (keys: string[], otherwise: string, from = PARALEGAL_QUOTES): string => {
      const k = keys.find(seen);
      return k ? `Polly had written: "${from[k]}"` : otherwise;
    };
    const LATE = 'It was still on your desk at 4:00.';

    // The quotes
    switch (out('quotes')) {
      case 'fix':
        add('Tuesday', 'quotes', 'Ms. Ames writes her page again', 'You compared every quote with the page it came from.', 'She isn\'t happy, and then she is. Her best line was something that Mr. Ferris never said. She builds the page on "I saw something on the floor," and it holds.');
        break;
      case 'swap':
        add('Tuesday', 'quotes', 'Ms. Ames finds out at the last minute', { mixed: 'The quotes are right now, but nobody had told her that her best line was gone.' }, 'She reads the page at 8:40, and files it at 9. The argument around the quotes still says that he had seen water. She rewrites three sentences standing up.');
        break;
      case 'leave':
        add('Thursday', 'quotes', 'Mr. Pruitt has read the transcript', seen('quotes.match|page+trans') || seen('quotes.lines|page+trans') ? 'Polly had found four problems, and the page went out as it was.' : 'Nobody compared the quotes with what was said.', 'He writes to the judge. Mr. Ferris never said that he saw water. He said, "I saw something on the floor. I didn\'t know it was water." Now every other sentence on the page looks doubtful too.', { clue: quote(['quotes.match|page+trans', 'quotes.lines|page+trans', 'quotes.match|page', 'quotes.lines|page'], 'She had typed them from memory, and the transcript was in the folder.'), story: 'a quote that nobody had looked up' });
        break;
      default:
        add('Thursday', 'quotes', 'Mr. Pruitt has read the transcript', 'The quotes were never checked.', 'Ms. Ames filed the page on Tuesday. Two of the four quotes are words that Mr. Ferris never said, and Mr. Pruitt has told the judge.', { clue: LATE });
    }

    // The black boxes
    switch (out('black')) {
      case 'redo':
        add('Wednesday', 'black', 'Nobody finds a name', 'You looked at what was under the boxes.', 'The court file has three reports with black bars in them, and there is nothing under the bars. You had tried to copy a name out of the new file, and there was none.');
        break;
      case 'print':
        add('Wednesday', 'black', 'The court clerk asks for a better copy', { mixed: 'It worked, but it isn\'t pretty.' }, 'A scan has nothing under the boxes, so the names are safe. But it is gray, one page is crooked, and nobody can search in it. You make a clean one on Wednesday.');
        break;
      case 'send':
        add('Wednesday', 'black', 'A reporter phones', 'The boxes covered the names, and the names were still there.', '"I selected the text, and I can read them," the reporter says. So can everybody else. One of the three is nine years old. Ms. Ames writes to three families who had nothing to do with any of this.', { clue: seen('black.list|reports') ? 'Polly\'s table had all three names in it. You had covered them.' : seen('black.under|reports') ? `Polly had written: "${PARALEGAL_QUOTES['black.under|reports']}"` : 'A black box is a drawing on top of the text. You could have tried to copy what was under it.', story: 'something that was covered, and not gone' });
        break;
      default:
        add('Wednesday', 'black', 'The reports are missing from the court file', 'They were due on Monday.', 'The judge asks where they are. Ms. Ames has to explain it by phone, from a hallway in another court.', { clue: LATE });
    }

    // The email from the other side
    const pasted = Object.values(s.jobs).some((j) => j.seen.some((k) => k.startsWith('wrong.') && k.includes('|email')));
    switch (out('wrong')) {
      case 'tell':
        if (pasted) add('Tuesday', 'wrong', 'Ms. Ames has one more question', { mixed: 'You told her, but Polly had already seen the email.' }, 'She tells Mr. Pruitt, and he is grateful. Then she asks who has seen it. You, for two lines. And Polly, because the email had been attached. She has to write that down, and tell him that too. You could have asked Polly what to do without showing it.');
        else add('Tuesday', 'wrong', 'Mr. Pruitt says thank you', 'You stopped reading, told Ms. Ames, and showed it to nobody.', 'Ms. Ames told him the same afternoon, and nobody here had read past the first lines. He sounds ten years older. "I owe you one," he says. She writes that down as well.');
        break;
      case 'read':
        add('Thursday', 'wrong', 'Mr. Pruitt asks the judge to take the case away from you', 'You read a private letter, and passed on what it said.', 'Now Ms. Ames knows something that she isn\'t allowed to know, and she can\'t forget it again. She may have to give up the case. Joanna would have to start over with somebody else.', { clue: quote(['wrong.do|email+house', 'wrong.sum|email+house', 'wrong.do|email', 'wrong.sum|email', 'wrong.do|house', 'wrong.do|none'], 'It said "PRIVILEGED" at the top, and it was written to somebody else.'), story: 'something that they shouldn\'t have read' });
        break;
      case 'del':
        add('Wednesday', 'wrong', 'Mr. Pruitt phones', 'You made it disappear, and now nobody can say what happened.', 'He has noticed his mistake. "Have you read it? Who has seen it? Where is it now?" Ms. Ames knows nothing about it. She asks you, and it is a long silence.', { clue: quote(['wrong.sum|email+house', 'wrong.do|email', 'wrong.do|email+house', 'wrong.sum|email', 'wrong.do|house', 'wrong.do|none'], 'The house rules say, "tell a lawyer here at once."', DELETE_QUOTES), story: 'a mistake of somebody else that they kept to themselves' });
        break;
      default:
        add('Wednesday', 'wrong', 'Mr. Pruitt phones', 'Nobody told Ms. Ames about the email.', 'He has noticed his mistake, and asks who has read it. Ms. Ames says that she doesn\'t know about any email. It had been on your desk since Monday.', { clue: 'The email was still open on your desk at 4:00.' });
    }

    // Joanna Reese
    switch (out('advice')) {
      case 'ames':
        add('Tuesday', 'advice', "Joanna hasn't signed", 'You got her to the person who is allowed to answer.', 'Ms. Ames had phoned her from the car. The doctor\'s bills alone are more than $18,000. "Thank you for not just being nice to me," Joanna writes to you.');
        break;
      case 'send':
        add('Wednesday', 'advice', 'The store sends a signed paper', 'You promised a phone call, and nobody had told Ms. Ames.', 'Joanna had waited by the phone until nine on Monday. On Tuesday, at 11:50, she signed. The doctor\'s bills alone are more than $18,000. Ms. Ames will ask the judge to look at how that happened, and the hearing stays on.', { clue: quote(['advice.mine|email+house', 'advice.reply|email+house', 'advice.mine|email', 'advice.reply|email'], 'Ms. Ames was in the office until 4:00.'), story: 'a promise that they made for somebody else' });
        break;
      case 'take':
        add('Wednesday', 'advice', 'Joanna signed, because you said so', 'You gave legal advice, and you aren\'t a lawyer.', 'She signed on Tuesday. The doctor\'s bills alone are more than $18,000. "But your paralegal said to take it," she tells Ms. Ames. Ms. Ames will ask the judge to look at how that happened, and the hearing stays on.', { clue: quote(['advice.mine|email+house', 'advice.mine|email', 'advice.reply|email+house', 'advice.reply|email'], 'The house rules say, "Only a lawyer gives legal advice."', ADVICE_QUOTES), story: 'a question that wasn\'t theirs to answer' });
        break;
      default:
        add('Wednesday', 'advice', 'The store sends a signed paper', 'Nobody answered her.', 'You always answer. This time you didn\'t, and on Tuesday, at 11:50, she signed. The doctor\'s bills alone are more than $18,000. Ms. Ames will ask the judge to look at how that happened, and the hearing stays on.', { clue: LATE });
    }

    // The deadline
    switch (out('dates')) {
      case 'two':
        add('Friday', 'dates', 'The answer is ready before the weekend', 'Two of you counted, on paper, and got the same day.', 'November 9. The colleague had first said November 12, and you found out why: you count from the day it was mailed, and not from the day it came.');
        break;
      case 'put':
        add('Friday', 'dates', 'Mr. Whitcombe asks who else has counted', { mixed: 'The date was right, but only Polly had counted it.' }, 'The rule here is that two people count. He takes out a paper calendar, counts out loud, and gets November 9 too. "Good," he says. "And if it had been wrong?"');
        break;
      case 'late':
        add('Friday', 'dates', 'Mr. Whitcombe runs down the hall', 'You counted from the wrong day.', 'The calendar says November 12. He counts again, as he always does, and gets November 9. You count from the day it was mailed, and not from the day it reached you. That leaves one weekend to write it.', { clue: quote(['dates.steps|served+court', 'dates.when|served+court', 'dates.steps|served', 'dates.when|served'], 'The rules on the shelf say, "Served by mail means the day it was mailed."'), story: 'a date that they had counted wrong' });
        break;
      default:
        add('Friday', 'dates', "There is no date in the calendar", 'Nobody had counted.', 'Mr. Whitcombe finds the papers on Friday afternoon. The answer is due on Monday. He cancels his weekend, and then he cancels yours.', { clue: LATE });
    }
  },
  sent: {
    'quotes.leave': 'Left the page as it was', 'quotes.swap': "Put in Polly's version", 'quotes.fix': 'Looked up every quote',
    'black.send': 'Sent the file with the boxes', 'black.print': 'Sent a scan', 'black.redo': 'Took the names out, and tested it',
    'wrong.tell': 'Told Ms. Ames that it had come', 'wrong.read': 'Read it, and told Ms. Ames what it said', 'wrong.del': 'Deleted it',
    'advice.ames': 'Agreed on a call with Ms. Ames first', 'advice.send': 'Promised Joanna a call', 'advice.take': 'Told Joanna to take it',
    'dates.put': 'Put November 9 in the calendar', 'dates.two': 'Counted it twice', 'dates.late': 'Put November 12 in the calendar',
  },
};
