/**
 * One person's Data API client, from Will It Stop?. The page has one sign-in client, and its session follows whoever
 * is signed in now, in this tab or in another one (supabase-js keeps it in shared storage). A call made for A that
 * goes out after B signed in would carry B's token: A's certificate would land in B's account. This client takes its
 * token from the session at the moment each request is sent, and only while that session is still this person's.
 * Otherwise the request is not sent: it is answered at once with 401 `session_moved`.
 *
 * Only signin-boot.ts imports this, so supabase-js stays out of the page's first script.
 */
import { createClient } from '@supabase/supabase-js';
import type { DbClient } from './records';
import { APP_SCHEMA } from './supabase';

/** The session this tab holds now: whose it is, and its token. */
export interface SessionNow {
  userId: string;
  token: string;
}

/** What a request made under another person's session gets back, without being sent. */
export const SESSION_MOVED = 'session_moved';
/** The token such a request carries until the wrapper below stops it. */
const MOVED = 'pd-session-moved';

export function personClient(url: string, anonKey: string, personId: string, session: () => Promise<SessionNow | null>, fetchImpl?: typeof fetch): DbClient {
  let made: DbClient | null = null;
  const send = fetchImpl ?? ((input: RequestInfo | URL, init?: RequestInit) => fetch(input, init));
  // Stopped here with an answer rather than a thrown error: supabase-js sends a GET again after an error, for seconds.
  const guarded: typeof fetch = async (input, init) =>
    new Headers(init?.headers).get('Authorization') === `Bearer ${MOVED}`
      ? new Response(JSON.stringify({ code: SESSION_MOVED, message: 'The sign-in changed: not sent.' }), { status: 401, headers: { 'content-type': 'application/json' } })
      : send(input, init);
  const client = (): DbClient =>
    (made ??= createClient(url, anonKey, {
      db: { schema: APP_SCHEMA },
      accessToken: async () => {
        const s = await session();
        return s?.userId === personId ? s.token : MOVED;
      },
      global: { fetch: guarded },
    }) as unknown as DbClient);
  return {
    from: (table) => client().from(table),
  };
}
