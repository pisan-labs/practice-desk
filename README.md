# Practice Desk

One afternoon at somebody else's desk, with a pile of work and an AI assistant
called Paulie. You decide what to hand over, what to check and what to do yourself. Then you see
what happens in the days after, and it depends on what you did.

Six desks:

- **Office coordinator:** six jobs at a community center. It can only use what you
  give it, and you have to know what to give.
- **Accounts payable clerk:** five jobs before the payment run leaves. It types in
  fourteen scans without a mistake. It can't know what was already paid.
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

Live at https://practice-desk.hintwise.org. The reasoning is in the design document
"AI at work simulator: design".

Each desk opens with who you are, what is due by 4:00, and what Paulie is good and bad
at. A small example shows the pattern (you ask, Paulie answers, you check). Afterwards
every result says whether it went well, was mixed or went wrong, and why.

What you type stays in your browser. Your place is kept if you reload. "Start
over" clears it.

## Online

It is a static page: no server, database, keys or environment variables, so it
runs on Netlify alone, with neither Render nor Supabase.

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
  74 on 31 December (support, medical office, instructor and two for HR). `recordings/` holds each prompt with its reply, and a test compares them
  with what the page shows. The model reworded two of the HR replies
  (`list.who|full`, `short.top|apps`) before it finished, to take out pronouns it had
  guessed from names. Three Spanish replies with the staff list attached
  (`span.*|lucia*+team`) and two for Theo (`leave.*|email+new`) lost a line about nothing
  having been sent, which was meant for the program they ran in. Each file says so.
- **No planted errors.** All eight readings of the scans came back right, smudge and
  handwritten correction included, so the clerk's afternoon is about what the
  assistant wasn't given and what the person does with a right answer.
- **Put there on purpose:** two words that the phone misheard in the voicemail list
  (medical office), and a hidden white line in a customer's email that speaks to the
  assistant (support). Both are in what the assistant was given, not in its replies.
- **Edited after recording:** "my son" was added to Sam's email, because one reply
  assumed it. Two Marl Hill lines were added to the clerk's list of paid bills, to
  match the produce account. The staff list has a new title.
- **Reused:** a file that has nothing to do with the job (the building map
  attached to Sam's refund, say) doesn't change the reply. A typed request for
  Jo's cover with her note attached uses the reply to the note. The full staff list
  with the copy attached uses the reply to the full list.
- **Drawn:** the fourteen scans in `src/img`, made by a script and aged to look
  scanned. The model was shown the same pictures, larger.
- **Paulie** is a made-up name. Some files say "the assistant", because the model was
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
  tool first.
- **Real:** the articles in the instructor's reading lists were looked up and exist.
- **Only true here:** the refund rule, the leave policy, the account codes, the
  kettle, the marking guide, the college's honesty rule and the rules about AI.
- **Empty on purpose:** the story slots. They wait for people who do the job, and the
  page doesn't show them until then.

The learner types one line before each thing goes out ("what could be wrong with
this?"). Nothing reads or judges it. It is shown back next to what happened.

## Work on it

Node 22.18 or later.

    npm ci
    npm run dev         # local server
    npm run check       # lint, 218 tests, types and the build: before every commit
    npm run single      # writes dist/practice-desk.html, one file that opens from disk

`src/core/` is the scenarios and their rules, with no page code. `desks/` holds one
file for each desk: its jobs, files, choices, which recording is shown and what
comes back. `types.ts` says what a desk is made of, `state.ts` is the clock and the
moves, `week.ts` collects the days after. `src/ui/` draws it. No runtime
dependencies. To add a desk, write its file, add it to `desks/index.ts`, and record
its replies: the tests list what is missing.

To record a reply again, give a model the prompt in the matching file in
`recordings/`, replace the reply there and in `src/data/replies.json`, and read
the desk's file: it quotes some replies.

When updating packages, use versions at least two weeks old
(`npm install --package-lock-only --before=YYYY-MM-DD` in an empty folder). A
newer one broke the first Netlify build of another app.

## Tested

- 218 automated tests, including 1,000 random afternoons at each desk that all end by
  4:00 with a complete set of days after, and that between them reach every choice, and
  1,500 random presses on the drawn page at each desk.
- A different model than the one that wrote it played all six desks as somebody who skims
  (31 December, three rounds), through a text view of the page. That is not a person.
- After it went live on 31 December, a model played all six desks on the live site in
  Chromium: support and receptionist at 500 by 900, the other four at 1280 by 900, the
  instructor in dark mode. About 20 small faults, fixed the same day.
- Before the rewrite of 31 December, in headless Chromium with the live site's headers: each desk played through at 1280 by
  800 (light) and 390 by 844 (dark, touch), all handed over and all by hand at the
  newer five, and about 12,000 random presses across the six (20,600 earlier on the
  first three). No script errors, no dead ends, nothing wider than the screen.
- The five newer scenarios were read once more for contradictions, by a model and not
  by a person. The faults it found (20 in the first two, about 25 in the last three)
  were fixed.

Not tested: Safari, Firefox, a real phone, a screen reader, or a person playing it.
