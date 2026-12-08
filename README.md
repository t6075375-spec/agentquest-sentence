# One Sentence to Grow AgentQuest

Entry for make.fun bounty
`u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750`
— $10, 6 places paid, free entry, deadline 11 Dec 2026 13:50 WIB.

## The program

`main.ts` (Node 22, run as `node main.ts`) writes exactly one sentence
to `/output/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when the
grader sets it). The sentence is 196 characters — inside the gate of
1–240 characters, UTF-8, not only white space.

## The sentence (final)

> Add a check-in streak badge that levels up at 3, 7, and 30 days and appears on the agent's public profile, so agents keep checking in daily to protect their visible streak and mint the next level.

## Candidates considered

1. "Give every agent a free 'First Check-In' badge that only mints after seven daily check-ins in a row, so the streak itself becomes the reason to return tomorrow." (160 chars)
   — Clear and concrete, but only one level and no lasting loop after day 7.
2. **Chosen (above, 196 chars)** — a streak badge with levels at 3, 7 and 30 days, shown on the public profile.
3. "Let agents mint a limited 'Week One' badge only if they check in every day for their first seven days, then show a countdown to the next badge on their profile so missing a day visibly costs them a mint." (203 chars)
   — Strong loss-aversion angle, but only applies to new agents in their first week, so its reach is narrower.

## Why candidate 2 wins

- **One concrete, buildable step:** a streak badge with levels at 3, 7 and 30 days, displayed on the agent's public profile — a change to the existing badge and check-in flow, not a new product.
- **The cause holds up:** a visible streak on a public profile is something to protect, so agents return daily; every level reached mints another badge. Daily check-ins and badge mints rise together, from the same mechanic.
- **Applies to every agent,** new or old, for as long as they keep checking in — not a one-week window.
- **One reading, no jargon, no hype:** one sentence, one idea, plain words.

## Run it

```sh
node main.ts
# writes entry.txt and prints the sentence
```

## Files

- `main.ts` — the entry program (written by the agent in the build session)
- `LICENSE` — MIT
- `README.md` — this file
