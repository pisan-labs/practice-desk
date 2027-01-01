/** The pages that only a whole week has: the choice of mode, mornings, evenings, the score card and the certificates. */
import { MODES, NAME_MAX, cleanName, dateOf, jobOf } from '../core/certificate';
import { CARDS } from '../core/desks';
import { EXPERT, expertly, levelOf, SKILLED, scoresOf, type Certificate, type Level, type Scores } from '../core/score';
import * as S from '../core/state';
import type { Day, Desk, JobId, Mode, WeekEvent } from '../core/types';
import { lostOn, onDay, verdictOf, week } from '../core/week';
import { certificateImage, download } from './certificate';
import { h } from './dom';
import { rich } from './md';
import type { Session } from './session';

type Child = Node | string | null | false;
export interface Ctx {
  s: () => S.State;
  d: () => Desk;
  session: Session;
  go: (next: S.State) => void;
  redraw: () => void;
  /** Takes one task back. */
  again: (id: JobId) => void;
  button: (label: string, act: () => void, cls?: string, extra?: Record<string, string | boolean | undefined>) => HTMLButtonElement;
  title: (text: string) => HTMLElement;
  bullets: (lines: readonly string[]) => HTMLElement;
  eventCard: (e: WeekEvent, quoted: Set<JobId>, more?: Child) => HTMLElement;
  sentLabel: (id: JobId) => string;
  checkLine: (id: JobId) => (Node | string)[] | null;
  /** The cards of every task, as after a single afternoon. */
  reviewList: () => HTMLElement;
  signIn: () => HTMLElement;
  openCertificates: (show?: Certificate) => void;
  closeCertificates: () => void;
}

export function weekPages(c: Ctx) {
  const { button, title, bullets, session } = c;
  const day = (s: S.State): Day => S.planOf(s).day;
  const dateLine = (s: S.State): string => `${day(s)}, ${c.d().plan![s.dayN].date}`;
  /** The n-th working day of this job's week. */
  const dayNo = (n: number): Day => c.d().plan![n].day;
  const nextName = (s: S.State): Day => c.d().plan![s.dayN + 1].day;
  const count = (n: number, one: string, many: string): string => (n === 1 ? `one ${one}` : `${n} ${many}`);

  function mode(): HTMLElement {
    const s = c.s();
    const kept = session.weeks.find((w) => w.desk === s.desk);
    const pick = (m: Mode, lines: string[]): HTMLElement => h('section', { class: 'mode' }, h('h2', {}, MODES[m].name), bullets(lines), button(`Start a ${MODES[m].name.toLowerCase()}`, () => c.go({ ...s, mode: m, phase: 'sort', step: 0 }), 'go'));
    return h('main', { class: 'page' },
      title('Two ways to play the week'),
      kept && h('div', { class: 'note-box' }, h('p', {}, ...rich(`**You have a week under way here**, and it's at ${day(kept)}. A new one takes its place.`)), button(`Go on with ${day(kept)}`, () => c.go(kept), 'plain')),
      h('div', { class: 'modes' },
        pick('fix', ['**Go back and fix** any task, as often as you like', 'You see **every evening** how you judged Polly\'s answers', 'Best level: **Skilled**']),
        pick('live', ['**No going back.** You live with what you did', 'Everything that went wrong is on your **score card**', 'Best level: **Expert**'])),
      h('p', { class: 'quiet' }, `Both end with a certificate. ${dayNo(0)} is open to everybody. From ${dayNo(1)} on you need to be signed in, so that your week is saved.`));
  }

  /** What stands between the first day and the second for somebody who isn't signed in. */
  function gate(): HTMLElement {
    const { status, account } = session;
    return h('section', { class: 'gate' },
      h('h2', {}, c.s().dayN ? 'Sign in to go on with your week' : `Sign in for ${dayNo(1)}`),
      status === 'none' ? h('p', {}, "This copy of Practice Desk has no sign-in, so the week ends here.")
        : status === 'failed' ? h('p', {}, `The sign-in didn't load. Check your connection, and reload the page. Your ${dayNo(0)} is kept in this browser.`)
          : h('div', {},
            bullets(['**Your week is saved**, and you can go on in any browser', '**Your certificates are kept** with their date', 'It\'s free, and one sign-in works for all HintWise apps']),
            account?.demo && h('p', { class: 'quiet' }, 'This is a copy to try out. It only pretends to sign you in, and everything stays in this browser.'),
            account ? c.signIn() : h('p', { role: 'status' }, 'One moment.'),
            !account?.demo && h('p', { class: 'quiet' }, 'Your account keeps your email address, this week and your certificates. Delete them whenever you like.')));
  }
  const locked = (): boolean => { const s = c.s(); return S.isWeek(s) && !session.person && (s.dayN > 0 || ['morning', 'after', 'score'].includes(s.phase)) && s.phase !== 'own'; };
  const lockedPage = (): HTMLElement => h('main', { class: 'page' }, title(session.status === 'loading' ? 'One moment' : 'Your week is waiting'), session.status === 'loading' ? h('p', { role: 'status' }, 'Looking up who is signed in.') : gate());

  function evening(): HTMLElement {
    const s = c.s();
    const fix = s.mode === 'fix';
    const ids = S.planOf(s).jobIds;
    const undone = S.remaining(s).length;
    const last = S.lastDay(s);
    const { other } = session;
    const on = (): HTMLElement => button(last ? 'See what comes of it' : `Go on to ${nextName(s)}`, () => c.go(S.nextDay(s)), 'go');
    return h('main', { class: 'page' },
      title(`${day(s)} is done`),
      h('p', { class: 'lead' }, ...rich(fix
        ? `**You can still change today.** ${undone ? `${undone === 1 ? 'One task is' : `${undone} tasks are`} not done. ` : ''}${last ? 'You can go back later too, once you see what comes of it.' : 'Later in the week you can go back too, once you see what came of it.'}`
        : `**What's done is done.** You'll find out what comes of it${last ? ' now' : ' as the week goes on'}.${undone ? ` You left ${count(undone, 'task', 'tasks')} undone.` : ''}`)),
      fixedLine(s),
      h('ul', { class: 'evening' }, ...ids.map((id) => {
        const line = fix ? c.checkLine(id) : null;
        const out = s.jobs[id].out !== null;
        return h('li', {}, h('h2', {}, c.d().jobs[id].title), h('p', {}, c.sentLabel(id)), line && h('p', { class: 'wrote' }, ...line),
          fix && s.jobs[id].pasted && h('p', { class: 'problem' }, 'But Polly has seen something that it must not see. Look at the rule on the shelf.'),
          fix && button(out ? 'Do it again' : 'Do it now', () => c.again(id), 'plain', { 'aria-label': `${out ? 'Do it again' : 'Do it now'}: ${c.d().jobs[id].title}` }));
      })),
      !session.person && !last ? gate()
        : other ? h('section', { class: 'gate' }, h('h2', {}, 'You have two weeks under way here'), h('p', {}, ...rich(`The other one is in your account, and it's at **${day(other)}**. Only one of them can go on.`)),
          h('div', { class: 'row' }, button(`Go on with ${day(other)}`, () => session.choose(true), 'go'), button(`Go on with this ${dayNo(0)}`, () => session.choose(false), 'plain')))
          : h('div', { class: 'row' }, on(), session.person && h('span', { class: 'quiet', role: 'status' }, { saved: 'Saved in your account.', saving: 'Saving.', failed: "Not saved in your account yet. It's kept in this browser, and the next step tries again." }[session.saving])));
  }

  const fixButton = (e: WeekEvent): Child => c.s().mode === 'fix' && !c.s().cert && (e.trouble || e.mixed) && h('p', { class: 'back' }, button('Go back and fix it', () => c.again(e.job), 'plain', { 'aria-label': `Go back and fix it: ${c.d().jobs[e.job].title}` }));
  /** Shown on the page that somebody comes back to after fixing something. */
  function fixedLine(s: S.State): Child {
    const id = s.fixed[s.fixed.length - 1];
    return s.replays > 0 && s.before.length > 0 && Boolean(id) && h('p', { class: 'note-box', role: 'status' }, ...rich(`**Changed: ${c.d().jobs[id].title.replace(/([^?])$/, '$1.')}** Now: ${c.sentLabel(id)}.`));
  }

  function morning(): HTMLElement {
    const s = c.s();
    const events = onDay(s, day(s));
    const lost = lostOn(s, day(s));
    const quoted = new Set<JobId>();
    return h('main', { class: 'page week' },
      title(dateLine(s)),
      h('p', { class: 'lead' }, ...rich(c.d().plan![s.dayN].opens)),
      fixedLine(s),
      h('h2', {}, events.length ? 'What came back' : 'Nothing came back'),
      h('section', { class: 'day' }, ...events.map((e) => c.eventCard(e, quoted, fixButton(e)))),
      lost > 0 && h('p', {}, ...rich(`**Sorting ${events.filter((e) => e.trouble).length === 1 ? 'this' : 'these'} out takes ${lost} minutes** of your afternoon.${s.mode === 'fix' ? (events.filter((e) => e.trouble).length === 1 ? ' Go back and fix it, and you get the minutes back.' : ' Fix them all, and you get all the minutes back.') : ''}`)),
      button(`Start ${day(s)}`, () => c.go(S.startDay(s, lost)), 'go'));
  }

  function after(): HTMLElement {
    const s = c.s();
    const quoted = new Set<JobId>();
    const days = (['Saturday', 'Next week', 'Later'] as Day[]).filter((x) => onDay(s, x).length);
    return h('main', { class: 'page week' },
      title(`After ${day(s)}`), fixedLine(s),
      ...days.map((x) => h('section', { class: 'day' }, h('h2', {}, x), ...onDay(s, x).map((e) => c.eventCard(e, quoted, fixButton(e))))),
      button('See your score card', () => c.go({ ...s, phase: 'score', step: 0, before: [] }), 'go'));
  }

  const badge = (level: Level): HTMLElement => h('p', { class: `level ${level.toLowerCase()}` }, h('span', {}, 'Level'), h('strong', {}, level));
  function marks(x: Scores): HTMLElement {
    const [good, mixed, bad] = x.results;
    const all = good + mixed + bad;
    const row = (what: string, hint: string, n: number, of: number, said = `${n} of ${of}`): HTMLElement => h('li', {}, h('div', {}, h('strong', {}, what), h('span', { class: 'quiet' }, hint)), h('span', { class: 'num' }, said), h('span', { class: 'bar', 'aria-hidden': 'true' }, h('span', { style: `width:${Math.round((n / of) * 100)}%` })));
    return h('ul', { class: 'marks' },
      row('Handed over well', 'Polly got what the task needed and nothing else, or you did a short one yourself. The list below says which.', x.handed[0], x.handed[1]),
      row('Checked well', "You judged Polly's answer correctly.", x.checked[0], x.checked[1]),
      row('Went well', `Half right: ${mixed}, and each counts half. Went wrong: ${bad}.`, good + mixed / 2, all, `${good} of ${all}`));
  }

  let making = false;
  let problem = '';
  /** Kept between two drawings of the page. */
  let typed: string | null = null;
  const downloads = (x: Certificate): HTMLElement => {
    const status = h('span', { role: 'status', class: 'quiet' });
    const get = (as: 'pdf' | 'png') => (): void => { status.textContent = ''; download(x, as).then(() => { status.textContent = 'Downloaded.'; }, () => { status.textContent = "That didn't work in this browser. Try the other one."; }); };
    const what = `: ${jobOf(x)}, ${dateOf(x.done)}`;
    return h('div', { class: 'row' }, button('Download as PDF', get('pdf'), 'go', { 'aria-label': `Download as PDF${what}` }), button('Download as picture', get('png'), 'plain', { 'aria-label': `Download as picture${what}` }), status);
  };

  function score(): HTMLElement {
    const s = c.s();
    const x = scoresOf(s);
    const m = s.mode!;
    const level = levelOf(x, m);
    const made = s.cert ? session.certificates.find((k) => k.id === s.cert) : undefined;
    const wrong = week(s).filter((e) => verdictOf(e) !== 'good');
    const input = h('input', { type: 'text', id: 'cert-name', maxlength: String(NAME_MAX), autocomplete: 'name' });
    input.value = typed ?? (session.person?.name || session.certificates[0]?.name || '').slice(0, NAME_MAX);
    input.addEventListener('input', () => { typed = input.value; });
    const make = async (): Promise<void> => {
      const name = cleanName(input.value);
      if (!name) { problem = 'Type your name first.'; c.redraw(); document.getElementById('cert-name')?.focus(); return; }
      if (making) return;
      making = true; problem = ''; c.redraw();
      try { const k = await session.certify({ desk: s.desk, mode: m, level, name, scores: x }); typed = null; making = false; c.go({ ...c.s(), cert: k.id }); c.redraw(); }
      catch { making = false; problem = "It couldn't be saved. Check your connection, and try again."; c.redraw(); }
    };
    return h('main', { class: 'page wide' },
      h('div', { class: 'page' },
        title('Your score card'), fixedLine(s),
        h('div', { class: 'result' }, badge(level), h('div', {}, h('p', {}, ...rich(`**${x.percent} of 100.** ${MODES[m].name} as ${c.d().you}.`)), h('p', { class: 'quiet' }, `How the tasks went counts 50, checking 35 and handing over 15. Skilled starts at ${SKILLED}, and Expert at ${EXPERT}. Expert also needs a real week, and three in four of Polly's answers judged right.`))),
        marks(x),
        made ? h('section', { class: 'gate' }, h('h2', {}, 'Your certificate'), certificateImage(made), downloads(made), h('p', { class: 'quiet' }, `Kept in your account since ${dateOf(made.done)}.`), button('All my certificates', () => c.openCertificates(), 'link'))
          : s.cert ? h('p', {}, 'Your certificate for this week is made. ', button('All my certificates', () => c.openCertificates(), 'link'))
            : h('section', { class: 'gate' }, h('h2', {}, 'Your certificate of completion'),
              h('div', { class: 'field' }, h('label', { for: 'cert-name' }, 'The name on it'), input),
              h('p', { class: 'quiet' }, `It shows your name, the job, your level, your scores, the ${MODES[m].name.toLowerCase()} and today's date. It's kept in your account.${m === 'fix' ? ' After that, this week can no longer be changed.' : ''}`),
              button(making ? 'One moment' : 'Make my certificate', () => { void make(); }, 'go', { disabled: making }), problem ? h('p', { class: 'problem', role: 'alert' }, problem) : null),
        m === 'live' ? h('section', { class: 'lived' }, h('h2', {}, wrong.length ? 'What you lived with' : 'Nothing went wrong'), h('ul', {}, ...wrong.map((e) => h('li', {}, h('strong', {}, `${e.day}: ${e.title}${e.title.endsWith('?') ? '' : '.'} `), e.why))))
          : h('section', { class: 'lived' }, h('h2', {}, s.fixed.length ? 'What you went back to fix' : "You didn't go back to anything"), h('ul', {}, ...s.fixed.map((id) => h('li', {}, c.d().jobs[id].title))), level === 'Skilled' && expertly(x) && h('p', {}, ...rich('**That many points make an Expert in a real week.** Try one, without going back.')))),
      h('details', { class: 'every' }, h('summary', {}, 'Every task of the week, one by one'), c.reviewList()),
      h('div', { class: 'row' }, button('Now try it on your own work', () => c.go({ ...s, phase: 'own' }), 'go'), button('Play another week', () => c.go({ ...S.newState(s.desk, s.own), phase: 'mode' }), 'plain', { disabled: !s.cert }), !s.cert && h('span', { class: 'quiet' }, 'Make your certificate first, or this week is gone.')));
  }

  let removing: string | null = null;
  function certificates(shown: Certificate | null): HTMLElement {
    const list = session.certificates;
    if (shown) return h('main', { class: 'page' }, button('All my certificates', () => c.openCertificates(), 'link'), title(`${jobOf(shown)}, ${dateOf(shown.done)}`), certificateImage(shown), downloads(shown));
    return h('main', { class: 'page' },
      button('Back', () => c.closeCertificates(), 'link'),
      title('My certificates'),
      session.unread ? h('div', {}, h('p', {}, "They couldn't be read just now."), button('Try again', () => { void session.read().then(c.redraw); }, 'go'))
        : !list.length ? h('p', {}, 'None yet. Finish a week, and its certificate is kept here.')
          : h('p', { class: 'quiet' }, 'One for every week you finished, the newest first. They stay until you delete them.'),
      h('ul', { class: 'certificates' }, ...list.map((k) => h('li', {},
        h('h2', {}, jobOf(k)), h('p', {}, ...rich(`**${k.level}**, ${k.scores.percent} of 100. ${MODES[k.mode].name}. ${dateOf(k.done)}. ${k.name.replace(/\*/g, '')}`)),
        h('div', { class: 'row' }, button('Look at it', () => c.openCertificates(k), 'plain', { 'aria-label': `Look at it: ${jobOf(k)}, ${dateOf(k.done)}` }),
          removing === k.id
            ? h('span', { class: 'sure' }, 'Delete it for good?', button('Yes, delete it', () => { removing = null; session.remove(k.id).then(c.redraw, () => { problem = ''; c.redraw(); }); }, 'link'), button('No', () => { removing = null; c.redraw(); }, 'link'))
            : button('Delete', () => { removing = k.id; c.redraw(); }, 'link', { 'aria-label': `Delete: ${jobOf(k)}, ${dateOf(k.done)}` }))))));
  }

  /** On the first page, for somebody who is signed in. */
  function mine(): HTMLElement | null {
    if (!session.person || !session.weeks.length) return null;
    return h('section', { class: 'note-box' }, h('h2', {}, 'Your week so far'), ...session.weeks.map((w) => h('div', { class: 'row' }, h('span', {}, h('strong', {}, CARDS[w.desk].name), `, ${day(w)}`), button('Go on', () => c.go(w), 'go', { 'aria-label': `Go on: ${CARDS[w.desk].name}, ${day(w)}` }))));
  }
  return { mode, evening, morning, after, score, certificates, locked, lockedPage, mine };
}
