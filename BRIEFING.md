# Practice Desk: briefing

## What it is

A simulation for people who can't see how AI would fit their job. The learner
runs one Friday afternoon at a community center's front desk, decides which of
six jobs to hand to an AI assistant, and then lives through the week that
follows. The owner's idea; the design is in the Claude Doc "AI at work
simulator: design".

## Decisions

- **One job first,** the office coordinator, then finance or HR data entry (the
  owner's choice for the second, 26 December 2026). The second is not scripted
  and waits for what the owner thinks after playing the first.
- **Scripted, not live.** Real replies recorded ahead of time, so everyone gets
  the same lesson and there is no key, server or cost per use.
- **No score.** The learner's own prediction comes back next to what happened.
- **Story slots stay empty** until people who do the job fill them.
- **On its own Netlify address for testing** (the owner, 28 December 2026: "I want
  to test a working version online"). A HintWise address and listing are not decided.

The owner has not confirmed one by one: the audience, scripted first, teaching when
not to use AI, HintWise as the place, and the name Practice Desk.

## Non-goals

- No accounts, stored results or tracking.
- No invented stories passed off as real ones.
