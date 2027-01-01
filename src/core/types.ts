/** What a desk is made of. Each profession fills this in; the engine and the page know nothing else about it. */
import type { Truth } from './checks';
import type { State } from './state';

export type DeskId = 'coordinator' | 'clerk' | 'hr' | 'support' | 'clinic' | 'instructor' | 'payroll' | 'claims' | 'orders' | 'paralegal' | 'property' | 'sales' | 'biller' | 'loans' | 'dispatch' | 'school' | 'permits' | 'marketing';
export type JobId = string;
export type FileId = string;
export type Tray = 'hand' | 'together' | 'keep';
export type Day = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Next week' | 'Later';
/** A learning week lets people go back and fix. In a real week they live with what they did. */
export type Mode = 'fix' | 'live';

export interface DeskFile {
  title: string;
  /** Lines of the file, above the table when there is one. */
  lines: readonly string[];
  head?: readonly string[];
  rows?: readonly (readonly string[])[];
  /** The last column holds remarks, drawn under their row. */
  notes?: boolean;
  /** Scanned pages. The pictures are in src/img, by id. */
  pages?: readonly { id: string; title: string; alt: string }[];
  kind: 'form' | 'card' | 'note' | 'email' | 'flyer' | 'rule' | 'envelope' | 'scans';
  /** Minutes to make it, for a copy that doesn't exist until somebody makes it. */
  prep?: number;
  /** What those minutes go into. "to make" unless it says something else. */
  prepWord?: string;
}

export interface Ask {
  id: string;
  text: string;
}
export interface Job {
  title: string;
  /** What the boss or the week needs, in one line. */
  brief: string;
  byHand: number;
  folder: readonly FileId[];
  /** What the assistant starts from when the job is handed over. */
  main: FileId;
  asks: readonly Ask[];
  /** What the assistant needs to see to get it right. The main file, unless it says more here. */
  needs?: readonly FileId[];
  /** So short that doing it by hand is a good choice too. */
  quick?: boolean;
}

/** One day of a whole week at a desk. */
export interface DayPlan {
  day: Day;
  date: string;
  /** Minutes until 4:00 when the afternoon begins. */
  minutes: number;
  /** What is special about today, in one short line. */
  opens: string;
  jobIds: readonly JobId[];
  shelf: readonly FileId[];
  calls: readonly Call[];
}
export interface Call { after: number; minutes: number; text: string }

export interface Option {
  id: string;
  label: string;
  /** Minutes on top of what the job has cost so far. */
  minutes: number;
}

export interface WeekEvent {
  day: Day;
  job: JobId;
  title: string;
  /** What made it go this way, in one short line. */
  why: string;
  text: string;
  /** Neither a win nor a loss: luck, or a detour. */
  mixed: boolean;
  /** Something came back that the afternoon could have changed. */
  trouble: boolean;
  /** Where the clue was that afternoon. Only with trouble. */
  clue?: string;
  /** A place for the own story of somebody who does the job. Only with trouble, and still empty. */
  story?: string;
}
export type AddEvent = (day: Day, job: JobId, title: string, why: string | { mixed: string }, text: string, trouble?: { clue: string; story?: string }) => void;

export interface Desk {
  id: DeskId;
  /** On the start screen: the job, and what is on the desk, in under ten words or so. */
  name: string;
  card: string;
  /** The weekday the afternoon is played on. */
  day: Day;
  /** The days that follow, in order, and what to call them. */
  days: readonly Day[];
  after: string;
  /** Who the learner is: "a college instructor". */
  you: string;
  /** Where, when and for whom, one short line each. **Bold** marks what a skimmer needs. */
  facts: readonly string[];
  /** Who has brought in the assistant: "The college". */
  gives: string;
  /** What the assistant may be shown here, when there is something to say about it. */
  sees?: string;
  /** `checks` are what the learner compares, and what they find. */
  example: { title: string; scene: string; attaches: string; file: string; ask: string; reply: string; checks: readonly (readonly [string, string])[]; done: string };
  jobIds: readonly JobId[];
  jobs: Readonly<Record<JobId, Job>>;
  shelfName: string;
  shelf: readonly FileId[];
  files: Readonly<Record<FileId, DeskFile>>;
  /** A file as it stands now, when what happened this afternoon changes it. */
  fileNow?: (s: State, f: FileId) => DeskFile;
  /** Files that turn up in a folder later. */
  extra?: (s: State, id: JobId) => FileId[];
  calls: readonly Call[];
  /** Desks with a whole week. The others have one afternoon and the days after. */
  plan?: readonly DayPlan[];
  /** When what happened this week changes what was the matter with a reply. */
  truth?: (s: State, key: string) => Truth | null;
  /** Which recording answers this request with these files, or NOTHING. */
  replyKey: (s: State, id: JobId, ask: string, has: (f: FileId) => boolean) => string;
  /** What must not go into the assistant. */
  isPrivate: (id: JobId, has: (f: FileId) => boolean) => boolean;
  options: (s: State, id: JobId, add: (id: string, label: string, minutes: number) => void) => void;
  /** Knock-on effects of a send, and undoing them for a replay. */
  afterSend?: (before: State, after: State, id: JobId, option: string) => State;
  beforeReplay?: (s: State, next: State, id: JobId) => State;
  week: (s: State, add: AddEvent) => void;
  /** What went out, by job and choice, for the lists. */
  sent: Readonly<Record<string, string>>;
}

export const TRAYS: Record<Tray, { label: string; note: string }> = {
  hand: { label: 'Polly', note: 'Polly gets the main file and writes a draft. You check it. The quickest.' },
  together: { label: 'Polly and me', note: 'You choose what Polly sees and what you ask. Then you check. A little longer.' },
  keep: { label: 'Me', note: 'You do it yourself. It takes the full time.' },
};
