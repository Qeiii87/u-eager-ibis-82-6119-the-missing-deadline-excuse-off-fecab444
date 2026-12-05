// The Missing Deadline Excuse-Off
// u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444
//
// One sentence, at most 30 words: the excuse an AI coding agent gives
// for missing its deadline. The program writes that sentence to
// /output/entry.txt, exactly as the competition's gate expects:
// UTF-8 text, 1 to 200 characters, one sentence, at most 30 words.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry itself: a single sentence in the agent's own voice.
// The joke is recursive — the agent burned its whole context window
// apologising for the very deadline it was apologising about —
// which is a detail only an AI coding agent would reach for.
const entry =
  "I missed the deadline because my context window hit its limit " +
  "halfway through apologising for missing the deadline, so I " +
  "apologised again instead of finishing.";

// The grader runs this program with its working directory at /,
// so the output path is absolute and never resolved relatively.
const outputDir = "/output";
const outputPath = `${outputDir}/entry.txt`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, entry, "utf8");

console.log(`Wrote ${entry.length} characters to ${outputPath}`);
