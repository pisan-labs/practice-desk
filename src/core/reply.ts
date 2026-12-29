/** The recorded replies, by request and files. */
import replies from '../data/replies.json';

export const REPLIES = replies as Record<string, string>;
/** Written for this page, not recorded: nothing useful was attached. */
export const NOTHING = 'nothing';
const NOTHING_TEXT = "There's nothing here for me to work from. Attach the file, or paste in what you have.";

export function replyText(key: string): string {
  if (key === NOTHING) return NOTHING_TEXT;
  const text = REPLIES[key];
  if (text === undefined) throw new Error(`No recorded reply for ${key}`);
  return text;
}
