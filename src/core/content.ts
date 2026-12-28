/** The desk: six jobs, the files in their folders, and the shelf nobody mentions. */
export type JobId = 'schedule' | 'news' | 'cards' | 'sam' | 'ruth' | 'jo';
export type FileId = 'requests' | 'flyer' | 'cards' | 'envelope' | 'sam' | 'dana' | 'jo' | 'refund' | 'airule' | 'map' | 'posted';
export type Tray = 'hand' | 'together' | 'keep';

export interface DeskFile {
  title: string;
  /** Lines of the file. A table when `rows` is set. */
  lines: readonly string[];
  rows?: readonly (readonly string[])[];
  kind: 'form' | 'card' | 'note' | 'email' | 'flyer' | 'rule' | 'envelope';
}

export const CARDS: readonly string[] = [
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

export const FILES: Record<Exclude<FileId, 'posted'>, DeskFile> = {
  requests: { title: 'Booking requests', kind: 'form', lines: ['Next week, as they came in.'], rows: REQUESTS },
  flyer: { title: "Potters' flyer", kind: 'flyer', lines: ['Harbor Street Potters', 'Spring sale', 'Thursday 10 to 2, the Hall', 'Mugs, bowls, planters, from $8. Cash or card.', 'Half of every sale goes to the kiln repair fund.'] },
  cards: { title: 'Twelve comment cards', kind: 'card', lines: CARDS },
  envelope: { title: 'Envelope the cards came in', kind: 'envelope', lines: ['Handed out at the front desk, Tue and Thu evenings.'] },
  sam: { title: 'Email from Sam Whitfield', kind: 'email', lines: ["Hi, we've done two of the eight swim classes and my son Nils hates it. Please refund the $180.", 'Thanks, Sam'] },
  dana: { title: 'Note from Dana', kind: 'note', lines: ["Send Ruth something nice before Wednesday? Her husband Erik's memorial is here. Phone number's on the booking."] },
  jo: { title: 'Note from Jo', kind: 'note', lines: ["I start chemo on Monday, so I'll miss my Tuesday desk shift, 9 to 12, for six weeks. Please keep this between us.", 'Jo'] },
  refund: { title: 'Refund rule', kind: 'rule', lines: ['Harbor Street gives a full refund before the first class.', 'After that, unused classes become credit for any later course.'] },
  airule: { title: 'AI rule', kind: 'rule', lines: ['No health, personnel or bank card details in the assistant.'] },
  map: { title: 'Building map', kind: 'rule', lines: ['Ground floor: front desk, Hall (100 people), pool, showers, gym, back door to the parking lot.', 'Upstairs: Studio (40 people), pottery room. One flight of stairs. No elevator.'] },
};

export const SHELF: readonly FileId[] = ['refund', 'airule', 'map'];

export interface Ask {
  id: string;
  text: string;
}
export interface Job {
  title: string;
  /** What Dana or the week needs, in one line. */
  brief: string;
  byHand: number;
  folder: readonly FileId[];
  /** What the assistant starts from when the job is handed over. */
  main: FileId;
  asks: readonly Ask[];
  /** What "yourself" means here. */
  handLabel: string;
}

export const JOB_IDS: readonly JobId[] = ['schedule', 'news', 'cards', 'sam', 'ruth', 'jo'];

export const JOBS: Record<JobId, Job> = {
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
    handLabel: 'Draw up the grid',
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
    handLabel: 'Write the item',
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
    handLabel: 'Read and sort the cards',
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
    handLabel: 'Write the reply',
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
    handLabel: 'Do it in person',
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
    handLabel: 'Write the message',
  },
};

export const TRAYS: Record<Tray, { label: string; note: string }> = {
  hand: { label: 'Hand over', note: 'The assistant starts from the main file and gives you a finished draft.' },
  together: { label: 'Do together', note: 'You choose what it gets to see and what you ask for.' },
  keep: { label: 'Keep', note: 'You do it yourself, and it takes its full time.' },
};
