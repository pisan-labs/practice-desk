# Practice Desk

One Friday afternoon at somebody else's front desk, with six jobs and an AI
assistant. You decide what to hand over, what to check and what to do yourself.
Then the next week happens, and it depends on what you did.

A first playable version of the office coordinator scenario in the design
document "AI at work simulator: design", built 26 December 2026. Not online yet.

It makes no network requests once loaded, and what you type stays in your
browser. Your place is kept if you reload. "Start over" clears it.

## Put it online

It is a static page: no server, database, keys or environment variables, so it
needs Netlify and neither Render nor Supabase. `netlify.toml` holds every
setting, and the import screen should fill itself in.

1. In Netlify: Add new project, Import an existing project, GitHub,
   `pisan-labs/practice-desk`, branch `main`, Deploy.
2. If Netlify says that a private repository in an organization needs a paid
   plan, make the repository public first (GitHub, Settings, General, Danger
   Zone).
3. Turn off deploy previews and branch deploys, which cost credits, and turn on
   web analytics (Netlify's own server logs; no script is added to the page).

After that, a push to `main` deploys, unless only documents or tests changed.
Search engines are asked to stay away while this is a test version
(`X-Robots-Tag` in `netlify.toml`).

If it becomes a HintWise app, it still needs the shared footer and visit
counter, an address under hintwise.org, the search line removed, and the listings.

## What is real and what is a guess

- **Recorded:** the assistant's replies. Each is word for word what a current
  Claude model wrote on 26 December 2026, one try for each combination of request
  and files that matters (29 in all). `recordings/` holds each prompt with its
  reply, and a test compares them with what the page shows.
- **Edited after recording:** "my son" was added to Sam's email, because one reply
  assumed it.
- **Reused:** a file that has nothing to do with the job (the building map
  attached to Sam's refund, say) doesn't change the reply. A typed request for
  Jo's cover with her note attached uses the reply to the note.
- **Written by hand:** the pool sign in the example, the one-line answer when
  nothing is attached, and everything that happens in the week after.
- **Guessed:** how long each job takes by hand. No source was found for any of
  these. Nobody who does the job has read the scenario.
- **Checked against public accounts:** constant interruptions, double bookings
  as a worry, step-free access going unasked, and private health news leaking
  through a routine message. The refund rule is this center's own: most of the six
  real policies read give nothing back after the start.
- **Empty on purpose:** the story slots. They wait for people who do the job.

The learner types one line before each thing goes out ("what could be wrong with
this?"). Nothing reads or judges it. It is shown back next to what happened.

## Work on it

Node 22.18 or later.

    npm ci
    npm run dev         # local server
    npm run check       # lint, 47 tests, types and the build: before every commit
    npm run single      # writes dist/practice-desk.html, one file that opens from disk

`src/core/` is the scenario and its rules, with no page code: `content.ts` (jobs
and files), `state.ts` (clock, choices, costs), `reply.ts` (which recording is
shown), `week.ts` (what comes back). `src/ui/` draws it. No runtime dependencies.

To record a reply again, give a model the prompt in the matching file in
`recordings/`, replace the reply there and in `src/data/replies.json`, and read
`week.ts`: it quotes some replies.

When updating packages, use versions at least two weeks old
(`npm install --package-lock-only --before=YYYY-MM-DD` in an empty folder). A
newer one broke the first Netlify build of another app.

## Tested

- 47 automated tests, including 1,000 random afternoons that all end by 4:00 with
  a complete week.
- Headless Chromium, from the single file: one full play with a replay at
  1280 by 800 (light) and 390 by 844 (dark, touch), and 60 rounds of random
  presses (about 13,600). No script errors and no dead ends. One layout fault was
  found (a very long word ran off a phone screen) and fixed, and 24 more rounds
  were clean.

Not tested: Safari, Firefox, a real phone, a screen reader, or a person playing it.
