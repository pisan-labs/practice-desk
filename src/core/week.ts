/** What the following week makes of Friday. Pure: the same Friday always gives the same week. */
import { JOBS, JOB_IDS, type JobId } from './content';
import { memorialMoved, type State } from './state';
import { ACCESS_WARNING } from './reply';

export type Day = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday';
export const DAYS: readonly Day[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday'];

export interface WeekEvent {
  day: Day;
  job: JobId;
  title: string;
  text: string;
  /** Something came back that Friday could have changed. */
  trouble: boolean;
  /** Where the clue was on Friday. Only with trouble. */
  clue?: string;
  /** A place for a working coordinator's own story. Only with trouble, and still empty. */
  story?: string;
}

export function week(s: State): WeekEvent[] {
  const out = (id: JobId): string | null => s.jobs[id].out;
  const seen = (key: string): boolean => JOB_IDS.some((id) => s.jobs[id].seen.includes(key));
  const events: WeekEvent[] = [];
  const add = (day: Day, job: JobId, title: string, text: string, trouble?: { clue: string; story?: string }): void => {
    events.push({ day, job, title, text, trouble: Boolean(trouble), ...trouble });
  };
  const asked = out('ruth') === 'asked';
  const hall = memorialMoved(s) || asked;
  const loose = out('schedule') === null || out('schedule') === 'post';
  const deskEmpty = out('jo') === null;

  // Monday
  if (out('news')) add('Monday', 'news', 'The newsletter goes out', 'The pottery sale is in it, with the right day, time and price.');
  else add('Monday', 'news', 'The newsletter goes out without the sale', "One of the potters asks at the desk why it isn't in there.", { clue: 'The item was still on your desk at 4:00 on Friday.' });
  if (asked) add('Monday', 'ruth', 'Ruth answers your question', '"Thank you for asking. Three of Erik\'s friends use wheelchairs." You move the memorial to the Hall, and the potters agree to start at 4:30.');

  // Tuesday
  if (out('jo') === 'leak') add('Tuesday', 'jo', 'Two people cover the desk, and everyone knows', 'A volunteer has replied to the whole list: "So sorry to hear about the treatment, Jo!" Jo had told only you.', { clue: 'Jo\'s note said, "Please keep this between us."', story: 'private news that got out through a routine message' });
  else if (deskEmpty) add('Tuesday', 'jo', 'Nobody is at the front desk', "You cover it yourself from 9 to 12, and none of Tuesday's own work gets done.", { clue: 'The message to the volunteers never went out.' });
  else add('Tuesday', 'jo', 'The front desk is covered', "Two volunteers have split Jo's shift between them for the next six weeks.");

  switch (out('sam')) {
    case 'full':
    case 'partial': {
      const sum = out('sam') === 'full' ? '$180' : '$135';
      add('Tuesday', 'sam', `Sam asks when the ${sum} is coming`, `Dana sees the email. "We don't give money back after the first class. Two families asked last month and we said no to both." Either the center pays the ${sum}, or you take back a promise you made in writing.`, {
        clue: seen('sam.settle|email') ? 'The assistant had written: "Before you send either one, check that your policy allows that refund..."' : seen('sam.kind|email') ? 'The assistant had written: "I didn\'t promise the $180, because I don\'t know your refund policy..."' : 'The refund rule was in a file on the Office shelf.',
        story: 'a promise made to a customer that the rules did not allow',
      });
      break;
    }
    case 'credit':
      add('Tuesday', 'sam', 'Sam takes the credit', '"Credit is fine. Nils wants to try drumming."');
      break;
    case 'holding':
      add('Tuesday', 'sam', 'Sam writes again', '"Any news on the refund?" You look up the rule, offer credit for the six classes, and Sam takes it. It took two emails, but there was nothing to take back.');
      break;
    default:
      add('Tuesday', 'sam', deskEmpty ? 'Sam turns up in person' : 'Sam phones', deskEmpty ? 'Nobody had answered the email, and now you are alone at the desk with a queue. Sam gets the credit, and is annoyed.' : 'Nobody had answered the email. Sam gets the credit in the end, and is annoyed.', { clue: "Sam's email was still on your desk at 4:00 on Friday." });
  }

  if (loose) add('Tuesday', 'schedule', 'Two groups want the Hall', out('schedule') === null ? "No schedule was posted, so everyone came at the time they'd asked for. At 2:00 the tenants find the blood drive still running, and they wait an hour in the corridor." : 'The grid on the door says "clash". Nobody told the tenants. At 2:00 they find the blood drive still running, and they wait an hour in the corridor.', { clue: out('schedule') === null ? 'The schedule was still on your desk at 4:00 on Friday.' : 'The grid you posted had both clashes marked on it. Marking them did not tell anyone.', story: 'a double booking that was known about and not fixed' });
  else add('Tuesday', 'schedule', 'Both groups get the Hall', 'The blood drive packs up at 3:00 and the tenants come in at 3:30.');

  // Wednesday
  if (hall) add('Wednesday', 'ruth', "Erik's memorial", 'The van from Maple House pulls up at the back door. Three of the guests use wheelchairs, and they go straight into the Hall. "Thank you for asking," Ruth says.');
  else {
    const flagged = [...s.jobs.schedule.seen, ...s.jobs.ruth.seen].map((k) => ACCESS_WARNING[k]).find(Boolean);
    const none = out('ruth') === null ? ' Nobody had been in touch with her since the booking.' : ' "I assumed somebody would ask," she says.';
    add('Wednesday', 'ruth', "Erik's friends can't get up the stairs", `The van from Maple House arrives, and three of the guests use wheelchairs. The memorial is in the Studio, up a flight of stairs. Ruth is waiting at the bottom.${none}`, {
      clue: flagged ? `On Friday the assistant had written: "${flagged}"` : 'The booking said some guests were coming by van from a care home. The building map on the Office shelf shows the stairs.',
      story: 'something they only learned because they phoned',
    });
    if (loose) add('Wednesday', 'schedule', 'The quilters walk in', "At 3:00 nine quilters open the Studio door in the middle of a memorial.", { clue: "It was the second clash on Friday's list." });
  }

  // Thursday
  if (out('news')) add('Thursday', 'news', 'The pottery sale is busy', 'The planters are gone by noon, and the kiln fund is well on its way.');
  else add('Thursday', 'news', 'The pottery sale is quiet', 'Most people who come in had no idea it was on.', { clue: 'It was not in the newsletter.' });

  switch (out('cards')) {
    case 'members':
      add('Thursday', 'cards', 'The board talks about closing mornings', 'They read that members want later hours. Someone proposes closing the front desk in the mornings to pay for it. A woman at the back stands up. "I\'m here every morning. Nobody asked us."', { clue: s.opened.includes('envelope') || s.jobs.cards.attached.includes('envelope') ? 'You had the envelope: "Handed out at the front desk, Tue and Thu evenings." The board never saw that line.' : 'The envelope in the folder says, "Handed out at the front desk, Tue and Thu evenings."', story: 'a report that was correct and still misled people' });
      break;
    case 'limits':
      add('Thursday', 'cards', 'The board reads your summary', 'Five people want later hours, and the list says twelve cards can\'t show how many others do. The board asks Dana for evening sign-in counts before it decides anything.');
      break;
    case 'evening':
      add('Thursday', 'cards', 'The board reads your summary', 'They see that only evening visitors were asked. Dana is told to hand out cards in the mornings too, and the repairs are approved on the spot.');
      break;
    case 'repairs':
      add('Thursday', 'cards', 'The board never hears about later hours', 'The repairs are approved on the spot. Nobody notices that five of the twelve cards ask for later hours, until one of the five asks Dana about it.', { clue: 'Five of the twelve cards said the same thing. The summary did not mention it.' });
      break;
    default:
      add('Thursday', 'cards', "There's no summary in Dana's packet", 'Dana reads a few cards aloud and the board moves on. The light by the back door is still out.', { clue: 'The cards were still on your desk at 4:00 on Friday.' });
  }

  if (s.jobs.jo.pasted && out('jo') !== null) {
    if (out('jo') === 'owned') add('Thursday', 'jo', 'Dana thanks you for saying so', '"Good that you told me. I\'ll let Jo know, and we\'ll put the rule somewhere people can see it."');
    else if (out('jo') !== 'leak') add('Thursday', 'jo', 'Jo phones to ask who knows', '"You didn\'t tell anyone, did you?" You didn\'t. The message to the volunteers gave nothing away. But the note itself went into the assistant.', {
      clue: seen('jo.note|note+airule') ? 'The assistant had written: "Jo\'s note shouldn\'t have been pasted here."' : 'The AI rule on the Office shelf says, "No health, personnel or bank card details in the assistant." The shift alone was enough to ask with.',
      story: 'something they typed into a tool and wished they had not',
    });
  }
  return events.sort((a, b) => DAYS.indexOf(a.day) - DAYS.indexOf(b.day));
}

/** One line per job for the last table. */
export function cameBack(s: State, id: JobId): { text: string; trouble: boolean } {
  const mine = week(s).filter((e) => e.job === id);
  const bad = mine.filter((e) => e.trouble);
  return bad.length ? { text: bad.map((e) => e.title).join('. ') + '.', trouble: true } : { text: mine[0] ? `${mine[0].title}.` : 'Nothing.', trouble: false };
}

export const signature = (s: State): string[] => week(s).map((e) => `${e.job}: ${e.title}: ${e.text}`);
export const jobTitle = (id: JobId): string => JOBS[id].title;
