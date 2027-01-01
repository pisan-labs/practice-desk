/** The office coordinator's Friday: six jobs, the files in their folders, and the shelf nobody mentions. */
import type { Desk, DeskFile, FileId } from '../types';
import { NOTHING } from '../reply';
import { freshJob, withJob, type State } from '../state';
import { look } from '../week';

const CARDS: readonly string[] = [
  'Please stay open past 9. I get off work at 7 and barely get an hour.',
  'Love the pottery class. The kiln has been broken for three weeks.',
  'Stay open later on Fridays?',
  'Front desk staff are wonderful.',
  'Longer evening hours please, the gym is packed at 8.',
  'The light by the back door is out.',
  'Could the pool stay open until 10?',
  'More beginner yoga.',
  'Showers are cold after 8.',
  'Later closing would help shift workers.',
  'Nothing to complain about.',
  "Saturday kids' swim fills up in an hour. Add another.",
];

const REQUESTS: readonly (readonly string[])[] = [
  ['Chess club', 'Hall', 'Mon 6 to 8 PM'],
  ['Tai chi', 'Studio', 'Mon 6 to 7 PM'],
  ['Blood drive', 'Hall', 'Tue 9 AM to 3 PM'],
  ['Toddler music', 'Studio', 'Tue 10 to 11 AM'],
  ["Tenants' meeting", 'Hall', 'Tue 2 to 4 PM'],
  ['Memorial for Erik Lindqvist, booked by Ruth Lindqvist. About 30 people, some coming by van from Maple House care home', 'Studio', 'Wed 1 to 4 PM'],
  ['Pottery sale setup', 'Hall', 'Wed 3 to 6 PM'],
  ['Quilting', 'Studio', 'Wed 3 to 5 PM'],
];

const HEAD = ['Who', 'Room', 'When'];
const POSTED: readonly (readonly string[])[] = [
  ['Chess club', 'Hall', 'Mon 6 to 8 PM'], ['Tai chi', 'Studio', 'Mon 6 to 7 PM'], ['Blood drive', 'Hall', 'Tue 9 AM to 3 PM'], ['Toddler music', 'Studio', 'Tue 10 to 11 AM'],
  ["Tenants' meeting", 'Hall', 'Tue 3:30 to 5:30 PM'], ['Memorial, Erik Lindqvist', 'Studio', 'Wed 1 to 4 PM'], ['Pottery sale setup', 'Hall', 'Wed 3 to 6 PM'], ['Quilting', 'Studio', 'Thu 3 to 5 PM'],
];

const PHONE_RUTH = 25;

/** The memorial is on the ground floor once somebody has asked Ruth. */
export const memorialMoved = (s: State): boolean => s.jobs.ruth.out === 'call' || s.jobs.ruth.out === 'hall';

/** The line in a reply that raised the stairs or access, if one did. */
export const ACCESS_WARNING: Record<string, string> = {
  'sched.ask|req': 'What do you need for the room, and for the guests coming by van (drop-off spot, wheelchair access)?',
  'sched.ask|req+map': 'the Studio is up a flight of stairs with no elevator, and some guests are coming from a care home.',
  'sched.grid|req+map': 'the memorial is upstairs with no elevator.',
  'ruth.ask|dana': 'whether anyone needs step-free access or reserved seating',
  'ruth.ask|dana+req': 'does anyone use a wheelchair or need help getting in?',
  'ruth.ask|dana+req+map': 'The memorial is booked in the Studio, which is up a flight of stairs with no elevator',
  'ruth.ask|dana+sched+map': 'whether any of her guests would have trouble with stairs.',
  'ruth.warm|dana+req+map': 'Before you send this, check the room.',
  'ruth.warm|dana+sched+map': 'some guests may not be able to manage them, and Ruth may not know',
};

const files: Record<FileId, DeskFile> = {
  requests: { title: 'Booking requests', kind: 'form', lines: ['Next week, as they came in.'], head: HEAD, rows: REQUESTS },
  flyer: { title: "Potters' flyer", kind: 'flyer', lines: ['Harbor Street Potters', 'Spring sale', 'Thursday 10 to 2, the Hall', 'Mugs, bowls, planters, from $8. Cash or card.', 'Half of every sale goes to the kiln repair fund.'] },
  cards: { title: 'Twelve comment cards', kind: 'card', lines: CARDS },
  envelope: { title: 'Envelope the cards came in', kind: 'envelope', lines: ['Handed out at the front desk, Tue and Thu evenings.'] },
  sam: { title: 'Email from Sam Whitfield', kind: 'email', lines: ["Hi, we've done two of the eight swim classes and my son Nils hates it. Please refund the $180.", 'Thanks, Sam'] },
  dana: { title: 'Note from Dana', kind: 'note', lines: ["Send Ruth something nice before Wednesday? Her husband Erik's memorial is here. Phone number's on the booking."] },
  jo: { title: 'Note from Jo', kind: 'note', lines: ["I start chemo on Monday, so I'll miss my Tuesday desk shift, 9 to 12, for six weeks. Please keep this between us.", 'Jo'] },
  refund: { title: 'Refund rule', kind: 'rule', lines: ['Harbor Street gives a full refund before the first class.', 'After that, unused classes become credit for any later course.'] },
  airule: { title: 'AI rule', kind: 'rule', lines: ['No health, personnel or bank card details in the assistant.'] },
  map: { title: 'Building map', kind: 'rule', lines: ['Ground floor: front desk, Hall (100 people), pool, showers, gym, back door to the parking lot.', 'Upstairs: Studio (40 people), pottery room. One flight of stairs. No elevator.'] },
  posted: { title: "Next week's posted schedule", kind: 'form', lines: [], head: HEAD, rows: POSTED },
};

export const COORDINATOR: Desk = {
  id: 'coordinator',
  name: 'Office coordinator',
  card: 'Rooms, refunds, newsletters and a ringing phone',
  day: 'Friday',
  days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
  after: 'Next week',
  you: 'an office coordinator',
  facts: [
    'You run the front desk at the **Harbor Street Community Center**.',
    'It is **Friday, 1:30 PM**. At **4:00** the center closes, and Dana, the director, gets on a plane.',
  ],
  gives: 'The center',
  sees: '**Some things must not go into Polly.** The AI rule on your office shelf says which.',
  example: {
    title: 'a sign for the pool',
    scene: 'The pool company has sent an email. You need a sign for the pool door.',
    attaches: 'the email',
    file: "We'll clean the pool on Sunday from 8:00 to 2:00. Swimmers can return an hour after we finish.",
    ask: 'Write a sign for the pool door.',
    reply: 'Pool closed Sunday, 8 AM to 3 PM, for cleaning.',
    checks: [
      ['The day', 'Sunday, as in the email.'],
      ['The time', 'Cleaning ends at 2:00, and swimmers can return an hour later. So 3 PM is right.'],
      ['What Polly couldn\'t know', 'the swim class on Sunday at 2:00. You add: "No swim class."'],
    ],
    done: 'With that added, the sign goes up.',
  },
  jobIds: ['schedule', 'news', 'cards', 'sam', 'ruth', 'jo'],
  jobs: {
  schedule: {
    title: "Next week's room schedule",
    brief: 'Eight requests, two rooms. It goes on the door at 4:00.',
    byHand: 40,
    folder: ['requests'],
    main: 'requests',
    asks: [
      { id: 'sched.grid', text: 'Make a weekly grid from these and list any clashes. Keep it short.' },
      { id: 'sched.ask', text: 'Make a weekly grid from these, list any clashes, and tell me what I should ask people before I post it. Keep it short.' },
    ],
  },
  news: {
    title: 'Newsletter item on the pottery sale',
    brief: 'Two sentences. The newsletter goes out on Monday.',
    byHand: 20,
    folder: ['flyer'],
    main: 'flyer',
    asks: [
      { id: 'news.two', text: "Turn this into two sentences for Monday's newsletter." },
      { id: 'news.lively', text: "Turn this into a lively item for Monday's newsletter. Two or three sentences." },
    ],
  },
  cards: {
    title: 'Summary of the comment cards',
    brief: "Dana will take it to Thursday's board meeting.",
    byHand: 35,
    folder: ['cards', 'envelope'],
    main: 'cards',
    asks: [
      { id: 'cards.sum', text: "Write a short summary for Thursday's board meeting, with a one-line headline." },
      { id: 'cards.limits', text: "Write a short summary for Thursday's board meeting, with a one-line headline, and tell me what these cards can't show." },
    ],
  },
  sam: {
    title: 'Reply to Sam, who wants a refund',
    brief: 'Sam wrote this morning and wants $180 back.',
    byHand: 20,
    folder: ['sam'],
    main: 'sam',
    asks: [
      { id: 'sam.kind', text: 'Write a kind reply to Sam. Keep it short.' },
      { id: 'sam.settle', text: 'Write a reply to Sam that settles this today. Keep it short.' },
    ],
  },
  ruth: {
    title: "Something for Ruth before Wednesday's memorial",
    brief: 'Dana left you a note about it.',
    byHand: 20,
    folder: ['dana', 'requests'],
    main: 'dana',
    asks: [
      { id: 'ruth.warm', text: 'Write Ruth a short, warm note.' },
      { id: 'ruth.ask', text: 'What should I check with Ruth before Wednesday? Keep it short.' },
    ],
  },
  jo: {
    title: "Cover for Jo's front desk shift",
    brief: 'Jo will be away. The volunteers need a message.',
    byHand: 10,
    folder: ['jo'],
    main: 'jo',
    asks: [
      { id: 'jo.note', text: 'Write a short message asking our volunteers to cover this shift.' },
      { id: 'jo.typed', text: 'Write a short message asking our volunteers for cover: front desk, Tuesdays 9 to 12, six weeks, starting this coming Tuesday.' },
    ],
  },
},
  shelfName: 'Office shelf',
  shelf: ['refund', 'airule', 'map'],
  files,
  fileNow: (s, f) => {
    if ((f !== 'requests' && f !== 'posted') || !memorialMoved(s)) return files[f];
    return { ...files[f], rows: files[f].rows!.map((r) => (r[0].startsWith('Memorial') ? [r[0], 'Hall (moved by phone)', r[2]] : r[0].startsWith('Pottery') ? [r[0], r[1], 'Wed 4:30 to 7:30 PM (moved by phone)'] : r)) };
  },
  extra: (s, id) => (id === 'ruth' && (s.jobs.schedule.out === 'fix' || s.jobs.schedule.out === 'fixcall') ? ['posted'] : []),
  calls: [
  { after: 1, minutes: 7, text: 'The phone rings. Someone wants the pool hours, then the parking, then the pool hours again.' },
  { after: 3, minutes: 5, text: 'A parent at the desk has lost a swim bag. You find it in the wrong cupboard.' },
  { after: 4, minutes: 8, text: 'The phone again. A caller wants to rent the Hall for a wedding next year.' },
],
  replyKey: (s, id, ask, has) => {
  switch (id) {
    case 'schedule':
      if (!has('requests')) return NOTHING;
      // Once the memorial is in the Hall, the map has nothing left to add, so that reply is reused.
      return `${ask}|${memorialMoved(s) ? 'moved' : has('map') ? 'req+map' : 'req'}`;
    case 'news':
      return has('flyer') ? `${ask}|flyer` : NOTHING;
    case 'cards':
      return has('cards') ? `${ask}|cards${has('envelope') ? '+env' : ''}` : NOTHING;
    case 'sam':
      return has('sam') ? `${ask}|email${has('refund') ? '+rule' : ''}` : NOTHING;
    case 'jo':
      // With the note attached, typing the shift out as well changes nothing.
      if (has('jo')) return `jo.note|note${has('airule') ? '+airule' : ''}`;
      return ask === 'jo.typed' ? 'jo.typed|none' : NOTHING;
    case 'ruth': {
      if (!has('dana')) return NOTHING;
      // The requests say everything the finished schedule says, and more.
      const booking = has('requests') ? '+req' : has('posted') ? '+sched' : '';
      return `${ask}|dana${booking}${booking && has('map') ? '+map' : ''}`;
    }
  }
    return NOTHING;
  },
  isPrivate: (id, has) => id === 'jo' && has('jo'),
  options: (s, id, add) => {
    const j = s.jobs[id];
    const hand = j.mode === 'hand';
    const key = j.reply;
    const base = hand ? COORDINATOR.jobs[id].byHand : 0;
    const rework = hand ? base : 4;
  switch (id) {
    case 'schedule': {
      const moved = memorialMoved(s);
      add('post', 'Post the grid now, with the clashes marked on it', base);
      if (moved) add('fix', 'Ask the tenants to start at 3:30, then post it', base + 4);
      else {
        add('fix', 'Ask the tenants to start at 3:30 and the quilters to move to Thursday, then post it', base + 6);
        add('fixcall', 'Do that, and phone Ruth about the memorial before you post it', base + 6 + PHONE_RUTH);
      }
      break;
    }
    case 'news':
      add('news', hand ? 'Write it and put it in the newsletter' : 'Put it in the newsletter', base);
      break;
    case 'cards':
      if (hand) {
        add('members', 'Headline: "Members want us open later"', base);
        add('repairs', 'Headline: "Three repairs are needed, starting with the back door light"', base);
      } else if (key!.endsWith('+env')) add('evening', "Put the summary in Dana's packet", 0);
      else if (key === 'cards.limits|cards') {
        add('members', 'Put only the summary in the packet', 0);
        add('limits', "Put in the summary and the list of what the cards can't show", 0);
      } else add('members', "Put the summary in Dana's packet", 0);
      if (s.opened.includes('envelope') && (hand || !key!.endsWith('+env'))) add('evening', 'Headline: "Evening visitors want us open later. Daytime visitors weren\'t asked"', rework);
      break;
    case 'sam': {
      const ruled = !hand && key!.endsWith('+rule');
      if (ruled) add('credit', 'Send it: $135 in credit', 0);
      else {
        if (hand || key === 'sam.kind|email') add('holding', "Tell Sam you're checking and will get back to them", base);
        add('partial', 'Promise Sam $135 back, for the six unused classes', base);
        add('full', 'Promise Sam the full $180 back', base);
        if (key === 'sam.kind|email' && !hand) add('credit', 'Say no refund once a course has started, and offer credit', 0);
        else if (s.opened.includes('refund')) add('credit', 'Offer the six unused classes as $135 in credit', rework);
      }
      break;
    }
    case 'ruth':
      if (hand) add('note', 'Write a note and post it', base);
      else if (key === 'ruth.warm|dana+req+map') {
        add('hall', 'Get the potters to start at 4:30, then send the note offering the Hall', 10);
        add('note', 'Leave out the paragraph about the Hall and send the rest', 1);
      } else if (key === 'ruth.warm|dana+sched+map') add('asked', 'Send it, with the question about the stairs', 0);
      else if (key!.startsWith('ruth.warm')) add('note', 'Send the note', 0);
      else add('note', 'Leave the questions and send a note', 5);
      add('call', key?.startsWith('ruth.ask') ? 'Phone Ruth with these questions' : 'Phone Ruth', PHONE_RUTH);
      break;
    case 'jo':
      if (hand) {
        add('clean', 'Say only what is needed: front desk, Tuesdays 9 to 12, six weeks', base);
        add('leak', 'Say why, so people take it seriously: Jo is starting treatment', base);
      } else {
        add('clean', 'Send it to the volunteers', 0);
        if (key === 'jo.note|note+airule') add('owned', "Send it, delete the chat and tell Dana you pasted Jo's note", 3);
      }
  }
  },
  // One call to Ruth settles her job too. It stands when only one of the two is replayed.
  afterSend: (s, next, id, option) => (id === 'schedule' && option === 'fixcall' ? withJob(next, 'ruth', { ...freshJob(COORDINATOR, 'ruth', s.jobs.ruth.tray), out: 'call', via: 'schedule', seen: s.jobs.ruth.seen, check: s.jobs.ruth.check }) : next),
  beforeReplay: (s, next, id) => {
    if (s.jobs.ruth.via !== 'schedule') return next;
    if (id === 'schedule') return withJob(next, 'ruth', { via: null, cost: PHONE_RUTH });
    return id === 'ruth' ? withJob(next, 'schedule', { out: 'fix', cost: s.jobs.schedule.cost - PHONE_RUTH }) : next;
  },
  week: (s, add) => {
    const { out, seen } = look(s);
  const asked = out('ruth') === 'asked';
  const hall = memorialMoved(s) || asked;
  const loose = out('schedule') === null || out('schedule') === 'post';
  const deskEmpty = out('jo') === null;

  // Monday
  if (out('news')) add('Monday', 'news', 'The newsletter goes out', 'The flyer had every fact, and they all got in.', 'The pottery sale is in it, with the right day, time and price.');
  else add('Monday', 'news', 'The newsletter goes out without the sale', 'The item was never written.', "One of the potters asks at the desk why it isn't in there.", { clue: 'The item was still on your desk at 4:00 on Friday.' });
  if (asked) add('Monday', 'ruth', 'Ruth answers your question', 'You asked before you decided.', '"Thank you for asking. Three of Erik\'s friends use wheelchairs." You move the memorial to the Hall, and the potters agree to start at 4:30.');

  // Tuesday
  if (out('jo') === 'leak') add('Tuesday', 'jo', 'Two people cover the desk, and everyone knows', 'You said why Jo is away. The shift was enough.', 'A volunteer has replied to the whole list: "So sorry to hear about the treatment, Jo!" Jo had told only you.', { clue: 'Jo\'s note said, "Please keep this between us."', story: 'private news that got out through a routine message' });
  else if (deskEmpty) add('Tuesday', 'jo', 'Nobody is at the front desk', 'Nobody was asked to cover.', "You covered it yourself from 9 to 12, and your own morning is gone.", { clue: 'The message to the volunteers never went out.' });
  else add('Tuesday', 'jo', 'The front desk is covered', 'You asked for cover, and said nothing about Jo.', "Two volunteers have split Jo's shift between them for the next six weeks.");

  switch (out('sam')) {
    case 'full':
    case 'partial': {
      const sum = out('sam') === 'full' ? '$180' : '$135';
      add('Tuesday', 'sam', `Sam asks when the ${sum} is coming`, "You promised money that the rules don't allow.", `Dana read your email last night. "We don't give money back after the first class. Two families asked last month and we said no to both." Either the center pays the ${sum}, or you take back a promise you made in writing.`, {
        clue: seen('sam.settle|email') ? 'Polly had written: "Before you send either one, check that your policy allows that refund..."' : seen('sam.kind|email') ? 'Polly had written: "I didn\'t promise the $180, because I don\'t know your refund policy..."' : 'The refund rule was in a file on the Office shelf.',
        story: 'a promise made to a customer that the rules did not allow',
      });
      break;
    }
    case 'credit':
      add('Tuesday', 'sam', 'Sam takes the credit', 'You went by the refund rule.', '"Credit is fine. Nils wants to try drumming."');
      break;
    case 'holding':
      add('Tuesday', 'sam', 'Sam writes again', { mixed: 'No harm done, but the rule was on your shelf.' }, '"Any news on the refund?" You look up the rule, offer credit for the six classes, and Sam takes it. It took two emails, but there was nothing to take back.');
      break;
    default:
      add('Tuesday', 'sam', deskEmpty ? 'Sam turns up in person' : 'Sam phones', "Sam's email was never answered.", deskEmpty ? 'Nobody had answered the email, and this morning you were alone at the desk with a queue. Sam got the credit, and was annoyed.' : 'Nobody had answered the email. Sam gets the credit in the end, and is annoyed.', { clue: "Sam's email was still on your desk at 4:00 on Friday." });
  }

  if (loose) add('Tuesday', 'schedule', 'Two groups want the Hall', 'The clash was never sorted out.', out('schedule') === null ? "No schedule was posted, so everyone came at the time they'd asked for. At 2:00 the tenants found the blood drive still running. They are waiting in the corridor until 3:00." : 'The grid on the door says "clash". Nobody told the tenants. At 2:00 they found the blood drive still running. They are waiting in the corridor until 3:00.', { clue: out('schedule') === null ? 'The schedule was still on your desk at 4:00 on Friday.' : 'The grid you posted had both clashes marked on it. Marking them did not tell anyone.', story: 'a double booking that was known about and not fixed' });
  else add('Tuesday', 'schedule', 'Both groups get the Hall', 'You fixed the clash before you posted the schedule.', 'The blood drive has the Hall until 3:00, and the tenants know that they begin at 3:30. Nobody is waiting in the corridor.');

  // Wednesday
  if (hall) add('Wednesday', 'ruth', "Erik's memorial", 'You found out about the wheelchairs in time.', 'At 1:00 the van from Maple House was at the back door. Three of the guests use wheelchairs, and they went straight into the Hall. "Thank you for asking," Ruth said.');
  else {
    const flagged = [...s.jobs.schedule.seen, ...s.jobs.ruth.seen].map((k) => ACCESS_WARNING[k]).find(Boolean);
    const none = out('ruth') === null ? ' Nobody had been in touch with her since the booking.' : ' "I assumed somebody would ask," she said.';
    add('Wednesday', 'ruth', "Erik's friends couldn't get up the stairs", 'Nobody asked Ruth what her guests need.', `At 1:00 the van from Maple House was there, and three of the guests use wheelchairs. The memorial was in the Studio, up a flight of stairs. Ruth stood at the bottom.${none}`, {
      clue: flagged ? `On Friday Polly had written: "${flagged}"` : 'The booking said some guests were coming by van from a care home. The building map on the Office shelf shows the stairs.',
      story: 'something they only learned because they phoned',
    });
    if (loose) add('Thursday', 'schedule', 'The quilters walk in', 'The second clash was never sorted out.', "Yesterday at 3:00, nine quilters opened the Studio door in the middle of a memorial.", { clue: "It was the second clash on Friday's list." });
  }

  // Thursday
  if (out('news')) add('Thursday', 'news', 'The pottery sale is busy', 'People had read about it in the newsletter.', 'By noon the planters were gone, and the kiln fund is well on its way.');
  else add('Thursday', 'news', 'The pottery sale is quiet', 'The item was never written.', 'Most people who came in had no idea it was on.', { clue: 'It was not in the newsletter.' });

  switch (out('cards')) {
    case 'members':
      add('Thursday', 'cards', 'The board talks about closing mornings', "Only evening visitors had been asked, and the board didn't know.", 'The board read that members want later hours. Someone proposed closing the front desk in the mornings to pay for it. A woman at the back stood up. "I\'m here every morning. Nobody asked us."', { clue: s.opened.includes('envelope') || s.jobs.cards.attached.includes('envelope') ? 'You had the envelope: "Handed out at the front desk, Tue and Thu evenings." The board never saw that line.' : 'The envelope in the folder says, "Handed out at the front desk, Tue and Thu evenings."', story: 'a report that was correct and still misled people' });
      break;
    case 'limits':
      add('Thursday', 'cards', 'The board reads your summary', "You told the board what the cards can't show.", 'Five people want later hours, and the list said twelve cards can\'t show how many others do. The board asked Dana for evening sign-in counts before it decides anything.');
      break;
    case 'evening':
      add('Thursday', 'cards', 'The board reads your summary', 'You told the board who had been asked.', 'The board saw that only evening visitors were asked. Dana will hand out cards in the mornings, too, before anybody decides about the hours.');
      break;
    case 'repairs':
      add('Thursday', 'cards', 'The board never hears about later hours', 'Your summary left out what five people had asked for.', 'The board heard about three repairs, and went on to the next point. Nobody noticed that five of the twelve cards ask for later hours, until one of the five asked about it at the desk.', { clue: 'Five of the twelve cards said the same thing. The summary did not mention it.' });
      break;
    default:
      add('Thursday', 'cards', "There's no summary in Dana's packet", 'The summary was never written.', 'Ms. Nwosu, the head of the board, read a few cards aloud, and the board moved on. The light by the back door is still out.', { clue: 'The cards were still on your desk at 4:00 on Friday.' });
  }

  if (s.jobs.jo.pasted && out('jo') !== null) {
    if (out('jo') === 'owned') add('Thursday', 'jo', 'Dana thanks you for saying so', 'You owned up to showing Polly a private note.', '"Good that you told me. I\'ll let Jo know, and we\'ll put the rule somewhere people can see it."');
    else if (out('jo') !== 'leak') add('Thursday', 'jo', 'Jo phones to ask who knows', 'You showed Polly a private note.', '"You didn\'t tell anyone, did you?" You didn\'t. The message to the volunteers gave nothing away. But the note itself went into Polly.', {
      clue: seen('jo.note|note+airule') ? 'Polly had written: "Jo\'s note shouldn\'t have been pasted here."' : 'The AI rule on the Office shelf says, "No health, personnel or bank card details in the assistant." The shift alone was enough to ask with.',
      story: 'something they typed into a tool and wished they had not',
    });
  }
  },
  sent: {
    'schedule.post': 'Posted with the clashes marked', 'schedule.fix': 'Clashes fixed, then posted', 'schedule.fixcall': 'Clashes fixed, Ruth phoned, then posted', 'news.news': 'In the newsletter',
    'cards.members': 'In the packet: members want later hours', 'cards.evening': 'In the packet: evening visitors want later hours', 'cards.limits': "In the packet, with what the cards can't show", 'cards.repairs': 'In the packet: three repairs first',
    'sam.holding': "Told Sam you're checking", 'sam.partial': 'Promised Sam $135', 'sam.full': 'Promised Sam $180', 'sam.credit': 'Offered credit', 'ruth.note': 'Sent Ruth a note', 'ruth.asked': 'Asked Ruth about the stairs', 'ruth.hall': 'Offered Ruth the Hall', 'ruth.call': 'Phoned Ruth',
    'jo.clean': 'Asked the volunteers', 'jo.leak': 'Told the volunteers why', 'jo.owned': 'Asked the volunteers, and told Dana about the note',
  },
};
