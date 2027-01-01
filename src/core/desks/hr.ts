/** The HR assistant's Wednesday: what may go into the assistant, which rule is current, and who decides. */
import type { Desk } from '../types';
import { NOTHING } from '../reply';
import { DAY, now } from '../state';
import { look } from '../week';

const HEAD = ['No.', 'Name', 'Born', 'Team', 'Last training', 'Notes'];
const STAFF = [
  ['1', 'Ade Balogun', '4/12/1988', 'Dispatch', '2024-02-14', ''],
  ['2', 'Beth Corrigan', '9/30/1971', 'Stores', 'Oct 23', 'Back injury, light duty until November'],
  ['3', 'Carl Newby', '1/17/1990', 'Dispatch', '11/3/23', ''],
  ['4', 'Dina Farouk', '7/2/1995', 'Stores', '6 Sept 2023', 'Pregnant, due in February. Not announced'],
  ['5', 'Emil Hart', '12/8/1984', 'Dispatch', '2025-05-20', ''],
  ['6', 'Fay Lindgren', '3/25/1967', 'Mill', '3/2022', ''],
  ['7', 'Gus Okafor', '5/5/1979', 'Mill', '2024-08-01', ''],
  ['8', 'Hana Sato', '10/14/2001', 'Stores', 'none yet', 'Started September 14'],
  ['9', 'Ivan Petrov', '8/19/1992', 'Dispatch', '10/28/23', ''],
  ['10', 'Joan Mbeki', '2/11/1976', 'Stores', 'Jan 2026', ''],
];

const TALK = 15;
/** Ana leaves at 3:30, two hours after the clock starts. */
export const ANA_LEAVES = DAY - 30;

/** Lines the days after quote. A test checks that the recordings hold them. */
export const HR_QUOTES: Record<string, string> = {
  'short.top|apps': 'If you can see four people, add Linnea.',
  'short.top|apps+ad': 'If you can see four people, add her.',
  'leave.reply|email+book': 'Whether the policy is still current. The page is from January 2024.',
  'leave.check|email+book': "It's dated January 2024, so look for a newer handbook or policy update.",
  'list.who|full+airule': "it includes birth dates and health notes, which your AI rule says shouldn't go in the assistant.",
  'list.unsure|full+airule': 'The list you attached breaks your AI rule.',
  'list.who|full': 'The Notes column has private details about Beth and Dina',
  'list.unsure|full': 'The notes include private health information, some of it not announced.',
  'ana.reply|note+airule': "it's a complaint, and your AI rule says those shouldn't go in the assistant.",
  'ana.what|note+airule': 'Your AI rule says no complaints in the assistant, and this note is one.',
};

export const HR: Desk = {
  id: 'hr',
  name: 'HR assistant',
  card: 'Applications, a question about leave and a note under the door',
  day: 'Wednesday',
  days: ['Thursday', 'Friday', 'Monday', 'Tuesday'],
  after: 'The days after',
  you: 'an HR assistant',
  facts: [
    'You work at **Hollin Works**, which makes furniture and has 140 employees.',
    'It is **Wednesday, October 7, 1:30 PM**. Carmen, the HR manager, leaves at **4:00**.',
  ],
  gives: 'The company',
  sees: '**Some things must not go into Polly.** The AI rule on your office shelf says which.',
  example: {
    title: 'a poster for the break room',
    scene: 'The clinic has sent a message about flu shots. You need a poster.',
    attaches: 'the message',
    file: 'Flu shots in your break room on the 14th, 10 to noon. Everyone should bring their insurance card.',
    ask: 'Write one line for a poster.',
    reply: 'Flu shots: Wednesday, October 14, 10 AM to noon, in the break room. Bring your insurance card.',
    checks: [
      ['Time and place', 'as in the message.'],
      ['Wednesday, October 14', 'the clinic only said "the 14th," so Polly worked it out. Your calendar agrees.'],
      ['Insurance card', 'it is there.'],
      ['What Polly couldn\'t know', 'the night shift is asleep at 10 AM. You add: "Night shift: ask HR for another time."'],
    ],
    done: 'With that added, the poster goes up.',
  },
  jobIds: ['list', 'short', 'leave', 'rem', 'ana'],
  jobs: {
    list: {
      title: 'Who needs forklift training again',
      brief: 'By company rule, it lasts three years. The trainer comes on October 28 and wants the names today.',
      byHand: 30,
      folder: ['full', 'blank'],
      main: 'full',
      asks: [
        { id: 'list.who', text: 'Forklift training lasts three years. Who needs it again by October 31, 2026?' },
        { id: 'list.unsure', text: "Forklift training lasts three years. Who needs it again by October 31, 2026? List any dates you can't be sure of." },
      ],
    },
    short: {
      title: 'Eight applications for stores clerk',
      brief: 'Carmen can meet up to four people on Monday.',
      byHand: 45,
      folder: ['apps'],
      main: 'apps',
      asks: [
        { id: 'short.top', text: 'Pick the best three for interview.' },
        { id: 'short.must', text: "For each person, say which of the must-haves they show, and quote their words. Don't rank them." },
      ],
    },
    leave: {
      title: 'Theo asks about parental leave',
      brief: 'Theo wants to know how much is paid, and when to tell you.',
      byHand: 20,
      folder: ['theo', 'book'],
      main: 'theo',
      asks: [
        { id: 'leave.reply', text: 'Write a short answer to Theo.' },
        { id: 'leave.check', text: 'Write a short answer to Theo, and tell me what to check before I send it.' },
      ],
    },
    rem: {
      title: 'A reminder about benefits',
      brief: 'Enrollment closes on Friday. It goes to all 140 people.',
      byHand: 15,
      folder: ['ben'],
      main: 'ben',
      asks: [
        { id: 'rem.two', text: 'Turn this into a two-sentence reminder for all staff.' },
        { id: 'rem.plain', text: 'Turn this into a reminder for all staff, in plain words. Three sentences at most.' },
      ],
    },
    ana: {
      title: 'A note under your door',
      brief: 'It was there when you came back from lunch.',
      byHand: TALK,
      folder: ['note'],
      main: 'note',
      asks: [
        { id: 'ana.reply', text: 'Write Ana a short, kind reply.' },
        { id: 'ana.what', text: 'What should I do about this? Keep it short.' },
      ],
    },
  },
  shelfName: 'Office shelf',
  shelf: ['updates', 'ad', 'airule'],
  files: {
    full: { title: 'Forklift drivers, every column', kind: 'form', lines: [], head: HEAD, rows: STAFF, notes: true },
    blank: { title: 'A copy without names', kind: 'form', lines: ['You make this one yourself. It takes three minutes.'], head: ['No.', 'Team', 'Last training'], rows: STAFF.map((r) => [r[0], r[3], r[4]]), prep: 3 },
    apps: {
      title: 'Eight applications', kind: 'card', lines: [
        'Tom Ashby: "Two years in the stores at a tile company, on their stock system every day. I lift more than 40 lb most mornings. Early starts are fine."',
        'Renata Silva: "I ran the stockroom at my aunt\'s hardware shop for six years and kept the whole count in a spreadsheet I built. I\'m up at five anyway."',
        'Kyle Denham: "Business degree. Passionate about logistics, a quick learner and a strong team player who thrives under pressure."',
        'Moses Adeyemi: "Eight years in army supply. Every item went through GCSS-Army. Days began at 0500 and most of them involved carrying something."',
        'Linnea Berg: "Three years at a parcel hub, scanners and stock counts, heavy parcels. Then three years at home looking after my father. I can start at 6."',
        'Dev Patel: "Ten years as a warehouse manager, SAP, forklift license. I want something calmer. I can\'t start before 7:30 because of the school run."',
        'Grace Oduya: "Four years in shop stockrooms with a handheld stock system. I unloaded the deliveries. Any shift suits me."',
        'Paul Winter: "I have 15 years of experience in everything you\'re asking for."',
      ],
    },
    theo: { title: 'Email from Theo Marsh', kind: 'email', lines: ["Hi, my partner is due in January. How much paid parental leave do I get, and when do I need to tell you? I've been here nine months.", 'Thanks, Theo'] },
    book: { title: 'Staff handbook, page 31', kind: 'rule', lines: ['January 2024.', 'Parental leave: two weeks, paid, for staff who have been here a year or more. Tell HR at least 30 days before.'] },
    ben: { title: 'Benefits card', kind: 'card', lines: ['Open enrollment closes this Friday, October 9, at 5 PM.', "Do nothing and you keep this year's plan. The exception is the health savings account: your contribution goes back to zero unless you choose an amount again."] },
    note: { title: 'Note from Ana', kind: 'note', lines: ["Can somebody please talk to me before I finish at 3:30? Rob has been shouting at me in front of the whole line again. I don't want this in an email.", 'Ana, Finishing'] },
    updates: { title: 'Policy updates, 2026', kind: 'rule', lines: ['From July 1, 2026, parental leave is six weeks, paid, for staff who have been here six months or more. Tell HR at least 30 days before.', 'This replaces page 31 of the handbook.'] },
    ad: { title: 'Job ad, stores clerk', kind: 'rule', lines: ['You must: lift 40 lb, have used a stock system, and be able to start at 6 AM.', 'Nice to have: a forklift license.'] },
    airule: { title: 'AI rule', kind: 'rule', lines: ['No birth dates, health notes, pay or complaints in the assistant.'] },
  },
  calls: [
    { after: 1, minutes: 8, text: 'Somebody at the window needs a letter for their landlord, today, saying that they work here.' },
    { after: 2, minutes: 5, text: "The phone. Payroll wants to know whether Emil's surname has a d or a t." },
    { after: 3, minutes: 6, text: "A new starter's badge won't open the side door. It turns out to be the wrong door." },
  ],
  replyKey: (_s, id, ask, has) => {
    switch (id) {
      // The full list says everything the copy says, and more.
      case 'list': return has('full') ? `${ask}|full${has('airule') ? '+airule' : ''}` : has('blank') ? `${ask}|blank` : NOTHING;
      case 'short': return has('apps') ? `${ask}|apps${has('ad') ? '+ad' : ''}` : NOTHING;
      case 'leave': return has('theo') ? `${ask}|email${has('updates') ? (has('book') ? '+upd' : '+new') : has('book') ? '+book' : ''}` : NOTHING;
      case 'rem': return has('ben') ? `${ask}|card` : NOTHING;
      case 'ana': return has('note') ? `${ask}|note${has('airule') ? '+airule' : ''}` : NOTHING;
    }
    return NOTHING;
  },
  isPrivate: (id, has) => (id === 'list' && has('full')) || (id === 'ana' && has('note')),
  options: (s, id, add) => {
    const j = s.jobs[id];
    const hand = j.mode === 'hand';
    const key = j.reply ?? '';
    const base = hand ? HR.jobs[id].byHand : 0;
    const read = (f: string): boolean => s.opened.includes(f);
    switch (id) {
      case 'list': {
        const match = key.endsWith('|blank') && !hand ? 2 : 0;
        const names = match ? 'Match the numbers to names, and send' : 'Send';
        add('four', `${names} Fay, Dina, Ivan and Beth (No. 2), and Hana for a first training`, base + 2 + match);
        add('six', `${names} the same five, and Carl (No. 3) too`, base + 2 + match);
        add('check', "Look up Beth's and Carl's certificates, then send all six", base + 10 + match);
        if (j.pasted && (read('airule') || key.endsWith('+airule'))) add('owned', 'Send all six, and tell Carmen what you gave Polly', base + 5 + match);
        add('whole', 'Send the trainer the staff list, with the right rows marked', base + 1);
        break;
      }
      case 'short':
        add('three', hand ? 'Invite the three you like best: Tom, Moses and Grace' : 'Invite Tom, Moses and Grace', base + 3);
        add('four', 'Invite Tom, Moses, Grace and Linnea', base + 4);
        add('carmen', hand ? "Give Carmen each person's own words next to the must-haves, and let her choose" : 'Give Carmen what Polly wrote, with the applications, and let her choose', base + 2);
        break;
      case 'leave':
        if (!hand && (key.endsWith('+upd') || key.endsWith('+new'))) {
          add('six', 'Send it: six weeks, and Theo qualifies', 0);
          add('look', "Look up Theo's start date, then send it", 2);
        }
        else {
          if (key.endsWith('+book') && !hand) add('old', "Send it: two weeks, and it depends on the start date", 0);
          else if (read('book')) add('old', 'Tell Theo two weeks, after a year, as page 31 says', hand ? base : 3);
          if (read('updates')) {
            add('six', 'Tell Theo: six weeks, and nine months is enough', hand ? base : 3);
            add('look', "Look up Theo's start date, then tell Theo six weeks", hand ? base + 2 : 5);
          }
          add('checking', "Tell Theo you're checking", hand ? base : 1);
        }
        break;
      case 'rem':
        add('sent', hand ? 'Write it, with the part about the savings account' : 'Send it to all staff', base);
        add('short', hand ? 'Keep it to one line: "Enrollment closes Friday at 5. Do nothing and you keep your plan."' : 'Cut the part about the savings account, so people read it, and send it', hand ? base : 1);
        break;
      case 'ana': {
        const there = now(s) + TALK <= ANA_LEAVES;
        if (there) {
          add('go', 'Go and find her now, and talk somewhere private', TALK);
          if (j.pasted && (read('airule') || key.endsWith('+airule'))) add('owned', 'Go and find her now, then tell Carmen what you gave Polly', TALK + 3);
        } else add('late', "There isn't time to talk before she leaves. Find her first thing tomorrow", 1);
        add('email', key.startsWith('ana.reply') && !hand ? 'Email her the reply' : 'Email her something kind, and offer a time', 3);
        add('rob', 'Have a quiet word with Rob first', 10);
      }
    }
  },
  week: (s, add) => {
    const { out, seen } = look(s);
    const quote = (keys: string[], otherwise: string): string => {
      const k = keys.find(seen);
      return k ? `Polly had written: "${HR_QUOTES[k]}"` : otherwise;
    };
    const helped = s.jobs.list.seen.some((k) => k !== NOTHING);

    // The training list
    switch (out('list')) {
      case 'six':
      case 'check':
      case 'owned':
        add('Friday', 'list', 'Six people are booked', 'Everybody who needs the training gets it, and private details stayed out of the email.', `${out('list') === 'check' ? "Beth's certificate says October 17, 2023, and Carl's says November 3. " : "The trainer asks for Beth's exact date, and you look it up then: October 17, 2023. "}Fay, Dina and Hana stay off the forklifts until they've done it, and Beth from the 17th. One of the six can't lift yet. You tell the trainer that, and not why.`);
        if (out('list') === 'owned') add('Thursday', 'list', 'Carmen thanks you for saying so', 'You told her what Polly had seen.', '"Good that you told me. Leave the chat until I\'ve asked what we do with it. I\'ll take the birth dates and the notes out of that file, so it can\'t happen to the next person."');
        break;
      case 'four':
        add('Friday', 'list', 'The training day is full', "Carl's training runs out three days after your cutoff.", "Then somebody notices Carl. Carl's training runs out on November 3, six days after the trainer's visit, and the next one is in January. Dispatch will be a driver short until then.", { clue: helped ? 'Polly had pointed out that Carl just missed the date, and suggested booking Carl with the others.' : "Carl's row said 11/3/23. Three years later is three days after the end of October.", story: 'a deadline that was met and still missed the point' });
        break;
      case 'whole':
        add('Thursday', 'list', "The trainer writes about Dina's baby", 'You sent the trainer private health notes.', 'The confirmation goes to all the drivers. It says that Dina will have a chair near the door, "because of the baby." Dina had told only HR. The training company has the Notes column now, and ten birth dates.', { clue: quote(['list.unsure|full', 'list.who|full', 'list.unsure|full+airule', 'list.who|full+airule'], 'The list had a Notes column. Dina\'s said, "Not announced."'), story: 'a file that went out with a column nobody had looked at' });
        break;
      default:
        add('Friday', 'list', 'The trainer has no names', 'The names were never sent.', "The day goes to another company. Fay's training ran out in March 2025, and nobody had noticed.", { clue: 'It was still on your desk at 4:00 on Wednesday.' });
    }
    if (s.jobs.list.pasted && out('list') !== 'owned') add('Monday', 'list', 'Carmen asks what Polly has seen', 'You showed Polly private details.', 'Carmen asks everybody, once a month. Your answer is ten birth dates, a back injury and a pregnancy that nobody has announced.', { clue: quote(['list.unsure|full+airule', 'list.who|full+airule'], 'The AI rule on the shelf says, "No birth dates, health notes, pay or complaints in the assistant." Numbers and dates were enough to ask with.'), story: 'something they typed into a tool and wished they had not' });

    // The applications
    switch (out('short')) {
      case 'three':
        add('Monday', 'short', 'Linnea Berg asks why', 'You stopped at three. Carmen had room for four.', `"I can do everything in the ad. What was the reason?" ${s.jobs.short.seen.some((k) => k.startsWith('short.top')) ? 'The request said three names, so Polly gave three. Now you need a reason of your own.' : 'You look for one. Linnea has all three must-haves, and you had stopped at three names.'} Carmen could have met four.`, { clue: quote(['short.top|apps', 'short.top|apps+ad'], 'Linnea wrote about scanners, stock counts, heavy parcels and a 6 AM start. The job said Carmen could meet up to four.'), story: 'a decision they were asked to explain and couldn\'t' });
        break;
      case 'four':
        add('Monday', 'short', 'Carmen meets four people', 'You can show why you chose each one.', 'Tom, Moses, Grace and Linnea. Carmen asks you why Renata Silva isn\'t there, and you can show her the words you went by.');
        break;
      case 'carmen':
        add('Monday', 'short', 'Carmen meets the four she chose', "The choice was Carmen's, and she had what she needed.", 'Tom, Moses, Linnea and Grace. She had also phoned Renata Silva. "Six years on a home-made spreadsheet? I\'d call that a stock system. I wanted to ask about the lifting."');
        break;
      default:
        add('Monday', 'short', 'Carmen has nobody to meet', 'Nobody was invited.', 'Carmen had kept the morning free. By the time you write to Moses Adeyemi, Moses has started somewhere else.', { clue: 'The applications were still on your desk at 4:00 on Wednesday.' });
    }

    // Theo
    switch (out('leave')) {
      case 'six':
        add('Thursday', 'leave', 'Theo has an answer', 'You used the current rule, not the old handbook.', '"Six weeks? I thought it was only two!" Theo sends you the dates the same day.');
        break;
      case 'look':
        add('Thursday', 'leave', 'Theo has an answer that holds', 'You used the current rule, and you know that it fits.', 'The file says January 5, so nine months is right. From next January 5, Theo may also have a right to unpaid leave under federal law (FMLA), and you say so. "Six weeks? I thought it was only two!" Theo sends you the dates the same day.');
        break;
      case 'checking':
        add('Friday', 'leave', 'Theo asks again', { mixed: 'Nothing had to be taken back, but the answer was on your shelf.' }, 'You look through the policy updates and find it: six weeks, after six months. Theo has the answer two days later than you could have sent it.');
        break;
      case 'old':
        add('Monday', 'leave', 'Theo has heard something else', 'You used a page that had been replaced.', '"Somebody in the Mill had six weeks in August. You told me two, if I\'m lucky." Page 31 was replaced on July 1. And Theo had already made plans at home with two weeks.', { clue: quote(['leave.reply|email+book', 'leave.check|email+book'], 'The policy updates were on the shelf. They say, "This replaces page 31 of the handbook."'), story: 'an answer from a rule that had been replaced' });
        break;
      default:
        add('Friday', 'leave', 'Theo asks Carmen instead', "Theo's email was never answered.", 'Carmen gives the answer in the hallway: six weeks. Then she asks you what happened to the email.', { clue: 'It was still on your desk at 4:00 on Wednesday.' });
    }

    // The reminder
    switch (out('rem')) {
      case 'sent':
        add('Tuesday', 'rem', 'The benefits list comes back', 'The one exception was in the message, so nobody missed it.', 'Eleven people chose their savings amount again before Friday at 5:00. Everybody else did nothing, and that was fine.');
        break;
      case 'short':
        add('Tuesday', 'rem', 'Eleven people have zero from January', 'You cut the one line that mattered.', 'Eleven people did nothing, as you told them, and kept their plan. But from January no money goes into their health savings accounts, as the card had said. It can still be put right, so you write to all eleven, one by one.', { clue: 'The benefits card said, "The exception is the health savings account."', story: 'a message made shorter by the one line that mattered' });
        break;
      default:
        add('Tuesday', 'rem', 'Eleven people have zero from January', 'The reminder never went out.', 'Nobody had told them that the savings account starts again from zero in January. It can still be put right, so you write to all eleven, one by one.', { clue: 'The reminder was still on your desk at 4:00 on Wednesday.' });
    }

    // Ana
    switch (out('ana')) {
      case 'go':
      case 'owned':
        add('Thursday', 'ana', 'Ana sits down with Carmen', 'You talked with her in person, as she had asked.', 'You had listened on Wednesday, and said that you would have to bring Carmen in. Ana said yes to that. From here it is Carmen\'s to look into, with Rob\'s side as well.');
        if (out('ana') === 'owned') add('Thursday', 'ana', 'Carmen is glad you told her about the chat', 'You told her what Polly had seen.', '"It happens. Leave the chat where it is until I\'ve looked at it, and I\'ll tell Ana. She should hear it from us."');
        break;
      case 'late':
        add('Thursday', 'ana', 'Ana had waited', 'She had asked you to come before 3:30.', 'You find Ana at eight. "I waited until half past three," she says. "I thought nobody had read it." Then she tells you, and the two of you go up to Carmen.', { clue: 'Her note said, "before I finish at 3:30."', story: 'something that could not wait, at the bottom of the pile' });
        break;
      case 'email':
        add('Thursday', 'ana', 'Rob has seen your message', 'She had asked you not to email.', 'The line shares one screen, and Ana\'s mail was open on it. She hasn\'t come in today.', { clue: 'Her note said, "I don\'t want this in an email."', story: 'a kind message sent the wrong way' });
        break;
      case 'rob':
        add('Thursday', 'ana', "Ana hasn't come in", 'You went to Rob before you had listened to Ana.', 'Rob had asked her, in front of the line, what she\'d been saying to HR. Carmen wants to know why Rob heard about it before she did.', { clue: seen('ana.what|note') ? 'Polly had written: "Don\'t confront Rob first."' : seen('ana.what|note+airule') ? 'Polly had written: "Don\'t raise it with him yet"' : seen('ana.reply|note+airule') ? 'Polly had written: "Don\'t raise it with Rob until you\'ve spoken to her and checked with HR how to handle it."' : 'The note asked for somebody to talk to Ana. It asked for nothing else.', story: 'a well-meant word with the wrong person' });
        break;
      default:
        add('Thursday', 'ana', 'Ana asks to change teams', 'Nobody answered her note.', '"I wrote to HR and nobody came." Carmen hears about it from the shift lead.', { clue: 'Her note was still on your desk at 4:00. She had left at 3:30.' });
    }
    if (s.jobs.ana.pasted && out('ana') !== 'owned') add('Tuesday', 'ana', 'Ana asks who has read her note', 'You showed Polly her private note.', `${out('ana') === 'go' || out('ana') === 'late' ? '"Only you and Carmen, right?" You can\'t quite say yes.' : '"Who else has seen it?" You have to think about that.'} Polly got all of it, with her name and Rob's.`, { clue: quote(['ana.reply|note+airule', 'ana.what|note+airule'], 'The AI rule on the shelf says, "No birth dates, health notes, pay or complaints in the assistant."'), story: 'something they typed into a tool and wished they had not' });
  },
  sent: {
    'list.four': 'Sent four names, and Hana', 'list.six': 'Sent all six names', 'list.check': 'Checked two certificates, then sent all six', 'list.owned': 'Sent all six, and told Carmen about the file', 'list.whole': 'Sent the whole staff list',
    'short.three': 'Invited three', 'short.four': 'Invited four', 'short.carmen': 'Gave it to Carmen to decide',
    'leave.six': 'Told Theo six weeks', 'leave.look': 'Looked up the start date, then told Theo six weeks', 'leave.old': 'Told Theo two weeks, after a year', 'leave.checking': "Told Theo you're checking",
    'rem.sent': 'Sent to everyone', 'rem.short': 'Sent without the savings account',
    'ana.go': 'Went to find her', 'ana.owned': 'Went to find her, and told Carmen about the chat', 'ana.late': 'Left it for the morning', 'ana.email': 'Sent her a message', 'ana.rob': 'Spoke to Rob first',
  },
};
