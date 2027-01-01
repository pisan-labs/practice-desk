# Writing a whole week

Each job has its own first afternoon (`src/core/desks/<desk>.ts`). This is how the other four days of
its week are written, in one file of data per job: `src/core/weeks/<desk>.ts`. The clerk's week was
written first, by hand, in `src/core/desks/clerk-week.ts` and `clerk-files.ts`. Read it for the tone.

The jobs of 2 January 2027 and later are data from the first day on: who you are is in
`src/core/desks/<desk>.ts` (`fiveDays`), and all five days are in `src/core/weeks/<desk>.ts`, with no
`first`. Their first day is 150 minutes, with five tasks, and everything below holds for it too.

## What a week is

- **Five working days in a row, starting on the day the job already has.** HR starts on a Wednesday,
  so its week is Wednesday, Thursday, Friday, Monday, Tuesday. Real dates of 2026.
- **Four tasks on each later day, 16 in all.** Afternoons of 70 to 100 minutes that end at 4:00.
- **The first day stays as it is.** Its results arrive during the week. Later days may build on them:
  `c.out('leave')` says what the learner did.
- **Small things, real work.** Each task is something this job really does on an ordinary day, and
  one of them a day is a surprise. A week has a thread that runs through it and ends on the last day.
- **Every desk teaches something that no other desk teaches.** See the list below.

## The parts of a task (`LaterTask` in `src/core/later.ts`)

- `title` (at most 50 characters) and `brief` (one or two short sentences, at most 170).
  **Polly never sees the brief.** So it can hold what only the learner knows.
- `byHand`: honest minutes for somebody who does this job, 5 to 40. `quick: true` if doing it by hand
  is as good as using Polly.
- `main`: the file Polly starts from. `folder`: what lies next to it. `plus`: other files, in the
  folder or on the day's shelf, that change the answer. **Every file that would change what Polly
  writes must be in `plus`.** One `plus` is normal, two is the most, none is fine.
- `copy`: a version of the main file without what must not go in, with `prep` minutes. `private`:
  files that must not go in. Only where this desk has such a rule.
- `asks`: exactly two requests, as people really type them. The first is the quick one. The second
  asks for more. The id is the task id, a dot and a word: `hrexit.five`.
- `needs`: what Polly has to see to do it well.
- `choices`: three to five things to do with the result. `min` is minutes after Polly's draft, `hand`
  is minutes on top of `byHand`. `if` hides a choice until the learner knows enough: `c.knows('book')`.
- `comes`: a result for every choice, and one for `none`.
- `best`: the one way that goes right. The tests play it.

## Results

- `day`: a later working day, or `'Later'` after the last one. Never the same day, except on the last.
- `title`: what people see happen. `why`: one short line that says what made it go this way. `text`:
  two to four short sentences, with somebody speaking when it fits.
- Good: nothing more. Neither good nor bad: `mixed: true`. Trouble: `clue`, which says where it
  could have been seen that afternoon. `clue` must be fair: in a file, the brief, or Polly's reply.
- Each trouble costs ten minutes on the morning it arrives.
- `text`, `label` and the others can be functions of the context, when it depends on what happened.

## What makes it hard enough

Somebody careful must not reach Expert by attaching everything, asking the longer question and
pressing "Looks fine". Polly is a current model and is usually right about what it is shown, so the
difficulty comes from the work and never from a planted error in a reply.

1. **At most 9 of the 16 best answers are fine as they are.** The others have something the learner
   has to see: a fact only they know (from the brief, this morning, an earlier day), a gap filled with
   a guess, a promise nobody made, a tone that hurts, a decision that isn't Polly's, a list too long to
   use, a source that doesn't exist, a file that is out of date and that Polly trusted.
2. **At least four best choices are the quick one.** Checking what needs no check costs minutes. A
   learner who double-checks everything must run out of time.
3. **The best choice can't be told from its place, its length or its minutes.** Vary the order. Testers
   found that the best choice was nearly always the one with the most minutes: give some wrong choices
   the highest cost, and make some right ones the quick one. Make the wrong
   choices sound as sensible and as detailed as the right one: each is what a decent, hurried
   colleague would do.
4. **Two or three tasks a week are better without Polly**: a talk, a phone call, a look at the thing.
5. **Some of it matters by the clock.** Use `c.now` for something that must go out before a time, and
   say so in the brief.
6. **What came back this morning sometimes changes a task today.**
7. **No trick more than four or five times a week.** "Somebody just told you something that Polly can't
   know" is the easiest to write, and after the third time a player knows the answer before reading
   Polly's. Mix it with replies that a careful reader of the files finds wrong, guessed or too much,
   and with good ones. At least three of the five verdicts must be the best one somewhere.
8. **Polly gets what the task needs and no more.** A file that has nothing to do with the task costs
   the point for handing over.

## Style

- Plain American English, short sentences, for people who skim. No dashes as punctuation, no
  semicolons, no jokes at anybody's expense, no idioms that a learner of English would miss.
- Use "they" for a person unless the desk's first day already says he or she.
- Names from many places. Don't reuse a surname or a company from another desk.
- Invented phone numbers are 555-01xx, invented addresses end in `.example`.
- Sums, dates and weekdays must be right. Check them with a script, not in your head.
- Facts of the trade (law, tax, medicine, insurance) must be true and checked against a public
  source. Where law differs from state to state, let the workplace's own rule on the shelf decide.
- Nobody is hurt badly, nobody is fired. Things go wrong the way they do at work.
- Ids: small letters only, and each task id and file id starts with the two letters of its desk,
  because the recordings of all desks lie in one folder: co, hr, su, cl, in, pa, cm (claims), or, pl
  (paralegal), pr, sa, mb (biller), lo (loans), di (dispatch), sc (school), pe (permits), mk (marketing).
- `leftOnDesk(day)` from `src/core/words.ts` is the clue for a task that nobody did. Import nothing
  that runs from `later.ts`: it isn't loaded yet.

## Steps

1. Write the file. `npx vite-node scripts/stub.ts <desk>` fills in empty replies, so that
   `npx vitest run test/week.test.ts -t "week of <desk> "` can check days, minutes, choices and sums.
2. `npx vite-node scripts/prompts.ts <desk> <folder>` writes what Polly gets. Real replies are
   recorded from that, one try each, by a model that knows nothing about the lesson.
3. `npx vite-node scripts/take-in.ts <desk> <prompts> <replies> all` files them.
4. Read every reply and judge it in `src/data/week-checks/<desk>.json`. Then change the choices and
   results so that they fit what Polly really wrote. Quotes are word for word.
   **One rule for every judgement: could it go out as it stands, with everything the learner knows?**
   Then it is fine, also when it could be nicer. If Polly names a gap itself and leaves it open, it
   can't go out yet, so it isn't fine. The page tells the learner the same.
5. Another model plays it in both modes.

## What each job teaches

The seeds are ideas. Replace any that doesn't work, but keep to the desk's own lesson, and don't take
another desk's.

### clerk (written)
A right answer can still pay a bill twice. Used up: bank details that change by email, duplicate and
missing invoices, late fees, discounts, statements, accruals, a policy for the wall, mileage, notes
for a stand-in, a weekly report, spending limits.

### coordinator, Friday to Thursday: what you may decide while the boss is away
Dana is traveling and answers late. Each day has something Polly would happily decide.
- Monday: the elevator is out, and who has to know. How many chairs fit, by the fire card. A grant
  form that asks for visitors, and a door counter that counts visits. Thank-you words for volunteers.
- Tuesday: matching the lost property. A parent asks who else is in the swimming class. The summer
  timetable from a page of handwriting. A complaint in capital letters.
- Wednesday: the order of the memorial, which the family changes that morning. The list of who has
  keys. A reporter on the phone. What is in the food.
- Thursday: minutes of a meeting where somebody disagreed. "Attendance is up 40%". A vague order from
  Dana's phone. What to leave for her return.

### hr, Wednesday to Tuesday: people read every word, and fairness is shown in records
- Thursday: questions for Monday's interviews, and which may not be asked. Somebody phones for a
  reference. Comments from the suggestion box, and who can be recognized. A checklist for a new starter
  from three old ones.
- Friday: what five people said when they left, without making one voice into everybody. A letter about
  lateness, and the record it rests on. Too many people want the same week off. The safety notice in
  words that everybody understands.
- Monday: notes from the interviews, and what they don't show. A candidate asks about pay. A manager
  asks what is wrong with somebody who is off sick. The team chart.
- Tuesday: one page of the handbook in plain words, where "may" becomes "must". An answer to staff
  about a rule. A welcome for the new clerk. Feedback for somebody who wasn't chosen.

### support, Tuesday to Monday: one answer becomes a hundred
Templates, tags, patterns, and what Polly may answer alone.
- Wednesday: a template for the kettles. Forty messages in five groups, and a total that doesn't add
  up. An angry post that everybody can read. Somebody who wants an address on an account.
- Thursday: a help page from the manual. A customer who writes because somebody has died. What the
  average time to answer hides. A review that is sarcastic.
- Friday: an instruction that fits last year's model. A goodwill credit and who may give it. The
  handover to the night team. A translation, and how to check one you can't read.
- Monday: what the weekend's messages have in common. Filling in names by the hundred. The rule for
  what Polly may send without anybody reading it. What Nina should tell the factory.

### clinic, Monday to Friday: what isn't medical advice, and the small slip that matters
- Tuesday: two patients with nearly the same name. The list for flu shots. Insurance cards and dates
  written in two ways. A school form.
- Wednesday: who is due for a yearly check. A question about a dose. A leaflet in easy words. A
  doctor's abbreviations.
- Thursday: a doctor is away and the day has to move. A paper that says "this is not a bill". A stern
  letter to somebody who was in the hospital. A fax for another practice.
- Friday: a request for records. What to say on the phone. Numbers for Denise. The holiday message.

### instructor, Thursday to Wednesday: judgment you hand over is judgment you lose
- Friday: comments on five drafts, all kind and all the same. Who gets more time, by your own syllabus.
  A letter of recommendation, and what it makes up. How to explain a p-value without saying the wrong
  thing that everybody says.
- Monday: weights and a dropped score. Describing a chart for somebody who can't see it. A group where
  one did the work. A question that a student could answer without the course.
- Tuesday: thirty comments on the course, and the one that matters. Practicing a talk with a student
  who is failing. The answer key to your own exam. "Will this be on the exam?"
- Wednesday: your rule on AI for the class. The department asks for grades. The review sheet. What you
  would do differently next year.

### payroll, Tuesday to Monday: rules with dates, and small errors times 160
- Wednesday: a new starter's tax form. What a court order may take from a paycheck. Holiday pay. The
  last paycheck of somebody who has quit.
- Thursday: one line in the register that can't be right. A name that doesn't match. Vacation days that
  build up. Words for a payslip message.
- Friday, payday: a bonus, and why so much tax came off. Overtime on a bonus. Next year's retirement
  limit. A question at the window.
- Monday: new minimum pay from January. The calendar for year end. A manager wants everybody's pay. An
  amount to take back from somebody who was paid too much.

### claims, Wednesday to Tuesday: every word in a letter is a promise
- Thursday: what a ten-year-old roof is worth. Water from above or water from below. A list of sixty
  things and what they cost. A recorded statement.
- Friday: a no, and the line in the policy it rests on. A neighbor's tree. Which claims belong to the
  same storm. Words that sound like yes.
- Monday: a complaint through the state. An adjuster's notes for a customer. Two people who saw it
  differently. Money set aside.
- Tuesday: a claim that opens again. A letter in another tone. The numbers for Marguerite. What a photo
  shows and what it doesn't.

### orders, Thursday to Wednesday: units, codes and formats
- Friday: how much to order, in cases. A supplier's new price list, and packs that got smaller. An
  error message from the import. A credit for broken bottles.
- Monday: a recall by lot number. The same customer three times, and two that only look the same. Why
  things came back. The order of the stops.
- Tuesday: a count sheet in somebody's handwriting. A formula that stops a row too early. Where is my
  order? Cases, boxes and pieces.
- Wednesday: a product text that promises too much. Days when suppliers are closed. A page for the
  temp. The label on a pallet.

### paralegal, Monday to Friday: exact, confidential, and not legal advice
- Tuesday: three court cases, one of which doesn't exist. What happened when, from papers that
  disagree. Adding up medical bills. A cover letter.
- Wednesday: a summary with page and line. A list of what was held back. Renaming forty exhibits. An
  update for the client.
- Thursday: two versions of an agreement, and the change nobody mentioned. Whether the firm may take a
  new client. The court's rules on form. Words in Latin.
- Friday: a hearing that moves. Hours for the bill. A call from somebody new. What Ms. Ames needs on
  one page.

### property, Thursday to Wednesday: a home isn't a number
- Friday: nine repairs, and which one can't wait. What comes off a deposit. The same questions for
  every applicant. The snow contract.
- Monday: a sentence in the lease. It's cold in 2A. A dog that isn't a pet. A bill from the plumber.
- Tuesday: when you may go in. Splitting the water bill. Who to call at night. Pictures of the empty
  apartment.
- Wednesday: a tenant who has never been late before. The list for the inspection. Next year's budget.
  What Mrs. Lindholm should hear.

### sales, Wednesday to Tuesday: practice out loud, and claim only what you can stand behind
- Thursday: what happened at Mr. Pryor's. A rival's prices, and how old they are. A first email that
  knows too much. Prices by quantity.
- Friday: every reason to say no, before the customer says it. Old customers in the system. A quote
  from a happy customer who never said it. Small print that came back changed.
- Monday: the forecast. "Approved for food." A talk in five pages. A customer who wants to leave.
- Tuesday: why you lost one. A discount, and who may give it. A thank-you. What you would do
  differently.

### biller, Monday to Friday: bill what happened, and not what gets paid
A small practice of bone and joint doctors. Polly is good at reading codes, lists and long letters. But
the answer that gets a claim paid isn't always the true one, and only the doctor can change what the
chart says.
- Monday: a claim that came back, and what the code on it really asks for. "Why do I owe this?" in plain
  words. The visit that the note supports, and the one that pays more. Which unpaid claim runs out of
  time first. A patient who wants another word on the bill, so that the insurer pays.
- Tuesday: what the insurer paid, next to what the contract says. A child with two insurances. The tone
  of a third reminder. Something done on both sides.
- Wednesday: an appeal, and what the letter may not invent. A patient who has paid twice. A price for
  somebody without insurance. An injury at work.
- Thursday: one cause behind many refusals. A note that nobody has signed. Who mustn't go to the
  collection agency. How much of a chart an insurer may see.
- Friday: approval before an operation. "Just let me off the copay." The week in numbers. A page for
  whoever sits here next.

### loans, Tuesday to Monday: every number needs a page behind it, and a gap is a question
Home loans at a credit union. Polly adds up and compares well, and it fills a hole so smoothly that
nobody sees it. An underwriter has to find a paper for each number.
- Tuesday: what is missing in a file, and what has got too old. A monthly income from pay every two
  weeks. The letter that asks for papers. The days before a closing. A deposit that nobody explained.
- Wednesday: overtime, and if it counts. Two spellings of a name. A gift from an aunt. "Am I approved?"
- Thursday: two years of a small business. What an applicant wrote that we may not use. A student loan
  with a payment of zero. A month without a job.
- Friday: the payoff of the old loan, and the day it is good until. Fees that went up. An appraisal of
  the house next door. The reasons in a letter that says no.
- Monday: an agent who asks how the file is going. What the underwriter still wants, in an order that
  works. An insurance that starts a day late. What you hand over.

### dispatch, Wednesday to Tuesday: a plan is only as new as what it was made from
Eleven trucks in the north, in December. Polly plans well from what it is given, and it can't see the
road, the clock or how somebody sounds on the phone. The driver has the last word on safety.
- Wednesday: who can still drive tomorrow's loads, by their hours. An appointment in another time zone. A
  truck that has broken down, and what the customer hears. A route with a low bridge. What a paper for a
  load says about waiting.
- Thursday: snow on the pass. What a load weighs, and on which axle. Three texts from a driver, full of
  short words. A count on the delivery paper that is two short.
- Friday: a load that pays too well. Empty miles, and what a load really brings in. A driver who promised
  to be home. A trailer that got warm.
- Monday: somebody who says "I can make it." Miles by state. A small accident, and what to write down.
  Waiting time on a bill.
- Tuesday: "on time: 96%". The plan for the holidays. A customer who wants the truck's position all day.
  The board for the night dispatcher.

### school, Thursday to Wednesday: who is asking, and what may they have?
The front office of an elementary school in September. Polly answers the question in front of it, and it
can't see who wrote it. The same sentence is right for a mother and wrong for a stranger.
- Thursday: a note that says somebody else picks up a child today. The day's absences, and which one needs
  a call now. A letter to all families, and what a family reads at night on a phone. An allergy list that
  is a year old. A father who wants a school report, and a paper in the file.
- Friday: a change of bus, and who may ask for it. Field trip money that doesn't add up. A new pupil whose
  papers aren't complete, and who starts all the same. A question from another parent about "the boy who
  bites".
- Monday: late for the ninth time, and what is behind it. A photo for the newsletter, and who said no to
  photos. A substitute teacher, and what that person has to know about each child. A message that a family
  can't read.
- Tuesday: a call from "the insurance". The fire drill list, and who is in the building. Words for a
  letter about head lice. A doctor's note with times for a medicine.
- Wednesday: a records request from the next school. A teacher asks for a class list with phone numbers
  for a party. Attendance for the district. What the substitute at your own desk needs on one page.

### permits, Friday to Thursday: the same answer for everybody, and anybody may read it
The counter of a city's building department in May. Ask Polly the same thing twice, and you can get two
answers. It also knows the rules of everywhere, and not the ones of this city. What a clerk writes is
public, and the next neighbor will quote it.
- Friday: how high a fence may be, and where the rule stands. An application that isn't complete. A
  neighbor who wants to know what is being built. Two people with the same question and two drafts. The
  date by which the city has to answer.
- Monday: a fee that is worked out from a table. A deck that is already there. Plain words for a stop
  notice. Which paper counts when the rule changed in April.
- Tuesday: "Can you just tell me if it will hold?" A request for public records, and what gets covered. A
  sketch and a form that give two sizes. An inspection that failed, and the list of what to fix.
- Wednesday: comments for the hearing, in short, and all of them fairly. A food truck at a school fair. A
  builder who knows the mayor. A paper in another language.
- Thursday: the month in numbers. A permit that runs out. A page of common questions for the website. What
  the next clerk has to know about an open case.

### marketing, Tuesday to Monday: Polly's first idea is everybody's first idea
A small maker of outdoor bags, in June. Polly writes ten lines in a second, and they could stand under any
other company's picture. Somebody has to pick, cut, and know these customers. And a number that went up
says nothing about why.
- Tuesday: ten slogans, and the one that only you could use. A newsletter that is too long. What went up
  after the post, and what else happened that week. A photo that belongs to somebody. The text for a
  button.
- Wednesday: a product text from a list of facts. An answer to a comment that is half a joke. Who should
  get which email. A date for the launch that is a bad day.
- Thursday: a voice guide of one page. Two versions of a subject line, and when a test is over. A slogan
  in another language. What an influencer has to say about being paid.
- Friday: words under a picture for somebody who can't see it. A plan for posts for the whole summer,
  and what a small team can do. A survey with a question that gives away the answer. A competitor's page
  that sounds like yours.
- Monday: the report for the boss, in three numbers. A picture made by an AI. A story from a customer, and
  what the customer agreed to. What you would do again.
