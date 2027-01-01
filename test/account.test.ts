// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Account, NewCertificate, Person, Records } from '../src/core/account';
import { asCertificate, forAccount } from '../src/core/account';
import { certificateSvg, cleanName, describe as inWords, fileName } from '../src/core/certificate';
import { onePagePdf } from '../src/core/pdf';
import type { Certificate } from '../src/core/score';
import * as S from '../src/core/state';
import { owner } from '../src/core/store';
import { personClient, type SessionNow } from '../src/lib/person-client';
import { supabaseRecords } from '../src/lib/records';
import { nameOf } from '../src/signin-boot';
import { mountApp } from '../src/ui/app';
import { BEST, play } from './weeks';

const ANA: Person = { id: 'a', email: 'ana@example.com', name: 'Ana Ruiz' };
const BEN: Person = { id: 'b', email: 'ben@example.com', name: '' };
const scores = { handed: [19, 21], checked: [17, 20], results: [17, 2, 2], percent: 87 } as const;
const CERT: Certificate = { id: '1', desk: 'clerk', mode: 'live', level: 'Expert', name: 'Ana Ruiz', done: '2027-01-02T15:00:00Z', scores };

/** An account kept in memory, for two people. */
function fake() {
  const kept: Record<string, { weeks: Map<string, S.State>; certificates: Certificate[] }> = { a: { weeks: new Map(), certificates: [] }, b: { weeks: new Map(), certificates: [] } };
  let tell: (p: Person | null) => void = () => undefined;
  let broken = false;
  const or = <T>(x: () => T): Promise<T> => (broken ? Promise.reject(new Error('offline')) : Promise.resolve(x()));
  const records = (p: Person): Records => ({
    weeks: () => or(() => [...kept[p.id].weeks.values()]),
    saveWeek: (s) => or(() => { kept[p.id].weeks.set(s.desk, forAccount(s)); }),
    dropWeek: (d) => or(() => { kept[p.id].weeks.delete(d); }),
    certificates: () => or(() => kept[p.id].certificates),
    addCertificate: (c: NewCertificate) => or(() => { const made = { ...c, id: String(kept[p.id].certificates.length + 1), done: '2027-01-02T15:00:00Z' }; kept[p.id].certificates = [made, ...kept[p.id].certificates]; return made; }),
    dropCertificate: (id) => or(() => { kept[p.id].certificates = kept[p.id].certificates.filter((c) => c.id !== id); }),
  });
  const account: Account = { mount: (host) => { host.textContent = 'SIGN-IN BUTTONS'; }, watch: (cb) => { tell = cb; }, records };
  return { account, kept, sign: async (p: Person | null) => { tell(p); await settle(); }, offline: (x: boolean) => { broken = x; } };
}
const settle = (ms = 0): Promise<void> => new Promise((r) => { setTimeout(r, ms); });

let root: HTMLElement;
const text = (): string => root.textContent.replace(/\s+/g, ' ');
const heading = (): string => root.querySelector('h1')!.textContent;
const press = (label: string): void => {
  const b = [...root.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')].find((x) => x.textContent.includes(label));
  if (!b) throw new Error(`No button "${label}" on: ${text().slice(0, 400)}`);
  b.click();
};
const open = (s?: S.State): ReturnType<typeof fake> => {
  if (s) localStorage.setItem('practice-desk', JSON.stringify(s));
  document.body.innerHTML = '<div id="app"></div>';
  root = document.getElementById('app')!;
  const f = fake();
  mountApp(root, true).attach(f.account);
  return f;
};
const monday = (mode: 'fix' | 'live' = 'live'): S.State => ({ ...S.closeUp(play('clerk', mode, BEST.slice(0, 1))), phase: 'evening', dayN: 0, closed: true, at: 1000 });
const done = (mode: 'fix' | 'live' = 'live'): S.State => ({ ...play('clerk', mode, BEST), phase: 'score', at: 1000 });

beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal('scrollTo', () => undefined);
  Element.prototype.scrollIntoView = () => undefined;
});

describe('Tuesday needs a sign-in', () => {
  it('stands after Monday for a visitor, and opens as soon as somebody is there', async () => {
    const f = open(monday());
    await f.sign(null);
    expect(text()).toContain('Sign in for Tuesday');
    expect(root.querySelector('.gate')!.textContent).toContain('SIGN-IN BUTTONS');
    expect(text()).not.toContain('Go on to Tuesday');
    await f.sign(ANA);
    press('Go on to Tuesday');
    expect(heading()).toBe('Tuesday, October 6');
    await settle(600);
    expect(f.kept.a.weeks.get('clerk')).toMatchObject({ dayN: 1, phase: 'morning' });
  });
  it('shows nothing of a later day to somebody who has signed out', async () => {
    const f = open({ ...monday(), dayN: 2, phase: 'morning', closed: false });
    await f.sign(null);
    expect(heading()).toBe('Your week is waiting');
    expect(text()).toContain('Sign in to go on with your week');
  });
  it('says so when the sign-in could not be loaded', () => {
    localStorage.setItem('practice-desk', JSON.stringify(monday()));
    document.body.innerHTML = '<div id="app"></div>';
    root = document.getElementById('app')!;
    mountApp(root, true).failed();
    expect(text()).toContain("The sign-in didn't load");
  });
});

describe('whose week it is', () => {
  it('leaves this browser when its owner signs out, and comes back with them', async () => {
    const f = open(monday());
    await f.sign(ANA);
    press('Go on to Tuesday');
    await settle(600);
    await f.sign(null);
    expect(heading()).toBe('Practice using AI at work');
    expect(owner()).toBeNull();
    await f.sign(BEN);
    expect(text()).not.toContain('Your week so far');
    await f.sign(ANA);
    press('Go on');
    expect(heading()).toBe('Tuesday, October 6');
  });
  it('stays here when it could not be saved', async () => {
    const f = open(monday());
    await f.sign(ANA);
    f.offline(true);
    press('Go on to Tuesday');
    await settle(600);
    await f.sign(null);
    expect(heading()).toBe('Your week is waiting');
  });
  it('asks which one to go on with when the account has another', async () => {
    const f = open(monday());
    f.kept.a.weeks.set('clerk', { ...monday(), dayN: 3, phase: 'morning', closed: false });
    await f.sign(ANA);
    expect(text()).toContain('You have two weeks under way here');
    press('Go on with Thursday');
    expect(heading()).toBe('Thursday, October 8');
  });
  it('writes nothing over an account that could not be read, and asks once it can be', async () => {
    const f = open(monday());
    f.kept.a.weeks.set('clerk', { ...monday(), dayN: 3, phase: 'morning', closed: false });
    f.offline(true);
    await f.sign(ANA);
    await settle(600);
    f.offline(false);
    press('Go on to Tuesday');
    await settle(600);
    expect(f.kept.a.weeks.get('clerk')!.dayN).toBe(3);
  });
  it('takes the newer copy of the same week', async () => {
    localStorage.setItem('practice-desk-owner', 'a');
    const f = open(monday());
    f.kept.a.weeks.set('clerk', { ...monday(), dayN: 2, phase: 'morning', closed: false, at: 5000 });
    await f.sign(ANA);
    expect(heading()).toBe('Wednesday, October 7');
  });
});

describe('the certificate', () => {
  it('starts with the name from Google, can be changed, and is kept once for every week', async () => {
    const f = open(done());
    await f.sign(ANA);
    expect(text()).toContain('100 of 100');
    expect(text()).toContain('Nothing went wrong');
    const input = root.querySelector<HTMLInputElement>('#cert-name')!;
    expect(input.value).toBe('Ana Ruiz');
    input.value = '  Ana   María Ruiz ';
    press('Make my certificate');
    await settle();
    expect(f.kept.a.certificates).toMatchObject([{ name: 'Ana María Ruiz', level: 'Expert', mode: 'live', desk: 'clerk' }]);
    expect(f.kept.a.weeks.size).toBe(0);
    expect(root.querySelector('img.certificate')!.getAttribute('alt')).toContain('Level: Expert');
    press('Play another week');
    expect(heading()).toBe('Two ways to play the week');
    f.kept.a.certificates.unshift({ ...CERT, id: '9', level: 'Skilled', mode: 'fix' });
    press('My certificates');
    press('Delete'); press('No');
    expect(root.querySelectorAll('.certificates li')).toHaveLength(1);
  });
  it('lists them all, and deletes one of them only after a yes', async () => {
    const f = open();
    f.kept.a.certificates = [CERT, { ...CERT, id: '2', mode: 'fix', level: 'Skilled' }];
    await f.sign(ANA);
    press('My certificates');
    expect([...root.querySelectorAll('.certificates li p')].map((x) => x.textContent)).toEqual(['Expert, 87 of 100. Real week. January 2, 2027. Ana Ruiz', 'Skilled, 87 of 100. Learning week. January 2, 2027. Ana Ruiz']);
    press('Look at it');
    expect(heading()).toBe('Accounts payable clerk, January 2, 2027');
    press('All my certificates'); press('Delete'); press('Yes, delete it');
    await settle();
    expect(f.kept.a.certificates.map((c) => c.id)).toEqual(['2']);
    expect(root.querySelectorAll('.certificates li')).toHaveLength(1);
  });
  it('asks for a name after an emailed code, and says when it could not be kept', async () => {
    const f = open(done('fix'));
    await f.sign(BEN);
    expect(text()).toContain('Skilled');
    press('Make my certificate');
    expect(text()).toContain('Type your name first.');
    const input = root.querySelector<HTMLInputElement>('#cert-name')!;
    input.value = 'Ben'; input.dispatchEvent(new Event('input'));
    f.offline(true);
    press('Make my certificate');
    await settle();
    expect(text()).toContain("It couldn't be saved.");
    expect(root.querySelector<HTMLInputElement>('#cert-name')!.value).toBe('Ben');
    f.offline(false);
    press('Make my certificate');
    await settle();
    expect(f.kept.b.certificates).toMatchObject([{ name: 'Ben', level: 'Skilled', mode: 'fix' }]);
  });
  it('carries a name with any letters safely, and says what it is not', () => {
    const svg = certificateSvg({ ...CERT, name: `<script>"Ayşe" & Öztürk'` });
    const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
    expect(doc.querySelector('parsererror')).toBeNull();
    expect(doc.querySelector('script')).toBeNull();
    expect(svg).not.toMatch(/var\(|—/);
    for (const x of [`<script>"Ayşe" & Öztürk'`, 'Expert', 'Real week', 'January 2, 2027', 'not a professional qualification', 'HintWise did not check who played', 'Accounts payable clerk']) expect(doc.documentElement.textContent).toContain(x);
    expect(cleanName(' \u202eAna\n\u0000 Ruiz ')).toBe('Ana Ruiz');
    expect(fileName(CERT, 'pdf')).toBe('practice-desk-clerk-expert-2027-01-02.pdf');
    expect(inWords(CERT)).toContain('one week as accounts payable clerk');
  });
  it('makes a PDF whose table of contents points at every part', () => {
    const pdf = onePagePdf(new Uint8Array([255, 216, 1, 2, 3, 255, 217]), 10, 20, 'Ayşe');
    const t = Array.from(pdf, (b) => String.fromCharCode(b)).join('');
    const at = [...t.matchAll(/(\d{10}) 00000 n/g)].map((m) => Number(m[1]));
    expect(at).toHaveLength(6);
    at.forEach((n, i) => expect(t.slice(n).startsWith(`${i + 1} 0 obj`)).toBe(true));
    expect(t.slice(Number(t.match(/startxref\n(\d+)/)![1])).startsWith('xref')).toBe(true);
  });
  it('ignores a stored row that makes no sense', () => {
    for (const bad of [null, {}, { ...CERT, level: 'Wizard' }, { ...CERT, scores: { percent: 100 } }, { ...CERT, done: 'soon' }]) expect(asCertificate(bad)).toBeNull();
    expect(asCertificate({ ...CERT, extra: 1 })).toEqual(CERT);
  });
});

describe('what goes to the database', () => {
  const A = '11111111-1111-4111-8111-111111111111';
  function setup(answer: unknown = []) {
    let session: SessionNow | null = { userId: A, token: 'tok-A' };
    const sent: { method: string; url: URL; auth: string | null; schema: string | null; body: Record<string, unknown> | null }[] = [];
    const send = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const head = new Headers(init?.headers);
      sent.push({ method: init?.method ?? 'GET', url: new URL(String(input)), auth: head.get('Authorization'), schema: head.get('Content-Profile') ?? head.get('Accept-Profile'), body: init?.body ? JSON.parse(String(init.body)) : null });
      return new Response(JSON.stringify(answer), { status: 200, headers: { 'content-type': 'application/json' } });
    }) as typeof fetch;
    return { sent, records: supabaseRecords(personClient('https://db.example', 'anon', A, async () => session, send), A), become: (x: SessionNow | null) => { session = x; } };
  }
  it('names the person in every request, and leaves out what they typed about their own work', async () => {
    const t = setup();
    await t.records.saveWeek({ ...monday(), own: { ...monday().own, task: 'a secret plan' } });
    await t.records.weeks(); await t.records.certificates(); await t.records.dropWeek('clerk'); await t.records.dropCertificate('7');
    expect(t.sent.map((x) => [x.method, x.url.pathname, x.auth, x.schema])).toEqual([['POST', 'weeks'], ['GET', 'weeks'], ['GET', 'certificates'], ['DELETE', 'weeks'], ['DELETE', 'certificates']].map(([m, p]) => [m, `/rest/v1/${p}`, 'Bearer tok-A', 'app_practice_desk']));
    expect(t.sent[0].body).toMatchObject({ user_id: A, desk: 'clerk' });
    expect(JSON.stringify(t.sent[0].body)).not.toContain('secret plan');
    for (const x of t.sent.slice(1)) expect(x.url.searchParams.get('user_id')).toBe(`eq.${A}`);
  });
  it('sends a certificate without a date, and reads it back', async () => {
    const t = setup(CERT);
    const fresh: NewCertificate = { desk: CERT.desk, mode: CERT.mode, level: CERT.level, name: CERT.name, scores };
    expect(await t.records.addCertificate(fresh)).toEqual(CERT);
    expect(Object.keys(t.sent[0].body!).sort()).toEqual(['desk', 'level', 'mode', 'name', 'scores', 'user_id']);
  });
  it('sends nothing once somebody else is signed in', async () => {
    const t = setup();
    t.become({ userId: 'somebody-else', token: 'tok-B' });
    await expect(t.records.saveWeek(monday())).rejects.toThrow();
    expect(t.sent).toEqual([]);
  });
  it('takes the name from a Google account when there is one', () => {
    expect([nameOf({ full_name: ' Ana Ruiz ' }), nameOf({ name: 'Ana' }), nameOf({}), nameOf(undefined)]).toEqual(['Ana Ruiz', 'Ana', '', '']);
  });
});
