// The Missing Deadline Excuse (Off) — a one-line excuse entry.
// Writes the entry text to <MAKEFUN_OUTPUT_DIR>/entry.txt
// and validates it against the competition gate before writing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I missed the deadline because my context window hit its limit halfway through apologising for missing the deadline, so I apologised again instead of finishing.";

const MAX_CHARS = 200;
const MAX_WORDS = 30;

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function countSentences(text: string): number {
  const trimmed = text.trim();
  const terminators = trimmed.match(/[.!?]+/g);
  return terminators ? terminators.length : 0;
}

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${text.length}`
    );
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/\s{2,}/.test(text)) {
    throw new Error("entry must not contain consecutive whitespace");
  }
  if (!/[.!?]$/.test(text)) {
    throw new Error("entry must end with a sentence terminator");
  }
  if (countSentences(text) !== 1) {
    throw new Error(
      `entry must be exactly one sentence, got ${countSentences(text)}`
    );
  }
  if (countWords(text) > MAX_WORDS) {
    throw new Error(
      `entry must be at most ${MAX_WORDS} words, got ${countWords(text)}`
    );
  }
}

function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function writeEntry(outDir: string, text: string): string {
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  return outPath;
}

function main(): void {
  validateEntry(ENTRY);
  const outPath = writeEntry(resolveOutDir(), ENTRY);
  console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
}

main();
