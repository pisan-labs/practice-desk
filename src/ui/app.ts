import { h } from './dom';
import { drawFile } from './file';
import { renderMd } from './md';
import { DESKS, DESK_IDS } from '../core/desks';
import { TRAYS, type Desk, type DeskId, type FileId, type JobId, type Tray, type WeekEvent } from '../core/types';
import { NOTHING, replyText } from '../core/reply';
import * as S from '../core/state';
import { busyDays, cameBack, signature, week } from '../core/week';
import { ownRequest } from '../core/own';
import { load, save, wipe } from '../core/store';

type Child = Node | string | null | false;
export function mountApp(root: HTMLElement): void {
  let s: S.State = load() ?? S.newState();
  let file: FileId | null = null;
  let choosing = false;
  let about = false;
  let shownClues = new Set<string>();
  let sure = false;
  /** The desk this afternoon is played at. */
  let d: Desk = S.deskOf(s);

  const go = (next: S.State, focus = true): void => {
    const moved = next.phase !== s.phase || next.step !== s.step || next.current !== s.current;
    if (moved) { file = null; choosing = false; sure = false; }
    s = next;
    d = S.deskOf(s);
    save(s);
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
    about = false;
    draw(false);
    const el = root.querySelector<HTMLElement>('.viewer h2');
    el?.focus({ preventScroll: true });
  };
  const fileTitle = (f: FileId): string => d.files[f].title;
  const minutes = (n: number): string => (n === 1 ? '1 minute' : `${n} minutes`);
  const fileButton = (f: FileId): HTMLButtonElement => button(fileTitle(f), () => view(f), `file${file === f ? ' on' : ''}`, { 'aria-pressed': String(file === f) });

  // ---- the frame ----

  function header(): HTMLElement {
    const timed = ['sort', 'desk', 'job', 'call'].includes(s.phase);
    const u = S.used(s);
    return h('header', { class: 'top' },
      h('p', { class: 'name' }, 'Practice Desk'),
      timed && h('div', { class: `clock${S.left(s) < 30 ? ' late' : ''}` },
        h('span', { class: 'time' }, S.clock(u)),
        h('span', { class: 'bar', 'aria-hidden': 'true' }, h('span', { style: `width:${(u / S.DAY) * 100}%` })),
        h('span', { class: 'left' }, S.left(s) ? `${S.left(s)} min to 4:00` : 'closing time')),
      h('hw-theme-toggle' as 'div'));
  }
  /** Back to the start screen. What the learner wrote for themselves is kept when they only change desks. */
  function fresh(desk: DeskId, own?: S.State['own']): void {
    wipe();
    shownClues = new Set();
    go(S.newState(desk, own));
    draw(true);
  }
  function footer(): HTMLElement {
    return h('footer', {},
      button('What is real here, and what is a guess', () => { about = true; draw(false); root.querySelector<HTMLElement>('.about h2')?.focus(); }, 'link'),
      s.phase !== 'start' && (sure
        ? h('span', { class: 'sure' }, 'Lose this afternoon?', button('Yes, start over', () => { fresh(s.desk); }, 'link'), button('No', () => { sure = false; draw(false); }, 'link'))
        : button('Start over', () => { sure = true; draw(false); root.querySelector<HTMLElement>('.sure button')?.focus(); }, 'link')));
  }
  function aboutBox(): HTMLElement {
    return h('section', { class: 'about', 'aria-labelledby': 'about-h' },
      h('h2', { id: 'about-h', tabindex: '-1' }, 'What is real here, and what is a guess'),
      h('ul', {},
        h('li', {}, h('strong', {}, 'Recorded: '), "the assistant's long replies. They are word for word what a current Claude model wrote, one try for each combination of files and request: on December 26, 2026, for the office coordinator, on December 29 for the clerk and the HR assistant, and on December 31 for the other three. ", 'Two things were added afterwards, to match the rest: "my son" in Sam\'s email, and two Marl Hill lines in the clerk\'s list of paid bills.'),
        h('li', {}, h('strong', {}, 'Drawn: '), 'the fourteen scans on the clerk\'s desk. The assistant was given the same pictures, and read all of them.'),
        h('li', {}, h('strong', {}, 'Put there on purpose: '), 'the words that the clinic\'s phone misheard, and the white line in Craig\'s email. The assistant\'s own replies have no planted mistakes.'),
        h('li', {}, h('strong', {}, 'Real: '), 'the articles on the instructor\'s reading list. Each was looked up afterwards, and they all exist.'),
        h('li', {}, h('strong', {}, 'Written for this page: '), 'the people and the companies, the short example at the start, the one-line answer when you attach nothing, and everything that happens in the days after.'),
        h('li', {}, h('strong', {}, 'Guessed: '), 'how long each job takes by hand. Nobody who does any of these jobs has checked them yet. Public sources back up the kinds of mistakes, but not the minutes.'),
        h('li', {}, h('strong', {}, 'Only true here: '), 'the refund rules, the leave policy, the clinic\'s cards, the marking guide and the rules about AI. Yours will be different.'),
        h('li', {}, h('strong', {}, 'Empty: '), 'the story slots. They are waiting for people who do these jobs.'),
        h('li', {}, h('strong', {}, 'Not judged: '), 'anything you type. It stays in this browser and nothing reads it. Visits are counted, without cookies.')),
      button('Close', () => { about = false; draw(false); }, 'plain'));
  }
  function viewer(): HTMLElement | null {
    if (!file) return null;
    const f = file;
    return h('section', { class: 'viewer', 'aria-label': 'Open file' },
      h('div', { class: 'viewer-top' }, h('h2', { tabindex: '-1' }, fileTitle(f)), button('Close', () => { file = null; draw(false); }, 'link')),
      drawFile(S.fileOf(s, f)));
  }
  const shelf = (): HTMLElement => h('section', { class: 'shelf' }, h('h2', {}, d.shelfName), h('div', { class: 'files' }, ...d.shelf.map(fileButton)));
  const withSide = (main: Child[], side: Child[]): HTMLElement =>
    h('main', { class: 'desk' }, h('div', { class: 'work' }, ...main), h('aside', {}, viewer(), ...side));

  // ---- screens ----

  function start(): HTMLElement {
    return h('main', { class: 'page' },
      title('Use AI on a job that isn\'t yours yet'),
      h('p', { class: 'lead' }, 'You get one afternoon at somebody else\'s desk, with a pile of work and an AI assistant. You decide what to hand over, what to check and what to do yourself. Then you see what happens in the days after.'),
      h('div', { class: 'professions' }, ...DESK_IDS.map((id) =>
        h('button', { type: 'button', class: 'profession', onclick: () => go({ ...S.newState(id, s.own), phase: 'example' }) },
          h('strong', {}, DESKS[id].name), h('span', {}, DESKS[id].card), h('span', { class: 'go-word' }, 'Take the desk')))));
  }

  function example(): HTMLElement {
    const n = s.step;
    const x = d.example;
    return h('main', { class: 'page' },
      title('Watch one first'),
      h('p', {}, x.scene),
      h('div', { class: 'chat' },
        h('div', { class: 'you' }, h('p', { class: 'who' }, `${x.who} attaches ${x.attaches} and asks`), h('div', { class: 'paper email' }, h('p', {}, x.file)), h('p', {}, x.ask)),
        n > 0 && h('div', { class: 'it' }, h('p', { class: 'who' }, 'Assistant'), h('p', {}, h('strong', {}, x.reply)))),
      n > 1 && h('p', {}, x.check),
      n > 1 && h('p', {}, 'That is the whole pattern: choose what it gets, ask, check, decide. This time the assistant was simply right.'),
      n < 2 ? button(n === 0 ? 'See what comes back' : 'See the check', () => go({ ...s, step: n + 1 }, false), 'go') : button('Go to the desk', () => go({ ...s, phase: 'sort', step: 0 }), 'go'));
  }

  function sort(): HTMLElement {
    const row = (id: JobId): HTMLElement => {
      const j = d.jobs[id];
      return h('li', { class: 'sort-row' },
        h('div', { class: 'sort-what' }, h('h2', {}, j.title), h('p', {}, j.brief, ' ', h('span', { class: 'quiet' }, `About ${j.byHand} minutes by hand.`)), h('div', { class: 'files' }, ...j.folder.map(fileButton))),
        h('div', { class: 'trays', role: 'radiogroup', 'aria-label': `Tray for ${j.title}` },
          ...(Object.keys(TRAYS) as Tray[]).map((t) => h('label', {}, h('input', { type: 'radio', name: `tray-${id}`, checked: s.jobs[id].tray === t, onchange: () => { go(S.setTray(s, id, t)); root.querySelector<HTMLElement>(`input[name="tray-${id}"]:checked`)?.focus({ preventScroll: true }); } }), h('span', {}, TRAYS[t].label)))));
    };
    const ready = S.allSorted(s);
    return withSide([
      title(`${d.day}, 1:30 PM`),
      h('p', { class: 'lead' }, d.intro),
      h('p', {}, `Read what you like, then put each job in a tray. Opening a file takes a minute and sorting takes ${S.SORT_COST}. You can change your mind about a tray later.`),
      h('dl', { class: 'tray-key' }, ...(Object.keys(TRAYS) as Tray[]).flatMap((t) => [h('dt', {}, TRAYS[t].label), h('dd', {}, TRAYS[t].note)])),
      h('ul', { class: 'jobs' }, ...d.jobIds.map(row)),
      button('Start the afternoon', () => go(S.finishSort(s)), 'go', { disabled: !ready }),
      !ready && h('p', { class: 'quiet' }, `${S.remaining(s).filter((id) => s.jobs[id].tray === null).length} still to sort.`),
    ], [shelf()]);
  }

  function desk(): HTMLElement {
    const todo = S.remaining(s);
    const done = d.jobIds.filter((id) => s.jobs[id].out !== null);
    const stuck = todo.length > 0 && S.outOfTime(s);
    return withSide([
      title(todo.length ? (stuck ? "You're out of time" : done.length ? 'What next?' : 'Where do you start?') : 'Everything is out'),
      todo.length > 0 && !stuck && h('ul', { class: 'jobs' }, ...todo.map((id) => {
        const tight = !S.fits(s, S.quickest(s, id));
        return h('li', {}, h('button', { type: 'button', class: 'job-row', disabled: tight, onclick: () => go(S.startJob(s, id)) },
          h('strong', {}, d.jobs[id].title), h('span', {}, `${TRAYS[s.jobs[id].tray!].label}${s.jobs[id].reply ? ', draft waiting' : ''}${tight ? '. No time left for this one' : ''}`)));
      })),
      stuck && h('p', {}, `It's nearly 4:00 and ${todo.length === 1 ? 'one job is' : `${todo.length} jobs are`} still on your desk: ${todo.map((id) => d.jobs[id].title).join('; ')}.`),
      done.length > 0 && h('section', { class: 'done' }, h('h2', {}, 'Out the door'), h('ul', {}, ...done.map((id) => h('li', {}, h('strong', {}, d.jobs[id].title), h('span', {}, sentLabel(id)))))),
      todo.length === 0
        ? h('div', {}, h('p', {}, `It's ${S.clock(S.used(s))}, and nothing on your screen says whether any of it was right.`), button('Go home, and see what happens', () => go(S.closeUp(s)), 'go'))
        : button(stuck ? 'Close up, and see what happens' : 'Close up early and leave the rest', () => go(S.closeUp(s)), stuck ? 'go' : 'link'),
    ], [shelf()]);
  }
  function sentLabel(id: JobId): string {
    const o = s.jobs[id].out;
    return o ? d.sent[`${id}.${o}`] : 'Still on your desk at 4:00';
  }

  function job(): HTMLElement {
    const id = s.current!;
    const j = s.jobs[id];
    const J = d.jobs[id];
    const files = S.filesFor(s, id);
    const body: Child[] = [
      s.replaying ? h('p', { class: 'tag' }, `Replaying ${d.day}. Everything else stays as you left it.`) : button('Back to the desk', () => go({ ...s, phase: 'desk', current: null }), 'link'),
      title(J.title), h('p', { class: 'lead' }, J.brief),
    ];
    if (j.mode === 'hand') body.push(h('p', {}, `You're doing this one yourself. It takes about ${J.byHand} minutes. Everything in the files is yours to use.`), ...decide(id), button('Use the assistant after all', () => go(S.setMode(s, id, 'ai')), 'link'));
    else if (j.reply === null) body.push(...compose(id, files));
    else {
      const useless = j.reply === NOTHING;
      body.push(h('div', { class: 'chat' },
        h('div', { class: 'you' }, h('p', { class: 'who' }, 'You'), j.attached.length > 0 && h('p', { class: 'chips' }, ...j.attached.map((f) => h('span', { class: 'chip' }, fileTitle(f)))), h('p', {}, J.asks.find((a) => a.id === j.ask)!.text)),
        h('div', { class: 'it' }, h('p', { class: 'who' }, 'Assistant'), ...renderMd(replyText(j.reply)))));
      if (!useless) body.push(...decide(id));
      body.push(h('div', { class: 'row' },
        button('Change the files or the request', () => { choosing = true; go(S.askAgain(s, id)); }, useless ? 'go' : 'plain', { disabled: !S.fits(s, S.NEXT_ASK) }, ' ', mins(S.NEXT_ASK)),
        button('Do it yourself instead', () => go(S.setMode(s, id, 'hand')), 'plain')));
    }
    if (s.replaying && S.options(s, id).every((o) => !S.fits(s, o.minutes)) && !S.fits(s, S.askCost(s, id))) body.push(h('p', {}, `There's no time left for it on this ${d.day}.`), button('Leave it, and see what happens', () => go(S.closeUp(s)), 'go'));
    return withSide(body, [h('section', { class: 'shelf' }, h('h2', {}, 'In the folder'), h('div', { class: 'files' }, ...files.filter((f) => !d.shelf.includes(f)).map(fileButton))), shelf()]);
  }

  function compose(id: JobId, files: FileId[]): Child[] {
    const j = s.jobs[id];
    const cost = S.askTotal(s, id);
    const send = button(j.asks ? 'Ask again' : j.tray === 'hand' && !choosing ? 'Get the draft' : 'Ask the assistant', () => { go(S.ask(s, id), false); root.querySelector('.chat')?.scrollIntoView({ block: 'start' }); }, 'go', { disabled: !S.fits(s, cost) }, ' ', mins(cost));
    const self = button('Do it yourself instead', () => go(S.setMode(s, id, 'hand')), 'link');
    if (j.tray === 'hand' && !choosing && !j.asks) {
      return [h('div', { class: 'handover' }, h('p', {}, 'The assistant will start from ', h('strong', {}, j.attached.map(fileTitle).join(', ')), '.'), h('p', {}, 'The request: ', h('q', {}, J_ask(id)))),
        h('div', { class: 'row' }, send, button('Choose the files and the request', () => { choosing = true; draw(false); }, 'plain')), self];
    }
    return [
      h('fieldset', {}, h('legend', {}, 'What does it get to see?'),
        ...files.map((f) => h('div', { class: 'pick' }, h('label', {}, h('input', { type: 'checkbox', checked: j.attached.includes(f), onchange: () => { choosing = true; go(S.toggleFile(s, id, f)); refocus(`[data-pick="${f}"]`); }, 'data-pick': f }), h('span', {}, fileTitle(f), Boolean(d.files[f].prep) && !s.opened.includes(f) && h('span', { class: 'quiet' }, `, takes ${minutes(d.files[f].prep!)}`))), button('Read', () => view(f), 'link', { 'aria-label': `Read ${fileTitle(f)}` })))),
      h('fieldset', {}, h('legend', {}, 'What do you ask for?'),
        ...d.jobs[id].asks.map((a) => h('label', { class: 'pick' }, h('input', { type: 'radio', name: 'ask', checked: j.ask === a.id, onchange: () => { choosing = true; go(S.setAsk(s, id, a.id)); refocus(`[data-ask="${a.id}"]`); }, 'data-ask': a.id }), h('span', {}, a.text)))),
      h('div', { class: 'row' }, send, self),
    ];
  }
  const J_ask = (id: JobId): string => d.jobs[id].asks.find((a) => a.id === s.jobs[id].ask)!.text;
  const refocus = (q: string): void => root.querySelector<HTMLElement>(q)?.focus({ preventScroll: true });

  function decide(id: JobId): Child[] {
    const j = s.jobs[id];
    const buttons = S.options(s, id).map((o) => {
      const fits = S.fits(s, o.minutes);
      const b = button(o.label, () => go(S.send(s, id, o.id)), 'option', {}, fits ? mins(o.minutes) : h('span', { class: 'mins' }, `${o.minutes} min, not enough time`));
      b.dataset.fits = String(fits);
      return b;
    });
    const hint = h('p', { class: 'quiet' }, 'Write something in the box above first, or press Nothing.');
    const gate = (): void => { hint.hidden = Boolean(s.jobs[id].predict.trim()); for (const b of buttons) b.disabled = b.dataset.fits === 'false' || !s.jobs[id].predict.trim(); };
    const input = h('input', { type: 'text', id: 'predict', autocomplete: 'off', maxlength: '140', oninput: (e) => { s = S.setPredict(s, id, (e.target as HTMLInputElement).value); save(s); gate(); } });
    input.value = j.predict;
    gate();
    return [
      h('div', { class: 'predict' }, h('label', { for: 'predict' }, 'Before it goes out: what could be wrong with this?'),
        h('div', { class: 'predict-line' }, input, button('Nothing', () => { input.value = 'Nothing'; s = S.setPredict(s, id, 'Nothing'); save(s); gate(); }, 'plain')),
        h('p', { class: 'quiet' }, 'Nobody grades this. You\'ll see your own words again afterwards.')),
      h('div', { class: 'options' }, h('h2', {}, 'What goes out?'), hint, ...buttons),
    ];
  }

  function call(): HTMLElement {
    const c = d.calls[s.calls - 1];
    return h('main', { class: 'page' }, title(`${c.minutes} minutes gone`), h('p', { class: 'lead' }, c.text), button('Back to the desk', () => go({ ...s, phase: 'desk' }), 'go'));
  }

  function eventCard(e: WeekEvent, quoted: Set<JobId>): HTMLElement {
    const key = `${s.replays}|${e.job}|${e.title}`;
    const wrote = s.jobs[e.job].predict.trim();
    const quote = e.trouble && wrote && s.jobs[e.job].out !== null && !quoted.has(e.job);
    if (quote) quoted.add(e.job);
    const changed = s.replays > 0 && !s.before.includes(`${e.job}: ${e.title}: ${e.text}`);
    const open = shownClues.has(key);
    return h('article', { class: `event${e.trouble ? ' trouble' : ''}` },
      changed && h('p', { class: 'tag' }, 'Changed by your replay'),
      h('h3', {}, e.title), h('p', {}, e.text),
      quote && h('p', { class: 'wrote' }, `On ${d.day} you wrote, about what could be wrong: `, h('q', {}, wrote)),
      e.trouble && (open ? h('p', { class: 'clue' }, e.clue!) : button(`What was there to see on ${d.day}?`, () => { shownClues.add(key); draw(false); }, 'link')),
      open && e.story && h('div', { class: 'story' }, h('strong', {}, 'Empty story slot'), h('span', {}, `Here somebody who does this job will tell their own version: ${e.story}. Nobody has recorded one yet.`)));
  }

  function weekView(): HTMLElement {
    const events = week(s);
    const quoted = new Set<JobId>();
    const days = busyDays(s);
    const step = Math.min(s.step, days.length - 1);
    const last = step === days.length - 1;
    return h('main', { class: 'page week' },
      title(step === 0 ? d.after : `${d.after}, ${days[step]}`),
      ...days.slice(0, step + 1).map((d) => h('section', { class: 'day' }, h('h2', {}, d), ...events.filter((e) => e.day === d).map((e) => eventCard(e, quoted)))),
      h('div', { class: 'row' }, last ? button(`Look back at ${d.day}`, () => go({ ...s, phase: 'review' }), 'go') : button(`Go to ${days[step + 1]}`, () => { s = { ...s, step: step + 1 }; save(s); draw(false); const shown = root.querySelectorAll<HTMLElement>('.day h2'); const d = shown[shown.length - 1]; d.tabIndex = -1; d.focus({ preventScroll: true }); d.scrollIntoView({ block: 'start' }); }, 'go'),
      !last && s.replays > 0 && button(`Skip to ${d.day}'s list`, () => go({ ...s, phase: 'review', step: d.days.length - 1 }), 'link')));
  }

  function review(): HTMLElement {
    const bad = d.jobIds.filter((id) => cameBack(s, id).trouble);
    return h('main', { class: 'page wide' },
      title('What went out, and what came back'),
      h('p', { class: 'lead' }, bad.length ? `You can take any of these jobs back to ${d.day} and do it differently. The days after follow from what you change.` : 'Nothing came back. Try it another way to see what the other choices lead to.'),
      h('ul', { class: 'review' }, ...d.jobIds.map((id) => {
        const j = s.jobs[id];
        const c = cameBack(s, id);
        return h('li', { class: c.trouble ? 'trouble' : '' },
          h('h2', {}, d.jobs[id].title),
          h('dl', {},
            h('dt', {}, 'Tray'), h('dd', {}, TRAYS[j.tray!].label),
            h('dt', {}, 'You wrote'), h('dd', {}, j.predict.trim() || '(no line)'),
            h('dt', {}, 'Went out'), h('dd', {}, sentLabel(id)),
            h('dt', {}, 'Came back'), h('dd', { class: 'came' }, c.text)),
          button('Replay this job', () => { shownClues = new Set(); go(S.replay(s, id, signature(s))); }, 'plain'));
      })),
      h('p', {}, S.remaining(s).length ? 'You closed up at 4:00 with work left over.' : `On this ${d.day} you were done at ${S.clock(S.used(s))}.`),
      button('Now one thing from your own week', () => go({ ...s, phase: 'own' }), 'go'));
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
      h('p', { class: 'lead' }, 'Pick a small job you expect to do in the next few days.'),
      field('task', "I'd hand over", 'the minutes from the Tuesday meeting'), field('reader', "It's for", 'the people who missed it'),
      field('tell', "It can't know this unless I say so", 'what we agreed about the budget last month'),
      field('check', "Before it goes out, I'll check", 'names and dates'), field('against', 'against', 'my own notes'),
      field('hold', "I won't type in", "anyone's health or pay"),
      h('h2', {}, 'A request to take with you'), out,
      h('div', { class: 'row' }, button('Copy the request', () => { void copy(out).then((ok) => { status.textContent = ok ? 'Copied.' : 'Press Ctrl or Cmd and C to copy it.'; }); }, 'go'), status),
      h('p', { class: 'quiet' }, "Paste it into whatever AI your workplace allows. If it doesn't allow any, the same lines work for handing a job to a person. Your lines about checking and holding back are left out of the request, because those are yours to do."),
      h('div', { class: 'row' }, button('Back to the list', () => go({ ...s, phase: 'review' }), 'plain'), button('Try another desk', () => fresh(s.desk, s.own), 'plain')));
  }
  async function copy(el: HTMLElement): Promise<boolean> {
    try { await navigator.clipboard.writeText(el.textContent ?? ''); return true; } catch {
      const r = document.createRange(); r.selectNodeContents(el); const g = getSelection(); g?.removeAllRanges(); g?.addRange(r);
      return false;
    }
  }

  const screens: Record<S.Phase, () => HTMLElement> = { start, example, sort, desk, job, call, week: weekView, review, own };
  function draw(focus: boolean): void {
    const y = window.scrollY;
    root.replaceChildren(header(), ...(about ? [aboutBox()] : []), screens[s.phase](), footer());
    if (focus) { window.scrollTo(0, 0); root.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true }); } else window.scrollTo(0, y);
  }
  draw(false);
}
