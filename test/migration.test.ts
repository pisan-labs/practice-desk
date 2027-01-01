/** The migration on a real Postgres in memory (PGlite), with stand-ins for what Supabase brings along. */
import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { beforeAll, describe, expect, it } from 'vitest';
import { scoresOf, levelOf } from '../src/core/score';
import { begin } from './play';

const SQL = readFileSync('supabase/migrations/0001_init.sql', 'utf8');
const A = '00000000-0000-4000-8000-00000000000a';
const B = '00000000-0000-4000-8000-00000000000b';
let db: PGlite;
const as = (who: string | null, sql: string, params: unknown[] = []): Promise<Record<string, unknown>[]> => db.transaction(async (tx) => {
  await tx.exec(`set local role ${who ? 'authenticated' : 'anon'}`);
  await tx.query(`select set_config('request.jwt.claims', $1, true)`, [who ? JSON.stringify({ sub: who }) : '']);
  return (await tx.query<Record<string, unknown>>(sql, params)).rows;
});
const fails = async (p: Promise<unknown>): Promise<string> => p.then(() => 'no error', (e: { code?: string }) => String(e.code));
const state = { ...begin({}, 'together', 'clerk') };
const scores = scoresOf(state);
const CERT = 'insert into app_practice_desk.certificates (user_id, desk, mode, level, name, scores) values ($1, $2, $3, $4, $5, $6) returning *';
const cert = (who: string, over: Partial<Record<'owner' | 'mode' | 'level' | 'name', string>> = {}): Promise<Record<string, unknown>[]> =>
  as(who, CERT, [over.owner ?? who, 'clerk', over.mode ?? 'live', over.level ?? levelOf(scores.percent, 'live'), over.name ?? 'Ayşe Öztürk', JSON.stringify(scores)]);

beforeAll(async () => {
  db = new PGlite();
  await db.exec(`
    create role anon nologin; create role authenticated nologin;
    create schema auth; create table auth.users (id uuid primary key);
    create function auth.uid() returns uuid language sql stable as $f$ select (nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'sub')::uuid $f$;
    grant usage on schema auth to anon, authenticated;
    insert into auth.users values ('${A}'), ('${B}');`);
  await db.exec(SQL);
  await db.exec(SQL);
}, 60_000);

describe('the tables', () => {
  it('keep several certificates for the same job, each with the date of the database', async () => {
    const [one] = await cert(A);
    await cert(A, { level: 'Skilled', mode: 'fix' });
    expect(Math.abs(Date.now() - new Date(one.done as string).getTime())).toBeLessThan(60_000);
    expect(await as(A, 'select level from app_practice_desk.certificates order by done')).toHaveLength(2);
    expect(await as(B, 'select * from app_practice_desk.certificates')).toEqual([]);
  });
  it("refuse a made-up date, a change, somebody else's row and an Expert who could go back", async () => {
    expect(await fails(as(A, `insert into app_practice_desk.certificates (desk, mode, level, name, scores, done) values ('clerk', 'live', 'Skilled', 'A', '{}', '2020-01-01')`))).toBe('42501');
    expect(await fails(as(A, `update app_practice_desk.certificates set level = 'Expert'`))).toBe('42501');
    expect(await fails(cert(A, { owner: B }))).toBe('42501');
    expect(await fails(cert(A, { mode: 'fix', level: 'Expert' }))).toBe('23514');
    for (const name of ['', ' A', 'x'.repeat(61)]) expect(await fails(cert(A, { name }))).toBe('23514');
  });
  it('keep one week for each person and desk', async () => {
    const put = (who: string, n: number): Promise<unknown> => as(who, `insert into app_practice_desk.weeks (user_id, desk, state) values ($1, 'clerk', $2) on conflict (user_id, desk) do update set state = excluded.state, updated_at = now()`, [who, JSON.stringify({ ...state, dayN: n })]);
    await put(A, 1); await put(A, 2); await put(B, 4);
    expect(await as(A, `select state ->> 'dayN' as n from app_practice_desk.weeks`)).toEqual([{ n: '2' }]);
    expect(await fails(as(A, `insert into app_practice_desk.weeks (desk, state) values ('hr', to_jsonb(repeat('x', 70000)))`))).toBe('23514');
    await as(A, 'delete from app_practice_desk.weeks');
    expect(await as(B, 'select desk from app_practice_desk.weeks')).toHaveLength(1);
  });
  it('are closed to visitors who are not signed in', async () => {
    for (const t of ['weeks', 'certificates']) for (const q of [`select * from app_practice_desk.${t}`, `delete from app_practice_desk.${t}`]) expect(await fails(as(null, q))).toBe('42501');
  });
  it('go with the account, and stop at 300 certificates', async () => {
    await db.query(`insert into app_practice_desk.certificates (user_id, desk, mode, level, name, scores) select $1, 'clerk', 'live', 'Beginner', 'B', '{}' from generate_series(1, 300)`, [B]);
    expect(await fails(cert(B))).toBe('P0001');
    await db.query('delete from auth.users where id = $1', [B]);
    for (const t of ['weeks', 'certificates']) expect((await db.query(`select 1 from app_practice_desk.${t} where user_id = $1`, [B])).rows).toEqual([]);
  });
});
