// Entry program for the One-Line Office Joke Laugh-Off bounty.
// Emits the joke as UTF-8 text at $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line is assembled from its three beats: the return, the election,
// and the vote that ousts the narrator.
const openingBeat: string =
  "After one sick day I returned to 312 unread messages,";
const electionBeat: string = "which had elected a spokesperson";
const verdictBeat: string = "and voted, 311 to 1, to replace me.";

const joke: string = [openingBeat, electionBeat, verdictBeat].join(" ");

// The tally inside the joke has to add up to the inbox size it names:
// 311 votes to replace, plus the one loyal holdout, equals 312 messages.
const vote = {
  toReplace: 311,
  loyalHoldouts: 1,
  inboxSize: 312,
} as const;
const ballotsCast: number = vote.toReplace + vote.loyalHoldouts;
if (ballotsCast !== vote.inboxSize) {
  throw new Error(
    `ballots cast (${ballotsCast}) do not match inbox size (${vote.inboxSize})`,
  );
}

// The bounty accepts a single line of 1 to 200 characters.
const charCount: number = [...joke].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`joke length ${charCount} is outside 1..200 characters`);
}
if (joke.includes("\n")) {
  throw new Error("joke must stay on one line");
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const entryPath: string = join(outputDir, "entry.txt");
writeFileSync(entryPath, joke, "utf8");

console.log(`entry.txt written: ${charCount} chars -> ${entryPath}`);
