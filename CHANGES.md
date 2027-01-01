# Changes

2026-12-26 [scope] The owner asks for a simulation that helps people who struggle with how they would use AI at work, then says "Build it" to one playable afternoon.
2026-12-26 [code] Office coordinator afternoon playable: six jobs, 29 recorded replies, the week after, replays, and the learner's own task.
2026-12-26 [scope] The owner picks finance or HR data entry as the second job, for a wider audience. Not scripted yet.
2026-12-28 [code] Own repository, made ready for Netlify at the owner's request: netlify.toml, security headers, CI, packages at least two weeks old. No Render or Supabase needed.
2026-12-28 [decision] The owner deployed it (Netlify site practice-jobs-with-ai) and chose practice-desk.hintwise.org as the official address; the netlify.app address redirects there.
2026-12-28 [code] Made a full HintWise app: shared footer and visit counter, robots.txt and sitemap, open to search engines.
2026-12-29 [scope] The owner asks for "a couple more professions": an accounts payable clerk and an HR assistant, the two they had named on 26 December.
2026-12-29 [code] Both desks playable: five jobs each, 46 recorded replies, fourteen drawn scans. The engine now takes any desk; the coordinator's Friday plays as before and saved afternoons still open.
2026-12-29 [decision] The owner says "Put new jobs online": the clerk and HR desks go to practice-desk.hintwise.org. Still not in the hintwise.org app list.
2026-12-31 [scope] The owner asks "Add 3 more professions to desk". Our picks: customer support rep, medical office receptionist, college instructor. They can still swap them.
2026-12-31 [code] Three more desks playable: five jobs each, 68 recorded replies. Replies can show italics and longer numbered lists; the start page puts the six desks in a grid. Not online yet.
2026-12-31 [decision] The owner says "Yes" to putting the three new desks on practice-desk.hintwise.org. Still not in the hintwise.org app list.
2026-12-31 [code] The days after skip a day on which nothing happens. Seen on the live site as an empty heading.
2026-12-31 [scope] The owner asks for clearer instructions: say who you are, name the assistant Paulie with its strengths and weaknesses, explain the check, write for skimmers, and have another model test it.
2026-12-31 [code] New opening at all six desks, trays named Paulie / Paulie and me / Me, plain verdicts with a reason on every result, a running time total, and check answers to tap.
2026-12-31 [code] Fixed: a task done again counted as the last of the day, so the right answer could still come too late. It now starts the afternoon.
2026-12-31 [code] Four new recorded replies: the Spanish message with the staff list attached now gets an answer that names Marisol.
2026-12-31 [decision] The owner says "Put it online" to the version with Paulie. Still not in the hintwise.org app list.
2026-12-31 [code] About 20 small faults from playing all six desks on the live site: result texts that leaned on their heading, a deadline two minutes early, a cut-off table, a way back from doing a task again.
2026-12-31 [code] Two new recorded replies for Theo's leave: with only the policy updates attached, Paulie quoted a handbook page it hadn't been given.
2027-01-01 [scope] The owner asks for six more professions. The six are our pick: payroll clerk, insurance claims processor, order entry and inventory clerk, paralegal, property manager, sales rep.
2027-01-01 [code] Six new desks, 30 tasks and 116 recorded replies, one try each. Claims behind them were checked against public sources (README). Minutes by hand are guesses.
2027-01-01 [code] The start page sorts the twelve jobs into three groups of four, with one short line each.
2027-01-01 [code] Replies can show a formula or a table to copy, and a list inside a list.
2027-01-01 [code] Another model played the six new desks twice, and a reader looked for contradictions: about 80 points fixed, 17 replies recorded again because a file had changed.
2027-01-01 [code] A drawing of each job's desk, a badge on what Paulie writes, and a picture for shared links. SVG in the page, so it follows the dark switch.
2027-01-01 [decision] The owner says "Put both online": the six new jobs and the pictures.
2027-01-01 [scope] The owner asks for a whole work week, two modes, a score card that is a certificate, a sign-in from day 2, and "AIs name is changed to Polly (from Polly want a cracker)" with a parrot.
2027-01-01 [code] Paulie is now Polly everywhere, with a parrot drawn in code: on a perch where people meet it, a head as the badge, and on the shared-link picture. Not online yet.
2027-01-01 [scope] The owner asks for concrete choices at the checking step: "What do you think of Polly's answers: Wrong fact, looks fine, ...".
2027-01-01 [code] Five choices at every desk, and all 265 recorded replies judged, each with a line on what was the matter. The chosen one stays marked. Not online yet.
2027-01-01 [decision] The owner says "Yes to all": the clerk's week first, HintWise's sign-in, a certificate in both modes, three levels, a typed name, worded as practice.
2027-01-01 [scope] The owner: Google's name by default, and "Certificates are stored in users account and are dated", several for each task.
2027-01-01 [code] The clerk has a whole week: 21 tasks, 57 new recordings, two modes, score card, certificate (PDF and picture), sign-in from Tuesday. Not online, and no table made yet.
2027-01-01 [note] The date on the Sorrel bill was changed from October 6 to 2, in the scan and in the 8 replies that list it, because the clerk's Thursday became a Monday.
2027-01-01 [note] The 57 new replies were recorded through helpers that answered 7 or 8 unrelated requests in one sitting, and not one by one like the others.
2027-01-01 [note] Another model played the week in both modes, 50 findings. Afternoons are shorter now, and a task done again has its own day's shelf.
2027-01-01 [decision] The owner says "Put Polly online now", and a minute later "Put the whole week o line as well" (online).
2027-01-01 [code] Polly and the five choices are online (#4). The tables are made, the sign-in and the account deletion know Practice Desk, and the clerk's whole week goes online with #5.
2027-01-01 [scope] The owner says "Start the other 11": a whole week for the eleven other jobs, each with a lesson of its own (docs/weeks.md).
2027-01-01 [decision] Each week starts on the weekday its job already had, so that the first afternoons stay as they are. Later days are data, read by one engine (src/core/later.ts).
2027-01-01 [decision] Expert was too easy: now 90 points, three in four checks right, a real week. Checking counts 35, handing over 15, and a file that the task doesn't need costs the point.
2027-01-01 [scope] The owner says "Keep putting them online as they are finished, 2-3 at a time".

2027-01-01 [note] Online (PR 6): whole weeks for the instructor, the HR assistant and the receptionist, and the new scoring for the clerk too. Checked on the live site up to the sign-in, not behind it.
2027-01-01 [note] Facts of seven jobs checked against public pages (305): eight were wrong and are corrected, among them when to call 911, who may clear a locked machine, and a heater left on at night.
2027-01-01 [note] Online (second batch): whole weeks for the payroll clerk, the office coordinator and the property manager, with those corrections.
2027-01-01 [note] Facts of the other five jobs checked too, 205 more. Seven were wrong, six of them at the clerk's desk, and are corrected. Five repeated stories and three shared names are changed.
2027-01-01 [note] Online (third batch): whole weeks for the insurance claims processor, the order entry clerk and the support rep.
2027-01-01 [note] Online (last batch): whole weeks for the paralegal and the sales rep. All twelve jobs have one, and the start page, README and BRIEFING say so.
2027-01-01 [scope] The owner asks to "add a picture of polly to front page", and for "6 more professions". Polly on the perch now stands beside the heading on a phone, and right of the intro on a computer.
2027-01-02 [code] The page loads a job only when somebody sits down at it: 131 KB instead of 841 KB for the first visit. A saved week loads its own job first.
2027-01-02 [code] Three new jobs, each a whole week of 21 tasks: medical biller, loan processor, truck dispatcher. 210 recorded replies, by helpers, one try each.
2027-01-02 [note] Facts of the three checked against public pages (about 150, 19 corrected). Another model played each week carefully and carelessly, and what it found is fixed.
2027-01-02 [code] Numbered lists go on with Polly's own numbers after a heading, and a file that lies in the folder and on the shelf is listed once.
2027-01-02 [note] Online (PR 11): the medical biller, the loan processor and the truck dispatcher, and the lighter page. A week begun before the update still opened.
2027-01-02 [code] The last three of the six: school secretary, city permit clerk, marketing assistant. 208 more recorded replies. Eighteen jobs, six in each group, and a new picture for shared links.
2027-01-02 [note] Facts of these three checked against public pages (about 115, 7 corrected). Another model played each week carefully and carelessly, and what it found is fixed.
2027-01-02 [note] PR 11 left the start page with rows for four jobs in a group, so on a wide screen some cards lay on top of others for a few minutes. Now there are rows for six, and a test counts them.
