import type { State } from './state';

/** The request a learner leaves with. The checking and holding back stay with them. */
export function ownRequest(o: State['own']): string {
  const v = (x: string, blank: string): string => x.trim().replace(/[.\s]+$/, '') || blank;
  return [`I need ${v(o.task, '[the thing]')} for ${v(o.reader, '[who will read it]')}.`, `Here is what you need to know: ${v(o.tell, '[the policy, the numbers, the background]')}.`, 'If something is missing or unclear, ask me before you write it.'].join('\n');
}
