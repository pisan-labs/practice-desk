# Practice Desk

An afternoon or a whole week at somebody else's desk, with a pile of work and an AI assistant
called Polly. You decide what to hand over, what to check and what to do yourself. Then you see
what happens in the days after, and it depends on what you did.

Eighteen desks, in three groups on the start page. Each has a whole week. This is what the first day teaches,
and for the last six the whole week:

- **Office coordinator:** six jobs at a community center. It can only use what you
  give it, and you have to know what to give.
- **Accounts payable clerk:** five jobs on the first day, twenty-one in the week. It types
  in fourteen scans without a mistake. It can't know what was already paid. Later in the week:
  three papers that don't agree, a number nobody has yet, and a letter that is real this time.
- **HR assistant:** five jobs, one of them a note under the door. What must not be
  typed in, which rule is current, and who decides.
- **Customer support rep:** five jobs in a shared inbox. A pattern across nine polite
  messages, a reply in a language you can't read, "am I talking to a person?", and
  one message to 340 people.
- **Medical office receptionist:** five jobs at the front desk. Something urgent in a
  polite message, words the phone misheard, what may be said in public, and who else
  needs the news.
- **College instructor:** five jobs before class. Marks need your guide and your
  reading, no tool can say who wrote a paper, and it pays to try your own homework on
  the assistant first.
- **Payroll clerk:** five jobs before the pay file leaves. A right answer to the wrong
  question, a yearly number to look up at its source, and an estimate that isn't a record.
- **Insurance claims processor:** five jobs. A date that doesn't fit the sentence next to
  it, a file to read from both sides, a warning that belongs on top, plain words that
  promise too much, and a no that needs a second look.
- **Order entry and inventory clerk:** five jobs before the truck leaves. Five of what, why
  a number is off, and what a spreadsheet does to an answer that was right.
- **Paralegal:** five jobs. Quotes need their source, a black box hides nothing, some mail
  mustn't be read or pasted, and some questions are for the lawyer.
- **Property manager:** five jobs. Three prices for three different jobs, the other side of
  a complaint, your city's rule and not the general one, and one line in a long letter.
- **Sales rep:** five jobs. A maybe isn't a yes, a stronger sentence is a bigger promise,
  and a hard talk can be rehearsed.
- **Medical biller:** twenty-one jobs. Bill what happened, and not what gets paid. Only the doctor
  can change what the chart says.
- **Loan processor:** twenty-one jobs at a credit union. Every number needs a page behind it, and
  Polly fills a gap so smoothly that nobody sees it.
- **Truck dispatcher:** twenty-one jobs for eleven trucks in December. A plan is only as new as what
  it was made from, and the driver has the last word on safety.
- **School secretary:** twenty-one jobs in the front office of an elementary school. Who is asking,
  and what may they have? The same sentence is right for a mother and wrong for a stranger.
- **City permit clerk:** twenty-one jobs at a building department. The same answer for everybody,
  by this city's rules, and anybody may read it.
- **Marketing assistant:** twenty-one jobs at a small maker of bags. Polly's first idea is
  everybody's first idea, and a number that went up says nothing about why.

Live at https://practice-desk.hintwise.org. The reasoning is in the design document
"AI at work simulator: design".

Each desk opens with who you are, what is due by 4:00, and what Polly is good and bad
at. A small example shows the pattern (you ask, Polly answers, you check). Afterwards
every result says whether it went well, was mixed or went wrong, and why.

What you type about your own work stays in your browser. Your place is kept if you reload.
"Start over" clears it.

## A whole week

Every desk has one. `docs/weeks.md` says what each one teaches and how a week is written.

- **Two modes.** In a *learning week* people go back and fix any task. In a *real week* they
  live with what they did, and the score card lists it.
- **Five working days in a row,** starting on the day the job already had.
- **The first day is open to everybody.** From the second on the player is signed in with HintWise's
  shared sign-in (Google or an emailed code). The week is saved and goes on in any browser.
- **What goes wrong comes back** on a later day, and takes ten minutes of that afternoon,
  thirty at the most.
- **The score** (`src/core/score.ts`): half is how the tasks went, 15 points are for what Polly was
  given, and 35 for how well the answers were judged. Skilled starts at 65. Expert starts
  at 90, with three in four of Polly's answers judged right, and only in a real week.
- **The certificate** is drawn from what the account keeps, as a PDF or a picture. There is one
  for every finished week, with the date of the database. It names the mode, and says that it is
  practice and not a professional qualification.
- **How far to trust it:** the scores are worked out in the player's browser, and nobody checks
  who played. Somebody who knows how can store any score. Don't use it as proof of anything.

Each day of a week is one entry in `plan`: the clerk's in `src/core/desks/clerk-week.ts`, the others'
made by `src/core/later.ts` from the data in `src/core/weeks/`. The newest jobs are data from the
first day on.

## Online

A static page on Netlify. The sign-in, the weeks and the certificates are in HintWise's shared
Supabase project, schema `app_practice_desk`. Its public address and key are in `netlify.toml`.

- **Database:** `supabase/migrations/0001_init.sql`, the same bytes as in claude-built-apps
  under `practice-desk/`, where "Supabase admin" applies it. People reach only their own rows.
  "Delete my account" removes them with the account.
- **Without the two `VITE_SUPABASE_` values** the page works, and the week ends after Monday.
- **One file to try out:** `npm run single` makes `dist-single/practice-desk.html`. It opens from
  disk and only pretends to sign people in.
- **Site:** `practice-jobs-with-ai` in Netlify, which builds `main` with the
  settings in `netlify.toml`. Its own `netlify.app` address moves to the official one.
- **Address:** set with "Attach custom domain" in claude-built-apps.
- **Deploys:** a push to `main` deploys, unless only documents or tests changed.
  Each one costs credits, so keep deploy previews and branch deploys off.
- **Visits** are counted without cookies by the shared `hw-events.js`. Register the
  address once: Supabase admin in claude-built-apps, `analytics-register
  practice-desk https://practice-desk.hintwise.org`.

## What is real and what is a guess

- **Recorded:** the assistant's replies. Each is word for word what a current
  Claude model wrote, one try for each combination of request and files that
  matters: 29 on 26 December 2026 (coordinator), 46 on 29 December (clerk and HR) and
  74 on 31 December (support, medical office, instructor and two for HR), and 116 on
  1 January 2027 (payroll, claims, orders, paralegal, property and sales), and 57 the same day for
  the clerk's Tuesday to Friday. Those 57 came from helpers that each answered 7 or 8 unrelated
  requests in one sitting. The later days of the other weeks came the same way, with about 25
  requests from several jobs in one sitting, and no variant of the same task next to another where that
  could be helped. So did all 418 replies for the six jobs
  of 2 January 2027 (biller, loans, dispatch, school, permits, marketing). Polly sometimes guesses "he"
  or "she" from a name there, and that stays as
  it was written. The date on the Sorrel Bakery bill was changed afterwards, in the scan and in the
  8 replies that list it (October 6 became October 2). `recordings/`
  holds each prompt with its reply, and a test compares them with what the page shows.
  Seventeen of the last 116 replaced a first recording, because a file had changed. The model reworded
  two of the HR replies
  (`list.who|full`, `short.top|apps`) before it finished, to take out pronouns it had
  guessed from names. Three Spanish replies with the staff list attached
  (`span.*|lucia*+team`) and two for Theo (`leave.*|email+new`) lost a line about nothing
  having been sent, which was meant for the program they ran in. Each file says so.
- **No planted errors.** All eight readings of the scans came back right, smudge and
  handwritten correction included, so the clerk's afternoon is about what the
  assistant wasn't given and what the person does with a right answer.
- **Put there on purpose:** two words that the phone misheard in the voicemail list
  (medical office), and a hidden white line in a customer's email that speaks to the
  assistant (support), and three names under the paralegal's black boxes. All are in what
  the assistant was given, not in its replies.
- **Edited after recording:** "my son" was added to Sam's email, because one reply
  assumed it. Two Marl Hill lines were added to the clerk's list of paid bills, to
  match the produce account. The staff list has a new title.
- **Reused:** a file that has nothing to do with the job (the building map
  attached to Sam's refund, say) doesn't change the reply. A typed request for
  Jo's cover with her note attached uses the reply to the note. The full staff list
  with the copy attached uses the reply to the full list.
- **Drawn:** the fourteen scans in `src/img`, made by a script and aged to look
  scanned. The model was shown the same pictures, larger. Also the picture of each job,
  Polly, and `public/shared-link.png`, drawn in code for this page.
- **Polly** is a made-up parrot ("Polly wants a cracker"), called Paulie until January 2027. Some files
  say "the assistant", because the model was
  given them that way.
- **Written by hand:** people, companies, the short example at each desk, the
  one-line answer when nothing is attached, and everything that happens in the days
  after.
- **Guessed:** how long each job takes by hand. No source was found for any of
  these. Nobody who does any of these jobs has read the scenarios.
- **Checked against public sources.** Coordinator: constant interruptions, double
  bookings as a worry, step-free access going unasked, and private health news
  leaking through a routine message. Clerk: typing in invoices as daily work, batch
  totals, the same invoice under a slightly different number, not paying from
  statements, and calling a known number before changing bank details. HR: training
  records, first sorting of applications, outdated handbooks, and complaints handled
  promptly by the right person. Support: reporting a product hazard without waiting
  for proof, hidden instructions in emails, and laws on saying that a customer is
  talking to an AI. Medical office: receptionists spotting urgent messages, mix-ups
  between Celebrex and Celexa, a dentist fined over review replies, what family may
  be told, and transcription that invents words. Instructor: AI detectors wrong about
  people writing in a second language, a university switching its detector off, AI
  marking short answers more kindly than people do, and trying an assignment in an AI
  tool first. Payroll: overtime week by week, the bank holiday of 11 November 2026, the
  Social Security limits, estimates for a missing timesheet, and missed deductions taken
  twice. Claims: leading questions tilting an answer, summaries dropping limits, and plain
  words changing what a contract says. Orders: units of measure as a source of wrong orders,
  spreadsheets dropping leading zeros and making dates, text counting as more than any
  number, and latex allergy. Paralegal: names read from under black boxes in a court filing
  (2019), telling the sender about mail sent by mistake, only lawyers giving advice, and
  Rules 5, 6 and 12 on counting days. Property: fair housing rules for ads, and cities that
  ask for more notice than their state. Biller: codes, bundled services, filing limits, appeals, what an
  insurer may see of a chart and when a copay may be waived. Loans: how monthly income is worked out,
  gift letters, credit decisions and their reasons, and the days before a closing. Dispatch: hours of
  service, axle limits, low bridges, chains, waiting time and temperature claims. School: who may see
  a child's records, what may be given out about a child, school entry without papers, head lice and
  medicine at school. Permits: fences, permits and their dates, public records and what is covered in
  them, notices and hearings. Marketing: paid posts, alt text, rights in photos, tests of two versions
  and what a recall notice needs. Sales: taking interest for a yes, claims needing
  proof, and models knowing little about small companies.
- **Real:** the articles in the instructor's reading lists were looked up and exist. So are
  the Social Security limits for 2026 and 2027, from ssa.gov.
- **Not found in any source:** what the dispatcher's loads pay and how far apart the towns are by truck,
  whether the biller's prices are usual, how the German lines in the marketing week sound to a German,
  how fast schools send records in most states, that claims offices check every no first, and how often a
  property manager gets a letter written by AI. These are our own sense of it.
- **Only true here:** the refund rule, the leave policy, the account codes, the
  kettle, the marking guide, the college's honesty rule, what the
  insurer pays, the city's 90 days, the law firm's house rules and the rules about AI.
- **Empty on purpose:** the story slots. They wait for people who do the job, and the
  page doesn't show them until then.

Before anything that Polly wrote can go out, the learner says what they think of it: wrong
fact, something missing, it's a guess, says too much, or looks fine. The same five at every
desk (`PICKS` in `src/core/checks.ts`). `src/data/checks/` holds the answer for every recorded
reply, with one line on what exactly was the matter. A model suggested them on 1 January 2027,
desk by desk, from the files and from what happens afterwards. Nobody who does these jobs has
read them. Close calls have a second right answer (`also`). About 6 in 10 replies are fine,
mostly those with the right files attached. Work done by hand isn't asked about.

## Work on it

Node 22.18 or later.

    npm ci
    npm run dev         # local server
    npm run check       # lint, the tests, types and the build: before every commit
    npm run single      # writes dist/practice-desk.html, one file that opens from disk

`src/core/` is the scenarios and their rules, with no page code. `desks/` holds one
file for each desk: its jobs, files, choices, which recording is shown and what
comes back. `desks/index.ts` has the cards and the three groups of the start page. Each job is a pack (`packs/`)
that is loaded when somebody sits down at it, so the first visit downloads about 130 KB and not all
the replies. `types.ts` says what a desk is made of, `state.ts` is the clock and the
moves, `week.ts` collects the days after. `src/ui/` draws it. No runtime
dependencies. To add a desk, write its file and its pack, add it to `desks/index.ts`, record
its replies and draw its picture: the tests list what is missing.

The pictures are SVG files in `src/img/jobs`, 160 by 120, in the `--pic-` colors of
`src/ui/styles.css`, so they follow the light and dark switch. `src/ui/pictures.ts` has
their descriptions.

To record a reply again, give a model the prompt in the matching file in
`recordings/`, replace the reply there and in `src/data/replies/` (later days:
`src/data/week-replies/`, by `scripts/take-in.ts`), and read
the desk's file: it quotes some replies.

When updating packages, use versions at least two weeks old
(`npm install --package-lock-only --before=YYYY-MM-DD` in an empty folder). A
newer one broke the first Netlify build of another app.

## Tested

- Automated tests, including 1,000 random afternoons at each desk that all end by
  4:00 with a complete set of days after, and that between them reach every choice, and
  1,500 random presses on the drawn page at each desk.
- A different model than the one that wrote it played the first six desks as somebody who skims
  (31 December, three rounds) and the newer six as a skimmer and as a careful player
  (1 January 2027, two rounds, every task again with other choices), through a text view of the page.
  That is not a person.
- After it went live on 31 December, a model played all six desks on the live site in
  Chromium: support and receptionist at 500 by 900, the other four at 1280 by 900, the
  instructor in dark mode. About 20 small faults, fixed the same day.
- Before the rewrite of 31 December, in headless Chromium with the live site's headers: each desk played
  through at 1280 by
  800 (light) and 390 by 844 (dark, touch), all handed over and all by hand at the
  newer five, and about 12,000 random presses across the six (20,600 earlier on the
  first three). No script errors, no dead ends, nothing wider than the screen.
- The six desks of January 2027, in headless Chromium: each played through at 1280 by 800
  (light) and 390 by 844 (dark, touch), every file opened, and about 9,000 random presses at
  phone width. One formula ran over the edge of a phone, and was fixed. The start page was
  looked at from 320 to 1280 wide.
- They were read once more for contradictions as well, by a model: 46 points, fixed.
- The six jobs of 2 January 2027 (biller to marketing): a different model played each week once with care
  and once without, its findings were fixed, and the writer played each again.
- The five scenarios before the six of January were read once more for contradictions, by a model and not
  by a person. The faults it found (20 in the first two, about 25 in the last three)
  were fixed.

Not tested: Safari, Firefox, a real phone, a screen reader, or a person playing it.
