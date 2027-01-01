/** Who is signed in, and what their account keeps. The page asks it what to show; it never draws anything itself. */
import type { Account, NewCertificate, Person, Records } from '../core/account';
import type { Certificate } from '../core/score';
import { isWeek, type State } from '../core/state';
import { owner, setOwner } from '../core/store';
import type { DeskId } from '../core/types';

export interface Page {
  now: () => State;
  /** Puts another week on the page, or null for a clean start. */
  show: (s: State | null) => void;
  draw: () => void;
}
/** `none`: this copy has no sign-in. `loading`: not known yet who is there. */
export type Status = 'none' | 'loading' | 'failed' | 'ready';
/** A week that has begun and has no certificate yet. */
export const underWay = (s: State): boolean => isWeek(s) && s.mode !== null && s.cert === null;
const SOON = 500;

export class Session {
  status: Status;
  account: Account | null = null;
  person: Person | null = null;
  weeks: State[] = [];
  certificates: Certificate[] = [];
  /** The account has a week of its own at this desk, from before the sign-in. */
  other: State | null = null;
  saving: 'saved' | 'saving' | 'failed' = 'saved';
  /** The lists above could not be read. */
  unread = false;
  private records: Records | null = null;
  /** The week in this browser was already this person's own, so the account's copy can only be an older one of it. */
  private own = false;
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor(private page: Page, offered: boolean) { this.status = offered ? 'loading' : 'none'; }

  attach(account: Account): void {
    this.account = account;
    account.watch((p) => { void this.change(p); });
  }
  failed(): void { this.status = 'failed'; this.page.draw(); }

  private async change(p: Person | null): Promise<void> {
    if (this.status === 'ready' && p?.id === this.person?.id) return;
    clearTimeout(this.timer);
    const s = this.page.now();
    const had = owner();
    if (!p) {
      Object.assign(this, { status: 'ready', person: null, records: null, weeks: [], certificates: [], other: null, unread: false });
      // Somebody's week leaves this browser with them. What could not be saved stays until they are back.
      if (had && isWeek(s) && s.mode && this.saving === 'saved') { setOwner(null); this.page.show(null); } else this.page.draw();
      return;
    }
    const records = this.account!.records(p);
    Object.assign(this, { person: p, records, other: null, own: had === p.id });
    if (had && had !== p.id && isWeek(s) && s.mode) this.page.show(null);
    await this.read();
    if (this.person?.id !== p.id) return;
    this.status = 'ready';
    setOwner(p.id);
    const mine = this.page.now();
    const kept = this.weeks.find((w) => w.desk === mine.desk);
    if (underWay(mine)) {
      // Save looks again first, when the account couldn't be read.
      if (!kept || this.unread) this.save(mine);
      else if (had !== p.id) this.other = kept;
      else if ((kept.at ?? 0) > (mine.at ?? 0)) return this.page.show(kept);
      else this.save(mine);
    }
    this.page.draw();
  }

  async read(): Promise<void> {
    try {
      const [weeks, certificates] = await Promise.all([this.records!.weeks(), this.records!.certificates()]);
      Object.assign(this, { weeks, certificates, unread: false });
    } catch { this.unread = true; }
  }

  /** Keeps the week in the account too, a moment later, so that quick steps make one save. */
  save(s: State): void {
    if (!this.records || !underWay(s) || this.other) return;
    this.saving = 'saving';
    this.weeks = [...this.weeks.filter((w) => w.desk !== s.desk), s];
    clearTimeout(this.timer);
    const { records } = this;
    this.timer = setTimeout(() => {
      (this.unread ? this.lookFirst(s, records) : records.saveWeek(s)).then(() => { this.saving = 'saved'; }, () => { this.saving = 'failed'; }).then(() => { if (this.page.now().phase === 'evening') this.page.draw(); });
    }, SOON);
  }
  /** What the account has must be known before anything is written over it. */
  private async lookFirst(s: State, records: Records): Promise<void> {
    await this.read();
    if (this.unread) throw new Error('The account could not be read');
    const kept = this.weeks.find((w) => w.desk === s.desk);
    if (kept && !this.own) { this.other = kept; this.page.draw(); return; }
    this.weeks = [...this.weeks.filter((w) => w.desk !== s.desk), s];
    await records.saveWeek(s);
  }
  /** Of two weeks at one desk, the one to go on with. */
  choose(theirs: boolean): void {
    const w = this.other;
    this.other = null;
    if (theirs && w) this.page.show(w); else { this.save(this.page.now()); this.page.draw(); }
  }
  drop(desk: DeskId): void {
    clearTimeout(this.timer);
    this.saving = 'saved';
    this.weeks = this.weeks.filter((w) => w.desk !== desk);
    this.records?.dropWeek(desk).catch(() => undefined);
  }
  async certify(c: NewCertificate): Promise<Certificate> {
    if (!this.records) throw new Error('Nobody is signed in');
    const made = await this.records.addCertificate(c);
    this.certificates = [made, ...this.certificates];
    this.drop(c.desk);
    return made;
  }
  async remove(id: string): Promise<void> {
    await this.records!.dropCertificate(id);
    this.certificates = this.certificates.filter((c) => c.id !== id);
  }
}
