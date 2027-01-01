/** One person's weeks and certificates in the database, through their own client (person-client.ts). */
import { asCertificate, asWeek, forAccount, type Records } from '../core/account';

type DbError = { code?: string; message?: string } | null;
type Answer = { data: unknown; error: DbError };
/** The parts of a supabase-js query builder used here, so that a test can give a fake. */
export interface Query extends PromiseLike<Answer> {
  select(columns: string): Query;
  insert(row: unknown): Query;
  upsert(row: unknown, opts?: { onConflict: string }): Query;
  delete(): Query;
  eq(column: string, value: unknown): Query;
  order(column: string, opts?: { ascending: boolean }): Query;
  single(): Query;
}
export interface DbClient { from(table: string): Query }

const COLUMNS = 'id,desk,mode,level,name,scores,done';
const ok = async (q: Query): Promise<unknown> => {
  const { data, error } = await q;
  if (error) throw new Error(error.message ?? 'failed');
  return data;
};
const list = (x: unknown): unknown[] => (Array.isArray(x) ? x : []);

/** Every row names its person as well as being guarded by row level security: under another session it fails. */
export function supabaseRecords(client: DbClient, person: string): Records {
  return {
    weeks: async () => list(await ok(client.from('weeks').select('state').eq('user_id', person))).map((r) => asWeek((r as { state: unknown }).state)).filter((s) => s !== null),
    saveWeek: async (s) => { await ok(client.from('weeks').upsert({ user_id: person, desk: s.desk, state: forAccount(s), updated_at: new Date().toISOString() }, { onConflict: 'user_id,desk' })); },
    dropWeek: async (desk) => { await ok(client.from('weeks').delete().eq('user_id', person).eq('desk', desk)); },
    certificates: async () => list(await ok(client.from('certificates').select(COLUMNS).eq('user_id', person).order('done', { ascending: false }))).map(asCertificate).filter((c) => c !== null),
    async addCertificate(c) {
      const made = asCertificate(await ok(client.from('certificates').insert({ user_id: person, desk: c.desk, mode: c.mode, level: c.level, name: c.name, scores: c.scores }).select(COLUMNS).single()));
      if (!made) throw new Error('The certificate came back incomplete.');
      return made;
    },
    dropCertificate: async (id) => { await ok(client.from('certificates').delete().eq('user_id', person).eq('id', id)); },
  };
}
