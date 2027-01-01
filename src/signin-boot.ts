/** HintWise sign-in, loaded after the page is up, so that the client library is not in the way of the first screen. */
import type { Account } from './core/account';
import { mountSignIn, onAuth } from './lib/auth';
import { personClient, type SessionNow } from './lib/person-client';
import { supabaseRecords } from './lib/records';
import { getSupabase, supabaseEnv } from './lib/supabase';

const sessionNow = async (): Promise<SessionNow | null> => {
  const { data } = await getSupabase().auth.getSession();
  return data.session ? { userId: data.session.user.id, token: data.session.access_token } : null;
};
/** The name on a Google account. People can change it before it goes on a certificate. */
export function nameOf(meta: Record<string, unknown> | undefined): string {
  for (const k of ['full_name', 'name']) { const x = meta?.[k]; if (typeof x === 'string' && x.trim()) return x.trim(); }
  return '';
}

export const account: Account = {
  mount: (host) => { mountSignIn(host, { inPlace: true }); },
  watch: (cb) => { onAuth((user) => cb(user ? { id: user.id, email: user.email ?? null, name: nameOf(user.user_metadata) } : null)); },
  records: (p) => { const env = supabaseEnv()!; return supabaseRecords(personClient(env.url, env.anonKey, p.id, sessionNow), p.id); },
};
