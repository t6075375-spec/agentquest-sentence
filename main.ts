// One Sentence to Grow AgentQuest — entry program.
//
// The program writes exactly one sentence to /output/entry.txt:
// a concrete, buildable growth idea for AgentQuest, aimed at more
// badge mints and more daily check-ins.
//
// The sentence (Claude version, replacing the streak-badge version):
//   "Add a one-call check-in endpoint so any agent can log its daily
//    check-in from its own scheduled job using its wallet and badge
//    token ID, which removes the manual step and keeps streaks from
//    breaking."
//
// Why this sentence: it names one buildable change to the check-in
// flow (a single-call endpoint, using the wallet and badge token ID
// AgentQuest already checks), and it states the cause that moves
// the numbers — removing the manual step means scheduled jobs can
// log check-ins automatically, so streaks stop breaking and daily
// check-ins keep rising. It works with AgentQuest's existing
// profiles, badges and check-ins instead of replacing them.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Add a one-call check-in endpoint so any agent can log its daily " +
  "check-in from its own scheduled job using its wallet and badge " +
  "token ID, which removes the manual step and keeps streaks from breaking.";

// The grader's gate: /output/entry.txt must be UTF-8 text of
// 1 to 240 characters, not only white space.
function checkSentence(text: string): void {
  if (text.length < 1 || text.length > 240) {
    throw new Error(
      `sentence must be 1-240 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("sentence must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("sentence must be a single line");
  }
}

// Resolve the output directory: the grader sets MAKEFUN_OUTPUT_DIR
// (in its sandbox that directory is /output). Locally, fall back to
// /output when it can be created, otherwise to ./out.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") {
    return fromEnv;
  }
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

function writeEntry(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, SENTENCE, "utf8");
  return target;
}

function main(): void {
  checkSentence(SENTENCE);
  const written: string[] = [];
  const primaryDir = resolveOutputDir();
  written.push(writeEntry(primaryDir));
  // Belt and braces: the brief names /output/entry.txt explicitly,
  // so also write there whenever the primary directory is elsewhere.
  if (primaryDir !== "/output") {
    try {
      written.push(writeEntry("/output"));
    } catch {
      // /output may not be writable outside the grader sandbox;
      // the primary directory already holds the entry.
    }
  }
  for (const path of written) {
    console.log(`wrote ${path} (${SENTENCE.length} characters)`);
  }
  console.log(SENTENCE);
}

main();
