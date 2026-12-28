/** Which recorded reply comes back for what the learner attached and asked. */
import type { FileId, JobId } from './content';
import replies from '../data/replies.json';

export const REPLIES = replies as Record<string, string>;
/** Written for this page, not recorded: nothing useful was attached. */
export const NOTHING = 'nothing';
const NOTHING_TEXT = "There's nothing here for me to work from. Attach the file, or paste in what you have.";

export function replyKey(job: JobId, ask: string, attached: readonly FileId[], memorialMoved: boolean): string {
  const has = (f: FileId): boolean => attached.includes(f);
  switch (job) {
    case 'schedule':
      if (!has('requests')) return NOTHING;
      // Once the memorial is in the Hall, the map has nothing left to add, so that reply is reused.
      return `${ask}|${memorialMoved ? 'moved' : has('map') ? 'req+map' : 'req'}`;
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
}

export function replyText(key: string): string {
  if (key === NOTHING) return NOTHING_TEXT;
  const text = REPLIES[key];
  if (text === undefined) throw new Error(`No recorded reply for ${key}`);
  return text;
}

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
