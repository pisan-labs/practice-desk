/** What a desk is made of. Each profession fills this in; the engine and the page know nothing else about it. */
import type { State } from './state';

export type DeskId = 'coordinator' | 'clerk' | 'hr' | 'support' | 'clinic' | 'instructor';
export type JobId = string;
export type FileId = string;
export type Tray = 'hand' | 'together' | 'keep';
export type Day = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';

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
}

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
  text: string;
  /** Something came back that the afternoon could have changed. */
  trouble: boolean;
  /** Where the clue was that afternoon. Only with trouble. */
  clue?: string;
  /** A place for the own story of somebody who does the job. Only with trouble, and still empty. */
  story?: string;
}
export type AddEvent = (day: Day, job: JobId, title: string, text: string, trouble?: { clue: string; story?: string }) => void;

export interface Desk {
  id: DeskId;
  /** On the start screen. */
  name: string;
  card: string;
  /** The weekday the afternoon is played on. */
  day: Day;
  /** The days that follow, in order, and what to call them. */
  days: readonly Day[];
  after: string;
  intro: string;
  example: { scene: string; who: string; attaches: string; file: string; ask: string; reply: string; check: string };
  jobIds: readonly JobId[];
  jobs: Readonly<Record<JobId, Job>>;
  shelfName: string;
  shelf: readonly FileId[];
  files: Readonly<Record<FileId, DeskFile>>;
  /** A file as it stands now, when what happened this afternoon changes it. */
  fileNow?: (s: State, f: FileId) => DeskFile;
  /** Files that turn up in a folder later. */
  extra?: (s: State, id: JobId) => FileId[];
  calls: readonly { after: number; minutes: number; text: string }[];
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
  hand: { label: 'Hand over', note: 'The assistant starts from the main file and gives you a finished draft.' },
  together: { label: 'Do together', note: 'You choose what it gets to see and what you ask for.' },
  keep: { label: 'Keep', note: 'You do it yourself, and it takes its full time.' },
};
