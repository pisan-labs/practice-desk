# Practice Desk: briefing

## What it is

A simulation for people who can't see how AI would fit their job. The learner
takes an afternoon or a whole week at one of eighteen desks (accounts payable clerk, payroll clerk,
insurance claims processor, order entry and inventory clerk, medical biller, loan processor; office
coordinator, HR assistant, medical office receptionist, property manager, truck dispatcher, school secretary; customer support rep, sales
rep, paralegal, college instructor, city permit clerk, marketing assistant), decides which jobs to hand to an AI assistant, and then lives
through the days that follow. The owner's idea; the design is in the Claude Doc "AI
at work simulator: design".

## Decisions

- **Eighteen desks.** The coordinator first, then finance and HR, the owner's choice for
  a wider audience (26 and 29 December 2026). On 31 December the owner asked for three
  more; support, medical office and instructor were our picks. Each teaches something else: give it
  what it needs; a right answer can still pay a bill twice; some things stay out of
  it, and some decisions are not its to make; look across the messages, not only at
  each one; what the assistant is given may already be wrong; no tool can say who
  wrote something. On 1 January 2027 the owner asked for six more; which six was our pick:
  payroll, claims, orders, paralegal, property and sales. They add: a right answer to the
  wrong question; a leading question; what lands in the spreadsheet; what shouldn't be read
  at all; your own rule before the general one; practice as a use for AI. The same evening the owner
  asked for "6 more professions"; which six was our pick again: medical biller, loan processor, truck
  dispatcher, school secretary, city permit clerk and marketing assistant. They add: what
  happened and not what gets paid; a gap is a question; a plan is only as new as what it was made from;
  who is asking, and what they may have; the same answer for everybody; and a first idea that everybody has.
- **Three groups on the start page,** each job with one short line, so that all of them
  can be read at a glance.
- **A job is loaded when somebody opens it** (January 2027). With all the replies in one file the first
  visit cost 840 KB, and every new job would have added to it. Now it is about 130 KB.
- **A picture of each job's desk, and no people** (the owner, 1 January 2027), so that no
  job looks like it belongs to one kind of person. A picture never hints at a right answer.
- **No planted errors.** The replies are what the model really wrote. Where it was
  simply right, the scenario says so.
- **Scripted, not live.** Real replies recorded ahead of time, so everyone gets
  the same lesson and there is no key, server or cost per use.
- **The assistant is called Polly, and is a parrot** (the owner, 1 January 2027: "from Polly want
  a cracker"). It was Paulie for a day, with a badge and no face. The parrot helps the lesson: it
  sounds sure of everything. Every desk opens with
  "You are ...", what is due, and what Polly is good and bad at.
- **Written for people who skim** (the owner, 31 December): short, bullets, bold.
- **A plain verdict first.** Each result says "Went well", "Mixed" or "Went
  wrong" and why, because testers couldn't tell.
- **The check is a choice, not an open question** (the owner, 1 January 2027: "What do you think of
  Polly's answers: wrong fact, looks fine, ..."). The result says whether the choice was right, and
  what exactly was the matter.
- **A task done again starts the afternoon,** so the right answer is never too late.
- **A whole week at every desk** (the owner, 1 January 2027): the clerk first, then "Start the other
  11", and "Keep putting them online as they are finished, 2-3 at a time". Finished means that
  another model has replayed it after the fixes and that the facts of the trade are checked.
- **Each week starts on the day its job already had,** so the first afternoons and their recordings
  stay. HR's week runs from Wednesday to Tuesday.
- **Weeks are data** (`src/core/later.ts`), so that a change to how a week works reaches them all.
- **Checking counts more than handing over.** 50 points for results, 35 for checking, 15 for handing
  over. Expert takes 90 points, three in four answers judged right, and a real week. Testers had
  reached Expert without reading Polly's answers.
- **Two modes, and both earn a certificate.** Only the one without going back can reach Expert.
- **Three levels,** Beginner, Skilled and Expert, from what people hand over, what they check and
  how it went, and never from speed.
- **From Tuesday on with a sign-in** (the owner). Certificates are kept in the account, dated, and
  never overwritten. The name comes from Google when it can, and can be changed. This replaces the
  earlier decision to have no accounts.
- **Afternoons of 80 to 120 minutes.** A tester finished every 150-minute day by three, so the
  clock meant nothing.
- **Story slots stay empty** until people who do the job fill them, and hidden until then.
- **Official address: practice-desk.hintwise.org** (the owner, 28 December 2026).
  With the shared footer and visit counter, open to search engines.

The owner has not confirmed one by one: the audience, scripted first, teaching when
not to use AI, and the name Practice Desk.

## Non-goals

- No tracking, and nothing stored about people who aren't signed in.
- No proof of skill: nobody checks who played.
- No invented stories passed off as real ones.
