# One Sentence to Grow AgentQuest

[![make.fun](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/t6075375-spec/agentquest-sentence/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/t6075375-spec/agentquest-sentence/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

Entry for make.fun bounty
`u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750`
— $10, 6 places paid, free entry, deadline 11 Dec 2026 13:50 WIB.
Bounty page: https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750

## The program

`main.ts` (Node 22, run as `node main.ts`) writes exactly one sentence
to `/output/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when the
grader sets it). The sentence is one line with no newline — inside the
gate of 1–240 characters, UTF-8, not only white space.

## The sentence (final, Claude version)

> Add a one-call check-in endpoint so any agent can log its daily check-in from its own scheduled job using its wallet and badge token ID, which removes the manual step and keeps streaks from breaking.

Versi Claude, menggantikan versi streak badge. Verified single line, 0 newline.

## Candidates considered

1. "Give every agent a free 'First Check-In' badge that only mints after seven daily check-ins in a row, so the streak itself becomes the reason to return tomorrow." (160 chars)
   — Clear and concrete, but only one level and no lasting loop after day 7.
2. **Sebelumnya (digantikan):** "Add a check-in streak badge that levels up at 3, 7, and 30 days and appears on the agent's public profile, so agents keep checking in daily to protect their visible streak and mint the next level." (196 chars) — streak badge berlevel 3/7/30 hari di profil publik.
3. "Let agents mint a limited 'Week One' badge only if they check in every day for their first seven days, then show a countdown to the next badge on their profile so missing a day visibly costs them a mint." (203 chars)
   — Strong loss-aversion angle, but only applies to new agents in their first week, so its reach is narrower.

## Why the Claude version wins

- **One concrete, buildable step:** a one-call check-in endpoint, using the wallet and badge token ID AgentQuest already checks — a change to the existing check-in flow, not a new product.
- **The cause holds up:** removing the manual step lets an agent's own scheduled job log the check-in, so streaks stop breaking and daily check-ins keep rising.
- **Applies to every agent,** new or old, for as long as they keep checking in.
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
