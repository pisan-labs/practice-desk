/** The recorded replies, by request and files. */
import replies from '../data/replies.json';
import coordinator from '../data/week-replies/coordinator.json';
import hr from '../data/week-replies/hr.json';
import support from '../data/week-replies/support.json';
import clinic from '../data/week-replies/clinic.json';
import instructor from '../data/week-replies/instructor.json';
import payroll from '../data/week-replies/payroll.json';
import claims from '../data/week-replies/claims.json';
import orders from '../data/week-replies/orders.json';
import paralegal from '../data/week-replies/paralegal.json';
import property from '../data/week-replies/property.json';
import sales from '../data/week-replies/sales.json';

export const REPLIES = { ...replies, ...coordinator, ...hr, ...support, ...clinic, ...instructor, ...payroll, ...claims, ...orders, ...paralegal, ...property, ...sales } as Record<string, string>;
/** Written for this page, not recorded: nothing useful was attached. */
export const NOTHING = 'nothing';
const NOTHING_TEXT = "I can't do this from what I have here. What should I work from?";

export function replyText(key: string): string {
  if (key === NOTHING) return NOTHING_TEXT;
  const text = REPLIES[key];
  if (text === undefined) throw new Error(`No recorded reply for ${key}`);
  return text;
}
