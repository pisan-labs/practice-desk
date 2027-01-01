import { h } from './dom';
import { drawFile } from './file';
import { renderMd, rich } from './md';
import { ALT, badge, perch, picture } from './pictures';
import { CARDS, GROUPS, isLoaded, loadDesk } from '../core/desks';
import { TRAYS, type Desk, type DeskId, type FileId, type JobId, type Tray, type WeekEvent } from '../core/types';
import { PICKS, type Pick } from '../core/checks';
import { NOTHING, replyText } from '../core/reply';
import * as S from '../core/state';
import { busyDays, cameBack, signature, verdictOf, week, type Verdict } from '../core/week';
import { ownRequest } from '../core/own';
import { load, save, wipe } from '../core/store';
import type { Account } from '../core/account';
import { handedWell, lacked, spare, type Certificate } from '../core/score';
import { Session } from './session';
import { couldNotLoad, reloadOnce } from './reload';
import { weekPages } from './week-pages';

type Child = Node | string | null | false;
/** What the entry tells the page once the sign-in has loaded, or hasn't. */
export interface Mounted { attach: (a: Account) => void; failed: () => void }
export function mountApp(root: HTMLElement, offersSignIn = false): Mounted {
  let s: S.State = load() ?? S.atStart();
  let file: FileId | null = null;
  let choosing = false;
  let about: 'real' | 'polly' | null = null;
  let sure = false;
  let leaving = false;
  /** The afternoon before a task was taken back, for somebody who changes their mind. */
  let undo: S.State | null = null;
  /** The certificates, which are not part of any week: the list, or one of them. */
  let certs: 'list' | Certificate | null = null;
  /** A job that somebody has picked and that is on its way, or that didn't arrive. */
  let coming: { id: DeskId; failed: boolean } | null = null;
  /** The desk this afternoon is played at. On the start page it isn't there yet. */
  let d: Desk = S.deskOf(s);

  const go = (next: S.State, focus = true): void => {
    const moved = next.phase !== s.phase || next.step !== s.step || next.current !== s.current;
    if (moved) { file = null; about = null; choosing = false; sure = false; leaving = false; certs = null; }
    s = { ...next, at: Date.now() };
    d = S.deskOf(s);
    save(s);
    if (moved) session.save(s);
    draw(focus && moved);
  };
  const button = (label: string, act: () => void, cls = '', extra: Record<string, string | boolean | undefined> = {}, ...more: Child[]): HTMLButtonElement =>
    h('button', { type: 'button', class: cls, onclick: act, ...extra }, label, ...more);
  const mins = (n: number): HTMLElement => h('span', { class: 'mins' }, n ? `${n} min` : 'no extra time');
  const title = (text: string): HTMLElement => h('h1', { tabindex: '-1' }, text);

  const view = (f: FileId): void => {
    s = S.openFile(s, f);
    save(s);
    file = f;
    about = null;
    draw(false);
    const el = root.querySelector<HTMLElement>('.viewer h2');
    el?.focus({ preventScroll: true });
  };
  const fileTitle = (f: FileId): string => d.files[f].title;
  const minutes = (n: number): string => (n === 1 ? '1 minute' : `${n} minutes`);
  const fileButton = (f: FileId): HTMLButtonElement => button(fileTitle(f), () => view(f), `file${file === f ? ' on' : ''}`, { 'aria-pressed': String(file === f) });

  // ---- who is signed in ----

  const session = new Session({
    now: () => s,
    show: (next) => { if (next) { s = next; d = S.deskOf(s); save(s); } else { wipe(); s = S.newState(s.desk); d = S.deskOf(s); } file = null; about = null; certs = null; undo = null; draw(true); },
    draw: () => { if (!session.person) certs = null; draw(false); },
  }, offersSignIn);
  /** One and the same box on every page, because the form in it must survive when the page is drawn again. */
  const signInBox = h('div', { class: 'signin' });
  const again = (id: JobId): void => { undo = s; go(S.replay(s, id, signature(s))); };
  /** In a week the shelf changes from day to day. */
  const shelfNow = (): readonly FileId[] => (s.current ? S.planFor(s, s.current) : S.planOf(s)).shelf;
  const today = (): readonly JobId[] => S.planOf(s).jobIds;
  const openCertificates = (show?: Certificate): void => { certs = show ?? 'list'; file = null; about = null; draw(true); };

  // ---- the frame ----

  function header(): HTMLElement {
    const timed = ['sort', 'desk', 'job', 'call'].includes(s.phase) && !certs && !pages.locked();
    const u = timed ? S.now(s) : 0;
    return h('header', { class: 'top' },
      h('p', { class: 'name' }, 'Practice Desk'),
      timed && h('div', { class: `clock${S.left(s) < 30 ? ' late' : ''}` },
        h('span', { class: 'time' }, S.isWeek(s) && !s.replaying && h('span', { class: 'weekday' }, S.planOf(s).day.slice(0, 3), ' '), S.clock(s, u)),
        h('span', { class: 'bar', 'aria-hidden': 'true' }, h('span', { style: `width:${(u / S.length(s)) * 100}%` })),
        h('span', { class: 'left' }, s.replaying ? (S.isWeek(s) ? `a task from ${S.planFor(s, s.replaying).day}` : 'doing one task again') : S.left(s) ? `${S.left(s)} min to 4:00` : 'closing time')),
      !timed && session.person !== null && certs === null && button('My certificates', () => openCertificates(), 'link certs-link'),
      // The gate after Monday has the sign-in in the middle of the page instead.
      !timed && session.account && !signInBox.dataset.taken && signInBox,
      h('hw-theme-toggle' as 'div'));
  }
  /** Back to the start screen. What the learner wrote for themselves is kept when they only change desks. */
  function fresh(desk: DeskId, own?: S.State['own']): void {
    if (s.mode && !s.cert) session.drop(s.desk);
    wipe();
    go(S.atStart(desk, own));
    draw(true);
  }
  function footer(): HTMLElement {
    return h('footer', {},
      s.phase !== 'start' && !(s.phase === 'example' && s.step === 0) && button('About Polly', () => { openAbout('polly'); }, 'link'),
      button('What is real here, and what is a guess', () => { openAbout('real'); }, 'link'),
      s.phase !== 'start' && (sure
        ? h('span', { class: 'sure' }, s.mode ? 'Lose this week?' : 'Lose what you have done here?', button('Yes, start over', () => { fresh(s.desk); }, 'link'), button('No', () => { sure = false; draw(false); }, 'link'))
        : button('Start over', () => { sure = true; draw(false); root.querySelector<HTMLElement>('.sure button')?.focus(); }, 'link')));
  }
  function openAbout(which: 'real' | 'polly'): void {
    about = which;
    draw(false);
    const el = root.querySelector<HTMLElement>('.about h2');
    el?.focus({ preventScroll: true });
    el?.closest('.about')?.scrollIntoView({ block: 'start' });
  }
  const bullets = (lines: readonly string[]): HTMLElement => h('ul', {}, ...lines.map((l) => h('li', {}, ...rich(l))));
  /** What the assistant can and can't do. Shown before the first task, and again from the foot of every page. */
  function polly(): HTMLElement {
    return h('div', { class: 'polly' },
      d.sees && h('p', {}, ...rich(d.sees)),
      h('section', {}, h('h3', {}, 'Good at'), bullets(['**Reading** a pile of pages in seconds', '**Writing** drafts, lists and replies', '**Spotting** odd things, if you ask'])),
      h('section', {}, h('h3', {}, 'Bad at'), bullets(['**Knowing your workplace.** Polly sees only the files you attach', '**Filling gaps.** With facts missing, Polly may guess and still sound sure', '**Acting.** Polly can\'t phone, look things up or decide'])));
  }
  function aboutPolly(): HTMLElement {
    return h('section', { class: 'about', 'aria-labelledby': 'about-h' }, h('h2', { id: 'about-h', tabindex: '-1' }, badge(), 'Polly, your AI assistant'), polly(), button('Close', () => { about = null; draw(false); }, 'plain'));
  }
  function aboutBox(): HTMLElement {
    // On the start page every desk is meant. Later only the one somebody sits at.
    const at = (...ids: DeskId[]): boolean => s.phase === 'start' || ids.includes(s.desk);
    const line = (what: string, text: string): HTMLElement => h('li', {}, h('strong', {}, `${what}: `), text);
    const list = (...x: [boolean, string][]): string => x.filter(([on]) => on).map(([, t]) => t).join(' ');
    const real = list([at('instructor'), "Every article on the instructor's reading list was looked up afterwards, and they all exist."], [at('payroll'), 'The Social Security limits on the payroll desk are the real ones.'], [at('paralegal'), 'The court days that the paralegal counts are real.']);
    const planted = list([at('clinic'), "The words that the clinic's phone misheard."], [at('support'), "The white line in Craig's email."], [at('paralegal'), "The names under the paralegal's black boxes."], [at('clerk'), 'The bill in the pile that was already paid, the two emails about a new bank, and the other traps in the files.'], [s.phase === 'start' || (Boolean(d.plan) && s.desk !== 'clerk'), 'What is missing, out of date or easy to overlook in the files of a whole week.']);
    return h('section', { class: 'about', 'aria-labelledby': 'about-h' },
      h('h2', { id: 'about-h', tabindex: '-1' }, 'What is real here, and what is a guess'),
      h('ul', {},
        line('Recorded', `Polly's long replies, word for word what a Claude model wrote in December 2026 and January 2027, one try for each combination of files and request. When Polly is wrong, a real model was wrong. That goes for "he" and "she" too, which it sometimes guesses from a name.${at('clerk') ? ' One thing was changed later: the date on the Sorrel Bakery bill, in the scan and in the replies that list it.' : ''}`),
        line('Judged by a model', "what was right or wrong with each of Polly's answers, from the files on the desk. No person has gone through them all. Some are a close call, so a second choice often counts as right too."),
        line('Guessed', 'how long each task takes by hand. Nobody who does these jobs has checked that yet.'),
        line('Made up', "Polly, the people, the companies, their rules, the short example at the start and everything that happens afterwards. Your workplace's rules will be different."),
        planted && line('Put there on purpose', planted),
        real && line('Real', real),
        line('Drawn', `Polly and the picture of each job.${at('clerk') ? ' The fourteen scans too: Polly was given the same pictures, and read all of them.' : ''}`),
        line('The certificate', 'practice, and not a professional qualification. The scores are worked out in your browser and nobody checks who played, so it proves nothing to an employer.'),
        line('Yours', 'what you type about your own work at the end stays in this browser. If you sign in, your HintWise account keeps your email address, the week you have under way, and your certificates with the name you typed. Other players can\'t see them. You can delete each certificate, or everything with "Delete my account": press your email address at the top. Visits are counted, without cookies.')),
      button('Close', () => { about = null; draw(false); }, 'plain'));
  }
  function viewer(): HTMLElement | null {
    if (!file) return null;
    const f = file;
    return h('section', { class: 'viewer', 'aria-label': 'Open file' },
      h('div', { class: 'viewer-top' }, h('h2', { tabindex: '-1' }, fileTitle(f)), button('Close', () => { file = null; draw(false); }, 'link')),
      drawFile(S.fileOf(s, f)));
  }
  const shelf = (): HTMLElement => h('section', { class: 'shelf' }, h('h2', {}, d.shelfName), h('p', { class: 'quiet' }, 'Rules and lists. Polly sees them only if you attach them.'), h('div', { class: 'files' }, ...shelfNow().map(fileButton)));
  const withSide = (main: Child[], side: Child[]): HTMLElement =>
    h('main', { class: 'desk' }, h('div', { class: 'work' }, ...main), h('aside', {}, viewer(), ...side));

  // ---- screens ----

  /** Sits down at a desk. The first time, the job has to be loaded, which takes a moment. */
  function sit(id: DeskId): void {
    if (isLoaded(id)) { coming = null; go({ ...S.newState(id, s.own), phase: 'example' }); return; }
    coming = { id, failed: false };
    draw(false);
    loadDesk(id).then(
      () => { if (s.phase === 'start' && coming?.id === id) { if (certs) coming = null; else sit(id); } },
      () => { if (coming?.id === id && !reloadOnce()) { coming = { id, failed: true }; draw(false); } });
  }
  function start(): HTMLElement {
    return h('main', { class: 'page' },
      h('div', { class: 'opening' }, title('Practice using AI at work'), perch(),
        h('ol', { class: 'how told' },
          h('li', {}, ...rich('**Pick a job.** You get an afternoon of its work, or a whole week, and an AI assistant called Polly.')),
          h('li', {}, ...rich('**Decide** what Polly does, what you check and what you do yourself.')),
          h('li', {}, ...rich('**See what happens** in the days after.')))),
      pages.mine(),
      h('p', {}, ...rich('An afternoon takes about 20 minutes to play. **Every job has a whole week**, with a certificate at the end.')),
      coming?.failed && couldNotLoad(),
      h('div', { class: 'professions' }, ...GROUPS.map((g) => h('section', {}, h('h2', {}, g.title), ...g.ids.map((id) =>
        h('button', { type: 'button', class: 'profession', onclick: () => { sit(id); } },
          picture(id), h('strong', {}, CARDS[id].name), h('span', { role: coming?.id === id ? 'status' : undefined }, coming?.id === id && !coming.failed ? 'One moment.' : CARDS[id].card)))))));
  }

  const NUMBERS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'];
  const toDesk = (label: string, cls: string): HTMLButtonElement => button(label, () => go({ ...s, phase: S.isWeek(s) ? 'mode' : 'sort', step: 0 }), cls);

  /** Who you are, what is due and who Polly is. Then one small task, all the way through. */
  function example(): HTMLElement {
    if (s.step === 0) {
      return h('main', { class: 'page' },
        h('div', { class: 'opening' }, title(`You are ${d.you}`), picture(d.id, ALT[d.id]),
          h('div', { class: 'told' },
            bullets([...d.facts, d.plan ? `You have **about four tasks a day** for five working days, and the week ends with a **certificate**.` : `You have **${NUMBERS[d.jobIds.length]} tasks** to finish by then.`]),
            h('p', { class: 'lead' }, ...rich(`${d.gives} has given you a new AI assistant, **Polly**. Make the best use of it to finish on time, and get it right.`)))),
        h('div', { class: 'meet' }, perch(), h('div', {}, h('h2', {}, 'Meet Polly'), h('p', {}, ...rich('Like any parrot, Polly **sounds sure of everything**, right or wrong. **That\'s why you check everything** before it goes out.')))),
        polly(),
        h('div', { class: 'row' }, button('See a quick example', () => go({ ...s, step: 1 }), 'go'), toDesk('Skip to my tasks', 'link')));
    }
    const n = s.step;
    const x = d.example;
    const steps = ['You ask', 'Polly answers', 'You check'];
    return h('main', { class: 'page' },
      title(`Example: ${x.title}`),
      h('p', {}, x.scene),
      h('ol', { class: 'steps', 'aria-label': 'Steps' }, ...steps.map((t, i) => h('li', { class: i < n ? 'on' : '', 'aria-current': i === n - 1 ? 'step' : undefined }, t))),
      h('div', { class: 'chat' },
        h('div', { class: 'you' }, h('p', { class: 'who' }, `You attach ${x.attaches}`), h('div', { class: 'paper email' }, h('p', {}, x.file)), h('p', { class: 'who' }, 'You ask Polly'), h('p', {}, h('strong', {}, x.ask))),
        n > 1 && h('div', { class: 'it' }, h('p', { class: 'who' }, badge(), 'Polly answers'), h('p', {}, h('strong', {}, x.reply))),
        n > 2 && h('div', { class: 'you check' }, h('p', { class: 'who' }, `You check the answer against ${x.attaches}`),
          h('ul', {}, ...x.checks.map(([what, found]) => h('li', {}, h('strong', {}, `${what}: `), found))), h('p', {}, x.done))),
      n > 2 && h('p', {}, ...rich('**Do the same with every answer from Polly.**')),
      h('div', { class: 'row' }, n < 3 ? button(n === 1 ? 'Ask Polly' : 'Check the answer', () => { go({ ...s, step: n + 1 }, false); (root.querySelector('.chat > :last-child') as HTMLElement | null)?.scrollIntoView?.({ block: 'nearest' }); }, 'go') : toDesk('Start my tasks', 'go'), n < 3 && toDesk('Skip to my tasks', 'link')));
  }

  function sort(): HTMLElement {
    const row = (id: JobId): HTMLElement => {
      const j = d.jobs[id];
      return h('li', { class: 'sort-row' },
        h('div', { class: 'sort-what' }, h('h2', {}, j.title), h('p', {}, ...rich(j.brief), ' ', h('span', { class: 'quiet' }, `${j.byHand} min by hand.`)), h('div', { class: 'files' }, ...j.folder.map(fileButton))),
        h('div', { class: 'trays', role: 'radiogroup', 'aria-label': `Who does it: ${j.title}` },
          ...(Object.keys(TRAYS) as Tray[]).map((t) => h('label', {}, h('input', { type: 'radio', name: `tray-${id}`, checked: s.jobs[id].tray === t, onchange: () => { go(S.setTray(s, id, t)); root.querySelector<HTMLElement>(`input[name="tray-${id}"]:checked`)?.focus({ preventScroll: true }); } }), h('span', {}, TRAYS[t].label)))));
    };
    const ready = S.allSorted(s);
    return withSide([
      title(S.isWeek(s) ? `${S.planOf(s).day}: who does each task?` : 'Who does each task?'),
      Boolean(d.plan) && h('p', { class: 'lead' }, ...rich(d.plan?.[s.dayN].opens ?? '')),
      bullets(['**Choose for each one.** You can still switch inside each task.', `**Watch the clock.** Everything is due at 4:00. Making this plan takes ${S.SORT_COST} minutes. Opening a file takes 1.`, ...(s.lost ? [`**${s.lost} minutes are gone already.** This morning's trouble took them.`] : [])]),
      h('dl', { class: 'tray-key' }, ...(Object.keys(TRAYS) as Tray[]).flatMap((t) => [h('dt', {}, TRAYS[t].label), h('dd', {}, TRAYS[t].note)])),
      h('ul', { class: 'jobs' }, ...today().map(row)),
      h('p', { role: 'status' }, ...rich(`**${ready ? 'Your plan' : 'So far'}: about ${S.planned(s)} of your ${S.length(s)} minutes.**${!ready ? '' : S.planned(s) > S.length(s) - 20 ? " That's tight, because people will interrupt you." : ' Use the rest to read and check. People will interrupt you too.'}`)),
      button('Start the afternoon', () => go(S.finishSort(s)), 'go', { disabled: !ready }),
      !ready && h('p', { class: 'quiet' }, `${S.remaining(s).filter((id) => s.jobs[id].tray === null).length} still to choose.`),
    ], [shelf()]);
  }

  function desk(): HTMLElement {
    const todo = S.remaining(s);
    const done = today().filter((id) => s.jobs[id].out !== null);
    const stuck = todo.length > 0 && S.outOfTime(s);
    return withSide([
      title(todo.length ? (stuck ? "You're out of time" : done.length ? 'What next?' : 'Pick a task to start with') : `All ${NUMBERS[today().length]} tasks are done`),
      !done.length && h('p', { class: 'lead' }, 'Any order is fine, but some things can\'t wait until 4:00.'),
      todo.length > 0 && !stuck && h('ul', { class: 'jobs' }, ...todo.map((id) => {
        const tight = !S.fits(s, S.quickest(s, id));
        return h('li', {}, h('button', { type: 'button', class: 'job-row', disabled: tight, onclick: () => go(S.startJob(s, id)) },
          h('strong', {}, d.jobs[id].title), h('span', {}, `${TRAYS[s.jobs[id].tray!].label}${s.jobs[id].reply ? ', draft waiting' : s.jobs[id].tray === 'keep' ? `, about ${d.jobs[id].byHand} min` : ''}${tight ? '. No time left for this one' : ''}`)));
      })),
      stuck && h('p', {}, `It's nearly 4:00 and ${todo.length === 1 ? 'one task is' : `${todo.length} tasks are`} not done: ${todo.map((id) => d.jobs[id].title).join('; ')}.`),
      done.length > 0 && h('section', { class: 'done' }, h('h2', {}, 'Done'), h('ul', {}, ...done.map((id) => h('li', {}, h('strong', {}, d.jobs[id].title), h('span', {}, sentLabel(id)))))),
      todo.length === 0
        ? h('div', {}, h('p', {}, `It's ${S.clock(s)}, and nothing on your screen tells you whether any of it was right.`), button(S.isWeek(s) ? 'Go home' : 'See what happens next', () => go(S.closeUp(s)), 'go'))
        : stuck ? button(S.isWeek(s) ? 'Go home' : 'Close up, and see what happens', () => go(S.closeUp(s)), 'go')
          : leaving ? h('p', { class: 'sure leave' }, `Leave ${todo.length === 1 ? 'one task' : `${NUMBERS[todo.length]} tasks`} undone?`, button('Yes, close up', () => go(S.closeUp(s)), 'link'), button('No', () => { leaving = false; draw(false); }, 'link'))
            : button('Close up and leave the rest', () => { leaving = true; draw(false); root.querySelector<HTMLElement>('.leave button')?.focus(); }, 'link'),
    ], [shelf()]);
  }
  function sentLabel(id: JobId): string {
    const o = s.jobs[id].out;
    return o ? d.sent[`${id}.${o}`] : 'Not done';
  }

  function job(): HTMLElement {
    const id = s.current!;
    const j = s.jobs[id];
    const J = d.jobs[id];
    const files = S.filesFor(s, id);
    const body: Child[] = [
      s.replaying ? h('p', { class: 'tag' }, S.isWeek(s) ? `From ${S.planFor(s, id).day}, with an afternoon to itself. Everything else stays as you left it.` : `Again, as your first task on ${d.day}. Everything else stays as you left it.`) : button('Back to the desk', () => go({ ...s, phase: 'desk', current: null }), 'link'),
      s.replaying && (S.isWeek(s) || undo) && button('Leave it as it was', () => go(S.isWeek(s) ? S.leaveIt(s) : undo!), 'link'),
      title(J.title), h('p', { class: 'lead' }, ...rich(J.brief)),
    ];
    const stuck = j.mode === 'hand' && S.options(s, id).every((o) => !S.fits(s, o.minutes));
    if (stuck && S.fits(s, S.askCost(s, id))) body.push(h('p', {}, ...rich(`**There isn't enough time left to do this by hand.** Polly can draft it in ${S.askCost(s, id)} minutes.`)), button('Use Polly', () => go(S.setMode(s, id, 'ai')), 'go'));
    else if (j.mode === 'hand') body.push(h('p', {}, ...rich("**You're doing this one yourself.** The minutes are next to each choice.")), ...decide(id), button('Use Polly after all', () => go(S.setMode(s, id, 'ai')), 'link'));
    else if (j.reply === null) body.push(...compose(id, files));
    else {
      const useless = j.reply === NOTHING;
      body.push(h('div', { class: 'chat' },
        h('div', { class: 'you' }, h('p', { class: 'who' }, 'You ask Polly'), j.attached.length > 0 && h('p', { class: 'chips' }, ...j.attached.map((f) => h('span', { class: 'chip' }, fileTitle(f)))), h('p', {}, J.asks.find((a) => a.id === j.ask)!.text)),
        h('div', { class: 'it' }, h('p', { class: 'who' }, badge(), 'Polly answers'), ...renderMd(replyText(j.reply)))));
      if (!useless) body.push(...decide(id));
      body.push(h('div', { class: 'row' },
        button('Ask Polly something else', () => { choosing = true; go(S.askAgain(s, id)); }, useless ? 'go' : 'plain', { disabled: !S.fits(s, S.NEXT_ASK) }),
        button('Do it yourself instead', () => go(S.setMode(s, id, 'hand')), 'plain')));
    }
    if (s.replaying && S.options(s, id).every((o) => !S.fits(s, o.minutes)) && !S.fits(s, S.askCost(s, id))) body.push(h('p', {}, S.isWeek(s) ? 'The afternoon is used up.' : `There's no time left for it on this ${d.day}.`), button(S.isWeek(s) ? 'Leave it as it was' : 'Leave it, and see what happens', () => go(S.isWeek(s) ? S.leaveIt(s) : S.closeUp(s)), 'go'));
    return withSide(body, [h('section', { class: 'shelf' }, h('h2', {}, 'In the folder'), h('div', { class: 'files' }, ...files.filter((f) => !shelfNow().includes(f)).map(fileButton))), shelf()]);
  }

  function compose(id: JobId, files: FileId[]): Child[] {
    const j = s.jobs[id];
    const cost = S.askTotal(s, id);
    const send = button(j.asks ? 'Ask again' : j.tray === 'hand' && !choosing ? 'Get Polly\'s draft' : 'Ask Polly', () => { go(S.ask(s, id), false); root.querySelector('.chat')?.scrollIntoView({ block: 'start' }); }, 'go', { disabled: !S.fits(s, cost) }, ' ', mins(cost));
    const self = button('Do it yourself instead', () => go(S.setMode(s, id, 'hand')), 'link');
    if (j.tray === 'hand' && !choosing && !j.asks) {
      return [h('div', { class: 'handover' }, h('p', {}, h('strong', {}, 'Polly sees: '), j.attached.map(fileTitle).join(', ')), h('p', {}, h('strong', {}, 'You ask: '), J_ask(id)), h('p', { class: 'quiet' }, 'This is the quick version. You can change what Polly sees and what you ask.')),
        h('div', { class: 'row' }, send, button('Ask Polly something else', () => { choosing = true; draw(false); }, 'plain')), self];
    }
    return [
      h('fieldset', {}, h('legend', {}, 'What does Polly get to see?'),
        h('p', { class: 'quiet' }, j.attached.length ? 'Polly sees only what you tick. Tick what the task needs, and no more.' : 'Nothing ticked: Polly gets only your question.'), shelfNow().includes('airule') && Boolean(d.sees) && h('p', { class: 'quiet' }, ...rich(d.sees!)),
        ...files.map((f) => h('div', { class: 'pick' }, h('label', {}, h('input', { type: 'checkbox', checked: j.attached.includes(f), onchange: () => { choosing = true; go(S.toggleFile(s, id, f)); refocus(`[data-pick="${f}"]`); }, 'data-pick': f }), h('span', {}, fileTitle(f), Boolean(d.files[f].prep) && !s.opened.includes(f) && h('span', { class: 'quiet' }, `, ${minutes(d.files[f].prep!)} ${d.files[f].prepWord ?? 'to make'}`))), button(d.files[f].prepWord === 'to hear' ? 'Listen' : 'Read', () => view(f), 'link', { 'aria-label': `${d.files[f].prepWord === 'to hear' ? 'Listen to' : 'Read'} ${fileTitle(f)}` })))),
      h('fieldset', {}, h('legend', {}, 'What do you ask?'),
        ...(today().indexOf(id) % 2 ? [...d.jobs[id].asks].reverse() : d.jobs[id].asks).map((a) => h('label', { class: 'pick' }, h('input', { type: 'radio', name: 'ask', checked: j.ask === a.id, onchange: () => { choosing = true; go(S.setAsk(s, id, a.id)); refocus(`[data-ask="${a.id}"]`); }, 'data-ask': a.id }), h('span', {}, a.text)))),
      h('div', { class: 'row' }, send, self),
    ];
  }
  const J_ask = (id: JobId): string => d.jobs[id].asks.find((a) => a.id === s.jobs[id].ask)!.text;
  const refocus = (q: string): void => root.querySelector<HTMLElement>(q)?.focus({ preventScroll: true });

  function decide(id: JobId): Child[] {
    const j = s.jobs[id];
    const hand = j.mode === 'hand';
    const buttons = S.options(s, id).map((o) => {
      const fits = S.fits(s, o.minutes);
      const b = button(o.label, () => go(S.send(s, id, o.id)), 'option', {}, fits ? mins(o.minutes) : h('span', { class: 'mins' }, `${o.minutes} min, not enough time`));
      b.dataset.fits = String(fits);
      return b;
    });
    const hint = h('p', { class: 'quiet' }, 'First say what you think of the answer.');
    const gate = (): void => { const ok = S.canSend(s, id); hint.hidden = ok; for (const b of buttons) b.disabled = b.dataset.fits === 'false' || !ok; };
    gate();
    return [
      hand ? s.finished === 0 && !s.replaying && bullets(['**Read the files.** Each takes 1 minute to open.']) : h('fieldset', { class: 'judge' },
        h('legend', {}, "What do you think of Polly's answer?"),
        h('p', { class: 'quiet' }, 'Judge it as it stands, with everything you know: could it go out like this? If Polly leaves something open, it can\'t go out yet.'),
        s.finished === 0 && !s.replaying && bullets(["**Compare** it with your files. Each takes 1 minute to open.", "**Think** about what Polly couldn't know."]),
        ...(Object.keys(PICKS) as Pick[]).map((p) => h('label', { class: 'pick' }, h('input', { type: 'radio', name: 'judge', value: p, checked: j.check === p, onchange: () => { s = S.setCheck(s, id, p); save(s); gate(); } }), h('span', {}, h('strong', {}, PICKS[p].label), h('span', { class: 'quiet' }, `: ${PICKS[p].hint}`))))),
      h('div', { class: 'options' }, h('h2', {}, hand ? 'What do you do?' : 'What do you do with it?'), S.canUnlock(s, id) && h('p', {}, ...rich('**There may be more choices.** Look at the files you haven\'t opened, on the shelf too.')), hint, ...buttons),
    ];
  }

  function call(): HTMLElement {
    const c = S.planOf(s).calls[s.calls - 1];
    return h('main', { class: 'page' }, title(`Interrupted: ${c.minutes} minutes gone`), h('p', { class: 'lead' }, c.text), button('Back to the desk', () => go({ ...s, phase: 'desk' }), 'go'));
  }

  const VERDICTS: Record<Verdict, string> = { good: 'Went well', mixed: 'Mixed', bad: 'Went wrong' };
  const tag = (v: Verdict): HTMLElement => h('span', { class: `verdict ${v}` }, VERDICTS[v]);
  const isNew = (e: WeekEvent): boolean => s.replays > 0 && s.before.length > 0 && (!S.isWeek(s) || e.job === s.fixed[s.fixed.length - 1]) && !s.before.includes(`${e.job}: ${e.title}: ${e.text}`);
  function eventCard(e: WeekEvent, quoted: Set<JobId>, more: Child = null): HTMLElement {
    const said = quoted.has(e.job) ? null : S.judged(s, e.job);
    if (said) quoted.add(e.job);
    const changed = isNew(e);
    return h('article', { class: `event${e.trouble ? ' trouble' : ''}` },
      h('p', { class: 'tags' }, tag(verdictOf(e)), changed && h('span', { class: 'tag' }, S.isWeek(s) ? 'New since you did it again' : 'Changed by your replay')),
      h('h3', {}, e.title), h('p', {}, h('strong', {}, e.why)), h('p', {}, e.text),
      said && h('p', { class: 'wrote' }, ...checkLine(said)),
      e.trouble && h('p', { class: 'clue' }, h('strong', {}, 'What you missed: '), e.clue!), more);
  }

  /** What they said about Polly's answer, and what it was. */
  const checkLine = (c: NonNullable<ReturnType<typeof S.judged>>): (Node | string)[] =>
    rich(`You said about Polly's answer: **${PICKS[c.pick].label}.** ${c.right ? 'You were right about that.' : `It was: **${PICKS[c.truth.is].label}.**`} ${c.truth.note}`);

  function weekView(): HTMLElement {
    const events = week(s);
    const quoted = new Set<JobId>();
    const days = busyDays(s);
    const step = Math.min(s.step, days.length - 1);
    const last = step === days.length - 1;
    const list = (cls: string): HTMLButtonElement => button('See the whole afternoon', () => go({ ...s, phase: 'review' }), cls);
    if (s.replays > 0 && s.step === 0) {
      // After a replay, only what it changed. The rest has been read before.
      const news = events.filter(isNew);
      return h('main', { class: 'page week' },
        title(news.length ? 'What changed' : 'Nothing changed'),
        news.length ? h('section', { class: 'day' }, ...news.map((e) => h('div', {}, h('p', { class: 'who' }, e.day), eventCard(e, quoted)))) : h('p', {}, 'The days after went the same way as before.'),
        h('div', { class: 'row' }, list('go'), button('Read all the days again', () => { s = { ...s, step: days.length }; save(s); draw(true); }, 'link')));
    }
    return h('main', { class: 'page week' },
      title(d.after),
      ...(s.step >= days.length ? days : [days[step]]).map((d) => h('section', { class: 'day' }, h('h2', {}, d), ...events.filter((e) => e.day === d).map((e) => eventCard(e, quoted)))),
      h('div', { class: 'row' }, last ? list('go') : button(`Go to ${days[step + 1]}`, () => { s = { ...s, step: step + 1 }; save(s); draw(true); }, 'go')));
  }

  function review(): HTMLElement {
    const all = d.jobIds.map((id) => cameBack(s, id).verdict);
    const count = (v: Verdict): number => all.filter((x) => x === v).length;
    const tally = (['good', 'mixed', 'bad'] as Verdict[]).filter(count).map((v) => `${count(v)} ${VERDICTS[v].toLowerCase()}`).join(', ');
    const spare = S.left(s);
    const checks = d.jobIds.map((id) => S.judged(s, id)).filter((c) => c !== null);
    return h('main', { class: 'page wide' },
      title('How your afternoon went'),
      h('p', { class: 'lead' }, ...rich(`**${tally}.**${checks.length ? ` You judged ${checks.filter((c) => c.right).length} of ${checks.length} of Polly's answers right.` : ''} Do any of them again, differently, and see what changes.`)),
      reviewList(),
      h('p', {}, ...rich(S.remaining(s).length ? `You closed up at ${S.clock(s)} with tasks left over.` : spare >= 20 && count('bad') > 0 ? `**You were done at ${S.clock(s)}, with ${spare} minutes to spare.** That was time to read and check more.` : `You were done at ${S.clock(s)}.`)),
      button('Now try it on your own work', () => go({ ...s, phase: 'own' }), 'go'));
  }
  /** Whether Polly got the right things, in one line. */
  function handing(id: JobId): string {
    const j = s.jobs[id];
    if (j.pasted) return 'Not good. Polly saw something it must not see.';
    const well = handedWell(s, id);
    if (j.via) return 'You settled this one while you did another.';
    if (well === null) return j.out === null ? 'Nobody did it.' : "You did it yourself. It wasn't one of the short ones, so it doesn't count either way.";
    if (well) return j.mode === 'hand' ? 'Good. It was short enough to do yourself.' : 'Good. Polly had what it needed.';
    const never = lacked(s, id);
    return never.length ? `Not good. Polly never saw: ${never.join(', ')}.` : `Not good. Polly also got what the task didn't need: ${spare(s, id).map(fileTitle).join(', ')}.`;
  }
  function reviewList(): HTMLElement {
    return h('ul', { class: 'review' }, ...d.jobIds.map((id) => {
        const said = S.judged(s, id);
        const c = cameBack(s, id);
        return h('li', { class: c.trouble ? 'trouble' : '' },
          h('h2', {}, d.jobs[id].title),
          h('dl', {},
            h('dt', {}, 'Who did it'), h('dd', {}, S.doneBy(s, id)),
            said && h('dt', {}, 'Your check'), said && h('dd', {}, ...rich(`**${PICKS[said.pick].label}.** ${said.right ? 'Right.' : `It was: **${PICKS[said.truth.is].label}.**`} ${said.truth.note}`)),
            S.isWeek(s) && h('dt', {}, 'Handing over'), S.isWeek(s) && h('dd', {}, handing(id)),
            h('dt', {}, 'What you did'), h('dd', {}, sentLabel(id)),
            h('dt', {}, 'Result'), h('dd', { class: 'came' }, tag(c.verdict), ' ', c.text)),
          // In a real week there is no going back, and a certificate closes a learning week.
          s.mode !== 'live' && !s.cert && button('Do this one again', () => again(id), 'plain', { 'aria-label': `Do this one again: ${d.jobs[id].title}` }));
      }));
  }

  function own(): HTMLElement {
    const out = h('pre', { class: 'request' });
    const status = h('span', { role: 'status', class: 'quiet' });
    const paint = (): void => { out.textContent = ownRequest(s.own); };
    const field = (k: keyof S.State['own'], label: string, hint: string): HTMLElement => {
      const input = h('textarea', { id: `own-${k}`, rows: '2', placeholder: hint, oninput: (e) => { s = { ...s, own: { ...s.own, [k]: (e.target as HTMLTextAreaElement).value } }; save(s); paint(); } });
      input.value = s.own[k];
      return h('div', { class: 'field' }, h('label', { for: `own-${k}` }, label), input);
    };
    paint();
    return h('main', { class: 'page' },
      title('One thing from your own week'),
      h('p', { class: 'lead' }, 'Pick a small task you expect to do in the next few days.'),
      field('task', 'I need', 'a summary of the Tuesday meeting'), field('reader', "It's for", 'the people who missed it'),
      field('tell', "The AI can't know this unless I say so", 'what we agreed about the budget last month'),
      field('check', "Before it goes out, I'll check", 'names and dates, against my own notes'),
      field('hold', "I won't type in", "anyone's health or pay"),
      h('h2', {}, 'A request to take with you'), out,
      h('div', { class: 'row' }, button('Copy the request', () => { void copy(out).then((ok) => { status.textContent = ok ? `Copied.${out.textContent.includes('[') ? ' Fill in the parts in [brackets].' : ''}` : 'Press Ctrl or Cmd and C to copy it.'; }); }, 'go'), status),
      h('p', { class: 'quiet' }, 'Paste it into an AI that your workplace allows. The last two boxes are reminders for you, so they aren\'t copied.'),
      h('div', { class: 'row' }, button('Back to your results', () => go({ ...s, phase: S.isWeek(s) ? 'score' : 'review' }), 'plain'), button('Try another desk', () => fresh(s.desk, s.own), 'plain')));
  }
  async function copy(el: HTMLElement): Promise<boolean> {
    try { await navigator.clipboard.writeText(el.textContent ?? ''); return true; } catch {
      const r = document.createRange(); r.selectNodeContents(el); const g = getSelection(); g?.removeAllRanges(); g?.addRange(r);
      return false;
    }
  }

  const pages = weekPages({
    s: () => s, d: () => d, session, go, redraw: () => draw(false), again, button, title, bullets, eventCard, sentLabel, reviewList, openCertificates,
    checkLine: (id) => { const said = S.judged(s, id); return said && checkLine(said); },
    closeCertificates: () => { certs = null; draw(true); },
    signIn: () => { signInBox.dataset.taken = 'yes'; return signInBox; },
  });
  const { mode, evening, morning, after, score } = pages;
  const screens: Record<S.Phase, () => HTMLElement> = { start, example, mode, sort, desk, job, call, week: weekView, review, evening, morning, after, score, own };
  function draw(focus: boolean): void {
    const y = window.scrollY;
    delete signInBox.dataset.taken;
    const main = certs ? pages.certificates(certs === 'list' ? null : certs) : pages.locked() ? pages.lockedPage() : screens[s.phase]();
    root.replaceChildren(header(), ...(about ? [about === 'polly' ? aboutPolly() : aboutBox()] : []), main, footer());
    if (focus) { window.scrollTo(0, 0); root.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true }); } else window.scrollTo(0, y);
  }
  draw(false);
  return { attach: (a) => { a.mount(signInBox); session.attach(a); }, failed: () => session.failed() };
}
